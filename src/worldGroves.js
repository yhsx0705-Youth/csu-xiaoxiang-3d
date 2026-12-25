import * as T from 'three'
import {world,ground} from './worldGround.js'

// Individual trunks, limbs and finely cut leaf sprays at street level. The middle and
// distant meshes use the same heights and palette, including the actual mountain canopy.
const tau=2*Math.PI
function seeded(n){return ()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296)}
const v=(x,y,z)=>new T.Vector3(x,y,z)
function foliageAtlas(full){
 const R=seeded(full?2079:779),c=document.createElement('canvas')
 c.width=c.height=full?768:512
 const g=c.getContext('2d'),w=c.width
 g.scale(w/512,w/512)
 function branch(x,y,ang,l,k){
  const a=x+l*Math.cos(ang),b=y+l*Math.sin(ang)
  g.strokeStyle=k>2?'#392b22':'#556336';g.lineWidth=Math.max(.65,k*k*.21)
  g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()
  if(k===0)return
  for(let i=0;i<3;i++){
   const u=.46+.21*i+R()*.14
   branch(x+u*(a-x),y+u*(b-y),ang+(i===2?.14:(i?1:-1)*(.37+R()*.67))+(R()-.5)*.42,l*(.53+R()*.19),k-1)
  }
 }
 function leaf(x,y,angle,r,tint){
  g.save();g.translate(x,y);g.rotate(angle)
  const z=88*tint
  g.fillStyle='rgb('+Math.round(z*1.02)+','+Math.round(z*1.14)+','+Math.round(z*.90)+')'
  g.beginPath();g.moveTo(-r,0);g.bezierCurveTo(-r*.32,-r*.60,r*.38,-r*.62,r,0)
  g.bezierCurveTo(r*.18,r*.54,-r*.41,r*.58,-r,0);g.fill()
  if(r>7){
   g.fillStyle='rgba(242,246,193,.23)'
   g.beginPath();g.moveTo(-r,0);g.bezierCurveTo(-r*.32,-r*.6,r*.38,-r*.62,r,0);g.fill()
   g.strokeStyle='rgba(60,67,34,.3)';g.lineWidth=.65
   g.beginPath();g.moveTo(-r,0);g.lineTo(.84*r,0);g.stroke()
  }
  g.restore()
 }
 if(full){
  // Branch ends support many small, irregularly lit clumps. Keep gaps in the profile.
  for(let j=0;j<9;j++)branch(256,427,-2.72+j*.276,140+55*R(),4)
  const bunches=[]
  for(let j=0;j<174;j++){
   const angle=j*2.39996,r=R()**.55*195
   const x=253+r*Math.cos(angle)*.94,y=251+r*Math.sin(angle)
   bunches.push({x,y,size:21+R()*31,shade:.59+.53*R()+(340-y)*.0025})
  }
  bunches.sort((a,b)=>b.y-a.y)
  for(const b of bunches){
   for(let j=0;j<104;j++){
    const a=R()*tau,r=Math.sqrt(R())*b.size,dy=Math.sin(a)*r
    leaf(b.x+Math.cos(a)*r,b.y+dy*.84,a+.7*R(),2.9+R()*6,b.shade*(.76+R()*.64-.42*dy/b.size)*1.4)
   }
  }
 }else{
  function shoot(x,y,angle,l,k){
   const ax=Math.cos(angle),ay=Math.sin(angle)
   g.strokeStyle=k>1?'#6b6b44':'#8c975e';g.lineWidth=1.2+k*1.08
   g.beginPath();g.moveTo(x,y);g.lineTo(x+l*ax,y+l*ay);g.stroke()
   if(k>0){
    for(let i=0;i<5;i++){
     const t=.19+.174*i
     shoot(x+t*l*ax,y+t*l*ay,angle+(i===4?0:(i%2?1:-1)*(.45+R()*.73)),l*(.35+R()*.25),k-1)
    }
   }else for(let i=0;i<10;i++){
    const a=angle+(i%2?1:-1)*(.39+R()*.97),r=10+R()*13
    leaf(x+ax*l*i/10+Math.cos(a)*r*.75,y+ay*l*i/10+Math.sin(a)*r*.75,a,r,(.89+.95*R()+i*.053))
   }
  }
  for(let i=0;i<5;i++)shoot(252,512,-2.18+i*.305,179+42*R(),2)
 }
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}

function plantPrototype(style,detail){
 const R=seeded(991+style*7855),leaves=[],normals=[],uv=[],colors=[],wood=[],bark=[]
 const h=style===2?1.08:1,wide=[1.08,.93,.74,1.16][style]
 const axis=v(0,1,0)
 function limb(a,b,rad,end){
  const d=b.clone().sub(a).normalize(),side=v(.28,.02,1).cross(d).normalize(),front=d.clone().cross(side)
  const point=(center,r,i)=>center.clone().addScaledVector(side,r*Math.sin(i)).addScaledVector(front,r*Math.cos(i))
  const n=detail===2?7:5
  for(let j=0;j<n;j++){
   const x=tau*j/n,y=tau*(j+1)/n
   const p=point(a,rad,x),q=point(a,rad,y),s=point(b,end,x),t=point(b,end,y)
   const l=.63+.39*R()
   for(const z of [p,s,q,q,s,t]){wood.push(...z.toArray());bark.push(l*.107,l*.072,l*.047)}
  }
 }
 function card(p,up,right,n,tone){
  const a=p.clone().sub(right),b=p.clone().add(right),c=b.clone().add(up),d=a.clone().add(up)
  for(const [q,u,w] of [[a,0,0],[b,1,0],[c,1,1],[c,1,1],[d,0,1],[a,0,0]]){
   leaves.push(...q.toArray());uv.push(u,w)
   const nn=n.clone().addScaledVector(right,(u-.5)*2.2).addScaledVector(axis,w*.52).normalize()
   normals.push(nn.x,nn.y,nn.z)
   const amount=tone*(w?.95+R()*.24:.40+R()*.23)
   colors.push(amount*.75,amount,amount*.75)
  }
 }
 if(!detail){
  for(let j=0;j<3;j++){
   const a=j*2.094
   card(v(0,.20,0),v(.02,.86,0),v(Math.cos(a)*.43,0,Math.sin(a)*.43),axis,1)
  }
  card(v(0,.515,-.39),v(0,.29,.78),v(.43,.063,0),axis,1)
 }else{
  let p=v(0,-.038,0)
  const branches=[]
  for(let i=0;i<=5;i++){
   const next=v((R()-.5)*.025,(i+1)*.143,(R()-.5)*.028)
   limb(p,next,.021-.0029*i,.018-.0029*i)
   p=next;branches.push(p)
  }
  const count=detail===2?21:9
  for(let j=0;j<count;j++){
   const t=j/count,a=t*14.22+j*2.39996,base=branches[1+Math.floor(t*4)]
   const right=v(Math.sin(a),0,-Math.cos(a)),dir=v(Math.cos(a),0,Math.sin(a))
   const dist=(.15+.13*R())*Math.sqrt(1-.85*t)*wide
   const knee=base.clone().addScaledVector(dir,dist*.69).addScaledVector(axis,.062+R()*.083)
   const tip=knee.clone().addScaledVector(dir,.041).addScaledVector(axis,.07+.06*R())
   limb(base,knee,.0086*(1-t*.57),.004)
   if(detail===2){
    limb(knee,tip,.005,.00165)
    for(let k=-2;k<=2;k++){
     const r=a+k*.68+(R()-.5)*.39,delta=v(Math.cos(r),.13+1.57*t+R()*.87,Math.sin(r)).normalize()
     const start=k%2?knee:tip,reach=.124+.112*R()
     if(k%2)limb(start,start.clone().addScaledVector(delta,.081),.003,.0007)
     const normal=v(delta.x,.18+.66*t+R()*.33,delta.z).normalize()
     const side=v(-Math.sin(r),R()*.87-.435,Math.cos(r)).normalize().multiplyScalar(.109+R()*.06)
     card(start,delta.multiplyScalar(reach*h),side,normal,.81+.54*R())
    }
   }else{
    const n=dir.clone().addScaledVector(axis,.25+t*.54)
    for(let j=0;j<3;j++){
     const r=a+j*1.093
     card(knee.clone().addScaledVector(axis,-.14),v(.064*R(),.41+R()*.044,.103*R()),
      v(Math.sin(r)*.22,.05*R()-.025,-Math.cos(r)*.22),n,1+.42*R())
    }
    if(j%2===0)card(knee.clone().addScaledVector(dir,-.1),dir.clone().multiplyScalar(.30).addScaledVector(axis,.27),right.multiplyScalar(.203),n,1.12)
   }
  }
 }
 function geometry(points,tint,normal,coords){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(tint,3))
  if(coords)geo.setAttribute('uv',new T.Float32BufferAttribute(coords,2))
  if(normal)geo.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
  else geo.computeVertexNormals()
  return geo
 }
 return {g:geometry(leaves,colors,normals,uv),b:wood.length?geometry(wood,bark):null}
}

function leafMaterial(map,wind,close){
 const mat=new T.MeshLambertMaterial({map,side:T.DoubleSide,alphaTest:close?.39:.33,vertexColors:true})
 mat.onBeforeCompile=shader=>{
  shader.uniforms.gTime=wind
  shader.vertexShader='uniform float gTime; varying float sunshine;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 root=instanceMatrix[3].xyz;
   float phase=root.z*.31+root.x*.47+position.x*5.;
   float gust=sin(.79*gTime+phase)*.004+.002*sin(gTime*1.77-phase+position.y*9.);
   transformed.xz+=uv.y*vec2(gust,gust*.67);
   sunshine=.78+.38*position.y+.16*uv.y+.09*sin(phase);
  `)
  shader.fragmentShader='varying float sunshine;\n'+shader.fragmentShader
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal*=faceDirection;')
    .replace('#include <opaque_fragment>',`
     outgoingLight*=sunshine;
     outgoingLight+=diffuseColor.rgb*.14;
     #include <opaque_fragment>
    `)
 }
 return mat
}

export function createGroves(scene){
 const clock={value:0},detailed=leafMaterial(foliageAtlas(false),clock,true)
 const leaf=leafMaterial(foliageAtlas(true),clock,false)
 const wood=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const layer=new T.Group();layer.name='山林与行道树';scene.add(layer)
 const palettes=[0x879c52,0x6b9355,0x94a757,0x98ad62,0x659875,0x89ae61,0xaeba65,0x668953].map(x=>new T.Color(x))
 const R=seeded(335),matrix=new T.Matrix4(),quat=new T.Quaternion(),pos=new T.Vector3(),scale=new T.Vector3(),up=v(0,1,0)
 function batch(n,detail){
  const {g,b}=plantPrototype(n,detail)
  const add=(geom,mat)=>{
   const o=new T.InstancedMesh(geom,mat,detail===2?180:detail===1?1700:50500)
   o.count=0;o.frustumCulled=false;o.receiveShadow=detail>0;o.castShadow=detail>0
   o.instanceMatrix.setUsage(T.DynamicDrawUsage);layer.add(o);return o
  }
  return {leaf:add(g,detail===2?detailed:leaf),wood:b?add(b,wood):null}
 }
 const near=[0,1,2,3].map(n=>batch(n,2)),medium=[0,1,2,3].map(n=>batch(n,1)),far=batch(0,0)
 const all=[...near,...medium,far],allTrees=[]
 function push(x,y,z,height,width,forest){
  allTrees.push({x,y,z,height,width,forest,angle:R()*tau,style:Math.floor(R()*4),
   tint:palettes[Math.floor(R()*palettes.length)].clone().multiplyScalar((forest ? .55 : .84)*(.78+.45*R()))})
 }
 for(const [a,b,c,d] of world.landscape.roots){
  const x=a*.01,z=c*.01,h=d*.01
  push(x,b*.01,z,h*(1.10+R()*.09),h*(.85+R()*.39),false)
 }
 for(const [,x,y,z,,,,,r] of world.trees)push(x,y,z,r*10.15,r*(7.1+R()*1.44),false)
 for(const [a,b,c,d,e] of world.landscape.woods)push(a*.1,(b-e*.63)*.1,c*.1,e*.143,d*.152,true)
 function update(X,Z,radius,vertical){
  const compact=radius<95,close=compact?24:73,mid=compact?100:150
  for(const b of all)b.leaf.count=0
  for(const t of allTrees){
   const q=(t.x-X)**2+(t.z-Z)**2
   if(q>(vertical>350?3400:compact?940:t.forest?1830:1230)**2)continue
   const d=q+vertical**2
   let b=d<close*close?near[t.style]:d<mid*mid?medium[t.style]:far
   if(b.leaf.count>=b.leaf.instanceMatrix.count)b=far
   if(b.leaf.count>=b.leaf.instanceMatrix.count)continue
   const k=b.leaf.count++
   pos.set(t.x,t.y,t.z);scale.set(t.width,t.height,t.width);quat.setFromAxisAngle(up,t.angle);matrix.compose(pos,quat,scale)
   b.leaf.setMatrixAt(k,matrix);b.leaf.setColorAt(k,t.tint)
   if(b.wood)b.wood.setMatrixAt(k,matrix)
  }
  for(const b of all){
   for(const o of [b.leaf,b.wood])if(o){
    o.count=b.leaf.count;o.visible=!!o.count
    o.instanceMatrix.needsUpdate=true
    if(o.instanceColor)o.instanceColor.needsUpdate=true
   }
  }
 }
 return {update,tick(seconds){clock.value=seconds}}
}
