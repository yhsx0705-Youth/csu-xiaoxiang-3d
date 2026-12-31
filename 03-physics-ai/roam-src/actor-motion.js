// Actor-space convention: metres, +Y up, -Z forward. Positive steer and lean go right.
import * as T from 'three'

export const TYRE_RADIUS=.218
const {clamp}=T.MathUtils
const finite=(x,fallback=0)=>Number.isFinite(x)?x:fallback
const TAU=Math.PI*2
const xAxis=new T.Vector3(1,0,0),yAxis=new T.Vector3(0,1,0)
const euler=new T.Euler(),rotation=new T.Quaternion()

// The bike, skeleton and close-up cockpit have separate scene parents. Derive all
// three from the same sample instead of integrating a spring per camera or rider.
export function vehiclePose(){
 return {
  road:new T.Quaternion(),chassis:new T.Quaternion(),steering:new T.Quaternion(),
  offset:new T.Vector3(),fork:new T.Quaternion(),inverseFork:new T.Quaternion(),
 }
}
export function sampleVehicle(pose,p){
 const m=p.motion?.active===false ? null : p.motion
 const speed=finite(m?.signedSpeed,finite(p.speed))
 const input=clamp(finite(m?.steer,finite(p.turn)),-1,1)
 const v=Math.abs(speed),moving=clamp(v*.42,0,1)
 const lean=clamp(finite(m?.lean,input*moving*.15),-.67,.67)
 const pitch=clamp(finite(m?.pitch),-.65,.65)
 const brake=clamp(finite(m?.brake),0,1)
 const load=clamp(finite(m?.accel)*Math.sign(speed)/6,-1,1)
 const impact=clamp(finite(m?.impact),0,1)
 const dive=clamp(.015*load-.025*brake,-.032,.015)*moving-.015*impact
 // Taper the steering lock at high speeds, while keeping full low-speed authority.
 const lock=-input*(.094+.33/(1+v*.31))
 const angle=Number.isFinite(m?.yawRate)&&v>.1
  ? clamp(Math.atan(1.04*m.yawRate/speed),-.435,.435)
  : lock
 pose.speed=speed
 pose.signedDistance=finite(m?.signedDistance,Math.max(0,finite(m?.distance))*Math.sign(speed))
 pose.hasDistance=Number.isFinite(m?.signedDistance)||Number.isFinite(m?.distance)
 pose.lean=lean
 pose.pitch=pitch
 pose.angle=angle
 pose.impact=impact
 pose.brake=brake
 pose.boost=!!m?.boost&&speed>0&&!brake
 pose.slip=clamp(finite(m?.slip),-.6,.6)
 pose.dive=dive
 pose.road.setFromEuler(euler.set(pitch,0,-lean,'XZY'))
 pose.chassis.copy(pose.road).multiply(rotation.setFromAxisAngle(xAxis,dive))
 pose.steering.setFromAxisAngle(yAxis,angle)
 pose.fork.copy(pose.chassis).multiply(pose.steering)
 pose.inverseFork.copy(pose.fork).invert()
 pose.offset.set(0,-.017*brake*moving-.009*impact,0).applyQuaternion(pose.road)
 return pose
}

// Keep wheel centres on the slope independent of fork compression or chassis pitch.
export function animateWheels(pose,frame,fork,back,front,spin,dt){
 const tick=clamp(finite(dt),0,.12)
 const metres=tick>0&&pose.hasDistance?pose.signedDistance:pose.speed*tick
 const delta=metres/TYRE_RADIUS
 spin.rear=(spin.rear-delta)%TAU
 // The front axle traces a slightly larger circle in a turn.
 spin.front=(spin.front-delta/Math.cos(pose.angle))%TAU
 frame.quaternion.copy(pose.chassis)
 frame.position.copy(pose.offset)
 fork.position.set(0,0,-.56).applyQuaternion(pose.chassis).add(pose.offset)
 fork.quaternion.copy(pose.fork)
 const contact=.053*(1-Math.cos(pose.lean))
 back.position.set(0,TYRE_RADIUS+contact,.48).applyQuaternion(pose.road)
 back.quaternion.copy(pose.road).multiply(rotation.setFromAxisAngle(xAxis,spin.rear))
 front.position.set(0,TYRE_RADIUS+contact,-.56).applyQuaternion(pose.road)
  .sub(fork.position).applyQuaternion(pose.inverseFork)
 front.rotation.x=spin.front
}

// Phase is measured in gait cycles. In stance the shoe travels opposite the
// actor at ground speed. Swing uses a smooth return with toe lift and heel contact.
export function gait(speed,dt,scale,fast,phase,out){
 const v=Math.abs(speed)
 const cadence=clamp(.73+.4*v,.73,2.25)
 const stance=.535-.245*fast
 const half=Math.min(.389,.5*v*stance/(cadence*scale))
 const blend=clamp(v*2.5,0,1)
 out.phase=(phase+cadence*blend*clamp(finite(dt),0,.12))%1
 out.half=half
 out.stance=stance
 out.strength=clamp(.84*v,0,1)
 out.lift=out.strength*(.111+.095*fast)
 return out
}
export function shoeCycle(cycle,offset,foot){
 const t=(cycle.phase+offset)%1
 const swing=Math.max(0,(t-cycle.stance)/(1-cycle.stance))
 const weight=Math.sin(Math.PI*swing)
 foot.stride=t<=cycle.stance?1-2*t/cycle.stance:-1+2*swing*swing*(3-2*swing)
 foot.clearance=cycle.lift*weight
 foot.pitch=cycle.strength*weight*(-.34+.45*swing)
 return foot
}
