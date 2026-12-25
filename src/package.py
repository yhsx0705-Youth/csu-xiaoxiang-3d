import subprocess,os,base64,gzip
from pathlib import Path
modules=Path(os.getenv('CSU_MODULES','node_modules'))
os.environ['NODE_PATH']=str(modules)
esbuild=modules/'@esbuild/win32-x64'/'esbuild.exe'
if not esbuild.exists():esbuild=modules/'.bin'/'esbuild'
if not esbuild.exists():esbuild=modules/'.bin'/'esbuild.cmd'
js=subprocess.check_output([str(esbuild),'src/launch.js','--bundle','--minify','--legal-comments=inline','--target=chrome106']).decode()
for key,fn in [('MIRRORLEFTDATA','mirror_left.jpg'),('MIRRORRIGHTDATA','mirror_right.jpg'),('DAYLIGHTDATA','kloofendal_38d_partly_cloudy_puresky.hdr'),('SUNSETDATA','qwantani_sunset_puresky.hdr'),('BARKFILE','bark_platanus.jpg')]:
 assert js.count(key)==1
 js=js.replace(key,base64.b64encode((Path('assets')/fn).read_bytes()).decode())
base64_glb=base64.b64encode(gzip.compress(Path('campus.glb').read_bytes(),compresslevel=4)).decode()
page=Path('src/page.html').read_text(encoding='utf8').replace('/*APP*/',js.replace('BINARYDATA',base64_glb))
page=page.replace('CSUEMBLEMDATA',base64.b64encode(Path('assets/campus.svg').read_bytes()).decode())
page=page.replace('<script>','<script>/*'+(modules/'three/LICENSE').read_text(encoding='utf8')+'*/\n')
Path('潇湘校区-V10漫游.html').write_text(page,encoding='utf8')
print(len(page))
if Path("campus-world/index.json").is_file():
 import sys
 sys.path.insert(0,str(Path("scripts").resolve()))
 from world_build import build_world
 build_world(page,base64_glb,esbuild)
