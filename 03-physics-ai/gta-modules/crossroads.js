// 跨校市政主干道（靳江路 / 清水路 / 后湖路）轻量化红绿灯与交警查头盔执法系统
// 严格遵守现实分区：
// - 校内（潇湘/麓南内部）绝不查头盔，仅由校保卫处保安（security.js）处理严重碰撞；
// - 骑出校门进入跨校市政主干道 4 大路口时，红绿灯实时循环、交警按每周不定时排班（或主线任务强制执勤）查头盔与闯红灯；
// - 未戴头盔在交警视野内停车按 T 补戴即获文明点赞（+¥5），强闯或闯红灯触发交警追击（罚款 ¥50 或 6 秒宣教减半）。
// - 全模块合并静态几何 + 无 CanvasTexture 实时重绘，极致流畅零卡顿。
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {floor} from './level.js'
import {buildOfficerGeometry} from './students.js'
import snd from './audio.js'

const d2=(x,z,X,Z)=>Math.hypot(x-X,z-Z)
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))

// 6 处实测 0 碰撞跨校市政路口（靳江路 / 清水路 / 后湖路 / 麓山南路，均位于校门外市政主干道）
export const MUNICIPAL_JUNCTIONS=[
 {id:'north3',name:'靳江路 × 北三门路口',x:392,z:34,cx:402,cz:46,yaw:Math.PI,phase:0},
 {id:'north1',name:'靳江路 × 北一门路口',x:1038,z:-6,cx:1050,cz:8,yaw:Math.PI,phase:12},
 {id:'qingshui',name:'清水路 × 升华南门路口',x:-164,z:-558,cx:-152,cz:-546,yaw:Math.PI*.75,phase:24},
 {id:'houhu',name:'后湖路 × 艺术园南岸路口',x:615,z:-490,cx:628,cz:-502,yaw:-Math.PI*.25,phase:35},
 {id:'pailou',name:'麓山南路 × 校本部牌楼路口',x:-495,z:-1382,cx:-482,cz:-1392,yaw:.50,phase:8},
 {id:'fubuhe',name:'麓山南路 × 阜埠河路口',x:652,z:-2012,cx:640,cz:-1998,yaw:.45,phase:29}
]

const CYCLE=47 // 24s 绿 + 3s 黄 + 20s 红
const sharedMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.72,side:T.DoubleSide})
const matRedOn=new T.MeshBasicMaterial({color:0xff3b30})
const matYelOn=new T.MeshBasicMaterial({color:0xffc636})
const matGrnOn=new T.MeshBasicMaterial({color:0x2ee68a})
const matBlueOn=new T.MeshBasicMaterial({color:0x2b8bff})
const matOff=new T.MeshStandardMaterial({color:0x222c30,roughness:.5})
const shGeo=new T.CircleGeometry(.65,14)
const shMat=new T.MeshBasicMaterial({color:0x1b2022,transparent:true,opacity:.26,depthWrite:false})

let cachedPoleGeo=null,cachedCopGeo=null,cachedBikeGeo=null,cachedRiderGeo=null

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

function getPoleGeo(){
 if(cachedPoleGeo)return cachedPoleGeo
 const metal=0x3d4b4f,shell=0x172226,base=0x6b726f
 cachedPoleGeo=buildMerged(add=>{
  add(new T.CylinderGeometry(.24,.32,.48,10),base,0,.24,0)
  add(new T.CylinderGeometry(.12,.15,5.4,10),metal,0,2.7,0)
  add(new T.CylinderGeometry(.09,.09,4.2,8),metal,-2.05,5.15,0,0,0,Math.PI/2)
  add(new RoundedBoxGeometry(.64,1.62,.44,1,.04),shell,-3.4,4.72,0)
 })
 return cachedPoleGeo
}

// 精细雕琢交警（与 students.js 同源五官/肩章/白手套/荧光反光背心/双银条/白色警盔护目镜）
function getCopGeo(){
 if(!cachedCopGeo)cachedCopGeo=buildOfficerGeometry({role:'police',seated:false})
 return cachedCopGeo
}

function getRiderGeo(){
 if(!cachedRiderGeo)cachedRiderGeo=buildOfficerGeometry({role:'police',seated:true})
 return cachedRiderGeo
}

function getCopBikeGeo(){
 if(cachedBikeGeo)return cachedBikeGeo
 const white=0xf6f8fa,blue=0x1a569a,vest=0xbef235,dark=0x1e2226,metal=0xc4ccc9
 cachedBikeGeo=buildMerged(add=>{
  const box=(c,x,y,z,w,h,d,r=.04,rx=0)=>add(new RoundedBoxGeometry(w,h,d,1,r),c,x,y,z,rx)
  box(white,0,.58,.32,.42,.46,.72,.06)
  box(blue,0,.46,.32,.43,.14,.56,.03)
  box(vest,0,.59,.32,.44,.045,.58,.01)
  box(dark,0,.33,-.06,.36,.07,.62,.02)
  box(white,0,.72,-.48,.46,.66,.15,.05,.18)
  box(blue,0,.74,-.55,.32,.24,.03,.02,.18)
  box(dark,0,.83,.22,.32,.10,.58,.04)
  add(new T.CylinderGeometry(.024,.024,.66,8),metal,0,1.18,-.42,0,0,Math.PI/2)
  box(white,0,.94,.72,.38,.30,.34,.05)
  box(blue,0,1.06,.72,.39,.06,.35,.02)
  add(new T.CylinderGeometry(.016,.018,.78,8),metal,-.14,1.42,.80)
  add(new T.TorusGeometry(.17,.06,6,16),dark,0,.22,-.56,0,Math.PI/2)
  add(new T.TorusGeometry(.17,.06,6,16),dark,0,.22,.60,0,Math.PI/2)
 })
 return cachedBikeGeo
}

function rollWeekDays(weekSeed){
 // 每周不定时抽查 3 天（周一至周日固定种子生成，跨周重摇）
 const days=[false,false,false,false,false,false,false]
 let s=(weekSeed*2654435761)>>>0
 const next=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)
 let cnt=0
 while(cnt<3){
  const d=Math.floor(next()*7)
  if(!days[d]){days[d]=true;cnt++}
 }
 return days
}

export function createCrossroads(ctx){
 const {scene,valid,ride,notice,life}=ctx
 const root=new T.Group();root.name='跨校市政红绿灯与交警系统'
 scene.add(root)

 const lampGeo=new T.CircleGeometry(.17,12)
 const nodes=MUNICIPAL_JUNCTIONS.map(j=>{
  // 1) 悬臂红绿灯立杆（两面发光圆灯片，零 CanvasTexture 开销）
  const sig=new T.Group();sig.name='市政红绿灯 · '+j.name
  const gy=floor(j.cx,j.cz)
  const pole=new T.Mesh(getPoleGeo(),sharedMat)
  sig.add(pole)
  const lenses={r:[],y:[],g:[]}
  for(const zSign of [1,-1]){
   const rM=new T.Mesh(lampGeo,matOff);rM.position.set(-3.4,5.16,.23*zSign);if(zSign<0)rM.rotation.y=Math.PI
   const yM=new T.Mesh(lampGeo,matOff);yM.position.set(-3.4,4.72,.23*zSign);if(zSign<0)yM.rotation.y=Math.PI
   const gM=new T.Mesh(lampGeo,matOff);gM.position.set(-3.4,4.28,.23*zSign);if(zSign<0)gM.rotation.y=Math.PI
   sig.add(rM,yM,gM)
   lenses.r.push(rM);lenses.y.push(yM);lenses.g.push(gM)
  }
  sig.position.set(j.cx,gy,j.cz);sig.rotation.y=j.yaw
  root.add(sig)

  // 2) 交警执勤单元（站立交警 + 蓝白警用巡逻车）
  const stand=new T.Group();stand.name='市政交警'
  const copMesh=new T.Mesh(getCopGeo(),sharedMat)
  const s1=new T.Mesh(shGeo,shMat);s1.rotation.x=-Math.PI/2;s1.position.y=.03
  stand.add(copMesh,s1)
  const copX=j.cx-Math.cos(j.yaw)*1.6,copZ=j.cz+Math.sin(j.yaw)*1.6
  stand.position.set(copX,floor(copX,copZ),copZ);stand.rotation.y=j.yaw

  const bike=new T.Group();bike.name='交警铁骑巡逻车'
  const bBody=new T.Mesh(getCopBikeGeo(),sharedMat)
  const rider=new T.Mesh(getRiderGeo(),sharedMat);rider.visible=false
  const s2=new T.Mesh(shGeo,shMat);s2.rotation.x=-Math.PI/2;s2.position.y=.03;s2.scale.set(1,1.35,1)
  const lampR=new T.Mesh(new T.CylinderGeometry(.046,.046,.09,10),matOff);lampR.position.set(-.14,1.86,.80)
  const lampB=new T.Mesh(new T.CylinderGeometry(.046,.046,.09,10),matOff);lampB.position.set(-.14,1.76,.80)
  bike.add(bBody,rider,s2,lampR,lampB)
  const bx=copX+Math.cos(j.yaw)*1.7,bz=copZ-Math.sin(j.yaw)*1.7,by=floor(bx,bz)
  bike.position.set(bx,by,bz);bike.rotation.y=j.yaw
  root.add(stand,bike)

  return {
   j,sig,lenses,stand,bike,rider,lampR,lampB,
   home:{cx:copX,cz:copZ,bx,bz,by,yaw:j.yaw},
   x:bx,z:bz,y:by,yaw:j.yaw,speed:0,
   state:'green',rem:20,
   warnedAt:0,passedAt:0,redCool:0,chasing:false
  }
 })

 const st={
  clock:0,
  week:life?.getWeek?.()||1,
  day:life?.getDay?.()||0,
  weekDays:rollWeekDays(life?.getWeek?.()||1),
  forceDuty:false, // 主线剧情可强制开启市政交警整治
  mode:'idle',     // 'idle' | 'warn' | 'chase' | 'ticket'
  activeNode:null,
  reason:'',
  spot:'',
  fine:50,
  fled:false,
  warnT:0,
  evadeT:0,
  closeT:0,
  sirenT:0
 }

 function isDutyToday(){
  return st.forceDuty||st.weekDays[st.day]
 }

 function setForceDuty(on){
  st.forceDuty=!!on
  if(!on&&st.mode!=='idle')resetChase()
 }

 function nextDay(){
  st.day=(st.day+1)%7
  if(st.day===0){st.week++;st.weekDays=rollWeekDays(st.week)}
  life?.setCalendar?.(st.week,st.day)
  return {week:st.week,day:st.day,duty:isDutyToday()}
 }

 function resetChase(){
  for(const n of nodes){
   n.chasing=false;n.speed=0;n.warnedAt=0
   n.x=n.home.bx;n.z=n.home.bz;n.y=n.home.by;n.yaw=n.home.yaw
   n.stand.visible=isDutyToday()
   n.bike.visible=isDutyToday()
   n.rider.visible=false
   n.bike.position.set(n.home.bx,n.home.by,n.home.bz)
   n.bike.rotation.set(0,n.home.yaw,0,'YXZ')
   n.lampR.material=matOff;n.lampB.material=matOff
  }
  st.mode='idle';st.activeNode=null;st.reason='';st.spot='';st.fine=50;st.fled=false
  st.warnT=0;st.evadeT=0;st.closeT=0
 }

 function startChase(node,reason,fine=50,fled=false){
  st.mode='chase';st.activeNode=node;st.reason=reason;st.spot=node.j.name;st.fine=fine;st.fled=fled
  st.evadeT=0;st.closeT=0;st.sirenT=0
  node.chasing=true;node.speed=5.5
  node.stand.visible=false;node.bike.visible=true;node.rider.visible=true
  snd.siren()
  ctx.onViolation?.({kind:reason.includes('红灯')?'red':'helmet',spot:node.j.name})
  notice(`【市政交警】${reason}（${node.j.name}）！铁骑已出动，靠边按 E 配合处理（¥${fine}）或加速甩脱！`,5200)
 }

 function openTicket(){
  const total=st.fine+(st.fled?20:0)
  st.mode='ticket'
  if(ride.on)ride.v=0
  snd.ticket()
  ctx.onOpenTicket?.({
   source:'police',
   title:st.reason||'市政路未戴安全头盔',
   spot:st.spot||'跨校市政主干道',
   baseFine:st.fine,
   escapedPenalty:st.fled,
   totalFine:total,
   stars:st.fled?2:1,
   canEducate:!st.fled
  })
 }

 function resolveTicket(action){
  if(st.mode!=='ticket')return
  const total=st.fine+(st.fled?20:0)
  if(action==='pay'){
   life.payFine(total,st.reason+(st.fled?' + 闯卡逃逸':''),st.spot)
   snd.cash(false)
   notice(`已缴纳市政交警罚款 ¥${total}，跨校出校门请务必戴好头盔、遵守红绿灯！`,4400)
   resetChase()
  }else if(action==='educate'){
   const half=Math.round(total*.5)
   life.payFine(half,st.reason+'（交通安全宣教减半）',st.spot)
   snd.cash(false)
   notice(`已完成 6 秒交通安全宣教！罚款减半至 ¥${half}，戴好头盔继续出发！`,4400)
   resetChase()
  }
 }

 function surrenderNow(){
  if(st.mode==='warn'&&st.activeNode){
   // 警告期主动停车：如果已戴盔直接放行，否则开罚单
   openTicket();return true
  }
  if(st.mode==='chase'){openTicket();return true}
  return false
 }

 function tick(dt,info){
  st.clock+=dt
  const visible=!info.gameActive&&!info.playActive
  root.visible=visible
  if(!visible){if(st.mode!=='idle')resetChase();return}

  const duty=isDutyToday()
  // 1) 更新 4 处市政路口红绿灯实时相位
  for(const n of nodes){
   const cyc=(st.clock+n.j.phase)%CYCLE
   let nextState='green',rem=0
   if(cyc<24){nextState='green';rem=24-cyc}
   else if(cyc<27){nextState='yellow';rem=27-cyc}
   else{nextState='red';rem=CYCLE-cyc}
   n.rem=Math.ceil(rem)
   if(n.state!==nextState){
    n.state=nextState
    for(const m of n.lenses.r)m.material=nextState==='red'?matRedOn:matOff
    for(const m of n.lenses.y)m.material=nextState==='yellow'?matYelOn:matOff
    for(const m of n.lenses.g)m.material=nextState==='green'?matGrnOn:matOff
   }
   if(!n.chasing){
    n.stand.visible=duty
    n.bike.visible=duty
   }
   if(n.redCool>0)n.redCool=Math.max(0,n.redCool-dt)
  }

  if(!info.walk){if(st.mode!=='idle')resetChase();return}
  const {px,pz,riding,v,helmetOn}=info
  const spd=riding?Math.abs(v||0):0

  // 2) 交警执勤检查（仅 4 处校外市政路口；校内完全不触发！）
  if(duty&&st.mode==='idle'&&riding){
   for(const n of nodes){
    const distJ=d2(px,pz,n.j.x,n.j.z)
    const distC=d2(px,pz,n.home.cx,n.home.cz)
    // 2A) 闯红灯判定（仅在红灯期间高速冲过路口中心）
    if(n.state==='red'&&distJ<11.5&&spd>3.6&&n.redCool<=0){
     n.redCool=16
     startChase(n,'跨校市政路口闯红灯',50,false)
     return
    }
    // 2B) 查头盔判定（进入执勤视野 < 30m）
    if(distC<30&&st.clock-n.passedAt>28){
     if(helmetOn){
      n.passedAt=st.clock
      ctx.onHelmetPass?.({spot:n.j.name,id:n.j.id})
      if(st.clock-n.warnedAt>40){
       n.warnedAt=st.clock
       life.rewardCompliance(n.j.name)
       snd.cash(true)
       notice(`【市政交警点赞】${n.j.name} · 规范佩戴安全头盔，奖励文明积分 +¥5！`,3800)
      }
     }else if(spd>1.3){
      st.mode='warn';st.activeNode=n;st.warnT=0;st.spot=n.j.name;n.warnedAt=st.clock
      snd.whistle(true)
      notice(`【前方市政路查头盔】${n.j.name} · 立刻按 S 刹停并按 T 戴上头盔免罚，或加速强闯！`,4800)
      return
     }
    }
   }
  }

  // 3) 视野内警告期：允许玩家现场停车按 T 自己戴头盔免罚！
  if(st.mode==='warn'&&st.activeNode){
   const n=st.activeNode
   st.warnT+=dt
   const distC=d2(px,pz,n.home.cx,n.home.cz)
   if(helmetOn){
    n.passedAt=st.clock
    st.mode='idle';st.activeNode=null
    ctx.onHelmetPass?.({spot:n.j.name,id:n.j.id})
    snd.bell()
    notice(`【交警放行】及时停车戴好头盔（${n.j.name}），赞！请礼让斑马线安全通过`,4000)
    return
   }
   if(!riding){
    st.mode='idle';st.activeNode=null;return
   }
   // 未戴盔却加速远离闯卡，或拖延 >6 秒仍骑行不戴盔 -> 升级为交警铁骑追击！
   if((distC>34&&spd>3.2)||(st.warnT>6.2&&spd>1.8)){
    startChase(n,'未戴安全头盔强闯市政检查点',50,true)
    return
   }
   return
  }

  // 4) 交警铁骑追击状态机
  if(st.mode==='chase'&&st.activeNode){
   const n=st.activeNode
   const rFlash=Math.floor(st.clock*8)%2===0
   n.lampR.material=rFlash?matRedOn:matOff
   n.lampB.material=rFlash?matOff:matBlueOn
   st.sirenT-=dt
   if(st.sirenT<=0){st.sirenT=2.8;snd.siren()}

   const dist=d2(n.x,n.z,px,pz)
   const targetSpd=dist<5?2.5:clamp(8.4+dist*.018,7.2,9.8)
   n.speed=T.MathUtils.lerp(n.speed,targetSpd,Math.min(1,dt*2.8))
   const step=n.speed*dt
   const direct=Math.atan2(px-n.x,pz-n.z)
   let chosen=direct,moved=false
   for(const offA of [0,.32,-.32,.68,-.68,1.15,-1.15,1.65,-1.65]){
    const a=direct+offA
    const nx=n.x+Math.sin(a)*step,nz=n.z+Math.cos(a)*step
    const prX=n.x+Math.sin(a)*Math.max(step,1.2),prZ=n.z+Math.cos(a)*Math.max(step,1.2)
    if(valid(nx,nz)&&valid(prX,prZ)&&Math.abs(floor(nx,nz)-floor(n.x,n.z))<.55){
     n.x=nx;n.z=nz;chosen=a;moved=true;break
    }
   }
   if(!moved){
    const nx=n.x+Math.sin(direct)*step*.35,nz=n.z+Math.cos(direct)*step*.35
    if(valid(nx,nz)){n.x=nx;n.z=nz}
   }
   n.y=floor(n.x,n.z)
   const bikeYaw=Math.atan2(-Math.sin(chosen),-Math.cos(chosen))
   n.yaw+=Math.atan2(Math.sin(bikeYaw-n.yaw),Math.cos(bikeYaw-n.yaw))*Math.min(1,dt*9)
   n.bike.position.set(n.x,n.y,n.z)
   n.bike.rotation.set(0,n.yaw,0,'YXZ')

   const stopped=!riding||spd<1.1
   if(dist<4.4||(stopped&&dist<8.5)){
    st.closeT+=dt
    if(st.closeT>=(stopped?.55:1.1)){openTicket();return}
   }else st.closeT=Math.max(0,st.closeT-dt*1.5)

   if(dist>105)st.evadeT+=dt*1.9
   else if(dist>72)st.evadeT+=dt
   else st.evadeT=Math.max(0,st.evadeT-dt*1.8)
   if(st.evadeT>=10){
    life.recordEscape()
    resetChase()
    snd.bell()
    notice('已甩开市政交警铁骑！下次跨校出校门记得先按 T 戴好头盔！',4400)
   }
  }
 }

 function getHUDState(px,pz){
  const duty=isDutyToday()
  if(st.mode==='chase'&&st.activeNode){
   const dist=Math.round(d2(st.activeNode.x,st.activeNode.z,px,pz))
   return {mode:'chase',duty,dist,spot:st.spot,reason:st.reason,evading:dist>72,escapePct:Math.min(100,Math.round(st.evadeT/10*100))}
  }
  if(st.mode==='warn'&&st.activeNode){
   const dist=Math.round(d2(st.activeNode.home.cx,st.activeNode.home.cz,px,pz))
   return {mode:'warn',duty,dist,spot:st.spot,reason:'前方市政路查头盔'}
  }
  // 靠近 4 大市政路口 58m 内显示实时红绿灯倒计时
  let near=null,bd=58
  for(const n of nodes){
   const d=d2(px,pz,n.j.x,n.j.z)
   if(d<bd){bd=d;near=n}
  }
  if(near){
   return {mode:'signal',duty,state:near.state,rem:near.rem,spot:near.j.name,dist:Math.round(bd)}
  }
  return {mode:'idle',duty}
 }

 function getMapMarkers(){
  const duty=isDutyToday()
  return nodes.map(n=>({
   x:n.chasing?n.x:n.j.x,
   z:n.chasing?n.z:n.j.z,
   state:n.state,
   duty,
   chasing:n.chasing
  }))
 }

 return {
  tick,setForceDuty,nextDay,resetChase,resolveTicket,surrenderNow,
  getHUDState,getMapMarkers,
  get mode(){return st.mode},
  get isDuty(){return isDutyToday()},
  getSchedule(){return {week:st.week,day:st.day,days:[...st.weekDays],duty:isDutyToday(),forced:st.forceDuty}}
 }
}
