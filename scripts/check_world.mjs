// Run after pack_world.py with Node 20+ and the project's locked esbuild.
import {build} from 'esbuild'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
const read=f=>readFileSync('campus-world/'+f)
const world=globalThis.CSU_WORLD=JSON.parse(read('index.json'))
world.landscape=JSON.parse(read('landscape.json'))
const modules=['worldGround','worldLayer','worldGuide','fieldBook','story','campuslife','walkers','traffic']
const bundle=await build({stdin:{contents:"import './scripts/world_motion.mjs';\n"+modules.map(m=>"export * from './src/"+m+".js';").join('\n'),resolveDir:process.cwd()},bundle:true,write:false,platform:'node',format:'cjs',
 plugins:[{name:'observations',setup(ctx){
  ctx.onLoad({filter:/[\\/]audio\.js$/},()=>({contents:'export default {}'}))
  ctx.onLoad({filter:/[\\/]campuslife\.js$/},({path})=>({contents:readFileSync(path,'utf8')+'\nexport {CLASSROOMS,ERRAND_POOL}'}))
  ctx.onLoad({filter:/[\\/]walkers\.js$/},({path})=>({contents:readFileSync(path,'utf8')+'\nexport {routes}'}))
 }}]})
const target={exports:{}}
new Function('module','exports','require',bundle.outputFiles[0].text)(target,target.exports,createRequire(import.meta.url))
const {worldObstacle,worldWater,worldFloor,decodeTile,assignments,stops,CHAPTERS,SHOPS,CLASSROOMS,ERRAND_POOL,routes,parked}=target.exports
const blocked=(x,z)=>worldObstacle(x,z)||worldWater(x,z)
const fails=[],total={}
function probe(group,x,z){
 if(!Number.isFinite(x)||!Number.isFinite(z))return
 const y=worldFloor(x,z)
 total[group]=(total[group]||0)+1
 if(blocked(x,z)||!Number.isFinite(y))fails.push({group,x,z,y})
}
for(const c of CHAPTERS){
 probe('chapterSpawn',c.spawn.x,c.spawn.z)
 for(const s of c.steps)probe('chapterTargets',s.x,s.z)
}
for(const s of SHOPS)probe('shop',s.x,s.z)
for(const s of CLASSROOMS)probe('class',s.x,s.z)
for(const s of ERRAND_POOL){probe('pickup',s.fx,s.fz);probe('delivery',s.tx,s.tz)}
const stations=readFileSync('src/app.js','utf8').split('const STATIONS=[')[1].split('\n]')[0]
for(const [,x,z] of stations.matchAll(/'[^']+',(-?[\d.]+),(-?[\d.]+)/g))probe('bike',+x,+z)
for(const [,,name,,[x,z,u,v]] of stops){
 const len=Math.hypot(x-u,z-v)
 probe('visit',x,z)
 const a=x+((u-x)*3.88+(v-z)*1.65)/len,b=z+((v-z)*3.88-(u-x)*1.65)/len
 probe('guide',a,b)
 if(parked(x,z)||parked(a,b))console.log('parking near',name)
}
let walkway=0,samples=0
function streetClear(x,z,eye){
 return !worldObstacle(x,z,.3,eye)&&!worldWater(x,z)&&!parked(x,z)
}
for(const [name,[x,y,z],to,walk] of world.landscape.views){
 assert([x,y,z,...to].every(Number.isFinite),name)
 if(!walk)continue
 walkway++
 const h=worldFloor(x,z,y)
 if(!streetClear(x,z,y)||!Number.isFinite(h))fails.push({place:name,issue:'landing'})
}
for(const [,name,,[x,y,z],[u,h,v]] of assignments){
 let floorEye=y
 const steps=Math.ceil(Math.hypot(x-u,z-v)/.1)
 for(let i=0;i<=steps;i++){
  const a=x+(u-x)*i/steps,b=z+(v-z)*i/steps,elevation=worldFloor(a,b,floorEye)
  if(!streetClear(a,b,floorEye)||Math.abs(elevation+1.82-floorEye)>.59){
   fails.push({name,i,issue:'surface discontinuity'});break
  }
  floorEye=elevation+1.82;samples++
 }
 if(Math.abs(floorEye-h)>=1.48)fails.push({name,issue:'different floor'})
}
let characterCount=0
for(let id=0;id<6;id++){
 const file=read((71000000+id)+'.bin')
 assert.equal(file.readUInt32LE(0),0x46546c67)
 assert.equal(file.readUInt32LE(8),file.length)
 const rig=JSON.parse(file.subarray(20,20+file.readUInt32LE(12)))
 assert.equal(rig.skins[0].joints.length,16)
 assert.equal(rig.images.length>=7,true)
 for(const mesh of rig.meshes){
  const a=mesh.primitives[0].attributes
  assert(['POSITION','NORMAL','JOINTS_0','WEIGHTS_0','TEXCOORD_0'].every(k=>rig.accessors[a[k]].count===rig.accessors[a.POSITION].count))
 }
 if(id===5)assert.equal(rig.nodes[0].extras.displayName,'贝拉克')
 characterCount++
}
console.log(JSON.stringify({views:world.landscape.views.length,walkway,assignments:assignments.length,samples,characterCount}))
const counts={...total,walkingRoutes:routes.length,failures:fails}
console.log(JSON.stringify(counts))
if(fails.length)process.exitCode=1
if(!process.argv.includes('--quick')){
 let triangles=0,vertices=0,files=0
 for(const [key,,,,,,,tri,nv,bytes] of world.parts){
  const z=read(key+'.bin')
  assert.equal(z.length,bytes)
  const data=gunzipSync(z)
  const rows=decodeTile(data.buffer.slice(data.byteOffset,data.byteOffset+data.length))
  let t=0,n=0
  for(const {g,mat} of rows){
   assert(world.materials[mat])
   assert(Number.isFinite(g.boundingSphere.radius))
   const index=g.index.array, size=g.attributes.position.count
   for(let i=0;i<index.length;i++)if(index[i]>=size)throw Error('Index outside tile '+key)
   n+=size;t+=index.length/3;g.dispose()
  }
  assert.equal(t,tri);assert.equal(n,nv)
  triangles+=t;vertices+=n;files++
 }
 const report=JSON.parse(read('report.json'))
 assert.equal(triangles,report.input_triangles)
 assert.equal(vertices,report.stored_vertices)
 assert.equal(world.trees.length,report.instance_count)
 console.log(JSON.stringify({files,triangles,vertices,trees:world.trees.length}))
}
