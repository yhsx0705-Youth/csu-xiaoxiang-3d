import * as T from 'three'

// One terrain-conforming light strip and one small, reusable spray buffer per player.
// These are local visual effects. Neither one participates in mission picking.
const MAX=88, ROWS=15
const emptyRay=()=>{}
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
function roadLight(){
 const geo=new T.BufferGeometry()
 const positions=new Float32Array((ROWS+1)*3*3), uv=[],idx=[]
 for(let i=0;i<=ROWS;i++){
  const k=i*3
  for(let x=0;x<3;x++)uv.push(x/2,i/ROWS)
  if(i)for(let j=0;j<2;j++)idx.push(k+j-3,k+j,k+j+1,k+j-3,k+j+1,k+j-2)
 }
 geo.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(idx)
 const material=new T.ShaderMaterial({
  depthWrite:false,transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide,forceSinglePass:true,
  uniforms:{gain:{value:0}},
  vertexShader:`varying vec2 beam;
  void main(){beam=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 beam;
  uniform float gain;
  void main(){
    float side=abs(beam.x*2.-1.);
    float halo=(1.-smoothstep(.02,1.,side))*smoothstep(.0,.21,beam.y)*(1.-smoothstep(.23,1.,beam.y));
    float core=(1.-smoothstep(.03,.68,side))*(1.-smoothstep(.05,.34,abs(beam.y-.32)));
    gl_FragColor=vec4(.965,.95,.82,(halo*.22+core*.26)*gain);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`
 })
 const beam=new T.Mesh(geo,material)
 beam.name='电单车近光';beam.visible=false;beam.frustumCulled=false;beam.raycast=emptyRay
 const place=(s,zone,night)=>{
  beam.visible=false
  if(!night||!s.ride||s.sky||s.room)return
  const steer=s.motion?.active===false ? s.turn : s.motion?.steer??s.turn
  const angle=s.drive-.18*(steer??0)
  const dx=-Math.sin(angle),dz=-Math.cos(angle)
  let last=s.y,count=0
  for(let i=0;i<=ROWS;i++){
   const d=.64+i*.52,width=.36+d*.23
   const x=s.x+d*dx,z=s.z+d*dz
   const centre=zone.ground(x,z)
   if(!(centre>-200)||Math.abs(centre-last)>.34)break
   for(let lane=-1;lane<=1;lane++){
    let a=x+lane*dz*width,b=z-lane*dx*width
    let y=lane?zone.ground(a,b):centre
    if(!Number.isFinite(y)||Math.abs(y-centre)>.29){a=x;b=z;y=centre}
    geo.attributes.position.setXYZ(3*i+lane+1,a,y+.035,b)
   }
   count++;last=centre
  }
  geo.setDrawRange(0,Math.max(0,count-1)*12)
  geo.attributes.position.needsUpdate=true;material.uniforms.gain.value=night
  beam.visible=count>1
 }
 return {beam,place}
}

export function wheelEffects(parent){
 const {beam,place}=roadLight()
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(new Float32Array(MAX*3),3).setUsage(T.DynamicDrawUsage))
 geo.setAttribute('life',new T.BufferAttribute(new Float32Array(MAX),1).setUsage(T.DynamicDrawUsage))
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{tint:{value:new T.Color()}},
  vertexShader:`attribute float life;varying float weight;
    void main(){
     weight=life;
     vec4 p=modelViewMatrix*vec4(position,1.);
     gl_PointSize=clamp(18.*(1.35-life)/max(.2,-p.z),1.2,8.);
     gl_Position=projectionMatrix*p;
    }`,
  fragmentShader:`uniform vec3 tint;varying float weight;
    void main(){float a=1.-smoothstep(.12,.50,length(gl_PointCoord-.5));
      gl_FragColor=vec4(tint,a*weight*.76);
      #include <colorspace_fragment>
    }`})
 const spray=new T.Points(geo,mat)
 spray.frustumCulled=false;spray.raycast=emptyRay;spray.visible=false;spray.name='轮胎水雾'
 parent.add(beam,spray)
 const drops=Array.from({length:MAX},()=>({life:0}))
 let campus,vehicle,lastX=Infinity,lastZ=Infinity,accum=0,next=0,seed=105
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function reset(){
  beam.visible=spray.visible=false
  for(const drop of drops)drop.life=0
  accum=0;lastX=lastZ=Infinity
 }
 function update(s,dt,zone,inside){
  if(!s.ride||s.sky||inside||s.room||s.rush||s.lap||!zone){
   if(vehicle||beam.visible||spray.visible)reset()
   vehicle=null;return
  }
  if(campus!==s.id||vehicle!==s.vehicle||Math.hypot(s.x-lastX,s.z-lastZ)>3)reset()
  vehicle=s.vehicle;campus=s.id;lastX=s.x;lastZ=s.z
  if(!(dt>0))return
  const wet=s.weather==='雨夜'||s.weather==='雷暴',snow=s.weather==='飘雪'
  const night=s.hour<6.5||s.hour>18.5||s.weather==='雨夜'
  place(s,zone,night ? 1 : ((s.flashlight||wet) ? .43 : 0))
  const v=s.velocity||0, speed=Math.abs(v)
  const strength=s.quality==='流畅'?0:(wet||snow?1:Math.max(0,(s.motion?.brake||0)-.55))
  const dx=-Math.sin(s.drive),dz=-Math.cos(s.drive)
  const dir=Math.sign(v)
  accum+=strength*Math.max(0,speed-1.7)*Math.min(.08,dt)*8
  while(accum>=1){
   accum--
   const x=s.x-.48*dx,z=s.z-.48*dz,y=zone.ground(x,z)
   if(!Number.isFinite(y)||Math.abs(y-s.y)>.5)continue
   const d=drops[next++%MAX],side=(random()-.5)*(1.5+speed*.14),back=dir*(.2+random())*speed*.26
   d.x=x;d.y=y+.06;d.z=z;d.vx=side*dz-back*dx;d.vz=-side*dx-back*dz
   d.vy=.38+random()*(.32+speed*.11);d.life=d.initial=.17+random()*.28
  }
  let used=0
  mat.uniforms.tint.value.set(snow?0xe4eef2:wet?0xaacddb:0xafa48b)
  for(const d of drops){
   if(d.life<=0)continue
   d.life-=dt;d.x+=d.vx*dt;d.z+=d.vz*dt;d.vy-=dt*(snow?3.5:7.7);d.y+=dt*d.vy
   if(d.life<=0||d.y<s.y-.15)continue
   geo.attributes.position.setXYZ(used,d.x,d.y,d.z)
   geo.attributes.life.setX(used++,d.life/d.initial)
  }
  spray.visible=used>0;geo.setDrawRange(0,used)
  if(used){geo.attributes.position.needsUpdate=true;geo.attributes.life.needsUpdate=true}
 }
 return {update,reset}
}
