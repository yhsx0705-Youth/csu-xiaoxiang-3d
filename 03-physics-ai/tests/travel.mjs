import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene} from 'three'
import {campuses} from '../../02-story-gameplay/roam-src/places-3campus.js'
import {createGtaMode, CAMPUS_BIKE_MAX} from '../roam-src/gta-mode.js'
import {createGtaLaw} from '../roam-src/gta-law.js'
import {hasPacks, loadWorld, makeLinks} from './law-world.mjs'

const dt=1/20
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)

// Reproduce game.js pass() for an outdoor bike, including both wheel tests
// performed by motion.step(). Nothing sets the bike's pose after it starts.
function rider(world,path,sign,startIndex){
  const {zone,links,s}=world
  const {c,dir}=path.S[startIndex]
  const yaw=Math.atan2(-sign*dir.x,-sign*dir.z)
  Object.assign(s,{x:c.x,y:zone.ground(c.x,c.z),z:c.z,id:zone.campusAt(c.x,c.z),
    ride:true,vehicle:{},drive:yaw,yaw,coins:120,weather:'晴日'})
  links.reset()
  const notices=[], scene=new Scene()
  const callbacks={links,toast:text=>notices.push(text),play(){},save(){}}
  const gta=createGtaMode(s,callbacks)
  const law=createGtaLaw(scene,s,gta,callbacks)
  const guards=scene.getObjectByName('保卫处巡逻队')
  const {ground}=zone
  const clear=(x,z)=>Math.abs(ground(x,z)-s.y)<.455
  const canMove=(x,z,r)=>clear(x,z)&&clear(x+r,z)&&clear(x-r,z)&&clear(x,z+r)&&clear(x,z-r)

  function tick(){
    const oldX=s.x,oldZ=s.z,oldY=s.y
    const {t}=path.at(oldX,oldZ)
    // Human inputs only. Aim two samples ahead and ease off on tight bends.
    const i=Math.max(0,Math.min(path.n,Math.round(t*path.n)+sign*2))
    const target=path.S[i].c
    const desired=Math.atan2(s.x-target.x,s.z-target.z)
    const delta=desired-s.drive
    const error=Math.atan2(Math.sin(delta),Math.cos(delta))
    const side=-Math.sign(error+.1*s.motion.yawRate)
    const bend=Math.min(t,1-t)*path.len<20
    const speed=bend?3.5:6.8
    gta.motion.step(dt,{ground,canMove,side,forward:s.velocity<speed?1:0,brake:s.velocity>speed+.5})
    const next=zone.campusAt(s.x,s.z)
    const changed=next!==s.id
    s.id=next
    law.update(dt,zone,false)
    links.update()
    const a=path.at(s.x,s.z)
    assert.ok(a.d<path.width-.31,path.id+' left road at '+a.t)
    // The Y junction can have both labels. Its shared section is exempt.
    assert.equal(s.signalState?.street??null,s.campusRouteText ? null : s.street)
    assert.ok(Math.abs(s.y-oldY)<.455)
    assert.equal(s.y,ground(s.x,s.z))
    assert.ok(Math.hypot(s.x-oldX,s.z-oldZ)<=CAMPUS_BIKE_MAX*dt+.001)
    assert.ok(!s.motion.blocked,path.id+' blocked at '+a.t)
    return changed
  }
  return {tick,notices,guards,law,gta}
}

function trip(world,path,sign){
  const {s}=world
  const start=sign===1?0:path.n
  const finish=path.S[path.n-start].c
  const {tick,notices}=rider(world,path,sign,start)
  const from=sign===1?path.a:path.b,to=sign===1?path.b:path.a
  assert.equal(s.id,from)
  const visited=[s.id]
  let eligible=0,booked=false,travelled=0
  for(let n=0;n<(path.len/3+10)/dt&&distance(s,finish)>.65;n++){
    if(tick())visited.push(s.id)
    travelled+=s.motion.distance
    if(s.signalState){
      assert.equal(path.mode,'municipal')
      assert.equal(s.signalState.street,path.name)
      if(s.velocity>1.2)eligible+=dt
      else eligible=0
      if(!booked&&eligible<3.5-1e-6)assert.match(s.lawAlert,/查盔/)
      if(!booked&&eligible>=3.5-1e-6){
        assert.match(s.lawAlert,/未戴头盔/)
        booked=true
      }
    }else eligible=0
  }
  assert.ok(distance(s,finish)<=.65,path.id+' did not reach the far end')
  assert.ok(travelled>=path.len*.97&&travelled<=path.len*1.03)
  assert.deepEqual(visited,[from,to])
  assert.equal(s.signalState,null)
  assert.equal(booked,path.mode==='municipal')
  assert.equal(notices.filter(m=>m.includes('未戴头盔')).length,booked?1:0)
  assert.equal(s.coins,120-20*notices.length)
}

function pursue(world,path,sign){
  const {s,zone}=world
  const seam=path.S.findIndex(({c})=>zone.campusAt(c.x,c.z)===path.b)
  assert.ok(seam>0&&seam<path.n)
  const start=sign===1?Math.max(0,seam-4):Math.min(path.n,seam+4)
  const {gta,law,guards,tick}=rider(world,path,sign,start)
  gta.toggleMode()
  gta.toggleHelmet()
  law.onCollision({kind:'car',speed:4})
  let after=0
  for(let n=0;n<6/dt;n++){
    const officer=guards.children.find(g=>['search','chase'].includes(g.userData.duty))
    const before=officer?.position.clone(),remaining=s.wantedEscape
    const crossing=tick()
    assert.equal(s.wanted,1)
    assert.ok(s.wantedEscape>=remaining-dt-1e-6)
    if(crossing||after){
      assert.ok(officer&&officer.visible)
      assert.ok(['search','chase'].includes(officer.userData.duty))
      assert.ok(before.distanceTo(officer.position)<.32)
      assert.ok(s.velocity>1.2)
      if(++after===8)break
    }
  }
  assert.equal(after,8,'pursuit should continue for at least eight ticks across the seam')
  assert.equal(s.id,sign===1?path.b:path.a)
  assert.equal(s.coins,120)
}

test('ride the unified world through real campus boundaries',{skip:!hasPacks},async t=>{
  const s={campuses}
  const world={...await loadWorld(makeLinks(new Scene(),s)),s}
  t.after(()=>world.zone.dispose())
  assert.equal(world.links.paths.filter(p=>p.mode==='municipal').length,2)
  for(const path of world.links.paths)for(const sign of [1,-1]){
    const name=path.name+' '+(sign===1?path.a+' → '+path.b:path.b+' → '+path.a)
    await t.test(name+' / complete ride and helmet check',()=>trip(world,path,sign))
    await t.test(name+' / pursuit across the boundary',()=>pursue(world,path,sign))
  }
})
