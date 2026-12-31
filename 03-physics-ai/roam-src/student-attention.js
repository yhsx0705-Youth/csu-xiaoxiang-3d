import {MathUtils} from 'three'

const {clamp}=MathUtils
const approach=(a,b,hz,dt)=>a+(b-a)*-Math.expm1(-hz*dt)

// Eye aim is measured in millimetres across the cornea. The head follows
// a fixation more slowly and the eyes counter-rotate to keep the same target.
export function attention(seed){
  const state={yaw:0,pitch:0,x:0,y:0,weight:0}
  let initialized=false,lastTime=-1,wait=0,drift=0,up=0
  let rng=(seed+27)>>>0
  const rand=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296)
  function update({time=0,dt=0,attentionYaw,attentionPitch=0,ride=false,still=false}){
    const active=Number.isFinite(attentionYaw)&&!ride
    const yaw=active?clamp(attentionYaw,-.84,.84):0
    const pitch=active?clamp(attentionPitch,-.39,.39):0
    const snap=!initialized||time<lastTime||still
    const elapsed=clamp(dt,0,.1)
    if(!snap&&!elapsed)return state
    lastTime=time;initialized=true
    wait-=elapsed
    if(wait<=0||snap){
      // Small saccades, interrupted by holds rather than continuous oscillation.
      wait=.71+rand()*1.53
      drift=(rand()-.5)*(active?.69:1.42)
      up=(rand()-.5)*(active?.34:.67)
    }
    const amount=snap?1:elapsed
    state.weight=approach(state.weight,active?1:0,9,amount)
    state.yaw=approach(state.yaw,clamp(yaw*.53,-.45,.45),6.8,amount)
    state.pitch=approach(state.pitch,pitch*.52,6.8,amount)
    state.x=approach(state.x,clamp((state.yaw-yaw)*10.8+(still?0:drift),-2.65,2.65),37,amount)
    state.y=approach(state.y,clamp(.35+(pitch-state.pitch)*10.5+(still?0:up),-1.64,1.64),35,amount)
    return state
  }
  return {state,update}
}

export function passingGlance(s,p,distance){
  if(p.bike||distance>5.8||distance<.41||Math.abs(p.y-s.y)>1.1)return
  const delta=Math.atan2(p.x-s.x,p.z-s.z)-p.yaw
  const angle=Math.atan2(Math.sin(delta),Math.cos(delta))
  if(Math.abs(angle)>1.1)return
  if(s.talk===p)return angle
  if(distance<3.7||p.lost&&p.wait>0)return angle*.84
}
