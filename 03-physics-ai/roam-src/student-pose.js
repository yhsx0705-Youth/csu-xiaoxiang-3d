import {BufferAttribute, MathUtils, Vector3} from 'three'

const {clamp,smoothstep}=MathUtils
// The joint sits at the wrist. The near bar passes 64 mm ahead and 29 mm
// below it. Offsetting the palm alone leaves the straight fingers in the air.
export const wristOffset=new Vector3(0,.029,.064)

function grip(x,y,z,side,result){
  const reach=-.108-y
  if(reach<-.023)return
  const across=(x-.21*side)*side
  const thumb=smoothstep(-across,.018,.035)*smoothstep(-z,.016,.037)
  const k=smoothstep(reach,-.018,.036)
  const arc=clamp((reach-.065)/.035,0,3.55)
  const radius=clamp(.032+.58*across+smoothstep(reach,.084,.155)*.009,.023,.046)
  const fingerY=radius*Math.cos(arc)-wristOffset.y
  const fingerZ=-wristOffset.z+(reach<.065?.065-reach:-radius*Math.sin(arc))
  const around=clamp((reach-.01)/.08,0,1)*1.86
  const thumbY=.036*Math.cos(around)-wristOffset.y-.012
  const thumbZ=.044*Math.cos(around*.65)-wristOffset.z
  const sideOffset=.89*z-.005*thumb
  const ry=wristOffset.y+fingerY+(thumbY-fingerY)*thumb
  const rz=wristOffset.z+fingerZ+(thumbZ-fingerZ)*thumb
  const outside=Math.max(1,.023/Math.max(.00001,Math.hypot(ry,rz)))
  result.set(k*(sideOffset*side+.21*side-x),
    k*(reach+outside*ry-wristOffset.y),
    k*(outside*rz-wristOffset.z-z))
}

// Blink and speech are local displacements of the source mesh. They follow the
// neck pose and the same skin weights as the face, including on the scooter.
export function motionTargets(attributes){
  const {position,skinIndex,partId}=attributes
  const count=position.count
  const targets=['grip','blink','speak'].map(name=>{
    const attribute=new BufferAttribute(new Float32Array(count*3),3)
    attribute.name=name
    return attribute
  })
  const move=new Vector3()
  for(let i=0;i<count;i++){
    const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
    const part=partId.getX(i)
    if(part===0&&y<-.08){
      const joint=skinIndex.getX(i)
      if(joint===8||joint===9||joint===14||joint===15){
        move.set(0,0,0)
        grip(x,y,z,joint>9?1:-1,move)
        targets[0].setXYZ(i,move.x,move.y,move.z)
      }
    }
    if(z>-.089||y<.55)continue
    const u=Math.abs(x)
    const lid=attributes.lid
    if(part===4){
      // Move the cornea back slightly under the lid, maintaining the eye's volume.
      targets[1].setXYZ(i,0,0,.0036)
    }else if(part===0&&lid.getZ(i)>0){
      const dx=lid.getX(i),dy=lid.getY(i)
      const t=clamp(dx/12,-1,1)
      // Close with a shallow arc, leaving the brow ridge stationary.
      const seam=-2.27+2.31*t*t+1.1*t
      const edge=dy>0?lid.getZ(i)+.64:5.23
      const reach=(1-smoothstep(Math.abs(dx),11.2,15.1))*
        (1-smoothstep(Math.abs(dy),edge,edge+3.9))
      targets[1].setXYZ(i,0,(seam-dy)*.001*reach,-.0014*reach)
    }
    if(part===0&&y<.64){
      const strength=(1-smoothstep(u,.017,.057))*(1-smoothstep(y,.599,.636))
      targets[2].setXYZ(i,0,-.007*strength,.0017*strength)
    }
  }
  return targets
}

export function expression(mesh,seed,time,ride,chat,still=false){
  if(!mesh.morphTargetInfluences)mesh.updateMorphTargets()
  const a=mesh.morphTargetInfluences
  const interval=3.12+Math.abs(Math.sin(seed*7.71))*1.68
  const phase=(time+1.08+seed*.713)%interval
  a[0]=ride?1:0
  a[1]=still?0:smoothstep(phase,.008,.08)*(1-smoothstep(phase,.105,.205))
  a[2]=chat?(.54+.31*Math.sin(time*16)+.15*Math.sin(time*23)):0
}
