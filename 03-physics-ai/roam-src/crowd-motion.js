// The play surface is the same live height field that move() uses, including
// the connector roads. No parallel copy of campus coordinates is required.
const { sin, cos, atan2, abs, hypot, min, max } = Math
const clamp = (x, lo, hi) => max(lo, min(hi, x))
const wrap = a => atan2(sin(a), cos(a))
const radius = p => p.bike ? .54 : .32
export function validHeight(zone, x, z, y, r, stairs) {
  if (!Number.isFinite(y)) return null
  if (stairs && abs(x - stairs[0]) < 8.4 && abs(z - stairs[1]) < 16.8) return null
  const h = zone.ground(x, z)
  if (!Number.isFinite(h) || h < -200 || abs(h - y) > .45) return null
  if (abs(zone.ground(x+r, z)-h) < .45 && abs(zone.ground(x-r, z)-h) < .45 &&
      abs(zone.ground(x, z+r)-h) < .45 && abs(zone.ground(x, z-r)-h) < .45) return h
  return null
}

// Each impulse is clipped against terrain in short steps; stopping at the
// first obstruction prevents a collision from throwing a rider through a wall.
function shift(p, dx, dz, zone, stairs, bodyRadius) {
  if(abs(dx)+abs(dz)<1e-7)return 1
  const n = max(1, Math.ceil(hypot(dx, dz) / .16))
  for (let i=0; i<n; i++) {
    const x = p.x + dx/n, z = p.z + dz/n
    const y = validHeight(zone, x, z, p.y, bodyRadius, stairs)
    if (y === null) return i/n
    p.x=x; p.z=z; p.y=y
  }
  return 1
}

const fan = [0,.56,-.56,1.18,-1.18,1.87,-1.87,2.54,-2.54,Math.PI]
function chooseTurn(p, goal, zone, stairs) {
  // Probe alternative headings only at decision time, not every render.
  const span = p.bike ? 2.65 : 1.34
  const handed = p.key % 2 ? 1 : -1
  const start = p.yaw + wrap(goal-p.yaw)
  for (const offset of fan) {
    const a = start + offset * handed
    const dx = -sin(a), dz = -cos(a)
    let h = p.y
    for (let d=.32; d<=span; d+=.46) {
      h = validHeight(zone, p.x+dx*d, p.z+dz*d, h, p.bike ? .31 : .22, p.bike && stairs)
      if (h === null) break
    }
    if (h !== null) return a
  }
  return null
}

// Predict the closest approach of a vehicle relative to this walker. Escape
// towards the near shoulder instead of darting across the opposite lane.
function yieldTo(p, x, z, vx, vz, width, halfLength) {
  const speed = hypot(vx, vz)
  if (speed < 1.25) return
  const dx = p.x-x, dz = p.z-z
  const along = (vx*dx+vz*dz)/speed
  if (along < -halfLength || along > speed*1.5 + halfLength) return
  const lateral = (vx*dz-vz*dx)/speed
  const lane = width+radius(p)+.31
  const t = max(0,(along-halfLength)/speed)
  const drift = (vz*sin(p.yaw)-vx*cos(p.yaw))*p.vel/speed
  if (abs(lateral) > lane && abs(lateral+drift*t) > lane && lateral*(lateral+drift*t)>0) return
  const sign = abs(lateral) < .08 ? (p.key%2 ? 1 : -1) : Math.sign(lateral)
  const strength = sign * clamp(1.42 - t*.63,.24,1.42)
  if (abs(strength) <= p.risk) return
  p.risk = abs(strength)
  p.escapeX = -vz/speed*strength
  p.escapeZ = vx/speed*strength
  p.halt = abs(lateral)>lane || t<.55
}

// A rider cannot sidestep like a walker. Choose a traversable line once,
// then steer along it until the approaching scooter has cleared our rear.
function passHeading(p,s,zone,stairs){
  if(!p.bike||!s.ride||abs(s.velocity)<1.25||abs(p.y-s.y)>1.3||p.wait>0){
    p.pass=null
    return
  }
  const direction=Math.sign(s.velocity)
  const ux=-sin(s.drive)*direction,uz=-cos(s.drive)*direction
  const x=p.x-s.x,z=p.z-s.z
  const ahead=x*ux+z*uz
  if(p.pass&&(ahead< -2||ux*p.pass.ux+uz*p.pass.uz<.86||ahead>32))p.pass=null
  if(!p.pass){
    const opposition=sin(p.yaw)*ux+cos(p.yaw)*uz
    if(opposition<.48||ahead<1.3||p.vel<.5)return
    const closing=abs(s.velocity)+p.vel*opposition
    const time=(ahead-1.25)/closing
    if(time>1.85)return
    const lateral=z*ux-x*uz
    const projected=lateral+(sin(p.yaw)*uz-cos(p.yaw)*ux)*p.vel*time
    if(abs(lateral)>1.65&&abs(projected)>1.65&&lateral*projected>0)return
    const prefer=abs(lateral)<.13?-1:Math.sign(lateral)
    const run=clamp(time*p.vel,1.4,5.7)
    for(const side of [prefer,-prefer]){
      const delta=side*1.94-lateral
      const dx=-ux*run-uz*delta,dz=-uz*run+ux*delta
      const n=Math.ceil(hypot(dx,dz)/.21)
      let y=p.y
      for(let i=1;i<=n&&y!==null;i++){
        y=validHeight(zone,p.x+dx*i/n,p.z+dz*i/n,y,.31,stairs)
      }
      if(y===null)continue
      p.pass={ux,uz,offset:p.z*ux-p.x*uz+delta}
      break
    }
    if(!p.pass)return
  }
  // Keep the chosen side in world coordinates if the player changes course.
  const {ux:fx,uz:fz,offset}=p.pass
  const remaining=offset-(p.z*fx-p.x*fz)
  const slope=clamp(remaining/clamp(ahead*.125,.86,2.1),-1.22,1.22)
  return atan2(fx+fz*slope,fz-fx*slope)
}

function avoidCars(p, cars, zone, stairs) {
  for (const car of cars) {
    const dx=p.x-car.x, dz=p.z-car.z
    if (abs(dx)>3 || abs(dz)>3 || abs(car.y-p.y)>1.3) continue
    const sn=sin(car.yaw), cs=cos(car.yaw)
    const side=dx*cs-dz*sn, front=dx*sn+dz*cs
    const limit=.95+radius(p), length=1.99+radius(p)
    if (abs(side)>=limit || abs(front)>=length) continue
    const u = (side<0?-limit:limit)-side
    const v = (front<0?-length:length)-front
    const move = (x,z)=>shift(p,x,z,zone,p.bike && stairs,p.bike ? .31 : .22)
    if (abs(u) <= abs(v)) {
      if (move(u*cs,-u*sn)<1) move(v*sn,v*cs)
    } else if (move(v*sn,v*cs)<1) move(u*cs,-u*sn)
    p.vel=0; p.wait=max(p.wait,.27); p.think=0
  }
}

export function createCrowdMotion(list, random) {
  let cars=[], stairs, places, cooldown=0, campus, alarm
  function attach(s) {
    const row = s.campuses?.find(c=>c.id===s.id)
    campus=s.id
    places=row?.places||[]
    stairs=s.campuses?.find(c=>c.id==='xiaoxiang')?.places.find(p=>p.type==='library')?.door
    cars=[];cooldown=0;alarm=null
    for(const p of list){p.destination=null;p.think=0}
  }
  function route(p) {
    p.next=3.2+random()*5.4
    // A pair follows a loose side-by-side formation; the leader does not
    // hard-snap the companion across courtyards if an obstacle splits them.
    let best=Infinity
    p.destination=null
    for (const place of places) {
      const dx=place.x-p.x,dz=place.z-p.z,d=hypot(dx,dz)
      if (d<9 || d>120) continue
      const score=abs(wrap(atan2(-dx,-dz)-p.yaw)) + random()*.93
      if(score<best){p.destination=place;best=score}
    }
    p.course=p.yaw+random()*1.97-.985
    if(!p.bike && random()<.28)p.wait=.64+random()*2.08
  }
  function plan(p,s,zone) {
    const mate = list[p.partner]
    let heading=p.course
    const meeting=mate && mate.active && abs(p.y-mate.y)<.83 && hypot(p.x-mate.x,p.z-mate.z)<7
    p.social=false; p.cruise=p.baseSpeed
    if(meeting && p.key>mate.key) {
      const dx=mate.x+1.09*cos(mate.yaw)-p.x
      const dz=mate.z-1.09*sin(mate.yaw)-p.z
      const ahead=-dx*sin(mate.yaw)-dz*cos(mate.yaw)
      heading=atan2(1.8*sin(mate.yaw)-dx,1.8*cos(mate.yaw)-dz)
      p.cruise=clamp(mate.vel+ahead*.8,0,2.05)
      p.social=mate.wait>.2 && hypot(dx,dz)<1.2
      if(p.social){heading=atan2(p.x-mate.x,p.z-mate.z);p.cruise=0}
    } else if(meeting && p.wait>.24) {
      heading=atan2(p.x-mate.x,p.z-mate.z);p.social=true
    } else if(p.destination) {
      const dx=p.destination.x-p.x,dz=p.destination.z-p.z
      heading=atan2(-dx,-dz)
      if(dx*dx+dz*dz<16)p.next=0
    }
    const angle=chooseTurn(p,heading,zone,stairs)
    if(angle===null){p.wait=max(p.wait,.38);p.next=0}
    else p.angle=angle
    p.think=.24+.09*random()
  }

  function move(p,s,zone,dt){
    const ride=!!p.bike
    p.wait=max(0,p.wait-dt);p.next-=dt;p.think-=dt
    if(p.next<=0)route(p)
    if(p.think<=0)plan(p,s,zone)
    let left=0,brake=1
    const sn=sin(p.yaw),cs=cos(p.yaw)
    for(const o of list){
      if(o===p||!o.active||abs(o.y-p.y)>1.28)continue
      const x=o.x-p.x,z=o.z-p.z,d2=x*x+z*z
      if(d2>25)continue
      const forward=-x*sn-z*cs,side=x*cs-z*sn
      if(forward>0 && forward<(ride?4.6:1.65) && abs(side)<radius(o)+radius(p)+.18){
        brake=min(brake,clamp((forward-.45)/(ride?3.5:1.35),.18,1))
        left+=side>.11 ? .91 : -.91
      }
    }
    const playerX=s.x-p.x,playerZ=s.z-p.z,d=hypot(playerX,playerZ)
    const bypass=ride?passHeading(p,s,zone,stairs):undefined
    if(bypass===undefined&&abs(p.y-s.y)<1.3 && d<(ride?3.45:1.65) && -playerX*sn-playerZ*cs>0){
      brake=min(brake,clamp((d-.78)/(ride?2.5:.95),0,1))
      left+=playerX*cs-playerZ*sn>0?1:-1
    }
    p.risk=0;p.halt=false
    if(bypass===undefined&&s.ride && abs(p.y-s.y)<1.3 && d<25)yieldTo(p,s.x,s.z,-sin(s.drive)*s.velocity,-cos(s.drive)*s.velocity,.48,.84)
    for(const c of cars)if(abs(p.y-c.y)<1.3)yieldTo(p,c.x,c.z,sin(c.yaw)*c.speed,cos(c.yaw)*c.speed,1.,2.07)
    const side=p.risk ? p.escapeX*cs-p.escapeZ*sn : 0
    p.dodge+=(side-p.dodge)*(1-Math.exp(-dt*9))
    const chat=s.talk===p || p.lost&&p.wait>0
    const goal=chat?atan2(-playerX,-playerZ):(bypass??p.angle)+clamp(left,-1.12,1.12)
    const delta=wrap(goal-p.yaw)
    const rate=ride?1.84:4.02
    const change=clamp(delta*(1-Math.exp(-dt*6)),-rate*dt,rate*dt)
    p.yaw=wrap(p.yaw+change)
    p.turn=clamp(-change/(dt*rate),-1,1)
    const speed=p.wait>0||chat||p.halt ? 0:p.cruise*brake*max(0,cos(delta))
    p.vel+=(speed-p.vel)*(1-Math.exp(-dt*(speed<p.vel?9:ride?2.2:6)))
    const vx=-sin(p.yaw)*p.vel+p.impulseX, vz=-cos(p.yaw)*p.vel+p.impulseZ
    p.impulseX*=Math.exp(-5*dt);p.impulseZ*=Math.exp(-5*dt)
    p.stumble=max(0,p.stumble-dt*1.25)
    if(p.risk && !ride){
      shift(p,p.escapeX*dt*1.48,p.escapeZ*dt*1.48,zone,false,.22)
    }
    if(shift(p,vx*dt,vz*dt,zone,ride&&stairs,ride ? .31 : .22)<1){
      p.vel=0;p.think=0
      if(p.wait<=0){p.course=p.yaw+2.1;p.destination=null;p.wait=.16}
    }
    avoidCars(p,cars,zone,stairs)
  }
  function separate(p,o,zone){
    if(abs(o.y-p.y)>1.2)return
    const x=p.x-o.x,z=p.z-o.z,limit=radius(p)+radius(o)+.045
    if(x*x+z*z>=limit*limit)return
    const d=hypot(x,z),nx=d?x/d:1,nz=d?z/d:0
    const push=limit-d
    const f=shift(p,nx*push*.5,nz*push*.5,zone,p.bike&&stairs,p.bike ? .31 : .22)
    shift(o,-nx*push*(1-f*.5),-nz*push*(1-f*.5),zone,o.bike&&stairs,o.bike ? .31 : .22)
  }

  function contact(s,p,zone,onCollision){
    if(abs(p.y-s.y)>1.3 || s.sky)return
    const dx=p.x-s.x,dz=p.z-s.z,limit=radius(p)+(s.ride ? .71 : .34)
    if(dx*dx+dz*dz>=limit*limit)return
    const d=hypot(dx,dz)
    const fx=-sin(s.drive||0)*Math.sign(s.velocity||1),fz=-cos(s.drive||0)*Math.sign(s.velocity||1)
    const nx=d?dx/d:fx,nz=d?dz/d:fz
    // The vehicle has moved before the pedestrian step. If the person ahead
    // is opening the gap, do not apply an impulse, emergency stop or fine.
    const incoming=s.ride?max(0,nx*fx+nz*fz):0
    const speed=abs(s.velocity||0)
    const otherVx=-sin(p.yaw)*p.vel+p.impulseX,otherVz=-cos(p.yaw)*p.vel+p.impulseZ
    const relative=speed*incoming-otherVx*nx-otherVz*nz
    if(s.ride&&d>limit-.25&&relative<=0)return
    const push=limit-d+.003
    const fraction=shift(p,nx*push,nz*push,zone,p.bike&&stairs,p.bike ? .31 : .22)
    if(fraction<1&&!s.seated)shift(s,-nx*push*(1-fraction),-nz*push*(1-fraction),zone,false,s.ride ? .31 : .209)
    p.wait=max(p.wait,.24)
    if(incoming<.12 || speed<.70 || relative<=.12)return
    const impact=min(speed*incoming,relative)
    p.impulseX=nx*min(4.2,impact*.48)
    p.impulseZ=nz*min(4.2,impact*.48)
    p.stumble=clamp(impact/7,0,1)
    p.wait=max(p.wait,.38+p.stumble*.81)
    s.velocity-=Math.sign(s.velocity)*.76*impact
    s.speed=min(s.speed||0,abs(s.velocity));s.kmh=abs(s.velocity)*3.6
    if(s.motion){
      s.motion.signedSpeed=s.velocity
      s.motion.impact=max(s.motion.impact||0,p.stumble)
    }
    if(cooldown<=0 && impact>3.5 && onCollision){
      cooldown=2.6
      onCollision({kind:'pedestrian',name:p.name,speed:impact})
    }
  }
  function resolveContacts(s,dt,zone,onCollision,nearbyCars=[]){
    if(s.id!==campus)attach(s)
    cars=nearbyCars;alarm=onCollision
    if(s.rush||s.lap||s.room||s.sky||dt<=0||!zone)return
    cooldown=max(0,cooldown-dt)
    for(const p of list)if(p.active)contact(s,p,zone,onCollision)
  }
  function step(s,dt,zone){
    if(s.id!==campus)attach(s)
    const n=Math.ceil(dt*30)
    for(let k=0;k<n;k++){
      for(const p of list)if(p.active)move(p,s,zone,dt/n)
      for(let i=0;i<list.length;i++)if(list[i].active)for(let j=i+1;j<list.length;j++){
        if(list[j].active)separate(list[i],list[j],zone)
      }
      for(const p of list)if(p.active)contact(s,p,zone,alarm)
    }
  }
  return {attach,step,resolveContacts,get stairs(){return stairs},get campus(){return campus}}
}
