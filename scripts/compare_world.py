"""Compare unmerged GLB accessors with the in-game stream at three fixed camera positions."""
import argparse
import gzip
from http.server import ThreadingHTTPServer
import json
import os
import re
import shutil
import struct
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from pack_world import ROOT,OUT,dump,load_glb,read_attr,project
from dev_server import NoCacheHandler

CAMERAS=[
    ["潇湘 · 图书馆",604.3,1.37,215.2,673,13,219],
    ["麓南 · 荷花池",12,10.54,-1093,19,11.6,-1133],
    ["岳麓山 · 牌楼",-478,16.87,-1372,-504,19,-1400]
]


def extract(source,dest):
    # Independent reference geometry, in source vertex order. No welding, tile sorting,
    # vertex shuffling or delta coding. Limit the audit to a local, fixed near frustum.
    doc,raw,start=load_glb(source)
    for number,(_,x,y,z,*_) in enumerate(CAMERAS):
        with gzip.open(dest/f'{number}.raw.gz','wb',compresslevel=1) as fp:
            for node in doc['nodes']:
                if 'mesh' not in node:continue
                mesh=doc['meshes'][node['mesh']]
                tx,ty,tz=node.get('translation',(0,0,0))
                tree='rotation' in node
                if tree:
                    X,Z=project(tx,tz)
                    if (X-x)**2+(Z-z)**2 > 110**2:continue
                for pr in mesh['primitives']:
                    attr=pr['attributes']
                    a=doc['accessors'][attr['POSITION']]
                    if not tree:
                        left,top=project(a['min'][0]+tx,a['min'][2]+tz)
                        right,bottom=project(a['max'][0]+tx,a['max'][2]+tz)
                        if max(0,left-x,x-right)**2+max(0,top-z,z-bottom)**2>113**2:continue
                    channels=[v for v in ['POSITION','NORMAL','TEXCOORD_0','COLOR_0'] if v in attr]
                    arrays=[read_attr(doc,raw,start,attr[k]).copy() for k in channels]
                    pos=arrays[0]
                    if not tree:
                        X,Z=project(pos[:,0].astype('f8')+tx,pos[:,2].astype('f8')+tz)
                        pos[:,0]=X;pos[:,2]=Z;pos[:,1]=pos[:,1].astype('f8')+ty
                    indices=read_attr(doc,raw,start,pr['indices'])
                    flags=int('TEXCOORD_0' in channels)+2*int('COLOR_0' in channels)
                    fp.write(struct.pack('<5I',pr['material'],flags,len(pos),len(indices),int(tree)))
                    if tree:fp.write(struct.pack('<10f',X,ty,Z,*node['rotation'],*node['scale']))
                    for arr in arrays:fp.write(arr.tobytes())
                    fp.write(indices.tobytes())
        print('View',number,(dest/f'{number}.raw.gz').stat().st_size,flush=True)


def build_page():
    source=json.loads((OUT/'index.json').read_bytes())
    overlay={k:source[k] for k in ['materials','textures','trees','parts']}
    bundle=subprocess.check_output(['node', 'node_modules/esbuild/bin/esbuild',
          'scripts/compare_world.mjs','--bundle','--minify','--target=chrome106'],cwd=ROOT).decode()
    return ("""<!doctype html><html lang="zh"><meta charset="utf-8"><title>三校区 · 同机位对照</title>
<style>body{background:#f6f5ef;color:#153a36;font:15px system-ui;margin:22px auto;width:1150px}
header,section{display:grid;grid-template-columns:1fr 1fr;gap:14px}section{margin-bottom:14px}canvas{width:100%;display:block}
h1{font-size:21px;margin:0}h2{font-size:16px;margin:14px 0 7px}p{margin:6px 0}output{color:#835521}</style>
<h1>中南大学三校区 · 同机位近景对照</h1><p>校验静态模型与材质。统一光照，视锥远裁面 76 米，省略动态角色和车辆。</p>
<main></main><output>加载中</output><script>globalThis.CSU_WORLD="""+dump(overlay)+
    ';globalThis.cameras='+dump(CAMERAS)+';</script><script>'+bundle+'</script></html>').encode()


if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('source',type=Path)
    cli.add_argument('--port',type=int,default=18926)
    args=cli.parse_args()
    with tempfile.TemporaryDirectory(prefix='world-work-',dir=ROOT) as tmp:
        dest=Path(tmp)
        extract(args.source,dest)
        page=build_page()
        class Handler(NoCacheHandler):
            def do_GET(self):
                if self.path.startswith('/campus-world/'):return super().do_GET()
                if self.path=='/':
                    self.send_response(200)
                    self.send_header('Content-Type','text/html; charset=utf-8')
                    self.send_header('Content-Length',str(len(page)))
                    self.end_headers()
                    self.wfile.write(page)
                elif re.fullmatch(r'/[0-2]\.raw\.gz',self.path):
                    p=dest/self.path[1:]
                    self.send_response(200)
                    self.send_header('Content-Type','application/octet-stream')
                    self.send_header('Content-Length',str(p.stat().st_size))
                    self.end_headers()
                    with p.open('rb') as src:shutil.copyfileobj(src,self.wfile)
                else:self.send_error(404)
        with ThreadingHTTPServer(('127.0.0.1',args.port),Handler) as httpd:
            print(f'http://127.0.0.1:{args.port}/',flush=True)
            try:httpd.serve_forever()
            except KeyboardInterrupt:pass
