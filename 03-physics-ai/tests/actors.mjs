import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import {makeHuman,makeBike,makeHands} from '../roam-src/actors.js'
import {sampleVehicle,vehiclePose,TYRE_RADIUS} from '../roam-src/actor-motion.js'
import {officer} from '../roam-src/law-guards.js'

const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const at=(object,x,y,z)=>object.localToWorld(v(x,y,z))
const near=(a,b,epsilon=1e-6)=>assert.ok(Math.abs(a-b)<epsilon,`${a} != ${b}`)
function pose(object,params){
 object.userData.animate(params)
 object.updateMatrixWorld(true)
}

const triangles=geometry=>geometry.index.count/3
function checkSilhouette(root,original){
 const box=new T.Box3().setFromObject(root,true)
 for(const key of ['min','max']){
  assert.ok(box[key].distanceTo(original[key])<.035,'silhouette changed by more than 3.5 cm')
 }
}

test('all distant outfits preserve the bind pose, joint coverage, silhouette and helmet',()=>{
 for(let seed=1;seed<=12;seed++){
  const human=makeHuman(seed),skin=human.children[0]
  pose(human,{helmet:true})
  const helmet=human.getObjectByName('安全头盔')
  const original=new T.Box3().setFromObject(human,true)
  const {geometry:full,skeleton}=skin,fullHelmet=helmet.geometry
  const joints=geometry=>{
   const {skinIndex}=geometry.attributes
   return new Set(Array.from({length:skinIndex.count},(_,i)=>skinIndex.getX(i)))
  }
  pose(human,{distance:45,helmet:true})
  assert.equal(skin.skeleton,skeleton)
  assert.deepEqual(joints(skin.geometry),joints(full))
  for(const attr of Object.values(skin.geometry.attributes))assert.ok(attr.array.every(Number.isFinite))
  assert.ok(triangles(skin.geometry)<triangles(full)*.25)
  assert.ok(triangles(helmet.geometry)<triangles(fullHelmet)*.1)
  checkSilhouette(human,original)
  pose(human,{distance:1,helmet:true})
  assert.ok(skin.geometry===full)
  assert.ok(helmet.geometry===fullHelmet)
 }
})

test('distance changes have hysteresis, respect quality and do not modify other instances',()=>{
 for(const factory of [makeHuman,makeBike]){
  const a=factory(3),b=factory(3)
  const mesh=a.children[0],full=mesh.geometry
  pose(a,{distance:19})
  assert.ok(mesh.geometry===full)
  pose(a,{distance:25})
  const coarse=mesh.geometry
  assert.notEqual(coarse,full)
  assert.ok(b.children[0].geometry===full)
  pose(a,{distance:19})
  assert.ok(mesh.geometry===coarse)
  pose(a,{distance:15})
  assert.ok(mesh.geometry===full)
  pose(a,{distance:15,low:true})
  assert.ok(mesh.geometry===coarse)
  pose(a,{distance:11,low:true})
  assert.ok(mesh.geometry===coarse)
  pose(a,{distance:7,low:true})
  assert.ok(mesh.geometry===full)
  pose(b,{distance:80})
  assert.ok(b.children[0].geometry===coarse)
  pose(b,{low:true})
  assert.ok(b.children[0].geometry===full)
 }
})

test('a distant scooter and its rider keep wheel spin, steering, lean and hand contacts',()=>{
 const bike=makeBike(2),reference=makeBike(2),human=makeHuman(2)
 const [frame,fork,rear]=bike.children,front=fork.children[0]
 const parts=[frame,fork,rear,front],full=parts.map(m=>m.geometry)
 const total=()=>parts.reduce((n,m)=>n+triangles(m.geometry),0)
 pose(bike,{})
 const high=total(),box=new T.Box3().setFromObject(bike,true)
 pose(bike,{distance:50})
 assert.ok(total()<high*.14)
 assert.ok(rear.geometry===front.geometry)
 checkSilhouette(bike,box)
 const bones=human.children[0].skeleton.bones
 for(const distance of [2,28,25,4,60,1]){
  const action={dt:1/30,speed:4,turn:.8,ride:true,helmet:true}
  pose(bike,{...action,distance})
  pose(human,{...action,distance})
  pose(reference,action)
  for(const [i,part] of parts.entries()){
   const other=i===3?reference.children[1].children[0]:reference.children[i]
   assert.ok(part.matrixWorld.equals(other.matrixWorld))
   assert.equal(part.geometry===full[i],distance<10)
  }
  for(const [side,a] of [['左',-1],['右',1]]){
   near(at(human.getObjectByName(side+'腕'),0,-.045,0).distanceTo(at(fork,a*.285,1.057,.105)),0)
  }
  assert.equal(human.children[0].skeleton.bones,bones)
 }
})

test('the player, a newly mounted bike and custom patrol uniforms stay detailed',()=>{
 const hero=makeHuman(),guard=officer(0).actor
 const far={distance:80,low:true}
 for(const actor of [hero,guard]){
  const skin=actor.children[0],original=skin.geometry
  pose(actor,far)
  assert.ok(skin.geometry===original)
 }
 const bike=makeBike(1),frame=bike.children[0],original=frame.geometry
 pose(bike,far)
 assert.ok(frame.geometry!==original)
 pose(bike,{...far,motion:{signedSpeed:6,steer:1,brake:1}})
 assert.ok(frame.geometry===original)
 assert.ok(bike.getObjectByName('制动灯').visible)
})

test('scooter draw contract stays compatible with the shared event pool',()=>{
 const bike=makeBike(),other=makeBike()
 const [frame,fork,wheel]=bike.children
 assert.equal(bike.children.length,3)
 for(const [n,index] of [[frame,0],[fork,1],[wheel,2]]){
  assert(n.isMesh)
  assert.ok(n.geometry===other.children[index].geometry)
  for(const num of n.geometry.attributes.position.array)assert(Number.isFinite(num))
 }
 assert.ok(wheel.geometry===fork.children[0].geometry)
 assert.equal(bike.getObjectByName('制动灯').visible,false)
 pose(bike,{dt:.05,speed:8,turn:1,motion:{steer:1,signedSpeed:8,brake:1}})
 assert.equal(bike.getObjectByName('制动灯').visible,true)
 assert.equal(other.getObjectByName('制动灯').visible,false)
 pose(bike,{dt:.016})
 assert.equal(bike.getObjectByName('制动灯').visible,false)
})

test('rider and vehicle share steering, lean, braking and incline without detaching',()=>{
 const human=makeHuman(),bike=makeBike()
 const [frame,fork]=bike.children
 for(const o of [human,bike]){
  o.position.set(531,8,-324)
  o.rotation.y=-1.337
 }
 for(const speed of [-4.1,0,1.9,6.94,12.5,14.2])for(const steer of [-1,0,.4,1])
  for(const lean of [-.54,.54])for(const pitch of [-.32,.38])for(const brake of [0,1]){
   const params={ride:true,helmet:true,dt:1/30,motion:{signedSpeed:speed,steer,lean,pitch,brake,accel:brake?-8:4,slip:.22}}
   pose(human,params)
   pose(bike,params)
   for(const [side,a] of [['左',-1],['右',1]]){
    const palm=at(human.getObjectByName(side+'腕'),0,-.045,0)
    const sole=at(human.getObjectByName(side+'足'),0,0,0)
    near(palm.distanceTo(at(fork,a*.285,1.057,.105)),0)
    near(sole.distanceTo(at(frame,.114*a,.284,-.128)),0)
   }
   near(human.getObjectByName('骨盆').quaternion.angleTo(frame.quaternion),0)
   assert.equal(human.getObjectByName('安全头盔').visible,true)
  }
 pose(human,{speed:0,ride:false,helmet:false})
 assert.equal(human.getObjectByName('安全头盔').visible,false)
 near(human.getObjectByName('骨盆').quaternion.angleTo(new T.Quaternion()),0)
})

test('wheel spin uses measured signed travel even when a collision reverses speed',()=>{
 for(const hz of [20,60,120]){
  const b=makeBike()
  const rear=b.children[2]
  for(let i=0;i<hz;i++)pose(b,{dt:1/hz,motion:{signedDistance:5.4/hz,signedSpeed:-2}})
  const expected=new T.Quaternion().setFromAxisAngle(v(1,0,0),-5.4/TYRE_RADIUS)
  near(rear.quaternion.angleTo(expected),0)
  pose(b,{dt:0,motion:{signedDistance:4,signedSpeed:12}})
  near(rear.quaternion.angleTo(expected),0)
  for(let i=0;i<hz;i++)pose(b,{dt:1/hz,speed:-5.4})
  near(rear.quaternion.angleTo(new T.Quaternion()),0)
 }
 const state=vehiclePose()
 sampleVehicle(state,{motion:{signedSpeed:10,yawRate:-.63}})
 near(Math.tan(state.angle)*10/1.04,-.63)
 sampleVehicle(state,{motion:{signedSpeed:-3,yawRate:1}})
 assert(state.angle<0)
})

test('stance contacts do not slide during forward and reverse strides',()=>{
 for(const seed of [0,3])for(const hz of [20,60,120])for(const speed of [-1.9,1.9,4.8,5.6]){
  const h=makeHuman(seed)
  const floor=.083*h.children[0].scale.y
  h.rotation.y=.71
  let last=null,contact=0
  for(let i=0;i<2*hz;i++){
   h.position.x-=speed*Math.sin(.71)/hz
   h.position.z-=speed*Math.cos(.71)/hz
   pose(h,{speed:Math.abs(speed),time:i/hz,dt:1/hz,run:speed>4})
   const feet=['左足','右足'].map(name=>h.getObjectByName(name).getWorldPosition(v()))
   for(let j=0;j<2;j++){
    assert(feet[j].y>=floor-1e-6)
    if(last&&last[j].y<floor+1e-7&&feet[j].y<floor+1e-7){
     near(last[j].distanceTo(feet[j]),0)
     contact++
    }
   }
   last=feet
  }
  assert(contact>hz/3)
 }
})

test('cockpit state and action transitions are local to each actor',()=>{
 const h=makeHuman(),hands=makeHands(),second=makeHands()
 const riding={dt:.016,ride:true,speed:4,motion:{signedSpeed:14.2,boost:true,steer:1,lean:.41}}
 pose(hands,riding);pose(second,{dt:.016,ride:true,speed:0})
 const dash=hands.getObjectByName('仪表').userData
 assert(dash.boost.visible&&!dash.brake.visible)
 assert.equal(dash.bars.geometry.drawRange.count,540)
 assert.equal(second.getObjectByName('仪表').userData.bars.geometry.drawRange.count,0)
 pose(hands,{...riding,motion:{brake:.8,signedSpeed:-2,boost:true}})
 assert(!dash.boost.visible&&dash.brake.visible)
 for(const p of [riding,{jump:true},{stumble:.6,dodge:1},{chat:true},{sit:true},{item:4,aim:.8},{item:5},{item:1},{}]){
  for(const mesh of [h,hands]){
   pose(mesh,{...p,dt:.02})
   mesh.traverse(m=>assert(m.matrixWorld.elements.every(Number.isFinite),m.name))
  }
 }
 assert.equal(hands.getObjectByName('仪表').visible,false)
 assert.equal(h.children[0].skeleton.bones.length,16)
})

test('the unpatched game entry still drives wheel spin and steering',()=>{
 const bike=makeBike()
 const motion={active:false,signedSpeed:0,signedDistance:0,steer:0,yawRate:0}
 const params={dt:.02,speed:-3,turn:1,motion}
 const sample=sampleVehicle(vehiclePose(),params)
 assert.equal(sample.speed,-3)
 assert.ok(sample.angle<0)
 pose(bike,params)
 // Measure the spin in the axle frame, independent of the chassis lean.
 const spin=sample.road.clone().invert().multiply(bike.children[2].quaternion)
 near(new T.Euler().setFromQuaternion(spin).x,.06/TYRE_RADIUS)
})

test('first-person speed stays visible beneath the desktop dismount prompt',()=>{
 const hands=makeHands()
 for(const [width,height] of [[1280,720],[1366,768],[1920,1080]]){
  for(const speed of [0,6.94,12.5,14.2]){
   const fov=66+speed*.68
   const camera=new T.PerspectiveCamera(fov,width/height,.05,1000)
   pose(hands,{ride:true,dt:.016,speed,fov})
   const readout=hands.getObjectByName('速度码 0')
   const propFit=Math.pow(Math.tan(fov*Math.PI/360)/Math.tan(66*Math.PI/360),.78)
   const bottom=height-(.045*height+104)
   for(const y of [-.02,.02]){
    const projected=at(readout,0,y,0).project(camera)
    const pixel=(1-projected.y*propFit)*height/2
    assert.ok(pixel>bottom+4&&pixel<height-8,'digital speed clear at '+width+' x '+height)
   }
  }
 }
})
