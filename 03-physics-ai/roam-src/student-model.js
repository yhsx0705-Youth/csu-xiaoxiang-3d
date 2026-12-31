import * as T from 'three'
import {motionTargets,expression} from './student-pose.js'
import {attention} from './student-attention.js'
import {faceUV,complexionShader,tintShader} from './student-face.js'
import atlas from './students/complexion.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import lin from './students/student1.js'
import zhou from './students/student2.js'
import su from './students/student3.js'
import chen from './students/student4.js'
import xu from './students/student5.js'
import barack from './students/student6.js'

const packs=[lin,zhou,su,chen,xu,barack]
export const students=packs.map(({name,height})=>({name,height}))
const cache=new Map(),ready=new Map()
const SAVE='csu.roam.student.v1'
// Runners and challenge riders come from a separate pool. Their legacy
// animate() calls omit distance, so obtain the viewer from their own scene.
const observers=new WeakMap()
const point=new T.Vector3()
export function observeStudents(scene,player){
  observers.set(scene,player)
}
export function viewSample(actor,p){
  if(Number.isFinite(p.distance))return p
  let scene=actor.parent
  while(scene&&!scene.isScene)scene=scene.parent
  const viewer=observers.get(scene)
  if(!viewer)return p
  actor.getWorldPosition(point)
  const distance=Math.hypot(point.x-viewer.x,point.z-viewer.z)
  const low=!!viewer.rush||viewer.quality==='流畅'
  return {...p,distance,low}
}
export function validStudent(index){
  return Number.isInteger(index)&&index>=0&&index<packs.length
}
export function getStudent(){
  try{
    const index=Number(localStorage.getItem(SAVE))
    if(validStudent(index))return index
  }catch{}
  return 0
}
export function saveStudent(index){
  if(!validStudent(index))return false
  try{localStorage.setItem(SAVE,String(index));return true}catch{return false}
}

function bytes(base64){
  if(Uint8Array.fromBase64)return Uint8Array.fromBase64(base64)
  const text=atob(base64),raw=new Uint8Array(text.length)
  for(let i=0;i<text.length;i++)raw[i]=text.charCodeAt(i)
  return raw
}

// Rebuild one shared vertex buffer set for all distances and both helmet states.
// Joint indices refer to the existing IK hierarchy in actors.js.
function helmetRange(indices,hair,position){
  // The upper shell covers the crown, not the nape or a braid. Partition
  // the last material in-place before uploading the shared index buffer.
  let visible=indices.length-hair
  for(let i=visible;i<indices.length;i+=3){
    const a=position.getY(indices[i]),b=position.getY(indices[i+1]),c=position.getY(indices[i+2])
    if(Math.max(a,b,c)>.734||Math.min(a,b,c)>.695)continue
    for(let j=0;j<3;j++){
      const value=indices[visible+j]
      indices[visible+j]=indices[i+j]
      indices[i+j]=value
    }
    visible+=3
  }
  return visible
}

function unpack(pack){
  const count=pack.count,data=new Uint8Array(count*20),view=new DataView(data.buffer)
  MeshoptDecoder.decodeVertexBuffer(data,count,20,bytes(pack.vertices))
  const position=new Float32Array(count*3),normal=new Int8Array(count*3)
  const uv=new Uint16Array(count*2),joints=new Uint8Array(count*4),weights=new Uint8Array(count*4)
  const color=new Float32Array(count*3),surface=new Uint8Array(count)
  for(let i=0;i<count;i++){
    const start=i*20
    for(let k=0;k<3;k++){
      position[i*3+k]=view.getInt16(start+2*k,true)/24000
      normal[i*3+k]=view.getInt8(start+10+k)
    }
    uv[i*2]=view.getUint16(start+6,true)
    uv[i*2+1]=view.getUint16(start+8,true)
    const part=surface[i]=data[start+13]
    // The source sneaker includes a sock mesh. Fit its covered section under
    // the trouser leg without changing the toe, heel or sole contact point.
    if(part===3&&position[3*i+1]>-.83){
      const amount=.47*T.MathUtils.smoothstep(position[3*i+1],-.83,-.792)
      const leg=Math.sign(position[3*i])*.098
      position[3*i]+=amount*(leg-position[3*i])
      position[3*i+2]+=amount*(.011-position[3*i+2])
    }
    color.set(pack.colors[part],i*3)
    for(let k=0;k<4;k++){
      joints[4*i+k]=(data[start+14+(k>>1)]>>((k%2)*4))&15
      weights[4*i+k]=data[start+16+k]
    }
  }
  const attributes={
    position:new T.BufferAttribute(position,3),
    normal:new T.BufferAttribute(normal,3,true),
    skinIndex:new T.BufferAttribute(joints,4),
    skinWeight:new T.BufferAttribute(weights,4,true),
    uv:new T.BufferAttribute(uv,2,true),
    color:new T.BufferAttribute(color,3),
    partId:new T.BufferAttribute(surface,1),
  }
  attributes.portraitUv=faceUV(packs.indexOf(pack),attributes)
  const targets=motionTargets(attributes)
  return pack.lod.map(({size,tri,hair},level)=>{
    const indices=new Uint16Array(size)
    MeshoptDecoder.decodeIndexBuffer(new Uint8Array(indices.buffer),size,2,bytes(tri))
    const limit=helmetRange(indices,hair,attributes.position)
    const index=new T.BufferAttribute(indices,1)
    return [false,true].map(helmet=>{
      const geo=new T.BufferGeometry()
      geo.name=pack.name+' · L'+level+(helmet?' / 戴盔':'')
      for(const name in attributes)geo.setAttribute(name,attributes[name])
      geo.setIndex(index)
      geo.morphAttributes.position=targets
      geo.morphTargetsRelative=true
      geo.setDrawRange(0,helmet?limit:size)
      return geo
    })
  })
}

const tone=[[.91,.88,.98],[.95,.87,.92],[.88,.82,.94],[1,.93,1.04],[.91,.87,.96],[2.34,2.56,2.99]]
// Keep a recognisable outfit for the selectable classmates and vary the
// outer garments of the other pedestrians without allocating new textures.
const dyes=[[1,1,1],[.6,1.33,1.38],[1.19,.83,.6],[.74,.84,1.32],[1.2,.68,.98],[.88,1.27,.73]]
function fabric(name,map,face,index,seed){
  const glance={value:new T.Vector2()}
  const m=new T.MeshStandardMaterial({
    name, map, vertexColors:true,roughness:.8,metalness:0,
    side:T.DoubleSide,alphaTest:.30,alphaToCoverage:true,
  })
  m.userData.glance=glance.value
  const dye=seed<=6?0:1+Math.abs(3*seed+Math.floor(seed/6))%5
  m.userData.blink={value:0}
  m.customProgramCacheKey=()=> 'csu_student_fabric_v2'
  m.onBeforeCompile=shader=>{
    shader.uniforms.studentSheet={value:face}
    shader.uniforms.glance=glance
    shader.uniforms.blink=m.userData.blink
    shader.uniforms.sheetGain={value:index===5?.58:.91}
    shader.uniforms.coils={value:index===5?1:0}
    shader.uniforms.clothTint={value:new T.Vector3(...dyes[dye])}
    shader.uniforms.tintSkin={value:new T.Vector3(...tone[index])}
    shader.vertexShader='attribute float partId; attribute vec3 portraitUv; attribute vec3 lid; varying vec3 lidPos; varying float part; varying vec3 portrait;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\npart=partId;portrait=portraitUv;lidPos=lid;')
      .replace('#include <morphtarget_vertex>','#include <morphtarget_vertex>\n lidPos.y+=(transformed.y-position.y)*1000.;')
    shader.fragmentShader='varying float part;\n'+complexionShader+'\n'+shader.fragmentShader
      .replace('#include <map_fragment>',tintShader)
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        if (part<.5) {
          roughnessFactor=.68;
          totalEmissiveRadiance+=diffuseColor.rgb*vec3(.078,.049,.035);
        } else if(abs(part-4.)<.5) {
          roughnessFactor=.315;
          totalEmissiveRadiance+=diffuseColor.rgb*.115;
        } else if(part>6.5) {
          roughnessFactor=.925;
        }
      `)
  }
  return m
}

let complexion
function texture(packed){
  if(typeof Image==='undefined')return null
  return new Promise((resolve,reject)=>{
    const img=new Image()
    img.onload=()=>{
      const map=new T.Texture(img)
      map.colorSpace=T.SRGBColorSpace
      map.flipY=false
      map.anisotropy=4
      map.needsUpdate=true
      resolve(map)
    }
    img.onerror=()=>reject(new Error('无法读取学生模型贴图'))
    img.src='data:image/webp;base64,'+packed.atlas
  })
}
export function loadStudent(index){
  if(!validStudent(index))return Promise.reject(new RangeError('无效的角色编号'))
  if(!cache.has(index)){
    const pack=packs[index]
    complexion??=texture({atlas})
    const result=Promise.all([MeshoptDecoder.ready,texture(pack),complexion]).then(([,map,face])=>{
      const model={...students[index],levels:unpack(pack),map,face}
      ready.set(index,model)
      return model
    })
    cache.set(index,result)
  }
  return cache.get(index)
}

export function studentLevel(distance,low,previous=0){
  const near=low?5:9,far=low?14:25
  if(!Number.isFinite(distance))return 0
  if(distance>(previous===2?far-3:far))return 2
  return distance>(previous>0?near-1.25:near)?1:0
}

// Loading is optional. All synchronous callers retain the original mesh until
// both the WebP and the geometry have decoded. No animation state is discarded.
export function studentLook(seed){
  let index=seed===0?getStudent():Math.abs(Math.trunc(seed))%students.length
  let level=0,groom=false
  const personal=new Map(),focus=attention(seed)
  function select(id){
    if(!validStudent(id))return false
    index=id
    if(typeof Image!=='undefined'&&!cache.has(id)){
      loadStudent(id).catch(error=>console.warn('角色载入失败，保留原模型',error))
    }
    return true
  }
  select(index)
  return {
    select,
    get index(){return index},
    get direction(){return focus.state},
    get close(){return groom},
    dispose(){
      for(const material of personal.values())material.dispose()
      personal.clear()
    },
    apply(mesh,p){
      const model=ready.get(index)
      if(!model)return null
      level=seed?studentLevel(p.distance??14,p.low,level):0
      const range=p.low?4:8
      groom=!p.helmet&&(!seed||p.distance<range-(groom?0:.75))
      mesh.geometry=model.levels[level][p.helmet||(index===5&&groom)?1:0]
      if(!personal.has(index)){
        personal.set(index,fabric(model.name,model.map,model.face,index,seed))
      }
      mesh.material=personal.get(index)
      expression(mesh,seed,p.time||0,p.ride,p.chat,p.still)
      mesh.material.userData.blink.value=mesh.morphTargetInfluences[1]
      const {x,y}=focus.update(p)
      mesh.material.userData.glance.set(x,y)
      return model
    }
  }
}
