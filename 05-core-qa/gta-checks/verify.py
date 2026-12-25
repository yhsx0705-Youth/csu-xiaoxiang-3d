from pathlib import Path
import os,subprocess
modules=Path(os.getenv('CSU_MODULES','node_modules'))
os.environ['NODE_PATH']=str(modules)
esbuild=modules/'@esbuild/win32-x64'/'esbuild.exe'
if not esbuild.exists():esbuild=modules/'.bin'/'esbuild'
s=Path('src/app.js').read_text('utf8')
code="""
import places from './src/places.js'
import area from './src/area.json'
import {deck,floor} from './src/level.js'
import {parked} from './src/traffic.js'
const V=(x,y,z)=>({x,y,z})
const bikes=[]
"""+s[s.index('function contains('):s.index('const STATIONS=')]+s[s.index('const views='):s.index('document.querySelectorAll',s.index('const views='))]+"""
function probe(v,tag,d=6){
 let [x,z,a,b]=v
 const pos=near(x,z),r=Math.hypot(a-x,b-z)
 if(x!==pos.x||z!==pos.z){console.log('redirect',tag,x,z,'=>',pos.x,pos.z);process.exitCode=1}
 for(let t=0;t<d;t+=.1){
  const u=x+(a-x)*t/r,w=z+(b-z)*t/r
  if(!valid(u,w)){console.log('blocked at',t.toFixed(1),tag,u.toFixed(1),w.toFixed(1),parked(u,w)?'park':deck(u,w)?.edge?'rail':area.blocks.find(([p])=>contains(u,w,p))?.[2]||'other');process.exitCode=1;break}
 }
}
if(new Set(places.map(p=>p[0])).size!==places.length)throw Error('Duplicate name')
places.forEach(([name,,,,,v])=>{if(name==='教学楼 B座 · B座食堂'){const p=near(v[0],v[1]);if(Math.hypot(p.x-v[0],p.z-v[1])>.01){console.log('redirect',name);process.exitCode=1}}else probe(v,name,name==="笃行桥"?1:6)})
views.forEach((v,i)=>probe(v,'view '+i,i===11?1:6))
for(let [,a,b,c,d] of area.spans)probe([a,b,c,d],'bridge '+a,Math.hypot(a-c,b-d))
probe([604.3,215.2,655.8,211.49],'library approach',50.65)
probe([604.3,209.4,655.1,209.4],'library stair',50.7)
probe([798.8,589.25,828.3,589.25],'math entry',29.3)
probe([666.96,311.61,721.1,384.45],'east bridge walk',90.4)
for (const [x,z,X,Z] of area.fences){
 if(valid((x+X)/2,(z+Z)/2))throw Error('walk through fence')
}
probe([1036,-8,1037,14],'north approach',20)
probe([1035.7,-6,1035.7,32],'north entrance',38)
probe([719.2,258,719.2,303],'east passage',45)
probe([671.58,258,671.58,302.1],'colonnade',44)
probe([666.96,311.61,663,304],'bridge to bank',8.55)
probe([663,304,672,304],'bank to shops',9)
probe([669,303.52,724,303.52],'waterfront',54)
probe([655,257.9,700,257.9],'passage',44)
probe([-69.5,-244,-69.5,-271],'stadium steps',27)
for(let i=1;i<area.rideRoute.length;i++){
 const [x,z]=area.rideRoute[i-1],[X,Z]=area.rideRoute[i]
 probe([x,z,X,Z],"avenue "+i,Math.hypot(X-x,Z-z))
}
console.log(places.length,views.length,area.willows.length,area.banks.length)
"""
js=subprocess.check_output([str(esbuild),'--bundle','--platform=node'],input=code.encode())
subprocess.run(['node'],input=js,check=True)
