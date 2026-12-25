import {world,enhanced,ground} from './worldGround.js'
import {lensPass} from './worldFinish.js'
import {mountWorld} from './worldLayer.js'
import {renderRear,makeScooter} from './scooter.js'
import {student} from './students.js'
import {createHelmet} from './helmet.js'
import titles from './titles.json'
import {traffic} from './traffic.js'
import {unpack} from './loader.js'
import {crowd} from './walkers.js'
import {skyMat,switchSky} from './water.js'
import {mountExpansion,exp} from './expansion.js'
import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import area from './area.json'
export {T,area,exp}
export const $=s=>document.querySelector(s),V=(...v)=>new T.Vector3(...v)
const scene=new T.Scene, cam=new T.PerspectiveCamera(41,innerWidth/innerHeight,.65,12500)
export {scene,cam}
export let worldLayer
let cars,walkers,expansion=null,compact=false,reflection,reflectionWidth=0
export function performanceMode(value){
 compact=value;resize()

}
const draw=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',alpha:false})
$('#scene').appendChild(draw.domElement)
draw.shadowMap.enabled=true;draw.shadowMap.type=T.PCFSoftShadowMap;draw.shadowMap.autoUpdate=false
const imagePass=enhanced?lensPass(draw):null
const ctrl=new OrbitControls(cam,draw.domElement)
ctrl.maxPolarAngle=Math.PI*.476;ctrl.minDistance=5;ctrl.maxDistance=9200;ctrl.screenSpacePanning=false;ctrl.zoomSpeed=1.38
ctrl.enableDamping=true;ctrl.dampingFactor=.13
export {ctrl,draw}
const dome=new T.HemisphereLight(0xfffbf5,0xe6d8c0,1.7)
const sun=new T.DirectionalLight(0xfff5dd,2.05)
scene.add(dome,sun,sun.target)
sun.castShadow=true;sun.shadow.mapSize.setScalar(Math.min(draw.capabilities.maxTextureSize,2048))
Object.assign(sun.shadow.camera,{left:-790,right:790,bottom:-770,top:770,near:10,far:3600})
sun.shadow.bias=-.000075;sun.shadow.normalBias=.32;sun.shadow.camera.updateProjectionMatrix()
export function shadows(x,z,r){
 const near=r<540
 const k=near?Math.max(72,r*.92):enhanced?Math.max(450,Math.min(1750,r*.78)):2200
 sun.target.position.set(near||enhanced?x:120,world&&(near||enhanced)?ground(x,z):0,near||enhanced?z:-980)
 sun.position.copy(sun.target.position).add(sun.userData.pos)
 Object.assign(sun.shadow.camera,{left:-k,right:k,top:k,bottom:-k})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=near?.028:.46
 sun.shadow.bias=near?-.000009:enhanced?-.000047:-.0003
 draw.shadowMap.needsUpdate=true
}
// Layered distant ridges soften the edge of the expanded greater-CSU map (Xiaoxiang + Lunan + Houhu + Yuelushan + Lushan S Rd).
if(!world)for(let i=0;i<3;i++){
 const positions=[],indices=[],r=3580+360*i
 for(let j=0;j<=280;j++){
  const t=j*Math.PI/140
  const h=(185+78*i+55*Math.sin(4*t+.8*i)+28*Math.cos(13*t+i)+14*Math.sin(32*t+4*i)+7*Math.sin(105*t))*(.86-.40*Math.cos(t))
  for(const y of [-22,h])positions.push(80+r*Math.cos(t),y,-980+r*Math.sin(t))
  if(j){const n=2*j;indices.push(n-2,n-1,n,n,n-1,n+1)}
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setIndex(indices)
 const ridge=new T.Mesh(geo,new T.MeshBasicMaterial({color:[0x69887e,0x8a9e98,0x96b4bd][i],side:T.DoubleSide}))
 scene.add(ridge)
}
// Modest distant residential silhouettes beyond the detailed map.
if(!world){
 // Reuse one mipmapped window grid across the distant apartment blocks.
 const facade=document.createElement('canvas')
 facade.width=128;facade.height=256
 const brush=facade.getContext('2d')
 brush.fillStyle='#eeeae4';brush.fillRect(0,0,128,256)
 for(let level=0;level<21;level++){
  const y=5+level*12
  brush.fillStyle='#d4d5d3';brush.fillRect(0,y+8,128,2)
  for(let bay=0;bay<8;bay++){
   const x=bay*16+3
   brush.fillStyle=['#9aa7ae','#b8c1c4','#84959d','#a7b4bb'][(level*13+bay*7+bay*level)%4]
   brush.fillRect(x,y,bay%3?10:8,7)
   brush.fillStyle='#f2f2ee';brush.fillRect(x+4,y,1,7)
  }
 }
 const tint=brush.createLinearGradient(0,0,0,256)
 tint.addColorStop(0,'#37445100');tint.addColorStop(1,'#31483f60')
 brush.fillStyle=tint;brush.fillRect(0,0,128,256)
 const tex=new T.CanvasTexture(facade);tex.colorSpace=T.SRGBColorSpace
 const geo=new T.BoxGeometry(1,1,1)
 for(let k=8;k<16;k++)geo.attributes.uv.setXY(k,.5,.994)
 const blocks=new T.InstancedMesh(geo,new T.MeshLambertMaterial({map:tex}),750)
 let seed=1789
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const helper=new T.Object3D()
 const [ex0,ex1,ez0,ez1]=exp.bounds
 for(let i=0;i<750;i++){
  const x=rand()*6400-3100,z=rand()*6400-4100
  const inModel=x>ex0-140&&x<ex1+140&&z>ez0-140&&z<ez1+140
  const onYuelu=x<-1100&&z<-1000
  if(inModel||onYuelu){helper.scale.setScalar(.001);helper.position.set(x,-22,z)}
  else{
   const h=28+rand()*66
   helper.scale.set(22+rand()*28,h,22+rand()*24);helper.position.set(x,h*.5-11,z)
   blocks.setColorAt(i,new T.Color().setHSL(.38+rand()*.12,.09,.62+rand()*.08))
  }
  helper.updateMatrix();blocks.setMatrixAt(i,helper.matrix)
 }
 scene.add(blocks)
}
const sky=new T.Mesh(new T.SphereGeometry(9800,40,22),skyMat())
scene.add(sky);sky.renderOrder=-3
const base=new T.Mesh(new T.PlaneGeometry(18000,18000),new T.MeshLambertMaterial({color:0xa9bcac}))
base.rotation.x=-Math.PI/2;base.position.y=world?-60:-10.3;base.receiveShadow=true;scene.add(base)
export function light(eve,x,z,r){
 sun.userData.pos=eve?V(-1350,610,260):V(940,1230,600)
 sun.color.set(eve?0xffbc79:0xfffaf1);dome.color.set(eve?0xbac6ee:0xe4f4ff)
 dome.groundColor.set(eve?0xe8a298:0xe3e4e6)
 dome.intensity=eve?1.26:1.83;sun.intensity=eve?3.4:2.49
 if(enhanced){
  sun.userData.pos=eve?V(-1210,439,301):V(-988,872,736)
  sun.color.set(eve?0xffb16a:0xffebcc);sun.intensity=eve?3.05:3.12
  dome.color.set(eve?0xc2cce9:0xd9ecff);dome.groundColor.set(eve?0xe4baa7:0xe5ddd6)
  dome.intensity=eve?1.08:1.30
 }
 scene.fog=new T.Fog(eve?0xffdab7:enhanced?0xcbdde3:0xd5e7e6,720,4800)
 for(let o of scene.children)if(o.name.endsWith(' · 灯串'))o.visible=eve
 switchSky(eve)
 shadows(x,z,r)
}
export function resize(){
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
 draw.setSize(innerWidth,innerHeight)
 const phone=document.body.classList.contains('phone')||matchMedia('(pointer:coarse)').matches
 const w=compact?448:phone||innerWidth<700||matchMedia('(pointer:coarse)').matches?560:960
 if(reflection&&reflectionWidth!==w){reflection.getRenderTarget().setSize(w,Math.round(w*.68));reflection.forceUpdate=true;reflectionWidth=w}
 draw.setPixelRatio(Math.min(devicePixelRatio,compact?.8:1.25,phone?1.2:9,Math.sqrt((compact?780000:2400000)/(innerWidth*innerHeight))))
}
export function render(view=cam){
 const altitude=cam.position.y-(world?ground(cam.position.x,cam.position.z):0)
 cam.near=ctrl.enabled||altitude>18?Math.max(.35,altitude*.048):.085;cam.far=Math.max(10800,cam.position.y*2.4+5600);cam.updateProjectionMatrix()
 sky.position.copy(cam.position);scene.fog.near=Math.max(580,cam.position.y*1.05);scene.fog.far=Math.max(3400,cam.position.y*3.1+2000)
 if(enhanced){
  scene.fog.near=Math.max(75,altitude*.75)
  scene.fog.far=Math.max(1910,Math.min(2920,altitude*5.9+1900),altitude*2.8+1120)
 }
 const nowSec=performance.now()*.001
 worldLayer?.tick(cam,ctrl,compact,view)
 expansion?.tick(nowSec)
 cars(nowSec,cam,compact)
 walkers(nowSec,cam)
 renderRear(draw,scene,reflection,compact)
 if(view!==cam){view.near=.085;view.far=cam.far;view.updateProjectionMatrix()}
 if(imagePass&&!compact)imagePass(scene,view)
 else draw.render(scene,view)
 if(worldLayer&&!worldLayer.busy)document.querySelector('#view-controls')?.setAttribute('aria-busy','false')
}
function sign(text,x,y,z,w,h,rotation,color,bg,instances){
 const c=document.createElement('canvas');c.width=w/h>3?1024:384;c.height=Math.round(c.width*h/w)
 const ctx=c.getContext('2d')
 if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height)}
 ctx.fillStyle=color;ctx.textBaseline='middle';ctx.textAlign='center';ctx.font='bold '+Math.round(c.height*.82)+'px '+(text.includes('学院')?'Microsoft YaHei, sans-serif':'KaiTi, serif');ctx.fillText(text,c.width*.5,c.height*.53,c.width*.96)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 const geo=new T.PlaneGeometry(w,h),mat=new T.MeshBasicMaterial({map:t,transparent:true})
 if(instances){
  const m=new T.InstancedMesh(geo,mat,instances.length)
  instances.forEach((a,i)=>m.setMatrixAt(i,new T.Matrix4().makeRotationY(a[6]).setPosition(a[1],a[2],a[3])))
  scene.add(m)
 }else{
  const m=new T.Mesh(geo,mat)
  m.position.set(x,y,z);m.rotation.y=rotation;scene.add(m)
 }
}
export async function load(){
 const data=atob('BINARYDATA'),bytes=new Uint8Array(data.length)
 for(let i=0;i<data.length;i++)bytes[i]=data.charCodeAt(i)
 const buf=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 const len=new DataView(buf).getUint32(12,true),doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,len)))
 if(!world&&!area._expTreesMerged){area.trees.push(...exp.trees);area._expTreesMerged=true}
 const models=await unpack(buf,doc,len+28,scene,draw,area)
 if(world)worldLayer=await mountWorld(scene,draw)
 else expansion=mountExpansion(scene,area)
 reflection=scene.children.find(o=>o.isReflector);resize()
 cars=traffic(scene,models,enhanced?(id)=>{
  const bike=makeScooter(),rider=student((id+1)%6,true),helmet=createHelmet(0x365e60,0xf4f1e2)
  helmet.position.set(0,.044,.004);helmet.scale.setScalar(.71)
  rider.getObjectByName('head').add(helmet);rider.helmet=helmet
  bike.basketHelmet.visible=false;bike.group.add(rider)
  bike.group.userData.pose=(now,speed)=>{
   const spin=now*speed/.21
   bike.fw.rotation.x=bike.rw.rotation.x=-spin
   rider.pose(0,0,.042*Math.sin(now*1.2+id))
  }
  return bike.group
 }:null)
 walkers=crowd(scene)
 if(world)return
 // 重用挂旗字面，整段道路共用八张纹理。
 const flags=new Map()
 for(const a of titles){
  if(a[4]!==.26||a[5]!==.27){sign(...a);continue}
  if(!flags.has(a[0]))flags.set(a[0],[])
  flags.get(a[0]).push(a)
 }
 for(const rows of flags.values())sign(...rows[0],undefined,rows)
 sign('中 南 大 学 游 泳 馆',-184.4,15.86,-325.1,17,1.62,.364,'#fff8dc','#48575c')
 sign('入 口   ENTRANCE',-110.18,4.47,-265.41,4.34,.723,0,'#f8f7ee','#253a41')
 for(const [j,ch] of [...'地质博物馆'].entries())sign(ch,-509.14,8.84-j*1.45,-1031.17,1.29,1.37,Math.PI/2+.13,'#e9ba55')
 for(const [j,ch] of [...'外国语学院'].entries())sign(ch,162.5,23.2-j*1.83,193.38,1.54,1.54,0,'#826b42')
 for(let [x,z,ang,title,sub] of [[628,198,-1.571,'图书馆','LIBRARY'],[628,235,-1.571,'中南讲堂','AUDITORIUM'],[607,187,-1.571,'图书馆','LIBRARY'],[414,104,Math.PI,'教学楼 A 座','BUILDING  A'],[393,239,0,'教学楼 B 座','BUILDING  B'],[418,251,Math.PI,'教学楼 C 座','BUILDING  C'],[779,204,1.571,'求真桥','QIUZHEN'],[564,378,0,'玉带湖','YUDAI LAKE'],[440,403,0,'教学楼 D 座','BUILDING  D']]){
  function face(text,y,h,c){sign(text,x+.16*Math.sin(ang),y,z+.16*Math.cos(ang),.97,h,ang,c)}
  face('CSU',2.87,.32,'#ebd69e');face(title,2.28,.25,'#ffffff');face(sub,2.01,.136,'#f4dda6');face('↑',1.39,.49,'#ffffff')
 }
 for(const [x,y,z,s] of [[405.55,20,286,'C'],[406,19,212.8,'B'],[405,12,110.7,'A']])sign(s,x,y,z,3.2,3.6,s==='A'?Math.PI:0,'white','#236273')
 // 麓南校区、后湖片区、岳麓山校区与麓山南路纤薄雅致导视立柱（沿用 V10 深黛底暖金楷体，不挡主视角）
 for(const [x,z,ang,title,sub] of [
  [-142,-518,0,'麓南 · 升华公寓','LUNAN CAMPUS'],
  [-176,-778,0,'中南大学二食堂','SHENGHUA CANTEEN 2'],
  [54,-782,0,'中南大学七食堂','CANTEEN NO.7'],
  [602,-518,0,'后湖国际艺术园','HOUHU ART PARK'],
  [184,-1304,Math.PI*.5,'德智园 · 德智食堂','DEZHI PARK'],
  [-486,-1416,.50,'岳麓山校区 · 校本部','YUELUSHAN CAMPUS'],
  [-532,-2082,.25,'和平楼 · 民主楼','HERITAGE HALLS 1936'],
  [-560,-1928,0,'校本部图书馆','MAIN LIBRARY'],
  [-802,-2112,Math.PI*.5,'科教楼 · 国际报告厅','SCIENCE & ED HALL'],
  [-582,-2264,0,'云 麓 山 庄','YUNLU VILLA'],
  [158,-1712,.45,'麓山南路 · 大学城','LUSHAN SOUTH RD'],
  [1014,-1578,.35,'地铁 3/4 · 阜埠河站','FUBUHE METRO'],
  [36,-306,.15,'地铁 3 号线 · 中南大学站','CSU METRO']
 ]){
  const base=new T.Mesh(new T.BoxGeometry(.85,.28,.42),new T.MeshLambertMaterial({color:0xb5ad9c}))
  base.position.set(x,.14,z);base.rotation.y=ang;base.castShadow=true;scene.add(base)
  const post=new T.Mesh(new T.BoxGeometry(.16,3.1,.14),new T.MeshLambertMaterial({color:0x2d4042}))
  post.position.set(x,1.65,z);post.rotation.y=ang;post.castShadow=true;scene.add(post)
  const board=new T.Mesh(new T.BoxGeometry(2.75,.92,.10),new T.MeshLambertMaterial({color:0x1b3736}))
  board.position.set(x,2.85,z);board.rotation.y=ang;board.castShadow=true;scene.add(board)
  const trim=new T.Mesh(new T.BoxGeometry(2.85,.08,.12),new T.MeshLambertMaterial({color:0xd8b56c}))
  trim.position.set(x,3.34,z);trim.rotation.y=ang;scene.add(trim)
  sign(title,x+.07*Math.sin(ang),2.99,z+.07*Math.cos(ang),2.55,.33,ang,'#fff4d2')
  sign(sub,x+.07*Math.sin(ang),2.63,z+.07*Math.cos(ang),2.2,.16,ang,'#dec68c')
 }
}
