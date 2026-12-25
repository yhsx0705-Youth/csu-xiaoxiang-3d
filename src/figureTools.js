// Mesh tools for metre-scale characters. Local +Y is up, the face points down -Z.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export const TAU=Math.PI*2
export const vec=(...a)=>new T.Vector3(...a)
export const tone=c=>c?.isColor?c.clone():new T.Color(c)
export const shade=(color,s)=>tone(color).multiplyScalar(s)
export const clamp=(a,b=0,c=1)=>Math.min(c,Math.max(b,a))
export function group(parent,name,x=0,y=0,z=0){
 const o=new T.Group();o.name=name;o.position.set(x,y,z);parent.add(o);return o
}
const mats={}
for(const [k,roughness,metalness] of [['skin',.57,0],['cloth',.86,0],['strand',.42,.035],['iris',.34,.02],['trim',.37,.36]]){
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness,metalness})
 mat.name='CSU / '+k;mats[k]=mat
}
function cubic(a,b,c,d,t){
 const t2=t*t
 return b+.5*((c-a)*t+(2*a-5*b+4*c-d)*t2+(3*(b-c)+d-a)*t*t2)
}
export function fit(rows,y){
 let j=1
 while(j<rows.length-1&&y>rows[j][0])j++
 const b=rows[j-1],c=rows[j],a=rows[Math.max(0,j-2)],d=rows[Math.min(rows.length-1,j+1)]
 const t=clamp((y-b[0])/(c[0]-b[0]||1))
 return b.map((_,i)=>i===0?y:cubic(a[i]||0,b[i]||0,c[i]||0,d[i]||0,t))
}
export function palette(seed){
 let t=seed
 return ()=>((t=Math.imul(1664525,t)+1013904223>>>0)/4294967296)
}
export function atelier(parent,name,kind='cloth'){
 const pos=[],indices=[],rgb=[]
 function point(p,c){
  const co=c.isColor?c:tone(c)
  pos.push(p.x,p.y,p.z);rgb.push(co.r,co.g,co.b)
 }
 function grid(n,m,fn,wrap=false){
  const base=pos.length/3,stride=wrap?n:n+1
  for(let j=0;j<=m;j++)for(let i=0;i<stride;i++){
   const [p,c]=fn(i/n,j/m,i,j);point(p,c)
   if(j&&i<n){
    const a=base+(j-1)*stride+i,b=base+(j-1)*stride+(i+1)%stride
    indices.push(a,a+stride,b,b,a+stride,b+stride)
   }
  }
 }
 function shape(g,c,x,y,z,rx=0,ry=0,rz=0){
  const cc=tone(c),start=pos.length/3
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
  const a=g.attributes.position
  for(let i=0;i<a.count;i++){
   pos.push(a.getX(i),a.getY(i),a.getZ(i));rgb.push(cc.r,cc.g,cc.b)
  }
  const index=g.index?.array
  if(index)for(const j of index)indices.push(j+start)
  else for(let i=0;i<a.count;i++)indices.push(start+i)
  g.dispose()
 }
 function oval(c,x,y,z,w,h,d,rz=0,rx=0,ry=0,n=14){
  shape(new T.SphereGeometry(1,n,Math.max(6,Math.floor(n*.67))).scale(w,h,d),c,x,y,z,rx,ry,rz)
 }
 function box(c,x,y,z,w,h,d,r=.004,rx=0,ry=0,rz=0){
  shape(r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz)
 }
 function lathe(c,rows,n=28,detail=2,crease=null){
  const bottom=rows[0][0],span=rows.at(-1)[0]-bottom
  grid(n,(rows.length-1)*detail,(u,t)=>{
   const y=bottom+t*span
   const [,a,b,z=0,x=0]=fit(rows,y)
   const angle=u*TAU,co=tone(c)
   const extra=crease?crease(angle,t,y,co):0
   return [vec(x+Math.sin(angle)*a*(1+extra),y,z-Math.cos(angle)*b*(1+extra)),co]
  },true)
 }
 // Variable-radius sweep with parallel transported local axes. The flatter side
 // is used for hair ribbons, shoe laces, straps and collars.
 function sweep(c,path,radius,options={}){
  const {steps=Math.max(6,(path.length-1)*3),sides=6,aspect=1,axis,paint}=options
  const curve=new T.CatmullRomCurve3(path.map(p=>vec(...p)))
  const color=tone(c)
  const tangent=curve.getTangent(0)
  const a=axis?vec(...axis):(Math.abs(tangent.z)<.9?vec(0,0,1):vec(1,0,0))
  if(Math.abs(a.dot(tangent))>.997)a.set(0,1,0)
  const b=vec(),p=vec(),direction=vec()
  grid(sides,steps,(u,t,i)=>{
   if(i===0){
    curve.getPoint(t,p);curve.getTangent(t,direction)
    a.addScaledVector(direction,-a.dot(direction)).normalize()
    b.crossVectors(direction,a).normalize()
   }
   const r=typeof radius==='function'?radius(t):radius
   const angle=u*TAU
   const vertex=p.clone().addScaledVector(a,Math.cos(angle)*r*aspect).addScaledVector(b,Math.sin(angle)*r)
   return [vertex,paint?paint(color.clone(),t,u):color]
  },true)
 }
 function finish(){
  if(!pos.length)return null
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere()
  const m=new T.Mesh(g,mats[kind])
  m.name=name;m.castShadow=true;m.receiveShadow=true
  parent.add(m);return m
 }
 return {grid,shape,oval,box,lathe,sweep,finish}
}
