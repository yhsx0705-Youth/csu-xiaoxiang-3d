import test from 'node:test'
import assert from 'node:assert/strict'
import {Group, Raycaster, Vector3} from 'three'
import {wheelEffects} from '../roam-src/wheel-effects.js'

const frame = 1/60
const flat = {ground:()=>0}

function rig(overrides={}) {
  const parent = new Group()
  const effects = wheelEffects(parent)
  const beam = parent.children.find(o=>o.isMesh)
  const spray = parent.children.find(o=>o.isPoints)
  const s = {
    id:'yuelu', ride:true, vehicle:{}, motion:{brake:0,steer:0},
    weather:'晴日', hour:12, quality:'均衡', x:0, y:0, z:0, drive:0, velocity:8,
    ...overrides
  }
  function tick(frames=1, zone=flat, dt=frame) {
    for(let i=0;i<frames;i++) effects.update(s,dt,zone,null)
  }
  return {s,parent,effects,beam,spray,tick}
}

test('dry braking produces a short trail behind the rear wheel, then clears it',()=>{
  const {s,spray,beam,tick} = rig()
  tick(30)
  assert.equal(beam.visible,false)
  assert.equal(spray.visible,false)
  s.motion.brake=1
  tick(12)
  assert.ok(spray.visible)
  const {drawRange,attributes:{position,life}}=spray.geometry
  assert.ok(drawRange.count>0 && drawRange.count<=position.count)
  for(let i=0;i<drawRange.count;i++){
    assert.ok(position.getZ(i)>s.z)
    assert.ok(position.getY(i)>s.y-.15)
    assert.ok(life.getX(i)>0 && life.getX(i)<=1)
  }
  s.velocity=0
  tick(40)
  assert.equal(spray.visible,false)
  assert.equal(drawRange.count,0)
})

test('rain and snow use distinct particles, and low quality keeps the headlight',()=>{
  const {s,beam,spray,tick,parent}=rig({weather:'雨夜',hour:21})
  const buffer=spray.geometry.attributes.position.array
  tick(180)
  assert.ok(beam.visible && spray.visible)
  assert.equal(spray.geometry.attributes.position.array,buffer)
  assert.ok(buffer.every(Number.isFinite))
  // Mission picking must ignore both the illuminated road and the drops.
  const ray=new Raycaster(new Vector3(0,2,-1),new Vector3(0,-1,0))
  assert.deepEqual(ray.intersectObject(parent,true),[])
  ray.ray.origin.fromBufferAttribute(spray.geometry.attributes.position,0).y+=2
  assert.deepEqual(ray.intersectObject(parent,true),[])
  const rain=spray.material.uniforms.tint.value.clone()
  s.weather='飘雪'
  tick(60)
  assert.ok(spray.visible)
  assert.ok(!spray.material.uniforms.tint.value.equals(rain))
  s.quality='流畅'
  tick(60)
  assert.ok(beam.visible && !spray.visible)
})

test('paused effects do not query terrain, age particles or upload new positions',()=>{
  const {s,beam,spray,tick}=rig({weather:'雷暴'})
  tick(12)
  assert.ok(beam.visible && spray.visible)
  const attrs=[beam.geometry.attributes.position,spray.geometry.attributes.position,spray.geometry.attributes.life]
  const snapshot=()=>attrs.map(a=>[a.version,a.array.slice()])
  const before=snapshot()
  tick(30,{ground:()=>assert.fail('paused terrain lookup')},0)
  assert.deepEqual(snapshot(),before)
  assert.ok(beam.visible && spray.visible)
  s.velocity=0
  tick(40)
  assert.equal(spray.visible,false)
})

test('the headlight follows a slope and clips both the road edge and a gap ahead',()=>{
  const {s,beam,spray,tick}=rig({weather:'雨夜',velocity:0})
  tick(1)
  const geo=beam.geometry, full=geo.drawRange.count
  // A sloped strip with no surface under the rear wheel or beyond the gap.
  const zone={ground:(x,z)=>Math.abs(x)>1 || z>0 || z< -3 ? -999 : -.08*z}
  s.velocity=8
  tick(12,zone)
  assert.ok(beam.visible && geo.drawRange.count>0 && geo.drawRange.count<full)
  assert.equal(geo.drawRange.count%3,0)
  assert.equal(spray.visible,false)
  const pos=geo.attributes.position
  for(let i=0;i<geo.drawRange.count;i++){
    const j=geo.index.getX(i)
    const x=pos.getX(j),y=pos.getY(j),z=pos.getZ(j)
    assert.ok(z>=-3 && z<0 && Math.abs(x)<=1)
    assert.ok(Math.abs(y-zone.ground(x,z)-.035)<1e-5)
  }
  tick(1,{ground:()=>-999})
  assert.equal(beam.visible,false)
})

test('teleports, vehicle changes and campus transfers discard the previous trail',()=>{
  for(const change of [{x:120,z:-90},{vehicle:{}},{id:'lunan'}]){
    const {s,spray,tick}=rig({weather:'雨夜'})
    tick(10)
    assert.ok(spray.visible)
    Object.assign(s,change,{velocity:0})
    tick()
    assert.ok(!spray.visible && spray.geometry.drawRange.count===0)
    s.velocity=8
    tick(5)
    assert.ok(spray.visible)
    const pos=spray.geometry.attributes.position
    for(let i=0;i<spray.geometry.drawRange.count;i++) {
      assert.ok(Math.hypot(pos.getX(i)-s.x,pos.getZ(i)-s.z)<2)
    }
  }
})

test('reset hides the effects immediately and clears live drops before the next frame',()=>{
  const {s,beam,spray,effects,tick}=rig({weather:'雨夜'})
  tick(10)
  assert.ok(beam.visible && spray.visible)
  effects.reset()
  assert.ok(!beam.visible && !spray.visible)
  s.velocity=0
  tick()
  assert.ok(beam.visible && !spray.visible)
  assert.equal(spray.geometry.drawRange.count,0)
})

test('dismount, interiors, aerial mode and challenges clear both effects even when paused',()=>{
  for(const change of [{ride:false},{room:'library'},{sky:true},{rush:{}},{lap:{}}]){
    const {s,beam,spray,tick}=rig({weather:'雨夜'})
    tick(10)
    assert.ok(beam.visible && spray.visible)
    Object.assign(s,change)
    tick(1,flat,0)
    assert.ok(!beam.visible && !spray.visible)
  }
})
