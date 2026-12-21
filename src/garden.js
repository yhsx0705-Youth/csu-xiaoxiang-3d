import crowns from './crown.json'
import * as T from 'three'
let seed=4321
const R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const o=new T.Object3D()
function stamp(kind){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=768
 const g=canvas.getContext('2d')
 const colors=['#395235','#4e6f36','#5d8238','#699343','#86a945','#95b957','#bbcb66','#9dc054']
 function tuft(x,y,d){
  for(let j=0;j<78;j++){
   let a=R()*6.28,r=Math.sqrt(R())*d,dx=r*Math.cos(a),dy=r*Math.sin(a)*.77
   g.fillStyle=colors[Math.min(7,Math.max(0,Math.floor(R()*3.5+2.2-dy/d*3+(345-y)/190)))]
   g.beginPath();g.ellipse(x+dx,y+dy,2+R()*7,2+R()*2,a+R()-.5,0,6.29);g.fill()
  }
 }
 function branch(x,y,ang,len,w,level){
  let X=x+Math.cos(ang)*len,Y=y+Math.sin(ang)*len
  if(X<24||X>745||Y<28||Y>727)return
  g.lineCap='round';g.strokeStyle=w>5?'#55452f':'#415130';g.lineWidth=w
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
  if(level>0){
   branch(X,Y,ang-R()*.65-.07,len*(.64+R()*.14),w*.64,level-1)
   branch(X,Y,ang+R()*.66+.04,len*(.62+R()*.18),w*.68,level-1)
   if(level===2)tuft(X,Y,32)
  }else tuft(X,Y,23+R()*20)
 }
 if(kind===0){
  for(let j=0;j<22;j++)branch(384,543+R()*115,-.18-R()*2.8,95+R()*80,10+R()*9,5)
  for(let i=0;i<58;i++){
   let a=R()*6.28,r=Math.sqrt(R())
   tuft(384+Math.sin(a)*r*315,365+Math.cos(a)*r*276,38+R()*34)
  }
 }else{
  for(let j=0;j<250;j++){
   let x=R()*768,h=R()*410+120
   g.strokeStyle=colors[Math.floor(R()*7)];g.lineWidth=1+R()*6
   g.beginPath();g.moveTo(x,768);g.quadraticCurveTo(x,768-h*.84,x+R()*160-80,768-h);g.stroke()
  }
 }
 const tx=new T.CanvasTexture(canvas);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4
 return tx
}
export function garden(scene,area,bark){
 const geom=new T.PlaneGeometry(1,1)
 const mat=new T.MeshLambertMaterial({map:stamp(0),alphaTest:.42,side:T.DoubleSide})
 const pine=new T.InstancedMesh(geom,mat,area.trees.length*5+5650)
 const trunk=new T.InstancedMesh(new T.CylinderGeometry(.085,.235,1,7),new T.MeshLambertMaterial({map:bark,color:0xd8c9b6}),area.trees.length*4)
 const grass=new T.InstancedMesh(geom,new T.MeshLambertMaterial({map:stamp(1),alphaTest:.38,side:T.DoubleSide}),5200)
 let n=0,j=0,l=0
 function clump(x,y,z,w,h,rot,tint,flat=false){
  o.position.set(x,y,z);o.scale.set(w,h,1);o.rotation.set(flat?-1.25:Math.sin(x+rot)*.13,rot,flat?rot*.2:Math.cos(z+rot)*.11,'YXZ');o.updateMatrix()
  pine.setMatrixAt(n,o.matrix);pine.setColorAt(n++,tint)
 }
 const from=new T.Vector3(),to=from.clone(),up=new T.Vector3(0,1,0)
 function wood(x,y,z,X,Y,Z,w){
  from.set(x,y,z);to.set(X,Y,Z);o.position.lerpVectors(from,to,.5)
  o.scale.set(w,from.distanceTo(to),w);o.quaternion.setFromUnitVectors(up,to.sub(from).normalize());o.updateMatrix();trunk.setMatrixAt(j++,o.matrix)
 }
 for(let [x,z,h,r,k,t] of area.trees){
  if(x>497&&x<543&&z>603&&z<625||x>391&&x<413&&z>70&&z<99||x>740&&x<794&&z>190&&z<210||x>612&&x<634&&z>201&&z<225)continue
  let color=new T.Color([0xa0b692,0xcbd78a,0x93a887,0xd8d597,0x83af96,0xfde395][k])
  wood(x,0,z,x,h*.66,z,h*.119)
  for(let i=0;i<3;i++){
   let a=R()*.45+i*2.09
   wood(x,h*(.2+.17*R()),z,x+Math.cos(a)*r*.65,h*.55,z+Math.sin(a)*r*.65,.53)
  }
  for(let i=0;i<4;i++)clump(x+(R()-.5)*r*.45,h*(.61+.08*R()),z+(R()-.5)*r*.45,r*2.3,h*(t?1.15:.95),i*.786+R()*.2,color)
  clump(x,h*.69,z,r*2.1,r*2.15,R()*3,color,true)
 }
 for(const p of area.lake){
  for(let k=1;k<p.length;k++){
   let [x,z]=p[k-1],[a,b]=p[k],d=Math.hypot(a-x,b-z)
   if(d<.05||x<0)continue
   for(let u=0;u<d;u+=1.3){
    if(R()<.24||l>5190)continue
    const X=x+(a-x)*u/d,Z=z+(b-z)*u/d
    if(X>565&&X<613&&Z>326&&Z<397||X>650&&X<744&&Z>285&&Z<402||X>767&&X<815&&Z>186&&Z<211)continue
    const h=.28+R()*1.25
    o.rotation.set(0,-Math.atan2(b-z,a-x)+R()*.6,0);o.scale.set(2.6,h*1.4,1);o.position.set(X,h*.39,Z);o.updateMatrix();grass.setMatrixAt(l++,o.matrix)
   }
  }
 }
 for(const [x,z,X,Z] of [[330,223,380,223],[446,219.4,499,219.4],[326,259.5,379,259.5],[443,258.7,497,258.7],[630,193,647,193],[630,240,647,240],[632,160,632,190],[740,153,739,186],[731,221,731,275],[538,105,538,165],[467,404,507,390],[387,105,395,105],[411,105,425,105],[289,258,373,258],[439,257,515,257],[326,222,373,222],[429,221,506,221],[582,146,582,179],[610,236,610,253]]){
  const len=Math.hypot(X-x,Z-z)
  for(let u=0;u<len;u+=.81){
   let a=x+(X-x)*u/len,b=z+(Z-z)*u/len
   for(let k=0;k<3;k++)clump(a,.61,b,2.5,2.06,R()*3,new T.Color(0x9abe77),k===2)
  }
 }
 for(const [x,y,z,r] of crowns){
  for(let k=0;k<6;k++){
   const tint=new T.Color().setRGB(.48+R()*.44,.62+R()*.31,.49+R()*.31)
   clump(x+(R()-.5)*r*.52,y+R()*.55,z+(R()-.5)*r*.52,r*1.77,r*1.38,k*.63+R()*.4,tint,k>=4)
  }
 }
 pine.count=n;trunk.count=j;grass.count=l
 pine.castShadow=pine.receiveShadow=true;trunk.castShadow=true;trunk.receiveShadow=true;grass.receiveShadow=true
 scene.add(pine,trunk,grass)
}
