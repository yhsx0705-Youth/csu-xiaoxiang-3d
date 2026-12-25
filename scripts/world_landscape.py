"""Extract georeferenced roots, crown heights, roof profiles and water levels for the real-time viewer."""
from pathlib import Path
import json
import numpy as np


def write_landscape(doc,raw,start,nav_path,out,read_attr,project):
    nav=json.loads(Path(nav_path).read_bytes())
    roots=[]
    woods=[]
    levels={}
    for mesh in doc["meshes"]:
        name=mesh["name"]
        for pr in mesh["primitives"]:
            if pr["material"]==10 and name.startswith("park_"):
                pos=read_attr(doc,raw,start,pr["attributes"]["POSITION"])
                levels[name[5:]]=round(float(pos[0,1]),4)
            if not name.startswith(("trees_","avenue_","ridge_")):
                continue
            pos=read_attr(doc,raw,start,pr["attributes"]["POSITION"])
            if name.startswith("ridge_"):
                clump=pos.reshape(-1,12,3)
                center=clump.mean(1)
                x,z=project(center[:,0],center[:,2])
                radius=np.ptp(clump,axis=1)
                packed=np.column_stack([x*10,center[:,1]*10,z*10,radius[:,0]*10,radius[:,1]*10])
                woods.extend(np.rint(packed).astype(int).tolist())
            else:
                trees=pos.reshape(-1,94,3)
                x,z=project(trees[:,0,0]+.135,trees[:,0,2]+.135)
                height=np.ptp(trees[:,:,1],axis=1)
                packed=np.column_stack([x*100,(trees[:,0,1]+.18)*100,z*100,height*100])
                roots.extend(np.rint(packed).astype(int).tolist())
    planes=[levels[water[3]] for water in nav["water"]]
    walk={r["i"]:r["walk"] for r in nav["detail"]["visitIDs"].values() if "walk" in r}
    def local(p):
        x,y,z=p
        a,b=project(x,z)
        return [round(a,4),round(y,4),round(b,4)]
    cameras=[[name,local(p),local(q),bool(walk.get(i,False))] for i,(name,p,q) in enumerate(nav['detail']['poi'])]
    details=dict(roots=roots,woods=woods,pondY=planes,views=cameras)
    (out/"landscape.json").write_text(json.dumps(details,separators=(',',':')),encoding="utf8")
    print("Landscape",len(roots),"street trees,",len(woods),"forest crowns,",len(planes),"water levels")


if __name__=="__main__":
    import argparse
    from pack_world import load_glb, OUT, project, read_attr
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source',type=Path)
    parser.add_argument('nav',type=Path)
    args=parser.parse_args()
    d,buf,base=load_glb(args.source)
    write_landscape(d,buf,base,args.nav,OUT,read_attr,project)
    buf.close()
