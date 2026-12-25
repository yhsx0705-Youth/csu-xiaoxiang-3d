import * as T from 'three'
import {createGroves} from './worldGroves.js'
import {finishMaterial} from './worldFinish.js'
import {waterways} from './worldWater.js'
import {fitWindows,grassDetail} from './worldEnvelope.js'
import {world,enhanced,ground,worldFloor,worldWater,worldObstacle,bindSurface,freeSurface} from './worldGround.js'

// The file contains little-endian byte planes and unsigned delta indices.
// Rebuild the original full-precision vertex layout, including hard normals and UV seams.
export function decodeTile(buffer){
 const bytes=new Uint8Array(buffer),view=new DataView(buffer),rows=[]
 let offset=0
 function columns(count,stride){
  if(offset+count*stride>bytes.length)throw Error('模型分块不完整')
  const out=new Uint8Array(count*stride)
  for(let col=0;col<stride;col++)
   for(let row=col;row<out.length;row+=stride)out[row]=bytes[offset++]
  return out.buffer
 }
 while(offset<bytes.length){
  const [mat,flags,n,ni,stride]=[0,4,8,12,16].map(k=>view.getUint32(offset+k,true))
  offset+=20
  if(!n||!ni||ni%3||stride!==6+2*(flags&1)+(flags>>1))throw Error('模型分块格式不正确')
  const data=columns(n,stride*4)
  const idx=new Uint32Array(columns(ni,4))
  for(let i=1;i<ni;i++)idx[i]+=idx[i-1]
  const g=new T.BufferGeometry(),a=new T.InterleavedBuffer(new Float32Array(data),stride)
  g.setAttribute('position',new T.InterleavedBufferAttribute(a,3,0))
  g.setAttribute('normal',new T.InterleavedBufferAttribute(a,3,3))
  if(flags&1)g.setAttribute('uv',new T.InterleavedBufferAttribute(a,2,6))
  if(flags&2){
   const src=new Uint32Array(data),col=new Uint32Array(n)
   for(let i=0;i<n;i++)col[i]=src[stride*i+stride-1]
   g.setAttribute('color',new T.BufferAttribute(new Uint8Array(col.buffer),4,true))
  }
  g.setIndex(new T.BufferAttribute(n<65536?new Uint16Array(idx):idx,1))
  g.computeBoundingSphere()
  rows.push({g,mat,flags})
 }
 return rows
}

async function dataFile(file){
 const response=await fetch('/campus-world/'+file)
 if(!response.ok)throw Error(file+' · '+response.status)
 return response
}
export async function tile(key){
 const res=await dataFile(key+'.bin')
 const stream=res.body.pipeThrough(new DecompressionStream('gzip'))
 return decodeTile(await new Response(stream).arrayBuffer())
}
export async function library(){
 const textures=await Promise.all(world.textures.map(async ({source},index)=>{
  const file=await dataFile(source+'.jpg')
  const bitmap=await createImageBitmap(await file.blob(),{colorSpaceConversion:'none'})
  const texture=new T.Texture(bitmap)
  texture.flipY=false
  if(world.materials.some(m=>m.pbrMetallicRoughness.baseColorTexture?.index===index))texture.colorSpace=T.SRGBColorSpace
  texture.wrapS=texture.wrapT=T.RepeatWrapping
  texture.anisotropy=4;texture.needsUpdate=true
  return texture
 }))
 const cache=new Map()
 return (id,flags)=>{
  const key=id*4+flags
  if(cache.has(key))return cache.get(key)
  const m=world.materials[id],p=m.pbrMetallicRoughness
  const mat=new T.MeshStandardMaterial({
   vertexColors:!!(flags&2),side:m.doubleSided?T.DoubleSide:T.FrontSide,
   roughness:p.roughnessFactor??1,metalness:p.metallicFactor??1
  })
  mat.name=m.name
  if(p.baseColorFactor)mat.color.fromArray(p.baseColorFactor)
  if(m.emissiveFactor)mat.emissive.fromArray(m.emissiveFactor)
  if(flags&1){
   if(p.baseColorTexture)mat.map=textures[p.baseColorTexture.index]
   if(p.metallicRoughnessTexture)mat.roughnessMap=mat.metalnessMap=textures[p.metallicRoughnessTexture.index]
   if(m.normalTexture){
    mat.normalMap=textures[m.normalTexture.index]
    mat.normalScale.setScalar(m.normalTexture.scale??1)
   }
  }
  if(enhanced)finishMaterial(mat,id)
  cache.set(key,mat)
  return mat
 }
}

// Each of the six tree models is uploaded only once. Distant trees use a shared silhouette.
export function canopy(scene,prototypes,material){
 const sets=[],obj=new T.Object3D()
 const crownGeo=new T.IcosahedronGeometry(1,0)
 const crownMat=new T.MeshLambertMaterial({color:0x547338})
 const far=new T.InstancedMesh(crownGeo,crownMat,world.trees.length)
 far.frustumCulled=false;far.count=0;scene.add(far)
 for(const [key,rows] of prototypes){
  const entries=world.trees.filter(t=>t[0]===key-40000000)
  const parts=rows.map(({g,mat,flags})=>{
   const mesh=new T.InstancedMesh(g,material(mat,flags),entries.length)
   mesh.count=0;mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false
   scene.add(mesh);return mesh
  })
  sets.push({entries,parts})
 }
 return (X,Z,radius,vertical)=>{
  far.count=0
  for(const {entries,parts} of sets){
   let count=0
   for(const t of entries){
    const [,x,y,z]=t
    const d=(X-x)**2+(Z-z)**2+vertical**2
    if(d>radius**2){
     if(d<1500**2){
      obj.position.set(x,y+6*t[8],z);obj.quaternion.identity();obj.scale.set(3*t[8],4*t[9],3*t[10]);obj.updateMatrix()
      far.setMatrixAt(far.count++,obj.matrix)
     }
     continue
    }
    obj.position.set(x,y,z);obj.quaternion.fromArray(t,4);obj.scale.fromArray(t,8);obj.updateMatrix()
    for(const part of parts)part.setMatrixAt(count,obj.matrix)
    count++
   }
   for(const part of parts){part.count=count;part.instanceMatrix.needsUpdate=true}
  }
  far.instanceMatrix.needsUpdate=true
 }
}

export async function mountWorld(scene,draw){
 if(world.format!==1)throw Error('请重新生成模型分块')
 const params=new URLSearchParams(location.search),reference=params.get('quality')==='reference'
 const debug=params.has('debug'),status=document.createElement('output')
 status.id='terrain-state'
 status.style.cssText='position:fixed;left:50%;bottom:79px;transform:translateX(-50%);font:12px/1.5 system-ui;color:#fff;background:#123c39db;padding:5px 13px;border-radius:20px;pointer-events:none;z-index:14;white-space:nowrap'
 document.body.append(status);status.textContent='正在准备三校区模型…'
 const [material,trees]=await Promise.all([library(),enhanced?[]:Promise.all(world.parts.filter(p=>p[0]>=40000000).map(async p=>[p[0],await tile(p[0])]))])
 const grove=enhanced?createGroves(scene):null
 const updateTrees=grove?.update||canopy(scene,trees,material)
 const pools=enhanced?waterways(scene,draw):null
 const grass=enhanced?grassDetail(scene,world,ground,worldObstacle,worldWater):null
 const tiles=world.parts.filter(p=>p[0]<40000000).map(p=>({
  key:p[0],band:Math.floor(p[0]/10000000),tri:p[7],bytes:p[9],
  box:new T.Box3(new T.Vector3(...p.slice(1,4)),new T.Vector3(...p.slice(4,7))),
  state:'off',cells:new Set(),items:[],tries:0,wanted:false
 }))
 let pending=0,queue=[],refresh=true,prevCompact,refreshAt=0
 const previous=new T.Vector3(Infinity,Infinity,Infinity)
 const target=new T.Vector3()
 const active=new Set()
 const frustum=new T.Frustum(),matrix=new T.Matrix4()
 function drop(t){
  active.delete(t);freeSurface(t)
  for(const obj of t.items){obj.removeFromParent();if(obj.isInstancedMesh)obj.dispose();else obj.geometry.dispose()}
  t.items.length=0;t.state='off'
 }
 function show(t,rows){
  if(!t.wanted){t.state='off';for(const {g} of rows)g.dispose();return}
  for(const {g,mat,flags} of rows){
   if(enhanced&&t.band===1&&mat===14){g.dispose();continue}
   const m=new T.Mesh(g,material(mat,flags))
   if(t.band<=1)bindSurface(g,mat,t)
   m.name=(mat===10||mat===29)?'后湖与麓南水系':'三校区地景'
   m.matrixAutoUpdate=false;m.receiveShadow=true
   m.castShadow=(t.band>0||enhanced&&t.key>100)&&![2,4,10,29,30].includes(mat)
   scene.add(m);t.items.push(m)
   if(enhanced&&mat===9){
    const frame=fitWindows(g)
    if(frame){scene.add(frame);t.items.push(frame)}
   }
  }
  active.add(t);t.state='ready';t.tries=0;refresh=true
 }
 async function fetchOne(t){
  t.state='fetching';pending++
  try{show(t,await tile(t.key))}
  catch(e){
   t.state='off';t.tries++
   if(t.tries<3&&t.wanted)queue.push(t)
   else if(t.wanted){t.state='error';console.error('模型分块',t.key,e)}
  }finally{pending--;pump()}
 }
 function pump(){
  while(pending<4&&queue.length){
   const t=queue.shift()
   if(t.wanted&&t.state==='off')fetchOne(t)
  }
  if(pending||queue.length){
   status.hidden=false;status.textContent='正在加载周边景物 · '+(pending+queue.length)
  }else{
   const errors=tiles.filter(t=>t.wanted&&t.state==='error')
   status.hidden=!debug&&!errors.length
   status.textContent=errors.length?'有 '+errors.length+' 块加载失败，请刷新重试':
    debug?'三校区 · 已载入 '+active.size+' 块 · '+([...active].reduce((s,t)=>s+t.bytes,0)/1e6).toFixed(1)+' MB':''
   draw.shadowMap.needsUpdate=true;refresh=true
  }
 }
 function plan(x,z,vertical,compact,view){
  const radii=reference?[2100,740,320,205]:compact?[980,330,115,66]:[1450,495,190,112]
  // When the user zooms out keep the terrain, roads and building silhouettes.
  const sky=vertical>420
  if(enhanced&&!compact){
   radii[0]=Math.max(1920,radii[0]);radii[1]=Math.max(radii[1],vertical>55?810:570)
   radii[2]=Math.max(radii[2],Math.min(365,vertical*.72+212))
   radii[3]=Math.max(radii[3],141)
  }
  if(sky)radii[0]=5100
  if(vertical>900)radii[1]=Math.min(1380,vertical*.65)
  if(view){
   view.updateMatrixWorld()
   frustum.setFromProjectionMatrix(matrix.multiplyMatrices(view.projectionMatrix,view.matrixWorldInverse))
  }
  queue=[]
  for(const t of tiles){
   const b=t.box,band=t.band
   const dx=Math.max(b.min.x-x,x-b.max.x,0),dz=Math.max(b.min.z-z,z-b.max.z,0)
   const d=Math.hypot(dx,dz,band>=2?vertical*.82:0)
   const linger=t.state==='ready'?(band<2?80:24):0
   t.wanted=d<=radii[band]+linger
   if(t.wanted){
    if(t.state==='off'){
     t.priority=d+[0,15,24,55][band]+(view&&!frustum.intersectsBox(b)?115:0)
     if(t.key<100)t.priority+=480
     queue.push(t)
    }
   }else{
    if(t.state==='ready')drop(t)
    if(t.state==='error'){t.tries=0;t.state='off'}
   }
  }
  queue.sort((a,b)=>a.priority-b.priority)
  updateTrees(x,z,reference?175:compact?67:105,vertical)
  pump()
 }
 // Prime the entry square before the role selection closes.
 plan(604,215,0,false,null)
 return {
  tick(cam,ctrl,compact,viewer=cam){
   grove?.tick(performance.now()*.001)
   pools?.tick(viewer,compact,performance.now()*.001)
   const view=cam.position,focus=ctrl.enabled?ctrl.target:view
   if(enhanced&&ctrl.enabled){
    const f=ctrl.getDistance()>520 ? .54 : .44
    target.set(T.MathUtils.lerp(focus.x,view.x,f),Math.max(0,view.y-ground(view.x,view.z)-3),T.MathUtils.lerp(focus.z,view.z,f))
   }else target.set(focus.x,Math.max(0,view.y-ground(view.x,view.z)-3),focus.z)
   if(grass)grass(view.x,view.z,target.y,compact,worldFloor)
   if(previous.distanceToSquared(target)>64||prevCompact!==compact){
    previous.copy(target);prevCompact=compact;plan(target.x,target.z,target.y,compact,cam)
   }
   if(refresh&&performance.now()-refreshAt>350){
    draw.shadowMap.needsUpdate=true;refreshAt=performance.now();refresh=false
   }
  },
  get busy(){return pending>0||queue.length>0},
  get dirty(){return refresh||pending>0}
 }
}
