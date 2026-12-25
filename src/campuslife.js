// 校园现实生活玩法模块：校园卡钱包、信用分、跑腿/外卖顺路单、早八签到、主干道违停锁车、电量与校园门店消费
import {world} from './worldGround.js'
import * as T from 'three'
import {floor} from './level.js'
import snd from './audio.js'

const STORE_KEY='csu.life.v2'
const d2=(x,z,X,Z)=>Math.hypot(x-X,z-Z)

// GTA 风格：校内极速测速挑战点（不撞人、达标车速冲过测速点即可赢取奖励）
const SPEED_TRAPS=[
 {name:'中轴林荫道测速点',x:330,z:244,targetKmh:32,pay:25,time:145},
 {name:'图书馆西主路测速点',x:617,z:168,targetKmh:30,pay:22,time:135},
 {name:'体育馆前坪直道测速点',x:-100,z:-238,targetKmh:33,pay:28,time:165},
 {name:'求真桥东口测速点',x:880,z:180,targetKmh:30,pay:25,time:150},
 {name:'靳江路北一门直道测速点',x:950,z:9,targetKmh:34,pay:30,time:180},
 {name:'后湖西岸环湖路测速点',x:265,z:-1080,targetKmh:34,pay:34,time:210},
 {name:'麓山南路大学城直道测速点',x:172,z:-1605,targetKmh:34,pay:36,time:225}
]

// 校园主干道段（用于判断是否在“主干道违停”，与原版横幅「主干道禁止停车，违者锁车」呼应）
const MAIN_ROADS=[
 [617.5,105,617.5,240],
 [205,238,617,238],
 [539.5,90,539.5,238],
 [308,86,613,86],
 [-185,-238,-15,-238],
 [520,545,520,605]
]

// 校内真实餐饮/便利店打卡点
export const SHOPS=[
 {id:'chagee',name:'霸王茶姬',item:'伯牙绝弦（少冰三分糖）',price:16,x:704.6,z:303.4,note:'喝完伯牙绝弦，感觉今天能写完三页高数！'},
 {id:'mcd',name:'麦当劳',item:'1+1 穷鬼套餐',price:13.9,x:690.9,z:303.4,note:'麦门永存！补充碳水后脚底生风。'},
 {id:'lawson',name:'罗森便利店',item:'关东煮 + 冰美式',price:12,x:713.7,z:303.4,note:'早八续命神器到手，精神百倍！'},
 {id:'newcanteen',name:'新食堂',item:'二楼现炒辣椒炒肉盖码饭',price:13,x:207,z:340,note:'长沙高校食堂的含金量，干饭人满血复活！'},
 {id:'bcanteen',name:'教学楼 B 座食堂',item:'招牌拌粉 + 卤蛋',price:10,x:457,z:236,note:'下课冲进 B 座嗦完一碗粉，幸福感拉满。'},
 {id:'lunan2',name:'麓南二食堂',item:'湘味现炒小碗菜 + 瓦罐汤',price:14,x:-182,z:-784,note:'升华公寓传奇二食堂，吃饱了直奔潇湘上课！'},
 {id:'lunan7',name:'麓南七食堂',item:'脆皮烧鸭饭 + 冰镇绿豆沙',price:13,x:46,z:-788,note:'七食堂烟火气拉满，元气瞬间回满。'},
 {id:'houhucafe',name:'后湖湖畔咖啡馆',item:'手冲冰美式 + 焦糖拿铁',price:18,x:580,z:-718,note:'吹着后湖晚风喝手冲，写论文都有灵感了！'},
 {id:'dezhi',name:'后湖德智食堂',item:'招牌麻辣香锅',price:15,x:176,z:-1312,note:'德智园夜宵天花板，满血复活！'},
 {id:'chayan',name:'麓山南路 · 茶颜悦色',item:'幽兰拿铁（少冰碧根果加满）',price:17,x:162,z:-1724,note:'来长沙大学城必喝幽兰拿铁，麓山南路慢逛元气满满！'},
 {id:'tangyou',name:'麓山南路 · 糖油粑粑铺',item:'现炸老长沙糖油粑粑',price:8,x:992,z:-1562,note:'阜埠河地铁口刚出锅外酥里糯，幸福感爆棚！'},
 {id:'canteen9',name:'校本部 · 九食堂',item:'辣椒炒肉 + 酸辣鸡杂双拼',price:13,x:-478,z:-1818,note:'岳麓山脚下烟火气十足的老校食堂！'},
 {id:'yunlu',name:'云麓山庄茶舍',item:'岳麓毛尖清茶',price:16,x:-566,z:-2258,note:'背倚岳麓山林海饮一杯清茶，神清气爽！'}
]

// 跑腿 / 外卖顺路单池（覆盖潇湘 + 麓南 + 后湖真实可到达坐标）
const ERRAND_POOL=[
 {from:'中南讲堂 · 霸王茶姬',fx:704.6,fz:303.4,to:'教学楼 D 座前坪',tx:408,tz:416,item:'两杯伯牙绝弦',pay:22,time:180},
 {from:'中南讲堂 · 麦当劳',fx:690.9,fz:303.4,to:'图书馆前坪',tx:610,tz:211,item:'板烧鸡腿堡套餐',pay:18,time:150},
 {from:'新食堂（综合餐饮楼）',fx:206,fz:341,to:'数统院西口',tx:804,tz:586,item:'双拼盖码饭',pay:30,time:220},
 {from:'教学楼 B 座食堂',fx:452,fz:242,to:'信息楼门前',tx:581,tz:496,item:'热腾腾牛肉粉',pay:24,time:180},
 {from:'罗森便利店',fx:713.7,fz:303.4,to:'建筑与艺术学院',tx:798,tz:352,item:'冰美式与饭团',pay:20,time:160},
 {from:'图书馆前坪',fx:610,fz:211,to:'体育馆前坪',tx:-122,tz:-244,item:'同学落下的校园卡',pay:32,time:240},
 {from:'教学楼 A/B 座北口',fx:403,fz:112,to:'南门内广场',tx:527,tz:590,item:'快递代取包裹',pay:26,time:210},
 {from:'麓南二食堂',fx:-180,fz:-780,to:'潇湘 · 教学楼 A 座',tx:403,tz:112,item:'跨校热炒便当',pay:36,time:320},
 {from:'中南讲堂 · 霸王茶姬',fx:704.6,fz:303.4,to:'麓南 · 升华公寓',tx:-155,tz:-520,item:'三杯伯牙绝弦',pay:38,time:340},
 {from:'后湖国际艺术园',fx:615,fz:-510,to:'潇湘 · 图书馆前坪',tx:610,tz:211,item:'艺术园手冲咖啡',pay:34,time:300},
 {from:'后湖 · 德智食堂',fx:175,fz:-1315,to:'麓南 · 七食堂广场',tx:50,tz:-790,item:'德智麻辣香锅',pay:30,time:270},
 {from:'麓山南路 · 茶颜悦色',fx:162,fz:-1724,to:'岳麓山 · 和平楼前',tx:-600,tz:-2075,item:'两杯幽兰拿铁',pay:36,time:300},
 {from:'阜埠河地铁站口',fx:990,fz:-1560,to:'岳麓山 · 本部图书馆',tx:-530,tz:-1930,item:'同城闪送实验样本',pay:42,time:360}
]

// 早八防迟到教学楼列表
const CLASSROOMS=[
 {name:'教学楼 A/B 座',x:403,z:112,course:'《高等数学 A》'},
 {name:'教学楼 C 座',x:404,z:244,course:'《大学物理》'},
 {name:'教学楼 D 座',x:408,z:416,course:'《线性代数》'},
 {name:'外语网络楼',x:120,z:218,course:'《大学英语听说》'},
 {name:'信息楼',x:581,z:496,course:'《数据结构与算法》'},
 {name:'数统院西口',x:804,z:586,course:'《数学分析》'},
 {name:'江湾楼 · 商学院',x:1140,z:104,course:'《微观经济学》'},
 {name:'岳麓山校区 · 采矿楼',x:-680,z:-1720,course:'《矿业工程导论》'},
 {name:'岳麓山校区 · 和平楼',x:-600,z:-2075,course:'《矿物加工原理》'},
 {name:'岳麓山校区 · 科教楼',x:-812,z:-2110,course:'《材料科学基础》'}
]

// The projected Geo13 shoreline and entrances differ from the original campus.
if(world){
 const entrances=new Map([
  ['704.6,303.4',[668,311]],['690.9,303.4',[667,304]],['713.7,303.4',[722.1,299]],
  ['-478,-1818',[-475.2,-1802.2]],['403,112',[403,109]],['457,236',[452,242]],['-812,-2110',[-813.2,-2107.8]]
 ])
 for(const item of [...SHOPS,...CLASSROOMS,...ERRAND_POOL])for(const prefix of ['','f','t']){
  const x=prefix+'x',z=prefix+'z',v=entrances.get(item[x]+','+item[z])
  if(v)[item[x],item[z]]=v
 }
}
function segDist(px,pz,ax,az,bx,bz){
 const dx=bx-ax,dz=bz-az,L2=dx*dx+dz*dz
 const t=L2>0?Math.max(0,Math.min(1,((px-ax)*dx+(pz-az)*dz)/L2)):0
 return Math.hypot(px-ax-t*dx,pz-az-t*dz)
}

function loadState(){
 try{
  const raw=localStorage.getItem(STORE_KEY)
  if(raw){
   const d=JSON.parse(raw)
   if(typeof d.money==='number')return d
  }
 }catch{}
 return {
  money:300,credit:100,week:1,day:0,
  fines:0,fineTotal:0,escapes:0,praised:0,deliveries:0,classesOnTime:0,speedWins:0,
  logs:[{t:'开学报到',msg:'校园卡已充入初始生活费 ¥300 · 自由漫游支持 GTA 校园玩法',delta:0}]
 }
}

// 雅致的金玉光环任务打卡信标（贴合 V10 玉绿暖金审美，不刺眼）
function createBeacon(){
 const g=new T.Group();g.name='校园任务信标';g.visible=false
 const ringMat=new T.MeshBasicMaterial({color:0xe8be68,transparent:true,opacity:.85,side:T.DoubleSide,depthWrite:false})
 const ring=new T.Mesh(new T.RingGeometry(1.15,1.52,32),ringMat)
 ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring)
 const outer=new T.Mesh(new T.RingGeometry(1.8,1.98,32),new T.MeshBasicMaterial({color:0x4cd09a,transparent:true,opacity:.5,side:T.DoubleSide,depthWrite:false}))
 outer.rotation.x=-Math.PI/2;outer.position.y=.07;g.add(outer)
 const beam=new T.Mesh(new T.CylinderGeometry(.38,1.15,14,20,1,true),new T.MeshBasicMaterial({color:0xf3d48b,transparent:true,opacity:.14,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}))
 beam.position.y=7.05;g.add(beam)
 return {
  group:g,
  place(x,z,colorHex=0xe8be68){
   g.position.set(x,floor(x,z),z)
   ringMat.color.setHex(colorHex)
   beam.material.color.setHex(colorHex)
   g.visible=true
  },
  hide(){g.visible=false},
  animate(t){
   if(!g.visible)return
   const s=1+.12*Math.sin(t*3.2)
   outer.scale.set(s,s,1)
   ring.rotation.z=t*.6
  }
 }
}

export function createCampusLife(ctx){
 const {scene,stations,bikes,notice}=ctx
 const data=loadState()
 const beacon=createBeacon()
 scene.add(beacon.group)

 // 当前活动任务：errand（跑腿）或 class（早八打卡）
 let task=null // {kind:'errand'|'class', stage:'pickup'|'drop'|'go', title, desc, x, z, pay, left, maxTime, raw}
 let buffUntil=0 // 喝奶茶/吃饭后的“元气满满”状态截止时间
 let dayTimer=0
 let nearShop=null
 // 违停追踪：Map<bike, {warnedAt, locked}>
 const parkWatch=new Map()

 function save(){
  try{localStorage.setItem(STORE_KEY,JSON.stringify(data))}catch{}
  ctx.onChange?.()
 }
 function addLog(t,msg,delta=0){
  data.logs.unshift({t,msg,delta})
  if(data.logs.length>14)data.logs.length=14
  save()
 }
 function payFine(amount,reason,spot){
  data.money=Math.round((data.money-amount)*10)/10
  data.fines++
  data.fineTotal+=amount
  data.credit=Math.max(0,data.credit-(amount>=50?10:5))
  addLog(`违章 · ${spot}`,reason,-amount)
 }
 function recordWarning(reason,spot){
  data.credit=Math.max(0,data.credit-2)
  addLog(`提醒 · ${spot}`,reason,0)
 }
 function rewardCompliance(spot){
  data.money=Math.round((data.money+5)*10)/10
  data.praised++
  data.credit=Math.min(100,data.credit+2)
  addLog(`文明 · ${spot}`,'规范佩戴头盔获交警点赞',5)
 }
 function recordEscape(){
  data.escapes++
  data.credit=Math.max(0,data.credit-4)
  addLog('甩脱追击','成功甩开校保卫处巡逻车并消星',0)
 }

 // ---------- GTA 街头挑战：校园极速测速点 ----------
 function startSpeedTrap(px,pz){
  const far=SPEED_TRAPS.filter(s=>d2(px,pz,s.x,s.z)>120)
  const pool=far.length?far:SPEED_TRAPS
  const s=pool[Math.floor(Math.random()*pool.length)]
  task={
   kind:'speed',stage:'go',
   title:`极速测速 · ${s.name}`,
   targetName:s.name,
   desc:`以 ≥ ${s.targetKmh} km/h 冲过「${s.name}」（注意别撞车撞人）`,
   x:s.x,z:s.z,targetKmh:s.targetKmh,
   pay:s.pay,left:s.time,maxTime:s.time,raw:s
  }
  beacon.place(task.x,task.z,0xd97f36)
  snd.bell()
  notice(`极速测速挑战已开启：按住 Shift 加速，以 ≥ ${s.targetKmh} km/h 冲过「${s.name}」（奖励 ¥${s.pay}）`,5000)
  ctx.onChange?.()
  return task
 }

 // ---------- 接校园跑腿 / 外卖顺路单 ----------
 function startErrand(px,pz){
  // 尽量挑一个取餐点不要太远的订单
  const sorted=[...ERRAND_POOL].sort((a,b)=>Math.abs(d2(px,pz,a.fx,a.fz)-160)-Math.abs(d2(px,pz,b.fx,b.fz)-160))
  const pick=sorted[Math.floor(Math.random()*Math.min(4,sorted.length))]
  task={
   kind:'errand',stage:'pickup',
   title:`顺路单 · ${pick.item}`,
   targetName:pick.from,
   desc:`先前往「${pick.from}」取餐`,
   x:pick.fx,z:pick.fz,
   pay:pick.pay,left:pick.time,maxTime:pick.time,raw:pick
  }
  beacon.place(task.x,task.z,0xe8be68)
  snd.bell()
  notice(`已接校园跑腿单：去「${pick.from}」取「${pick.item}」，送到「${pick.to}」（报酬 ¥${pick.pay}）`,5200)
  ctx.onChange?.()
  return task
 }

 // ---------- 开启早八冲刺签到 ----------
 function startEarlyClass(px,pz){
  const far=CLASSROOMS.filter(c=>d2(px,pz,c.x,c.z)>150)
  const pool=far.length?far:CLASSROOMS
  const c=pool[Math.floor(Math.random()*pool.length)]
  const dist=d2(px,pz,c.x,c.z)
  const secs=Math.round(Math.max(120,Math.min(300,dist/3.5+65)))
  task={
   kind:'class',stage:'go',
   title:`早八打卡 · ${c.course}`,
   targetName:c.name,
   desc:`${secs} 秒内赶到「${c.name}」签到`,
   x:c.x,z:c.z,
   pay:15,left:secs,maxTime:secs,raw:c
  }
  beacon.place(task.x,task.z,0x4cd09a)
  snd.bell()
  notice(`早八警报！${c.course} 还有 ${secs} 秒点名，速去「${c.name}」！`,5000)
  ctx.onChange?.()
  return task
 }

 function cancelTask(){
  if(!task)return
  task=null;beacon.hide()
  notice('已取消当前校园日常任务',2400)
  ctx.onChange?.()
 }

 // ---------- 规范停车 / 主干道违停检测 ----------
 function isNearStation(x,z,rad=15){
  return stations.some(([,sx,sz])=>d2(x,z,sx,sz)<rad)
 }
 function isOnMainRoad(x,z){
  if(isNearStation(x,z,14))return false
  for(const [ax,az,bx,bz] of MAIN_ROADS){
   if(segDist(x,z,ax,az,bx,bz)<5.6)return true
  }
  return false
 }
 function onDismount(bike){
  if(!bike)return
  if(isNearStation(bike.x,bike.z,15)){
   bike.battery=100
   parkWatch.delete(bike)
   notice('已规范停放至站点 · 共享电单车自动满电（100%）',3400)
   return
  }
  if(isOnMainRoad(bike.x,bike.z)){
   parkWatch.set(bike,{warnedAt:performance.now(),locked:false})
   snd.ticket()
   notice('主干道禁止停车！请 15 秒内移至路边或站点，违者校保卫处锁车并扣调度费 ¥10',5200)
  }
 }
 function onMountCheck(bike){
  if(!bike)return true
  if(typeof bike.battery!=='number')bike.battery=100
  const w=parkWatch.get(bike)
  if(w&&w.locked){
   data.money=Math.round((data.money-10)*10)/10
   data.credit=Math.max(0,data.credit-3)
   addLog('违停解锁','主干道违停被锁车，支付调度解锁费',-10)
   parkWatch.delete(bike)
   snd.cash(false)
   notice('该车因主干道违停被贴条锁车，已扣校园卡调度费 ¥10 解锁',4600)
  }else if(w){
   parkWatch.delete(bike)
  }
  return true
 }

 // ---------- 校内门店消费 ----------
 function interactShop(){
  if(!nearShop)return false
  const s=nearShop
  if(data.money<s.price){
   notice(`校园卡余额不足（当前 ¥${data.money.toFixed(1)}），先去接个跑腿单赚点生活费吧！`,3600)
   return true
  }
  data.money=Math.round((data.money-s.price)*10)/10
  buffUntil=performance.now()+90000
  snd.cash(false)
  addLog(s.name,`购买 ${s.item}`,-s.price)
  notice(`已消费 ¥${s.price} 购入「${s.item}」· ${s.note}（元气满满 90 秒）`,4800)
  return true
 }

 function resetWallet(){
  data.money=300;data.credit=100
  addLog('生活费到账','家长打来本月生活费，校园卡恢复 ¥300',300)
  snd.cash(true)
  notice('生活费已到账！校园卡余额重置为 ¥300.0',3200)
 }

 // ---------- 每帧更新 ----------
 function tick(dt,info){
  const now=performance.now()
  beacon.animate(now*.001)
  if(info.gameActive||info.playActive){beacon.group.visible=false;return}
  if(task)beacon.group.visible=true

  // 自然推进校园星期（每 180 秒自由漫游过一天）
  if(info.walk){
   dayTimer+=dt
   if(dayTimer>=180){dayTimer=0;ctx.onAutoNextDay?.()}
  }

  // 检查违停锁车倒计时
  for(const [b,w] of parkWatch.entries()){
   if(b.ridden){parkWatch.delete(b);continue}
   if(!w.locked&&now-w.warnedAt>15000){
    w.locked=true
    snd.ticket()
    notice('【校保卫处】停在主干道的共享电单车已被违停锁车，下次骑行需扣 ¥10 调度费',4800)
   }
  }

  // 共享电单车电量消耗与站点回充
  if(info.riding&&info.bike){
   const b=info.bike
   if(typeof b.battery!=='number')b.battery=100
   const spd=Math.abs(info.v||0)
   if(spd>.4){
    const drain=(info.boosting?1.05:.52)*dt*(spd/6.5)
    const prev=b.battery
    b.battery=Math.max(0,b.battery-drain)
    if(prev>=15&&b.battery<15){
     snd.ticket()
     notice('电单车电量不足 15%！动力已受限，可骑到任意 14 个跨校共享取车点自动满电',4500)
    }
   }else if(isNearStation(b.x,b.z,14)&&b.battery<100){
    b.battery=Math.min(100,b.battery+dt*28)
   }
  }

  // 更新附近门店
  nearShop=null
  if(info.walk&&(!info.riding||Math.abs(info.v||0)<1.2)){
   let bd=14
   for(const s of SHOPS){
    const d=d2(info.px,info.pz,s.x,s.z)
    if(d<bd){bd=d;nearShop=s}
   }
  }

  // 更新跑腿 / 早八任务进度
  if(task&&info.walk){
   task.left-=dt
   const dist=d2(info.px,info.pz,task.x,task.z)
   if(task.kind==='errand'){
    if(task.stage==='pickup'&&dist<14){
     task.stage='drop'
     task.x=task.raw.tx;task.z=task.raw.tz
     task.targetName=task.raw.to
     task.desc=`已取「${task.raw.item}」，速送至「${task.raw.to}」`
     beacon.place(task.x,task.z,0x4cd09a)
     snd.bell()
     notice(`取餐成功！请在 ${Math.ceil(task.left)} 秒内送到「${task.raw.to}」（注意避让行人与车流）`,4800)
     ctx.onChange?.()
    }else if(task.stage==='drop'&&dist<15){
     const bonus=task.left>25?4:0
     const total=task.pay+bonus
     data.money=Math.round((data.money+total)*10)/10
     data.deliveries++
     data.credit=Math.min(100,data.credit+1)
     addLog(`顺路单 · ${task.raw.to}`,`送达「${task.raw.item}」`+(bonus?'（准时好评）':''),total)
     snd.cash(true)
     notice(`送达成功！校园跑腿入账 +¥${total}`+(bonus?'（含准时小费 ¥4）':'')+'！',4600)
     task=null;beacon.hide()
    }
   }else if(task.kind==='class'){
    if(dist<17){
     data.money=Math.round((data.money+task.pay)*10)/10
     data.classesOnTime++
     data.credit=Math.min(100,data.credit+2)
     addLog(`早八 · ${task.raw.name}`,`${task.raw.course} 准时签到`,task.pay)
     snd.cash(true)
     notice(`早八签到成功！保住平时分，获得勤学激励 +¥${task.pay}！`,4600)
     task=null;beacon.hide()
    }
   }else if(task.kind==='speed'){
    if(dist<13){
     const kmh=Math.round(Math.abs(info.v||0)*3.6)
     if(kmh>=task.targetKmh){
      data.money=Math.round((data.money+task.pay)*10)/10
      data.speedWins=(data.speedWins||0)+1
      addLog(`测速 · ${task.raw.name}`,`实测 ${kmh} km/h 达标通过`,task.pay)
      snd.cash(true)
      notice(`极速测速达标！实测 ${kmh} km/h，赢得奖励 +¥${task.pay}！`,4600)
      task=null;beacon.hide()
     }else{
      notice(`通过测速点仅 ${kmh} km/h（需 ≥ ${task.targetKmh} km/h），掉头按住 Shift 再冲一次！`,2800)
     }
    }
   }
   if(task&&task.left<=0){
    snd.ticket()
    if(task.kind==='errand'){
     addLog('顺路单超时',`未能按时送达「${task.raw.item}」`,0)
     notice('跑腿单超时啦，室友已经自己下楼买了…（无收益）',4200)
    }else if(task.kind==='class'){
     data.credit=Math.max(0,data.credit-3)
     addLog('早八迟到',`${task.raw.course} 错过了点名`,0)
     notice(`迟到啦！${task.raw.course} 老师已经合上了点名册…`,4400)
    }else{
     addLog('测速超时',`未在规定时间内冲过「${task.raw.name}」`,0)
     notice('极速测速挑战超时结束',3600)
    }
    task=null;beacon.hide()
   }
  }
 }

 return {
  tick,startErrand,startEarlyClass,startSpeedTrap,cancelTask,onDismount,onMountCheck,interactShop,resetWallet,
  payFine,recordWarning,rewardCompliance,recordEscape,
  getWeek:()=>data.week,
  getDay:()=>data.day,
  setCalendar(w,d){data.week=w;data.day=d;save()},
  addMoney(amount,title,msg){
   data.money=Math.round((data.money+amount)*10)/10
   addLog(title,msg,amount)
  },
  getRecord:()=>({...data}),
  getTask:()=>task?{...task}:null,
  getNearShop:()=>nearShop,
  hasBuff:()=>performance.now()<buffUntil,
  getBuffSec:()=>Math.max(0,Math.ceil((buffUntil-performance.now())/1000)),
  isBikeLocked:b=>!!parkWatch.get(b)?.locked,
  onScheduleChange:null
 }
}
