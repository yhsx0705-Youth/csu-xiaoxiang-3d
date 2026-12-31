import test from 'node:test'
import assert from 'node:assert/strict'
import {createGtaMode, CAMPUS_BIKE_MAX, GTA_BIKE_MAX, GTA_TURBO_MAX} from '../roam-src/gta-mode.js'

const flat=()=>0
function rig(bike=true,hz=60,ground=flat,wall=()=>true) {
 const state={
   weather:'晴日',ride:bike,vehicle:bike?{}:null,room:'',speed:0,velocity:0,vy:0,jump:0,
   x:0,y:0,z:0,drive:0,yaw:0,turn:0
 }
 const mode=createGtaMode(state,{toast(){},play(){}})
 state.gtaMode='campus'
 const params={ground,canMove:(x,z,r)=>wall(x,z,r)&&Math.abs(ground(x,z)-state.y)<.455}
 const run=(duration,keys={})=>{
  for(let i=0;i<Math.round(duration*hz);i++)mode.motion.step(1/hz,{...params,...keys})
  assert([state.x,state.y,state.z,state.speed,state.velocity,state.kmh,state.turn,...Object.values(state.motion).filter(x=>typeof x==='number')].every(Number.isFinite))
  return state
 }
 return {s:state,mode,run,params}
}
const gas={forward:1},fast={...gas,boost:true},brake={brake:true},turn={...gas,side:1}
function near(a,b,eps=.0001){assert.ok(Math.abs(a-b)<eps,a+' != '+b)}

test('flat road respects 25 / 45 / sprint limits and clamps an immediate mode change',()=>{
 const {s,run,mode}=rig()
 run(6,fast);near(s.kmh,25);near(s.velocity,CAMPUS_BIKE_MAX);assert.equal(s.motion.boost,false)
 mode.toggleMode();run(5,gas);near(s.velocity,GTA_BIKE_MAX)
 run(2,fast);near(s.velocity,GTA_TURBO_MAX);assert.equal(s.motion.boost,true)
 mode.toggleMode();run(1/60,fast);near(s.kmh,25);assert.equal(s.motion.boost,false)
})
test('diagonal walk normalizes, sprint, energy buff and indoor caps stay independent',()=>{
 const {s,run}=rig(false)
 run(2,turn);near(s.speed,1.9);near(s.x,-s.z)
 run(2,fast);near(s.speed,4.8)
 s.boost=3;run(2,fast);near(s.speed,5.6)
 s.room='library';run(2,{...fast,indoor:true});near(s.speed,3.2)
 run(1,{...fast,aiming:true,indoor:true});near(s.speed,1.664)
})
test('brake never reverses; counter-throttle must come to rest before backing up',()=>{
 const {s,run}=rig()
 run(3,gas); const before=s.z
 run(2,brake);near(s.velocity,0);assert.ok(before-s.z>2&&before-s.z<3.4)
 run(1,gas);let stopped=false
 for(let i=0;i<150;i++){
  run(1/60,{forward:-1})
  if(s.velocity===0)stopped=true
  if(s.velocity<0){assert.ok(stopped);break}
 }
 assert.ok(s.velocity<0)
 run(2,{forward:-1});near(s.velocity,-4.1)
 run(.2,{forward:-1,side:1});assert.ok(s.drive>0&&s.motion.signedDistance<0)
})
test('graded road changes acceleration, rain/snow lengthen stopping distance',()=>{
 const bike=(grade,weather)=>{
  const {s,run}=rig(true,60,(x,z)=>grade*-z)
  s.weather=weather
  run(1,gas);return s
 }
 assert.ok(bike(.12,'晴日').velocity<bike(0,'晴日').velocity)
 assert.ok(bike(.12,'晴日').motion.pitch>.10)
 const stop=weather=>{
  const {s,run}=rig()
  s.weather=weather;s.velocity=CAMPUS_BIKE_MAX;run(3,brake)
  near(s.velocity,0);return -s.z
 }
 assert.ok(stop('晴日')<stop('雨夜')&&stop('雨夜')<stop('飘雪'))
})
test('coordinated turn has a speed-sensitive radius, roll and a bounded mouse heading request',()=>{
 const {s,mode,run}=rig()
 mode.toggleMode();run(5,gas);mode.motion.steerBy(-Math.PI)
 run(1/60,gas)
 assert.ok(s.drive<0&&s.drive>-.04)
 run(.5,turn);assert.ok(s.motion.lean>.35&&s.motion.lean<.55&&s.motion.cameraRoll<0)
 assert.ok(s.motion.slip>0&&s.motion.steer>0)
 run(4,gas);assert.ok(Math.abs(s.motion.lean)<.001)
})
test('trajectory agrees at 20, 30, 60, 90, 120 and 144 Hz',()=>{
 const sample=hz=>{
  const {s,run,mode}=rig(true,hz)
  mode.toggleMode()
  run(3,gas);run(1,turn);run(2,gas);run(1,brake);return s
 }
 const ref=sample(120)
 for(const hz of [20,30,60,90,144]){
  const r=sample(hz)
  assert.ok(Math.hypot(r.x-ref.x,r.z-ref.z)<.15)
  near(r.drive,ref.drive,.003);near(r.velocity,ref.velocity,.02)
 }
})
test('swept motion rejects narrow barriers and invalid ground, preserving wall sliding',()=>{
 const {s,mode,run}=rig(true,20,flat,(x,z,r)=>Math.abs(z+6)>.08+r)
 mode.toggleMode();s.velocity=14.2;run(.5,fast)
 const tip=s.z-.56-.215
 assert.ok(tip>=-5.92&&tip< -5.91)
 assert.equal(s.velocity,0)
 for(let i=0;i<8;i++){run(.05,fast);assert.equal(s.kmh,0)}
 assert.ok(s.motion.blocked&&s.motion.impact>0)
 const b=rig(false,30,(x,z)=>z< -1?-999:0)
 b.run(2,turn)
 assert.ok(b.s.x>2&&b.s.z>=-1);near(b.s.y,0)
})
test('paused frame, reset, seated, countdown and scripted parking do not leak acceleration',()=>{
 const {s,mode,run,params}=rig()
 run(.8,turn)
 const snapshot=JSON.stringify(s)
 mode.motion.step(0,params);assert.equal(JSON.stringify(s),snapshot)
 s.lap={elapsed:-1};const z=s.z
 run(.25,gas);near(s.z,z);near(s.kmh,0)
 s.lap=null;s.rush={kind:'charge'}
 run(2,fast);near(s.velocity,2.75);s.rush.dock={};run(.25,turn);near(s.velocity,0)
 s.rush={kind:'traffic'};run(5,fast);near(s.velocity,6.2)
 s.ride=false;s.seated=true;run(.4,fast);near(s.speed,0)
 mode.motion.reset();near(s.motion.lean,0)
})
test('jump apex and buffered landing use seconds, not frame count',()=>{
 const {s,mode,run}=rig(false,120)
 mode.motion.jump();run(.35,gas);assert.ok(s.jump>.95&&s.jump<1.04)
 run(.28,gas);mode.motion.jump();run(.15,gas);assert.ok(s.jump>0&&s.vy>0)
 run(1,gas);near(s.jump,0);near(s.vy,0)
})
test('both speed displays agree through braking, contact and reversing',()=>{
 const {s,mode,run}=rig()
 run(.5,gas);near(s.speed*3.6,s.kmh)
 s.velocity=-.45;mode.motion.sync();near(s.kmh,1.62);near(s.speed,.45)
 run(.25,brake);near(s.kmh,0);near(s.speed,0)
})

test('malformed mode saves never block loading or turn on a helmet from a string',()=>{
 const old=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
 try{
  for(const value of ['null','[1]','"gta"','{}','{"helmet":"false"}','{']){
   Object.defineProperty(globalThis,'localStorage',{value:{getItem:()=>value},configurable:true})
   const s={}
   createGtaMode(s,{toast(){},play(){}})
   assert.equal(s.gtaMode,'campus');assert.equal(s.helmet,false)
  }
 }finally{
  if(old)Object.defineProperty(globalThis,'localStorage',old)
  else delete globalThis.localStorage
 }
})
test('the front wheel turns at rest without rotating the chassis',()=>{
 const {s,run}=rig()
 run(1,{side:1})
 assert.ok(s.motion.steer>.9)
 near(s.drive,0);near(s.yaw,0);near(s.motion.yawRate,0)
 s.velocity=-.05
 run(1/60,{side:1,forward:-1})
 assert.ok(s.drive>0&&s.drive<.001)
})
test('tiny yaw offsets into a wall cannot keep spinning up a stopped vehicle',()=>{
 for (const angle of [-.001,.001,.06,-.06]){
  const {s,run}=rig(true,60,flat,(x,z,r)=>z-r>-4)
  s.drive=s.yaw=angle
  run(5,gas)
  assert.ok(s.z>=-4+.215+.56*Math.cos(angle)-.00001)
  assert.ok(s.kmh<.15)
 }
})

test('a jump pressed on the first frame indoors survives controller reinitialization',()=>{
 const {s,mode,run}=rig(false)
 assert.equal(s.motion.active,false)
 s.room='library'
 mode.motion.jump()
 run(1/60,{indoor:true})
 assert.ok(s.jump>0&&s.vy>0)
 assert.equal(s.motion.active,true)
 mode.motion.reset()
 assert.equal(s.motion.active,false)
})
