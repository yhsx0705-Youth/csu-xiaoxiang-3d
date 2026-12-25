"""Use the existing game bundle but embed only its vehicle prototypes."""
import base64
import gzip
import json
import struct
import subprocess
from pathlib import Path


def vehicles(glb):
    size = struct.unpack_from("<I",glb,12)[0]
    src = json.loads(glb[20:20+size])
    out = dict(asset=src["asset"],meshes=[],buffers=[],bufferViews=[],accessors=[],images=[],materials=[])
    binary = bytearray()
    for mesh in src["meshes"]:
        if not mesh["name"].startswith("_"):
            continue
        out["meshes"].append(mesh)
        for pr in mesh["primitives"]:
            assert "indices" not in pr
            for attr, index in pr["attributes"].items():
                acc=dict(src["accessors"][index])
                view=dict(src["bufferViews"][acc["bufferView"]])
                assert not view.get("byteStride") and not acc.get("byteOffset")
                start=28+size+view.get("byteOffset",0)
                view["byteOffset"]=len(binary)
                binary.extend(glb[start:start+view["byteLength"]])
                binary.extend(b"\0"*((-len(binary))%4))
                acc["bufferView"]=len(out["bufferViews"])
                out["bufferViews"].append(view)
                pr["attributes"][attr]=len(out["accessors"])
                out["accessors"].append(acc)
    out["buffers"].append(dict(byteLength=len(binary)))
    head=json.dumps(out,separators=(",",":")).encode()
    head+=b" "*(-len(head)%4)
    return (struct.pack("<4s4I",b"glTF",2,len(head)+len(binary)+28,len(head),0x4e4f534a)
            +head+struct.pack("<II",len(binary),0x004e4942)+binary)


def build_world(page, base64_glb, esbuild):
    manifest=Path("campus-world/index.json")
    if not manifest.is_file():
        return
    content=manifest.read_text("utf8").replace("<",r"\u003c")
    landscape=manifest.with_name("landscape.json")
    if landscape.is_file():
        content=content.rstrip()[:-1]+',"landscape":'+landscape.read_text("utf8")+'}'
    if all(manifest.with_name(f"{71000000+i}.bin").is_file() for i in range(6)):
        content=content.rstrip()[:-1]+',"castReady":true}'
    compressed=gzip.compress(vehicles(Path("campus.glb").read_bytes()),compresslevel=5,mtime=0)
    assert page.count(base64_glb)==1
    page=page.replace(base64_glb,base64.b64encode(compressed).decode())
    nav=subprocess.check_output([str(esbuild),"scripts/world_motion.mjs","--bundle","--minify","--target=chrome106"]).decode()
    page=page.replace("<script>", "<script>window.CSU_WORLD="+content+";"+nav+"</script>\n<script>",1)
    page=page.replace("四校区 · 麓山南路","三校区 · 全域版").replace("3D 校园漫游 V10","三校区全域 · 校园漫游")
    page=page.replace('V10 校园漫游 · 示意模型','三校区全域 · CSU-World · Copernicus Sentinel 2026 · Poly Haven')
    Path("world.html").write_text(page,encoding="utf8")
    print("Built world.html",Path("world.html").stat().st_size,"bytes")
