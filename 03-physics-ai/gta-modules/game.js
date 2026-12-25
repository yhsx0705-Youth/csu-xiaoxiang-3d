// 游戏模块：校园加载页 → 清水路新校区入口等红灯 → 限时骑行到图书馆
// 复用主程序的骑行物理（app.js 的 tickRide）与 rideRoute，游戏只负责状态机、
// 任务 UI、信号灯判定、NPC 骑行人群、地面导航和第一人称车把手。
import * as T from 'three'
import {makeTrack} from './journeys.js'
import {makeScooter} from './scooter.js'
import {student} from './students.js'
import {grip} from './cockpit.js'
import {floor} from './level.js'
import snd from './audio.js'
import area from './area.json'

const TRACK=makeTrack(area.rideRoute),PTS=area.rideRoute
const BINS=[0]
for(let i=1;i<PTS.length;i++)BINS.push(BINS[i-1]+Math.hypot(PTS[i][0]-PTS[i-1][0],PTS[i][1]-PTS[i-1][1]))
// 起点在清水路南校区（升华公寓）一侧的停止线前，绿灯后跨过整条清水路再进新校区入口。
// 与 src/qingshui.py 的局部系对齐：qs 的 u ≈ d-232，STOP_D=179.1 即 qs u≈-52.9 的南侧停止线。
const START_D=172      // 斑马线前的等待位置（qingshui.py 中南校区侧等待区）
const STOP_D=179.1     // 白色停止线（qingshui.py 中 u=-54.4）
const RED_SEC=5        // 红灯等待
let LIMIT=600          // 绿灯后宽松限时（10 分钟）：可骑行（最高 45 km/h）、自由绕行校外或下车步行前往图书馆
const GOAL=TRACK.point(TRACK.length),GOAL_R=23
const LANDMARKS=[[207,'清水路过街'],[244,'新校区入口'],[335,'室外球场'],[410,'游泳馆'],[476,'体育馆前坪'],[580,'新校体育场'],[742,'玉带路下穿'],[984,'中轴路口'],[1300,'中轴林荫道'],[1575,'教学楼连廊'],[1790,'图书馆前坪'],[1897,'图书馆']]
// 等红灯时 6 位同行的停车位置：[沿路线里程, 横向偏移]，都在停止线前且避开玩家
const NPC_START=[[173.7,-3.25],[177.1,-1.88],[174.5,1.82],[176.5,3.57],[178.3,-3.52],[178.4,1.78]]
// 已开放全大中南跨校路网（清水路、麓南、后湖、麓山南路、岳麓山校本部），任务模式不再设置禁行边界与路障
const $=s=>document.querySelector(s)
const d2=(x,z,X,Z)=>Math.hypot(x-X,z-Z)
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
function dirAt(d){const a=TRACK.angle(d);return {a,f:[-Math.sin(a),-Math.cos(a)],n:[-Math.cos(a),Math.sin(a)]}}
function progressOf(x,z){
 let best=1e18,s=0
 for(let i=1;i<PTS.length;i++){
  const [ax,az]=PTS[i-1],[bx,bz]=PTS[i],dx=bx-ax,dz=bz-az,L2=dx*dx+dz*dz
  const t=clamp(((x-ax)*dx+(z-az)*dz)/L2,0,1),px=ax+t*dx,pz=az+t*dz
  const q=(x-px)**2+(z-pz)**2
  if(q<best){best=q;s=BINS[i-1]+t*Math.sqrt(L2)}
 }
 return {s,off:Math.sqrt(best)}
}
// 以停止线为原点的局部坐标：u 沿行进方向，v 横向（与 entrance.py 一致）
const STOP=TRACK.point(STOP_D),SD=dirAt(STOP_D)
function stopLocal(x,z){
 const dx=x-STOP.x,dz=z-STOP.y
 return {u:dx*SD.f[0]+dz*SD.f[1],v:dx*SD.n[0]+dz*SD.n[1]}
}
export function createGame(ctx){
 const {scene,cam,ride,stick}=ctx
 const splash=$('#gsplash'),hud=$('#ghud'),result=$('#gresult')
 const el={
  fill:$('#gs-fill'),pct:$('#gs-pct'),tip:$('#gs-tip'),skip:$('#gs-skip'),
  clock:$('#gh-clock'),timer:$('#gh-timer'),timebar:$('#gh-timebar'),
  light:$('#gh-light'),lightTxt:$('#gh-light-txt'),lightSec:$('#gh-light-sec'),
  navName:$('#gh-nav-name'),dist:$('#gh-dist'),kmh:$('#gh-kmh'),
  toast:$('#gh-toast'),boost:$('#gh-boost'),stick:$('#gh-stick'),knob:$('#gh-knob'),
  tag:$('#gr-tag'),title:$('#gr-title'),desc:$('#gr-desc'),card:$('#gr-card'),
  time:$('#gr-time'),gdist:$('#gr-dist'),max:$('#gr-max'),
 }
 let assist=true,paused=false,active=false,phase='idle',red=RED_SEC,left=LIMIT,elapsed=0,travel=0,maxKmh=0,reason=''
 let redAt=0,autoStart=0,loader=0,toastT=0,hudT=0,goHide=0,rig=null,signal=null
 let npc=[],bike=null,prev=null,wasPhone=false
 let warnings=0,wallLock=0,lastLine=-1,crashKind='',crashT=0,offT=0,scrapeT=0,stars=null
 // ---- 可复用资源 ----
 function buildWorld(){
  if(!bike){
   const s=makeScooter();bike={id:'game',name:'任务用车',x:0,z:0,yaw:0,group:s.group,steer:s.steer,fw:s.fw,rw:s.rw,basketHelmet:s.basketHelmet,pool:s.pool,ridden:false,battery:100}
   s.group.userData.bike=bike
   // Cockpit and hands share the full scooter steering pivot.
   bike.pool.visible=false;bike.group.visible=false;scene.add(bike.group,bike.pool)
   ctx.registerBike?.(bike)
  }
  if(!signal){
   const g=new T.Group();g.name='游戏 · 路口信号灯'
   const metal=new T.MeshStandardMaterial({color:0x455254,metalness:.42,roughness:.5})
   const shell=new T.MeshStandardMaterial({color:0x152125,roughness:.58})
   function box(x,y,z,w,h,d,m=metal){
    const part=new T.Mesh(new T.BoxGeometry(w,h,d),m)
    part.position.set(x,y,z);g.add(part);return part
   }
   const p=TRACK.point(STOP_D+2.3)
   g.position.set(p.x,floor(p.x,p.y),p.y);g.rotation.y=SD.a
   const lamps=[]
   const digit=document.createElement('canvas');digit.width=128;digit.height=160
   const tex=new T.CanvasTexture(digit);tex.colorSpace=T.SRGBColorSpace
   const display=new T.MeshBasicMaterial({map:tex})
   const off=new T.MeshBasicMaterial({color:0x263233})
   for(const side of [-1,1]){
    const x=side*4.48
    box(side*5.95,2,0,.15,4,.15);box(side*5.95,.24,0,.34,.48,.34)
    box(side*5.08,3.91,0,1.85,.105,.13)
    box(x,3.36,0,.51,1.39,.32,shell)
    box(x-side*.54,3.52,0,.55,.8,.25,shell)
    box(x-side*.54,3.52,.136,.49,.65,.018,display)
    for(let i=0;i<3;i++){
     const y=3.79-i*.43
     box(x,y+.182,.24,.395,.034,.25,shell)
     const disc=new T.Mesh(new T.CylinderGeometry(.159,.159,.022,32),off)
     disc.rotation.x=Math.PI/2;disc.position.set(x,y,.168);g.add(disc)
     if(i===1)continue
     const m=new T.Mesh(new T.CircleGeometry(.139,32),new T.MeshBasicMaterial({color:i?0x21ff8b:0xff261e}))
     m.position.set(x,y,.183);g.add(m)
     const h=new T.Mesh(new T.CircleGeometry(.176,32),new T.MeshBasicMaterial({color:i?0x00ff76:0xff1710,transparent:true,opacity:.32,blending:T.AdditiveBlending,depthWrite:false}))
     h.position.set(x,y,.19);g.add(h);lamps.push({m,h})
    }
   }
   const cloth=document.createElement('canvas');cloth.width=2048;cloth.height=192
   const pen=cloth.getContext('2d')
   pen.fillStyle='#b3241e';pen.fillRect(0,0,2048,192)
   pen.fillStyle='#ffeda7';pen.font='bold 131px "Microsoft YaHei",sans-serif';pen.textAlign='center';pen.textBaseline='middle'
   pen.fillText('主干道禁止停车，违者锁车',1024,97)
   const banner=new T.CanvasTexture(cloth);banner.colorSpace=T.SRGBColorSpace;banner.anisotropy=4
   box(0,4.94,-12,14.4,1.35,.034,new T.MeshBasicMaterial({map:banner}))
   for(const side of [-1,1])box(side*7.22,2.89,-12,.106,5.78,.106)
   scene.add(g)
   signal={group:g,lamps,green:lamps[1],digit,tex,count:null}
  }
  rig=grip(bike)
  if(!npc.length){

   for(let i=0;i<6;i++){
    const s=makeScooter(),g=s.group
    g.add(student((i+1)%4,true))
    g.visible=false;scene.add(g)
    npc.push({group:g,fw:s.fw,rw:s.rw,s:NPC_START[i][0],v:NPC_START[i][1],speed:[7.8,8.4,8.0,8.8,9.2,9.5][i],acc:0,done:false,hitCd:0,x:0,z:0,fly:null})
   }
  }
  if(!stars){
   const g=new T.Group();g.name='游戏 · 撞击星环'
   const m=new T.MeshBasicMaterial({color:0xffdc76,toneMapped:false})
   for(let i=0;i<6;i++){
    const s=new T.Mesh(new T.OctahedronGeometry(.105,0),m)
    s.userData.a=i*Math.PI*2/6;g.add(s)
   }
   g.visible=false;scene.add(g);stars={group:g,t:0,x:0,z:0,y:0}
  }
 }
 function showWorld(v){
  if(signal)signal.group.visible=v
  if(rig)rig.visible=v
  for(const n of npc){n.group.visible=v;n.done=false;n.acc=0;n.hitCd=0;n.fly=null;n.group.rotation.set(0,0,0,'YXZ');n.s=NPC_START[npc.indexOf(n)][0];n.delay=[1.1,.21,.58,.34,0,.03][npc.indexOf(n)]}
  if(bike){bike.group.visible=v;if(!v)bike.pool.visible=false}
  if(stars){stars.group.visible=false;stars.t=0}
  crashT=0;offT=0;scrapeT=0
  document.body.classList.remove('crashing')
  $('#gh-crash').hidden=true;$('#gh-warn').classList.remove('show')
 }
 function placeNPC(n,dt){
  const s=clamp(n.s,0,TRACK.length),p=TRACK.point(s),a=TRACK.angle(s),k=dirAt(s)
  const side=Math.sign(n.v),mix=T.MathUtils.smoothstep(s,181,217)
  const lane=T.MathUtils.lerp(n.v,side*(1.68+.16*Math.sin(.045*s+n.speed)),mix)
  const x=p.x+k.n[0]*lane,z=p.y+k.n[1]*lane
  n.x=x;n.z=z
  n.group.position.set(x,floor(x,z),z);n.group.rotation.set(0,a,0,'YXZ')
  if(dt>0){const roll=dt/.215;n.fw.rotation.x-=roll;n.rw.rotation.x-=roll}
 }
 // ---- 加载动画 ----
 function open(){
  if(active)return
  wasPhone=!!ctx.phoneMode()
  ctx.stopAll()
  active=true;phase='loading'
  snd.game('loading')
  document.body.classList.add('game')
  splash.hidden=false;result.hidden=true;hud.hidden=true
  el.skip.classList.remove('show')
  el.fill.style.width='0%';el.pct.textContent='0%';el.tip.textContent='正在进入潇湘校区…'
  const t0=performance.now(),dur=3600
  clearTimeout(autoStart);clearInterval(loader)
  loader=setInterval(()=>{
   if(phase!=='loading'){clearInterval(loader);return}
   const k=Math.min(1,(performance.now()-t0)/dur),ease=k*k*(3-2*k)
   el.fill.style.width=(ease*100).toFixed(1)+'%';el.pct.textContent=Math.round(ease*100)+'%'
   el.tip.textContent=ease<.3?'正在进入潇湘校区…':ease<.62?'正在载入校园纹理与湖面…':ease<.92?'正在核验通行权限…':'任务简报已就绪'
   if(k>=1){
    clearInterval(loader);el.skip.classList.add('show')
    autoStart=setTimeout(()=>{if(phase==='loading')enter()},1800)
   }
  },55)
 }
 function enter(){
  if(phase!=='loading'&&phase!=='over'&&phase!=='idle')return
  clearTimeout(autoStart);clearInterval(loader);el.skip.classList.remove('show')
  splash.hidden=true;result.hidden=true
  paused=false;$('#gh-pause').textContent='暂停';$('#gh-menu').hidden=true;phase='red';active=true;red=RED_SEC;left=LIMIT;elapsed=0;travel=0;maxKmh=0;reason='';goHide=0;hudT=0
  snd.game('enter')
  warnings=0;wallLock=0;crashKind='';crashT=0;offT=0;scrapeT=0
  ctx.stopAll()
  document.body.classList.add('game')
  hud.classList.toggle('touch',!!(ctx.isTouch()||ctx.phoneMode()))
  hud.hidden=false
  $('#game').classList.add('on')
  buildWorld();showWorld(true)
  redAt=performance.now();redLight(true)
  el.light.classList.remove('hide','go')
  el.lightTxt.textContent='红灯等待';el.lightSec.textContent=Math.ceil(red)
  el.clock.textContent=fmt(LIMIT);el.timer.classList.remove('warn');el.timebar.style.setProperty('--w','100%')
  el.kmh.textContent='0';el.boost.classList.remove('on');ctx.setRun(false)
  // 玩家放在斑马线前，车头朝路线前进方向，然后上车
  const p=TRACK.point(START_D),a=TRACK.angle(START_D),k=dirAt(START_D)
  bike.x=p.x+k.n[0]*-.6;bike.z=p.y+k.n[1]*-.6;bike.yaw=a;bike.ridden=false
  bike.group.position.set(bike.x,floor(bike.x,bike.z),bike.z);bike.group.rotation.set(0,a,0,'YXZ');bike.steer.rotation.y=0
  ctx.startWalk([bike.x,bike.z,p.x+k.f[0]*12,p.y+k.f[1]*12,-.05])
  ctx.startRide(bike)
  prev=[ride.x,ride.z]
  for(const n of npc)placeNPC(n,0)
  ctx.setShadow()
  el.toast.classList.remove('show');toastT=0
  noticeTip()
 }
 function pos(){return ride.on?[ride.x,ride.z]:[cam.position.x,cam.position.z]}
 function noticeTip(){
  if(ctx.isTouch()||ctx.phoneMode())$('#gh-tip').textContent='左摇杆移动/驾驶 · 点「下车」可自由步行 · 最高限速 45 km/h'
  else $('#gh-tip').textContent='W S A D 移动/驾驶 · Shift 疾跑/漂移 · Ctrl 加速(限速45) · F 下车步行/上车 · V 视角'
 }
 function redLight(on){
  if(!signal)return
  signal.lamps.forEach(({m,h},i)=>m.visible=h.visible=on?i%2===0:i%2===1)
  showCount(on?RED_SEC:0)
 }
 function showCount(n){
  if(n===signal.count)return
  signal.count=n
  const ctx=signal.digit.getContext('2d')
  ctx.fillStyle='#091215';ctx.fillRect(0,0,128,160)
  ctx.fillStyle=n?'#ff4034':'#3aff96';ctx.font=n?'bold 144px Arial':'bold 73px Arial'
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(n||'GO',64,88)
  signal.tex.needsUpdate=true
 }
 function green(){
  phase='ride';redLight(false);snd.game('green')
  el.light.classList.add('go');el.light.classList.remove('hide')
  el.lightTxt.textContent='绿灯通行';el.lightSec.textContent='GO'
  goHide=3.2
  toast('绿灯 · 出发！',1.9)
 }
 function fmt(s){
  s=Math.max(0,Math.ceil(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')
 }
 function toast(text,sec=2){
  el.toast.textContent=text;el.toast.classList.add('show');toastT=sec
 }
 // ---- 结算 ----
 function end(ok,why){
  if(phase==='over')return
  phase='over';reason=why;snd.game('end',{ok})
  ride.v=0;ctx.setRun(false);el.boost.classList.remove('on');stick.active=false
  el.toast.classList.remove('show')
  const secs=elapsed||0
  el.card.classList.toggle('fail',!ok)
  const CRASH={
   bike:['COLLISION · LINK LOST','请不要攻击同学','大家都是去图书馆的，没必要把同学送上天。'],
   wall:['IMPACT · LINK LOST','护栏不收学分','这门课叫刹车，建议下次提前选。'],
   offline:['SIGNAL LOST','同学，你走错片场了','图书馆还在原地，先回主路看看吧。'],
  }
  const ck=CRASH[crashKind]
  el.tag.textContent=ok?'MISSION COMPLETE':why==='violation'?'SECURITY VIOLATION':why==='nogo'?'RESTRICTED AREA':ck?ck[0]:'MISSION FAILED'
  el.title.textContent=ok?'任务完成':why==='violation'?'任务终止':why==='nogo'?'禁行区域 · 任务终止':ck?ck[1]:why==='abort'?'任务放弃':'任务超时'
  el.desc.textContent=ok?'在规定时间内抵达图书馆前坪，全程通行合规。校园访问验证通过。'
   :why==='violation'?'红灯只有五秒，图书馆不会跑。'
   :why==='nogo'?'再往前就出校了，今天的目的地是图书馆。'
   :ck?ck[2]:why==='abort'?'已放弃本次任务。':'你有可能是间谍。也可能只是一路都在看风景。'
  el.time.textContent=fmt(secs);el.gdist.textContent=Math.round(travel)+' m';el.max.textContent=Math.round(maxKmh)
  result.hidden=false
  showWorld(false)
  if(rig)rig.visible=false
 }
 function win(){end(true,'win');toast('抵达图书馆',1.4)}
 function fail(why){end(false,why)}
// ---- 碰撞 → 翻车 / 掉线 + 趣味撞飞 ----
const CRASH_T=1.45
// 被撞的同行骑手连车抛飞（低重力 = "减轻质量"的观感），加一小圈旋转星星
function launch(n){
 const cur=progressOf(ride.x,ride.z),k=dirAt(cur.s),side=n.v>=0?1:-1
 const fx=k.f[0],fz=k.f[1],bx=ride.x+fx*2.4,bz=ride.z+fz*2.4
 const by=floor(bx,bz)
 n.done=true;n.hitCd=3
 // 先弹到镜头前方 2.4 m，再用偏低的重力（≈0.7g）向前上方抛飞并翻滚，
 // 让整个翻车动画期间都能看到「同行骑手连车飞上天」
 n.fly={t:0,vy:7.0,vx:fx*10.5+k.n[0]*side*1.6,vz:fz*10.5+k.n[1]*side*1.6,
  spin:(1.9+Math.abs(ride.v)*.16)*(Math.random()<.5?-1:1),spin2:2.4}
 n.group.position.set(bx,by+.25,bz)
 if(stars){
  stars.t=0;stars.x=bx;stars.y=by+1.2;stars.z=bz
  stars.group.visible=true;stars.group.position.set(stars.x,stars.y,stars.z)
 }
}
function updateFly(dt){
 for(const n of npc){
  const f=n.fly
  if(!f)continue
  f.t+=dt;f.vy-=7.0*dt                       // 重力约 0.7g，飞得慢一点更像「减轻质量」
  n.group.position.x+=f.vx*dt;n.group.position.z+=f.vz*dt
  n.group.position.y+=f.vy*dt
  n.group.rotation.z+=f.spin*dt;n.group.rotation.x+=f.spin2*dt
  n.fw.rotation.x-=dt*9;n.rw.rotation.x-=dt*9
  if(f.t>3.4){n.group.visible=false;n.fly=null}
 }
 if(stars&&stars.group.visible){
  stars.t+=dt
  const r=.82+stars.t*.4
  stars.group.children.forEach((s,i)=>{
   s.position.set(Math.cos(s.userData.a+stars.t*4)*r,.25+Math.sin(stars.t*5+i)*.3,Math.sin(s.userData.a+stars.t*4)*r)
   s.rotation.y+=dt*7;s.scale.setScalar(Math.max(.01,1-stars.t/1.7))
  })
  stars.group.position.y=stars.y+Math.sin(stars.t*2)*.32
  if(stars.t>1.7)stars.group.visible=false
 }
}
const wallLines=['擦碰到路边障碍 · 注意减速慢行','护栏说，咱俩没那么熟，慢点骑～','刹车也要记得签到，安全第一！','图书馆时间很充裕，慢慢来不着急。']
function wallHit(){
 if(phase!=='ride'||wallLock>0)return
 warnings++;wallLock=2.4;scrapeT=0
 ride.v*=-.18;ride.impactV=0;ride.blocked=false;ride.scraped=0
 let i=Math.floor(Math.random()*wallLines.length)
 if(i===lastLine)i=(i+1)%wallLines.length
 lastLine=i
 snd.bell()
 toast(wallLines[i],2.0)
}
function crash(kind,n){
 if(phase!=='red'&&phase!=='ride')return
 phase='crash';crashKind=kind;crashT=CRASH_T;snd.game('crash',{kind})
 ride.v=0;ctx.setRun(false);el.boost.classList.remove('on')
 stick.active=false;stick.x=stick.y=0;stick.id=null
 $('#gh-warn').classList.remove('show')
 document.body.classList.add('crashing')
 $('#gh-crash').hidden=false
 if(kind==='bike'&&n){launch(n);toast('请不要攻击同学',1.3)}
 else toast(kind==='bike'?'请不要攻击同学':kind==='wall'?'护栏表示自己很无辜':'同学，图书馆在另一边',1.1)
}
function animateCrash(dt){
 crashT-=dt
 const k=clamp(1-crashT/CRASH_T,0,1)
 if(bike){bike.group.rotation.z=-k*1.22;cam.rotation.z=-k*.77;cam.position.y=ride.y+1.513-.46*k}
 updateFly(dt)
 if(crashT<=0){phase='ride';end(false,'crash')}
}
 // ---- 每帧 ----
 function tick(dt){
  if(!active||paused||phase==='loading'||phase==='over')return
  dt=Math.min(dt,.09)
  if(phase==='red'){const now=performance.now();red-=(now-redAt)*.001;redAt=now}
  snd.gameTick(dt,{phase,red,left,off:false})
  if(phase==='crash'){animateCrash(dt);return}
  const [px,pz]=pos()
  const dx=px-prev[0],dz=pz-prev[1],step=Math.hypot(dx,dz)
  if(step<12)travel+=step   // 调试瞬移不计入里程
  prev=[px,pz]
  const curKmh=ride.on?Math.abs(ride.v)*3.6:(dt>0?(step/dt)*3.6:0)
  maxKmh=Math.max(maxKmh,curKmh)
  const loc=stopLocal(px,pz)
  if(phase==='red'){
   showCount(Math.max(0,Math.ceil(red)))
   el.lightSec.textContent=String(Math.max(0,Math.ceil(red)))
   if(loc.u>.45&&loc.u<12&&Math.abs(loc.v)<7.4){fail('violation');return}
   if(red<=0){green()}
  }else if(phase==='ride'){
   elapsed+=dt;left-=dt
   if(d2(px,pz,GOAL.x,GOAL.y)<GOAL_R){win();return}
   if(left<=0){fail('timeout');return}
  }
  // ---- 自由通行：已拆除清水路禁行边界与偏离路线判负，支持从校外/麓南/后湖/麓山南路自由绕行或下车步行 ----
  if(phase==='ride'){
   wallLock=Math.max(0,wallLock-dt)
   if(ride.on){
    const sp=Math.abs(ride.v),force=Math.max(sp,ride.impactV||0)
    for(const n of npc){
     n.hitCd=Math.max(0,n.hitCd-dt)
     if(!n.group.visible||n.done||n.hitCd>0)continue
     if(d2(px,pz,n.x,n.z)<1.05){
      n.hitCd=1.1
      if(force>4.5){ride.v*=.3;toast('擦碰到同行骑手 · 请注意礼让减速',1.4);snd.bell()}
      else{ride.v*=.55;toast('擦碰到同行车辆 · 减速慢行',1.1)}
     }
    }
    if(!wallLock&&ride.blocked&&force>5.8){wallHit()}
   }
   // 仅在偏离推荐路线较远时显示温和方向提示，绝不强行判负
   const cur0=progressOf(px,pz)
   offT=cur0.off>45?Math.min(2,offT+dt):Math.max(0,offT-dt*2)
   $('#gh-warn').classList.toggle('show',offT>.6)
  }
  if(toastT>0){toastT-=dt;if(toastT<=0)el.toast.classList.remove('show')}
  if(goHide>0){goHide-=dt;if(goHide<=0)el.light.classList.add('hide')}
  // NPC：红灯时原地等候，绿灯后按各自速度沿路线前进
  const moving=phase==='ride',routeS=progressOf(px,pz).s
  for(const n of npc){
   if(moving&&!n.done){
    if(n.delay>0){n.delay-=dt;continue}
    n.acc=Math.min(1,n.acc+dt*1.15)
    // Keep the group near the rider, with real gaps after the two queues merge.
    const pace=clamp(n.speed+.06*(routeS-n.s),6.2,11.5)
    let step=pace*n.acc*dt
    for(const lead of npc){
     if(lead.done||lead.v*n.v<0||lead.s<=n.s||n.s<190)continue
     step=Math.min(step,Math.max(0,lead.s-n.s-3.7))
    }
    n.s+=step
    if(n.s>TRACK.length-6){n.done=true;n.group.visible=false;continue}
    placeNPC(n,step)
   }else if(!moving)n.group.visible=true
  }
  const cur=progressOf(px,pz)
  const kmh=String(Math.round(curKmh))
  if(el.kmh.textContent!==kmh)el.kmh.textContent=kmh
  // HUD 节流刷新
  hudT+=dt
  if(hudT>.07){
   hudT=0

   if(phase==='ride'){
    el.clock.textContent=fmt(left)
    el.timer.classList.toggle('warn',left<60)
    el.timebar.style.setProperty('--w',(left/LIMIT*100).toFixed(1)+'%')
   }
   const directDist=Math.round(d2(px,pz,GOAL.x,GOAL.y))
   el.dist.textContent='距图书馆 '+(cur.off>45?directDist:Math.round(Math.max(0,TRACK.length-cur.s)))+' m'
   const next=cur.off>45?[0,'自由绕行前往图书馆']:(LANDMARKS.find(l=>l[0]>cur.s+8)||LANDMARKS.at(-1))
   el.navName.textContent=next[1]
   const upcoming=TRACK.angle(cur.s+26)-TRACK.angle(cur.s+2)
   const bend=Math.atan2(Math.sin(upcoming),Math.cos(upcoming))
   $('#gh-turn').textContent=!ride.on?'步行模式（靠近车按 F 上车）':cur.off>45?'自由选路中':cur.s>1848?'前方到达':Math.abs(bend)>.26?(bend>0?'前方左转':'前方右转'):'沿路直行'
   $('#gh-progress').style.transform='scaleX('+clamp((cur.s-START_D)/(TRACK.length-GOAL_R-START_D),0,1)+')'
   $('#gh-progress').parentElement.setAttribute('aria-valuenow',String(Math.floor(100*clamp((cur.s-START_D)/(TRACK.length-GOAL_R-START_D),0,1))))
  }
 }
 // ---- 触摸摇杆 ----
 function bindStick(){
  let id=null
  const update=e=>{
   const r=el.stick.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2
   let x=e.clientX-cx,y=e.clientY-cy,R=r.width*.315,L=Math.hypot(x,y)
   if(L>R){x*=R/L;y*=R/L}
   el.knob.style.transform='translate(calc(-50% + '+x.toFixed(1)+'px), calc(-50% + '+y.toFixed(1)+'px))'
   const nx=x/R,ny=y/R
   if(Math.hypot(nx,ny)<.14){stick.x=0;stick.y=0}else{stick.x=nx;stick.y=ny}
   stick.active=stick.id!==null
  }
  const show=()=>{stick.active=false;stick.x=0;stick.y=0;stick.id=null;id=null;el.knob.style.transform='translate(-50%,-50%)'}
  el.stick.addEventListener('pointerdown',e=>{
   e.preventDefault();id=e.pointerId;stick.id=e.pointerId
   try{el.stick.setPointerCapture(e.pointerId)}catch(_){}
   update(e)
  })
  el.stick.addEventListener('pointermove',e=>{if(e.pointerId===id){e.preventDefault();update(e)}})
  for(const k of ['pointerup','pointercancel','lostpointercapture'])el.stick.addEventListener(k,e=>{if(e.pointerId===id||k==='lostpointercapture')show()})
 }
 bindStick()
 el.skip.onclick=()=>{if(phase==='loading')enter()}
 $('#gr-retry').onclick=()=>{result.hidden=true;phase='idle';enter()}
 $('#gr-exit').onclick=()=>quit()
 function quit(){
  clearTimeout(autoStart)
  if(!active)return
  clearInterval(loader)
  paused=false;$('#gh-menu').hidden=true;active=false;phase='idle';snd.game('quit')
  splash.hidden=true;hud.hidden=true;result.hidden=true
  document.body.classList.remove('game')
  $('#game').classList.remove('on')
  el.toast.classList.remove('show');el.skip.classList.remove('show')
  showWorld(false)
  if(rig)rig.visible=false
  ctx.setRun(false);stick.active=false;stick.x=stick.y=0;stick.id=null
  ctx.stopAll();ctx.reset()
  if(wasPhone)ctx.resumePhone()
  wasPhone=false
 }
 function pause(v=!paused){
  if(phase!=='red'&&phase!=='ride')return
  redAt=performance.now();paused=v;ctx.release();$('#gh-menu').hidden=!v
  $('#gh-pause').textContent=v?'继续':'暂停'
 }
 function steer(x,z,heading,v,dt){
  if(!assist||phase!=='ride'||v<.25)return 0
  const here=progressOf(x,z)
  if(here.off>6.8)return 0
  const p=TRACK.point(here.s+clamp(v*.58,3.1,7.4))
  const wanted=Math.atan2(x-p.x,z-p.y)-heading
  return clamp(Math.atan2(Math.sin(wanted),Math.cos(wanted))*(1-Math.exp(-dt*5.4)),-dt*1.18,dt*1.18)
 }
 $('#gh-pause').onclick=()=>pause()
 $('#gh-resume').onclick=()=>pause(false)
 $('#gh-quit').onclick=()=>quit()
 $('#gh-assist').onclick=()=>{
  assist=!assist;$('#gh-assist').textContent=assist?'弯道辅助 · 开':'弯道辅助 · 关'
  $('#gh-assist').setAttribute('aria-pressed',String(assist))
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)pause(true)})
 // ---- 调试接口（?debug） ----
 function debug(){
  const [px,pz]=pos()
  return {active,phase,paused,assist,red:+red.toFixed(2),left:+left.toFixed(2),elapsed:+elapsed.toFixed(2),
   reason,s:+progressOf(px,pz).s.toFixed(1),off:+progressOf(px,pz).off.toFixed(1),
   stop:+stopLocal(px,pz).u.toFixed(2),travel:+travel.toFixed(1),maxKmh:+maxKmh.toFixed(1),
   x:+px.toFixed(2),z:+pz.toFixed(2),v:+ride.v.toFixed(2),riding:!!ride.on,
   npc:npc.filter(n=>n.group.visible).length,
   rig:!!rig&&rig.visible,signal:!!signal&&signal.group.visible,green:!!signal&&signal.green.m.visible,
   splash:!splash.hidden,hud:!hud.hidden,result:!result.hidden,cls:document.body.className,
   warnings,wallLock,leaders:npc.map(n=>Math.round(n.s)),crashKind,offT:+offT.toFixed(2),impact:+(ride.impactV||0).toFixed(1),blocked:!!ride.blocked,
   flying:npc.filter(n=>n.fly).length,stars:!!stars&&stars.group.visible,
   toast:el.toast.textContent,title:el.title.textContent,tag:el.tag.textContent}
 }
 function cmd(c,v){
  if(c==='open')return open()
  if(c==='green'){if(phase==='red'){red=.001;green()};return debug()}
  if(c==='quit')return quit(),debug()
  if(c==='timeout'){left=.05;return debug()}
  if(c==='warp'){const p=TRACK.point(TRACK.length-14);ride.x=p.x;ride.z=p.y;bike.x=p.x;bike.z=p.y;return debug()}
  if(c==='cross'){const p=TRACK.point(STOP_D+5);ride.x=p.x;ride.z=p.y;bike.x=p.x;bike.z=p.y;return debug()}
  if(c==='crossroad'){const p=TRACK.point(216);ride.x=p.x;ride.z=p.y;bike.x=p.x;bike.z=p.y;ride.v=6;return debug()}
  if(c==='red'){red=v??RED_SEC;return debug()}
  if(c==='limit'){LIMIT=v;left=v;return debug()}
  // 碰撞调试：把玩家挪到同行骑手旁 / 模拟高速撞停 / 制造长时间偏离路线
  if(c==='hitbike'){
   const n=npc.find(q=>q.group.visible&&!q.done)
   if(n){ride.x=n.x;ride.z=n.z+.5;bike.x=ride.x;bike.z=ride.z;ride.v=7;ride.impactV=7}
   return debug()
  }
  if(c==='hitwall'){wallHit();return debug()}   // 撞停状态由 tickRide 每帧覆写，直接注入撞击结果
  if(c==='offroad'){
   const cur=progressOf(ride.x,ride.z),k=dirAt(cur.s),p=TRACK.point(cur.s)
   ride.x=p.x+k.n[0]*20;ride.z=p.y+k.n[1]*20;bike.x=ride.x;bike.z=ride.z
   offT=.8
   return debug()
  }
  if(c==='crash'){if(v==='wall')wallHit();else crash(v||'bike');return debug()}
  if(c==='nogo'){
   const cur=progressOf(ride.x,ride.z),k=dirAt(cur.s),p=TRACK.point(cur.s)
   ride.x=p.x-k.f[0]*25;ride.z=p.y-k.f[1]*25
   bike.x=ride.x;bike.z=ride.z
   return debug()
  }
  return debug()
 }
 return {pause,steer,get paused(){return paused},get active(){return active},get phase(){return phase},open,enter,quit,tick,debug,cmd,
  cap(boost){return boost?12.5:8.33},speedOf(){return Math.abs(ride.v)*3.6}}
}
