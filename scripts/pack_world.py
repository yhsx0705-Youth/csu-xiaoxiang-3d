"""Build a local, progressively streamed CSU-World edition. Source files are read-only."""
import argparse
import collections
import concurrent.futures
import gzip
import hashlib
import json
import math
import mmap
import os
import struct
import shutil
import tempfile
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "campus-world"
SIZES = [640, 256, 128, 128]
HEADER = struct.Struct("<5I")
BANDS = ("land", "structure", "detail", "close", "trees")
# Second order expansion of the AEQD inverse followed by the game's lon/lat scale.
# Bearings, nominal metres and the original sign of Z are preserved.
def project(x, z):
    return (294.51 + x * (.999622535 - .00000008375 * z),
            -1662.30 + z * (.99998017 + .00000000066 * z) + .000000041949 * x * x)


def dump(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"), allow_nan=False)


def load_glb(path):
    with path.open("rb") as f:
        header = struct.unpack("<4s4I", f.read(20))
        assert header[0] == b"glTF" and header[1] == 2 and header[2] == path.stat().st_size
        doc = json.loads(f.read(header[3]))
        assert f.read(8)[4:] == b"BIN\x00"
        start = f.tell()
        raw = mmap.mmap(f.fileno(), 0, access=mmap.ACCESS_READ)
    return doc, raw, start


def read_attr(doc, raw, start, i):
    a = doc["accessors"][i]
    v = doc["bufferViews"][a["bufferView"]]
    width = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}[a["type"]]
    dt = np.dtype({5121:"u1", 5123:"<u2", 5125:"<u4", 5126:"<f4"}[a["componentType"]])
    pos = start + v.get("byteOffset", 0) + a.get("byteOffset", 0)
    return np.ndarray((a["count"], width), dtype=dt, buffer=raw, offset=pos,
                      strides=(v.get("byteStride", width*dt.itemsize), dt.itemsize))


def terrain(nav):
    # The original triangle diagonal is important on steep slopes.
    h = np.asarray(nav["h"])
    assert h.shape == (411, 381)
    def xy(x, z):
        return [round(float(u), 3) for u in project(x, z)]
    def line(points):
        return [xy(*v[:2]) for v in points]
    return dict(h=np.rint(h*1000).astype("int32").tolist(),
                blocks=[[line(b[2]), [line(r) for r in b[8]], b[0]] for b in nav["B"]],
                water=[[line(w[1]), [line(r) for r in w[5]]] for w in nav["water"]],
                crossings=[[line(r[0]), r[1]] for r in nav["crossings"]],
                walls=[xy(a,b)+xy(c,d) for a,_,b,c,_,d in nav["walls"]],
                trees=line(nav["T"]), roads=[[line(r[0]),r[1]] for r in nav["R"]],
                regions=[line(r) for r in nav["regions"]])


def tiers(name, pos, faces):
    """All triangles occur in exactly one additive band. No proxy replaces close geometry."""
    group = name.split("_")[0].split(" · ")[0]
    if group in ("horizon", "ground", "districtLake"):
        return 0
    if group in ("ridge", "trees", "avenue", "road", "districtRoad", "屋顶"):
        return 1
    if group in ("Text", "室内细部", "flora", "under", "edge", "道路与出入口"):
        return 3
    if group in ("立面", "街区建筑", "园林与水岸"):
        return 2
    # Large structural faces remain visible on the skyline. Smaller trim travels separately.
    a,b,c = (pos[faces[:,i]] for i in range(3))
    n = np.cross(b-a, c-a)
    area4 = np.einsum("ij,ij->i", n, n)
    return np.where(area4 >= 64., 0, np.where(area4 >= .05, 1, 2))


def distribute(temp, doc, raw, start):
    sizes = collections.Counter()
    tree_list = []
    samples = {}
    stats = collections.Counter()
    get = lambda i: read_attr(doc, raw, start, i)
    nodes = doc["nodes"]
    assert all(not any(k in n for k in ("translation", "scale", "rotation", "matrix"))
               for n in nodes if n.get("children"))
    for n in nodes:
        if "mesh" not in n:
            continue
        m = doc["meshes"][n["mesh"]]
        is_tree = n.get("extras",{}).get("role") == "tree"
        if is_tree:
            x,y,z = n["translation"]
            u,v = project(x,z)
            tree_list.append([n["mesh"], u,y,v,*n["rotation"],*n["scale"]])
            if n["mesh"] in samples:
                continue
            samples[n["mesh"]] = True
        else:
            assert not any(k in n for k in ("scale","rotation","matrix"))
        dx,dy,dz = (0.,0.,0.) if is_tree else n.get("translation",(0.,0.,0.))
        name = m["name"]
        for pr in m["primitives"]:
            attrs = pr["attributes"]
            assert pr.get("mode",4)==4
            pos = get(attrs["POSITION"])
            faces = get(pr["indices"]).reshape(-1,3)
            stats["input_triangles"] += len(faces)
            stats["primitive_vertices"] += len(pos)
            coords = np.empty_like(pos)
            if is_tree:
                coords[:] = pos
            else:
                coords[:,0],coords[:,2] = project(pos[:,0].astype("f8")+dx, pos[:,2].astype("f8")+dz)
                coords[:,1] = pos[:,1].astype("f8")+dy
            band = 4 if is_tree else tiers(name,coords,faces)
            if is_tree:
                keys = np.full(len(faces), 40000000 + n["mesh"],dtype=np.int32)
            elif name.startswith("horizon_"):
                keys = np.full(len(faces), (n["mesh"]//32)+1, dtype=np.int32)
            else:
                if isinstance(band,int):
                    size = SIZES[band]
                else:
                    size = np.take(SIZES,band)
                mx,mz = [(coords[faces[:,0],j]+coords[faces[:,1],j]+coords[faces[:,2],j])/3 for j in (0,2)]
                keys = (band*10000000 + (np.floor(mx/size).astype("i4")+500)*1000
                        +np.floor(mz/size).astype("i4")+500)
            order = np.argsort(keys, kind="stable")
            cuts = np.flatnonzero(np.diff(keys[order]))+1
            norms = get(attrs["NORMAL"])
            uv = get(attrs["TEXCOORD_0"]) if "TEXCOORD_0" in attrs else None
            col = get(attrs["COLOR_0"]) if "COLOR_0" in attrs else None
            flags = int(uv is not None) + 2*int(col is not None)
            for ids in np.split(order,cuts):
                if not len(ids):
                    continue
                key = int(keys[ids[0]])
                subset, rev = np.unique(faces[ids].ravel(),return_inverse=True)
                vert = np.empty((len(subset),6+2*(flags&1)+(flags>>1)),dtype="<f4")
                vert[:,:3] = coords[subset]
                vert[:,3:6] = norms[subset]
                if uv is not None: vert[:,6:8] = uv[subset]
                if col is not None:
                    assert col.dtype == np.uint8
                    vert[:,-1:].view("u1")[:] = col[subset]
                with (temp/str(key)).open("ab") as fp:
                    fp.write(HEADER.pack(pr["material"],flags,len(subset),rev.size,vert.shape[1]))
                    fp.write(vert.tobytes())
                    fp.write(rev.astype("<u4").tobytes())
                sizes[key] += len(ids)
        if n["mesh"]%1000==0 and not is_tree:
            print("mesh",n["mesh"],"triangles",stats["input_triangles"],flush=True)
    return sizes,stats,tree_list


def shuffle(array):
    """Byte planes before gzip. Decoding gives bit-identical float and color attributes."""
    return array.view("u1").reshape(len(array),-1).T.tobytes()


def bake(temp, key):
    raw = (temp/str(key)).read_bytes()
    batches = collections.defaultdict(list)
    cursor=0
    while cursor<len(raw):
        mat,flags,count,indices,stride=HEADER.unpack_from(raw,cursor)
        cursor+=HEADER.size
        v=np.frombuffer(raw,"<f4",count*stride,cursor).reshape(count,stride)
        cursor+=v.nbytes
        idx=np.frombuffer(raw,"<u4",indices,cursor)
        cursor+=idx.nbytes
        batches[mat,flags].append((v,idx))
    lo = np.full(3,np.inf)
    hi = -lo
    content=bytearray()
    tris=nv=before=0
    for (mat,flags), parts in sorted(batches.items()):
        bases=np.cumsum([0]+[len(v) for v,_ in parts[:-1]],dtype=np.uint32)
        v=np.concatenate([part[0] for part in parts])
        idx=np.concatenate([part[1]+base for part,base in zip(parts,bases)])
        lo=np.minimum(lo,v[:,:3].min(0))
        hi=np.maximum(hi,v[:,:3].max(0))
        before+=len(v)
        # Weld only identical complete vertices, retaining hard edges, UV seams and colors.
        rec=v.view("V"+str(v.strides[0])).reshape(-1)
        _,orig,remap=np.unique(rec,return_index=True,return_inverse=True)
        # Restore spatial locality after hashing/sorting.
        sort=orig.argsort()
        inverse=np.empty_like(sort,dtype=np.uint32)
        inverse[sort]=np.arange(len(sort),dtype=np.uint32)
        new=inverse[remap.reshape(-1)]
        assert np.array_equal(rec[orig[sort]][new],rec)
        v=v[orig[sort]]
        idx=new[idx]
        nv+=len(v)
        tris+=len(idx)//3
        content+=HEADER.pack(mat,flags,len(v),len(idx),v.shape[1])
        content+=shuffle(v)
        delta=np.diff(idx,prepend=np.uint32(0)).astype("<u4")
        content+=shuffle(delta)
    encoded=gzip.compress(content,compresslevel=5,mtime=0)
    assert gzip.decompress(encoded)==content
    (OUT/f"{key}.bin").write_bytes(encoded)
    return [key,*np.round(lo,3).tolist(),*np.round(hi,3).tolist(),tris,nv,len(encoded),before]


def prepare_motion(nav):
    """Keep the source building-specific stair and bridge solvers outside the repository."""
    src=nav.resolve().parents[1]
    dest=OUT/"motion"
    dest.mkdir(exist_ok=True)
    for name in ("library_walk","college_walk","axis_walk","hill_walk","south_walk",
                 "arts_walk","public_rooms","access","qing"):
        shutil.copyfile(src/(name+".mjs"),dest/(name+".mjs"))
    # Reuse the original hall/venue floor and obstacle functions without its renderer.
    venues=(src/"venue_view.js").read_text("utf8")
    geometry=venues[venues.index(" let plans="):venues.index(" // A local grid")]
    checks=venues[venues.index("  for(const obstacle of nav.detail.squares)"):venues.index(" let index=-1")]
    (dest/"venue_surface.mjs").write_text("export function venueSurface(nav){\n"+geometry+
             " function clear(x,z){\n"+checks+" return {floor,clear}\n}\n",encoding="utf8")
    original=json.loads(nav.read_bytes())
    needed={k:original[k] for k in ("A","B","R","detail","access","overpass","doors")}
    (dest/"walk.json").write_text(dump(needed),encoding="utf8")


def build(model,nav):
    doc,raw,start=load_glb(model)
    assert doc['scenes'][0]['extras']['longitude0']==112.935
    OUT.mkdir(exist_ok=True)
    prepare_motion(nav)
    from world_landscape import write_landscape
    write_landscape(doc,raw,start,nav,OUT,read_attr,project)
    for i,im in enumerate(doc["images"]):
        v=doc["bufferViews"][im["bufferView"]]
        j=start+v.get("byteOffset",0)
        assert im["mimeType"]=="image/jpeg"
        (OUT/f"{i}.jpg").write_bytes(raw[j:j+v["byteLength"]])
    with tempfile.TemporaryDirectory(prefix="world-work-",dir=ROOT) as tmp:
        sizes,stats,trees=distribute(Path(tmp),doc,raw,start)
        raw.close()
        print("Packing",len(sizes),"batches",flush=True)
        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
            parts=list(pool.map(lambda k:bake(Path(tmp),k),sorted(sizes)))
    assert sum(r[7] for r in parts)==stats["input_triangles"]
    assert all(r[7]==sizes[r[0]] for r in parts)
    stats.update(dict(instance_count=len(trees),source_bytes=model.stat().st_size,
                      stored_vertices=sum(r[8] for r in parts),referenced_vertices=sum(r[10] for r in parts),
                      binary_bytes=sum(r[9] for r in parts)))
    manifest=dict(format=1,copyright=doc['asset']['copyright'],parts=[r[:10] for r in parts],
                  materials=doc["materials"],textures=doc["textures"],trees=trees,
                  nav=terrain(json.loads(nav.read_bytes())))
    (OUT/"index.json").write_text(dump(manifest),encoding="utf8")
    with model.open("rb") as source:
        sha=hashlib.sha256()
        for block in iter(lambda:source.read(2**20),b""):
            sha.update(block)
        digest=sha.hexdigest()
    report=dict(stats,source_sha256=digest,
                bands={name:dict(chunks=sum(r[0]//10000000==i for r in parts),
                       triangles=sum(r[7] for r in parts if r[0]//10000000==i),
                       bytes=sum(r[9] for r in parts if r[0]//10000000==i)) for i,name in enumerate(BANDS)})
    report["transfer_bytes"]=stats["binary_bytes"]+sum(p.stat().st_size for p in OUT.glob("*.jpg"))+(OUT/"index.json").stat().st_size
    (OUT/"report.json").write_text(json.dumps(report,indent=2),encoding="utf8")
    print(json.dumps(report,indent=2))


if __name__=="__main__":
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("world",type=Path,help="CSU-World.glb")
    cli.add_argument("nav",type=Path,help="Geo13/unit_work/nav.json")
    args=cli.parse_args()
    build(args.world,args.nav)
