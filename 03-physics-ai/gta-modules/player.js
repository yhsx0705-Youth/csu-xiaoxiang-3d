// Scenic shots and guided riding share the same camera as free exploration.
import {aerialTitles,aerialFrame,makeTrack} from './journeys.js'
export function player({$,area,cam,ctrl,bikes,floor,begin,enter,leave,manual,home,light,refresh,updateBike,moveShadow,renderNow}){
 const track=makeTrack(area.rideRoute),range=$('#playhead'),dialog=$('#paths')
 const stops=[['新校区入口 → 图书馆',236],['体育区出发',0],['玉带路下穿',676],['中轴林荫道',1300],['教学楼连廊',1575],['图书馆前坪',1790],['体育馆外场',293],['体育场东看台',384]]
 const alongRoute=stops.slice().sort((a,b)=>a[1]-b[1])
 const bar=$('#playbar')
 let active=false,index=-1,distance=0,progress=0,paused=false,duration=1,original,previous=-1
 function choice(parent,title,fn){
  const button=document.createElement('button');button.textContent=title
  button.onclick=()=>{dialog.close();fn()}
  $(parent).append(button)
 }
 aerialTitles.forEach((t,i)=>choice('#flights',t,()=>start(i,0)))
 stops.forEach(([t,d])=>choice('#rides',t,()=>start(-1,d)))
 $('#journeys').onclick=()=>{begin();dialog.showModal()}
 $('#paths .close').onclick=()=>dialog.close()
 $('#take').onclick=()=>finish('manual')
 $('#endTrack').onclick=()=>finish('home')
 $('#nextTrack').onclick=()=>{const next=index<0?(alongRoute.find(([t,d])=>d>distance+1)?.[1]??0):0;const i=index<0?-1:(index+1)%aerialTitles.length;finish('switch');start(i,next)}
 $('#trackLight').onclick=()=>{light();moveShadow();refresh()}
 range.oninput=()=>{progress=range.value/1000;distance=track.length*progress;seek(true)}
 function pause(v){paused=v;$('#pauseTrack').textContent=paused?'继续':'暂停'}
 function start(i,d){
  enter(i<0)
  active=true;index=i;distance=d;progress=d/track.length;previous=-1
  if(i<0){
   const b=bikes[0]
   original=[b.x,b.z,b.yaw]
   b.ridden=true
  }
  ctrl.enabled=false
  document.body.classList.add('screening')
  bar.hidden=false;$('#take').hidden=i>=0;pause(false);seek(true)
 }
 function seek(force=false){
  if(index<0){
   const p=track.point(distance)
   const ease=Math.max(0,1-(track.length-distance)/19)
   const settle=ease*ease*(3-2*ease)
   const angle=track.angle(distance)*(1-settle) + (-Math.PI/2+.03)*settle
   const a=track.angle(distance+3.2),b=track.angle(distance-3.2)
   const bend=Math.atan2(Math.sin(a-b),Math.cos(a-b))
   const speed=Math.min(8.2,4.1+4.4*Math.exp(-Math.abs(bend)*4),Math.sqrt(4.1*Math.max(0,track.length-distance)))
   const pitch=-.052+.39*Math.atan2(floor(...track.point(distance+2).toArray())-floor(...track.point(distance-2).toArray()),4)+.262*settle
   updateBike(p.x,p.y,angle,pitch,speed,Math.max(-.16,Math.min(.16,-bend*.35*(1-settle))),distance)
   $('#shotTitle').textContent=stops.filter(s=>s[1]<=distance).reduce((a,b)=>b[1]>a[1]?b:a)[0]
   if(force||Math.abs(previous-distance)>42){moveShadow();previous=distance}
  }else{
   duration=aerialFrame(cam,index,progress)
   $('#shotTitle').textContent=aerialTitles[index]
   if(force||Math.abs(previous-progress)>.24){moveShadow();previous=progress}
  }
  range.value=progress*1000
  renderNow()
 }
 function tick(dt){
  if(paused||document.hidden)return
  if(index<0){
   const bend=track.angle(distance+3)-track.angle(distance-3)
   const speed=Math.min(8.2,4.1+4.4*Math.exp(-Math.abs(Math.atan2(Math.sin(bend),Math.cos(bend)))*4),Math.max(.6,Math.sqrt(4.1*(track.length-distance))))
   distance=Math.min(track.length,distance+speed*dt)
   progress=distance/track.length
  }else progress=Math.min(1,progress+dt/duration)
  seek()
  if(progress>=1){pause(true);$('#pauseTrack').textContent='重播'}
 }
 $('#pauseTrack').onclick=()=>{
  if(progress>=1){progress=distance=0;seek(true);pause(false)}
  else pause(!paused)
 }
 function finish(reason){
  if(!active)return
  active=false
  document.body.classList.remove('screening','clean')
  bar.hidden=true;ctrl.enabled=true;cam.fov=41;cam.updateProjectionMatrix()
  if(index<0){
   const b=bikes[0]
   b.ridden=false
   if(reason==='manual'){manual(b);return}
   ;[b.x,b.z,b.yaw]=original
   b.group.position.set(b.x,floor(b.x,b.z),b.z);b.group.rotation.set(0,b.yaw,0,'YXZ');b.steer.rotation.y=0
  }
  leave()
  if(reason==='home')home()
 }
 return {get active(){return active},tick,finish,seek,resize(){if(active)seek(true)}}
}
