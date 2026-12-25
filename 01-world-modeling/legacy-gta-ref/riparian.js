import * as T from 'three'
export function waterGarden(scene,area,bark){
 let random=726,rand=()=>((random=Math.imul(random,1664525)+1013904223>>>0)/4294967296)
 function texture(type){
  const c=document.createElement('canvas');c.width=384;c.height=640
  const ctx=c.getContext('2d')
  for(let i=0;i<(type?24:70);i++){
   let x=rand()*355+12,y=type?rand()*50:640,h=type?295+254*rand():75+rand()*482
   const a=rand()*51-25,b=rand()*3
   ctx.strokeStyle=type?'#706f36':'#8eab4f';ctx.lineWidth=type?1.8:2.6;ctx.beginPath();ctx.moveTo(x,y)
   for(let j=0;j<38;j++){
    const t=j/38,X=x+Math.sin(t*5+b)*8+a*t,Y=y+h*t*(type?1:-1)
    ctx.lineTo(X,Y)
   }
   ctx.stroke()
   for(let j=0;j<43;j++){
    let t=(j+rand())/43,X=x+Math.sin(t*5+b)*8+a*t,Y=y+h*t*(type?1:-1)
    ctx.fillStyle=['#a9b951','#758f32','#638728','#839f36','#547229','#92aa40'][Math.floor(rand()*6)]
    ctx.beginPath();ctx.ellipse(X+Math.sin(j*3.2)*5,Y,1.4+rand()*2.3,type?8+rand()*12:11+rand()*14,(j%2?1:-1)*(.21+rand()*.49),0,Math.PI*2);ctx.fill()
   }
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
 }
 const o=new T.Object3D(),tint=new T.Color(),plane=new T.PlaneGeometry(1,1)
 function batch(geo,mat,n,shadow=true){
  const m=new T.InstancedMesh(geo,mat,n);m.count=0;m.castShadow=shadow;m.receiveShadow=shadow;scene.add(m)
  return (x,y,z,w,h,d,a,c,tilt=0,q=null)=>{
   if(m.count>=n)return
   o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(tilt,a,0,'YXZ')
   if(q)o.quaternion.copy(q)
   o.updateMatrix();m.setMatrixAt(m.count,o.matrix)
   if(c)m.setColorAt(m.count,tint.set(c))
   m.count++
  }
 }
 const willow=batch(plane,new T.MeshLambertMaterial({map:texture(1),side:T.DoubleSide,alphaTest:.34}),1200)
 const weeds=batch(plane,new T.MeshLambertMaterial({map:texture(0),side:T.DoubleSide,alphaTest:.4}),2600,false)
 const branch=batch(new T.CylinderGeometry(.6,1,1,8),new T.MeshLambertMaterial({map:bark}),760)
 const cm=document.createElement('canvas');cm.width=cm.height=128
 const c=cm.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'rgba(20,15,10,.52)');g.addColorStop(.31,'rgba(22,24,14,.25)');g.addColorStop(1,'rgba(35,36,16,0)');c.fillStyle=g;c.fillRect(0,0,128,128)
 const shade=batch(plane,new T.MeshBasicMaterial({map:new T.CanvasTexture(cm),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),6400,false)
 for(const [x,z,h,r] of area.trees){
  if(x<-255||x>990||z< -400||z>614)continue
  let bed=z===237.7?.667:z===224||z===256.5?.302:.048
  shade(x,bed,z,r*1.96,r*1.96,1,0,null,-Math.PI/2)
  shade(x,bed+.002,z,1.25,1.25,1,0,null,-Math.PI/2)
 }
 for(let x of [670,681,703,714])for(let z of [255.6,260.1])shade(x,.08,z,1.9,1.9,1,0,null,-Math.PI/2)
 for(let x of [670,721])for(let z=262.6;z<301.3;z+=6.4)shade(x,.081,z,3.8,3.8,1,0,null,-Math.PI/2)
 for(let x=670;x<721;x+=7.12)for(let z of [254.45,261.25])shade(x,.081,z,3.3,3.3,1,0,null,-Math.PI/2)
 for(let x of [330,336,342,348,354,360,366,372,379,432,439,446,453,460,467,474,481,488,495,502])for(let z of [221,261])shade(x,.081,z,9,4,1,0,null,-Math.PI/2)
 function wood(x,y,z,X,Y,Z,w){
  const u=new T.Vector3(X-x,Y-y,Z-z),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),u.clone().normalize())
  branch((x+X)/2,(y+Y)/2,(z+Z)/2,w,u.length(),w,0,0xb6a48b,0,q)
 }
 for(let [x,z,h] of area.willows){
  shade(x,.05,z,6,5,1,0,null,-Math.PI/2)
  wood(x,0,z,x+.26,h*.34,z+.12,.265)
  for(let i=0;i<12;i++){
   let a=i*2.4,r=h*(.28+.19*rand()),H=h*(.68+.32*rand())
   const u=Math.sin(a),v=Math.cos(a)
   wood(x+.2,h*.29,z+.1,x+u*r*.5,H*.87,z+v*r*.5,.105)
   wood(x+u*r*.5,H*.87,z+v*r*.5,x+u*r,H-.55,z+v*r,.07)
   for(let j=0;j<5;j++){
    let f=.51+rand()*.62,angle=a+rand()*.3-.15,w=1.4+rand()*1.55,l=Math.min(H-.6,h*(.4+rand()*.47))
    willow(x+Math.sin(angle)*r*f,H-l*.45-.15,z+Math.cos(angle)*r*f,w,l,1,angle+rand()-.5,[0x9db261,0xb5c466,0xa0b284,0xacc277][j%4],rand()*.26-.14)
   }
  }
 }
 for(let i=0;i<area.banks.length;i++){
  const [x,z]=area.banks[i],h=.21+rand()*.68
  for(let j=0;j<2;j++)weeds(x,.5*h,z,.89+rand()*1.27,h,1,rand()*3.14,rand()<.5?0xaec175:0x9baa69)
 }
}
