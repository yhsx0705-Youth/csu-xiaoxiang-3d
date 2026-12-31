// Campus coordinates in metres. The player faces -Z and D steers right.
// Positive lean tilts the rider to the right, positive pitch raises the front wheel.
const { abs, sin, cos, sign, min, max, hypot, atan, exp } = Math
const clamp = (x, lo, hi) => max(lo, min(hi, x))
const approach = (a,b,k,dt) => a + (b-a) * -Math.expm1(-k*dt)
const slew = (a,b,limit) => a + clamp(b-a,-limit,limit)
const EPS = 1e-5
const MAX_STEP = 1/120
const WHEELBASE = 1.04
const GRAVITY = 9.81
const gripTable = { '雨夜':.76, '雷暴':.69, '飘雪':.56 }

// Stable object identity lets the character, hands, and vehicle share one sample.
export function createMotion(s, {maxBikeSpeed,walkRate}) {
  const m = s.motion = {}
  let vx, vz, bike, riding, room, reverseWait, pointer, trip, jumpBuffer
  function reset() {
    vx = vz = reverseWait = pointer = jumpBuffer = 0
    bike = s.vehicle
    riding = s.ride
    room = s.room
    trip = s.lap
    s.turn = s.speed = s.kmh = s.velocity = 0
    if(s.ride)s.jump=s.vy=0
    Object.assign(m, {
      active:false, signedSpeed:0, signedDistance:0, vx:0, vz:0, yawRate:0, steer:0, lean:0, pitch:0, slip:0, accel:0, brake:0, boost:false,
      impact:0, traction:1, distance:0, cameraRoll:0, cameraPitch:0, blocked:false
    })
  }
  reset()

  function steerBy(delta) {
    if (s.ride && Number.isFinite(delta)) pointer = clamp(pointer+delta,-1.18,1.18)
  }

  function jump() {
    if (!s.ride && !s.seated && !(s.lap?.elapsed < 0)) jumpBuffer = .12
  }

  function slope(ground,dt) {
    const dx = sin(s.drive)*WHEELBASE*.5, dz = cos(s.drive)*WHEELBASE*.5
    const front = ground(s.x-dx,s.z-dz)
    const rear = ground(s.x+dx,s.z+dz)
    // Do not turn a blocked cell or an unloaded seam into a ski jump.
    const angle = abs(front-s.y)<.46 && abs(rear-s.y)<.46
      ? clamp(Math.atan2(front-rear,WHEELBASE),-.38,.38) : 0
    m.pitch = approach(m.pitch,angle,10,dt)
  }

  function rideStep(dt, input) {
    const {forward=0,side=0,boost=false,brake=false} = input
    const v0 = s.velocity, speed = abs(v0)
    const mu = m.traction
    const rush = s.rush
    const turbo = !rush && s.gtaMode==='gta' && boost && forward>0 && !brake
    const cap = rush ? (rush.kind==='charge'?2.75:6.2) : maxBikeSpeed(turbo)
    const reverseCap = rush ? 2.45 : 4.1
    const counter = forward*v0 < 0
    const stopping = brake || counter
    const downhill = -GRAVITY*sin(m.pitch)
    let v = v0
    let force = 0
    if (stopping) {
      // Opposite throttle brakes first. A short neutral interval prevents instant reversals.
      const retard = max(2.2, (brake?8.5:6.2)*mu - sign(v0)*downhill)
      v = slew(v0,0,retard*dt)
      if (v===0) reverseWait = counter && !brake ? .13 : 0
    } else if (forward && reverseWait<=0) {
      if (forward>0) {
        force = min(5.5*mu,(turbo?5.4:3.92)*(1-.52*min(1,speed/cap)))
        force += downhill*.66
        v = min(cap,max(0,v0+force*dt))
      } else {
        v = max(-reverseCap,min(0,v0+(-2.85*mu+downhill*.42)*dt))
      }
    } else {
      const drag = .72 + .018*speed*speed
      v = slew(v0,0,drag*dt)
      if (speed>.28) v += downhill*.54*dt
      if (!forward) reverseWait = 0
    }
    reverseWait = max(0,reverseWait-dt)
    v = clamp(v,-reverseCap,cap)
    if (abs(v)<EPS) v=0

    const direction = v<0?-1:1
    // The bar can turn at rest, but the chassis follows wheel travel. Limit
    // the turn first by steering lock, then handling and available grip.
    const topYaw = min(abs(v)*Math.tan(.435)/WHEELBASE,1.94,mu*7.35/max(.1,abs(v)))
    const stick = clamp(side - direction*pointer*4.5,-1,1)
    const k = !stick?12:sign(stick)!==sign(m.steer)?13.2:8.9
    m.steer = approach(m.steer,stick,k,dt)
    if (!stick && abs(m.steer)<.001) m.steer=0
    const yawRate = -direction*m.steer*topYaw
    m.yawRate=yawRate
    const delta = yawRate*dt
    // Mouse input is a bounded heading request, never an instant rotation at speed.
    if (pointer*delta>0) pointer = slew(pointer,0,abs(delta))
    pointer *= exp(-dt*2.2)
    if (abs(pointer)<.0007) pointer=0
    s.drive+=delta
    s.yaw=s.drive
    s.turn=m.steer

    const lateral = -yawRate*v
    const tractionUse = abs(lateral)/(mu*7.35)
    const slide = clamp((tractionUse-.63)*.38 + (brake?.065:0),0,.25)
    const slip = m.steer*slide*min(1,speed/7)*(1.26-.72*mu)
    m.slip = approach(m.slip,slip,mu*11,dt)
    m.lean = approach(m.lean,clamp(atan(lateral/GRAVITY),-.54,.54),7.9,dt)
    const scrub = (1.25+1.6*(1-mu))*tractionUse**2*min(1,speed/6)
    v=slew(v,0,scrub*dt)
    m.accel=approach(m.accel,clamp((v-v0)/dt,-10,6),13,dt)
    m.brake=approach(m.brake,stopping?1:0,stopping?27:16,dt)
    if (m.brake<.002)m.brake=0
    m.boost=turbo && v>0 && !stopping
    s.velocity=v
    // Use the midpoint heading for curved travel. Slip trails the direction of the bars.
    const course = s.drive-delta*.5+direction*m.slip
    vx=-sin(course)*v
    vz=-cos(course)*v
  }

  function walkStep(dt,input) {
    const {forward=0,side=0,boost=false,aiming=false,indoor=false} = input
    const rate = (aiming?.52:1)*walkRate(boost,indoor)/max(1,hypot(forward,side))
    const goalX = (cos(s.yaw)*side-sin(s.yaw)*forward)*rate
    const goalZ = (-cos(s.yaw)*forward-sin(s.yaw)*side)*rate
    const response = s.jump>0?4.6:!(forward||side)?23:16
    vx=approach(vx,goalX,response,dt)
    vz=approach(vz,goalZ,response,dt)
    if (abs(vx)<EPS)vx=0
    if (abs(vz)<EPS)vz=0
    s.turn=approach(s.turn,side,10,dt)
    if (jumpBuffer>0 && s.jump<=0) {
      s.vy=5.65
      s.jump=.01
      jumpBuffer=0
    }
    jumpBuffer=max(0,jumpBuffer-dt)
    s.jump+=s.vy*dt-8.15*dt*dt
    s.vy-=16.3*dt
    if (s.jump<=0)s.jump=s.vy=0
  }

  function step(dt,input) {
    if (!(dt>0) || !Number.isFinite(dt)) return m
    if (riding!==s.ride || bike!==s.vehicle || room!==s.room || trip!==s.lap) {
      const entryVelocity=s.velocity, pendingJump=jumpBuffer
      reset()
      if (!s.ride) jumpBuffer=pendingJump
      if(s.ride && Number.isFinite(entryVelocity))s.velocity=entryVelocity
    }
    if (s.seated || s.sky || s.lap?.elapsed<0 || s.rush?.dock) {
      reset()
      return m
    }
    // Until the shared game entry calls step(), legacy controllers own the velocity.
    m.active=true
    dt=min(.1,dt)
    const {ground,canMove,indoor}=input
    m.traction=indoor?1:gripTable[s.weather]??1
    if(s.ride)slope(ground,dt)
    const radius=s.ride?.31:.209
    const n=Math.ceil(dt/MAX_STEP),h=dt/n
    const startX=s.x,startZ=s.z
    let distance=0,signedDistance=0
    m.blocked=false
    let noseX=0,noseZ=0
    function fits(x,z) {
      if(!canMove(x,z,radius))return false
      // The lead wheel reaches a kerb before the vehicle centre. In the stall
      // challenge the scripted parking envelope already includes the wheelbase.
      return !s.ride || s.rush || canMove(x+noseX,z+noseZ,.215)
    }
    function moveTo(x,z) {
      if(!fits(x,z))return false
      const y=indoor?0:ground(x,z)
      if(!(y>-200)||!Number.isFinite(y))return false
      s.x=x;s.y=y;s.z=z
      return true
    }
    for(let i=0;i<n;i++) {
      if (s.ride){
        rideStep(h,input)
        const lead=s.velocity<0?-.48:.56
        noseX=-sin(s.drive)*lead
        noseZ=-cos(s.drive)*lead
      } else walkStep(h,input)
      const dx=vx*h,dz=vz*h
      if(!dx&&!dz){s.speed=approach(s.speed,0,19,h);continue}
      const travelSign=s.ride?sign(s.velocity):1
      let actual=hypot(dx,dz)
      if(!moveTo(s.x+dx,s.z+dz)) {
        // Try the longer sliding axis first. Never push through a closed diagonal.
        const xFirst=abs(dx)>=abs(dz)
        const minSlide=s.ride?actual*.095:0
        const alongX=()=>abs(dx)>minSlide&&moveTo(s.x+dx,s.z)
        const alongZ=()=>abs(dz)>minSlide&&moveTo(s.x,s.z+dz)
        let axis=0
        if(xFirst)axis=alongX()?1:alongZ()?2:0
        else axis=alongZ()?2:alongX()?1:0
        const normalSpeed=axis===1?abs(vz):axis===2?abs(vx):hypot(vx,vz)
        actual=axis===1?abs(dx):axis===2?abs(dz):0
        m.blocked=true
        if(axis!==1)vx=0
        if(axis!==2)vz=0
        if(s.ride){
          m.impact=max(m.impact,clamp((normalSpeed-1.4)/9,0,1))
          if(axis){
            // Retain only speed parallel to the wall, including on glancing hits.
            s.velocity=travelSign*actual/h
          }else{
            // Close the final few centimetres accurately once. A continued
            // throttle against a wall should not produce false speed pulses.
            if(normalSpeed>1){
              let low=0,high=1
              for(let j=0;j<9;j++){
                const mid=(low+high)*.5
                if(fits(s.x+dx*mid,s.z+dz*mid))low=mid
                else high=mid
              }
              if(low>0&&moveTo(s.x+dx*low,s.z+dz*low))actual=hypot(dx,dz)*low
            }
            s.velocity=0;m.boost=false
          }
        }
      }
      signedDistance+=actual*travelSign
      distance+=actual
      s.speed=approach(s.speed,actual/h,19,h)
    }
    if(s.speed<.005)s.speed=0
    if(s.ride)s.speed=abs(s.velocity)
    m.signedSpeed=s.ride?s.velocity:s.speed
    m.distance=distance
    m.signedDistance=signedDistance
    m.vx=(s.x-startX)/dt
    m.vz=(s.z-startZ)/dt
    m.cameraRoll=approach(m.cameraRoll,-m.lean*.148,8,dt)
    m.cameraPitch=approach(m.cameraPitch,m.pitch*.42+m.accel*.002-.032*m.impact,11,dt)
    m.impact*=exp(-dt*8)
    s.kmh=abs(m.signedSpeed)*3.6
    return m
  }

  function sync() {
    // Both the original gauge and the dual-mode HUD must see the contact result.
    if(s.ride)s.speed=abs(s.velocity)
    m.signedSpeed=s.ride?s.velocity:s.speed
    if(s.ride&&abs(s.velocity)<.01)m.boost=false
    s.kmh=abs(m.signedSpeed)*3.6
  }
  return {step,reset,sync,steerBy,jump}
}
