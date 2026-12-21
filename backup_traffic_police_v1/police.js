// 校园交警执勤与路口红绿灯系统
// 功能：每周不定时查头盔排班、3D 荧光马甲交警 + 巡逻车 + 锥桶、4 处实时红绿灯路口、
// 视野内提前预警（可刹停按 T 戴头盔敬礼放行）、现场吹哨拦停、纸质罚单/安全教育减免、跑路追击与甩脱。
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {floor} from './level.js'
import {createHelmet} from './helmet.js'
import snd from './audio.js'

const DAYS=['周一','周二','周三','周四','周五','周六','周日']
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const d2=(x,z,X,Z)=>Math.hypot(x-X,z-Z)

// 4 处主干道信号灯路口 + 2 处流动抽查点（均已校验避开建筑/树木/围栏/湖面）
// axis: [fx, fz] 道路主方向单位向量，side: 交警在道路法线哪一侧站岗
export const POSTS=[
 {id:'lib',name:'图书馆西口 · 中轴十字',x:617.5,z:236,axis:[0,-1],copOff:[4.2,3.4],hasLight:true,phase:0,core:true},
 {id:'bc',name:'教学楼 B/C 东口 · 知春路',x:539.5,z:238,axis:[1,0],copOff:[4.4,-3.8],hasLight:true,phase:10,core:true},
 {id:'canteen',name:'新食堂 · 中轴西口',x:242,z:244,axis:[1,0],copOff:[4.6,3.8],hasLight:true,phase:18,core:false},
 {id:'north3',name:'北三门 · 清水路北口',x:392,z:86,axis:[1,0],copOff:[4.4,3.8],hasLight:true,phase:6,core:false},
 {id:'gym',name:'体育馆前坪主路',x:-118,z:-238,axis:[1,0],copOff:[4.2,-3.8],hasLight:false,phase:0,core:false},
 {id:'south',name:'南门内主路',x:520,z:560,axis:[0,-1],copOff:[4.6,2.8],hasLight:false,phase:0,core:false}
]

const CYCLE={red:12,green:16,yellow:2}
const TOTAL_CYCLE=CYCLE.red+CYCLE.green+CYCLE.yellow

const officerMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.7,side:T.DoubleSide})
const batonGlowMat=new T.MeshBasicMaterial({color:0xff3c2e})
const batonOffMat=new T.MeshStandardMaterial({color:0xaa2e25,roughness:.4})
const redBeaconMat=new T.MeshBasicMaterial({color:0xff2c24})
const blueBeaconMat=new T.MeshBasicMaterial({color:0x298cff})
const offBeaconMat=new T.MeshStandardMaterial({color:0x2a3640,roughness:.5})

// ---------- 程序化 3D 交警 NPC ----------
function buildOfficer(seated=false){
 const root=new T.Group()
 let parts=[]
 const navy=0x1b2e4a,pants=0x162235,vest=0xd6ee38,refl=0xedf4f5,skin=0xe8b087,white=0xf6f7f2,dark=0x1c2026,gold=0xe4b94c
 function add(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  if(g.index)g=g.toNonIndexed()
  for(const k of Object.keys(g.attributes))if(k!=='normal'&&k!=='position')g.deleteAttribute(k)
  const n=g.attributes.position.count,col=new T.Color(c),v=new Float32Array(n*3)
  for(let i=0;i<n;i++)col.toArray(v,i*3)
  g.setAttribute('color',new T.BufferAttribute(v,3))
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
  parts.push(g)
 }
 const egg=(c,x,y,z,w,h,d,rx=0,rz=0)=>add(new T.SphereGeometry(1,12,9).scale(w,h,d),c,x,y,z,rx,0,rz)
 const box=(c,x,y,z,w,h,d,r=.012,rx=0,ry=0,rz=0)=>add(new RoundedBoxGeometry(w,h,d,2,r),c,x,y,z,rx,ry,rz)
 function mesh(name,x=0,y=0,z=0,parent=root){
  const m=new T.Mesh(mergeGeometries(parts),officerMat);m.name=name
  m.position.set(x,y,z);m.castShadow=true;parent.add(m);parts=[];return m
 }

 // 头部 + 白色交警大檐帽（骑行追击版戴白色警用头盔）
 const headY=1.615
 egg(skin,0,1.59,0,.122,.145,.124)
 egg(skin,0,1.42,0,.058,.085,.058)
 // 眼睛、眉、鼻
 for(const s of [-1,1]){
  egg(0x211b1b,s*.046,1.592,-.114,.014,.013,.007)
  box(0x251e1c,s*.046,1.622,-.112,.038,.009,.008,.003)
  egg(skin,s*.122,1.585,0,.02,.032,.018)
 }
 egg(skin,0,1.565,-.124,.012,.016,.013)
 // 头发与警帽
 egg(0x222022,0,1.65,.02,.128,.112,.13)
 if(!seated){
  // 白色交警执勤帽 + 黑色帽檐 + 金色警徽
  add(new T.CylinderGeometry(.152,.132,.072,18),white,0,1.742,.004,-.06)
  add(new T.CylinderGeometry(.134,.133,.032,18),navy,0,1.695,.002,-.06)
  box(dark,0,1.678,-.126,.182,.012,.092,.005,.18)
  egg(gold,0,1.732,-.134,.022,.026,.01)
 }
 const head=mesh('head')
 head.geometry.translate(0,-headY,0);head.position.set(0,headY,0)
 if(seated){
  const ph=createHelmet(0xf6f7f2,0x1d437a)
  ph.position.set(0,.032,.004);head.add(ph)
 }

 // 躯干：深蓝警服 + 荧光绿反光马甲 + 银白反光条 + 执法记录仪
 box(navy,0,1.14,0,.40,.54,.23,.055)
 box(vest,0,1.15,0,.416,.46,.246,.048)
 // 横竖银白反光带（前后都有，远看非常醒目）
 for(const y of [1.01,1.14])box(refl,0,y,0,.426,.042,.256,.01)
 for(const s of [-1,1])box(refl,s*.115,1.25,0,.042,.24,.256,.01)
 // 白色警用武装带与肩章
 box(white,0,.89,0,.42,.048,.25,.012)
 box(gold,0,.89,-.128,.055,.046,.015,.006)
 for(const s of [-1,1])box(navy,s*.165,1.405,0,.09,.024,.065,.008)
 // 左胸执法记录仪（黑壳 + 小蓝/红点）
 box(dark,.105,1.28,-.132,.052,.074,.022,.008)
 box(0xff3830,.118,1.305,-.145,.012,.012,.008,.003)
 // 臀部
 box(pants,0,.84,0,.35,.14,.21,.045)
 const body=mesh('body')

 // 双臂（右臂带红白荧光指挥棒）
 let batonMesh=null
 for(const s of [-1,1]){
  if(seated){
   box(navy,s*.24,1.24,-.12,.11,.11,.36,.04,.22)
   egg(skin,s*.24,1.19,-.32,.048,.044,.055)
   mesh('arm'+s)
  }else{
   box(navy,0,-.15,0,.11,.30,.11,.04)
   box(navy,0,-.39,-.03,.098,.25,.098,.036,.16)
   egg(white,0,-.53,-.05,.046,.056,.048) // 白手套
   const arm=mesh('arm'+s,s*.255,1.34,0)
   if(s===1){
    // 发光交通指挥棒
    const handle=new T.Mesh(new T.CylinderGeometry(.018,.018,.13,10),new T.MeshStandardMaterial({color:0x1e2226,roughness:.6}))
    handle.position.set(0,-.56,-.09);handle.rotation.x=Math.PI*.42
    const rod=new T.Mesh(new T.CylinderGeometry(.016,.016,.34,12),batonGlowMat)
    rod.position.set(0,-.59,-.31);rod.rotation.x=Math.PI*.42
    arm.add(handle,rod);batonMesh=rod
   }
  }
 }

 // 双腿
 for(const s of [-1,1]){
  if(seated){
   box(pants,s*.135,.77,-.10,.145,.14,.32,.05)
   box(pants,s*.14,.56,-.22,.125,.36,.125,.045)
   box(dark,s*.14,.38,-.25,.12,.08,.24,.03)
   mesh('leg'+s)
  }else{
   box(pants,0,-.22,0,.145,.42,.15,.048)
   box(pants,0,-.58,0,.122,.36,.128,.042)
   box(dark,0,-.79,-.03,.125,.085,.255,.028)
   mesh('leg'+s,s*.105,.82,0)
  }
 }

 if(seated){
  body.position.set(0,.06,.30);body.rotation.x=-.14
  head.position.set(0,1.65,.02)
 }

 const armL=root.getObjectByName('arm-1'),armR=root.getObjectByName('arm1')
 const legL=root.getObjectByName('leg-1'),legR=root.getObjectByName('leg1')
 root.setPose=(mode,t)=>{
  if(seated)return
  head.rotation.set(0,0,0)
  armL.rotation.set(0,0,0);armR.rotation.set(0,0,0)
  legL.rotation.x=0;legR.rotation.x=0
  if(batonMesh)batonMesh.material=(mode==='warn'||mode==='halt')?batonGlowMat:batonOffMat
  if(mode==='idle'){
   head.rotation.y=Math.sin(t*.85)*.38
   armR.rotation.x=-.28+.1*Math.sin(t*1.6)
   armL.rotation.x=.06*Math.sin(t*1.1)
  }else if(mode==='warn'){
   // 远距离举起指挥棒左右挥舞提醒
   armR.rotation.x=-2.25
   armR.rotation.z=.32*Math.sin(t*7.5)
   armL.rotation.x=-.35
  }else if(mode==='halt'){
   // 吹哨 + 伸直右臂拦停手势
   armR.rotation.x=-1.52+.12*Math.sin(t*10)
   armR.rotation.z=.15
   armL.rotation.x=-2.15;armL.rotation.z=-.38
  }else if(mode==='salute'){
   // 戴头盔规范通行：举右手敬礼
   armR.rotation.x=-2.35;armR.rotation.z=-.48
   head.rotation.y=.08
  }else if(mode==='walk'){
   const w=Math.sin(t*7)
   legL.rotation.x=w*.48;legR.rotation.x=-w*.48
   armL.rotation.x=-w*.42;armR.rotation.x=w*.42-.2
  }
 }
 return root
}

// ---------- 3D 警用巡逻电单车（带红蓝闪烁警灯） ----------
function createPoliceBike(){
 const g=new T.Group();g.name='校园执勤巡逻车'
 const wMat=new T.MeshStandardMaterial({color:0xf4f6f8,roughness:.42,metalness:.1})
 const nMat=new T.MeshStandardMaterial({color:0x1b3a6b,roughness:.45,metalness:.15})
 const dMat=new T.MeshStandardMaterial({color:0x23282d,roughness:.72,metalness:.16})
 const mMat=new T.MeshStandardMaterial({color:0xc9d0d4,roughness:.28,metalness:.78})
 const rub=new T.MeshStandardMaterial({color:0x1a1c1e,roughness:.92})
 const add=(geo,mat,x,y,z,rx=0,ry=0,rz=0)=>{
  const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.castShadow=true;g.add(m);return m
 }
 // 车身与前挡板
 add(new RoundedBoxGeometry(.38,.44,.70,2,.07),wMat,0,.56,.34)
 add(new RoundedBoxGeometry(.39,.13,.56,2,.04),nMat,0,.44,.34)
 add(new RoundedBoxGeometry(.36,.08,.62,2,.03),dMat,0,.33,-.06)
 add(new RoundedBoxGeometry(.44,.64,.14,2,.06),wMat,0,.69,-.46,.16)
 add(new RoundedBoxGeometry(.30,.24,.04,2,.02),nMat,0,.70,-.52,.16)
 // 座垫、车把与前灯
 add(new RoundedBoxGeometry(.31,.11,.58,2,.05),dMat,0,.81,.22)
 add(new T.CylinderGeometry(.022,.022,.64,10),mMat,0,1.16,-.41,0,0,Math.PI/2)
 add(new T.CylinderGeometry(.03,.034,.36,10),mMat,0,1.03,-.43,.16)
 add(new T.CylinderGeometry(.07,.07,.04,14),new T.MeshBasicMaterial({color:0xfff6d8}),0,.84,-.54,Math.PI/2)
 // 车轮
 const fw=add(new T.TorusGeometry(.16,.058,8,20),rub,0,.215,-.56,0,Math.PI/2)
 const rw=add(new T.TorusGeometry(.16,.058,8,20),rub,0,.215,.58,0,Math.PI/2)
 // 后警用尾箱 + 标识贴图
 add(new RoundedBoxGeometry(.38,.30,.34,2,.05),wMat,0,.92,.70)
 add(new RoundedBoxGeometry(.39,.07,.35,2,.02),nMat,0,1.05,.70)
 const plateC=document.createElement('canvas');plateC.width=256;plateC.height=96
 const pg=plateC.getContext('2d')
 pg.fillStyle='#1b3a6b';pg.fillRect(0,0,256,96)
 pg.fillStyle='#f8f9fa';pg.font='bold 42px "Microsoft YaHei",sans-serif';pg.textAlign='center';pg.textBaseline='middle'
 pg.fillText('交警执勤',128,50)
 const plateTex=new T.CanvasTexture(plateC);plateTex.colorSpace=T.SRGBColorSpace
 const plateMat=new T.MeshBasicMaterial({map:plateTex})
 for(const s of [-1,1])add(new T.PlaneGeometry(.28,.105),plateMat,s*.194,.91,.70,0,s*Math.PI/2)
 // 伸缩红蓝警示灯杆
 add(new T.CylinderGeometry(.016,.02,.76,10),mMat,-.14,1.38,.79)
 const lampRed=add(new T.CylinderGeometry(.044,.044,.09,12),redBeaconMat,-.14,1.82,.79)
 const lampBlue=add(new T.CylinderGeometry(.044,.044,.09,12),blueBeaconMat,-.14,1.73,.79)
 const haloRed=new T.Mesh(new T.SphereGeometry(.19,12,8),new T.MeshBasicMaterial({color:0xff2820,transparent:true,opacity:.36,blending:T.AdditiveBlending,depthWrite:false}))
 haloRed.position.copy(lampRed.position);g.add(haloRed)
 const haloBlue=new T.Mesh(new T.SphereGeometry(.19,12,8),new T.MeshBasicMaterial({color:0x2288ff,transparent:true,opacity:.36,blending:T.AdditiveBlending,depthWrite:false}))
 haloBlue.position.copy(lampBlue.position);g.add(haloBlue)

 const rider=buildOfficer(true)
 rider.visible=false
 g.add(rider)

 const shadow=new T.Mesh(new T.CircleGeometry(.7,16),new T.MeshBasicMaterial({color:0x1b2022,transparent:true,opacity:.28,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.026;g.add(shadow)

 return {
  group:g,rider,fw,rw,
  setStrobe(active,t){
   if(!active){
    lampRed.material=offBeaconMat;lampBlue.material=offBeaconMat
    haloRed.visible=haloBlue.visible=false;return
   }
   const redOn=Math.floor(t*7.5)%2===0
   lampRed.material=redOn?redBeaconMat:offBeaconMat
   lampBlue.material=redOn?offBeaconMat:blueBeaconMat
   haloRed.visible=redOn;haloBlue.visible=!redOn
  }
 }
}

// ---------- 反光锥桶 + 执勤告示牌 ----------
function createConesAndSign(){
 const g=new T.Group()
 const coneGeo=new T.ConeGeometry(.16,.56,12)
 const baseGeo=new T.BoxGeometry(.34,.04,.34)
 const stripeGeo=new T.CylinderGeometry(.078,.112,.14,12)
 const orange=new T.MeshStandardMaterial({color:0xe25822,roughness:.5})
 const reflM=new T.MeshStandardMaterial({color:0xf3f5f0,roughness:.25,emissive:0x444440,emissiveIntensity:.35})
 const darkM=new T.MeshStandardMaterial({color:0x232729,roughness:.8})
 for(let i=0;i<3;i++){
  const cg=new T.Group()
  const b=new T.Mesh(baseGeo,darkM);b.position.y=.02
  const c=new T.Mesh(coneGeo,orange);c.position.y=.30;c.castShadow=true
  const s=new T.Mesh(stripeGeo,reflM);s.position.y=.35
  cg.add(b,c,s);cg.position.set(0,0,(i-1)*1.45)
  g.add(cg)
 }
 // 立式警示牌
 const c=document.createElement('canvas');c.width=512;c.height=320
 const p=c.getContext('2d')
 p.fillStyle='#163d66';p.fillRect(0,0,512,320)
 p.strokeStyle='#f5ecd2';p.lineWidth=14;p.strokeRect(14,14,484,292)
 p.fillStyle='#d8ee3e';p.font='bold 48px "Microsoft YaHei",sans-serif';p.textAlign='center';p.textBaseline='middle'
 p.fillText('校园交通执勤',256,82)
 p.fillStyle='#ffffff';p.font='bold 42px "Microsoft YaHei",sans-serif'
 p.fillText('请规范佩戴头盔',256,168)
 p.fillStyle='#ffdf8e';p.font='bold 34px "Microsoft YaHei",sans-serif'
 p.fillText('严禁闯红灯 · 礼让行人',256,244)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 const sign=new T.Group()
 const board=new T.Mesh(new T.BoxGeometry(.92,.58,.05),new T.MeshStandardMaterial({color:0x1b344d,roughness:.5}))
 board.position.y=.78
 const face1=new T.Mesh(new T.PlaneGeometry(.88,.54),new T.MeshBasicMaterial({map:tex}));face1.position.set(0,.78,.027)
 const face2=face1.clone();face2.rotation.y=Math.PI;face2.position.z=-.027
 for(const s of [-1,1]){
  const leg=new T.Mesh(new T.CylinderGeometry(.02,.02,.85,8),darkM)
  leg.position.set(s*.36,.42,0);sign.add(leg)
 }
 sign.add(board,face1,face2)
 sign.position.set(0,0,-2.3)
 g.add(sign)
 return g
}

// ---------- 校园路口 3D 红绿灯（双面可视 + 倒计时 + 停止线） ----------
function createIntersectionSignal(post){
 const g=new T.Group();g.name='校园红绿灯 · '+post.name
 const metal=new T.MeshStandardMaterial({color:0x435052,metalness:.4,roughness:.52})
 const shell=new T.MeshStandardMaterial({color:0x162226,roughness:.58})
 const off=new T.MeshBasicMaterial({color:0x273234})
 const redOn=new T.MeshBasicMaterial({color:0xff2e24})
 const yelOn=new T.MeshBasicMaterial({color:0xffbe2e})
 const grnOn=new T.MeshBasicMaterial({color:0x24ee86})
 const yaw=Math.atan2(-post.axis[0],-post.axis[1])
 const gy=floor(post.x,post.z)
 g.position.set(post.x,gy,post.z);g.rotation.y=yaw

 const digit=document.createElement('canvas');digit.width=128;digit.height=160
 const tex=new T.CanvasTexture(digit);tex.colorSpace=T.SRGBColorSpace
 const dispMat=new T.MeshBasicMaterial({map:tex})

 const box=(x,y,z,w,h,d,m=metal)=>{
  const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o
 }
 // 路边单侧 L 型悬臂灯杆（放在路侧 x=5.4m，不挡机动车道）
 box(5.4,2.1,0,.16,4.2,.16)
 box(5.4,.26,0,.36,.52,.36)
 box(4.1,4.05,0,2.7,.12,.14)
 // 信号灯箱 + 倒计时屏（双面可见）
 box(3.0,3.52,0,.48,1.28,.34,shell)
 box(2.38,3.62,0,.56,.74,.26,shell)
 box(2.38,3.62,.135,.48,.62,.01,dispMat)
 const backDisp=box(2.38,3.62,-.135,.48,.62,.01,dispMat);backDisp.rotation.y=Math.PI

 const lamps={red:[],yellow:[],green:[]}
 for(const dir of [1,-1]){
  const zFace=dir*.176
  for(let i=0;i<3;i++){
   const y=3.92-i*.40
   const disc=new T.Mesh(new T.CircleGeometry(.135,20),off)
   disc.position.set(3.0,y,zFace)
   if(dir<0)disc.rotation.y=Math.PI
   g.add(disc)
   const halo=new T.Mesh(new T.CircleGeometry(.20,20),new T.MeshBasicMaterial({color:i===0?0xff241c:i===1?0xffb824:0x1ef080,transparent:true,opacity:.28,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}))
   halo.position.set(3.0,y,zFace+dir*.008);halo.visible=false;g.add(halo)
   const key=i===0?'red':i===1?'yellow':'green'
   lamps[key].push({disc,halo})
  }
 }
 // 路面白色停止线与简化斑马线（带 polygonOffset 防闪烁）
 const lineMat=new T.MeshBasicMaterial({color:0xf4f1e6,transparent:true,opacity:.82,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3})
 const stopLine=new T.Mesh(new T.PlaneGeometry(8.6,.34),lineMat)
 stopLine.rotation.x=-Math.PI/2;stopLine.position.set(0,.035,4.2);g.add(stopLine)
 const stopLine2=stopLine.clone();stopLine2.position.z=-4.2;g.add(stopLine2)
 for(let k=-3;k<=3;k++){
  const bar=new T.Mesh(new T.PlaneGeometry(.55,2.4),lineMat)
  bar.rotation.x=-Math.PI/2;bar.position.set(k*1.12,.032,0);g.add(bar)
 }

 let lastState='',lastNum=-1
 function update(clock){
  const t=(clock+post.phase)%TOTAL_CYCLE
  let state='green',rem=0
  if(t<CYCLE.red){state='red';rem=Math.ceil(CYCLE.red-t)}
  else if(t<CYCLE.red+CYCLE.green){state='green';rem=Math.ceil(CYCLE.red+CYCLE.green-t)}
  else{state='yellow';rem=Math.ceil(TOTAL_CYCLE-t)}
  if(state!==lastState){
   lastState=state
   for(const k of ['red','yellow','green']){
    const mat=k==='red'?redOn:k==='yellow'?yelOn:grnOn
    for(const item of lamps[k]){
     item.disc.material=(k===state)?mat:off
     item.halo.visible=(k===state)
    }
   }
  }
  if(rem!==lastNum||state!==lastState){
   lastNum=rem
   const c=digit.getContext('2d')
   c.fillStyle='#0a1417';c.fillRect(0,0,128,160)
   c.fillStyle=state==='red'?'#ff4438':state==='yellow'?'#ffc845':'#35f290'
   c.font='bold 104px Arial';c.textAlign='center';c.textBaseline='middle'
   c.fillText(String(rem),64,84)
   tex.needsUpdate=true
  }
  return {state,rem}
 }
 return {group:g,update}
}

// ---------- 每周随机抽查排班生成 ----------
function makeWeekSchedule(weekNum){
 // 每周随机 3 天查头盔（第 1 周周一固定为抽查日，方便玩家上手立刻体验；其余随机分布）
 let seed=(weekNum*7919+1337)%2147483647
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 const checks=new Set()
 if(weekNum===1)checks.add(0)
 while(checks.size<3)checks.add(Math.floor(rnd()*7))
 const days=[]
 for(let d=0;d<7;d++){
  const isCheck=checks.has(d)
  // 抽查日里大约一半提前发“校内群消息”预告，一半是“不提前通知的突击抽查”
  const announced=isCheck&&(d===0&&weekNum===1?true:rnd()<.55)
  // 选择当日站岗的路口索引
  const pool=[0,1,2,3,4,5]
  const activePosts=[0,1] // 图书馆西口 & 教学楼 B/C 东口常驻
  if(isCheck){
   // 抽查日额外增派 2 个路口设卡查头盔
   const extra=[2,3,4,5].sort(()=>rnd()-.5).slice(0,2)
   activePosts.push(...extra)
  }else if(rnd()<.5){
   activePosts.push(pool[2+Math.floor(rnd()*4)])
  }
  days.push({dayIndex:d,dayName:DAYS[d],helmetCheck:isCheck,announced,posts:activePosts})
 }
 return days
}

// ---------- 主执法控制器 ----------
export function createPolice(ctx){
 const {scene,valid,ride,notice,life}=ctx
 const root=new T.Group();root.name='校园交警与信号灯'
 scene.add(root)

 let simClock=0
 let week=life.getWeek(),dayIndex=life.getDay()
 let schedule=makeWeekSchedule(week)

 // 4 处信号灯
 const signals=POSTS.map(post=>{
  if(!post.hasLight)return null
  const sig=createIntersectionSignal(post)
  root.add(sig.group)
  return {post,sig,state:'green',rem:16,prevU:null,lastRedFine:-99}
 })

 // 6 个执勤点实体池（按每日排班显示/隐藏）
 const officers=POSTS.map((post,idx)=>{
  const ax=post.axis[0],az=post.axis[1]
  // 道路右侧法线
  const nx=-az,nz=ax
  let ox=post.x+nx*post.copOff[0]+ax*post.copOff[1]
  let oz=post.z+nz*post.copOff[0]+az*post.copOff[1]
  // 如果刚好贴近障碍，向周围微调找空地
  if(!valid(ox,oz)){
   outer:for(const r of [1.2,2.2,3.2,4.4])for(let k=0;k<12;k++){
    const a=k*Math.PI/6,tx=ox+Math.cos(a)*r,tz=oz+Math.sin(a)*r
    if(valid(tx,tz)){ox=tx;oz=tz;break outer}
   }
  }
  const oy=floor(ox,oz)
  const faceYaw=Math.atan2(ox-post.x,oz-post.z) // 面向路口中心（模型正面朝 -Z）
  const actor=buildOfficer(false)
  actor.position.set(ox,oy,oz);actor.rotation.y=faceYaw
  const bike=createPoliceBike()
  const bx=ox+ax*1.75,bz=oz+az*1.75,by=floor(bx,bz)
  bike.group.position.set(bx,by,bz);bike.group.rotation.y=Math.atan2(-ax,-az)
  const cones=createConesAndSign()
  cones.position.set(ox-nx*1.05,oy,oz-nz*1.05)
  cones.rotation.y=Math.atan2(-ax,-az)
  root.add(actor,bike.group,cones)
  return {
   idx,post,actor,bike,cones,
   home:{x:ox,z:oz,y:oy,yaw:faceYaw,bx,bz,by,byaw:Math.atan2(-ax,-az)},
   x:ox,z:oz,y:oy,yaw:faceYaw,
   active:false,checkHelmet:false,
   salutedAt:-99,warnedAt:-99,chasing:false,speed:0
  }
 })

 // 执法状态机
 const st={
  mode:'normal', // 'normal' | 'warn' | 'flagged' | 'chase' | 'ticket'
  officer:null,
  offense:null, // {code, title, fine, spot, canEducate}
  flagTime:0,
  chaseTime:0,
  closeTime:0,
  farTime:0,
  sirenT:0,
  cooldown:0,
  eduTimer:0,
  lockedUntil:0, // 逃逸截停后临时整顿锁车倒计时
  nearestWarn:null,
  lastDayNotice:-1
 }

 function today(){return schedule[dayIndex]}

 function applyDaySchedule(silent=false){
  const d=today()
  for(const o of officers){
   const on=d.posts.includes(o.idx)
   o.active=on
   o.checkHelmet=on&&d.helmetCheck
   o.chasing=false;o.speed=0
   o.x=o.home.x;o.z=o.home.z;o.y=o.home.y;o.yaw=o.home.yaw
   o.actor.position.set(o.home.x,o.home.y,o.home.z);o.actor.rotation.y=o.home.yaw
   o.actor.visible=on
   o.bike.group.position.set(o.home.bx,o.home.by,o.home.bz);o.bike.group.rotation.set(0,o.home.byaw,0,'YXZ')
   o.bike.group.visible=on;o.bike.rider.visible=false;o.bike.setStrobe(false,0)
   o.cones.visible=o.checkHelmet
  }
  if(!silent){
   if(d.helmetCheck&&d.announced){
    const names=d.posts.slice(0,3).map(i=>POSTS[i].name.split(' · ')[0]).join('、')
    notice(`【校内群消息 · ${d.dayName}】听说今天 ${names} 等路口有交警查头盔，骑车记得按 T 戴头盔！`,6200)
   }else if(d.helmetCheck&&!d.announced){
    notice(`【${d.dayName}】校园风和日丽…（今天好像没看到群里说查车，路口留点神）`,4400)
   }else{
    notice(`【${d.dayName}】今日常规执勤，各主干道红绿灯正常运行，注意勿闯红灯`,4200)
   }
  }
  life.onScheduleChange?.(getScheduleInfo())
 }

 function advanceDay(silent=false){
  if(st.mode==='chase'||st.mode==='ticket')clearEnforcement()
  dayIndex=(dayIndex+1)%7
  if(dayIndex===0){week++;schedule=makeWeekSchedule(week)}
  life.setCalendar(week,dayIndex)
  applyDaySchedule(silent)
 }

 function setHelmetCheckToday(forceOn=true){
  const d=today()
  d.helmetCheck=forceOn
  if(forceOn){
   d.announced=true
   if(d.posts.length<4)d.posts=[0,1,2,4]
  }
  applyDaySchedule(true)
 }

 function clearEnforcement(cooldownSec=4){
  if(st.officer){
   const o=st.officer
   o.chasing=false;o.speed=0
   o.x=o.home.x;o.z=o.home.z;o.y=o.home.y;o.yaw=o.home.yaw
   o.actor.position.set(o.home.x,o.home.y,o.home.z);o.actor.rotation.y=o.home.yaw
   o.actor.visible=o.active
   o.bike.group.position.set(o.home.bx,o.home.by,o.home.bz);o.bike.group.rotation.set(0,o.home.byaw,0,'YXZ')
   o.bike.rider.visible=false;o.bike.setStrobe(false,0)
  }
  st.mode='normal';st.officer=null;st.offense=null
  st.flagTime=0;st.chaseTime=0;st.closeTime=0;st.farTime=0;st.nearestWarn=null
  st.cooldown=Math.max(st.cooldown,cooldownSec)
 }

 function triggerFlag(officer,offense){
  if(st.mode==='ticket'||st.mode==='chase')return
  st.mode='flagged';st.officer=officer;st.offense=offense;st.flagTime=0
  snd.whistle(true)
  officer.bike.setStrobe(true,simClock)
  notice(`哔——！「${offense.title}」交警示意你靠边停车！（刹停 / 按 E 配合检查，或加速跑路）`,5200)
 }

 function startChase(){
  if(!st.officer||st.mode==='chase')return
  const o=st.officer
  st.mode='chase';st.chaseTime=0;st.closeTime=0;st.farTime=0;st.sirenT=0
  o.chasing=true;o.speed=3.5
  o.x=o.home.bx;o.z=o.home.bz;o.y=o.home.by
  o.actor.visible=false;o.bike.rider.visible=true;o.bike.group.visible=true
  snd.siren()
  notice('交警已骑巡逻车追来！按住 Shift 加速并利用小路/桥梁甩开 115m，或刹停接受检查！',5500)
 }

 function openTicket(escapedPenalty=false){
  if(!st.offense)return
  const base=st.offense
  const extra=escapedPenalty?50:0
  const finalOffense={
   ...base,
   escapedPenalty,
   totalFine:base.fine+extra,
   canEducate:!escapedPenalty&&base.canEducate
  }
  st.mode='ticket';st.offense=finalOffense
  if(ride.on)ride.v=0
  snd.ticket()
  ctx.onOpenTicket?.(finalOffense)
 }

 function resolveTicket(action){
  if(st.mode!=='ticket'||!st.offense)return
  const off=st.offense
  if(action==='pay'){
   life.payFine(off.totalFine,off.title+(off.escapedPenalty?' + 逃避检查':''),off.spot)
   if(off.escapedPenalty)st.lockedUntil=performance.now()+6000
   snd.cash(false)
   notice(off.escapedPenalty?`已缴纳罚款 ¥${off.totalFine}，车辆现场安全整顿 6 秒`:`已缴罚款 ¥${off.totalFine}，交警放行。记得规范骑行！`,4200)
   clearEnforcement(7)
  }else if(action==='educate'){
   const half=off.code==='helmet'&&life.getRecord().fines===0?0:Math.round(off.totalFine*.5)
   if(half>0){
    life.payFine(half,off.title+'（安全教育减免）',off.spot)
    snd.cash(false)
    notice(`已完成现场安全学习！罚款减半为 ¥${half}，交警叮嘱你先戴好头盔再走`,4500)
   }else{
    life.recordWarning(off.title+'（首次教育免罚）',off.spot)
    snd.bell()
    notice('首次未戴头盔，已完成现场安全承诺免予罚款！请先按 T 戴上头盔再出发',4600)
   }
   clearEnforcement(8)
  }
 }

 function pullOverNow(){
  if(st.mode==='flagged'){openTicket(false);return true}
  if(st.mode==='chase'){openTicket(true);return true}
  return false
 }

 // 巡逻车追击导航（多角度避障）
 function tickChase(dt,px,pz){
  const o=st.officer
  if(!o)return
  st.chaseTime+=dt;st.sirenT-=dt
  if(st.sirenT<=0){st.sirenT=2.6;snd.siren()}
  o.bike.setStrobe(true,simClock)

  const dist=d2(o.x,o.z,px,pz)
  // 目标方向
  const direct=Math.atan2(px-o.x,pz-o.z)
  // 速度略低于玩家 Shift 极速（10.2），但高于普通巡航（6.3），让走位+加速可真实甩脱
  const targetSpd=clamp(7.8+dist*.024,7.8,9.45)
  o.speed=T.MathUtils.lerp(o.speed,targetSpd,Math.min(1,dt*2.4))
  const step=o.speed*dt

  let moved=false,chosen=direct
  for(const offA of [0,.32,-.32,.68,-.68,1.12,-1.12,1.6,-1.6,2.1,-2.1]){
   const a=direct+offA
   const nx=o.x+Math.sin(a)*step,nz=o.z+Math.cos(a)*step
   // 检查前方 1.3m 探针避免贴墙卡住
   const probeX=o.x+Math.sin(a)*Math.max(step,1.25),probeZ=o.z+Math.cos(a)*Math.max(step,1.25)
   if(valid(nx,nz)&&valid(probeX,probeZ)&&Math.abs(floor(nx,nz)-floor(o.x,o.z))<.55){
    o.x=nx;o.z=nz;chosen=a;moved=true;break
   }
  }
  if(!moved){
   // 兜底轻微绕开
   const nx=o.x+Math.sin(direct)*step*.4,nz=o.z+Math.cos(direct)*step*.4
   if(valid(nx,nz)){o.x=nx;o.z=nz}
  }
  o.y=floor(o.x,o.z)
  const bikeYaw=Math.atan2(-Math.sin(chosen),-Math.cos(chosen))
  let diff=bikeYaw-o.yaw
  diff=Math.atan2(Math.sin(diff),Math.cos(diff))
  o.yaw+=diff*Math.min(1,dt*9)
  o.bike.group.position.set(o.x,o.y,o.z)
  o.bike.group.rotation.set(0,o.yaw,0,'YXZ')
  const roll=step/.215
  o.bike.fw.rotation.x-=roll;o.bike.rw.rotation.x-=roll

  // 判定截停还是甩脱
  const playerStopped=!ride.on||Math.abs(ride.v)<1.05
  if(dist<4.0||(playerStopped&&dist<7.5)){
   st.closeTime+=dt
   if(st.closeTime>=(playerStopped?.55:1.15)){
    openTicket(true)
    return
   }
  }else st.closeTime=Math.max(0,st.closeTime-dt*1.5)

  if(dist>115){
   st.farTime+=dt*3
  }else if(dist>72){
   st.farTime+=dt
  }else{
   st.farTime=Math.max(0,st.farTime-dt*2)
  }
  if(st.farTime>=8||st.chaseTime>65){
   life.recordEscape()
   snd.bell()
   notice('成功甩开执勤交警！下次经过路口记得先按 T 戴好头盔…',5000)
   clearEnforcement(10)
  }
 }

 // ---------- 每帧主循环 ----------
 function tick(dt,info){
  simClock+=dt
  // 非自由漫游（如官方限时任务 / 航拍演示）时隐藏自由执勤设施，避免干扰原版玩法
  const visible=!info.gameActive&&!info.playActive
  root.visible=visible
  if(!visible){
   if(st.mode==='chase'||st.mode==='flagged')clearEnforcement(2)
   return
  }

  // 更新全部红绿灯
  for(const item of signals){
   if(!item)continue
   const res=item.sig.update(simClock)
   item.state=res.state;item.rem=res.rem
  }

  // 更新执勤交警站姿
  for(const o of officers){
   if(!o.active||o.chasing)continue
   let pose='idle'
   if(st.officer===o&&st.mode==='flagged')pose='halt'
   else if(st.nearestWarn===o)pose='warn'
   else if(simClock-o.salutedAt<3.5)pose='salute'
   o.actor.setPose(pose,simClock+o.idx*1.3)
   // 面对玩家（如果靠近）
   if(info.walk){
    const d=d2(o.x,o.z,info.px,info.pz)
    if(d<36){
     const targetY=Math.atan2(o.x-info.px,o.z-info.pz)
     let diff=Math.atan2(Math.sin(targetY-o.yaw),Math.cos(targetY-o.yaw))
     o.yaw+=diff*Math.min(1,dt*4.5)
     o.actor.rotation.y=o.yaw
    }
   }
   o.bike.setStrobe(o.checkHelmet&&st.mode!=='normal',simClock)
  }

  if(st.cooldown>0)st.cooldown=Math.max(0,st.cooldown-dt)
  if(st.mode==='ticket')return
  if(!info.walk){st.nearestWarn=null;return}

  const {px,pz,riding,helmetOn}=info
  const spd=riding?Math.abs(ride.v):0

  // 追击更新
  if(st.mode==='chase'){
   tickChase(dt,px,pz)
   return
  }

  // 拦停等待判定（靠边停车 vs 加速跑路）
  if(st.mode==='flagged'&&st.officer){
   st.flagTime+=dt
   const d=d2(st.officer.x,st.officer.z,px,pz)
   if((!riding||spd<1.05)&&d<20){
    openTicket(false);return
   }
   if(d>22&&spd>2.6||st.flagTime>4.5&&d>15){
    startChase();return
   }
   if(st.flagTime>9&&d<=20){
    openTicket(false);return
   }
   return
  }

  // 自由骑行才触发红绿灯、查头盔与超速执法
  st.nearestWarn=null
  if(!riding){
   for(const item of signals)if(item)item.prevU=null
   return
  }

  // 1) 红绿灯闯红灯检测
  for(let i=0;i<signals.length;i++){
   const item=signals[i]
   if(!item)continue
   const p=item.post,ax=p.axis[0],az=p.axis[1],nx=-az,nz=ax
   const dx=px-p.x,dz=pz-p.z
   const u=dx*ax+dz*az,v=dx*nx+dz*nz
   const prevU=item.prevU
   item.prevU=u
   if(st.cooldown>0||prevU===null||Math.abs(v)>7.6)continue
   // 沿正向跨过南/西停止线（-4.2）或沿反向跨过北/东停止线（+4.2）
   const crossedFwd=prevU<=-4.2&&u>-4.0&&spd>2.2
   const crossedRev=prevU>=4.2&&u<4.0&&spd>2.2
   if((crossedFwd||crossedRev)&&item.state==='red'&&simClock-item.lastRedFine>10){
    item.lastRedFine=simClock
    const cop=officers[i]
    if(cop&&cop.active){
     triggerFlag(cop,{code:'redlight',title:'路口闯红灯',fine:50,spot:p.name,canEducate:true})
     return
    }else{
     // 无人值守路口：电子监控抓拍
     life.payFine(50,'电子抓拍 · 路口闯红灯',p.name)
     snd.ticket()
     notice(`【电子抓拍】你在 ${p.name} 闯红灯！校园卡自动扣缴 ¥50`,4600)
     st.cooldown=5
     return
    }
   }
  }

  if(st.cooldown>0)return

  // 2) 交警查头盔与超速视野判定
  let bestWarn=null,bestDist=1e9
  for(const o of officers){
   if(!o.active)continue
   const dist=d2(o.x,o.z,px,pz)
   // 查头盔（仅查头盔日生效）
   if(o.checkHelmet){
    if(helmetOn){
     // 规范戴头盔经过：交警敬礼点赞！
     if(dist<13&&spd>1.5&&simClock-o.salutedAt>28){
      o.salutedAt=simClock
      life.rewardCompliance(o.post.name)
      snd.cash(true)
      notice(`交警向你敬礼：头盔佩戴规范，请减速慢行！（文明骑行 +¥5 · 信用 +2）`,3800)
     }
    }else{
     // 未戴头盔：46m 内提前预警（视野内可刹停按 T 戴头盔！）
     if(dist<46&&dist>=13.5){
      if(dist<bestDist){bestDist=dist;bestWarn=o}
     }else if(dist<13.5&&spd>1.25){
      triggerFlag(o,{code:'helmet',title:'骑行未佩戴安全头盔',fine:20,spot:o.post.name,canEducate:true})
      return
     }
    }
   }
   // 校内严重超速（> 33 km/h）被当场抓拍拦停
   if(dist<14.5&&spd>9.25){
    triggerFlag(o,{code:'speed',title:'校内主干道超速飙车（>33 km/h）',fine:30,spot:o.post.name,canEducate:true})
    return
   }
  }
  st.nearestWarn=bestWarn
 }

 function getScheduleInfo(){
  const d=today()
  return {
   week,dayIndex,dayName:d.dayName,
   helmetCheck:d.helmetCheck,announced:d.announced,
   activePosts:d.posts.map(i=>POSTS[i]),
   weekDays:schedule.map(x=>({day:x.dayName,check:x.helmetCheck,announced:x.announced}))
  }
 }

 function getHUDState(px,pz){
  const lockedSec=Math.max(0,(st.lockedUntil-performance.now())/1000)
  if(st.mode==='chase'&&st.officer){
   const dist=Math.round(d2(st.officer.x,st.officer.z,px,pz))
   return {mode:'chase',dist,escapePct:Math.min(100,Math.round(st.farTime/8*100)),offense:st.offense,lockedSec}
  }
  if(st.mode==='flagged'&&st.officer){
   const dist=Math.round(d2(st.officer.x,st.officer.z,px,pz))
   return {mode:'flagged',dist,offense:st.offense,lockedSec}
  }
  if(st.nearestWarn){
   const dist=Math.round(d2(st.nearestWarn.x,st.nearestWarn.z,px,pz))
   return {mode:'warn',dist,spot:st.nearestWarn.post.name,lockedSec}
  }
  // 如果靠近红绿灯，也返回最近信号灯提示
  let nearLight=null,bd=32
  for(const item of signals){
   if(!item)continue
   const d=d2(item.post.x,item.post.z,px,pz)
   if(d<bd){bd=d;nearLight={name:item.post.name.split(' · ')[0],state:item.state,rem:item.rem,dist:Math.round(d)}}
  }
  return {mode:st.mode,nearLight,lockedSec}
 }

 function getMapMarkers(){
  return officers.filter(o=>o.active).map(o=>({
   x:o.chasing?o.x:o.home.x,
   z:o.chasing?o.z:o.home.z,
   checkHelmet:o.checkHelmet,
   chasing:o.chasing
  }))
 }

 applyDaySchedule(true)

 return {
  tick,advanceDay,setHelmetCheckToday,pullOverNow,resolveTicket,clearEnforcement,
  getScheduleInfo,getHUDState,getMapMarkers,
  get mode(){return st.mode},
  get locked(){return performance.now()<st.lockedUntil},
  get lockedSec(){return Math.max(0,(st.lockedUntil-performance.now())/1000)},
  debug(){
   return {
    week,dayIndex,dayName:today().dayName,helmetCheck:today().helmetCheck,announced:today().announced,
    mode:st.mode,offense:st.offense,
    officers:officers.map(o=>({id:o.post.id,active:o.active,checkHelmet:o.checkHelmet,chasing:o.chasing,x:+o.x.toFixed(1),z:+o.z.toFixed(1)})),
    signals:signals.filter(Boolean).map(s=>({id:s.post.id,state:s.state,rem:s.rem}))
   }
  }
 }
}
