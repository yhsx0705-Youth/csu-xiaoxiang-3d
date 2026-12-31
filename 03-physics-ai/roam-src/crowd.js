import * as T from 'three'
import {wheelEffects} from './wheel-effects.js'
import {passingGlance} from './student-attention.js'
import {observeStudents} from './student-model.js'
import {makeHuman,makeBike} from './actors.js'
import {createCrowdMotion,validHeight} from './crowd-motion.js'

const {sin,cos,PI}=Math
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const names=['陈同学','小宇','杜学姐','周同学','阿梧','叶子','蒋学长','林老师','小齐','白同学','阿祺','姚同学','夏学姐','顾同学','季同学','彭同学','邵同学','罗同学']

// The per-campus stream keeps deterministic placements without sharing RNG
// state with the story, weather or other simulations.
export function people(scene){
 const group=new T.Group();scene.add(group)
 const effects=wheelEffects(group)
 const bikes=Array.from({length:5},(_,i)=>{
  const mesh=makeBike(i)
  group.add(mesh);mesh.visible=false
  return {mesh,x:0,y:0,z:0,yaw:0,active:false,owner:null}
 })
 const list=names.map((name,key)=>{
  const mesh=makeHuman(key+1)
  group.add(mesh);mesh.visible=false
  return {mesh,key,name,active:false,x:0,y:0,z:0}
 })
 for(let i=6;i<14;i+=2){
  list[i].partner=i+1
  list[i+1].partner=i
 }
 let seed=1
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const motion=createCrowdMotion(list,random)
 function free(x,z,y,p,gap){
  for(const o of list){
   if(o===p||!o.active||Math.abs(y-o.y)>1.2)continue
   if((x-o.x)**2+(z-o.z)**2<gap**2)return false
  }
  return true
 }
 function spawn(p,s,zone,recycle){
  const ride=p.key<4&&!p.lost
  const gate=!recycle&&s.id==='yuelu'&&s.nearest?.name==='南校门'
  const partner=list[p.partner]
  const pair=p.key%2&&partner?.active&&(!recycle||dist(s,partner)>30)?partner:null
  const reserved=ride?bikes[p.key+1]:null
  if(reserved?.owner===p){reserved.active=false;reserved.owner=null}
  p.active=false;p.bike=null
  // A bounded search avoids frame spikes when flying or crossing into a narrow connector.
  for(let i=0;i<(recycle?12:26);i++){
   let theta=s.yaw+(random()-.5)*PI*2
   let range=9+random()*30
   if(recycle){
    theta=s.yaw+PI+(random()-.5)*3.46
    range=25+random()*22
   }else if(gate&&i===0&&(p.key===0||p.key===4)){
    theta=s.yaw+(p.key===0 ? .66 : -.78);range=p.key===0?5.6:2.85
   }
   const together=pair&&i<2
   const offset=i===0?1.09:-1.09
   const x=together?pair.x+cos(pair.yaw)*offset:s.x-sin(theta)*range
   const z=together?pair.z-sin(pair.yaw)*offset:s.z-cos(theta)*range
   const ground=zone.ground(x,z)
   const y=validHeight(zone,x,z,ground,ride ? .31 : .22,ride&&motion.stairs)
   if(y===null||!free(x,z,y,p,ride?1.55:.94))continue
   const yaw=together?pair.yaw:gate&&p.key===0?s.yaw+PI:random()*2*PI
   const runner=s.id==='xiaoxiang'&&s.nearest?.name==='体育场'
   const baseSpeed=together?pair.baseSpeed:ride?3.65+p.key*.31:runner?2.86:1.12+random()*.54
   Object.assign(p,{active:true,x,y,z,yaw,angle:yaw,course:yaw,bike:reserved,
    baseSpeed,cruise:baseSpeed,next:1.6+random()*4,think:random()*.32,
    wait:gate&&p.key===0?3.5:gate&&p.key===4?5:together?pair.wait:random()*.85,
    vel:0,turn:0,dodge:0,stumble:0,impulseX:0,impulseZ:0,destination:null,
    social:false,animDt:0,retry:0,pass:null})
   if(reserved)Object.assign(reserved,{owner:p,active:true,x,y,z,yaw})
   return
  }
  p.retry=.28+random()*.46
 }
 function reset(s,zone){
  observeStudents(scene,s)
  effects.reset()
  seed=417
  for(const c of s.id)seed=(Math.imul(seed,33)+c.charCodeAt(0))>>>0
  for(const b of bikes){b.active=false;b.owner=null;b.mesh.visible=false}
  for(const p of list){
   p.active=false;p.mesh.visible=false;p.bike=null
   p.lost=s.id==='xiaoxiang'&&s.nearest?.name==='体育场'&&p.key<4
  }
  motion.attach(s)
  for(const p of list)spawn(p,s,zone,false)
 }
 function clearPath(a,x,z,zone,r){
  const n=Math.max(1,Math.ceil(Math.hypot(x-a.x,z-a.z)/.16))
  let y=a.y
  for(let i=1;i<=n;i++){
   y=validHeight(zone,a.x+(x-a.x)*i/n,a.z+(z-a.z)*i/n,y,r)
   if(y===null)return null
  }
  return y
 }
 function sidePoint(b,zone,owner=null){
  for(const turn of [0,PI,.69,-.69,PI-.69,PI+.69]){
   const a=b.yaw+turn,x=b.x+1.18*cos(a),z=b.z-1.18*sin(a)
   const y=clearPath(b,x,z,zone,.25)
   if(y!==null&&free(x,z,y,owner,.80))return [x,z,y]
  }
  return null
 }
 // Only help with the initial landmark camera angle on a newly called bike.
 // Heading chosen by the player, parked bikes, missions and NPCs are unaffected.
 function departure(s,zone,b){
  if(s.rush||s.lap||!s.nearest||dist(s,s.nearest)>.08||s.yaw!==s.nearest.yaw)return s.yaw
  for(const degrees of [0,2,-2,4,-4,7,-7,12,-12,18,-18,25,-25]){
   const angle=s.yaw+degrees*PI/180,dx=-sin(angle),dz=-cos(angle)
   let h=b.y
   for(let i=1;i<=50;i++){
    h=validHeight(zone,b.x+dx*i*.2,b.z+dz*i*.2,h,.31)
    if(h===null)break
   }
   if(h!==null)return angle
  }
  return s.yaw
 }
 function mount(s,zone,b){
  if(b&&clearPath(s,b.x,b.z,zone,.20)===null)return
  if(!b){
   b=bikes[0]
   const spot=zone.near(s.x,s.z,.34,3)
   if(!spot)return
   Object.assign(b,{active:true,x:spot[0],z:spot[1],y:spot[2]})
   b.yaw=departure(s,zone,b)
  }
  const lost=b.owner
  if(lost){
   const point=sidePoint(b,zone,lost)
   lost.bike=null;lost.pass=null;lost.lost=true;lost.wait=4;lost.vel=0
   lost.baseSpeed=lost.cruise=1.24
   if(point)[lost.x,lost.z,lost.y]=point
   lost.angle=lost.yaw=Math.atan2(lost.x-b.x,lost.z-b.z)
   b.owner=null;b.yaw=s.yaw
  }
  Object.assign(s,{x:b.x,z:b.z,y:b.y,yaw:b.yaw,ride:true,vehicle:b,drive:b.yaw,jump:0,vy:0,speed:0,velocity:0,kmh:0,item:0})
  return lost
 }
 function stop(s,zone){
  effects.reset()
  const b=s.vehicle
  if(!b)return
  Object.assign(b,{x:s.x,z:s.z,y:s.y,yaw:s.drive})
  const point=sidePoint(b,zone)
  if(point)[s.x,s.z,s.y]=point
  Object.assign(s,{vehicle:null,ride:false,speed:0,velocity:0,kmh:0})
 }
 function update(s,dt,time,zone,inside){
  effects.update(s,dt,zone,inside)
  if(inside){
   for(const b of bikes)b.mesh.visible=false
   for(const p of list){
    const r=inside.people[p.key]
    p.mesh.visible=!!r
    if(!r)continue
    p.mesh.position.set(r.x,0,r.z);p.mesh.rotation.y=r.yaw
    p.mesh.userData.animate({time:time+p.key,dt,distance:dist(s,r),low:s.quality==='流畅',sit:r.sit,chat:p.key===0||s.talk===p})
   }
   return
  }
  // A change of district keeps world positions and vehicle ownership intact.
  // Only refresh destinations and agents without valid footing.
  if(motion.campus!==s.id){
   motion.attach(s)
   for(const p of list)if(p.active){
    const y=validHeight(zone,p.x,p.z,p.y,p.bike ? .31 : .22,p.bike&&motion.stairs)
    if(y===null)spawn(p,s,zone,true)
    else p.y=y
   }
  }
  const scripted=s.rush||s.lap
  if(dt>0&&!scripted){
   for(const p of list){
    if(s.talk===p)continue
    if(!p.active){p.retry-=dt;if(p.retry<=0)spawn(p,s,zone,true)}
    else if(dist(s,p)>65){
     const ahead=(s.x-p.x)*sin(s.yaw)+(s.z-p.z)*cos(s.yaw)
     if(ahead<0||dist(s,p)>104)spawn(p,s,zone,true)
    }
   }
   motion.step(s,dt,zone)
  }
  for(const p of list){
   p.mesh.visible=p.active&&!scripted
   if(!p.mesh.visible)continue
   const ride=!!p.bike
   if(s.talk===p)p.yaw=p.angle=Math.atan2(p.x-s.x,p.z-s.z)
   if(ride)Object.assign(p.bike,{x:p.x,y:p.y,z:p.z,yaw:p.yaw})
   p.mesh.position.set(p.x,p.y,p.z);p.mesh.rotation.y=p.yaw
   p.animDt+=dt
   const distance=dist(s,p)
   if(distance>32&&p.animDt<.065&&dt>0)continue
   p.mesh.userData.animate({time:time+p.key*.58,dt:p.animDt,ride,helmet:ride,turn:p.turn,distance,low:s.quality==='流畅',
    speed:p.vel,run:p.vel>2.6,stumble:p.stumble,dodge:p.dodge,
    attentionYaw:passingGlance(s,p,distance),attentionPitch:Math.atan2(s.y-p.y-.06,Math.max(.4,distance)),
    chat:p.social||s.talk===p||p.lost&&p.wait>0})
   p.animDt=0
  }
  for(const b of bikes){
   const own=b===s.vehicle
   if(own)Object.assign(b,{x:s.x,z:s.z,y:s.y,yaw:s.drive})
   b.mesh.visible=b.active&&(!own||!s.first)&&(!scripted||own)
   if(!b.mesh.visible)continue
   b.mesh.position.set(b.x,b.y,b.z);b.mesh.rotation.y=b.yaw
   b.mesh.userData.animate({time,dt,speed:own?s.velocity:b.owner?.vel||0,turn:own?s.turn:b.owner?.turn||0,
    distance:own?0:dist(s,b),low:s.quality==='流畅',motion:own?s.motion:null,helmet:own?s.helmet:!!b.owner})
  }
 }
 return {list,bikes,update,reset,mount,stop,group,resolveContacts:motion.resolveContacts}
}
