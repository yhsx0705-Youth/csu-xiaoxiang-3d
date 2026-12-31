import * as T from 'three'
import { buildCarMesh, updateCarMesh } from './traffic-cars.js'
import { circuitPoints, makeCircuit, municipalCircuit, follow } from './traffic-routes.js'
import { defaultLinks, gates } from './law-signals.js'

const COLORS = [0xebece7,0x485f73,0xc9bdac,0x5c7974,0x843b32,0xaaa9ae]
const HALF_W=1, HALF_L=2, STEP=1/60, VIEW=420
const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x))

// Intelligent Driver Model. Velocities are in m/s, bumper gaps in metres.
export function driverAccel(v,desired,gap=Infinity,leader=0){
  const a=1.75,b=2.8,base=1.85,headway=1.35
  const target=base+Math.max(0,v*headway+v*(v-leader)/(2*Math.sqrt(a*b)))
  return clamp(a*(1-(v/Math.max(.1,desired))**4-(target/Math.max(.1,gap))**2),-8.2,a)
}

function plan(car,actors,dt,color){
  const route=car.route
  const {speed:v}=car
  let gap=(car.lead.s-car.s+route.length)%route.length-2*HALF_L
  const cruise=Math.min(car.maxSpeed,car.limit)
  let accel=driverAccel(v,cruise,gap,car.lead.speed)
  if(route.stops && color!=='green'){
    for(const stop of route.stops){
      // The crossing extends 1.4 m in front of the gantry. Cars already
      // entering it clear the junction. On amber, brake if there is room.
      const space=(stop-car.s+route.length)%route.length-HALF_L-1.4
      if(space<0||space>55||(color==='yellow'&&space<v*v/(2*3.5)))continue
      gap=Math.min(gap,space)
      accel=Math.min(accel,driverAccel(v,cruise,space))
    }
  }
  const dx=Math.sin(car.yaw),dz=Math.cos(car.yaw)
  for(const p of actors){
    const x=p.x-car.x,z=p.z-car.z
    if(x*x+z*z>36*36||Math.abs(p.y-car.y)>1.85)continue
    const ahead=x*dx+z*dz
    if(ahead<-.1||ahead>32)continue
    const closing=v-p.vx*dx-p.vz*dz
    const lateral=x*dz-z*dx, width=HALF_W+p.r+.28
    const cross=p.vx*dz-p.vz*dx
    const t=clamp((ahead-HALF_L)/Math.max(1.5,closing),0,1.8)
    const future=lateral+cross*t
    if(Math.abs(lateral)>width&&Math.abs(future)>width&&future*lateral>0)continue
    // A pedestrian crossing well before the car arrives need not stop the queue.
    if(Math.abs(lateral)>width&&Math.abs(future)>width+1&&ahead>9)continue
    const space=Math.max(0,ahead-HALF_L-p.r)
    accel=Math.min(accel,driverAccel(v,cruise,space,Math.max(0,v-closing)))
    if(Math.abs(lateral)<width)gap=Math.min(gap,space)
  }
  car.accel=accel
  car.next=Math.max(0,Math.min(v+accel*dt,Math.max(0,gap-.12)/dt))
  car.step=Math.min((car.next+v)*.5*dt,Math.max(0,gap-.12))
}

function pose(p,s,ride){
  const yaw=ride?s.drive:s.yaw
  const speed=ride?s.velocity:(s.vel||0)
  p.x=s.x;p.y=s.y;p.z=s.z
  p.r=(ride||s.bike?.active) ? .69 : .38
  p.vx=-Math.sin(yaw||0)*speed;p.vz=-Math.cos(yaw||0)*speed
  return p
}

function resolveCar(c,s,player,zone,onCollision){
  const dx=s.x-c.x,dz=s.z-c.z
  if(dx*dx+dz*dz>10||Math.abs(s.y+(s.jump||0)-c.y)>1.55)return
  const r=s.ride ? .68 : .36,sn=Math.sin(c.yaw),cs=Math.cos(c.yaw)
  const u=dx*cs-dz*sn,w=dx*sn+dz*cs
  let lx=u-clamp(u,-HALF_W,HALF_W),lz=w-clamp(w,-HALF_L,HALF_L)
  const d=Math.hypot(lx,lz)
  if(d>=r)return
  let push=r-d+.015
  if(d>.00001){lx/=d;lz/=d}
  else if(HALF_W-Math.abs(u)<HALF_L-Math.abs(w)){lx=Math.sign(u)||1;push+=HALF_W-Math.abs(u)}
  else{lz=Math.sign(w)||1;push+=HALF_L-Math.abs(w)}
  const nx=lx*cs+lz*sn,nz=-lx*sn+lz*cs
  const approach=-(player.vx*nx+player.vz*nz)
  const closing=approach+lz*c.speed
  const x=s.x+nx*push,z=s.z+nz*push
  const safe=(x,z)=>{
    for(const [a,b] of [[0,0],[r,0],[-r,0],[0,r],[0,-r]]){
      if(!(Math.abs(zone.ground(x+a,z+b)-s.y)<.455))return false
    }
    return true
  }
  if(!s.seated){
    for(const offset of [0,.36,-.36,.72,-.72]){
      const tx=x-nz*offset,tz=z+nx*offset
      const n=Math.ceil((push+Math.abs(offset))/.2)
      let clear=true
      for(let j=1;j<=n;j++){
        if(!safe(s.x+(tx-s.x)*j/n,s.z+(tz-s.z)*j/n)){clear=false;break}
      }
      if(clear){
        s.x=tx;s.z=tz;s.y=zone.ground(tx,tz)
        break
      }
    }
  }
  if(s.motion&&closing>0){
    s.motion.impact=Math.max(s.motion.impact||0,clamp((closing-1)/9,0,1))
  }
  c.speed=0;c.accel=-8
  if(s.ride&&approach>0&&closing>0){
    s.velocity*=-.18
    s.speed=Math.abs(s.velocity);s.kmh=s.speed*3.6
    if(c.cooldown<=0&&approach>2.2&&closing>2.2){
      c.cooldown=2.2
      onCollision?.({kind:'car',speed:closing})
    }
  }
  return true
}

export function createGtaTraffic(scene,s,{onCollision,links=defaultLinks}={}){
  const group=new T.Group()
  group.name='三校区车流'
  scene.add(group)
  const cars=[],pool=[],actors=[]
  let world=null,remainder=0,previous=null
  function init(zone){
    if(zone && world===zone)return
    world=zone;remainder=0;previous=null
    cars.length=0
    for(const mesh of pool)mesh.visible=false
    if(!zone)return
    // Campus landmarks and links already share one world coordinate system.
    const ground=zone.base||zone.ground
    for(const {id} of s.campuses||[]){
      for(const points of circuitPoints({campuses:s.campuses,id})){
        const route=makeCircuit(points,ground)
        if(route){route.id=id;populate(route)}
      }
    }
    for(const path of links.paths){
      if(path.mode!=='municipal')continue
      const route=municipalCircuit(path,gates(path),ground)
      if(route)populate(route)
    }
  }
  function reset(campusId,zone){
    previous=null
    if(zone)init(zone)
  }
  function populate(route){
    const start=cars.length
    const count=Math.max(3,Math.min(14,Math.round(route.length/140)))
    const span=route.length/count
    let nearest=route.samples[0],best=Infinity
    for(const point of route.samples){
      const d=(point.x-s.x)**2+(point.z-s.z)**2
      if(d<best){best=d;nearest=point}
    }
    for(let i=0;i<count;i++){
      let mesh=pool[start+i]
      if(!mesh){
        mesh=pool[start+i]=buildCarMesh(COLORS[i%COLORS.length],i)
        group.add(mesh)
      }
      const state=follow(route,nearest.s-24+i*span,{mesh,route,maxSpeed:route.stops?10.4:route.length<500?6:8.6+(i%3)*.9,cooldown:0,accel:0})
      state.speed=Math.min(5.5,state.limit)
      mesh.position.set(state.x,state.y,state.z)
      orient(state)
      mesh.visible=Math.hypot(state.x-s.x,state.z-s.z)<VIEW
      cars.push(state)
    }
    for(let i=0;i<count;i++)cars[start+i].lead=cars[start+(i+1)%count]
  }
  function orient(c){
    const pitch=-Math.atan(c.rise)
    c.mesh.rotation.set(pitch,c.yaw,Math.atan(c.cross*Math.cos(pitch)),'YXZ')
  }
  function update(dt,zone,indoor,crowd){
    group.visible=!!zone&&!indoor&&!s.sky&&!s.rush&&!s.lap
    if(!group.visible||!(dt>0)||!Number.isFinite(dt)){previous=null;return}
    if(zone!==world)init(zone)
    dt=Math.min(.25,dt)
    if(cars.length){
      const player=pose(actors[0]??={},s,!!s.ride)
      const px=previous?previous.x:s.x,pz=previous?previous.z:s.z
      const dx=s.x-px,dz=s.z-pz
      const smooth=previous&&Math.hypot(dx,dz)<=dt*20+.5
      if(s.motion?.active!==false&&Number.isFinite(s.motion?.vx)&&Number.isFinite(s.motion?.vz)){
        player.vx=s.motion.vx;player.vz=s.motion.vz
      }else if(smooth&&!s.ride){
        player.vx=dx/dt;player.vz=dz/dt
      }
      let n=1
      for(const p of crowd?.list||[])if(p.active)pose(actors[n++]??={},p,false)
      actors.length=n
      const destX=s.x,destZ=s.z
      const color=s.signalState?.color||'green'
      let contacted=false
      remainder+=dt
      while(remainder>=STEP-1e-10){
        if(!contacted&&smooth){
          const t=clamp(1-(remainder-STEP)/dt,0,1)
          player.x=px+dx*t;player.z=pz+dz*t
        }
        for(const c of cars)plan(c,actors,STEP,color)
        for(const c of cars){
          c.cooldown=Math.max(0,c.cooldown-STEP)
          c.speed=c.next
          follow(c.route,c.s+c.step,c)
          if((c.x-player.x)**2+(c.z-player.z)**2<10){
            s.x=player.x;s.z=player.z
            if(resolveCar(c,s,player,zone,onCollision)){
              contacted=true
              player.x=s.x;player.z=s.z;player.vx=0;player.vz=0
            }else if(!contacted){s.x=destX;s.z=destZ}
          }
        }
        remainder-=STEP
      }
      const night=s.hour<6.5||s.hour>18.5
      for(const c of cars){
        if(!contacted)resolveCar(c,s,player,zone,onCollision)
        const distance=Math.hypot(c.x-s.x,c.z-s.z)
        c.mesh.visible=distance<VIEW
        if(!c.mesh.visible)continue
        c.mesh.position.set(c.x,c.y,c.z)
        orient(c)
        updateCarMesh(c.mesh,{speed:c.speed,steer:clamp(Math.atan(2.45*c.curvature),-.59,.59),braking:c.accel<-.65||c.speed<.25,night,dt,distance})
      }
    }
    crowd?.resolveContacts?.(s,dt,zone,onCollision,cars)
    if(!previous)previous={}
    previous.x=s.x;previous.z=s.z
  }
  return {init,reset,update,group}
}
