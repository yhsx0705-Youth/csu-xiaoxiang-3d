import * as T from 'three'
import shots from './shots.json'
const curve=pts=>new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
const passes=shots.map(([name,pts,look,fov,duration])=>({name,eye:curve(pts),target:curve(look),fov,duration}))
export const aerialTitles=passes.map(s=>s.name)
export function aerialFrame(camera,i,t){
 const shot=passes[i]
 camera.position.copy(shot.eye.getPoint(t))
 camera.lookAt(shot.target.getPoint(t))
 camera.fov=Math.min(91,2*Math.atan(Math.tan(shot.fov*Math.PI/360)*Math.max(1,1.48/camera.aspect))*180/Math.PI)
 camera.updateProjectionMatrix()
 return shot.duration
}
// Piecewise linear tracking keeps the wheel on the checked route. The gaze
// follows a chord of the same line so turning begins before the corner.
export function makeTrack(coords){
 const path=coords.map(p=>new T.Vector2(...p))
 const bins=[0]
 for(let i=1;i<path.length;i++)bins[i]=bins[i-1]+path[i].distanceTo(path[i-1])
 const length=bins.at(-1)
 function point(d){
  const t=T.MathUtils.clamp(d,0,length)
  let i=1
  while(bins[i]<t)i++
  return path[i-1].clone().lerp(path[i],(t-bins[i-1])/(bins[i]-bins[i-1]))
 }
 function angle(d){
  const t=T.MathUtils.clamp(d,0,length)
  const p=point(t-2.8).sub(point(t+4.8))
  return Math.atan2(p.x,p.y)
 }
 return {length,point,angle}
}
