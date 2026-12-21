// First-person hands are modelled in the steering frame. Local Z points toward the rider.
// Mesh sections follow wrist and knuckles. Four fingers wrap the grip, opposing the thumb.
import {setRearBike} from './scooter.js'
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
const vec=(...v)=>new T.Vector3(...v)
const standard=(color,roughness=.76,metalness=.03)=>new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide})
const mat={
 skin:standard(0xd29a77,.68),joint:standard(0xb47b59),nail:standard(0xe4b498,.56),
 sleeve:standard(0x324653),cuff:standard(0x172932),thread:standard(0x738788),
 brake:standard(0x3b4346,.42,.5)
}
mat.skin.emissive.setHex(0x260e06)
mat.skin.emissiveIntensity=.32
export function dressHands(id,shirt,skin){
 mat.sleeve.color.setHex(id===0?0xfff3db:shirt)
 mat.skin.color.setHex(skin)
 mat.cuff.color.setHex(id===0?shirt:0x172932)
}
function createHands(){
 const parts={}
 function add(k,g){
  const p=g.index?g.toNonIndexed():g
  p.deleteAttribute('uv')
  ;(parts[k]??=[]).push(p)
 }
 function ball(k,x,y,z,w,h,d){
  add(k,new T.SphereGeometry(1,16,10).scale(w,h,d).translate(x,y,z))
 }
 function block(k,x,y,z,w,h,d,r){
  add(k,new RoundedBoxGeometry(w,h,d,2,r).translate(x,y,z))
 }
 function cord(k,pts,r){
  add(k,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>vec(...p))),Math.max(7,pts.length*2),r,7))
 }
 // Ring sections normal to a curved centre line, elliptical across the palm.
 function shape(k,rows,n=16){
  const data=[],ix=[]
  const path=rows.map(v=>vec(...v.slice(0,3)))
  for(let j=0;j<rows.length;j++){
   const [x,y,z,a,b]=rows[j]
   const t=path[Math.min(j+1,rows.length-1)].clone().sub(path[Math.max(0,j-1)]).normalize()
   const h=t.clone().cross(vec(1,0,0)).normalize(),w=h.clone().cross(t).normalize()
   for(let i=0;i<n;i++){
    const u=i*2*Math.PI/n
    data.push(...path[j].clone().addScaledVector(w,a*Math.cos(u)).addScaledVector(h,b*Math.sin(u)).toArray())
    if(!j)continue
    const l=j*n+i,r=j*n+(i+1)%n
    ix.push(l-n,r-n,r,l-n,r,l)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(data,3));g.setIndex(ix);g.computeVertexNormals()
  add(k,g)
 }
 // Palm, from cuff to the metacarpal heads. Vary the cross-section along the wrist.
 const palm=[
 [.302,-.018,.152,.039,.034],[.293,-.004,.121,.0345,.028],[.285,.005,.091,.032,.024],
 [.279,.013,.069,.035,.025],[.272,.02,.047,.043,.026],[.268,.032,.025,.046,.021],
 [.265,.039,.009,.046,.018],[.264,.039,-.008,.044,.0165],[.264,.036,-.018,.037,.012],[.264,.034,-.025,.006,.004]]
 shape('skin',palm,32)
 for(let i=0;i<4;i++){
  const x=.231+i*.022,r=.0122-.00055*i
  const offset=[.001,-.002,.001,.006][i]
  const y=.039-.001*i
  const pts=[[x+.002,y,.009,r*1.12,r*1.18],[x,y+.002,-.009+offset,r*1.09,r*1.24],
   [x-.001,y-.001,-.021+offset,r,r],[x-.001,.029,-.034+offset,r*.93,r*.96],
   [x,.015,-.041+offset,r*.91,r*.91],[x+.001,-.002,-.043+offset,r*.88,r*.86],
   [x+.001,-.019,-.038+offset,r*.8,r*.81],[x+.002,-.030,-.029+offset,r*.79,r*.76],
   [x+.003,-.037,-.013+offset,r*.69,r*.67],[x+.003,-.039,-.008+offset,.001,.001]]
  shape('skin',pts)
  ball('skin',x+.002,y+.007,-.005+offset,r*.88,r*.75,r)
  for(let a=0;a<2;a++)cord('joint',[[x-.005,.037-a*.0017,-.029+offset-a*.001],[x,.038-a*.0017,-.030+offset-a*.001],[x+.005,.037-a*.0017,-.029+offset-a*.001]],.00038)
  ball('nail',x+.001,-.032,-.026+offset,.006,.003,.007)
 }
 shape('skin',[[.271,.019,.068,.024,.017],[.252,.02,.049,.024,.019],[.244,.013,.039,.019,.017],[.237,.002,.036,.015,.015],[.233,-.013,.032,.014,.014],[.233,-.026,.022,.012,.012],[.24,-.034,.008,.011,.011],[.25,-.035,-.005,.009,.01],[.256,-.035,-.011,.001,.001]])
 // Ribbed cuff, piping and a loose windbreaker with folds.
 const sleeve=(z,w,h=w*.9,y=-.010)=>[.297+(z-.137)*.49,y-(z-.137)*.27,z,w,h]
 shape('cuff',[sleeve(.124,.036),sleeve(.128,.041),sleeve(.158,.044),sleeve(.182,.047)],24)
 for(let i=0;i<15;i++){
  const a=i*Math.PI/14
  cord('sleeve',[.129,.147,.165].map(z=>{const [x,y,,r]=sleeve(z,.041+(z-.126)*.1);return [x+r*Math.cos(a)*.89,y+r*.94*Math.sin(a),z-.016*Math.cos(a)+.01*Math.sin(a)]}),.00085)
 }
 shape('sleeve',[[.155,.043],[.163,.052],[.174,.054],[.181,.052],[.195,.064],[.21,.066],[.222,.061],[.236,.064],[.251,.078],[.284,.076],[.319,.081],[.373,.089],[.43,.091]].map(([z,r])=>sleeve(z,r)),26)
 cord('thread',[[.333,.019,.156],[.349,.021,.185],[.367,.029,.211],[.379,.029,.244],[.414,.023,.291],[.455,.012,.352]],.00165)
 // Leave the grip ends and thumb clear. Brake pivots sit ahead of the bar.
 cord('brake',[[.158,.004,-.048],[.18,.017,-.07],[.231,.017,-.089],[.305,.011,-.102]],.005)
 ball('brake',.305,.011,-.102,.007,.007,.007)
 const pair=new T.Group()
 for(const s of [-1,1]){
  const arm=new T.Group()
  arm.scale.x=s
  for(const [k,gs] of Object.entries(parts)){
   if(s>0){
    const other=pair.children[0].getObjectByName(k)
    if(other){arm.add(other.clone());continue}
   }
   const geo=mergeGeometries(gs,false)
   const mesh=new T.Mesh(geo,mat[k]);mesh.name=k;arm.add(mesh)
   if(k==='brake'){
    mesh.position.set(.158,.004,-.048)
    geo.translate(-.158,-.004,.048)
   }
  }
  pair.add(arm)
 }
 pair.position.set(0,1.175,.035)
 pair.name='骑手 · 双手与夹克'
 return pair
}
let hands,levers=[]
export function pullBrake(on,dt){
 for(const part of levers)part.rotation.y=T.MathUtils.damp(part.rotation.y,on?-.17:0,20,dt)
}
export function grip(bike){
 setRearBike(bike)
 for(const part of levers)part.rotation.y=0
 if(!bike){if(hands)hands.visible=false;return}
 if(!hands){
  hands=createHands()
  levers=hands.children.map(arm=>arm.getObjectByName('brake'))
 }
 if(hands.parent!==bike.steer)bike.steer.add(hands)
 hands.visible=true
 return hands
}
