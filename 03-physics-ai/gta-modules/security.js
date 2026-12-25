// 中南大学潇湘校区 · 校保卫处保安与标准 GTA 星级追击系统（轻量化低 draw call 版）
// 规则：校内不查头盔；发生较严重碰撞事故或强征电单车时，附近保安骑巡逻车赶来处置（默认罚款 ¥20）；
// 支持标准 GTA 1~3 星通缉、加速跑路甩脱消星、视线外换装消星与作弊码清星。
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {floor} from './level.js'
import {buildOfficerGeometry} from './students.js'
import snd from './audio.js'

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const d2=(x,z,X,Z)=>Math.hypot(x-X,z-Z)

// 10 处校保卫处常驻岗亭点（覆盖潇湘 + 麓南 + 后湖 + 岳麓山校本部，均经校验 0 碰撞；绝不空刷！）
export const GUARD_POSTS=[
 {id:'lib',name:'图书馆西口',x:621.2,z:238.5,yaw:Math.PI*.75},
 {id:'bc',name:'教学楼 B/C 中轴口',x:544.0,z:233.5,yaw:-Math.PI*.25},
 {id:'canteen',name:'新食堂 · 知春路口',x:246.0,z:248.0,yaw:Math.PI*.5},
 {id:'north3',name:'北三门主路',x:396.0,z:86.0,yaw:Math.PI},
 {id:'gym',name:'体育馆前坪主路',x:-115.0,z:-238.0,yaw:Math.PI*.5},
 {id:'south',name:'南门内广场',x:524.5,z:562.0,yaw:Math.PI},
 {id:'lunan2',name:'麓南 · 二食堂广场',x:-180.0,z:-780.0,yaw:Math.PI*.25},
 {id:'houhu',name:'后湖国际艺术园南岸',x:605.0,z:-515.0,yaw:0},
 {id:'pailou',name:'岳麓山 · 校本部牌楼',x:-512.0,z:-1418.0,yaw:.50},
 {id:'heping',name:'岳麓山 · 和平楼广场',x:-595.0,z:-2082.0,yaw:0}
]

const sharedMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.72,side:T.DoubleSide})
const redLightOn=new T.MeshBasicMaterial({color:0xff352b})
const blueLightOn=new T.MeshBasicMaterial({color:0x2b8bff})
const lightOff=new T.MeshStandardMaterial({color:0x283542,roughness:.5})
const shadowGeo=new T.CircleGeometry(.62,14)
const shadowMat=new T.MeshBasicMaterial({color:0x1b2022,transparent:true,opacity:.26,depthWrite:false})

let cachedGuardGeo=null,cachedBikeGeo=null,cachedRiderGeo=null

function buildMerged(fn){
 const parts=[]
 function add(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  if(g.index)g=g.toNonIndexed()
  for(const k of Object.keys(g.attributes))if(k!=='normal'&&k!=='position')g.deleteAttribute(k)
  const n=g.attributes.position.count,col=new T.Color(c),v=new Float32Array(n*3)
  for(let i=0;i<n;i++)col.toArray(v,i*3)
  g.setAttribute('color',new T.BufferAttribute(v,3))
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
  parts.push(g)
 }
 fn(add)
 return mergeGeometries(parts)
}

// 1 个合并网格构建精细雕琢站立校保卫处保安（与 students.js 同源五官/肩章/领带/对讲机/大檐帽/安保袖章）
function getGuardGeo(){
 if(!cachedGuardGeo)cachedGuardGeo=buildOfficerGeometry({role:'guard',seated:false})
 return cachedGuardGeo
}

// 1 个合并网格构建精细雕琢骑行姿态的保安
function getRiderGeo(){
 if(!cachedRiderGeo)cachedRiderGeo=buildOfficerGeometry({role:'guard',seated:true})
 return cachedRiderGeo
}

// 1 个合并网格构建校保卫处巡逻电单车（仅顶灯独立控制红蓝闪烁，总共仅 3 个 Mesh！）
function getBikeGeo(){
 if(cachedBikeGeo)return cachedBikeGeo
 const white=0xf4f6f4,jade=0x1a4f63,dark=0x23282c,metal=0xc4ccc9,rub=0x1a1c1e
 cachedBikeGeo=buildMerged(add=>{
  const box=(c,x,y,z,w,h,d,r=.04,rx=0)=>add(new RoundedBoxGeometry(w,h,d,1,r),c,x,y,z,rx)
  box(white,0,.56,.34,.38,.43,.68,.06)
  box(jade,0,.44,.34,.39,.13,.54,.03)
  box(dark,0,.33,-.06,.35,.07,.60,.02)
  box(white,0,.68,-.46,.42,.62,.13,.05,.16)
  box(jade,0,.70,-.52,.28,.22,.03,.02,.16)
  box(dark,0,.81,.22,.30,.10,.56,.04)
  add(new T.CylinderGeometry(.022,.022,.62,8),metal,0,1.15,-.41,0,0,Math.PI/2)
  add(new T.CylinderGeometry(.03,.033,.34,8),metal,0,1.02,-.43,.16)
  // 后尾箱 + 警灯杆
  box(white,0,.91,.69,.36,.28,.32,.05)
  box(jade,0,1.03,.69,.37,.06,.33,.02)
  add(new T.CylinderGeometry(.016,.018,.72,8),metal,-.13,1.36,.78)
  // 车轮
  add(new T.TorusGeometry(.16,.056,6,16),rub,0,.215,-.55,0,Math.PI/2)
  add(new T.TorusGeometry(.16,.056,6,16),rub,0,.215,.58,0,Math.PI/2)
 })
 return cachedBikeGeo
}

function makeGuardUnit(post){
 const stand=new T.Group();stand.name='校保卫处保安'
 const mesh=new T.Mesh(getGuardGeo(),sharedMat)
 const sh1=new T.Mesh(shadowGeo,shadowMat);sh1.rotation.x=-Math.PI/2;sh1.position.y=.03
 stand.add(mesh,sh1)

 const bike=new T.Group();bike.name='校园安保巡逻车'
 const body=new T.Mesh(getBikeGeo(),sharedMat)
 const rider=new T.Mesh(getRiderGeo(),sharedMat);rider.visible=false
 const sh2=new T.Mesh(shadowGeo,shadowMat);sh2.rotation.x=-Math.PI/2;sh2.position.y=.03;sh2.scale.set(1,1.35,1)
 const lampR=new T.Mesh(new T.CylinderGeometry(.044,.044,.085,10),lightOff);lampR.position.set(-.13,1.78,.78)
 const lampB=new T.Mesh(new T.CylinderGeometry(.044,.044,.085,10),lightOff);lampB.position.set(-.13,1.69,.78)
 bike.add(body,rider,sh2,lampR,lampB)

 return {
  stand,bike,rider,
  setStrobe(on,t){
   if(!on){lampR.material=lightOff;lampB.material=lightOff;return}
   const r=Math.floor(t*7.5)%2===0
   lampR.material=r?redLightOn:lightOff
   lampB.material=r?lightOff:blueLightOn
  }
 }
}

export function createSecurity(ctx){
 const {scene,valid,ride,notice,life}=ctx
 const root=new T.Group();root.name='校园保卫处系统'
 scene.add(root)

 const units=GUARD_POSTS.map((post,idx)=>{
  let ox=post.x,oz=post.z
  if(!valid(ox,oz)){
   outer:for(const r of [1.2,2.4,3.6,5.0])for(let k=0;k<12;k++){
    const a=k*Math.PI/6,tx=ox+Math.cos(a)*r,tz=oz+Math.sin(a)*r
    if(valid(tx,tz)){ox=tx;oz=tz;break outer}
   }
  }
  const oy=floor(ox,oz)
  const bx=ox+Math.cos(post.yaw)*1.6,bz=oz-Math.sin(post.yaw)*1.6,by=floor(bx,bz)
  const u=makeGuardUnit(post)
  u.stand.position.set(ox,oy,oz);u.stand.rotation.y=post.yaw
  u.bike.position.set(bx,by,bz);u.bike.rotation.y=post.yaw
  root.add(u.stand,u.bike)
  return {
   idx,post,unit:u,
   home:{x:ox,z:oz,y:oy,yaw:post.yaw,bx,bz,by},
   x:bx,z:bz,y:by,yaw:post.yaw,
   dispatched:false,speed:0
  }
 })

 const st={
  playMode:'campus', // 'campus'（真实校园模式） | 'gta'（标准 GTA 模式）
  stars:0, // 0..3（校园模式固定 1 级事故处置，GTA 模式 1~3 星追击）
  mode:'idle', // 'idle' | 'dispatch' | 'chase' | 'ticket'
  reason:'',
  spot:'',
  baseFine:20, // 默认罚款 ¥20
  fled:false,
  accidents:0,
  evadeT:0,
  closeT:0,
  sirenT:0,
  dispatchT:0,
  lockedUntil:0,
  clock:0
 }

 function setPlayMode(m){
  st.playMode=m==='gta'?'gta':'campus'
  if(st.stars>0)resetAll()
 }

 function activeUnits(){return units.filter(u=>u.dispatched)}

 function resetAll(){
  for(const u of units){
   u.dispatched=false;u.speed=0
   u.x=u.home.bx;u.z=u.home.bz;u.y=u.home.by;u.yaw=u.home.yaw
   u.unit.stand.visible=true
   u.unit.rider.visible=false
   u.unit.bike.position.set(u.home.bx,u.home.by,u.home.bz)
   u.unit.bike.rotation.set(0,u.home.yaw,0,'YXZ')
   u.unit.setStrobe(false,0)
  }
  st.stars=0;st.mode='idle';st.reason='';st.spot='';st.baseFine=20;st.fled=false
  st.accidents=0;st.evadeT=0;st.closeT=0;st.dispatchT=0
 }

 // 按星级调度距离最近的常驻保安从真实岗亭骑巡逻车赶来（绝不原地空刷！）
 function dispatchNearest(px,pz,wantCount){
  const sorted=[...units].sort((a,b)=>d2(a.x,a.z,px,pz)-d2(b.x,b.z,px,pz))
  let count=activeUnits().length
  for(const u of sorted){
   if(count>=wantCount)break
   if(u.dispatched)continue
   u.dispatched=true;u.speed=4.2
   u.x=u.home.bx;u.z=u.home.bz;u.y=u.home.by
   u.unit.stand.visible=false
   u.unit.rider.visible=true
   u.unit.bike.position.set(u.x,u.y,u.z)
   count++
  }
 }

 // 发生较严重碰撞事故或 GTA 违规（强征车辆等）时呼叫保安！
 function reportIncident({kind,title,spot,px,pz,severe=false}){
  if(st.mode==='ticket')return
  st.accidents++
  st.reason=title
  st.spot=spot||'潇湘校区主干道'
  st.baseFine=20 // 校内默认罚款 ¥20
  if(st.playMode==='campus'){
   // 校园模式：不搞街头多星通缉，由最近 1 名校保卫处保安赶往现场处理事故
   st.stars=1;st.evadeT=0;st.fled=false
   if(st.mode==='idle'){
    st.mode='dispatch';st.dispatchT=0;snd.whistle(false)
   }
   dispatchNearest(px,pz,1)
   notice(`【校保卫处】发生较严重碰撞（${title}），附近保安正骑车赶来处置（罚款 ¥20，可原地按 E 配合处理）`,5000)
   return
  }
  const addStar=severe?2:1
  const nextStars=clamp(Math.max(st.stars+(st.stars>0?1:0),addStar),1,3)
  const escalated=nextStars>st.stars
  st.stars=nextStars
  st.evadeT=0
  if(st.mode==='idle'){
   st.mode=st.stars>=2?'chase':'dispatch'
   st.dispatchT=0
   snd.whistle(true)
  }else if(escalated){
   st.mode='chase'
   snd.siren()
  }
  dispatchNearest(px,pz,st.stars)
  if(st.stars===1){
   notice(`★ 【GTA · 保卫处出警】${title}！保安正赶来处置（罚款 ¥20），可配合或加速跑路`,5200)
  }else if(st.stars===2){
   notice(`★★ 【GTA · 保安追击】${title}，2 辆安保巡逻车正包抄拦截（拉开 100m 躲避消星）`,5200)
  }else{
   notice(`★★★ 【GTA · 全校联勤】3 辆巡逻车全面围堵！请立刻停车或甩开追击！`,5200)
  }
 }

 function openTicket(escapedPenalty=false){
  const totalFine=st.baseFine+(escapedPenalty?20:0)
  st.mode='ticket'
  if(ride.on)ride.v=0
  snd.ticket()
  ctx.onOpenTicket?.({
   title:st.reason||'校内交通碰撞事故',
   spot:st.spot||'潇湘校区',
   baseFine:st.baseFine,
   escapedPenalty,
   totalFine,
   stars:st.stars,
   canEducate:!escapedPenalty
  })
 }

 function resolveTicket(action){
  if(st.mode!=='ticket')return
  const escapedPenalty=st.fled
  const totalFine=st.baseFine+(escapedPenalty?20:0)
  if(action==='pay'){
   life.payFine(totalFine,st.reason+(escapedPenalty?' + 肇事逃逸':''),st.spot)
   if(escapedPenalty)st.lockedUntil=performance.now()+6000
   snd.cash(false)
   notice(escapedPenalty?`已缴纳保卫处罚款 ¥${totalFine}（含逃逸加罚），现场整顿 6 秒`:`已缴保卫处罚款 ¥${totalFine}，保安放行。校内骑行注意安全！`,4200)
   resetAll()
  }else if(action==='educate'){
   const isFirst=life.getRecord().fines===0
   const half=isFirst?0:Math.round(totalFine*.5)
   if(half>0){
    life.payFine(half,st.reason+'（安全保证书减免）',st.spot)
    snd.cash(false)
    notice(`已签署安全骑行保证书！罚款减半为 ¥${half}，保卫处放行`,4200)
   }else{
    life.recordWarning(st.reason+'（首次事故口头教育）',st.spot)
    snd.bell()
    notice('首次事故且配合态度良好，保卫处口头教育免予罚款，下次一定慢行！',4400)
   }
   resetAll()
  }
 }

 function surrenderNow(){
  if(st.mode==='dispatch'||st.mode==='chase'){
   openTicket(st.fled)
   return true
  }
  return false
 }

 // 标准 GTA：视线外换角色（换装）可清星；作弊码 AEZAKMI 也可直接清星
 function clearWanted(reasonText='通缉星级已清空，保卫处收队'){
  if(st.stars===0&&st.mode==='idle')return false
  resetAll()
  snd.bell()
  notice(reasonText,3800)
  return true
 }

 function onDisguiseSwap(px,pz){
  if(st.stars===0)return
  const nearest=Math.min(...activeUnits().map(u=>d2(u.x,u.z,px,pz)),999)
  if(nearest>42){
   clearWanted('在保安视线外更换装扮成功！保卫处暂时丢失目标，星级已清零')
  }else{
   notice('保安就在眼前看着你换衣服，这招没骗过去！先拉开 45m 再换装',3600)
  }
 }

 function tick(dt,info){
  st.clock+=dt
  const visible=!info.gameActive&&!info.playActive
  root.visible=visible
  if(!visible){
   if(st.stars>0)resetAll()
   return
  }
  if(st.mode==='idle'||st.mode==='ticket')return
  if(!info.walk){resetAll();return}

  const {px,pz,riding}=info
  const playerSpd=riding?Math.abs(ride.v):0
  const dispatched=activeUnits()
  if(!dispatched.length){resetAll();return}

  st.dispatchT+=dt
  st.sirenT-=dt
  if(st.sirenT<=0){
   st.sirenT=st.stars>=2?2.4:3.6
   snd.siren()
  }

  // 若在 1 星出警阶段玩家狂飙逃跑，升级为追击并标记逃逸
  let minDist=1e9
  for(const u of dispatched){
   const dist=d2(u.x,u.z,px,pz)
   if(dist<minDist)minDist=dist
  }
  if(st.playMode==='gta'&&st.mode==='dispatch'&&playerSpd>4.5&&st.dispatchT>3.2&&minDist>22){
   st.fled=true;st.mode='chase'
   if(st.stars<2){st.stars=2;dispatchNearest(px,pz,2)}
   snd.whistle(true)
   notice('你选择了加速跑路！升级 ★★ 保安追击（拉开 100m 躲避即可消星）',4600)
  }

  // 更新每个出警保安的避障寻路
  minDist=1e9
  for(let idx=0;idx<dispatched.length;idx++){
   const u=dispatched[idx]
   u.unit.setStrobe(true,st.clock+idx*.2)
   const dist=d2(u.x,u.z,px,pz)
   if(dist<minDist)minDist=dist
   // 1 星速度较稳（8.1），2 星 8.9，3 星 9.5（仍低于玩家 Shift 极速 10.2，保证走位可甩脱！）
   const cap=st.stars===1?8.1:st.stars===2?8.9:9.5
   const targetSpd=dist<5?2.5:clamp(cap-.8+dist*.02,6.8,cap)
   u.speed=T.MathUtils.lerp(u.speed,targetSpd,Math.min(1,dt*2.6))
   const step=u.speed*dt
   // 多车轻微左右包抄偏移，避免叠在一起
   const spread=(idx-(dispatched.length-1)/2)*1.6
   const direct=Math.atan2(px-u.x,pz-u.z)+(dist>12?spread*.04:0)

   let chosen=direct,moved=false
   for(const offA of [0,.32,-.32,.68,-.68,1.15,-1.15,1.65,-1.65]){
    const a=direct+offA
    const nx=u.x+Math.sin(a)*step,nz=u.z+Math.cos(a)*step
    const prX=u.x+Math.sin(a)*Math.max(step,1.2),prZ=u.z+Math.cos(a)*Math.max(step,1.2)
    if(valid(nx,nz)&&valid(prX,prZ)&&Math.abs(floor(nx,nz)-floor(u.x,u.z))<.55){
     u.x=nx;u.z=nz;chosen=a;moved=true;break
    }
   }
   if(!moved){
    const nx=u.x+Math.sin(direct)*step*.35,nz=u.z+Math.cos(direct)*step*.35
    if(valid(nx,nz)){u.x=nx;u.z=nz}
   }
   u.y=floor(u.x,u.z)
   const bikeYaw=Math.atan2(-Math.sin(chosen),-Math.cos(chosen))
   let diff=Math.atan2(Math.sin(bikeYaw-u.yaw),Math.cos(bikeYaw-u.yaw))
   u.yaw+=diff*Math.min(1,dt*9)
   u.unit.bike.position.set(u.x,u.y,u.z)
   u.unit.bike.rotation.set(0,u.yaw,0,'YXZ')
  }

  // 截停判定
  const stopped=!riding||playerSpd<1.1
  if(minDist<4.2||(stopped&&minDist<8.5)){
   st.closeT+=dt
   if(st.closeT>=(stopped?.55:1.1)){
    openTicket(st.fled)
    return
   }
  }else st.closeT=Math.max(0,st.closeT-dt*1.5)

  // 标准 GTA 消星判定（拉开 100m 快速冷却，或 >68m 持续躲避）
  const needEvade=st.stars===1?9:st.stars===2?11:14
  if(minDist>100){
   st.evadeT+=dt*1.8
  }else if(minDist>68){
   st.evadeT+=dt
  }else{
   st.evadeT=Math.max(0,st.evadeT-dt*1.8)
  }
  if(st.evadeT>=needEvade){
   if(st.playMode==='campus'){
    life.recordWarning(st.reason+'（已离开现场，保卫处备案提醒）',st.spot)
    resetAll()
    notice('已远离事故现场，保卫处已做提醒记录，校内请减速慢行',4200)
   }else{
    life.recordEscape()
    resetAll()
    snd.bell()
    notice('成功甩脱保卫处巡逻！通缉星级已清零，下次骑车慢一点…',4600)
   }
  }
 }

 function getHUDState(px,pz){
  const lockedSec=Math.max(0,(st.lockedUntil-performance.now())/1000)
  if(st.stars===0)return {stars:0,mode:st.mode,lockedSec}
  const active=activeUnits()
  const dist=active.length?Math.round(Math.min(...active.map(u=>d2(u.x,u.z,px,pz)))):999
  const needEvade=st.stars===1?9:st.stars===2?11:14
  return {
   stars:st.stars,
   mode:st.mode,
   dist,
   evading:dist>68,
   escapePct:Math.min(100,Math.round(st.evadeT/needEvade*100)),
   reason:st.reason,
   fled:st.fled,
   lockedSec
  }
 }

 function getMapMarkers(){
  return units.map(u=>({
   x:u.dispatched?u.x:u.home.x,
   z:u.dispatched?u.z:u.home.z,
   chasing:u.dispatched
  }))
 }

 return {
  tick,setPlayMode,reportIncident,resolveTicket,surrenderNow,clearWanted,onDisguiseSwap,resetAll,
  getHUDState,getMapMarkers,
  get playMode(){return st.playMode},
  get stars(){return st.stars},
  get mode(){return st.mode},
  get locked(){return performance.now()<st.lockedUntil},
  debug(){
   return {
    playMode:st.playMode,stars:st.stars,mode:st.mode,reason:st.reason,fled:st.fled,baseFine:st.baseFine,
    guards:units.map(u=>({id:u.post.id,dispatched:u.dispatched,x:+u.x.toFixed(1),z:+u.z.toFixed(1)}))
   }
  }
 }
}
