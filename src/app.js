import {createNotebook} from './worldGuide.js'
import {scenicCamera,requestedView3D,views3D} from './worldViews.js'
import {createFieldBook} from './fieldBook.js'
import {world,worldWater,worldObstacle,ground} from './worldGround.js'
import {worldLayer} from './scene.js'
import {cast} from './cast.js'
import {drive} from './drive.js'
import {grip,pullBrake} from './cockpit.js'
import {player} from './player.js'
import {deck,floor} from './level.js'
import {parked,collideTraffic,reactTraffic,findHijackScooter,stealTrafficScooter,setTrafficObserver} from './traffic.js'
import {collideWalkers,reactWalker,setWalkerObserver} from './walkers.js'
import {T,area,exp,scene,cam,ctrl,draw,$,V,resize,render,light,shadows,load} from './scene.js'
import basePlaces from './places.js'
const places=[...basePlaces,...exp.places]
import {performanceMode} from './scene.js'
import {textbook} from './study.js'
import {tapMirror,mirrorState,makeScooter,makeBay,setScooterGlow,updateDial} from './scooter.js'
import {createGame} from './game.js'
import {createSecurity} from './security.js'
import {createCrossroads} from './crossroads.js'
import {createStory,CHAPTERS} from './story.js'
import {createCampusLife} from './campuslife.js'
import snd from './audio.js'
const icons={
home:'M3 11 12 3l9 8M5 10v11h5v-7h4v7h5V10',focus:'M3 9V4h5m8 0h5v5m0 6v5h-5M8 20H3v-5m4-3 5-4 5 4-5 4Z',
full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
tag:'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
eve:'M2 17h20M5 20h14M6 15a6 6 0 0 1 12 0M12 3v3m-7 1L3 5m16 2 2-2',plus:'M12 4v16M4 12h16',minus:'M4 12h16',
map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15m6 3V6',
walk:'M15 4a1.6 1.6 0 1 1-3.2 0A1.6 1.6 0 1 1 15 4M5 21l4-4 2-6 2-4-5 2-2 4m7-6 2 5 4 1m-9 1 5 2 2 6',
list:'M15.5 15.5 21 21M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',tour:'M5 3.5 20 12 5 20.5Z',stop:'M5 5h14v14H5Z',
info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.5',close:'M6 6l12 12M6 18 18 6',arrow:'M9 6l6 6-6 6',life:'M12 3 4.5 6.2v5.4c0 5 3.2 8.7 7.5 10.4 4.3-1.7 7.5-5.4 7.5-10.4V6.2L12 3Zm-2.6 9.3 1.9 1.9 3.6-3.9',game:'M6.5 7.5h11a3.6 3.6 0 0 1 3.5 3.4l.8 5.7a2.3 2.3 0 0 1-4.2 1.7L16.2 16H7.8l-1.4 2.3a2.3 2.3 0 0 1-4.2-1.7l.8-5.7a3.6 3.6 0 0 1 3.5-3.4ZM7 10v4M5 12h4M16.4 11h.01M18.6 13h.01',phone:'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm2.5 16.5h3',gyro:'M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6M18 2.5v4.5h-4.5M6 21.5V17h4.5',run:'M13.5 4.2a1.9 1.9 0 1 0 0 .02M8.6 21l2.4-5.4 2.9-2-1.6-4.4 3.2-2.8 2.7 3.1 3.1.7M8.6 12.4l1.9-4.4 3.2-1.2',exit:'M10 4H5v16h5M14.5 8l4 4-4 4M18.5 12H9'}
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[i]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(b=>b.innerHTML=icon(b.dataset.i)+b.innerHTML)
const card=$('#card'),drawer=$('#drawer'),hint=$('#hint'),canvas=draw.domElement,mini=$('#map'),ctx=mini.getContext('2d')
let lensMode=null,notebook=null
let fieldBook=null
let heldPin=null,preferredPin=-1
const pins=places.map(([name],i)=>{
 const p=document.createElement('button');p.textContent=name;p.className='pin';p.onpointerdown=e=>{if(e.button===0){heldPin=p;p.setPointerCapture(e.pointerId)}}
 p.onlostpointercapture=p.onpointercancel=()=>{heldPin=null;dirty=true}
 p.onclick=()=>{heldPin=null;go(i)};$('#marks').append(p);return p
})
const on=(id,b)=>$(id).classList.toggle('on',b)
let mode='core',show=true,eve=false,walk=false,current=-1,tour=false,stopAt=0,flight=null,dirty=true,yaw=0,pitch=0,last=0,shad=0
let keys={},down=null,meters=0,activeView=-1,lookId=null
let phone=false,phoneRun=false,rotOk=false,wakeLock=null
let ride={on:false,bike:null,v:0,lean:0,look:0,steer:0,prevFov:68,x:0,z:0,y:0,lookAt:0},rideHeading=0,nearBike=null,nearQuiet=false,lastKmh=-1
const RIDE_FOV=72
const stick={active:false,x:0,y:0,id:null}
const d2=(x,z,X,Z)=>Math.hypot(x-X,z-Z)
function contains(x,z,poly){
 let inside=false
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  let [a,b]=poly[i],[u,v]=poly[j]
  if((b>z)!=(v>z)&&x<a+(u-a)*(z-b)/(v-b))inside=!inside
 }
 return inside
}
const inside=(x,z,list)=>list.some(p=>contains(x,z,p))
// Coarse spatial index shared by walking and riding.
const buckets=new Map(),cellKey=(x,z)=>Math.floor(x/16)*10000+Math.floor(z/16)
function record(p,kind,data,r=0){
 const xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
 const left=Math.floor((Math.min(...xs)-r)/16),right=Math.floor((Math.max(...xs)+r)/16)
 const top=Math.floor((Math.min(...zs)-r)/16),bottom=Math.floor((Math.max(...zs)+r)/16)
 for(let i=left;i<=right;i++)for(let j=top;j<=bottom;j++){
  const key=i*10000+j
  if(!buckets.has(key))buckets.set(key,{walls:[],trunks:[],solids:[]})
  buckets.get(key)[kind].push(data)
 }
}
const expWaters=exp.waters.map(w=>{
 const xs=w.p.map(q=>q[0]),zs=w.p.map(q=>q[1])
 return {p:w.p,x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs)}
})
const inExpWater=(x,z)=>expWaters.some(w=>x>=w.x0&&x<=w.x1&&z>=w.z0&&z<=w.z1&&contains(x,z,w.p))
const inBounds=(x,z)=>x>=exp.bounds[0]&&x<=exp.bounds[1]&&z>=exp.bounds[2]&&z<=exp.bounds[3]
function hitsSolid(x,z,s){
 if(Array.isArray(s))return contains(x,z,s)
 return contains(x,z,s.p)&&(!s.o||!s.o.some(h=>contains(x,z,h)))
}
if(!world){
for(const p of area.trees)record([p],'trunks',p,.43)
for(const p of exp.trees)record([p],'trunks',p,.43)
for(const [p] of area.blocks)record(p,'solids',p)
for(const b of exp.buildings)record(b.p,'solids',b.o?{p:b.p,o:b.o}:b.p)
for(const p of area.fences)record([p.slice(0,2),p.slice(2)],'walls',p,.22)
}
const empty={walls:[],trunks:[],solids:[]}
function valid(x,z,eye=10000){
 const local=buckets.get(cellKey(x,z))||empty
 const bridge=deck(x,z)
 if((!world&&bridge?.edge)||parked(x,z))return false
 for(const b of bikes){
  if(b.ridden||b.group?.visible===false)continue
  const u=x-b.x,v=z-b.z
  if(Math.abs(u*Math.cos(b.yaw)-v*Math.sin(b.yaw))<.44&&Math.abs(-u*Math.sin(b.yaw)-v*Math.cos(b.yaw))<.98)return false
 }
 if(world)return inBounds(x,z)&&!worldObstacle(x,z,.3,eye)&&!worldWater(x,z)&&!fieldBook?.blocks(x,z)
 for(const [a,b,c,d] of local.walls){
  if(x<Math.min(a,c)-.21||x>Math.max(a,c)+.21||z<Math.min(b,d)-.21||z>Math.max(b,d)+.21)continue
  const dx=c-a,dz=d-b,t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
  if((x-a-t*dx)**2+(z-b-t*dz)**2<.21**2)return false
 }
 if(x>664.5&&x<726&&z>300.83&&z<305.53) return true
 if(x>656&&x<659.6&&z>249&&z<253.5)return false
 if(x>668.98&&x<671.02&&z>261.78&&z<302&&Math.abs((z-262.6)/6.4-Math.round((z-262.6)/6.4))<.106)return false
 if(x>654&&x<658.5&&z<253&&z>247||x>655.7&&x<659.2&&z>183&&z<251)return false
 if(x>-76.9&&x<-57&&z< -246.35&&z> -263.3&&[-72,-67,-62].some(a=>Math.abs(a-x)<.24))return false
 if(x>-77.24&&x<-56.76&&z< -246.35&&z> -263.3&&(x< -76.75||x> -57.25))return false
 if(x>374&&x<425&&z>208&&z<314&&[387,423].some(a=>Math.abs(a-x)<.58&&[222,238,254,286,302].some(b=>Math.abs(z-b)<.57)))return false
 if(x>655.25&&x<657&&Math.abs(z-209.4)<16)return false
 if(local.trunks.some(([a,b])=>Math.abs(a-x)<.42&&Math.abs(b-z)<.42))return false
 return inBounds(x,z)&&(bridge||(!inside(x,z,area.lake)&&!inExpWater(x,z))||inside(x,z,area.islands)||inside(x,z,area.bridges))&&!local.solids.some(s=>hitsSolid(x,z,s))
}
function near(x,z){
 for(let d=0;d<=135;d+=2)for(let j=0;j<32;j++){
  const a=x+d*Math.cos(j*.19635),b=z+d*Math.sin(j*.19635)
  if(valid(a,b))return V(a,1.68+floor(a,b),b)
 }
 return V(609,2.2,214)
}
// ================= 共享电单车（14 个跨校区固定取车点：潇湘 + 麓南 + 后湖 + 岳麓山校本部 + 麓山南路） =================
const STATIONS=[
 ['图书馆前坪',610,211,608,242],
 ['中南讲堂西侧',636,296,644,330],
 ['数统院西口',816,586,786,586],
 ['新食堂',204,342,234,342],
 ['教学楼 B座 · B座食堂',452,242,422,242],
 ['南门内广场',527,590,527,560],
 ['麓南 · 二食堂前',-180,-780,-155,-780],
 ['麓南 · 七食堂广场',50,-790,20,-790],
 ['后湖 · 艺术园南岸',615,-510,615,-480],
 ['后湖 · 德智食堂前',175,-1315,175,-1285],
 ['岳麓山 · 校本部牌楼',-475,-1372,-504,-1400],
 ['岳麓山 · 本部图书馆',-530,-1930,-579,-1976],
 ['岳麓山 · 和平民主楼',-600,-2075,-602,-2128],
 ['麓山南路 · 阜埠河站',990,-1560,1020,-1588],
]
const bikes=STATIONS.map(([name,x,z,tx,tz],i)=>{
 const yaw=Math.atan2(-(tx-x),-(tz-z)),gy=floor(x,z)
 const s=makeScooter()
 s.group.position.set(x,gy,z);s.group.rotation.set(0,yaw,0,'YXZ');scene.add(s.group)
 scene.add(makeBay(x,z,yaw+Math.PI,gy))
 s.pool.position.set(x-Math.sin(yaw)*4.0,gy+.04,z-Math.cos(yaw)*4.0);s.pool.rotation.set(-Math.PI/2,yaw,0,'YXZ');scene.add(s.pool)
 const b={id:i,name,x,z,yaw,group:s.group,steer:s.steer,fw:s.fw,rw:s.rw,basketHelmet:s.basketHelmet,pool:s.pool,ridden:false,battery:100}
 s.group.userData.bike=b
 return b
})
let bonus=null,lastSplash=-Infinity
function blockedWater(x,z,dx,dz){
 const now=performance.now()
 if(now-lastSplash<3000||game.active)return
 const l=Math.hypot(dx,dz)
 if(!l)return
 for(const step of [0,.32,.7]){
  const u=x+step*dx/l,v=z+step*dz/l
  if(deck(u,v)||inside(u,v,area.bridges)||inside(u,v,area.islands))continue
  if(world?worldWater(u,v):inside(u,v,area.lake)||inExpWater(u,v)){
   lastSplash=now;notice('同学，请不要随地洗澡',2250);return
  }
 }
}
function callBike(){
 if(!walk)startWalk()
 const p=cam.position,h=floor(p.x,p.z)
 for(const offset of [0,.28,-.28,.55,-.55,.86,-.86,1.12,-1.12]){
  const a=yaw+offset,dx=-Math.sin(a),dz=-Math.cos(a)
  for(const d of [2.32,2.8,1.78]){
   const x=p.x+dx*d,z=p.z+dz*d,y=floor(x,z)
   let free=true
   for(let i=.12;i<d+.91&&free;i+=.16){
    for(const j of i<d-.95?[0]:[-.4,0,.4]){
     const u=p.x+dx*i+dz*j,v=p.z+dz*i-dx*j
     if(!valid(u,v)||Math.abs(floor(u,v)-h)>.26){free=false;break}
    }
   }
   if(!free)continue
   if(!bonus){
    const s=makeScooter()
    bonus={...s,id:bikes.length,name:'神秘电动车',ridden:false,battery:100}
    s.group.userData.bike=bonus;scene.add(s.group,s.pool);bikes.push(bonus)
   }
   Object.assign(bonus,{x,z,yaw:a,ridden:false})
   bonus.group.position.set(x,y,z);bonus.group.rotation.set(0,a,0,'YXZ')
   bonus.pool.visible=false
   yaw=a;pitch=-.28;nearBike=bonus;nearQuiet=true;refreshRideUI()
   dirty=true;setShadow();snd.bell()
   notice(phone||isTouchDevice?'电动车已送达，点「骑上电动车」':'电动车已送达，按 F 上车',3000)
   return true
  }
 }
 return false
}
let blink=false,showBook=false,book=null
function updateBook(){
 if(!book)return
 book.visible=showBook&&walk&&!ride.on&&!play.active&&!game.active
 if(book.visible)book.pose(cam,meters)
}
function pickMeshes(){
 const expGrp=scene.getObjectByName('中南大学 · 麓南与后湖扩展片区')
 const base=scene.children.filter(o=>o.visible&&o.isMesh&&!o.isInstancedMesh&&(o.name||o.isReflector))
 return expGrp?base.concat(expGrp.children.filter(o=>o.visible&&o.isMesh)):base
}
function teleport(){
 const hit=ray.intersectObjects(pickMeshes(),false)[0]
 if(!hit||hit.distance>3000){notice('请点击视野内的地面',1600);return}
 const {x,z}=hit.point
 if((hit.object.isReflector||hit.object.name==='后湖与麓南水系')&&!deck(x,z)){notice('同学，请不要随地洗澡',1900);return}
 // A facade or tree should land the visitor on the nearest clear patch on the visible side.
 const towards=Math.atan2(cam.position.x-x,cam.position.z-z)
 const clearance=Math.abs(hit.face?.normal.y??1)<.65?2.8:0
 for(let r=clearance;r<=clearance+5;r+=.35)for(let i=0;i<(r?16:1);i++){
  const a=towards+Math.PI/8*(i%2?1:-1)*Math.ceil(i/2)
  const u=x+r*Math.sin(a),v=z+r*Math.cos(a)
  if(!valid(u,v)||!valid(u+.32,v)||!valid(u-.32,v)||!valid(u,v+.32)||!valid(u,v-.32))continue
  cam.position.set(u,floor(u,v)+1.68,v);keys={};stickReset()
  pitch=T.MathUtils.clamp(pitch,-.23,.08);nearQuiet=false
  setShadow();updateNearBike();dirty=true;snd.whoosh();return
 }
 notice('这里站不住，试试旁边的空地',1900)
}
const exchange=$('#exchange'),code=$('#voucher')
for(const id of ['#redeem','#ph-redeem'])$(id).onclick=()=>{
 if(ride.on){notice('先下车，再召唤电动车',2200);return}
 keys={};stickReset();down=null;lookId=null;stopTour()
 code.value='';$('#code-note').textContent='';exchange.showModal();code.focus()
}
$('#code-close').onclick=()=>exchange.close()
$('#code-form').onsubmit=e=>{
 e.preventDefault()
 const key=code.value.trim().toUpperCase()
 if(key==='LOVECSU'||key==='AK47'){
  if(!walk)startWalk()
  if(key==='LOVECSU'){
   blink=!blink
   notice(blink?'瞬移已开启 · 点击可见地面，再次兑换关闭':'瞬移已关闭',3500)
  }else{
   if(!book){book=textbook();cam.add(book);if(!cam.parent)scene.add(cam)}
   showBook=!showBook;updateBook()
   notice(showBook?'获得《数学分析》上册 · 再次兑换收起':'已收起《数学分析》',3000)
  }
  exchange.close();dirty=true;return
 }
 if(key==='AEZAKMI'||key==='LEAVEMEALONE'){
  security.clearWanted('作弊码生效 · 校园通缉星级已清零，保卫处收队！')
  exchange.close();return
 }
 if(key==='HESOYAM'){
  life.addMoney(100,'神秘补助','HESOYAM · 生活费 +¥100 与车辆满电')
  for(const b of bikes)b.battery=100
  snd.cash(true)
  notice('HESOYAM 生效：校园卡 +¥100，全部电单车满电！',3800)
  exchange.close();return
 }
 if(key==='TURBO'){
  turboBike=!turboBike
  snd.bell()
  notice(turboBike?'TURBO 极速模式已开启 · Shift 加速可达 55 km/h（注意车流碰撞！）':'TURBO 极速模式已关闭',4000)
  exchange.close();return
 }
 if(key!=='PANZER'){$('#code-note').textContent='兑换码不对，再试试？';code.select();return}
 if(bonus)bonus.ridden=true
 const ok=callBike()
 if(bonus)bonus.ridden=false
 if(ok)exchange.close()
 else $('#code-note').textContent='前面太挤了，换个空地再试。'
}
// 等比 1:1 映射全大中南（潇湘 + 麓南 + 后湖 + 岳麓山校区全境 + 麓山南路）到 354×280 小地图
function mapPoint(x,z){return [(x+1400)*.0765+64.5,(z+2700)*.0765+8.4]}
// 离屏缓存静态小地图（一次绘制缓存，零每帧重绘开销）
const mapBg=document.createElement('canvas');mapBg.width=354;mapBg.height=280
{
 const bg=mapBg.getContext('2d')
 const poly=(p,c)=>{bg.fillStyle=c;bg.beginPath();for(let [x,z] of p)bg.lineTo(...mapPoint(x,z));bg.closePath();bg.fill()}
 bg.fillStyle='#dde6dc';bg.fillRect(0,0,354,280)
 // 岳麓山山麓阴影区（左上）
 bg.fillStyle='#c1d3ba';bg.beginPath();bg.moveTo(0,0);bg.lineTo(135,0);bg.lineTo(75,160);bg.lineTo(0,180);bg.closePath();bg.fill()
 if(exp.zones.yuelushan)poly(exp.zones.yuelushan,'#b9d2af')
 if(exp.zones.houhu)poly(exp.zones.houhu,'#cadbd0')
 if(exp.zones.lunan)poly(exp.zones.lunan,'#c2d8b4')
 poly(area.zone,'#d2dbcf');poly(area.site,'#b5cd9c')
 if(exp.pitches)exp.pitches.forEach(pt=>poly(pt.p,'#c8846d'))
 bg.strokeStyle='#f3efe4';bg.lineCap='round';bg.lineJoin='round'
 for(const rd of exp.roads){
  if(rd.t!=='primary'&&rd.t!=='secondary'&&rd.t!=='tertiary')continue
  bg.lineWidth=rd.t==='primary'?2.1:1.3
  bg.beginPath()
  rd.p.forEach(([x,z],idx)=>{const [mx,mz]=mapPoint(x,z);idx?bg.lineTo(mx,mz):bg.moveTo(mx,mz)})
  bg.stroke()
 }
 if(world){
  for(const ring of world.nav.regions)poly(ring,'#bcd3b5')
  for(const [line,width] of world.nav.roads){bg.lineWidth=Math.max(.46,width*.0765);bg.beginPath();for(const p of line)bg.lineTo(...mapPoint(...p));bg.stroke()}
  for(const [p] of world.nav.water)poly(p,'#65b1ba')
  for(const [p] of world.nav.blocks)poly(p,'#496d63')
 }else{
 exp.waters.forEach(w=>poly(w.p,'#65b1ba'))
 area.lake.forEach(p=>poly(p,'#65b1ba'))
 exp.buildings.forEach(b=>poly(b.p,b.k===0?'#9e5b4b':b.z==='o'?'#879c95':'#5d8378'))
 area.blocks.forEach(([p])=>poly(p,'#496d63'))
 }
 bg.font='bold 9.5px "Microsoft YaHei",sans-serif';bg.textAlign='center';bg.fillStyle='#1b453ecc'
 for(const [label,lx,lz] of [['潇湘校区',560,290],['麓南校区',-130,-840],['后湖',615,-980],['岳麓山校本部',-740,-2060],['麓山南路',460,-1820]]){
  const [mx,mz]=mapPoint(lx,lz);bg.fillText(label,mx,mz)
 }
}
let lastMapAt=0
function mapDraw(force=false){
 const now=performance.now()
 if(!force&&walk&&now-lastMapAt<85)return
 lastMapAt=now
 ctx.clearRect(0,0,354,280)
 ctx.drawImage(mapBg,0,0)
 fieldBook?.map(ctx,mapPoint)
 ctx.fillStyle='#e28c32'
 for(const b of bikes){if(b.ridden)continue;const [bx,bz]=mapPoint(b.x,b.z);ctx.beginPath();ctx.arc(bx,bz,5,0,6.283);ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle='#fffdf5';ctx.stroke()}
 if(security&&!game?.active&&!play?.active){
  for(const g of security.getMapMarkers()){
   const [cx,cz]=mapPoint(g.x,g.z)
   ctx.beginPath();ctx.arc(cx,cz,g.chasing?6.5:4.5,0,6.283)
   ctx.fillStyle=g.chasing?(Math.floor(now/220)%2?'#e8382c':'#2d7ef7'):'#2b6296'
   ctx.fill();ctx.lineWidth=1.6;ctx.strokeStyle='#ffffff';ctx.stroke()
  }
  for(const m of crossroads.getMapMarkers()){
   const [mx,mz]=mapPoint(m.x,m.z)
   ctx.beginPath();ctx.arc(mx,mz,m.chasing?6.5:4.2,0,6.283)
   ctx.fillStyle=m.chasing?(Math.floor(now/200)%2?'#ff3b30':'#2b8bff'):m.state==='red'?'#e6463a':m.state==='yellow'?'#f0b83a':'#2bc47d'
   ctx.fill();ctx.lineWidth=m.duty?1.8:1.2;ctx.strokeStyle=m.duty?'#d6f74f':'#ffffff';ctx.stroke()
  }
  const sh=story?.active?story.getHUDState(walk?cam.position.x:ctrl.target.x,walk?cam.position.z:ctrl.target.z,yaw):null
  if(sh&&sh.kind!=='helmet'&&sh.kind!=='evade'){
   const [px0,pz0]=mapPoint(...(walk?[cam.position.x,cam.position.z]:[ctrl.target.x,ctrl.target.z]))
   const [tx,tz]=mapPoint(sh.x,sh.z)
   ctx.save()
   ctx.setLineDash([4,3]);ctx.lineWidth=2.2;ctx.strokeStyle='#e5a938'
   ctx.beginPath();ctx.moveTo(px0,pz0);ctx.lineTo(tx,tz);ctx.stroke()
   if(sh.nextX!=null){
    const [nx,nz]=mapPoint(sh.nextX,sh.nextZ)
    ctx.strokeStyle='#e5a93877';ctx.lineWidth=1.5
    ctx.beginPath();ctx.moveTo(tx,tz);ctx.lineTo(nx,nz);ctx.stroke()
   }
   ctx.restore()
   ctx.beginPath();ctx.arc(tx,tz,7.2,0,6.283)
   ctx.fillStyle=sh.kind==='speed'?'#e67b2e':'#f0be4a'
   ctx.fill();ctx.lineWidth=2.2;ctx.strokeStyle='#fffdf5';ctx.stroke()
  }else{
   const tk=life?.getTask()
   if(tk){
    const [tx,tz]=mapPoint(tk.x,tk.z)
    ctx.beginPath();ctx.arc(tx,tz,6.5,0,6.283)
    ctx.fillStyle=tk.kind==='errand'?'#e8b84b':tk.kind==='speed'?'#d97f36':'#2cb57c'
    ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fffdf5';ctx.stroke()
   }
  }
 }
 const [x,z]=mapPoint(...(walk?[cam.position.x,cam.position.z]:[ctrl.target.x,ctrl.target.z]))
 ctx.save();ctx.translate(x,z);ctx.rotate(walk?-yaw:-ctrl.getAzimuthalAngle())
 ctx.fillStyle='#1c595340';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,44,-2.13,-1.01);ctx.fill()
 ctx.restore();ctx.strokeStyle='white';ctx.lineWidth=3;ctx.fillStyle='#e98538';ctx.beginPath();ctx.arc(x,z,7,0,Math.PI*2);ctx.fill();ctx.stroke()
}
function layout(){
 cam.updateMatrixWorld()
 if(walk){
  if(!$('#marks').hidden)$('#marks').hidden=true
  $('.north svg').style.transform='rotate('+yaw+'rad)'
  if(!phone&&!game?.active&&mini.offsetWidth)mapDraw()
  return
 }
 $('#marks').hidden=false
 const r=ctrl.getDistance(),small=innerWidth<680
 const used=[]
 for(const el of [card,drawer,$('#spots'),$('header'),$('#tools'),$('#life-pill'),$('#life-task'),$('#speed'),$('#hide'),$('.rail'),$('#dock'),$('#mapbox')])if(!el.hidden&&el.offsetWidth)used.push(el.getBoundingClientRect())
 for(const i of new Set([current,preferredPin,...places.map((_,i)=>i)])){
  if(i<0)continue
  let el=pins[i];if(heldPin===el){used.push(el.getBoundingClientRect());continue}
  el.hidden=true;el.classList.remove('selected')
  if(!show||walk||(current!==-1&&current!==i&&r<460))continue
  let [,x,z,h]=places[i],v=V(x,(i===34?7:h+5)+(world?ground(x,z):0),z).project(cam)
  if(v.z>1||v.z<0||Math.abs(v.x)>.96||Math.abs(v.y)>.95)continue
  let a=(1+v.x)*innerWidth/2,b=(1-v.y)*innerHeight/2-16,w=places[i][0].length*(small?11:13)+42
  const left=a-w/2,right=a+w/2,top=b-33,bottom=b+15
  if(left<7||right>innerWidth-7||top<7||bottom>innerHeight-24||used.some(q=>q.right+11>left&&q.left-11<right&&q.top-9<bottom&&q.bottom+9>top))continue
  used.push({left,right,top,bottom});el.style.left=a+'px';el.style.top=b+'px';el.hidden=false;el.classList.toggle('selected',i===current)
 }
 $('.north svg').style.transform='rotate('+(walk?yaw:ctrl.getAzimuthalAngle())+'rad)'
 mapDraw()
}
const home=()=>[V(529,7,298),V(-142,176,406).multiplyScalar(Math.max(1,.84/cam.aspect))]
function whole(){
 const portrait=cam.aspect<1.08
 const v=(portrait?V(.48,2.45,.66):V(-.55,2.25,1.02)).normalize()
 const right=V(v.z,0,-v.x).normalize(),up=v.clone().cross(right)
 const [x0,x1,z0,z1]=exp.bounds
 const pts=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(([x,z])=>V(x,0,z))
 let center=V(0,0,0)
 for(let axis of [right,up]){
  let dots=pts.map(p=>axis.dot(p))
  center.addScaledVector(axis,(Math.max(...dots)+Math.min(...dots))/2)
 }
 center.addScaledVector(v,-center.y/v.y)
 const d=Math.max(...pts.map(p=>{p.sub(center);return v.dot(p)+Math.max(Math.abs(right.dot(p))/.88/cam.aspect,Math.abs(up.dot(p))/.78)/Math.tan(41*Math.PI/360)}))
 return [center,v.multiplyScalar(d*.92)]
}
function fly(to,offset,duration=1120){
 const p=to.clone().add(offset)
 const arc=Math.min(250,p.distanceTo(cam.position)*.19)
 flight={to,p,from:ctrl.target.clone(),start:cam.position.clone(),t:performance.now(),duration,arc}
 if(!duration){cam.position.copy(p);ctrl.target.copy(to);ctrl.update();flight=null}
 else if(duration>=600)snd.whoosh()
 setShadow()
 dirty=true
}
const walkCenter=V()
function setShadow(){
 if(walk)walkCenter.copy(cam.position)
 let t=walk?cam.position:ctrl.target
 shadows(t.x,t.z,walk?(ride.on?150:105):ctrl.getDistance());shad=performance.now()
}
function stopTour(){
 tour=false;on('#tour',false);$('#tour').innerHTML=icon('tour')+'自动导览'
}
let hideTimer
function notice(t,delay=5100){
 clearTimeout(hideTimer);hint.textContent=t;hint.style.opacity=1
 if(delay)hideTimer=setTimeout(()=>hint.style.opacity=0,delay)
}
function selectView(index){
 activeView=index
 document.querySelectorAll('[data-v]').forEach(b=>b.classList.toggle('on',+b.dataset.v===index))
}
function exitWalk(reposition=true){
 if(ride.on)stopRide(true)
 selectView(-1)
 if(!walk){cam.fov=41;cam.updateProjectionMatrix();return}
 walk=false;keys={};down=null;lookId=null;stickReset();phoneRun=false;on('#run',false);stopGyro(true)
 ctrl.enabled=true;cam.fov=41;cam.near=.65;cam.updateProjectionMatrix()
 $('#pad').hidden=true;$('#walk').innerHTML=icon('walk')+'步行';on('#walk',false);hint.style.opacity=0
 nearBike=null;nearHijack=null;refreshRideUI();updateHeadPool();security?.resetAll();syncHelmetVisuals(false);updateLifeHUD()
 if(reposition)fly(V(cam.position.x,world?floor(cam.position.x,cam.position.z):0,cam.position.z),V(-78,118,149),0)
}
function closeDrawer(){drawer.hidden=true;on('#browse',false);dirty=true}
function base(modeIn,auto=false){
 exitWalk();if(!auto)stopTour()
 closeDrawer();card.hidden=true;current=-1;mode=modeIn
 on('#overview',mode==='all');on('#core',mode==='core');dirty=true
}
function reset(all=false){
 preferredPin=-1;base(all?'all':'core');fly(...(all?whole():home()));hint.style.opacity=0
}
let requestedView=-1
function go(i,auto=false,focus=-1){
 requestedView=focus
 base('pin',auto);current=i;preferredPin=i
 const [name,x,z,h,o,,type,desc]=places[i]
 card.hidden=false;$('#card small').textContent=type+'　/　'+String(i+1).padStart(2,'0');$('#card h2').textContent=name;$('#card p').textContent=desc
 hint.style.opacity=0;let v=V(...o).multiplyScalar(Math.min(1.7,Math.max(1,.84/cam.aspect)))
 let target=V(x,h*.45+(world?ground(x,z):0),z)
 if(i===34){
  const center=({33:690.9,32:713.74,34:704.62})[focus]??695.5
  const w=focus===33?20:focus>=0?13:53
  const d=Math.max(focus>=0?16:39,w/(cam.aspect*1.29))
  cam.fov=T.MathUtils.clamp(2*Math.atan(w/(2*d*cam.aspect))*180/Math.PI+6,42,83)
  cam.updateProjectionMatrix()
  target.set(center-(innerWidth>700&&focus>=0?1.2:0),focus>=0?3.7:6,300);v.set(0,focus>=0?1.3:3,d)
  if(focus>=0)$('#card h2').textContent=({33:'麦当劳',32:'罗森',34:'霸王茶姬'})[focus]
 }
 else if(innerWidth>700)target.add(V(-v.z,0,v.x).multiplyScalar(.18))
 fly(target,v,auto?1820:1230);stopAt=performance.now()+7400
}
const bridgeFov=()=>T.MathUtils.clamp(2*Math.atan(.592/cam.aspect)*180/Math.PI,26,117)
function startWalk(view=null,point=null){
 const place=places[current];view=view||(current>=0&&requestedView>=0?views[requestedView]:place?.[5])||((mode==='core'||mode==='all')?places[0][5]:null)
 const target=place?V(place[1],1.8,place[2]):mode==='core'||mode==='all'?V(675,2,216):ctrl.target.clone()
 let p=point||(view?near(...view):near(target.x,target.z+28))
 base('walk');flight=null;walk=true;ctrl.enabled=false;cam.fov=view===places[7][5]?bridgeFov():view?.[5]??68;cam.near=.09;cam.updateProjectionMatrix()
 if(view){target.set(view[2],1.9,view[3])}
 yaw=Math.atan2(p.x-target.x,p.z-target.z)
 if(world&&!point&&cam.aspect<.9&&view)yaw+=.225
 pitch=(world&&view===places[0][5]) ? .115 : (view?view[4]:.154)
 cam.position.copy(p);setShadow()
 $('#pad').hidden=false;$('#walk').innerHTML=icon('map')+'退出步行';on('#walk',true)
 nearBike=null;nearQuiet=false;refreshRideUI();updateHeadPool();syncHelmetVisuals();updateLifeHUD()
 $('#phoneStart').hidden=true
 if(phone)notice('左摇杆移动　·　右侧拖动环顾　·　点「跑」加速',5200)
 else notice((isTouchDevice||innerWidth<650)?'拖动环顾 · 左下方方向键行走':'拖动环顾　·　W A S D 行走　·　Shift 加速　·　Esc 退出',7900)
}
function visitModel(name,from,to,tilt){
 const [x,y,z]=from,[u,h,v]=to
 const clear=(a,b)=>valid(a,b,y)&&Math.abs(floor(a,b,y)-floor(x,z,y))<.55
 let point
 for(let radius=0;radius<=3&&!point;radius+=.25){
  for(let j=0;j<(radius?24:1);j++){
   const a=x+radius*Math.sin(j*Math.PI/12),b=z+radius*Math.cos(j*Math.PI/12)
   if(clear(a,b)){point=V(a,1.68+floor(a,b,y),b);break}
  }
 }
 if(!point){notice('这里暂时没有安全落脚点，请从相邻入口进入。',2800);return false}
 const up=tilt??T.MathUtils.clamp(Math.atan2(h-y,Math.hypot(x-u,z-v)),-.5,.56)
 startWalk([x,z,u,v,up,65],point)
 if(roles.third)roles.toggle()
 cam.rotation.set(pitch,yaw,0,'YXZ')
 notice(name+'　·　WASD 行走　L 返回图鉴',3500)
 return true
}
function tickWalk(dt){
 if(ride.on){if(game?.active&&(game.paused||game.phase==='over'||game.phase==='crash'))return;return tickRide(dt)}
 let f=+!!(keys.KeyW||keys.ArrowUp)-!!(keys.KeyS||keys.ArrowDown),s=+!!(keys.KeyD||keys.ArrowRight)-!!(keys.KeyA||keys.ArrowLeft)
 let analog=false,mag=1
 if(stick.active){
  const L=Math.hypot(stick.x,stick.y)
  if(L>.14){analog=true;mag=Math.min(1,L);f=-stick.y/L;s=stick.x/L}else f=s=0
 }
 const fast=keys.ShiftLeft||keys.ShiftRight||phoneRun
 const buffMul=life?.hasBuff()?1.06:1
 // 真实人体物理速度：步行 ~6.7 km/h（1.85 m/s），Shift 疾跑 ~17.3 km/h（4.8 m/s，奶茶加持 18.3 km/h），绝不超过电单车与汽车
 const d=dt*(fast?(analog?4.5:4.8):1.85)*buffMul*(analog?Math.max(.35,mag):1)/Math.max(1,Math.hypot(f,s))
 const stepX=(s*Math.cos(yaw)-f*Math.sin(yaw))*d,stepZ=(-f*Math.cos(yaw)-s*Math.sin(yaw))*d,p=cam.position
 const eye=world?p.y+.14:undefined
 if(stepX||stepZ){
  meters+=Math.hypot(stepX,stepZ);snd.foot(meters,fast)
  const steps=Math.ceil(d/.145)
  for(let i=0;i<steps;i++){
  const dx=stepX/steps,dz=stepZ/steps
  if(valid(p.x+dx,p.z,eye)&&Math.abs(floor(p.x+dx,p.z,eye)-floor(p.x,p.z,eye))<.59)p.x+=dx
  else if(dx)blockedWater(p.x+dx,p.z,dx,0)
  if(valid(p.x,p.z+dz,eye)&&Math.abs(floor(p.x,p.z+dz,eye)-floor(p.x,p.z,eye))<.59)p.z+=dz
  else if(dz)blockedWater(p.x,p.z+dz,0,dz)
  }
  // 步行防穿车穿人：真实物理推开
  const ct=collideTraffic(p.x,p.z,.36)
  if(ct){
   const tx=p.x+ct.nx*(ct.pen+.04),tz=p.z+ct.nz*(ct.pen+.04)
   if(valid(tx,tz)){p.x=tx;p.z=tz}
   if(ct.agent.hitCd<=0){reactTraffic(ct.agent,2.2);if(ct.car)snd.horn();else snd.bell()}
  }
  const cw=collideWalkers(p.x,p.z,.32)
  if(cw){
   const tx=p.x+cw.nx*(cw.pen+.03),tz=p.z+cw.nz*(cw.pen+.03)
   if(valid(tx,tz)){p.x=tx;p.z=tz}
   if(cw.ped.hitCd<=0)reactWalker(cw.ped,cw.nx,cw.nz,false)
  }
  if(d2(p.x,p.z,walkCenter.x,walkCenter.z)>65)setShadow()
  dirty=true
 }
 p.y=1.68+floor(p.x,p.z,eye)
 if(stepX||stepZ)p.y+=.022*Math.sin(meters*3.9)
 cam.rotation.set(pitch,yaw,0,'YXZ')
 updateNearBike()
}
// ================= 共享电单车 · 骑行逻辑 =================
function updateHeadPool(){
 for(const b of bikes)b.pool.visible=!!(eve&&ride.on&&ride.bike===b)
}
let nearHijack=null,turboBike=false,lastShakeAt=0
function nearestPlaceName(x,z){
 let best='潇湘校区主干道',bd=1e9
 for(const p of places){const d=(p[1]-x)**2+(p[2]-z)**2;if(d<bd){bd=d;best=p[0]}}
 return best+'附近'
}
function triggerShake(){
 const now=performance.now()
 if(now-lastShakeAt<360)return
 lastShakeAt=now
 document.body.classList.remove('shaking')
 void document.body.offsetWidth
 document.body.classList.add('shaking')
 setTimeout(()=>document.body.classList.remove('shaking'),340)
}
function refreshRideUI(){
 const btn=$('#ride'),hud=$('#ridehud'),near=walk&&!ride.on&&!!(nearBike||nearHijack)
 btn.hidden=!(ride.on||near)
 if(ride.on)$('#ride-txt').textContent='下车'
 else if(nearBike){$('#ride-txt').textContent='骑上电动车';btn.title='骑上共享电动车 · '+nearBike.name}
 else if(nearHijack){$('#ride-txt').textContent='借用路过电动车';btn.title='GTA 风格：拦停并骑走同学的电动车（将惊动保卫处）'}
 else btn.title=''
 hud.hidden=!ride.on
 if(!ride.on)lastKmh=-1
}
function updateNearBike(){
 let best=null,bd=3.2*3.2
 if(walk&&!ride.on){
  const p=cam.position,fy=floor(p.x,p.z)
  for(const b of bikes){
   if(b.ridden||b.group?.visible===false)continue
   const d=(b.x-p.x)**2+(b.z-p.z)**2
   if(d<bd&&Math.abs(floor(b.x,b.z)-fy)<1.4){bd=d;best=b}
  }
 }
 const hijack=!best&&walk&&!ride.on&&!game?.active&&playMode==='gta'?findHijackScooter(cam.position.x,cam.position.z,3.8):null
 if(best===nearBike&&hijack===nearHijack){if(!best&&!hijack)nearQuiet=false;return}
 nearBike=best;nearHijack=hijack
 if(!best&&!hijack)nearQuiet=false
 refreshRideUI()
 if(best&&!nearQuiet&&!phone)notice('旁边有共享电动车 · 按 F 或点「骑上电动车」',4200)
}
function hijackAndRide(ag){
 const pos=stealTrafficScooter(ag)
 if(!pos)return
 if(!bonus){
  const s=makeScooter()
  bonus={...s,id:bikes.length,name:'借用的电动车',ridden:false,battery:100}
  s.group.userData.bike=bonus;scene.add(s.group,s.pool);bikes.push(bonus)
 }
 if(bonus.ridden)return
 Object.assign(bonus,{x:pos.x,z:pos.z,yaw:pos.yaw,ridden:false,battery:85})
 bonus.group.position.set(pos.x,floor(pos.x,pos.z),pos.z)
 bonus.group.rotation.set(0,pos.yaw,0,'YXZ')
 bonus.group.visible=true;bonus.pool.visible=false
 startRide(bonus)
 security.reportIncident({kind:'hijack',title:'强行骑走同学的电动车',spot:nearestPlaceName(pos.x,pos.z),px:pos.x,pz:pos.z,severe:false})
 notice('同学在身后喊：「喂！那是我刚扫码租的车！」附近保卫处保安已出动！',4600)
}
function startRide(b){
 if(!walk||ride.on||!b||b.ridden)return
 if(!game?.active)life?.onMountCheck(b)
 grip(b)
 ride.on=true;ride.bike=b;b.ridden=true;nearBike=null
 document.body.classList.add('riding')
 ride.x=b.x;ride.z=b.z;ride.y=floor(b.x,b.z);rideHeading=b.yaw
 ride.slope=0;ride.dive=0;ride.impX=0;ride.impZ=0;ride.v=0;ride.lean=0;ride.look=0;ride.steer=0;ride.lookAt=0
 ride.prevFov=cam.fov
 pitch=-.052;yaw=rideHeading
 stickReset();phoneRun=false;on('#run',false)
 $('#pad').hidden=true
 snd.bell()
 refreshRideUI();updateHeadPool();syncHelmetVisuals()
 if(!game?.active){
  notice(playMode==='gta'
   ?'GTA 模式（最高 45 km/h）· W/S/A/D 驾驶 · Shift 疾驰 · 靠近车流按 F 强征电动车 · M 切回校园模式'
   :'校园模式（真实限速 25 km/h）· 车流会主动礼让 · T 自愿戴头盔 · M 切换 GTA 模式',5200)
 }
 dirty=true;setShadow()
}
function stepOff(b){
 const c=Math.cos(b.yaw),s=Math.sin(b.yaw)
 for(const [dx,dz] of [[c*.66,-s*.66],[-c*.66,s*.66],[s*.98,c*.98],[c*1.05-s*.3,-s*1.05-c*.3],[-c*1.05-s*.3,s*1.05-c*.3]]){
  const x=b.x+dx,z=b.z+dz
  if(valid(x,z)&&Math.abs(floor(x,z)-floor(b.x,b.z))<.6)return V(x,1.68+floor(x,z),z)
 }
 return near(b.x,b.z)
}
function stopRide(silent=false){
 motor.clear()
 grip(null)
 if(!ride.on)return
 const b=ride.bike
 b.x=ride.x;b.z=ride.z;b.yaw=rideHeading;b.ridden=false
 const gy=floor(b.x,b.z)
 b.group.position.set(b.x,gy,b.z);b.group.rotation.set(0,b.yaw,0,'YXZ');b.steer.rotation.y=0
 cam.position.copy(stepOff(b));pitch=T.MathUtils.clamp(pitch,.08,.3)
 yaw=rideHeading;ride.look=0;ride.lookAt=0
 ride.on=false;ride.bike=null;ride.v=0;ride.lean=0;ride.steer=0
 snd.motor(0,false)
 document.body.classList.remove('riding');$('#ridekmh').textContent='0';updateDial(0)
 cam.fov=ride.prevFov||68;cam.updateProjectionMatrix()
 nearBike=null;nearQuiet=true;refreshRideUI();updateHeadPool()
 if(!silent){
  if(!game?.active)$('#pad').hidden=false
  const returnedHelm=helmetOn
  if(helmetOn)helmetOn=false
  syncHelmetVisuals()
  if(!game?.active)life?.onDismount(b)
  if(game?.active)notice('已下车自由步行 · W A S D 行走 · Shift 疾跑 · 靠近电车按 F 重新上车',3200)
  else if(returnedHelm)notice('已下车，共享头盔已放回车筐（可再按 F 骑走）',3200)
 }else{
  syncHelmetVisuals()
 }
 dirty=true;setShadow()
}
function tickRide(dt){
 const b=ride.bike
 let f=0,s=0
 if(keys.KeyW||keys.ArrowUp)f+=1
 if(keys.KeyS||keys.ArrowDown)f-=1
 if(keys.KeyD||keys.ArrowRight)s+=1
 if(keys.KeyA||keys.ArrowLeft)s-=1
 if(stick.active&&Math.hypot(stick.x,stick.y)>.14){f=-stick.y;s=stick.x}
 f=T.MathUtils.clamp(f,-1,1);s=T.MathUtils.clamp(s,-1,1)
 const racing=game?.active&&game.phase!=='loading'
 if(!racing&&(security?.mode==='ticket'||crossroads?.mode==='ticket'||security?.locked||helmetBusy)){f=0;s=0;ride.v=0}
 if(racing)motor.tick(dt,s,ride.v,keys.ShiftLeft||keys.ShiftRight,f<-.02)
 const boost=racing?motor.hold:!!(keys.ShiftLeft||keys.ShiftRight||phoneRun)
 const jet=racing&&motor.jet
 if((jet||racing&&boost)&&f>=-.02)f=1
 const lowBat=!racing&&typeof b.battery==='number'&&b.battery<15
 const storyV=!racing&&story?.active?story.getSpeedCap(boost):null
 // GTA / 任务模式电车最高 45 km/h（12.5 m/s）；校园模式新国标 25 km/h（6.95 m/s）
 const freeVmax=storyV!=null?storyV:(playMode==='gta'?(boost?(turboBike?15.3:12.5):(turboBike?9.5:8.33)):(boost?6.95:5.55))
 const vmax=jet?jet.top:racing?game.cap(boost):lowBat?3.8:freeVmax
 const acc=jet?jet.acc:boost?(racing?6.4:storyV!=null||playMode==='gta'?5.8:4.2):(racing?4.4:3.2)
 let v=ride.v
 const prevV=v
 if(f>.02){
  if(v<0)v=Math.min(0,v+9*f*dt)
  else v=v>vmax?Math.max(vmax,v-5.2*dt):Math.min(vmax,v+acc*f*dt)
 }else if(f<-.02){
  const t=-f
  if(v>.05)v=Math.max(0,v-8.4*t*dt)
  else v=Math.max(-1.9,v-2.4*t*dt)
 }else{
  v*=Math.exp(-.5*dt)
  if(Math.abs(v)<.06)v=0
 }
 // 真实物理世界：桥面/下穿坡道重力（上坡吃力、下坡滑行加速）
 if(!racing&&Math.abs(ride.slope||0)>.008){
  v-=Math.sin(ride.slope)*4.2*dt
  if(Math.abs(f)<.02&&Math.abs(v)<.08&&Math.abs(ride.slope)<.03)v=0
 }
 if(Math.abs(f)<.02)v-=Math.sign(v)*Math.min(Math.abs(v),(.22+.01*Math.abs(v))*dt)
 // 真实加减速车身俯仰惯性（刹车车头微沉、加速微仰）
 const dv=dt>0?(v-prevV)/dt:0
 const diveTarget=T.MathUtils.clamp(dv*.0032,-.026,.018)
 ride.dive=T.MathUtils.lerp(ride.dive||0,diveTarget,Math.min(1,dt*8))
 const spd=Math.abs(v),dir=v>=0?1:-1
 ride.impactV=spd   // 本帧碰撞前的速度，供游戏模块判定撞击强度
 const grip=spd<.14?(Math.abs(f)>.25?.55:0):1
 const turnRate=2.35-Math.min(1.15,spd*.07)
 const correction=racing&&Math.abs(s)<.06?game.steer(ride.x,ride.z,rideHeading,v,dt):0
 if(racing&&Math.abs(s)<.06)s=0
 rideHeading+=correction-s*turnRate*grip*dir*dt*(1+Math.abs(ride.slip)*.38)
 if(correction)s=T.MathUtils.clamp(-correction/(dt*turnRate),-.65,.65)
 const prevSteer=ride.steer,prevLean=ride.lean
 ride.steer+=(s-ride.steer)*Math.min(1,dt*9)
 const leanT=T.MathUtils.clamp(ride.steer*Math.min(1,spd/5.2)*.34*(dir>0?1:-.45),-.34,.34)
 ride.lean+=(leanT-ride.lean)*Math.min(1,dt*6.5)
 const dist=v*dt,ox=ride.x,oz=ride.z
 let scraped=0,blocked=false
 if(Math.abs(dist)>.0001){
  const steps=Math.max(1,Math.ceil(Math.abs(dist)/.11))
  const line=rideHeading+ride.slip
  const sx=-Math.sin(line)*dist/steps,sz=-Math.cos(line)*dist/steps
  for(let i=0;i<steps;i++){
   let mx=false,mz=false
   const eye=world?ride.y+1.82:undefined
   const fy=floor(ride.x,ride.z,eye)
   if(valid(ride.x+sx,ride.z,eye)&&Math.abs(floor(ride.x+sx,ride.z,eye)-fy)<.59){ride.x+=sx;mx=true}
   if(valid(ride.x,ride.z+sz,eye)&&Math.abs(floor(ride.x,ride.z+sz,eye)-fy)<.59){ride.z+=sz;mz=true}
   if((!mx&&sx)||(!mz&&sz))blockedWater(ride.x+(mx?0:sx),ride.z+(mz?0:sz),mx?0:sx,mz?0:sz)
   if(!mx&&!mz){v=0;blocked=true;break}
   if(!mx||!mz)scraped++
  }
  if(scraped)v*=Math.max(.55,1-scraped*.035)
  const md=Math.hypot(ride.x-ox,ride.z-oz)*(v>=0?1:-1)
  meters+=Math.abs(md)
  const roll=md/.215
  b.fw.rotation.x-=roll;b.rw.rotation.x-=roll
  if(d2(ride.x,ride.z,walkCenter.x,walkCenter.z)>48)setShadow()
 }
 // 自由骑行实时动态物理碰撞（真实相对速度 + 质量比动量反弹 + 绝不穿车穿人）
 if(!racing){
  // 衰减并应用上一帧碰撞产生的 2D 动量反弹位移
  if(ride.impX||ride.impZ){
   const ix=ride.impX*dt,iz=ride.impZ*dt
   if(valid(ride.x+ix,ride.z)&&Math.abs(floor(ride.x+ix,ride.z)-floor(ride.x,ride.z))<.55)ride.x+=ix
   if(valid(ride.x,ride.z+iz)&&Math.abs(floor(ride.x,ride.z+iz)-floor(ride.x,ride.z))<.55)ride.z+=iz
   const dec=Math.exp(-dt*6.8)
   ride.impX*=dec;ride.impZ*=dec
   if(Math.abs(ride.impX)<.04)ride.impX=0
   if(Math.abs(ride.impZ)<.04)ride.impZ=0
  }
  const pVx=-Math.sin(rideHeading)*v,pVz=-Math.cos(rideHeading)*v
  const hitT=collideTraffic(ride.x,ride.z,.54)
  if(hitT){
   const tx=ride.x+hitT.nx*(hitT.pen+.08),tz=ride.z+hitT.nz*(hitT.pen+.08)
   if(valid(tx,tz)){ride.x=tx;ride.z=tz}
   const relV=Math.hypot(pVx-hitT.vx,pVz-hitT.vz)
   const impactSpd=Math.max(relV,spd)
   const massRatio=hitT.mass/(hitT.mass+95) // 撞汽车反弹更强，撞电单车互相受冲量
   const bounce=Math.min(6.2,(.8+impactSpd*.52)*massRatio)
   ride.impX=hitT.nx*bounce;ride.impZ=hitT.nz*bounce
   const heavy=impactSpd>=(hitT.car?4.0:3.5)
   v=-Math.sign(v||1)*Math.min(1.4,impactSpd*.22)
   ride.lean=T.MathUtils.clamp(ride.lean+(hitT.nx>=0?.28:-.28),-.42,.42)
   if(hitT.agent.hitCd<=0){
    reactTraffic(hitT.agent,heavy?4.5:2.8,pVx*.55,pVz*.55)
    snd.impact(heavy);if(hitT.car)snd.horn();else snd.bell()
    if(heavy){
     triggerShake()
     story?.onSevereCrash()
     security.reportIncident({
      kind:hitT.car?'car':'rider',
      title:hitT.car?'与校内通行汽车发生碰撞':'与校内同行电动车发生碰撞',
      spot:nearestPlaceName(ride.x,ride.z),px:ride.x,pz:ride.z,
      severe:impactSpd>=7.4
     })
    }else{
     notice(hitT.car?'擦碰到校内车辆！减速慢行礼让':'差点撞到同行同学的电动车！注意减速',2800)
    }
   }
  }
  const hitW=collideWalkers(ride.x,ride.z,.52)
  if(hitW){
   const tx=ride.x+hitW.nx*(hitW.pen+.07),tz=ride.z+hitW.nz*(hitW.pen+.07)
   if(valid(tx,tz)){ride.x=tx;ride.z=tz}
   const impactSpd=Math.max(spd,ride.impactV||0)
   const heavy=impactSpd>=3.3
   v*=heavy?.22:.46
   ride.impX=hitW.nx*Math.min(2.0,impactSpd*.24)
   ride.impZ=hitW.nz*Math.min(2.0,impactSpd*.24)
   if(hitW.ped.hitCd<=0){
    reactWalker(hitW.ped,hitW.nx,hitW.nz,heavy,impactSpd)
    snd.impact(heavy)
    if(heavy){
     triggerShake()
     story?.onSevereCrash()
     security.reportIncident({
      kind:'ped',title:'校内骑行撞到步行同学',
      spot:nearestPlaceName(ride.x,ride.z),px:ride.x,pz:ride.z,
      severe:impactSpd>=5.8
     })
    }else{
     notice('差点撞到步行同学！校内请减速礼让行人',2600)
    }
   }
  }
  if(blocked&&ride.impactV>=6.8){
   snd.impact(true);triggerShake()
   if(ride.impactV>=8.5){
    story?.onSevereCrash()
    security.reportIncident({kind:'wall',title:'校内超速撞击护栏/设施',spot:nearestPlaceName(ride.x,ride.z),px:ride.x,pz:ride.z,severe:false})
   }else{
    notice(helmetOn?'猛烈撞击护栏！好在戴了头盔保护了头部':'猛烈撞击护栏！校内请减速慢行',2800)
   }
  }
 }
 ride.brake=f<-.02&&v>.1;pullBrake(ride.brake,dt);ride.v=v;ride.scraped=scraped;ride.blocked=blocked
 const gy=floor(ride.x,ride.z,world?ride.y+1.82:undefined)
 ride.y+=(gy-ride.y)*Math.min(1,dt*14)
 b.x=ride.x;b.z=ride.z;b.yaw=rideHeading
 b.group.position.set(ride.x,ride.y,ride.z)
 b.group.rotation.set(0,rideHeading,-ride.lean,'YXZ')
 b.steer.rotation.y=-ride.steer*.42+ride.slip*.79
 if(!gyroOn&&lookId===null&&spd>.8&&performance.now()-ride.lookAt>700)ride.look+=(0-ride.look)*Math.min(1,dt*2.2)
 yaw=rideHeading+ride.look
 cam.position.set(ride.x+Math.sin(rideHeading)*.185,ride.y+1.513+Math.sin(meters*7.5)*.006*Math.min(1,spd/3),ride.z+Math.cos(rideHeading)*.185)
 const incline=Math.atan2(floor(ride.x-1.6*Math.sin(rideHeading),ride.z-1.6*Math.cos(rideHeading))-floor(ride.x+1.6*Math.sin(rideHeading),ride.z+1.6*Math.cos(rideHeading)),3.2)
 ride.slope=T.MathUtils.lerp(ride.slope||0,T.MathUtils.clamp(incline,-.125,.125),Math.min(dt*9,1))
 cam.rotation.set(pitch+ride.slope*.47+(ride.dive||0),yaw,-ride.lean*.34,'YXZ')
 const fovT=RIDE_FOV+(jet?jet.fov:0)+Math.min(6.5,spd*.68)
 let ch=Math.abs(dist)>.0001||Math.abs(ride.lean-prevLean)>.0004||Math.abs(ride.steer-prevSteer)>.0004
 if(Math.abs(cam.fov-fovT)>.02){cam.fov+=(fovT-cam.fov)*Math.min(1,dt*3.2);cam.updateProjectionMatrix();ch=true}
 if(ch)dirty=true
 if(b.pool.visible){b.pool.position.set(ride.x-Math.sin(rideHeading)*4.0,ride.y+.04,ride.z-Math.cos(rideHeading)*4.0);b.pool.rotation.set(-Math.PI/2,rideHeading,0,'YXZ')}
 snd.motor(spd,!!ride.brake||Math.abs(ride.slip)>.15)
 const kmh=Math.round(spd*3.6)
 if(kmh!==lastKmh){updateDial(kmh);lastKmh=kmh;$('#ridekmh').textContent=kmh;$('#ridehud').classList.toggle('boost',spd>7.2&&f>0)}
}
$('#ride').onclick=()=>{if(game?.active&&(game.paused||game.phase==='loading'||game.phase==='over'||game.phase==='crash'))return;if(ride.on)stopRide();else if(walk&&nearBike)startRide(nearBike);else if(walk&&nearHijack)hijackAndRide(nearHijack)}
function search(){
 const q=$('#search').value.trim().toLowerCase();$('#list').innerHTML=''
 const alias={34:"麦当劳 McDonald's McDonalds 麦咖啡 罗森 LAWSON 霸王茶姬 CHAGEE 中南讲堂 休闲广场 负一楼",24:"校训 知行合一 经世致用",0:"大树 双干树",30:"江湾楼 商学楼",13:"东门",14:"北门 靳江路",35:"清水路",36:"素B楼 村落研究中心 校史",37:"升华公寓 体育馆入口",11:"建艺院 建艺楼",20:"化学楼 化工楼",10:"机电楼",23:"数理楼 数学院",17:"地质博物馆",25:"讲堂过廊 横穿 通廊",26:"白色小桥 石桥",27:"凉亭 滨水步道",38:"升华公寓 南校区 麓南 宿舍",39:"二食堂 升华餐饮楼 麓南 南校食堂",40:"七食堂 八食堂 麓南",41:"中南海 麓南湖",42:"荷花池 麓南",43:"后湖 环湖 云裳桥 木栈道",44:"后湖艺术园 咖啡 画室 文创",45:"德智园 德智食堂 后湖西",46:"天马 公寓 食堂",47:"校本部 岳麓山 采矿楼 冶金馆",48:"校本部 一办 二办 观云池",49:"靳江路 后湖路 清水路 跨校",50:"牌楼 校本部大门 正门 麓山南路932号",51:"和平楼 民主楼 梁思成 林徽因 历史建筑 红砖",52:"本部图书馆 老图书馆 出版社",53:"科教北楼 科教南楼 逸夫楼 国际报告厅",54:"云麓山庄 岳麓山 三办",55:"中南MALL 饮食文化城 商业街 西苑 宿舍",56:"麓山南路 左家垅 小吃街 茶颜悦色 商业街",57:"阜埠河 地铁 3号线 4号线",58:"中南大学地铁站 3号线",59:"荫马塘 体育场 湖南大学 湖大南校 天马"}
 places.forEach(([name],i)=>{
  if(!(name+(alias[i]||"")+(['图书馆','D座 d座','鸟巢 操场 田径场','天鹅湖','A座B座','C座','计算机学院 自动化学院'][i]||'')).toLowerCase().includes(q))return
  const b=document.createElement('button');b.innerHTML='<b>'+String(i+1).padStart(2,'0')+'</b><span>'+name+'</span>'+icon('arrow')
  const focus=i===34&&/麦|mc|当劳/.test(q)?33:i===34&&/罗|森|law/.test(q)?32:i===34&&/霸|茶|姬|cha/.test(q)?34:i===24&&/校训|知行|经世/.test(q)?27:i===0&&/树/.test(q)?31:-1
  if(focus>=0)b.querySelector('span').textContent=({33:'麦当劳',32:'罗森',34:'霸王茶姬',27:'校训',31:'双干大树'}[focus])+' · '+name
  b.onclick=()=>go(i,false,focus);b.classList.toggle('on',current===i);$('#list').appendChild(b)
 })
 if(!$('#list').children.length)$('#list').textContent='没有匹配地点，请换个关键词'
}
$('#browse').onclick=()=>{
 if(!drawer.hidden)return closeDrawer()
 stopTour();card.hidden=true;drawer.hidden=false;on('#browse',true);$('#search').value='';search();$('#search').focus();dirty=true
}
$('#search').oninput=search
$('#search').onkeydown=e=>{if(e.key==='Enter')$('#list button')?.click()}
$('#drawer .close').onclick=closeDrawer
$('#card .close').onclick=()=>base('custom')
$('#next').onclick=()=>go((current+1)%places.length,tour)
$('#walk').onclick=()=>walk?exitWalk():startWalk();$('#here').onclick=()=>startWalk()
const route=[18,0,25,7,34,27,26,3,28,1,5,4,8,2,12,38,39,43,44,50,51,52,53,54,56,57,15,17,11,20,6,10,30,13,14,24]
function advance(){go(route[(route.indexOf(current)+1)%route.length],true)}
$('#tour').onclick=()=>{
 if(tour)return stopTour()
 tour=true;on('#tour',true);$('#tour').innerHTML=icon('stop')+'停止导览';advance()
}
const views=[places[0][5],places[18][5],[825,254.4,715,207,.024],places[4][5],[376.25,242.05,425,241.86,.166],places[3][5],places[24][5],places[1][5],places[26][5],places[25][5],places[12][5],places[7][5],places[27][5],[460,232.85,484,224,.064],[-83,-244.2,-68,-266,.208],[881.6,220.5,861,181,.023],...[13,14,11,6,20,10,30,19,23,9].map(i=>places[i][5]),[643,209.4,656,209.4,.177],[501.11,617.6,501,610,.14],places[34][5],[648,257.8,700,257.8,.055],[816.1,588,830,588,.262],[606,222.8,629,225,.352],[707.7,305.05,713.74,300,.169,74],[684.34,305.05,690.9,300,.157,74],[698.5,305.05,704.62,300,.18,74],...exp.places.map(p=>p[5])]
if(world){
 // Route the GTA shop shortcuts to the model's accessible west/east sides.
 views[32]=[667,304,670,293,.08];views[33]=[722.1,299,717,294,.08]
 views[34]=[668,311,668,299,.08]
 places[34][5]=views[34]
}
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{startWalk(views[+b.dataset.v]);selectView(+b.dataset.v);notice(+b.dataset.v===11?'笃行桥　·　向左转沿桥走，直行是栏杆':b.textContent+(innerWidth<650?'　·　拖动环顾，方向键行走':'　·　拖动环顾　·　WASD 行走'),3200)})
$('#info').onclick=()=>{$('#help').showModal();stopTour();keys={}}
$('#help .close').onclick=()=>$('#help').close()
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>notice('请按 F11 进入全屏'))
$('#overview').onclick=()=>reset(true);$('#reset').onclick=$('#core').onclick=()=>reset()
$('#labels').onclick=()=>{show=!show;on('#labels',show);dirty=true}
function time(){
 const ico=icon(eve?'eve':'sun'),txt='<span>'+(eve?'黄昏':'晴日')+'</span>'
 $('#weather').innerHTML=ico+txt
 const ph=$('#ph-weather');if(ph)ph.innerHTML=ico+txt
 let p=walk?cam.position:ctrl.target;light(eve,p.x,p.z,walk?90:ctrl.getDistance());setScooterGlow(eve);updateHeadPool();snd.dusk(eve);dirty=true
}
const toggleWeather=()=>{eve=!eve;time()}
$('#weather').onclick=toggleWeather;$('#ph-weather').onclick=toggleWeather
function zoom(k){
 if(walk){cam.fov=T.MathUtils.clamp(cam.fov*k,30,85);cam.updateProjectionMatrix();dirty=true;return}
 stopTour();fly(ctrl.target.clone(),cam.position.clone().sub(ctrl.target).multiplyScalar(k),345)
}
$('#plus').onclick=()=>zoom(.72);$('#minus').onclick=()=>zoom(1.39)
$('.north').onclick=()=>{
 if(walk){yaw=0;dirty=true;return}
 let o=cam.position.clone().sub(ctrl.target);stopTour();fly(ctrl.target.clone(),V(0,o.y,Math.hypot(o.x,o.z)),640)
}
mini.onclick=e=>{
 const r=mini.getBoundingClientRect()
 let x=((e.clientX-r.left)/r.width*354-64.5)/.0765-1400,z=((e.clientY-r.top)/r.height*280-8.4)/.0765-2700
 if(ride.on){notice('请先下车再使用小地图跳转',1900);return}
 if(!inBounds(x,z)){const a=places.map(p=>d2(x,z,p[1],p[2]));return go(a.indexOf(Math.min(...a)))}
 if(walk){cam.position.copy(near(x,z));setShadow();dirty=true;return}
 base('custom');fly(V(x,world?floor(x,z):0,z),V(-140,245,291))
}
for(let b of document.querySelectorAll('#pad button')){
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys[b.dataset.key]=true}
 b.onlostpointercapture=b.onpointerup=b.onpointercancel=()=>keys[b.dataset.key]=false
}
$('#hide').onclick=()=>{document.body.classList.toggle('clean');dirty=true}
addEventListener('keydown',e=>{
 if(notebook?.visible){notebook.key(e);return}
 if(lensMode?.active){
  if(e.code==='Escape'||e.code==='Tab'||e.code.startsWith('Arrow'))e.preventDefault()
  lensMode.key(e);return
 }
 if(fieldBook?.open){
  if(e.code==='KeyN'){e.preventDefault();fieldBook.close()}
  return
 }
 if(exchange.open||$('#cast').open||$('#ticket-dialog').open||$('#story-result').open)return
 if(e.code==='KeyV'&&!e.repeat&&walk&&!game.paused&&e.target.tagName!=='INPUT'){
  e.preventDefault();roles.toggle();syncHelmetVisuals();return
 }
 if(game?.active){
  if(e.code==='Escape'){e.preventDefault();game.quit();return}
  if(e.code==='KeyP'&&!e.repeat){e.preventDefault();game.pause();return}
  if(game.paused)return
  if(e.code==='KeyF'&&!e.repeat&&(game.phase==='red'||game.phase==='ride')){
   e.preventDefault()
   if(ride.on){stopRide()}
   else if(walk&&nearBike){startRide(nearBike)}
   return
  }
  if(e.code==='ControlLeft'||e.code==='ControlRight'){if(!e.repeat&&ride.on)motor.press(e.code);e.preventDefault();return}
  if(e.code.startsWith('Shift')||e.ctrlKey&&['KeyW','KeyS','KeyA','KeyD','KeyP','KeyV'].includes(e.code))e.preventDefault()
  if(e.code==='Tab'||e.code==='KeyH'||e.code==='Space'){e.preventDefault();return}
  if(e.target.tagName==='INPUT')return
  keys[e.code]=true
  return
 }
 if($('#story-dialog').open){if(e.code==='Escape'||e.code==='KeyK'){$('#story-dialog').close();e.preventDefault()};return}
 if($('#life-dialog').open){if(e.code==='Escape'||e.code==='KeyJ'){$('#life-dialog').close();e.preventDefault()};return}
 if(e.code==='Tab'&&!$('#help').open&&!$('#paths').open&&(play.active||e.target.tagName!=='INPUT')){e.preventDefault();if(!phone)$('#hide').click();return}
 if(e.code==='Escape')document.body.classList.remove('clean')
 if($('#help').open||$('#paths').open)return
 if(play.active){if(e.code==='Escape')play.finish('home');else if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();$('#pauseTrack').click()}return}
 if(e.key==='Escape'){if(!drawer.hidden)return closeDrawer();if(phone)return exitPhone();if(ride.on)return stopRide();if(walk)return exitWalk();return base('custom')}
 if(e.target.tagName==='INPUT')return
 if(notebook&&e.code==='KeyL'&&!e.repeat){e.preventDefault();notebook.open();return}
 if(notebook?.active&&e.code==='KeyR'&&!e.repeat){e.preventDefault();notebook.take();return}
 if(lensMode&&e.code==='KeyG'&&!e.repeat&&!ride.on&&!story.active&&!life.getTask()&&!security.stars){lensMode.show(0);return}
 if(fieldBook&&e.code==='KeyN'&&!e.repeat){e.preventDefault();fieldBook.book();return}
 if(e.code==='KeyK'&&!e.repeat){e.preventDefault();openStoryDialog();return}
 if(e.code==='KeyM'&&!e.repeat){e.preventDefault();setPlayMode(playMode==='gta'?'campus':'gta');return}
 if(e.code==='KeyJ'&&!e.repeat){e.preventDefault();openLifeDialog();return}
 if(e.code==='KeyT'&&!e.repeat&&walk){e.preventDefault();toggleHelmet();return}
 if(e.code==='KeyE'&&!e.repeat&&walk){e.preventDefault();runContextAction();return}
 if(e.code==='KeyF'&&!e.repeat){if(ride.on){stopRide();return}if(walk&&nearBike){startRide(nearBike);return}if(walk&&nearHijack){hijackAndRide(nearHijack);return}}
 keys[e.code]=true
 if(e.code==='KeyH')reset()
})
addEventListener('keyup',e=>{keys[e.code]=false;motor.release(e.code)})
addEventListener('blur',()=>{keys={};down=null;motor.clear(false)})
ctrl.addEventListener('start',()=>{flight=null;stopTour()})
ctrl.addEventListener('change',()=>{dirty=true})
ctrl.addEventListener('end',()=>{setShadow();dirty=true})
canvas.addEventListener('pointerdown',e=>{
 if((play.active&&!ride.on)||game.paused||walk&&lookId!==null)return
 down=[e.clientX,e.clientY,e.clientX,e.clientY];lookId=e.pointerId
 if(walk)canvas.setPointerCapture(e.pointerId)
})
canvas.addEventListener('pointermove',e=>{
 if(!down||!walk||e.pointerId!==lookId)return
 if(d2(e.clientX,e.clientY,down[2],down[3])>7)down[4]=true
 const k=phone?.0062:.005
 if(ride.on){ride.look=T.MathUtils.clamp(ride.look-(e.clientX-down[0])*k,-2.85,2.85);ride.lookAt=performance.now();pitch=T.MathUtils.clamp(pitch-(e.clientY-down[1])*(phone?.0048:.004),-1.15,1.32)}
 else{yaw-=(e.clientX-down[0])*k;pitch=T.MathUtils.clamp(pitch-(e.clientY-down[1])*(phone?.0048:.004),-1.28,1.34)}
 down[0]=e.clientX;down[1]=e.clientY;dirty=true
})
canvas.addEventListener('pointercancel',e=>{if(e.pointerId===lookId){down=null;lookId=null}})
const ray=new T.Raycaster()
canvas.addEventListener('pointerup',e=>{
 if(e.pointerId!==lookId)return
 const tap=down&&!down[4]&&e.button===0&&d2(e.clientX,e.clientY,down[2],down[3])<7
 if(ride.on&&viewCam===cam&&tap&&(phone||isTouchDevice||coarse())){
  ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},walk?viewCam:cam)
  if(tapMirror(ray))dirty=true
 }
 if(walk&&!ride.on&&tap){
  ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},walk?viewCam:cam)
  const hit=ray.intersectObjects(bikes.filter(b=>!b.ridden).map(b=>b.group),true)[0]
  if(hit&&hit.distance<8){let o=hit.object;while(o&&!o.userData.bike)o=o.parent;if(o)startRide(o.userData.bike)}
  else if(blink)teleport()
 }
 if(!walk&&down&&d2(e.clientX,e.clientY,down[2],down[3])<5&&e.button===0){
  ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},walk?viewCam:cam)
  let hit=ray.intersectObjects(pickMeshes(),false)[0]
  if(hit){
   if(/教学楼 B座/.test(hit.object.name)){go(4);down=null;return}
   if(hit.object.name.includes("休闲广场")){
    const x=hit.point.x
    go(34,false,hit.point.y<4.7&&hit.point.z<301.1&&x>681.8&&x<718.3?(x<700?33:x<709.18?34:32):-1)
    down=null;return}
   const named=places.findIndex(([n])=>hit.object.name.includes(n))
   if(named>=0){go(named);down=null;return}
   if(/教学楼 [AB]座/.test(hit.object.name)){go(4);down=null;return}
   if(/教学楼 C座/.test(hit.object.name)){go(5);down=null;return}
   let {x,z}=hit.point,dist=places.map(p=>d2(x,z,p[1],p[2]))
   let i=dist.indexOf(Math.min(...dist))
   if(hit.object.name.includes('图书馆'))i=0
   if(hit.object.name.includes('鸟巢'))i=2
   if(hit.object.name.includes('D座'))i=1
   if(hit.object.name.includes('玉带湖'))i=3
   if(hit.object.name.includes('求真桥'))i=18
   if(hit.object.name.includes('讲堂'))i=25
   if(hit.object.name.includes('地信楼'))i=17
   if(hit.object.name.includes('六角亭'))i=27
   if(hit.object.name.includes('拱桥'))i=26
   if(hit.object.name.includes('体育馆'))i=12
   if(hit.object.name.includes('玉带湖')&&dist[3]>196)return
   if(/地形|与人行步道|林荫道|环湖 · 步道|室外球场|连续绿地|城市与校园道路|人行步道|道路标线|石砌驳岸/.test(hit.object.name))return
   if(dist[i]<145||i===3||i===2||i===43)go(i)
  }
 }
 down=null;lookId=null
})

// ================= 手机横屏模式 =================
const coarse=()=>matchMedia('(pointer:coarse)').matches
const uaMobile=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
const isTouchDevice=uaMobile||(coarse()&&navigator.maxTouchPoints>1&&Math.min(innerWidth,innerHeight)<820)
const $stick=$('#stick'),$knob=$('#knob'),$run=$('#run'),$rot=$('#ph-rotate'),$gyro=$('#ph-gyro')
function stickUpdate(e){
 const r=$stick.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2
 let dx=e.clientX-cx,dy=e.clientY-cy
 const R=r.width*.315,L=Math.hypot(dx,dy)
 if(L>R){dx*=R/L;dy*=R/L}
 $knob.style.transform='translate(calc(-50% + '+dx.toFixed(1)+'px), calc(-50% + '+dy.toFixed(1)+'px))'
 const nx=dx/R,ny=dy/R
 if(Math.hypot(nx,ny)<.14){stick.x=0;stick.y=0}else{stick.x=nx;stick.y=ny}
 stick.active=true
}
function stickReset(){
 stick.active=false;stick.x=0;stick.y=0;stick.id=null
 if($knob)$knob.style.transform='translate(-50%,-50%)'
}
$stick.addEventListener('pointerdown',e=>{
 e.preventDefault();stick.id=e.pointerId
 try{$stick.setPointerCapture(e.pointerId)}catch(_){}
 stickUpdate(e)
})
$stick.addEventListener('pointermove',e=>{if(stick.active&&e.pointerId===stick.id){e.preventDefault();stickUpdate(e)}})
const stickEnd=e=>{if(stick.id!==null&&e.pointerId===stick.id)stickReset()}
$stick.addEventListener('pointerup',stickEnd);$stick.addEventListener('pointercancel',stickEnd);$stick.addEventListener('lostpointercapture',stickEnd)
$run.onclick=()=>{
 phoneRun=!phoneRun;on('#run',phoneRun)
 notice(ride.on?(phoneRun?'加速开启 · 注意安全':'恢复普通速度'):(phoneRun?'跑步开启 · 再点一次恢复步行':'恢复步行'),1600)
}
// 陀螺仪：按设备姿态四元数取偏航/俯仰的增量，横竖屏都可 360° 环顾
let gyroOn=false,gyroGot=false,gyroPrev=null,gyroNoData=0
const gEuler=new T.Euler(),gQuat=new T.Quaternion(),gQuat1=new T.Quaternion(-Math.SQRT1_2,0,0,Math.SQRT1_2),gQuat0=new T.Quaternion(),gZee=V(0,0,1),gFwd=V()
function gyroRaw(alpha,beta,gamma,orient){
 gEuler.set(beta,alpha,-gamma,'YXZ');gQuat.setFromEuler(gEuler)
 gQuat.multiply(gQuat1);gQuat.multiply(gQuat0.setFromAxisAngle(gZee,-orient))
 gFwd.set(0,0,-1).applyQuaternion(gQuat)
 return [Math.atan2(-gFwd.x,-gFwd.z),Math.asin(Math.max(-1,Math.min(1,gFwd.y)))]
}
function onGyro(e){
 if(!gyroOn||!walk||e.alpha==null||e.beta==null||e.gamma==null)return
 gyroGot=true
 const ang=screen.orientation?.angle??window.orientation??0
 const raw=gyroRaw(e.alpha*Math.PI/180,e.beta*Math.PI/180,e.gamma*Math.PI/180,(+ang||0)*Math.PI/180)
 if(!gyroPrev){gyroPrev=raw;return}
 let dy=raw[0]-gyroPrev[0];dy=Math.atan2(Math.sin(dy),Math.cos(dy))
 const dp=raw[1]-gyroPrev[1];gyroPrev=raw
 if(ride.on){ride.look=T.MathUtils.clamp(ride.look+dy,-2.85,2.85);ride.lookAt=performance.now()}else yaw+=dy
 pitch=T.MathUtils.clamp(pitch+dp,-1.2,1.3)
 dirty=true
}
function startGyro(){
 if(!('DeviceOrientationEvent' in window)){notice('此设备不支持陀螺仪');return}
 const enable=()=>{
  gyroOn=true;gyroGot=false;gyroPrev=null;on('#ph-gyro',true)
  addEventListener('deviceorientation',onGyro,true)
  clearTimeout(gyroNoData)
  gyroNoData=setTimeout(()=>{if(gyroOn&&!gyroGot){stopGyro(true);notice('没有收到陀螺仪数据 · 请在手机上允许「动作与方向」权限',3600)}},1500)
  notice('陀螺仪已开启 · 转动手机 360° 环顾',2400)
 }
 if(typeof DeviceOrientationEvent.requestPermission==='function'){
  DeviceOrientationEvent.requestPermission().then(r=>{if(r==='granted')enable();else notice('未获得陀螺仪权限',3000)}).catch(()=>notice('未获得陀螺仪权限',3000))
 }else enable()
}
function stopGyro(silent=false){
 if(!gyroOn)return
 gyroOn=false;gyroPrev=null;clearTimeout(gyroNoData)
 removeEventListener('deviceorientation',onGyro,true);on('#ph-gyro',false)
 if(!silent)notice('陀螺仪已关闭',1400)
}
$gyro.onclick=()=>{gyroOn?stopGyro():startGyro()}
function updateRotate(){
 if(!phone){$rot.hidden=true;return}
 $rot.hidden=!(!rotOk&&innerHeight>innerWidth)
 if(!$rot.hidden)hint.style.opacity=0
}
$('#ph-rot-ok').onclick=()=>{rotOk=true;updateRotate()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&phone&&walk)holdWake()})
async function holdWake(){try{if('wakeLock' in navigator&&!wakeLock)wakeLock=await navigator.wakeLock.request('screen')}catch(e){}}
function dropWake(){try{wakeLock&&wakeLock.release()}catch(e){}wakeLock=null}
function setPhone(v){
 if(phone===v)return
 phone=v;document.body.classList.toggle('phone',v);on('#phone',v)
 if(v){
  $('#phoneStart').hidden=true;rotOk=false
  if(!walk)startWalk();else notice(ride.on?'左摇杆前后加减速、左右转向 · 右侧拖动环顾 ·「跑」加速 · 点「下车」离开':'左摇杆移动　·　右侧拖动环顾　·　点「跑」加速',4200)
  holdWake()
 }else{
  stopGyro(true);stickReset();phoneRun=false;on('#run',false);dropWake()
  $('#ph-rotate').hidden=true
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
  if(walk)exitWalk()
 }
 resize();updateRotate();dirty=true
}
async function enterPhone(){
 setPhone(true)
 if(isTouchDevice){
  try{if(!document.fullscreenElement&&document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen({navigationUI:'hide'})}catch(e){}
  try{if(screen.orientation&&screen.orientation.lock)await screen.orientation.lock('landscape')}catch(e){}
  updateRotate()
 }
}
function exitPhone(){setPhone(false)}
$('#phone').onclick=()=>{phone?exitPhone():enterPhone()}
$('#ph-exit').onclick=exitPhone
$('#ps-go').onclick=enterPhone
$('#ps-paths').onclick=()=>{$('#phoneStart').hidden=true;$('#journeys').click()}
$('#ps-skip').onclick=()=>{$('#phoneStart').hidden=true}
$('#phoneui').addEventListener('contextmenu',e=>e.preventDefault())

let compact=false
$('#speed').onclick=()=>{
 compact=!compact;on('#speed',compact);performanceMode(compact);dirty=true
 notice(compact?'流畅模式 · 降低画面与倒影分辨率':'高清模式',2500)
}
addEventListener('resize',()=>{resize();play.resize();if(phone)updateRotate();if(walk&&activeView===11){cam.fov=bridgeFov();cam.updateProjectionMatrix()}if(!walk&&mode==='all')fly(...whole(),0);dirty=true})
let lastWater=0
const play=player({$,area,cam,ctrl,bikes,floor,
 begin(){stopTour();closeDrawer();keys={}},
 enter(onBike){
  base('scenic');flight=null;keys={};cam.rotation.order='YXZ'
  if(onBike){grip(bikes[0]);ride.bike=bikes[0];ride.on=true;updateHeadPool()}
 },
 leave(){grip(null);updateDial(0);ride.on=false;ride.bike=null;snd.motor(0,false);updateHeadPool();dirty=true},
 manual(b){
  ride.on=false;ride.bike=null;updateHeadPool()
  const x=b.x,z=b.z,a=b.yaw
  startWalk([x,z,x-Math.sin(a),z-Math.cos(a),-.05])
  startRide(b);pitch=-.052;tickRide(0)
  if(isTouchDevice)enterPhone()
 },
 home:()=>reset(),light:toggleWeather,refresh:()=>{dirty=true},
 updateBike(x,z,a,pitch,v,lean,distance){
  snd.motor(v,false)
  const b=bikes[0],y=floor(x,z)
  b.x=x;b.z=z;b.yaw=a
  b.group.position.set(x,y,z);b.group.rotation.set(0,a,-lean,'YXZ');b.steer.rotation.y=-lean
  b.fw.rotation.x=b.rw.rotation.x=-distance/.215
  if(b.pool.visible){b.pool.position.set(x-Math.sin(a)*4,y+.04,z-Math.cos(a)*4);b.pool.rotation.set(-Math.PI/2,a,0,'YXZ')}
  cam.fov=74;cam.position.set(x+.185*Math.sin(a),y+1.513,z+.185*Math.cos(a))
  cam.rotation.set(pitch,a,-lean*.36,'YXZ')
  updateDial(Math.round(v*3.6))
 },
 moveShadow(){shadows(cam.position.x,cam.position.z,cam.position.y>15?420:147)},
 renderNow(){dirty=true}
})
const game=createGame({scene,cam,ride,stick,
 recover(p,a){
  motor.clear()
  if(valid(p.x,p.y)){
   ride.x=p.x;ride.z=p.y;ride.y=floor(p.x,p.y)
   ride.bike.x=p.x;ride.bike.z=p.y
  }
  rideHeading=a;ride.look=ride.lean=ride.steer=0
  tickRide(0);dirty=true
 },
 release(){motor.clear(false);stickReset();keys={};lookId=null;down=null;$('#gh-knob').style.transform='translate(-50%,-50%)'},
 isTouch:()=>isTouchDevice,getYaw:()=>yaw,getRun:()=>phoneRun,
 setRun:v=>{phoneRun=v;on('#run',v)},phoneMode:()=>phone,
 // 退出游戏时若原本在手机横屏模式，直接续上手机漫游（不动全屏与方向锁，避免闪烁）
 resumePhone:()=>{if(phone){if(!walk)startWalk();holdWake()}},
 startWalk,startRide,setShadow,reset,
 registerBike(b){if(b&&!bikes.includes(b))bikes.push(b)},
 stopAll(){
  stopTour();closeDrawer();keys={}
  if(play.active)play.finish('switch')
  if($('#help').open)$('#help').close()
  if($('#paths').open)$('#paths').close()
  if(walk)exitWalk(false)
 },
})
$('#game').onclick=()=>game.open()
$('#ps-race').onclick=()=>{$('#phoneStart').hidden=true;game.open()}
$('#ph-game').onclick=()=>game.open()
const motor=drive(ride,()=>game.active&&game.phase==='ride'&&!game.paused&&ride.on,scene)
const roles=cast(scene,cam,(x,z,y)=>{
 const local=buckets.get(cellKey(x,z))||empty
 return floor(x,z,world?cam.position.y+.14:undefined)>y-.22||(world&&worldObstacle(x,z,.18,cam.position.y+.14))||local.solids.some(s=>hitsSolid(x,z,s))||local.trunks.some(([a,b])=>Math.hypot(a-x,b-z)<.28)
},()=>dirty=true)
for(const id of ['#actors','#ph-actors','#gh-cast'])$(id).onclick=()=>{
 keys={};stickReset();down=null;lookId=null;stopTour();roles.open()
}
let initialChoice=true,ready=false,entry=null
function enterCampus(){
 if(!ready||initialChoice)return
 if(entry==='apply'){
  if(isTouchDevice)enterPhone()
  else startWalk()
 }else if(isTouchDevice)$('#phoneStart').hidden=false
 entry=null
}
$('#cast').onclose=()=>{
 if(initialChoice){
  entry=$('#cast').returnValue;initialChoice=false;enterCampus()
 }else if($('#cast').returnValue==='apply'){
  if(!walk&&!game.active&&!play.active)startWalk()
  else if(walk&&security.stars>0){
   const px=ride.on?ride.x:cam.position.x,pz=ride.on?ride.z:cam.position.z
   security.onDisguiseSwap(px,pz)
  }
 }
 $('#cast').returnValue='';dirty=true
}
for(const id of ['#perspective','#ph-view','#gh-view'])$(id).onclick=()=>{
 roles.toggle()
 if(!walk&&!game.active&&!play.active)startWalk()
 syncHelmetVisuals()
}

// ================= 双模式（校园模式 / GTA 模式）与保卫处保安 =================
let playMode=(()=>{try{return localStorage.getItem('csu.playmode')==='gta'?'gta':'campus'}catch{return 'campus'}})()
let helmetOn=false,helmetBusy=false,eduInterval=0,lifeHudT=0
const lifeDialog=$('#life-dialog'),ticketDialog=$('#ticket-dialog')
ticketDialog.addEventListener('cancel',e=>e.preventDefault())

function syncHelmetVisuals(markDirty=true){
 for(const b of bikes){
  if(b.basketHelmet)b.basketHelmet.visible=!(ride.on&&ride.bike===b&&helmetOn)
 }
 $('#visor').classList.toggle('on',helmetOn&&walk&&!roles.third&&!game.active&&!play.active)
 const rh=$('#ridehelm')
 if(rh){rh.textContent=helmetOn?'已戴头盔':'未戴头盔';rh.classList.toggle('on',helmetOn)}
 const hb=$('#helmet-btn')
 if(hb){
  hb.classList.toggle('on',helmetOn)
  $('#helmet-txt').textContent=helmetBusy?(helmetOn?'摘下中…':'扣卡扣中…'):(helmetOn?'摘头盔':'戴头盔')
 }
 if(markDirty)dirty=true
}

function toggleHelmet(forceInstant=false){
 if(game.active||play.active||ticketDialog.open)return false
 if(helmetBusy)return false
 if(ride.on&&Math.abs(ride.v)>1.12&&!forceInstant){
  snd.bell()
  notice('骑行中双手别离把！先按 S 刹停或减速到 4 km/h 以下再戴 / 摘头盔',3200)
  return false
 }
 const apply=()=>{
  helmetBusy=false
  helmetOn=!helmetOn
  snd.helmetClick(helmetOn)
  syncHelmetVisuals(true)
  notice(helmetOn?'咔哒 · 安全头盔已系好（碰撞时可缓冲护头）':'已摘下安全头盔并放回车筐',2800)
 }
 if(forceInstant){apply();return true}
 helmetBusy=true
 syncHelmetVisuals(false)
 setTimeout(apply,life?.hasBuff()?400:600)
 return true
}

const PLEDGE_LINES=[
 '安全保证书（1/2）：在校园内骑行严守安全车速，经过教学楼与湖畔主动礼让行人；驶出校门上跨校市政主干道必须按 T 戴好头盔、遵守红绿灯。',
 '安全保证书（2/2）：发生擦碰或遇执勤检查主动停下配合，不肇事逃逸、不闯卡、不在主干道违停占道。'
]

let ticketSource='security'
function openTicketModal(offense){
 clearInterval(eduInterval)
 ticketSource=offense.source==='police'?'police':'security'
 keys={};stickReset();down=null;lookId=null
 const isCop=ticketSource==='police'
 $('#ticket-dialog .tk-head h2').textContent=isCop?'市政交通违法告知单':'校园交通处理单'
 $('#ticket-dialog .tk-seal').textContent=isCop?'岳麓交警':'中南保卫'
 $('#tk-reason').textContent=offense.title+(offense.escapedPenalty?' + 逃逸加罚':'')
 $('#tk-spot').textContent=offense.spot
 $('#tk-date').textContent=isCop?'跨校市政主干道执法':('★'.repeat(offense.stars)+' 保卫处现场处理')
 $('#tk-fine').textContent='¥ '+offense.totalFine
 $('#tk-pay').textContent=`校园卡扫码缴罚（-¥${offense.totalFine}）`
 $('#tk-pay').disabled=false
 const eduBtn=$('#tk-edu'),eduBox=$('#tk-edu-box')
 eduBox.hidden=true;eduBox.textContent=''
 if(offense.canEducate){
  const isFirstFree=!isCop&&life.getRecord().fines===0
  eduBtn.hidden=false;eduBtn.disabled=false
  eduBtn.textContent=isCop?`完成 6 秒交通安全宣教（减半至 ¥${Math.round(offense.totalFine*.5)}）`:(isFirstFree?'首次事故签安全保证书（6 秒免罚）':`签署安全保证书（6 秒减半至 ¥${Math.round(offense.totalFine*.5)}）`)
 }else{
  eduBtn.hidden=true
 }
 if(!ticketDialog.open)ticketDialog.showModal()
}

$('#tk-pay').onclick=()=>{
 clearInterval(eduInterval)
 if(ticketSource==='police')crossroads.resolveTicket('pay')
 else security.resolveTicket('pay')
 if(ticketDialog.open)ticketDialog.close()
 refreshLifeDialog()
}
$('#tk-edu').onclick=()=>{
 const eduBtn=$('#tk-edu'),eduBox=$('#tk-edu-box')
 eduBtn.disabled=true;$('#tk-pay').disabled=true
 eduBox.hidden=false
 let sec=6
 const paint=()=>{
  eduBox.textContent=PLEDGE_LINES[sec>3?0:1]+`（剩余 ${sec} 秒…）`
  eduBtn.textContent=(ticketSource==='police'?'交通安全宣教中… ':'签署安全保证书中… ')+sec+'s'
 }
 paint()
 clearInterval(eduInterval)
 eduInterval=setInterval(()=>{
  sec--
  if(sec<=0){
   clearInterval(eduInterval)
   if(ticketSource==='police')crossroads.resolveTicket('educate')
   else security.resolveTicket('educate')
   if(ticketDialog.open)ticketDialog.close()
   refreshLifeDialog()
  }else paint()
 },1000)
}

const life=createCampusLife({
 scene,stations:STATIONS,bikes,notice,
 onChange(){refreshLifeDialog()}
})
const security=createSecurity({
 scene,valid,ride,notice,life,
 onOpenTicket:openTicketModal
})
security.setPlayMode(playMode)
const crossroads=createCrossroads({
 scene,valid,ride,notice,life,
 onOpenTicket:openTicketModal,
 onViolation(ev){story?.onPoliceViolation(ev)}
})
life.onAutoNextDay=()=>{crossroads.nextDay();refreshLifeDialog()}

const storyDialog=$('#story-dialog'),storyResult=$('#story-result')
let lastStoryResult=null

function spawnForStory(sp,opts={}){
 if(ride.on)stopRide(true)
 const startPos=near(sp.x,sp.z)
 if(!walk)startWalk([startPos.x,startPos.z,sp.tx,sp.tz,-.04])
 else{
  cam.position.copy(startPos)
  yaw=Math.atan2(startPos.x-sp.tx,startPos.z-sp.tz);pitch=-.04
  setShadow();dirty=true
 }
 const targetYaw=Math.atan2(startPos.x-sp.tx,startPos.z-sp.tz)
 if(!sp.mounted){
  const b0=bikes[0]
  b0.x=610;b0.z=211;b0.yaw=Math.atan2(-(608-610),-(242-211));b0.ridden=false;b0.battery=opts.battery??100
  const gy=floor(b0.x,b0.z)
  b0.group.position.set(b0.x,gy,b0.z);b0.group.rotation.set(0,b0.yaw,0,'YXZ');b0.group.visible=true
  updateNearBike()
 }else{
  if(!bonus){
   const s=makeScooter()
   bonus={...s,id:bikes.length,name:'主线任务电单车',ridden:false,battery:100}
   s.group.userData.bike=bonus;scene.add(s.group,s.pool);bikes.push(bonus)
  }
  Object.assign(bonus,{x:startPos.x,z:startPos.z,yaw:targetYaw,ridden:false,battery:opts.battery??100})
  bonus.group.position.set(startPos.x,floor(startPos.x,startPos.z),startPos.z)
  bonus.group.rotation.set(0,targetYaw,0,'YXZ')
  bonus.group.visible=true;bonus.pool.visible=false
  startRide(bonus)
 }
 if(opts.helmet===true){helmetOn=true;syncHelmetVisuals(true)}
 else if(opts.helmet===false){helmetOn=false;syncHelmetVisuals(true)}
}

function fmtSec(s){
 const m=Math.floor(s/60),r=s%60
 return `${String(m).padStart(2,'0')}:${String(r).padStart(2,'0')}`
}

function showStoryResult(res){
 lastStoryResult=res
 keys={};stickReset();down=null;lookId=null
 const cardEl=$('#sr-card')
 cardEl.classList.toggle('fail',!res.passed)
 $('#sr-badge').textContent=res.passed?res.rank:'FAIL'
 $('#sr-tag').textContent=res.passed?`MISSION PASSED · ${res.ch.code}`:`MISSION FAILED · ${res.ch.code}`
 $('#sr-title').textContent=res.passed?`《${res.ch.title}》通关！`:`《${res.ch.title}》未通过`
 $('#sr-desc').textContent=res.passed
  ?(res.ch.id===12
   ?'恭喜你骑遍潇湘、麓南、后湖与岳麓山校本部，通关全部 12 章主线剧情！已授予「中南传奇毕业生」荣誉称号并永久解锁 TURBO 极速！'
   :`${res.rank==='S'?'完美表现，零失误高分冲线！':res.rank==='A'?'稳健高效，顺利完成本章任务！':'压哨通关！可重玩冲击 S 级评价。'} 校园卡已入账 +¥${res.totalPay}${res.bonus?`（含评价奖励 +¥${res.bonus}）`:''}。`)
  :(res.failReason||'未能达成任务条件，调整节奏再试一次吧！')
 $('#sr-time').textContent=fmtSec(res.elapsed)
 $('#sr-dist').textContent=(res.distM/1000).toFixed(2)+' km'
 $('#sr-pay').textContent=res.passed?`+¥${res.totalPay}`:'¥0'
 const nextBtn=$('#sr-next')
 nextBtn.hidden=!(res.passed&&res.nextId)
 if(res.nextId){
  const nch=CHAPTERS.find(c=>c.id===res.nextId)
  nextBtn.textContent=`下一章：${nch.code} ${nch.title.split('：')[0]} →`
 }
 if(!storyResult.open)storyResult.showModal()
 refreshStoryDialog()
}

const story=createStory({
 scene,notice,life,security,crossroads,
 getWeather:()=>eve,
 setWeather:v=>{if(eve!==v){eve=v;time()}},
 getPlayMode:()=>playMode,
 setPlayMode,
 spawnForStory,
 onResult:showStoryResult,
 onChange(){refreshStoryDialog()}
})

function refreshStoryDialog(){
 const p=story.getProgress()
 $('#sd-prog').textContent=`${p.cleared} / ${p.total} 章`
 $('#sd-time').textContent=p.totalSec>0?fmtSec(p.totalSec):`约 ${Math.round(p.totalEstMin)} 分钟`
 $('#sd-rank').textContent=p.champion?'中南传奇毕业生':(p.cleared>0?`已解锁至第 ${p.unlocked} 章`:'新生启程')
 $('#sd-free').textContent=p.freeSelect?'自由选关：开':'自由选关：关'
 $('#sd-free').classList.toggle('on',!!p.freeSelect)
 const nextCh=CHAPTERS.find(c=>!p.records[c.id])||CHAPTERS[0]
 $('#sd-continue').textContent=p.cleared>=p.total?'重游终章 · 环游大中南':`出发：${nextCh.code} ${nextCh.title.split('：')[0]}`
 $('#sd-continue').onclick=()=>{storyDialog.close();story.startChapter(nextCh.id)}
 const grid=$('#sd-list');grid.innerHTML=''
 for(const ch of CHAPTERS){
  const rec=p.records[ch.id]
  const locked=!p.freeSelect&&ch.id>p.unlocked
  const btn=document.createElement('button')
  btn.className='sd-item'+(rec?' done':'')+(locked?' locked':'')+(story.currentId===ch.id?' active':'')
  btn.disabled=locked
  btn.innerHTML=`<div class="sd-top"><b>${ch.code} · ${ch.zone}</b><span class="sd-pill ${rec?'rank-'+rec.rank:''}">${rec?rec.rank+' 级':locked?'未解锁':`约 ${ch.estMin}m`}</span></div><strong>${ch.title}</strong><p>${ch.brief}</p><div class="sd-foot"><span>限时 ${fmtSec(ch.limitSec)}</span><span>奖励 ¥${ch.reward}</span><em>${rec?`最佳 ${fmtSec(rec.bestSec)} · 重玩`:locked?'先通前章':'开始任务 ▸'}</em></div>`
  btn.onclick=()=>{storyDialog.close();story.startChapter(ch.id)}
  grid.appendChild(btn)
 }
}

function openStoryDialog(){
 if(game.active||play.active||ticketDialog.open)return
 keys={};stickReset();down=null;lookId=null;stopTour()
 refreshStoryDialog()
 if(!storyDialog.open)storyDialog.showModal()
}

for(const id of ['#story-open','#ph-story'])$(id).onclick=openStoryDialog
$('#story-dialog .close').onclick=()=>storyDialog.close()
$('#sd-free').onclick=()=>{
 const on=story.toggleFreeSelect()
 refreshStoryDialog()
 notice(on?'已开启自由选关：全部 12 章主线剧情可直接体验！':'已恢复顺序解锁模式',2800)
}
$('#sd-reset').onclick=()=>{
 story.abort(true);story.resetProgress();refreshStoryDialog()
 notice('已重置 12 章主线剧情进度',2600)
}
$('#sr-next').onclick=()=>{storyResult.close();if(lastStoryResult?.nextId)story.startChapter(lastStoryResult.nextId)}
$('#sr-retry').onclick=()=>{storyResult.close();if(lastStoryResult?.ch)story.startChapter(lastStoryResult.ch.id)}
$('#sr-close').onclick=()=>storyResult.close()

function setPlayMode(m,silent=false){
 playMode=m==='gta'?'gta':'campus'
 try{localStorage.setItem('csu.playmode',playMode)}catch{}
 security.setPlayMode(playMode)
 if(playMode==='campus'){
  turboBike=false;nearHijack=null
  if(life.getTask()?.kind==='speed')life.cancelTask()
  refreshRideUI()
 }
 const isGta=playMode==='gta'
 for(const id of ['#mode-campus','#ld-mode-campus'])$(id)?.classList.toggle('on',!isGta)
 for(const id of ['#mode-gta','#ld-mode-gta'])$(id)?.classList.toggle('on',isGta)
 const pm=$('#ph-mode')
 if(pm){pm.textContent=isGta?'GTA 模式':'校园模式';pm.classList.toggle('on',isGta)}
 refreshLifeDialog()
 if(!silent){
  snd.bell()
  notice(isGta
   ?'已切换至【GTA 模式】：电车解禁至 45 km/h、可按 F 征用路过车流电动车、开启 1～3 星保卫处追击与极速测速挑战！'
   :'已切换至【校园模式】：遵循新国标 25 km/h 真实限速与合规骑行，车流礼让、碰撞后保安和平处置（¥20）',4800)
 }
}

function refreshLifeDialog(){
 const rec=life.getRecord(),isGta=playMode==='gta'
 const lpTag=$('#lp-tag')
 if(security.stars>0){
  lpTag.textContent=(isGta?'★'.repeat(security.stars)+' ':'')+'保卫处处置'
  lpTag.classList.add('check')
 }else{
  lpTag.textContent=isGta?'GTA 自由':'安保正常'
  lpTag.classList.remove('check')
 }
 $('#lp-money').textContent='¥'+rec.money.toFixed(1)
 const lh=$('#lp-helm')
 if(lh){lh.textContent='信用 '+rec.credit;lh.classList.toggle('on',rec.credit>=80)}
 syncHelmetVisuals(false)
 if(!lifeDialog.open)return
 $('#ld-money').textContent='¥'+rec.money.toFixed(1)
 $('#ld-credit').textContent=String(rec.credit)
 $('#ld-praise').textContent=String((rec.deliveries||0)+(rec.classesOnTime||0)+(rec.speedWins||0))
 $('#ld-esc').textContent=`${rec.fines} / ${rec.escapes}`
 $('#ld-week').textContent=(isGta?'GTA 模式':'校园模式')+' · 第 '+crossroads.getSchedule().week+' 周 · 周'+('一二三四五六日'[crossroads.getSchedule().day])+(crossroads.isDuty?'（校外市政路查头盔）':'（市政路平峰）')
 $('#ld-speed-sub').textContent=isGta?'不撞人、达标冲过测速点赚 ¥22–34':'需切至 GTA 模式解锁极速测速'
 $('#ld-intel').textContent=(crossroads.isDuty?'【今日市政交警执勤】靳江路/清水路/后湖路 4 大校外路口今日查头盔与红绿灯（校内不查），出校门请按 T 戴头盔！ ':'【校外市政路平峰】今日无交警设卡，但仍需礼让 4 大跨校红绿灯路口。 ')
  +(isGta
   ?'GTA 模式解禁电车最高 45 km/h、按 F 强征路过电动车与 1–3 星保卫处追击；按 K 打开 12 章主线剧情模式（全程约 1 小时通关）。'
   :'校园模式遵循新国标 25 km/h 限速与合规骑行，校内事故由保安和平处置（¥20）；按 K 可随时体验 12 章主线剧情模式！')
 const logsEl=$('#ld-logs');logsEl.innerHTML=''
 for(const item of rec.logs.slice(0,8)){
  const row=document.createElement('div');row.className='ld-log'
  const sign=item.delta>0?`+¥${item.delta}`:item.delta<0?`-¥${Math.abs(item.delta)}`:'记录'
  row.innerHTML=`<div><b>${item.t}</b> <span>${item.msg}</span></div><b class="${item.delta>0?'pos':item.delta<0?'neg':''}">${sign}</b>`
  logsEl.appendChild(row)
 }
}

function openLifeDialog(){
 if(game.active||play.active)return
 keys={};stickReset();down=null;lookId=null;stopTour()
 if(!lifeDialog.open)lifeDialog.showModal()
 refreshLifeDialog()
}
for(const id of ['#life-open','#ph-life','#life-open-pill'])$(id).onclick=openLifeDialog
for(const id of ['#mode-campus','#ld-mode-campus'])$(id).onclick=()=>setPlayMode('campus')
for(const id of ['#mode-gta','#ld-mode-gta'])$(id).onclick=()=>setPlayMode('gta')
$('#ph-mode').onclick=()=>setPlayMode(playMode==='gta'?'campus':'gta')
$('#life-dialog .close').onclick=()=>lifeDialog.close()
$('#ld-helmet').onclick=()=>{lifeDialog.close();if(!walk)startWalk();toggleHelmet()}
$('#ld-topup').onclick=()=>{life.resetWallet();refreshLifeDialog()}
$('#ld-clearstar').onclick=()=>{
 lifeDialog.close()
 if(security.stars>0)security.surrenderNow()
 else notice('当前没有保卫处警戒，无需处理',2400)
}
$('#ld-errand').onclick=()=>{
 lifeDialog.close()
 if(!walk)startWalk()
 const p=ride.on?{x:ride.x,z:ride.z}:{x:cam.position.x,z:cam.position.z}
 life.startErrand(p.x,p.z)
}
$('#ld-class').onclick=()=>{
 lifeDialog.close()
 if(!walk)startWalk()
 const p=ride.on?{x:ride.x,z:ride.z}:{x:cam.position.x,z:cam.position.z}
 life.startEarlyClass(p.x,p.z)
}
$('#ld-speed').onclick=()=>{
 if(playMode!=='gta'){setPlayMode('gta')}
 lifeDialog.close()
 if(!walk)startWalk()
 const p=ride.on?{x:ride.x,z:ride.z}:{x:cam.position.x,z:cam.position.z}
 life.startSpeedTrap(p.x,p.z)
}
setPlayMode(playMode,true)
$('#lt-cancel').onclick=()=>{if(story.active)story.abort();else life.cancelTask()}
$('#ld-nextday').onclick=()=>{
 const r=crossroads.nextDay();refreshLifeDialog()
 notice(`已切换至第 ${r.week} 周 · 周${'一二三四五六日'[r.day]}（${r.duty?'校外市政路今日有交警查头盔':'今日市政路平峰无抽查'}）`,3400)
}
$('#ld-open-story').onclick=()=>{lifeDialog.close();openStoryDialog()}
$('#helmet-btn').onclick=()=>toggleHelmet()

function runContextAction(){
 if(game.active||play.active||ticketDialog.open)return
 if(crossroads.mode==='chase'||crossroads.mode==='warn'){crossroads.surrenderNow();return}
 if(security.stars>0){security.surrenderNow();return}
 if(!ride.on&&fieldBook?.guide){fieldBook.interact();return}
 if(life.getNearShop()){life.interactShop();return}
 if(!ride.on&&fieldBook?.prompt())fieldBook.interact()
}
$('#act-btn').onclick=runContextAction

function updateLifeHUD(){
 const activeFree=walk&&!game.active&&!play.active
 const px=ride.on?ride.x:cam.position.x,pz=ride.on?ride.z:cam.position.z
 if(ride.on&&ride.bike){
  const bat=Math.round(ride.bike.battery??100)
  const el=$('#ridebat')
  if(el){el.textContent='电 '+bat+'%';el.classList.toggle('low',bat<20)}
 }
 const hb=$('#helmet-btn')
 hb.hidden=!activeFree

 // GTA 模式警戒星级条（校园模式不显示街头通缉星级）
 const shud=security.getHUDState(px,pz)
 const wp=$('#wanted-pill')
 if(!activeFree||shud.stars===0||playMode!=='gta'){
  wp.hidden=true
 }else{
  wp.hidden=false
  wp.classList.toggle('evading',!!shud.evading)
  wp.classList.toggle('chase',shud.mode==='chase')
  $('#wp-label').textContent=shud.evading?'正在摆脱视线':shud.stars>=2?'保安追击中':'保卫处赶来'
  const starNodes=$('#wp-stars').children
  for(let i=0;i<starNodes.length;i++)starNodes[i].classList.toggle('lit',i<shud.stars)
 }

 // 顶部事故、保卫处追击与跨校市政红绿灯/交警查头盔状态条
 const ca=$('#cop-alert'),caTxt=$('#ca-txt'),caBar=$('#ca-bar'),caFill=$('#ca-fill')
 const chud=crossroads.getHUDState(px,pz)
 if(!activeFree){
  ca.hidden=true
 }else if(shud.lockedSec>0){
  ca.hidden=false;ca.className='flagged';caBar.hidden=true
  caTxt.textContent=`现场安全整顿中 · 请原地等待 ${Math.ceil(shud.lockedSec)} 秒后继续骑行`
 }else if(chud.mode==='chase'){
  ca.hidden=false;ca.className='chase';caBar.hidden=!chud.evading
  caFill.style.transform=`scaleX(${chud.escapePct/100})`
  caTxt.textContent=chud.evading
   ?`市政交警铁骑追击 · 摆脱进度 ${chud.escapePct}%（距交警 ${chud.dist}m）`
   :`市政交警铁骑距你 ${chud.dist}m（${chud.reason}）· 靠边按 E 配合（¥50）或加速脱身`
 }else if(chud.mode==='warn'){
  ca.hidden=false;ca.className='warn';caBar.hidden=true
  caTxt.textContent=`前方市政交警查头盔（${chud.spot}）· 立刻刹停按 T 戴好头盔免罚，或加速闯卡！`
 }else if(shud.stars>0){
  ca.hidden=false
  ca.className=shud.mode==='chase'?'chase':'warn'
  caBar.hidden=!(playMode==='gta'&&shud.evading)
  caFill.style.transform=`scaleX(${shud.escapePct/100})`
  if(playMode==='campus'){
   caTxt.textContent=`校保卫处保安距你 ${shud.dist}m（${shud.reason}）· 请原地停下按 E 配合处理（罚款 ¥20）`
  }else{
   caTxt.textContent=shud.evading
    ?`正在消星 ${shud.escapePct}% · 距最近保安 ${shud.dist}m（保持距离即可脱身）`
    :`校保卫处保安距你 ${shud.dist}m（${shud.reason}）· 停下按 E 配合（¥20）或加速跑路`
  }
 }else if(chud.mode==='signal'){
  ca.hidden=false;ca.className=chud.state==='red'?'red':chud.state==='yellow'?'yellow':''
  caBar.hidden=true
  const sLabel=chud.state==='red'?'红灯禁行':chud.state==='yellow'?'黄灯减速':'绿灯通行'
  caTxt.textContent=`${chud.spot} · ${sLabel} ${chud.rem}s`+(chud.duty?(helmetOn?' · 交警执勤（头盔合规 ✓）':' · 交警查头盔！请停车按 T 戴盔'):' · 跨校市政路口')
 }else{
  ca.hidden=true
 }

 // 情景互动按钮（配合交警/保安处理 / 门店买奶茶吃饭）
 const ab=$('#act-btn'),abTxt=$('#act-txt')
 const shop=life.getNearShop()
 const talk=activeFree&&!ride.on&&fieldBook?.prompt()
 if(activeFree&&(chud.mode==='chase'||chud.mode==='warn')){
  ab.hidden=false;ab.classList.remove('shop')
  abTxt.textContent='靠边配合市政交警处理'
 }else if(activeFree&&shud.stars>0){
  ab.hidden=false;ab.classList.remove('shop')
  abTxt.textContent='停下配合保安处理'
 }else if(activeFree&&shop&&(!fieldBook?.guide||ride.on)){
  ab.hidden=false;ab.classList.add('shop')
  abTxt.textContent=`${shop.name} · ${shop.item.split('（')[0]} ¥${shop.price}`
 }else if(talk){
  ab.hidden=false;ab.classList.add('shop');abTxt.textContent=talk
 }else{
  ab.hidden=true
 }

 // 右上角任务追踪卡（优先显示 12 章主线剧情，其次显示自由跑腿/早八/测速）
 const sth=story.getHUDState(px,pz,yaw)
 const tk=life.getTask(),lt=$('#life-task')
 if(!activeFree||(!sth&&!tk)){
  lt.hidden=true
 }else if(sth){
  lt.hidden=false
  $('#lt-kind').textContent=`${sth.code} · 目标 ${sth.stepIdx+1}/${sth.stepTotal} · ${sth.zone}`
  $('#lt-title').textContent=sth.title
  const extras=[]
  if(sth.requireHelmet)extras.push(helmetOn?'头盔 ✓':'需按 T 戴盔')
  if(sth.maxCrashes!=null)extras.push(`重撞 ${sth.crashes}/${sth.maxCrashes}`)
  if(sth.speedLimitKmh)extras.push(`限速 ≤${sth.speedLimitKmh}`)
  $('#lt-desc').textContent=sth.label+(extras.length?`（${extras.join(' · ')}）`:'')
  $('#lt-dist').textContent=sth.kind==='helmet'||sth.kind==='evade'?sth.kind==='helmet'?'原地按 T 戴盔':'摆脱追击消星':`${sth.arrow} · ${sth.dist} m`
  const sec=sth.left
  $('#lt-time').textContent=`${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`
 }else{
  lt.hidden=false
  $('#lt-kind').textContent=tk.kind==='errand'?(tk.stage==='pickup'?'CAMPUS ERRAND · 取餐':'CAMPUS ERRAND · 送达'):tk.kind==='speed'?'SPEED TRAP · 极速测速':'MORNING ROLL-CALL'
  $('#lt-title').textContent=tk.title
  $('#lt-desc').textContent=tk.desc
  const dist=Math.round(d2(px,pz,tk.x,tk.z))
  $('#lt-dist').textContent=`距目标 ${dist} m`
  const sec=Math.max(0,Math.ceil(tk.left))
  $('#lt-time').textContent=`${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`
 }
}
refreshLifeDialog()

let viewCam=cam
function frame(t){
 const dt=Math.min(play.active ? .25 : .075,(t-last)/1000);last=t
 if(world&&$('#cast').open&&!worldLayer?.busy&&!dirty){
  requestAnimationFrame(frame);return
 }
 if(bonus){
  const show=!game.active&&(!play.active||!ride.on)
  if(bonus.group.visible!==show){bonus.group.visible=show;dirty=true}
 }
 const ambient=walk||play.active||game?.active?cam.position:ctrl.target
 snd.tick(dt,{x:ambient.x,z:ambient.z,y:cam.position.y,walk,riding:ride.on,scenic:play.active,game:!!game?.active,phase:game?.phase||'',paused:!!game?.paused,dusk:eve})
 updateBook()
 if(play.active){
  roles.view({walk:false,ride,game,meters,yaw,pitch,dt})
  play.tick(dt)
  if(dirty){render();dirty=false}
  requestAnimationFrame(frame);return
 }
 if(tour&&t>stopAt)advance()
 if(walk){if(!notebook?.visible&&!fieldBook?.open&&!exchange.open&&!$('#cast').open&&!lifeDialog.open&&!ticketDialog.open&&!storyDialog.open&&!storyResult.open)tickWalk(dt)}
 else{
  if(flight){
   const f=flight,k=Math.max(0,Math.min(1,(t-f.t)/f.duration)),u=k*k*(3-2*k)
   ctrl.target.lerpVectors(f.from,f.to,u);cam.position.lerpVectors(f.start,f.p,u);cam.position.y+=Math.sin(Math.PI*u)*f.arc
   if(k>=1){flight=null;setShadow()}
   dirty=true
  }else if(tour)cam.position.sub(ctrl.target).applyAxisAngle(V(0,1,0),dt*.078).add(ctrl.target)
  ctrl.update()
  if(ctrl.target.x< -1460||ctrl.target.x>1580||ctrl.target.z< -2740||ctrl.target.z>780){
   ctrl.target.clamp(V(-1460,0,-2740),V(1580,32,780));dirty=true
  }
 }
 if(game.active&&!game.paused){game.tick(dt);dirty=true}
 if(game.active&&(game.phase==='crash'||game.phase==='over'))motor.clear()
 const px=ride.on?ride.x:cam.position.x,pz=ride.on?ride.z:cam.position.z
 const pVx=ride.on?-Math.sin(rideHeading)*ride.v:0,pVz=ride.on?-Math.cos(rideHeading)*ride.v:0
 const freeLive=walk&&!play.active
 notebook?.tick()
 fieldBook?.tick({x:px,z:pz,yaw,active:freeLive&&!game.active&&!ride.on,t,dt})
 setTrafficObserver(px,pz,freeLive,isCar=>{if(isCar)snd.horn();else snd.bell()})
 setWalkerObserver(px,pz,pVx,pVz,ride.on,freeLive)
 const boosting=!!(keys.ShiftLeft||keys.ShiftRight||phoneRun)
 life.tick(dt,{walk,riding:ride.on,bike:ride.bike,v:ride.v,boosting,px,pz,gameActive:game.active,playActive:play.active})
 security.tick(dt,{walk,riding:ride.on,px,pz,gameActive:game.active,playActive:play.active})
 crossroads.tick(dt,{walk,riding:ride.on,px,pz,v:ride.v,helmetOn,gameActive:game.active,playActive:play.active,storyActive:story.active})
 story.tick(dt,{walk,riding:ride.on,px,pz,v:ride.v,helmetOn,gameActive:game.active,playActive:play.active})
 lifeHudT+=dt
 if(lifeHudT>.12){lifeHudT=0;updateLifeHUD()}
 const hand=ride.bike?.steer.getObjectByName('骑手 · 双手与夹克')
 viewCam=roles.view({walk,ride,game,meters,yaw,pitch,dt,hand,heldBook:book?.visible?book:null,helmetOn:helmetOn&&!game.active})
 if(dirty||worldLayer?.dirty){layout();render(viewCam);notebook?.afterRender();dirty=false;lastWater=t}
 else if(cam.position.y<225&&t-lastWater>(compact?95:security.stars>0?24:42)&&!document.hidden&&!$('#help').open){
  if(walk&&!phone&&!game?.active&&mini.offsetWidth)mapDraw()
  render(viewCam);lastWater=t
 }
 requestAnimationFrame(frame)
}
async function init(){
 if(world){
  lensMode=scenicCamera({scene,cam,ctrl,shadows,toggleWeather,clear:()=>{notebook?.end();base('custom');flight=null;keys={};stickReset()},back:()=>{mode='core';startWalk()},refresh:()=>dirty=true})
  if(world.landscape){
   notebook=createNotebook({
    available:()=>!ride.on&&!game.active&&!play.active&&!security.stars&&!story.active&&!life.getTask()&&crossroads.mode!=='chase',
    visit:visitModel,look:index=>lensMode.showPoint(index),
    stop:()=>{keys={};stickReset();lookId=null;down=null;stopTour()},
    notice,reward:(n,source,title)=>life.addMoney(n,source,title),canvas:draw.domElement,invalidate:()=>dirty=true,
    location:()=>({x:cam.position.x,y:cam.position.y+.14,z:cam.position.z,yaw,active:walk&&!ride.on&&!game.active&&!play.active&&!story.active&&!lensMode?.active,loading:!!worldLayer?.busy})
   })
  }
  fieldBook=createFieldBook({
   atlas:notebook?()=>notebook.open():null,
   mode:()=>playMode,toggleMode:()=>setPlayMode(playMode==='campus'?'gta':'campus'),
   scene,notice,travel:view=>startWalk(view),
   release:()=>{keys={};stickReset();lookId=null;down=null;stopTour()},
   player:()=>({x:cam.position.x,z:cam.position.z,y:cam.position.y,who:roles.who}),
   canTravel:()=>!ride.on&&!game.active&&!play.active&&!security.stars&&!story.active&&!life.getTask()&&crossroads.mode!=='chase'
  })
 }
 const photo=world&&views3D[requestedView3D]
 if(world&&new URLSearchParams(location.search).get('light')==='sunset')eve=true
 resize();if(!photo)roles.open(true);else initialChoice=false
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));await load();time();if(photo)lensMode.show(requestedView3D);else fly(...home(),0);refreshRideUI();updateHeadPool();frame(performance.now());$('#loading').hidden=true
 ready=true;if(!photo)enterCampus()
}
if(/[?&]debug\b/.test(location.search)){
 window.__v7=()=>({walk,phone,yaw:+yaw.toFixed(3),pitch:+pitch.toFixed(3),x:+cam.position.x.toFixed(2),z:+cam.position.z.toFixed(2),run:phoneRun,gyro:gyroOn,stick:{x:+stick.x.toFixed(2),y:+stick.y.toFixed(2),active:stick.active},fov:+cam.fov.toFixed(1),cls:document.body.className,ride:ride.on,bike:ride.bike?ride.bike.id:-1,near:nearBike?nearBike.id:-1,rv:+ride.v.toFixed(2),heading:+rideHeading.toFixed(3),look:+ride.look.toFixed(2),kmh:+$('#ridekmh').textContent,bikes:bikes.map(b=>b.ridden?1:0).join(''),pool:bikes.map(b=>b.pool.visible?1:0).join('')})
 window.__cam=(x,y,z,tx,ty,tz,fov=41)=>{flight=null;tour=null;walk=false;cam.fov=fov;cam.updateProjectionMatrix();cam.position.set(x,y,z);ctrl.target.set(tx,ty,tz);ctrl.enabled=true;ctrl.update();setShadow();dirty=true;return __v7()}
 window.__shoreTest=()=>{
  // Find a clear approach to an actual lake polygon, then walk forward.
  for(const bank of area.lake)for(const [x,z] of bank){
   for(let k=0;k<16;k++){
    const a=k*Math.PI/8,dx=Math.sin(a),dz=Math.cos(a)
    if(!valid(x+dx,z+dz)||valid(x-dx*.5,z-dz*.5)||!inside(x-dx*.5,z-dz*.5,area.lake))continue
    if(deck(x,z)||inside(x,z,area.bridges)||inside(x,z,area.islands))continue
    startWalk([x+dx,z+dz,x,z,-.08]);return true
   }
  }
  return false
 }
 window.__bonus=()=>({third:roles.third,following:viewCam!==cam,role:roles.who,slip:ride.slip,jet:!!motor.jet,jetKind:motor.kind,nitro:motor.charge,jetTime:motor.time,hold:motor.hold,rest:motor.rest,blink,book:!!book?.visible,...mirrorState(),mirrors:ride.on?[-1,1].map(s=>{
  const p=ride.bike.steer.localToWorld(V(s*.39,1.44,-.011)).project(cam)
  return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2]
 }):[]})
 window.__audioState=()=>snd.state
 window.__game=()=>game.debug()
 window.__advanceRace=(n,dt)=>{
  for(let i=0;i<n&&game.phase==='ride'&&!game.paused;i++){tickRide(dt);game.tick(dt)}
  dirty=true;return game.debug()
 }
 window.__gameCmd=(c,v)=>game.cmd(c,v)
 window.__life=()=>({
  playMode,helmetOn,helmetBusy,turboBike,
  security:security.debug(),
  crossroads:crossroads.getSchedule(),
  story:story.getProgress(),
  storyActive:story.active,
  life:life.getRecord(),
  task:life.getTask(),
  nearShop:life.getNearShop()?.name||null,
  battery:ride.bike?.battery??null,
  ticketOpen:ticketDialog.open,
  lifeOpen:lifeDialog.open,
  copAlert:$('#cop-alert').hidden?'':$('#ca-txt').textContent
 })
 window.__lifeCmd=(c,v)=>{
  if(c==='mode')return setPlayMode(v),__life()
  if(c==='helmet')return toggleHelmet(true),__life()
  if(c==='incident'){const p=ride.on?{x:ride.x,z:ride.z}:{x:cam.position.x,z:cam.position.z};security.reportIncident({kind:'ped',title:'校内骑行撞到步行同学',spot:nearestPlaceName(p.x,p.z),px:p.x,pz:p.z,severe:!!v});return __life()}
  if(c==='errand'){const p=ride.on?{x:ride.x,z:ride.z}:{x:cam.position.x,z:cam.position.z};life.startErrand(p.x,p.z);return __life()}
  if(c==='class'){const p=ride.on?{x:ride.x,z:ride.z}:{x:cam.position.x,z:cam.position.z};life.startEarlyClass(p.x,p.z);return __life()}
  if(c==='speed'){const p=ride.on?{x:ride.x,z:ride.z}:{x:cam.position.x,z:cam.position.z};life.startSpeedTrap(p.x,p.z);return __life()}
  if(c==='ride0'){if(!walk)startWalk();startRide(bikes[0]);return __life()}
  if(c==='surrender')return security.surrenderNow(),__life()
  if(c==='clear')return security.clearWanted(),__life()
  if(c==='pay')return $('#tk-pay').click(),__life()
  return __life()
 }
}
init().catch(e=>{if($('#cast').open)$('#cast').close();$('#loading').textContent='加载失败，请使用新版 Chrome 或 Edge 打开。'+e.message;console.error(e)})



