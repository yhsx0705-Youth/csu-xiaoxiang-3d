// 中南大学 1:1 大地图 · 12 章完整主线剧情任务模式（精准校准 1:1 比例与车速，全程约 55–65 分钟通关）
// 涵盖潇湘校区、麓南校区（升华/二食堂/七食堂/中南海/荷花池）、后湖片区（后湖艺术园/德智园/天马）与岳麓山校本部，
// 深度联动跨校市政路红绿灯与交警查头盔、校内保卫处追击、电量续航、高速测速龙门与合规巡逻。
import * as T from 'three'
import {floor} from './level.js'
import snd from './audio.js'

const STORE_KEY='csu.story.v1'
const d2=(x,z,X,Z)=>Math.hypot(x-X,z-Z)

// 12 章主线剧情配置（全部坐标均经 Python 0 碰撞校验，里程与限时按真实 1:1 比例精确配平）
export const CHAPTERS=[
 {
  id:1,code:'CH.01',zone:'潇湘校区',estMin:4,limitSec:480,reward:35,speedProfile:'standard',
  title:'新生报到：别在玉带湖迷路',
  brief:'刚拿到校园卡的大一新生，先在图书馆前骑上共享电单车，依次打卡教学楼 A/B、D 座与求真桥，熟悉潇湘核心路网。',
  spawn:{x:612,z:218,tx:610,tz:211,mounted:false},
  steps:[
   {kind:'mount',x:610,z:211,r:18,label:'骑上图书馆前坪的共享电单车（靠近按 F）'},
   {kind:'goto',x:403,z:109,r:18,label:'前往「教学楼 A/B 座北口」领取课表'},
   {kind:'goto',x:408,z:416,r:19,label:'南下「教学楼 D 座前坪」查看考场分布'},
   {kind:'goto',x:880,z:180,r:20,label:'沿玉带路骑上「求真桥东口」完成迎新报到'}
  ]
 },
 {
  id:2,code:'CH.02',zone:'潇湘校区',estMin:3.5,limitSec:420,reward:40,speedProfile:'standard',
  title:'早八生存战：十万火急',
  brief:'闹钟响了三次才醒！从新食堂出发，一口气连赶外语网络楼、信息楼与数统院三场点名交作业，绝不能挂平时分！',
  spawn:{x:210,z:342,tx:160,tz:310,mounted:true},
  steps:[
   {kind:'goto',x:120,z:218,r:18,label:'极速冲往「外语网络楼」早八英语听说点名'},
   {kind:'goto',x:581,z:496,r:19,label:'课间转场「信息楼」提交数据结构实验报告'},
   {kind:'goto',x:804,z:586,r:19,label:'压哨冲到「数统院西口」交《数学分析》作业'}
  ]
 },
 {
  id:3,code:'CH.03',zone:'潇湘 → 麓南',estMin:4,limitSec:480,reward:45,speedProfile:'standard',
  forcePolice:true,
  title:'跨过清水路：初访麓南',
  brief:'第一次骑出潇湘去升华公寓干饭！出校门进入清水路市政主干道有交警查头盔——出发前务必先按 T 戴好头盔，礼让红绿灯。',
  spawn:{x:-122,z:-244,tx:-155,tz:-380,mounted:true,helmetOff:true},
  steps:[
   {kind:'helmet',x:-122,z:-244,r:999,label:'出校门前停稳按 T 佩戴安全头盔'},
   {kind:'goto',x:-164,z:-558,r:20,label:'戴盔安全通过「清水路 × 升华南门」市政路口'},
   {kind:'goto',x:-156,z:-690,r:20,label:'打卡「麓南 · 升华学生公寓」主楼群'},
   {kind:'goto',x:-180,z:-780,r:19,label:'打卡人气圣地「麓南 · 二食堂」'},
   {kind:'goto',x:50,z:-790,r:19,label:'前往「麓南 · 七食堂广场」结束探店'}
  ]
 },
 {
  id:4,code:'CH.04',zone:'潇湘 ↔ 麓南',estMin:6.5,limitSec:840,reward:65,speedProfile:'standard',
  title:'代取风暴：潇湘—麓南大派送',
  brief:'全寝室的奶茶与资料都押在你车筐里！从中南讲堂取齐伯牙绝弦，经北三门与清水路跨校送达升华二食堂，再疾驰带回课堂资料。',
  spawn:{x:642,z:295,tx:675,tz:305,mounted:true},
  steps:[
   {kind:'goto',x:668,z:309,r:17,label:'前往「中南讲堂临水商铺」取三杯伯牙绝弦'},
   {kind:'goto',x:392,z:34,r:22,label:'经「北三门外 · 靳江路」驶出潇湘校区'},
   {kind:'goto',x:-155,z:-520,r:22,label:'沿清水路拐入「升华学生公寓南门」'},
   {kind:'goto',x:-180,z:-780,r:19,label:'送达「麓南 · 二食堂」并取回室友复习笔记'},
   {kind:'goto',x:403,z:109,r:19,label:'跨校返程送回「潇湘 · 教学楼 A/B 座」'}
  ]
 },
 {
  id:5,code:'CH.05',zone:'潇湘 → 后湖',estMin:5,limitSec:660,reward:55,speedProfile:'standard',
  title:'后湖写生：环湖艺术巡礼',
  brief:'午后微风正好！从北一门跨过靳江路，走进 865 m × 845 m 的后湖国际艺术园，沿环湖步道打卡艺术南岸、西岸画廊与德智园。',
  spawn:{x:1038,z:36,tx:1038,tz:-20,mounted:true},
  steps:[
   {kind:'goto',x:1038,z:-6,r:22,label:'从「北一门」驶入靳江路市政主干道'},
   {kind:'goto',x:615,z:-510,r:22,label:'抵达「后湖国际艺术园 · 南岸」打卡湖畔咖啡'},
   {kind:'goto',x:195,z:-915,r:24,label:'沿后湖西岸环湖路骑行至「湖畔写生点」'},
   {kind:'goto',x:175,z:-1315,r:22,label:'抵达「后湖 · 德智园与德智食堂」完成采风'}
  ]
 },
 {
  id:6,code:'CH.06',zone:'跨校市政主干道',estMin:6,limitSec:840,reward:75,speedProfile:'standard',
  forcePolice:true,noPoliceViolation:true,
  title:'市政路整治：头盔与红绿灯',
  brief:'岳麓交警今日在四大跨校市政路口全线执勤！须全程佩戴头盔且严守红绿灯、零违法记录，连过北三门、北一门、后湖路与清水路四大路口。',
  spawn:{x:385,z:72,tx:392,tz:20,mounted:true,helmetOff:true},
  steps:[
   {kind:'helmet',x:385,z:72,r:999,label:'驶入市政主干道前先按 T 戴好安全头盔'},
   {kind:'goto',x:392,z:34,r:22,label:'守法通过「靳江路 × 北三门路口」（红灯请停等）'},
   {kind:'goto',x:1038,z:-6,r:24,label:'东行守法通过「靳江路 × 北一门路口」'},
   {kind:'goto',x:615,z:-490,r:24,label:'北上通过「后湖路 × 艺术园南岸路口」'},
   {kind:'goto',x:-164,z:-558,r:24,label:'西行通过「清水路 × 升华南门路口」完成全线考核'}
  ]
 },
 {
  id:7,code:'CH.07',zone:'麓南 → 岳麓山校本部',estMin:5,limitSec:660,reward:65,speedProfile:'standard',
  startBattery:68,
  title:'岳麓山远征：直奔校本部',
  brief:'跨越大半个大学城的学术远征！初始电量仅 68%，从麓南二食堂启程穿过麓山南路「中南大学牌楼」，打卡校本部图书馆、和平楼/民主楼与云麓山庄！',
  spawn:{x:-174,z:-780,tx:-240,tz:-860,mounted:true},
  steps:[
   {kind:'goto',x:-504,z:-1400,r:24,label:'沿麓山南路驶入「中南大学牌楼（校本部正门）」'},
   {kind:'goto',x:-530,z:-1930,r:22,label:'打卡「岳麓山校区 · 本部图书馆」'},
   {kind:'goto',x:-600,z:-2075,r:24,label:'仰望红砖青瓦「和平楼与民主楼」历史建筑群'},
   {kind:'goto',x:-565,z:-2258,r:24,label:'攀至岳麓山脚「云麓山庄」完成学术远征'}
  ]
 },
 {
  id:8,code:'CH.08',zone:'潇湘 → 麓南（黄昏）',estMin:5,limitSec:660,reward:85,speedProfile:'standard',
  dusk:true,gtaChase:true,
  title:'黄昏逃离：保卫处大追捕',
  brief:'【GTA 高潮章】黄昏时分帮室友紧急挪车引发误会，校保卫处 2 辆巡逻车出动拦截！甩开包抄依次抵达三处接头点，最后彻底摆脱视线消星脱身！',
  spawn:{x:617,z:213,tx:520,tz:213,mounted:true},
  steps:[
   {kind:'goto',x:-122,z:-244,r:22,label:'突破拦截，疾驰抵达「体育馆前坪」接头点'},
   {kind:'goto',x:-470,z:-716,r:24,label:'绕行西北区，抵达「毓秀楼」隐藏通道'},
   {kind:'goto',x:-260,z:-885,r:24,label:'冲入麓南抵达「中南海」隐蔽汇合点'},
   {kind:'evade',x:-260,z:-885,r:999,label:'拉开 100m 距离甩脱保卫处巡逻（或视线外点角色换装消星）'}
  ]
 },
 {
  id:9,code:'CH.09',zone:'全区主干道（竞速）',estMin:5,limitSec:660,reward:90,speedProfile:'race',
  maxCrashes:2,
  title:'极速中南：四区测速锦标赛',
  brief:'电单车动力解禁至 45 km/h！依次以达标高速冲过潇湘、靳江路与后湖 4 处测速龙门，全赛段严重碰撞不可超过 2 次！',
  spawn:{x:404,z:244,tx:540,tz:244,mounted:true},
  steps:[
   {kind:'speed',x:540,z:242,r:18,minKmh:28,label:'龙门 1：以 ≥ 28 km/h 冲过「中轴林荫道」测速点'},
   {kind:'speed',x:880,z:180,r:18,minKmh:30,label:'龙门 2：以 ≥ 30 km/h 冲过「求真桥东口」测速点'},
   {kind:'speed',x:1038,z:-6,r:20,minKmh:32,label:'龙门 3：以 ≥ 32 km/h 冲过「靳江路北一门」测速点'},
   {kind:'speed',x:265,z:-1080,r:22,minKmh:32,label:'龙门 4：以 ≥ 32 km/h 冲过「后湖西岸长堤」终点龙门'}
  ]
 },
 {
  id:10,code:'CH.10',zone:'后湖 → 麓南 → 潇湘',estMin:5,limitSec:660,reward:85,speedProfile:'standard',
  title:'论文装订生死时速',
  brief:'距离毕业答辩截稿还有 11 分钟！从后湖德智园打印店取上热乎的论文装订本，经荷花池与麓南七食堂拿导师签字，杀回潇湘图书馆提交！',
  spawn:{x:181,z:-1315,tx:120,tz:-1220,mounted:true},
  steps:[
   {kind:'goto',x:75,z:-1112,r:22,label:'手握论文装订本，沿湖冲过「麓南 · 荷花池」'},
   {kind:'goto',x:50,z:-790,r:20,label:'在「麓南 · 七食堂广场」拿齐队友签字表'},
   {kind:'goto',x:392,z:34,r:22,label:'经「北三门」杀回潇湘校区'},
   {kind:'goto',x:610,z:211,r:20,label:'全速冲进「潇湘 · 图书馆前坪」压哨提交论文！'}
  ]
 },
 {
  id:11,code:'CH.11',zone:'潇湘 + 麓南 + 后湖',estMin:6,limitSec:840,reward:80,speedProfile:'campus',
  speedLimitKmh:27,requireHelmet:true,maxCrashes:0,
  title:'全校巡逻：文明骑行协管员',
  brief:'角色反转！客串一天校园交通协管员：全程佩戴安全头盔、车速严控在 27 km/h 以内、零严重碰撞，巡检全三片区 5 处重点路口。',
  spawn:{x:617,z:213,tx:520,tz:240,mounted:true,helmetOn:true},
  steps:[
   {kind:'goto',x:455,z:243,r:18,label:'巡检点 1：「教学楼 B 座中轴口」秩序核查'},
   {kind:'goto',x:392,z:34,r:20,label:'巡检点 2：「北三门外 · 靳江路」校门疏导'},
   {kind:'goto',x:-155,z:-520,r:22,label:'巡检点 3：「清水路 · 升华南门」停放区巡查'},
   {kind:'goto',x:-180,z:-780,r:20,label:'巡检点 4：「麓南 · 二食堂前坪」高峰执勤'},
   {kind:'goto',x:615,z:-510,r:22,label:'巡检点 5：「后湖国际艺术园南岸」收队打卡'}
  ]
 },
 {
  id:12,code:'CH.12',zone:'终章 · 环游大中南',estMin:9,limitSec:1200,reward:500,speedProfile:'standard',
  title:'终章：环游大中南 · 毕业巡礼',
  brief:'4.9 km 史诗级全图大环线！从潇湘东大门启程，一口气串联图书馆、体育馆、清水路、麓南升华、后湖德智园、后湖艺术园与北一门，回到中南讲堂盛大冲线！',
  spawn:{x:1299,z:85,tx:1150,tz:120,mounted:true},
  steps:[
   {kind:'goto',x:610,z:211,r:22,label:'第 1 站：「潇湘 · 图书馆前坪」回望四年书香'},
   {kind:'goto',x:-122,z:-244,r:22,label:'第 2 站：「体育馆与鸟巢体育场」挥别热血操场'},
   {kind:'goto',x:-164,z:-558,r:24,label:'第 3 站：「清水路 × 升华南门」跨过青春斑马线'},
   {kind:'goto',x:-180,z:-780,r:22,label:'第 4 站：「麓南 · 二食堂」致敬升华干饭时光'},
   {kind:'goto',x:175,z:-1315,r:25,label:'第 5 站：「后湖 · 德智园」驰骋后湖西岸长堤'},
   {kind:'goto',x:615,z:-510,r:25,label:'第 6 站：「后湖国际艺术园南岸」吹吹后湖湖风'},
   {kind:'goto',x:1038,z:-6,r:24,label:'第 7 站：「靳江路 × 北一门」重返潇湘北门'},
   {kind:'goto',x:636,z:296,r:22,label:'终点冲线：「中南讲堂前坪」毕业快乐！'}
  ]
 }
]

function loadProgress(){
 try{
  const raw=localStorage.getItem(STORE_KEY)
  if(raw){
   const d=JSON.parse(raw)
   if(d&&typeof d.records==='object')return d
  }
 }catch{}
 return {unlocked:1,freeSelect:false,totalSec:0,champion:false,records:{}}
}

function makeStoryBeacon(){
 const g=new T.Group();g.name='主线任务信标';g.visible=false
 const ringMat=new T.MeshBasicMaterial({color:0xf2c65e,transparent:true,opacity:.9,side:T.DoubleSide,depthWrite:false})
 const ring=new T.Mesh(new T.RingGeometry(1.6,2.15,36),ringMat)
 ring.rotation.x=-Math.PI/2;ring.position.y=.12;g.add(ring)
 const outerMat=new T.MeshBasicMaterial({color:0x4ce0a2,transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false})
 const outer=new T.Mesh(new T.RingGeometry(2.6,2.95,36),outerMat)
 outer.rotation.x=-Math.PI/2;outer.position.y=.10;g.add(outer)
 const beamMat=new T.MeshBasicMaterial({color:0xf8d983,transparent:true,opacity:.20,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending})
 const beam=new T.Mesh(new T.CylinderGeometry(.55,1.65,36,20,1,true),beamMat)
 beam.position.y=18.1;g.add(beam)
 return {
  group:g,
  place(x,z,kind='goto'){
   g.position.set(x,floor(x,z),z)
   const hex=kind==='speed'?0xff8f42:kind==='evade'?0xe65345:0xf2c65e
   ringMat.color.setHex(hex);beamMat.color.setHex(hex)
   g.visible=true
  },
  hide(){g.visible=false},
  animate(t){
   if(!g.visible)return
   const s=1+.14*Math.sin(t*3.5)
   outer.scale.set(s,s,1)
   ring.rotation.z=t*.8
  }
 }
}

export function createStory(ctx){
 const {scene,notice,life,security,crossroads}=ctx
 const prog=loadProgress()
 const beacon=makeStoryBeacon()
 scene.add(beacon.group)

 let active=null // {ch, stepIdx, left, elapsed, distM, lastX, lastZ, crashes, violations, overSpeedT, prevEve, prevMode}

 function save(){
  try{localStorage.setItem(STORE_KEY,JSON.stringify(prog))}catch{}
  ctx.onChange?.()
 }

 function curStep(){
  return active?active.ch.steps[active.stepIdx]:null
 }

 function syncBeacon(){
  const s=curStep()
  if(!active||!s||s.kind==='helmet'||s.kind==='evade'){beacon.hide();return}
  beacon.place(s.x,s.z,s.kind)
 }

 function startChapter(id){
  const ch=CHAPTERS.find(c=>c.id===id)
  if(!ch)return false
  if(!prog.freeSelect&&id>prog.unlocked){
   notice(`请先通关第 ${String(prog.unlocked).padStart(2,'0')} 章，或在剧情面板开启「自由选关」`,3200)
   return false
  }
  const prevEve=ctx.getWeather()
  const prevMode=ctx.getPlayMode()
  if(active)abort(true)

  // 清理自由日常与旧警戒，准备纯净的剧情出发状态
  life.cancelTask?.()
  security.resetAll()
  crossroads.resetChase()
  crossroads.setForceDuty(!!ch.forcePolice)

  // 天气与模式按章节剧情自动切换（通关或退出后还原）
  if(ch.dusk&&!prevEve)ctx.setWeather(true)
  else if(!ch.dusk&&prevEve)ctx.setWeather(false)
  if(ch.gtaChase||ch.speedProfile==='race')ctx.setPlayMode('gta',true)

  // 放置玩家到起点（确保 0 碰撞且带满电/指定电量共享电单车）
  ctx.spawnForStory(ch.spawn,{
   battery:ch.startBattery??100,
   helmet:ch.spawn.helmetOn?true:ch.spawn.helmetOff?false:null
  })

  active={
   ch,stepIdx:0,left:ch.limitSec,elapsed:0,distM:0,
   lastX:ch.spawn.x,lastZ:ch.spawn.z,
   crashes:0,violations:0,overSpeedT:0,
   prevEve,prevMode
  }
  syncBeacon()
  snd.bell()
  notice(`${ch.code}《${ch.title}》开始！${ch.steps[0].label}`,5200)

  // 第 8 章 GTA 追捕开场立即调度真实岗亭保卫处 2 星追击
  if(ch.gtaChase){
   setTimeout(()=>{
    if(!active||active.ch.id!==8)return
    security.reportIncident({kind:'hijack',title:'黄昏紧急挪车误报',spot:'图书馆前坪',px:ch.spawn.x,pz:ch.spawn.z,severe:true})
   },900)
  }

  ctx.onChange?.()
  return true
 }

 function cleanupEnv(){
  if(!active)return
  const {prevEve,prevMode}=active
  crossroads.setForceDuty(false)
  crossroads.resetChase()
  security.resetAll()
  if(ctx.getWeather()!==prevEve)ctx.setWeather(prevEve)
  if(ctx.getPlayMode()!==prevMode)ctx.setPlayMode(prevMode,true)
  beacon.hide()
  active=null
  ctx.onChange?.()
 }

 function abort(silent=false){
  if(!active)return
  const name=active.ch.title
  cleanupEnv()
  if(!silent)notice(`已退出主线任务《${name}》，返回自由漫游`,2800)
 }

 function finish(passed,failReason=''){
  if(!active)return
  const run=active
  const ch=run.ch
  const elapsed=Math.round(run.elapsed)
  const distM=Math.round(run.distM)
  let rank='B',bonus=0
  if(passed){
   const ratio=run.left/ch.limitSec
   if(run.crashes===0&&run.violations===0&&ratio>=.25){rank='S';bonus=Math.round(ch.reward*.3)}
   else if(run.violations===0&&ratio>=.10){rank='A';bonus=Math.round(ch.reward*.15)}
   const totalPay=ch.reward+bonus
   life.addMoney(totalPay,`${ch.code} 任务通关`,`《${ch.title}》${rank} 级评价`,totalPay)
   const prevRec=prog.records[ch.id]
   const rankOrder={S:3,A:2,B:1}
   if(!prevRec){
    prog.totalSec+=elapsed
    prog.records[ch.id]={rank,bestSec:elapsed,distM}
   }else{
    if(rankOrder[rank]>rankOrder[prevRec.rank])prevRec.rank=rank
    if(elapsed<prevRec.bestSec)prevRec.bestSec=elapsed
   }
   if(ch.id>=prog.unlocked&&ch.id<CHAPTERS.length)prog.unlocked=ch.id+1
   const clearedAll=CHAPTERS.every(c=>!!prog.records[c.id])
   if(ch.id===12||clearedAll)prog.champion=true
   save()
   snd.cash(true)
  }else{
   snd.ticket()
  }
  cleanupEnv()
  ctx.onResult?.({
   passed,ch,rank,bonus,
   totalPay:passed?ch.reward+bonus:0,
   elapsed,distM,
   crashes:run.crashes,violations:run.violations,
   failReason,
   nextId:ch.id<CHAPTERS.length?ch.id+1:null,
   champion:prog.champion
  })
 }

 function advanceStep(){
  if(!active)return
  active.stepIdx++
  if(active.stepIdx>=active.ch.steps.length){
   finish(true)
   return
  }
  const s=curStep()
  syncBeacon()
  snd.bell()
  notice(`目标完成（${active.stepIdx}/${active.ch.steps.length}）→ ${s.label}`,4200)
  ctx.onChange?.()
 }

 // 外部事件上报（碰撞 / 市政交警违章）
 function onSevereCrash(){
  if(!active)return
  active.crashes++
  const maxC=active.ch.maxCrashes
  if(typeof maxC==='number'&&active.crashes>maxC){
   finish(false,`严重碰撞达 ${active.crashes} 次（本章上限 ${maxC} 次），任务失败！`)
  }
 }
 function onPoliceViolation(ev){
  if(!active)return
  active.violations++
  if(active.ch.noPoliceViolation){
   finish(false,`在「${ev.spot}」触发市政交通违法（${ev.kind==='red'?'闯红灯':'未戴头盔'}），考核未通过！`)
  }
 }

 function tick(dt,info){
  beacon.animate(performance.now()*.001)
  if(!active)return
  if(info.gameActive||info.playActive){abort(true);return}
  if(!info.walk){abort(false);return}

  const ch=active.ch,s=curStep()
  if(!s)return
  active.elapsed+=dt
  active.left-=dt
  const stepDist=d2(info.px,info.pz,active.lastX,active.lastZ)
  if(stepDist<45)active.distM+=stepDist
  active.lastX=info.px;active.lastZ=info.pz

  if(active.left<=0){
   finish(false,'超出本章规定时限，任务超时！')
   return
  }

  // 合规巡逻章（Ch.11）实时限速与头盔监管
  const kmh=info.riding?Math.abs(info.v||0)*3.6:0
  if(ch.speedLimitKmh&&info.riding&&kmh>ch.speedLimitKmh+.8){
   active.overSpeedT+=dt
   if(active.overSpeedT>6){
    finish(false,`巡逻执勤累计超速（> ${ch.speedLimitKmh} km/h）超过 6 秒，文明考核未通过！`)
    return
   }
  }else{
   active.overSpeedT=Math.max(0,active.overSpeedT-dt*.8)
  }
  if(ch.requireHelmet&&info.riding&&!info.helmetOn&&kmh>5){
   active.overSpeedT+=dt*1.5
   if(active.overSpeedT>6){
    finish(false,'校园安全协管员执勤期间未佩戴头盔，考核未通过！')
    return
   }
  }

  // 检查当前步骤达成条件
  if(s.kind==='mount'){
   if(info.riding)advanceStep()
  }else if(s.kind==='helmet'){
   if(info.helmetOn)advanceStep()
  }else if(s.kind==='evade'){
   if(security.stars===0)advanceStep()
  }else if(s.kind==='speed'){
   if(d2(info.px,info.pz,s.x,s.z)<=s.r){
    if(Math.round(kmh)>=s.minKmh){
     advanceStep()
    }else if(!s._warned||performance.now()-s._warned>2400){
     s._warned=performance.now()
     notice(`实测 ${Math.round(kmh)} km/h（需 ≥ ${s.minKmh} km/h），掉头按住 Shift 冲刺！`,2600)
    }
   }
  }else if(s.kind==='goto'){
   if(d2(info.px,info.pz,s.x,s.z)<=s.r){
    advanceStep()
   }
  }
 }

 function getSpeedCap(boost){
  if(!active)return null
  const p=active.ch.speedProfile
  if(p==='campus')return boost?7.45:6.1 // 22 ~ 26.8 km/h（合规巡逻限速章）
  if(p==='race')return boost?12.5:9.2   // 33 ~ 45.0 km/h（极速锦标赛）
  return boost?12.5:8.33                // 30 ~ 45.0 km/h（任务模式最高 45 km/h）
 }

 function getHUDState(px,pz,yaw){
  if(!active)return null
  const ch=active.ch,s=curStep()
  if(!s)return null
  const dist=Math.round(d2(px,pz,s.x,s.z))
  // 计算目标相对玩家朝向的方向箭头（Three.js 中前向为 (-sin(yaw), -cos(yaw))）
  const fx=-Math.sin(yaw),fz=-Math.cos(yaw)
  const rx=Math.cos(yaw),rz=-Math.sin(yaw)
  const dx=s.x-px,dz=s.z-pz
  const fwd=dx*fx+dz*fz,right=dx*rx+dz*rz
  const ang=Math.atan2(right,fwd) // 0=正前，+PI/2=右，-PI/2=左
  const arrow=Math.abs(ang)<.35?'↑ 正前方':ang>=.35&&ang<1.2?'↗ 右前方':ang<=-.35&&ang>-1.2?'↖ 左前方':ang>=1.2&&ang<2.2?'→ 右侧':ang<=-1.2&&ang>-2.2?'← 左侧':'↺ 后方'
  const nextS=ch.steps[active.stepIdx+1]||null
  return {
   id:ch.id,code:ch.code,title:ch.title,zone:ch.zone,
   stepIdx:active.stepIdx,stepTotal:ch.steps.length,
   label:s.label,kind:s.kind,x:s.x,z:s.z,
   nextX:nextS?.x??null,nextZ:nextS?.z??null,
   dist,arrow,left:Math.max(0,Math.ceil(active.left)),
   crashes:active.crashes,maxCrashes:ch.maxCrashes??null,
   speedLimitKmh:ch.speedLimitKmh??null,
   overSpeedPct:Math.min(100,Math.round(active.overSpeedT/6*100)),
   requireHelmet:!!ch.requireHelmet||s.kind==='helmet',
   forcePolice:!!ch.forcePolice
  }
 }

 function getProgress(){
  const cleared=CHAPTERS.filter(c=>!!prog.records[c.id]).length
  const totalEstMin=CHAPTERS.reduce((a,c)=>a+c.estMin,0)
  return {...prog,cleared,total:CHAPTERS.length,totalEstMin}
 }

 function toggleFreeSelect(){
  prog.freeSelect=!prog.freeSelect
  save()
  return prog.freeSelect
 }

 function resetProgress(){
  prog.unlocked=1;prog.totalSec=0;prog.champion=false;prog.records={}
  save()
 }

 return {
  tick,startChapter,abort,onSevereCrash,onPoliceViolation,
  getSpeedCap,getHUDState,getProgress,toggleFreeSelect,resetProgress,
  get active(){return !!active},
  get currentId(){return active?.ch.id??0}
 }
}
