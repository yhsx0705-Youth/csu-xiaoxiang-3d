import * as T from 'three'

// Measure the two vertical edges of an actual pane before adding trim. The small
// panes on doors and casework remain unchanged. Each tile owns its instance buffer.
const section=new T.BoxGeometry(1,1,1)
const alloy=new T.MeshStandardMaterial({metalness:.24,roughness:.43,side:T.DoubleSide})
const upright=new T.Color(0x77858a),lip=new T.Color(0xb4ac9f),gasket=new T.Color(0x394950)
const m=new T.Matrix4(),v=new T.Vector3(),s=new T.Vector3(),r=new T.Quaternion(),up=new T.Vector3(0,1,0)
export function fitWindows(glass){
 const p=glass.attributes.position,idx=glass.index.array,parts=[],seen=new Set()
 function add(x,y,z,wide,high,deep,angle,color){
  parts.push([x,y,z,wide,high,deep,angle,color])
 }
 for(let j=0;j<idx.length;j+=3){
  const i=idx[j],a=idx[j+1],b=idx[j+2]
  const ys=[p.getY(i),p.getY(a),p.getY(b)],h=Math.max(...ys)-Math.min(...ys)
  if(h<1.07||h>11.7)continue
  const x=p.getX(i),z=p.getZ(i)
  const dx=p.getX(a)-x,dz=p.getZ(a)-z,ex=p.getX(b)-x,ez=p.getZ(b)-z
  if(Math.abs(dx*ez-dz*ex)>.012)continue
  let l,u
  if(Math.abs(ys[0]-ys[1])<.008&&ys[0]<ys[2]){l=i;u=a}
  else if(Math.abs(ys[0]-ys[2])<.008&&ys[0]<ys[1]){l=i;u=b}
  else if(Math.abs(ys[1]-ys[2])<.008&&ys[1]<ys[0]){l=a;u=b}
  else continue
  const A=p.getX(l),B=p.getZ(l),U=p.getX(u),V=p.getZ(u),y=p.getY(l)
  const w=Math.hypot(U-A,V-B)
  if(w<1.18||w>18.8)continue
  const cx=(A+U)*.5,cz=(B+V)*.5,ang=-Math.atan2(V-B,U-A)
  const key=Math.round(cx*5)+','+Math.round(y*5)+','+Math.round(cz*5)
  if(seen.has(key))continue
  seen.add(key)
  const count=Math.min(10,Math.max(1,Math.round(w/1.35)))
  // A narrow sill, the top rebate, meeting rails and a shallow transom.
  add(cx,y+.018,cz,w+.074,.067,.187,ang,lip)
  add(cx,y+h-.027,cz,w+.045,.058,.118,ang,gasket)
  if(h>1.92)add(cx,y+h*.746,cz,w,.035,.082,ang,upright)
  for(let k=1;k<count;k++)add(A+(U-A)*k/count,y+h*.5,B+(V-B)*k/count,.046,h,.095,ang,upright)
 }
 if(!parts.length)return
 const detail=new T.InstancedMesh(section,alloy,parts.length)
 detail.name='窗楣 · 横梃 · 压条';detail.receiveShadow=true;detail.castShadow=true
 for(let j=0;j<parts.length;j++){
  const [x,y,z,w,h,d,a,tint]=parts[j]
  detail.setMatrixAt(j,m.compose(v.set(x,y,z),r.setFromAxisAngle(up,a),s.set(w,h,d)))
  detail.setColorAt(j,tint)
 }
 detail.computeBoundingSphere()
 return detail
}

// Real geometry for the forecourt grass, with short blades arranged in bunches on
// existing lawn triangles only. Suppress clumps on road surfaces and on the water.
export function grassDetail(scene,world,ground,obstacle,water){
 const geometry=new T.BufferGeometry(),positions=[],colors=[]
 let seed=103
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<11;i++){
  const a=rand()*Math.PI*2,x=Math.sin(a),z=Math.cos(a),h=.057+rand()*.098
  const w=.006+rand()*.012,lean=h*(.16+rand()*.4)
  const dx=rand()*.145-.073,dz=rand()*.145-.073
  positions.push(dx+x*w,-.008,dz+z*w,dx-x*w,-.008,dz-z*w,dx-z*lean,h,dz+x*lean)
  colors.push(.06,.129,.027,.071,.15,.032,.30,.435,.096)
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 const sprigs=new T.InstancedMesh(geometry,material,4400)
 sprigs.count=0;sprigs.frustumCulled=false;sprigs.name='林下禾草'
 scene.add(sprigs)
 const matrix=new T.Matrix4(),color=new T.Color()
 let lastX=Infinity,lastZ=Infinity
 return (x,z,high,compact,layerAt)=>{
  sprigs.visible=!compact&&high<10
  if(!sprigs.visible||Math.hypot(x-lastX,z-lastZ)<7)return
  lastX=x;lastZ=z
  let count=0
  for(let i=Math.floor(x/3)-7;i<=Math.floor(x/3)+7;i++)for(let j=Math.floor(z/3)-7;j<=Math.floor(z/3)+7;j++){
   seed=(Math.imul(i,7727)^Math.imul(j,16381))>>>0
   const u=i*3+rand()*3,v=j*3+rand()*3
   if(obstacle(u,v)||water(u,v)||Math.abs(layerAt(u,v)-ground(u,v))>.035)continue
   for(let k=0;k<11&&count<4400;k++){
    const q=u+rand()*2.2-1.1,r=v+rand()*2.2-1.1
    const y=ground(q,r)
    if(Math.abs(y-layerAt(q,r))>.033)continue
    const size=.40+rand()*.58
    matrix.makeScale(size,size,size);matrix.setPosition(q,y+.006,r)
    sprigs.setMatrixAt(count,matrix);sprigs.setColorAt(count++,color.setScalar(.58+rand()*.41))
   }
  }
  sprigs.count=count;sprigs.instanceMatrix.needsUpdate=true
  if(sprigs.instanceColor)sprigs.instanceColor.needsUpdate=true
 }
}
