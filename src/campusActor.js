import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js'
import {atelier,group,TAU} from './figureTools.js'

function campusJersey(id){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=768
 const ctx=canvas.getContext('2d')
 const fabric=id===0?'#a33843':id===2?'#776890':'#1a7067'
 ctx.fillStyle=fabric;ctx.fillRect(0,0,768,768)
 ctx.fillStyle='#2519210c'
 for(let y=0;y<768;y+=3)ctx.fillRect(0,y,768,1)
 ctx.fillStyle='#fff1db0a'
 for(let x=0;x<768;x+=4)ctx.fillRect(x,0,1,768)
 ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.fillStyle='#fff4db';ctx.strokeStyle='#fff4db'
 if(id===0){
  ctx.font='900 110px Georgia,serif'
  ctx.lineWidth=3;ctx.strokeText('CSU',384,400)
  ctx.fillText('CSU',384,400)
  ctx.fillRect(270,458,228,4);ctx.font='bold 19px system-ui';ctx.fillText('CENTRAL SOUTH',384,483)
 }else if(id===2){
  ctx.lineWidth=3;ctx.beginPath();ctx.arc(520,385,47,0,TAU);ctx.stroke()
  ctx.font='italic bold 34px Georgia';ctx.fillText('CSU',520,381)
  ctx.fillRect(498,404,44,2)
 }else{
  ctx.lineWidth=8
  for(let j=0;j<3;j++){
   ctx.beginPath();ctx.moveTo(160,396+j*19);ctx.lineTo(374,430+j*19);ctx.lineTo(608,393+j*19);ctx.stroke()
  }
  ctx.font='bold italic 38px Georgia';ctx.fillText('CSU',510,370)
 }
 const map=new T.CanvasTexture(canvas);map.flipY=false;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}

const sources=new Map()
const sharedTextures=new Map()
export async function loadStudents(ids){
 const loader=new GLTFLoader()
 const status=document.getElementById('loading')
 const queue=ids.slice()
 async function one(){
  while(queue.length){
   const id=queue.shift()
   const res=await fetch('/campus-world/'+(71000000+id)+'.bin')
   if(!res.ok)throw Error('学生模型缺失 '+(id+1))
   const glb=await loader.parseAsync(await res.arrayBuffer(),'')
   const root=glb.scene,rig=root.getObjectByName('campusRig')
   if(!rig||!root.getObjectByName('elbow1'))throw Error('学生关节数据不完整')
   root.userData={...rig.userData}
   root.traverse(mesh=>{
    if(!mesh.isMesh)return
    mesh.frustumCulled=false;mesh.receiveShadow=true;mesh.castShadow=true
    const mat=mesh.material
    const tag=mat.name
    const reusable=['shoes','eyes'].includes(tag)?tag:tag==='skin'?(id===5?'student5':id%2?'studentB':'studentA'):null
    if(reusable&&sharedTextures.has(reusable)){
     const before=mat.map
     mat.map=sharedTextures.get(reusable)
     before.dispose()
    }else if(reusable)sharedTextures.set(reusable,mat.map)
    if(tag==='jersey'){
     mat.map=campusJersey(id);mat.color.set(0xffffff)
    }
    mat.map.anisotropy=4
    if(tag==='skin'){
     mat.roughness=.69
     mat.emissive.setRGB(.012,.004,.002)
    }else if(tag==='eyes'){
     mat.emissiveMap=mat.map;mat.emissive.setRGB(.13,.14,.15)
     mat.alphaTest=.5;mat.side=T.FrontSide;mat.roughness=.20
     mat.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
       float brown=smoothstep(.006,.054,diffuseColor.r-diffuseColor.g*1.18);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.39,.225,.139)*diffuseColor.r,brown);
      `)
     }
    }else if(tag==='brow'||tag==='lash'){
     mat.transparent=true;mat.depthWrite=false;mat.alphaTest=.025;mat.opacity=tag==='brow'?.78:.63
     mesh.castShadow=false;mesh.renderOrder=3
    }else if(tag==='hair'){
     mat.roughness=.80;mat.alphaTest=.34;mat.alphaToCoverage=true
     mat.color.multiplyScalar(id===5?1.06:1.22)
    }
   })
   addAccessories(root,id)
   sources.set(id,root)
   if(status)status.textContent='正在准备角色　'+sources.size+' / '+ids.length
  }
 }
 await Promise.all([one(),one()])
}
function addAccessories(root,id){
 const head=root.getObjectByName('head'),body=root.getObjectByName('body')
 root.updateMatrixWorld(true)
 const e=new T.Vector3().fromArray(root.userData.eye)
 const eye=head.worldToLocal(e.clone()),span=Math.abs(eye.x)
 const detail=atelier(head,'眼镜与耳饰','trim')
 if(id===2||id===3){
  for(const s of [-1,1]){
   const ring=[]
   for(let j=0;j<=40;j++){
    const t=j*TAU/40,x=s*span+Math.cos(t)*.027
    ring.push([x,eye.y+.002+.0215*Math.sin(t),eye.z-.031+.005*(x/.073)**2])
   }
   detail.sweep(id===3?0x2c2722:0x99683c,ring,id===3?.002:.0011,{steps:54})
   detail.sweep(0x423531,[[s*(span+.026),eye.y+.006,eye.z-.029],[s*.066,eye.y+.006,eye.z-.022],[s*.076,eye.y+.002,.016]],.00145)
  }
  detail.sweep(0x77573a,[[-.012,eye.y+.004,eye.z-.031],[0,eye.y+.007,eye.z-.035],[.012,eye.y+.004,eye.z-.031]],.00155)
 }
 if(id%2===0)for(const s of [-1,1])detail.oval(0xeac795,s*.077,eye.y-.049,.002,.00245,.0036,.00245)
 detail.finish()
 // Offset the lens and straps from the physical torso rather than the world origin.
 if(id===5){
  const clothes=root.getObjectByName('outfit')
  const wp=body.getWorldPosition(new T.Vector3()),p=clothes.geometry.attributes.position
  const depth=y=>{
   let z=-.08
   for(let i=0;i<p.count;i++)if(Math.abs(p.getY(i)-y)<.053&&Math.abs(p.getX(i))<.11)z=Math.min(z,p.getZ(i))
   return z-wp.z-.015
  }
  const h=root.userData.height,strap=atelier(body,'摄影社 · 相机与肩带','trim')
  const pos=depth(.687*h)
  for(const s of [-1,1])strap.sweep(0x563827,[[s*.073,.819*h-wp.y,depth(.819*h)],[s*.11,.76*h-wp.y,depth(.76*h)-.024],[s*.084,.694*h-wp.y,pos-.012]],.006,{aspect:.55})
  const y=.68*h-wp.y
  strap.box(0x222729,0,y,pos-.012,.167,.103,.055,.01)
  strap.box(0x9d9c92,0,y+.041,pos-.016,.163,.017,.054,.003)
  strap.box(0x2c3032,0,y+.057,pos-.025,.061,.025,.041,.004)
  for(const [r,z,c] of [[.044,-.057,0x25272a],[.041,-.071,0x686c69],[.035,-.078,0x242c32],[.026,-.083,0x294454]])strap.shape(new T.CylinderGeometry(r,r,.024,32),c,.008,y,pos+z,Math.PI/2)
  strap.finish()
 }
}
export const hasStudents=()=>sources.size===6

export function campusActor(id,seated=false){
 return poseCampusModel(clone(sources.get(id)),id,seated)
}
export function poseCampusModel(a,id,seated=false){
 const find=name=>a.getObjectByName(name),hips=find('pelvis'),body=find('body'),head=find('head'),neck=find('neck')
 const limbs=[-1,1].map(s=>['arm','elbow','hand','leg','shin','shoe'].map(k=>find(k+s)))
 const base=hips.position.clone(),tilt=seated?-.226:0,phaseBias=id*1.93
 const originals=limbs.map(parts=>parts.map(b=>b.position.clone()))
 const h=a.userData.height
 a.userData.realStudent=true
 const hair=find('hair')
 a.pose=(phase,amount=1,look=0,turn=0,clock=performance.now()*.001)=>{
  const t=clock+phaseBias,idle=1-amount
  const bob=seated?0:.0027*Math.sin(t*2.22)*idle-.024*amount*Math.cos(phase)**2
  hips.position.copy(base);hips.position.y+=bob
  if(seated)hips.position.set(0,.936,.174)
  hips.rotation.set(0,seated?0:-.047*amount*Math.sin(phase),seated?0:amount*.018*Math.cos(phase))
  body.rotation.set(tilt+.005*idle*Math.sin(t*2.2),seated?turn*.24:.146*amount*Math.sin(phase),.012*amount*Math.sin(phase))
  neck.rotation.x=-tilt*.47
  head.rotation.set(-tilt*.55+.016*idle*Math.cos(t*1.8)+.018*amount*Math.sin(phase*2),look+.022*Math.sin(t*1.2),.016*idle*Math.sin(t*.97),'YXZ')
  if(hair)hair.visible=!a.helmet?.visible
  for(let i=0;i<2;i++){
   const s=i?1:-1,[arm,elbow,hand,hip,knee,shoe]=limbs[i],ref=originals[i]
   if(seated){
    // Two-link reach to the handle bar, measured from the rider's shoulder.
    const da=Math.hypot(ref[1].y,ref[1].z),db=Math.hypot(ref[2].y,ref[2].z)
    const forward=.378-.17*(h-1.72)+s*turn*.21
    const down=.172+(h-1.69)*.32
    const bend=Math.acos(T.MathUtils.clamp((forward*forward+down*down-da*da-db*db)/(2*da*db),-.96,.989))
    const upper=Math.atan2(forward,down)-Math.atan2(db*Math.sin(bend),da+db*Math.cos(bend))
    arm.rotation.set(upper-tilt+.04,0,s*.13,'YXZ');elbow.rotation.set(bend-.17,0,-s*.04)
    hand.rotation.set(-.80,s*.26,s*.06)
    const A=Math.hypot(ref[4].y,ref[4].z),B=Math.hypot(ref[5].y,ref[5].z)
    const dx=.221,dy=.936-.401-(base.y+ref[4].y+ref[5].y)
    const k=Math.acos(T.MathUtils.clamp((dx*dx+dy*dy-A*A-B*B)/(2*A*B),-.98,.98))
    hip.rotation.set(Math.atan2(dx,dy)+Math.atan2(B*Math.sin(k),A+B*Math.cos(k))-.045,-s*.044,s*.024)
    knee.rotation.x=-k+.09;shoe.rotation.x=-hip.rotation.x-knee.rotation.x
   }else{
    const u=phase+Math.PI*i,stride=Math.sin(u),swing=Math.cos(u)
    arm.rotation.set(-.069-.436*stride*amount+.032*idle*Math.cos(t*1.65+i),0,s*(.051+.02*Math.abs(stride)*amount),'YXZ')
    elbow.rotation.set(.041+.35*amount*Math.max(0,-stride),0,-s*.035)
    hand.rotation.set(.04+.032*stride,-s*.05,-s*.017)
    const A=Math.hypot(ref[4].y,ref[4].z),B=Math.hypot(ref[5].y,ref[5].z)
    const rise=.111*Math.max(0,swing)**1.5*amount,forward=.227*stride*amount
    const down=A+B-.002+bob-rise
    const k=Math.acos(T.MathUtils.clamp((down*down+forward*forward-A*A-B*B)/(2*A*B),-.97,.99996))
    hip.rotation.x=Math.atan2(forward,down)+Math.atan2(B*Math.sin(k),A+B*Math.cos(k))-.045
    knee.rotation.x=-k+.09;shoe.rotation.x=-hip.rotation.x-knee.rotation.x+.12*amount*swing
   }
  }
 }
 a.pose(0,0)
 return a
}
