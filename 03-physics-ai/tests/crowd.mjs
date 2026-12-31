// See README for the shared resolution hook and map data.
// The final test uses the installed campus height fields when available.
import test from 'node:test'
import assert from 'node:assert/strict'
import {hasPacks,loadWorld} from './law-world.mjs'
import {Scene} from 'three'
import {people,dist} from '../roam-src/crowd.js'
import {createGtaMode} from '../roam-src/gta-mode.js'
import {validHeight} from '../roam-src/crowd-motion.js'
import {campuses} from '../../02-story-gameplay/roam-src/places-3campus.js'

const flat={ground:()=>0,near:(x,z)=>[x,z,0]}
const dt=1/60
const crowd=people(new Scene())
function fixture(){
 const s={id:'yuelu',nearest:campuses[0].places[0],campuses,x:0,z:0,y:0,yaw:0,drive:0,velocity:0,speed:0,ride:false,first:true,motion:{}}
 crowd.reset(s,flat)
 return s
}
function solo(s,x,z){
 for(const n of crowd.list)n.active=false
 for(const b of crowd.bikes)b.active=false
 const p=crowd.list[4]
 Object.assign(p,{x,z,y:0,active:true,wait:4,angle:0,yaw:0,think:2,next:4})
 return p
}
function tick(s,count,cars=[],zone=flat){
 for(let i=0;i<count;i++){
  crowd.resolveContacts(s,dt,zone,null,cars)
  crowd.update(s,dt,i*dt,zone,null)
 }
}

test('reset preserves the gate interactions, forms pairs and maintains rider ownership',()=>{
 const s=fixture()
 const snapshot=crowd.list.map(p=>[p.x,p.z])
 assert.equal(crowd.list.filter(p=>p.bike).length,4)
 assert.ok(dist(crowd.list[0],s)<6&&dist(crowd.list[4],s)<3)
 assert.ok(dist(crowd.list[6],crowd.list[7])<1.25)
 tick(s,90)
 for(const p of crowd.list)if(p.bike){
  assert.equal(p.bike.owner,p)
  assert.equal(dist(p,p.bike),0)
  assert.equal(p.yaw,p.bike.yaw)
 }
 crowd.reset(s,flat)
 assert.deepEqual(crowd.list.map(p=>[p.x,p.z]),snapshot)
 const b=crowd.list[0].bike,lost=crowd.mount(s,flat,b)
 assert.ok(lost.lost&&!lost.bike)
 assert.equal(s.vehicle,b)
 assert.equal(b.owner,null)
 assert.ok(dist(lost,b)>.8)
 s.velocity=-2.5;s.helmet=true
 const original=b.mesh.userData.animate
 let pose
 b.mesh.userData.animate=arg=>{pose=arg}
 try{
  tick(s,1);assert.equal(b.mesh.visible,false)
  s.first=false;tick(s,1)
  assert.equal(b.mesh.visible,true)
  assert.equal(pose.speed,-2.5)
  assert.equal(pose.motion,s.motion)
  assert.equal(pose.helmet,true)
 }finally{b.mesh.userData.animate=original}
 crowd.stop(s,flat)
 assert.ok(!s.ride&&!s.vehicle&&dist(s,b)>.7)
 tick(s,60)
 assert.ok(!lost.bike&&b.owner===null&&b.active)
})

test('collision uses closing speed, applies one penalty, and separates exact overlaps safely',()=>{
 const s=fixture(),p=solo(s,0,0),hits=[]
 Object.assign(s,{ride:true,velocity:10,speed:10})
 const collide=()=>crowd.resolveContacts(s,dt,flat,v=>hits.push(v))
 collide()
 assert.ok(dist(s,p)>1)
 assert.ok(s.velocity<3&&s.velocity>0)
 assert.equal(s.kmh,3.6*Math.abs(s.velocity))
 assert.equal(s.motion.signedSpeed,s.velocity)
 assert.ok(s.motion.impact>0&&p.stumble>0)
 assert.deepEqual(hits,[{kind:'pedestrian',name:p.name,speed:10}])
 Object.assign(p,{x:0,z:-.6})
 s.velocity=9;collide()
 assert.equal(hits.length,1)
 tick(s,180)
 assert.equal(p.stumble,0)
 Object.assign(p,{x:0,z:-.5})
 s.velocity=8;collide()
 assert.equal(hits.length,2)
})

test('stationary players, separating riders, upstairs walkers and side glances do not draw a fine',()=>{
 const s=fixture(),p=solo(s,0,.5)
 const hits=[]
 s.ride=true;s.velocity=10
 const collide=()=>crowd.resolveContacts(s,dt,flat,v=>hits.push(v))
 collide();assert.equal(s.velocity,10)
 Object.assign(p,{x:.6,z:0});collide();assert.equal(s.velocity,10)
 Object.assign(p,{x:0,z:-.55,y:3});collide();assert.equal(p.z,-.55)
 Object.assign(p,{y:0});s.velocity=0;collide()
 Object.assign(p,{x:0,z:.6});s.velocity=-3;collide()
 assert.ok(s.velocity<0&&s.velocity>-3)
 assert.equal(hits.length,0)
 s.ride=false;p.x=0;p.z=.2;collide();assert.ok(dist(s,p)>.6)
})

test('short impulses cannot tunnel through a wall or drop the player into water',()=>{
 const zone={ground:(x,z)=>z<-.92?-999:0}
 const s=fixture(),p=solo(s,0,-.58)
 s.ride=true;s.velocity=12
 crowd.resolveContacts(s,dt,zone,()=>{},[])
 assert.ok(s.z>.3&&p.z>=-.7&&dist(s,p)>1.)
 tick(s,44,[],zone)
 assert.ok(validHeight(zone,p.x,p.z,p.y,.22)!==null)
 assert.ok(validHeight(zone,s.x,s.z,s.y,.31)!==null)
 assert.equal(validHeight({ground:()=>NaN},0,0,0,.22),null)
 assert.equal(validHeight(flat,0,0,0,.22,[0,0]),null)
})

test('cross traffic and an approaching player induce a sidestep before contact',()=>{
 const s=fixture(),p=solo(s,.14,-8)
 s.ride=true;s.velocity=10
 tick(s,16)
 assert.ok(p.x>.4&&p.dodge>.1)
 s.ride=false
 Object.assign(p,{x:-.19,z:-8,wait:5,dodge:0})
 tick(s,18,[{x:0,y:0,z:0,yaw:Math.PI,speed:10}])
 assert.ok(p.x<-.5&&p.dodge<-.1)
 Object.assign(p,{x:.05,z:-8})
 tick(s,1,[{x:0,y:0,z:-8,yaw:0,speed:0}])
 assert.ok(p.x>=1.26)
})

test('paired pedestrians avoid bunching, react to impassable terrain and stop on pause',()=>{
 const s=fixture(),p=solo(s,0,-5),q=crowd.list[5]
 Object.assign(q,{active:true,x:0,y:0,z:-5,wait:4})
 tick(s,3)
 assert.ok(dist(p,q)>.63)
 const before=[p.x,p.y,p.z,p.wait,p.yaw]
 crowd.update(s,0,.8,flat,null)
 assert.deepEqual([p.x,p.y,p.z,p.wait,p.yaw],before)
 q.active=false
 const zone={ground:(x,z)=>z< -6?4:0}
 Object.assign(p,{wait:0,next:8,think:0,angle:0,course:0})
 tick(s,160,[],zone)
 assert.ok(p.z>-6&&Math.abs(p.x)>.2)
})

test('indoor seats, scripted challenges and transfers never advance hidden free-roam collisions',()=>{
 const s=fixture(),p=solo(s,.22,0)
 Object.assign(s,{ride:true,velocity:9})
 const fail=()=>assert.fail('unexpected collision')
 for(const key of ['rush','lap','room','sky']){
  s[key]=true
  crowd.resolveContacts(s,dt,flat,fail)
  assert.equal(p.x,.22)
  s[key]=false
 }
 const inside={people:[{x:2,z:4,sit:true,yaw:1}]}
 crowd.update(s,dt,.2,flat,inside)
 assert.equal(crowd.bikes.some(b=>b.mesh.visible),false)
 assert.deepEqual(crowd.list[0].mesh.position.toArray(),[2,0,4])
 assert.equal(p.mesh.visible,false)
 s.rush={};crowd.update(s,dt,.3,flat,null)
 assert.equal(crowd.list.some(o=>o.mesh.visible),false)
 s.rush=null;s.id='lunan';p.destination={x:100,z:100}
 tick(s,1)
 assert.equal(p.destination,null)
 assert.equal(p.mesh.visible,true)
})

test('a bike, its owner and the player stay on the same side of a wall',()=>{
 const s=fixture(),bike=crowd.bikes[1],rider=bike.owner
 const walled={ground:(x,z)=>Math.abs(x-.5)<.12?-999:0}
 bike.x=1.6;bike.z=0
 crowd.mount(s,walled,bike)
 assert.equal(bike.owner,rider)
 assert.equal(s.ride,false)
 Object.assign(s,{vehicle:bike,ride:true,drive:0})
 crowd.stop(s,walled)
 assert.ok(s.x<.5)
})

test('forward acceleration stays consistent at 30, 60 and 120 Hz',()=>{
 const travel=[]
 for(const fps of [30,60,120]){
  const s=fixture(),p=solo(s,0,-9)
  Object.assign(p,{wait:0,next:10,think:5,angle:0,course:0,cruise:1.4})
  for(let j=0;j<fps*2;j++)crowd.update(s,1/fps,j/fps,flat,null)
  travel.push(Math.abs(p.z+9))
 }
 assert.ok(Math.min(...travel)>2.5)
 assert.ok(Math.max(...travel)-Math.min(...travel)<.03)
})

test('a seamless change of campus keeps a ridden bike and restores valid footing for nearby NPCs',()=>{
 const s=fixture()
 crowd.mount(s,flat)
 const original=s.vehicle,shifted={ground:()=>3}
 Object.assign(s,{id:'xiaoxiang',y:3})
 crowd.update(s,.016,1,shifted,null)
 assert.equal(s.vehicle,original)
 assert.equal(original.y,3)
 assert.ok(crowd.list.every(p=>!p.active||p.y===3))
})

test('all three campus grids have reachable, grounded and separated citizens', {skip:!hasPacks},async()=>{
 const {zone}=await loadWorld()
 for(const row of campuses){
  for(const near of row.places){
   const s={id:row.id,campuses,x:near.x,z:near.z,y:zone.ground(near.x,near.z),yaw:near.yaw,nearest:near}
   crowd.reset(s,zone)
   const start=crowd.list.map(p=>[p.x,p.z])
   tick(s,240,[],zone)
   const active=crowd.list.filter(p=>p.active)
   assert.ok(active.length>=14,near.name)
   assert.ok(active.every(p=>p.y===zone.ground(p.x,p.z)&&p.y>-200),near.name)
   assert.ok(active.every(p=>dist(s,p)>.51),near.name)
   assert.ok(active.some(p=>Math.hypot(p.x-start[p.key][0],p.z-start[p.key][1])>1.2),near.name)
   for(const p of active)for(const o of active)if(p.key<o.key&&Math.abs(p.y-o.y)<1)
    assert.ok(dist(p,o)>.44,near.name)
   if(near.name==='南校门'){
    // The saved camera points straight at a row of bollards. A new scooter
    // should fit through the gap without changing any collision data.
    Object.assign(s,{x:near.x,z:near.z,y:zone.ground(near.x,near.z),yaw:near.yaw})
    const mode=createGtaMode(s,{toast(){},play(){}})
    crowd.mount(s,zone)
    const clear=(x,z)=>Math.abs(zone.ground(x,z)-s.y)<.455
    const canMove=(x,z,r)=>clear(x,z)&&clear(x+r,z)&&clear(x-r,z)&&clear(x,z+r)&&clear(x,z-r)
    for(let i=0;i<52;i++)mode.motion.step(.05,{ground:zone.ground,canMove,forward:1})
    assert.ok(dist(s,near)>9&&s.kmh>24)
   }
  }
 }
 zone.dispose()
})
test('overtaken riders opening a gap never trigger a collision or panic stop',()=>{
 const s=fixture(),p=solo(s,0,-1.31),hits=[]
 Object.assign(p,{vel:4.58,wait:0,bike:crowd.bikes[1],yaw:0})
 Object.assign(s,{ride:true,velocity:4.25,speed:4.25,z:-4.25*dt})
 crowd.resolveContacts(s,dt,flat,e=>hits.push(e))
 assert.equal(s.velocity,4.25)
 assert.equal(p.wait,0)
 assert.equal(p.stumble,0)
 assert.deepEqual(hits,[])
})
test('mounting at the beginning of a jump clears vertical momentum',()=>{
 const s=fixture()
 Object.assign(s,{jump:.1019,vy:5.378})
 crowd.mount(s,flat)
 assert.ok(s.ride)
 assert.equal(s.jump,0)
 assert.equal(s.vy,0)
 crowd.stop(s,flat)
 assert.equal(s.vy,0)
})

test('dismount immediately clears the beam and spray before the first aerial frame',()=>{
 const s=fixture()
 crowd.mount(s,flat)
 Object.assign(s,{hour:21,weather:'雨夜',velocity:8})
 for(let i=0;i<10;i++)crowd.update(s,dt,i*dt,flat,null)
 const beam=crowd.group.getObjectByName('电单车近光'),spray=crowd.group.getObjectByName('轮胎水雾')
 assert.ok(beam.visible&&spray.visible)
 crowd.stop(s,flat)
 assert.ok(!beam.visible&&!spray.visible)
})

test('oncoming scooters steer to a clear shoulder and pass without a spurious fine',()=>{
 for(const hz of [20,60,120])for(const offset of [-.55,0,.19])for(const speed of [6.94,11.5]){
  const s=fixture(),p=crowd.list[0],hits=[]
  const side=offset>0?1:-1
  for(const other of crowd.list)other.active=other===p
  Object.assign(s,{ride:true,velocity:speed})
  Object.assign(p,{x:offset,z:-16,yaw:Math.PI,angle:Math.PI,course:Math.PI,wait:0,
    think:6,vel:4,next:9,cruise:4})
  const h=1/hz
  let gap=100
  for(let i=0;i<2*hz;i++){
   const {x,z}=p
   s.z-=s.velocity*h
   gap=Math.min(gap,dist(s,p))
   crowd.resolveContacts(s,h,flat,info=>hits.push(info))
   crowd.update(s,h,h*i,flat)
   assert.ok(Math.hypot(p.x-x,p.z-z)<4.15*h,'bypass must not teleport a rider')
  }
  assert.deepEqual(hits,[])
  assert.equal(s.velocity,speed)
  assert.ok(gap>1.26)
  assert.ok(p.x*side>1.25&&p.z>s.z)
 }
})

test('oncoming riders choose the open side when a kerb blocks the preferred lane',()=>{
 const s=fixture(),p=crowd.list[0],hits=[]
 const zone={ground:x=>x<-.54?-999:0}
 for(const other of crowd.list)other.active=other===p
 Object.assign(s,{ride:true,velocity:9})
 Object.assign(p,{x:0,z:-16,yaw:Math.PI,angle:Math.PI,course:Math.PI,
  wait:0,think:6,vel:4,next:9,cruise:4})
 for(let i=0;i<110;i++){
  s.z-=s.velocity*dt
  crowd.resolveContacts(s,dt,zone,info=>hits.push(info))
  crowd.update(s,dt,dt*i,zone)
  assert.ok(p.x>=-.54)
 }
 assert.deepEqual(hits,[])
 assert.equal(s.velocity,9)
 assert.ok(p.x>1.25&&p.z>s.z)
})
