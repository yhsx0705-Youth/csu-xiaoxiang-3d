import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene} from 'three'
import {campuses} from '../../02-story-gameplay/roam-src/places-3campus.js'
import {createGtaTraffic,driverAccel} from '../roam-src/gta-traffic.js'
import {follow} from '../roam-src/traffic-routes.js'
import {defaultLinks,gates} from '../roam-src/law-signals.js'
import {loadWorld,hasPacks} from './law-world.mjs'

function mock(id='xiaoxiang',zone={ground:()=>0},links=defaultLinks){
  const s={id,campuses,x:0,z:0,y:0,hour:18,speed:0,velocity:0,yaw:0,drive:0,motion:{}}
  const collisions=[]
  const crowd={list:[],resolveContacts(state,dt,scope,hit,cars){this.cars=cars}}
  const traffic=createGtaTraffic(new Scene(),s,{links,onCollision: info=>collisions.push(info)})
  const tick=(dt=1/60,indoor=false)=>traffic.update(dt,zone,indoor,crowd)
  traffic.init(zone)
  tick()
  const first=crowd.cars.find(c=>c.route.id===id)
  return {s,zone,traffic,tick,crowd,first,collisions}
}

test('IDM respects closing speed and standstill gap',()=>{
  assert.equal(driverAccel(0,10,1.85,0),0)
  assert.ok(driverAccel(7,9,18,4)<driverAccel(7,9,18,7))
  assert.ok(driverAccel(4,9)>0)
  assert.equal(driverAccel(8,9,.01,0),-8.2)
})

test('consistent simulation across frame rates, indoor and challenge states',()=>{
  const runs=[20,30,60,120,144].map(fps=>{
    const {s,traffic,tick,crowd,first}=mock('yuelu')
    const entry=first.s
    for(const flag of ['sky','rush','lap']){
      s[flag]=true;tick();assert.equal(traffic.group.visible,false);s[flag]=false
    }
    tick(.3,true);tick(0)
    assert.equal(first.s,entry)
    for(let i=0;i<fps*25;i++)tick(1/fps)
    return crowd.cars.map(c=>[c.x,c.y,c.z,c.speed])
  })
  for(const run of runs)assert.deepEqual(run,runs[0])
})

test('cars keep their order over a complete lap and do not teleport',()=>{
  const {s,tick,crowd}=mock()
  s.y=200
  const cars=crowd.cars
  assert.deepEqual([...new Set(cars.map(c=>c.route))].map(r=>r.id).sort(),
    ['lunan','lushannan','qingshui_outer','xiaoxiang','xiaoxiang','yuelu'])
  const travelled=new Float64Array(cars.length)
  for(let f=0;f<3000;f++){
    const previous=cars.map(c=>[c.x,c.z,c.yaw])
    tick(.1)
    for(let j=0;j<cars.length;j++){
      const c=cars[j]
      const [x,z,yaw]=previous[j],dx=c.x-x,dz=c.z-z
      const step=Math.hypot(dx,dz)
      assert.ok(step<1.06&&dx*Math.sin(yaw)+dz*Math.cos(yaw)>=0)
      travelled[j]+=step
      const gap=(c.lead.s-c.s+c.route.length)%c.route.length
      assert.ok(gap>4.12)
      assert.ok(c.speed>=0&&c.speed<=c.maxSpeed+1e-6)
    }
  }
  for(const [j,c] of cars.entries())assert.ok(travelled[j]>c.route.length)
})

test('cars stop before a person or player, then restart without a fine',()=>{
  for(const pedestrian of [true,false]){
    const {tick,crowd,first,s,collisions}=mock()
    const stop=follow(first.route,first.s+14,{})
    if(pedestrian)crowd.list.push({...stop,active:true,vel:0})
    else Object.assign(s,{x:stop.x,z:stop.z})
    for(let i=0;i<10*60;i++)tick()
    const d=Math.hypot(first.x-stop.x,first.z-stop.z)
    assert.ok(d>2.5&&d<7,'standstill distance '+d)
    assert.ok(first.speed<.1)
    assert.equal(collisions.length,0)
    crowd.list=[];s.x=s.z=0
    for(let i=0;i<120;i++)tick()
    assert.ok(first.speed>1.5)
  }
})

test('swept side impact triggers once; no punishment for a stationary rider',()=>{
  const {s,tick,first,collisions}=mock()
  const sn=Math.sin(first.yaw),cs=Math.cos(first.yaw)
  const x=first.x,z=first.z
  Object.assign(s,{ride:true,velocity:14,drive:Math.atan2(-cs,sn),x:x-cs*1.75,z:z+sn*1.75})
  tick(.001)
  s.x=x+cs*1.75;s.z=z-sn*1.75
  tick(.25)
  assert.equal(collisions.length,1)
  assert.equal(collisions[0].kind,'car')
  assert.ok(s.velocity<0&&s.motion.impact>0)
  assert.ok((s.x-first.x)*cs-(s.z-first.z)*sn<0)
  s.velocity=0
  for(let i=0;i<200;i++)tick()
  assert.equal(collisions.length,1)
  s.x=first.x;s.z=first.z
  tick()
  assert.equal(collisions.length,1)
  assert.ok(Math.hypot(s.x-first.x,s.z-first.z)>=1.67)
})

test('switching campus or crossing a boundary preserves traffic and culls distant models',()=>{
  const {tick,traffic,s,crowd,zone}=mock()
  const size=traffic.group.children.length
  const before=crowd.cars.slice()
  for(let i=0;i<25;i++){
    const campus=campuses[i%campuses.length]
    s.id=campus.id;s.x=campus.places[0].x;s.z=campus.places[0].z
    traffic.reset(s.id,zone);tick()
    assert.equal(traffic.group.children.length,size)
    assert.ok(crowd.cars.every((c,i)=>c===before[i]&&Number.isFinite(c.yaw)&&Number.isFinite(c.y)))
    assert.ok(crowd.cars.some(c=>c.mesh.visible))
    assert.ok(crowd.cars.some(c=>!c.mesh.visible))
    assert.ok(crowd.cars.every(c=>c.mesh.visible===(Math.hypot(c.x-s.x,c.z-s.z)<420)))
  }
  traffic.init(null)
  assert.equal(crowd.cars.length,0)
  assert.equal(traffic.group.children.filter(c=>c.visible).length,0)
  traffic.init(zone)
  assert.equal(traffic.group.children.length,size)
})

test('all three municipal gantries stop both lanes before the zebra and release on green',()=>{
  const {s,tick,crowd}=mock()
  s.y=200
  let approaches=0
  for(const path of defaultLinks.paths.filter(p=>p.mode==='municipal')){
    const cars=crowd.cars.filter(c=>c.route.id===path.id)
    const route=cars[0].route
    assert.equal(route.stops.length,2*gates(path).length)
    for(const stop of route.stops){
      approaches++
      for(const [i,c] of cars.entries()){
        follow(route,stop-33+i*route.length/cars.length,c)
        c.speed=10
      }
      const car=cars[0]
      s.signalState={color:'red'}
      for(let i=0;i<120;i++){
        tick(.1)
        assert.ok(stop-car.s>3.4)
      }
      assert.ok(stop-car.s<6&&car.speed<.05)
      s.signalState.color='green'
      for(let i=0;i<35;i++)tick(.1)
      assert.ok(car.s>stop&&car.speed>2)
    }
  }
  assert.equal(approaches,6)
})

test('unified world supports all circuits, lane directions, full car envelopes and real lamps',
  {skip:!hasPacks},async()=>{
    const {links,zone}=await loadWorld()
    try{
      const {crowd}=mock('lunan',zone,links)
      const routes=[...new Set(crowd.cars.map(c=>c.route))]
      assert.equal(routes.length,6)
      assert.equal(crowd.cars.length,54)
      for(const path of links.paths.filter(p=>p.mode==='municipal')){
        const route=routes.find(r=>r.id===path.id)
        const lamps=gates(path)
        assert.equal(lamps.length,path.lights.length)
        assert.equal(route.stops.length,2*lamps.length)
        for(const gate of lamps){
          const stops=route.stops.map(d=>follow(route,d,{})).filter(p=>
            Math.hypot(p.x-gate.x,p.z-gate.z)<path.width)
          assert.equal(stops.length,2)
          assert.ok(Math.cos(stops[0].yaw-stops[1].yaw)<-.99)
          for(const p of stops){
            assert.ok(Math.abs((p.x-gate.x)*gate.dx+(p.z-gate.z)*gate.dz)<.001)
          }
        }
        for(let d=0;d<route.length;d+=.2){
          const c=follow(route,d,{}),sn=Math.sin(c.yaw),cs=Math.cos(c.yaw)
          const a=path.at(c.x,c.z)
          assert.ok(Math.abs(c.y-a.h)<.08)
          if(a.t>.1&&a.t<.9){
            const {dir}=path.S[Math.round(a.t*path.n)]
            assert.ok((dir.x*sn+dir.z*cs)*a.side<-.98)
            assert.ok(a.d>1.1)
          }
          for(const u of [-2,2])for(const v of [-1,1]){
            const x=c.x+sn*u+cs*v,z=c.z+cs*u-sn*v
            assert.ok(path.at(x,z).d<path.width-.22)
            assert.ok(Math.abs(zone.ground(x,z)-c.y)<.2)
          }
        }
      }
    }finally{zone.dispose()}
  })
