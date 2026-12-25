// 共享电单车：程序化建模（合并同材质网格，控制 draw call）
// 局部坐标：车头朝 -Z，地面在 y=0
import * as T from 'three'
import {env,sunset} from './water.js'
import {createHelmet} from './helmet.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const RB=(w,h,d,r=.04,s=3)=>new RoundedBoxGeometry(w,h,d,s,r)
const CY=(a,b,h,n=14)=>new T.CylinderGeometry(a,b,h,n)
const TO=(r,t,rs=8,ts=18,arc=Math.PI*2)=>new T.TorusGeometry(r,t,rs,ts,arc)
const PL=(w,h)=>new T.PlaneGeometry(w,h)

// ---------- 贴图 ----------
function canvasTex(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h
 draw(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return t
}
function roundRect(g,x,y,w,h,r){
 g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r)
 g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h)
 g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath()
}
const decalTex=canvasTex(512,160,(g)=>{
 g.clearRect(0,0,512,160)
 g.fillStyle='#1d6452';g.textAlign='center';g.textBaseline='middle'
 g.font='700 46px "Microsoft YaHei", "Microsoft YaHei UI", sans-serif'
 g.fillText('CSU · 校园骑行',256,84)
})
const bayTex=canvasTex(420,740,(g)=>{
 g.clearRect(0,0,420,740)
 g.strokeStyle='rgba(255,244,214,.95)';g.lineWidth=10;g.setLineDash([32,22])
 roundRect(g,28,28,364,684,40);g.stroke();g.setLineDash([])
 g.fillStyle='rgba(255,244,214,.95)';g.textAlign='center'
 g.font='700 25px Arial, sans-serif';g.fillText('CSU  ·  CAMPUS RIDE',210,100)
 g.font='700 52px "Microsoft YaHei", "Microsoft YaHei UI", sans-serif';g.fillText('共享电单车',210,164)
 g.font='700 46px "Microsoft YaHei", "Microsoft YaHei UI", sans-serif';g.fillText('取 车 点',210,656)
 g.font='600 21px Arial, sans-serif';g.fillText('PICK UP  ·  RIDE',210,698)
})
const poolTex=canvasTex(256,512,(g)=>{
 g.clearRect(0,0,256,512)
 g.save();g.translate(128,392);g.scale(1,.76)
 const grd=g.createRadialGradient(0,0,4,0,0,430)
 grd.addColorStop(0,'rgba(255,238,196,.85)');grd.addColorStop(.32,'rgba(255,228,162,.48)')
 grd.addColorStop(.66,'rgba(255,220,148,.17)');grd.addColorStop(1,'rgba(255,215,140,0)')
 g.fillStyle=grd;g.fillRect(-128,-512,256,1024);g.restore()
})

// ---------- 材质（6 辆车共享） ----------
const MAT={
 body:new T.MeshStandardMaterial({color:0xf3ead6,roughness:.5,metalness:.08}),
 jade:new T.MeshStandardMaterial({color:0x1f6855,roughness:.48,metalness:.12}),
 dark:new T.MeshStandardMaterial({color:0x272c2e,roughness:.72,metalness:.15}),
 metal:new T.MeshStandardMaterial({color:0xc9cdca,roughness:.3,metalness:.82}),
 rubber:new T.MeshStandardMaterial({color:0x1b1c1d,roughness:.93,metalness:0}),
 seat:new T.MeshStandardMaterial({color:0x5d3f2c,roughness:.82,metalness:.02}),
 plate:new T.MeshStandardMaterial({color:0xefe6cf,roughness:.6,metalness:.05}),
 glass:new T.MeshStandardMaterial({color:0xbcd7dd,roughness:.14,metalness:.18}),
 head:new T.MeshStandardMaterial({color:0xfff3d2,roughness:.28,emissive:0xffd27a,emissiveIntensity:.4}),
 tail:new T.MeshStandardMaterial({color:0xb32219,roughness:.4,emissive:0xff2a16,emissiveIntensity:.4}),
 dash:new T.MeshStandardMaterial({color:0x12332e,roughness:.28,emissive:0x5be0c2,emissiveIntensity:.55}),
 decal:new T.MeshStandardMaterial({map:decalTex,transparent:true,roughness:.6,metalness:.02,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
}
// Environment highlights only, without a second scene render on phones.
MAT.glass=new T.ShaderMaterial({
 uniforms:{clouds:env,dusk:sunset,road:{value:null},live:{value:0},guest:{value:0},portrait:{value:null}},
 vertexShader:`varying vec3 n; varying vec3 v; varying vec2 q; varying float side;
 void main(){side=sign(position.x);q=vec2((abs(position.x)-.39)*side,position.y-1.44)/.069;vec4 p=modelMatrix*vec4(position,1.);v=p.xyz-cameraPosition;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:`varying vec3 n; varying vec3 v; varying vec2 q; varying float side;uniform sampler2D clouds;uniform float dusk; uniform sampler2D road; uniform float live;uniform float guest;uniform sampler2D portrait;
 void main(){
 vec3 d=reflect(normalize(v),normalize(n+vec3(0.,q.y*.19,0.)));
 vec2 uv=vec2(.5+atan(d.z,d.x)*.15915,.5+asin(clamp(abs(d.y)*.81+.12,0.,1.))*.31831);
 vec3 c=texture2D(clouds,uv).rgb;
 vec3 tint=mix(vec3(.28,.58,.92),vec3(.95,.41,.25),dusk);
 float edge=smoothstep(.63,1.,length(q));
 vec3 col=mix(tint,c/(.52+c),.67)*(.88+.18*q.y);
 if(guest*side>.5){
  vec2 pick=side<0.?vec2(.496,.70)+q*vec2(.145,.218):vec2(.494,.662)+q*vec2(.37,.264);
  col=texture2D(portrait,pick).rgb;
 }else if(live>.5){
  vec2 lens=q*(.84+.16*dot(q,q));
  vec3 back=texture2D(road,vec2(.5-side*.186-.226*lens.x,.50+.435*lens.y)).rgb;
  col=mix(back*vec3(.91,.97,1.),col,.125);
 }
 col+=vec3(.18)*smoothstep(.78,.93,q.y-.24*q.x);
 gl_FragColor=vec4(col*(1.-.35*edge),1.);
 #include <colorspace_fragment>
 }`
})
// The pair shares one low-frequency backward view. Use a smaller texture and slower refresh on phones.
let ridden,activeGlass,activeDial,buffer,lastRear=-Infinity
const rearCamera=new T.PerspectiveCamera(64,2,.5,8000)
const reflected=new T.ShaderMaterial({
 vertexShader:MAT.glass.vertexShader,fragmentShader:MAT.glass.fragmentShader,
 uniforms:{clouds:env,dusk:sunset,road:{value:null},live:{value:0},guest:{value:0},portrait:{value:null}}
})
// Static Commons portraits, loaded only when looking into a mobile mirror.
const photos=new Map()
let glance=0
export function tapMirror(ray){
 if(!activeGlass||!ridden.group.visible)return false
 const hit=ray.intersectObject(activeGlass,false)[0]
 if(!hit)return false
 const side=Math.sign(activeGlass.worldToLocal(hit.point.clone()).x)
 lookInMirror(glance===side?0:side)
 return true
}
export function mirrorState(){
 return {side:glance,live:!!reflected.uniforms.live.value,width:buffer?.width}
}
function lookInMirror(side){
 if(glance===side)return
 glance=side
 const u=reflected.uniforms
 u.guest.value=side
 if(!side)return
 if(!photos.has(side)){
  const src=side<0?'MIRRORLEFTDATA':'MIRRORRIGHTDATA'
  const photo=new T.TextureLoader().load('data:image/jpeg;base64,'+src)
  photo.colorSpace=T.SRGBColorSpace;photos.set(side,photo)
 }
 u.portrait.value=photos.get(side)
}
export function setRearBike(b){
 lookInMirror(0)
 if(activeGlass)activeGlass.material=MAT.glass
 if(activeDial)activeDial.material=MAT.dash
 ridden=b
 activeGlass=b?.steer.children.find(o=>o.material===MAT.glass)
 if(activeGlass)activeGlass.material=reflected
 activeDial=b?.steer.children.find(o=>o.material===MAT.dash)
 if(activeDial)activeDial.material=MAT.dial
 lastRear=-Infinity
}
export function renderRear(draw,scene,water,compact){
 const u=reflected.uniforms
 if(!activeGlass||!ridden.group.visible){
  u.live.value=0;lastRear=-Infinity;return
 }
 const now=performance.now()
 const mobile=document.body.classList.contains('phone')||matchMedia('(pointer:coarse)').matches
 const width=compact?160:mobile?224:384
 if(now-lastRear<(compact?330:mobile?185:115)&&buffer?.width===width)return
 lastRear=now
 if(!buffer)buffer=new T.WebGLRenderTarget(width,width/2)
 else if(buffer.width!==width)buffer.setSize(width,width/2)
 rearCamera.position.copy(ridden.group.position)
 rearCamera.position.y+=1.445
 rearCamera.rotation.set(-.105,ridden.group.rotation.y+Math.PI+ridden.steer.rotation.y*.36,0,'YXZ')
 const prev=draw.getRenderTarget(),show=water?.visible,sh=draw.shadowMap.needsUpdate
 try{
  ridden.group.visible=false
  if(water)water.visible=false
  draw.shadowMap.needsUpdate=false
  draw.setRenderTarget(buffer);draw.render(scene,rearCamera)
  u.road.value=buffer.texture;u.live.value=1
 }finally{
  draw.setRenderTarget(prev)
  draw.shadowMap.needsUpdate=sh
  ridden.group.visible=true
  if(water)water.visible=show
 }
}
const speedTex=canvasTex(384,186,()=>{})
let lastSpeed=-1
export function updateDial(speed){
 if(speed===lastSpeed)return
 lastSpeed=speed
 const g=speedTex.image.getContext('2d')
 g.fillStyle='#12232b';g.fillRect(0,0,384,186)
 g.fillStyle='#dcfff0';g.textAlign='right';g.font='bold 123px Arial'
 g.fillText(String(speed).padStart(2,'0'),240,125)
 g.textAlign='left';g.fillStyle='#92b8be';g.font='bold 23px Arial'
 g.fillText('km/h',245,121)
 for(let k=0;k<22;k++){
  g.fillStyle=k<speed*.61?'#75f4c2':'#2f5258';g.fillRect(19+k*16,143,12,11)
 }
 g.fillStyle='#7cddba';g.font='bold 21px Arial';g.fillText('ECO',25,44)
 for(let k=0;k<5;k++)g.fillRect(292+k*12,29,9,13)
 speedTex.needsUpdate=true
}
updateDial(0)
MAT.dial=new T.MeshBasicMaterial({map:speedTex,toneMapped:false})
export const BAY_MAT=new T.MeshBasicMaterial({map:bayTex,transparent:true,opacity:.86,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})
const POOL_MAT=new T.MeshBasicMaterial({map:poolTex,transparent:true,opacity:.9,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false})
const BAY_GEO=PL(1.72,3.02)

export function setScooterGlow(eve){
 MAT.head.emissiveIntensity=eve?3.0:.4
 MAT.tail.emissiveIntensity=eve?2.6:.4
 MAT.dash.emissiveIntensity=eve?1.15:.55
}

class Kit{
 constructor(pz=0){this.pz=pz;this.parts={}}
 put(key,g,m){
  for(const a of Object.keys(g.attributes))if(a!=='position'&&a!=='normal'&&a!=='uv')g.deleteAttribute(a)
  if(!g.attributes.uv){const n=g.attributes.position.count;g.setAttribute('uv',new T.BufferAttribute(new Float32Array(n*2),2))}
  ;(this.parts[key]||(this.parts[key]=[])).push(g.applyMatrix4(m))
 }
 add(key,geo,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  const g=geo.index?geo.toNonIndexed():geo.clone()
  const m=new T.Matrix4().compose(new T.Vector3(x,y,z-this.pz),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'XYZ')),new T.Vector3(1,1,1))
  this.put(key,g,m)
 }
 rod(key,ax,ay,az,bx,by,bz,r){
  const a=new T.Vector3(ax,ay,az-this.pz),b=new T.Vector3(bx,by,bz-this.pz)
  const d=b.clone().sub(a),len=d.length()
  const g=CY(r,r,len,10)
  const m=new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()),new T.Vector3(1,1,1))
  this.put(key,g.index?g.toNonIndexed():g,m)
 }
 build(parent,name='scooter'){
  for(const k of Object.keys(this.parts)){
   const list=this.parts[k]
   const merged=list.length===1?list[0]:mergeGeometries(list,false)
   if(!merged){console.warn('scooter merge failed',k);continue}
   const mesh=new T.Mesh(merged,MAT[k]);mesh.name=name
   mesh.castShadow=k!=='decal'
   parent.add(mesh)
  }
 }
}

function wheel(){
 const w=new T.Group()
 const tire=new T.Mesh(new T.TorusGeometry(.158,.057,10,24),MAT.rubber);tire.rotation.y=Math.PI/2;tire.castShadow=true;w.add(tire)
 const hub=new T.Mesh(new T.CylinderGeometry(.082,.082,.088,16),MAT.metal);hub.rotation.z=Math.PI/2;hub.castShadow=true;w.add(hub)
 const cap=new T.Mesh(new T.CylinderGeometry(.04,.04,.098,10),MAT.dark);cap.rotation.z=Math.PI/2;w.add(cap)
 const spokes=[]
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4
  spokes.push(new T.BoxGeometry(.048,.073,.02).rotateX(a+.22).translate(0,.099*Math.cos(a),.099*Math.sin(a)))
 }
 w.add(new T.Mesh(mergeGeometries(spokes,false),MAT.metal))
 return w
}

let template=null
export function makeScooter(){
 if(template){
  const group=template.group.clone(true),[chassis,steer,rw]=group.children
  return {group,chassis,steer,rw,fw:steer.getObjectByName('fw'),basketHelmet:steer.getObjectByName('basketHelmet'),pool:template.pool.clone()}
 }
 const group=new T.Group();group.name='共享电动车'
 const body=new Kit(0),steer=new Kit(-.44)
 const Z=.215 // 轮轴高

 // ===== 车架 / 后车身 / 踏板 =====
 body.add('body',RB(.34,.42,.62,.07,3),0,.56,.39)
 body.add('jade',RB(.348,.125,.46,.05,2),0,.44,.40)
 body.add('dark',RB(.36,.07,.58,.03,2),0,.34,-.06)
 body.add('dark',RB(.30,.018,.44,.009,1),0,.381,-.06)
 body.add('dark',RB(.30,.028,.06,.012,1),0,.372,.235)   // 踏板后沿压条
 // 前挡板（斜向）与内侧饰板
 body.add('body',RB(.40,.60,.13,.06,3),0,.675,-.455,.17)
 body.add('jade',RB(.26,.30,.03,.025,2),0,.69,-.415,.17)
 body.add('dark',RB(.30,.05,.06,.02,1),0,.40,-.47,.17)  // 挡板下沿防擦条
 // 车头内侧护板与点火开关
 body.add('dark',RB(.356,.517,.10,.048,4),0,.701,-.381,.17)
 body.add('rubber',RB(.19,.15,.051,.025,2),.043,.806,-.308,.2)
 body.add('metal',CY(.034,.034,.014,24),.067,.836,-.278,1.19)
 body.add('dark',CY(.028,.028,.02,20),.067,.84,-.27,1.19)
 body.add('metal',RB(.008,.013,.046,.003,1),.067,.85,-.248,-.28)
 body.add('rubber',RB(.046,.024,.037,.009,2),.067,.858,-.221,-.28)
 body.add('metal',TO(.019,.0025,6,17),.067,.851,-.199)
 body.add('jade',RB(.025,.066,.009,.004,2),.068,.81,-.19,-.14)
 for(let i=-4;i<=4;i++)body.add('rubber',RB(.011,.006,.36,.002,1),i*.031,.392,-.058)
 // 前大灯
 body.add('dark',CY(.088,.088,.05,18),0,.825,-.515,Math.PI/2)
 body.add('metal',TO(.07,.012,6,18),0,.825,-.547)
 body.add('head',CY(.06,.06,.024,18),0,.825,-.55,Math.PI/2)
 // 后挡泥板
 body.add('body',TO(.236,.032,7,14,1.55),0,Z,.585,1.15,Math.PI/2)
 // 后货架 / 尾箱
 body.add('dark',RB(.28,.026,.34,.012,2),0,.70,.66)
 body.add('body',RB(.335,.27,.31,.06,3),0,.86,.69)
 body.add('jade',RB(.345,.058,.322,.026,2),0,1.022,.69)
 body.add('metal',RB(.05,.032,.018,.008,1),0,.985,.852)
 body.add('tail',RB(.15,.045,.022,.01,1),0,.612,.708)
 body.add('plate',RB(.145,.07,.012,.008,1),0,.52,.712)
 // 座垫
 body.add('seat',RB(.295,.10,.56,.048,3),0,.795,.225)
 body.add('seat',RB(.21,.048,.34,.022,2),0,.846,.30)
 // 侧标
 for(const s of [-1,1])body.add('decal',PL(.27,.084),s*.1725,.62,.39,0,s*Math.PI/2)

 // ===== 转向总成（车把、仪表、后视镜、前篮、前叉、前挡泥板） =====
 steer.add('metal',CY(.03,.034,.34,12),0,1.045,-.432,.16)
 steer.add('dark',RB(.11,.05,.09,.02,2),0,1.13,-.42,.1)
 steer.add('metal',CY(.02,.02,.60,12),0,1.175,-.405,0,0,Math.PI/2)
 for(const s of [-1,1]){
  steer.add('rubber',CY(.026,.026,.134,24),s*.265,1.175,-.405,0,0,Math.PI/2)
  steer.add('metal',CY(.032,.032,.016,12),s*.34,1.175,-.405,0,0,Math.PI/2)
  steer.rod('dark',s*.157,1.172,-.438,s*.285,1.14,-.468,.012)
  // 后视镜
  steer.rod('dark',s*.153,1.19,-.438,s*.192,1.281,-.463,.009)
  steer.rod('dark',s*.192,1.281,-.463,s*.384,1.43,-.499,.007)
  steer.add('dark',CY(.077,.074,.026,32),s*.395,1.44,-.466,Math.PI/2,0,s*.29)
  steer.add('glass',CY(.069,.068,.006,32),s*.39,1.44,-.451,Math.PI/2,0,s*.29)
  steer.add('dark',RB(.047,.056,.064,.012,1),s*.154,1.176,-.433)
  for(let k=0;k<9;k++)steer.add('dark',CY(.0266,.0266,.003,24),s*(.22+k*.012),1.175,-.405,0,0,Math.PI/2)
  steer.rod('dark',s*.154,1.171,-.437,s*.115,1.042,-.522,.005)
 }
 steer.add('dark',RB(.247,.126,.072,.031,3),0,1.191,-.392,-.622)
 steer.add('metal',RB(.205,.105,.014,.013,2),0,1.213,-.361,-.622)
 steer.add('dash',PL(.186,.089),0,1.219,-.354,-.622)
 // 烤漆钢丝车筐，顶沿外翻。网线与车头共用材质批次。
 const bz=-.70
 steer.add('dark',RB(.33,.014,.24,.006,1),0,.815,bz)
 for(const side of [-1,1]){
  for(const [y,x,z,r] of [[.827,.161,.117,.005],[.986,.179,.136,.003],[1.024,.183,.141,.006]]){
   steer.rod('dark',-x,y,bz+side*z,x,y,bz+side*z,r)
   steer.rod('dark',side*x,y,bz-z,side*x,y,bz+z,r)
  }
  for(let k=-9;k<=9;k++)
   steer.rod('dark',k*.0178,.824,bz+side*.117,k*.0203,1.021,bz+side*.141,k%9===0?.004:.0016)
  for(let k=-6;k<=6;k++)
   steer.rod('dark',side*.161,.824,bz+k*.0166,side*.183,1.021,bz+k*.0201,.0016)
  steer.rod('dark',side*.115,1.023,-.56,side*.11,1.155,-.43,.009)
  steer.rod('dark',side*.08,1.1,-.406,side*.055,1.024,-.373,.006)
  steer.rod('dark',side*.055,1.024,-.373,side*.015,.938,-.411,.006)
 }
 steer.rod('metal',0,.86,-.55,0,.97,-.66,.012)
 steer.add('dark',RB(.135,.078,.026,.011,2),0,.965,-.568)
 for(const side of [-1,1])steer.add('metal',CY(.006,.006,.006,9),side*.047,.981,-.554,Math.PI/2)
 // 前叉与前挡泥板
 for(const s of [-1,1])steer.rod('metal',s*.056,.64,-.525,s*.056,.22,-.60,.018)
 steer.add('dark',RB(.15,.045,.055,.02,1),0,.66,-.527,.16)
 steer.add('body',TO(.236,.034,8,18,2.12),0,Z,-.60,-.16,Math.PI/2)

 // ===== 组装 =====
 const chassis=new T.Group();body.build(chassis)
 group.add(chassis)
 const steerGroup=new T.Group();steerGroup.position.set(0,0,-.44)
 steer.build(steerGroup);group.add(steerGroup)
 const rw=wheel();rw.position.set(0,Z,.585);group.add(rw)
 const fw=wheel();fw.name='fw';fw.position.set(0,Z,-.16);steerGroup.add(fw)
 const basketHelmet=createHelmet(0x1d6856,0xf4ead2)
 basketHelmet.name='basketHelmet'
 basketHelmet.scale.setScalar(.74)
 basketHelmet.position.set(0,.915,-.26)
 basketHelmet.rotation.set(.22,.46,-.14)
 steerGroup.add(basketHelmet)
 // 车头灯在地上的一小片光（黄昏骑行时显示，独立对象避免随车身倾斜）
 const pool=new T.Mesh(PL(7.4,10.6),POOL_MAT)
 pool.rotation.order='YXZ';pool.visible=false;pool.renderOrder=2
 template={group:group.clone(true),pool}
 return {group,steer:steerGroup,fw,rw,chassis,basketHelmet,pool}
}

export function makeBay(x,z,yaw,gy){
 const m=new T.Mesh(BAY_GEO,BAY_MAT)
 m.rotation.order='YXZ';m.rotation.set(-Math.PI/2,yaw,0)
 m.position.set(x,gy+.016,z);m.renderOrder=1;m.name='共享电单车取车点'
 return m
}
