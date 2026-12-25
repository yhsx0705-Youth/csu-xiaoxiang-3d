import * as T from 'three'
import {Reflector} from 'three/examples/jsm/objects/Reflector.js'
import {world} from './worldGround.js'
import {sunset} from './water.js'

// A single moving planar probe follows the nearest surveyed shoreline.
// Triangulation keeps islands, walkways and land visible through the same openings as the source.
function waterGeometry({paths}){
 const rings=paths.map(p=>{
  const line=p.map(([x,z])=>new T.Vector2(x,-z))
  if(line[0].equals(line.at(-1)))line.pop()
  return line
 })
 const indices=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1))
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(rings.flat().flatMap(v=>[v.x,v.y,0]),3))
 g.setIndex(indices.flat());g.computeBoundingSphere();return g
}
const shader={name:'Shore reflections',uniforms:{tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null}},
 vertexShader:`
 uniform mat4 textureMatrix;
 varying vec3 shore;
 varying vec4 reflection;
 void main(){
  reflection=textureMatrix*vec4(position,1.);
  shore=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(shore,1.);
 }`,
 fragmentShader:`
 uniform sampler2D tDiffuse;
 uniform float shoreTime;
 uniform float evening;
 varying vec3 shore;
 varying vec4 reflection;
 float hash2(vec2 p){
  vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
 }
 float noise(vec2 p){
  vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
  return mix(mix(hash2(a),hash2(a+vec2(1.,0.)),b.x),mix(hash2(a+vec2(0.,1.)),hash2(a+1.),b.x),b.y);
 }
 void main(){
  vec3 V=normalize(cameraPosition-shore);
  float d=distance(shore,cameraPosition);
  vec2 p=shore.xz;
  vec2 q=p+vec2(.12,-.15)*shoreTime;
  float band=1.-smoothstep(.07,.64,length(fwidth(p)));
  float n=noise(q*vec2(1.01,4.92))-.5;
  float m=noise(q.yx*vec2(2.02,6.32)+n+vec2(-.39,.8)*shoreTime)-.5;
  float t=shoreTime;
  vec2 wind=vec2(n,m)+.115*vec2(cos(3.17*p.x+1.12*p.y-5.57*t),sin(1.6*p.x+5.3*p.y-7.81*t));
  wind+=band*.55*(vec2(noise(q*vec2(2.1,19.)),noise(q*vec2(3.3,27.)))-.5);
  wind*=.6+.42*noise(p*.13);
  vec2 pos=clamp(reflection.xy/reflection.w+wind*vec2(.011,.037),.002,.998);
  vec2 offset=vec2(.0005,.0013)*(.4+smoothstep(8.,76.,d));
  vec3 sample0=.5*texture2D(tDiffuse,pos).rgb+.25*(texture2D(tDiffuse,pos+offset).rgb+texture2D(tDiffuse,pos-offset).rgb);
  vec3 N=normalize(vec3(wind.x*.095,1.,wind.y*.119));
  float f=pow(1.-max(0.,dot(V,N)),3.);
  vec3 deep=mix(vec3(.018,.099,.092),vec3(.018,.052,.048),evening)*(.76+noise(p*.24)*.35);
  vec3 mixColor=mix(deep,sample0*vec3(.77,.89,.864),.25+.64*f);
  vec3 L=normalize(mix(vec3(-.84,.72,.6),vec3(-1.,.31,.24),evening));
  float shiny=max(0.,dot(normalize(L+V),N));
  mixColor+=mix(vec3(1.,.90,.65),vec3(1.,.56,.26),evening)*(.6*pow(shiny,150.)+3.*pow(shiny,1100.));
  gl_FragColor=vec4(mixColor,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}
export function waterways(scene,draw){
 const list=world.nav.water.map(([p,holes],i)=>({paths:[p,...holes],level:world.landscape.pondY[i]}))
 const lake=new Reflector(new T.BufferGeometry(),{textureWidth:864,textureHeight:486,multisample:0,clipBias:.00008,shader})
 lake.material.uniforms.shoreTime={value:0}
 lake.material.uniforms.evening=sunset
 if(!draw.extensions.has('EXT_color_buffer_float'))lake.getRenderTarget().texture.type=T.UnsignedByteType
 lake.rotation.x=-Math.PI/2;lake.name='后湖与麓南水系'
 lake.material.polygonOffset=true;lake.material.polygonOffsetFactor=-1;lake.material.polygonOffsetUnits=-3
 lake.visible=false;scene.add(lake)
 let selected=null,refreshAt=-Infinity,oldTime=-1
 const oldPos=new T.Vector3(),oldDirection=new T.Quaternion()
 const reflect=lake.onBeforeRender
 lake.onBeforeRender=function(renderer,sc,cam,...args){
  const now=performance.now()
  if(now-refreshAt>360||oldTime!==sunset.value||lake.forceUpdate||oldPos.distanceToSquared(cam.position)>.001||
     1-Math.abs(oldDirection.dot(cam.quaternion))>.0000001){
   oldPos.copy(cam.position);oldDirection.copy(cam.quaternion);oldTime=sunset.value
   refreshAt=now;reflect.call(this,renderer,sc,cam,...args)
  }
 }
 const front=new T.Vector3()
 function tick(cam,compact,time){
  lake.material.uniforms.shoreTime.value=time
  const {x,y,z}=cam.position
  cam.getWorldDirection(front)
  let best=null,minimum=compact?80:169
  for(const pool of list){
   if(y<pool.level+.08||y-pool.level>(compact?24:88))continue
   const pts=pool.paths[0]
   let inside=false
   for(let j=0,k=pts.length-1;j<pts.length;k=j++){
    const [x1,z1]=pts[k],[x2,z2]=pts[j],dx=x2-x1,dz=z2-z1
    if((z1>z)!==(z2>z)&&x<(x2-x1)*(z-z1)/(z2-z1)+x1)inside=!inside
    const t=Math.min(1,Math.max(0,((x-x1)*dx+(z-z1)*dz)/(dx*dx+dz*dz||1)))
    const rx=x1+t*dx-x,rz=z1+t*dz-z,d=Math.sqrt(rx*rx+rz*rz)
    const facing=(rx*front.x+rz*front.z)/Math.max(1,d)
    if(facing<.28&&d>10)continue
    const score=d*(1.45-.45*facing)
    if(score<minimum){best=pool;minimum=score}
   }
   if(inside){best=pool;break}
  }
  if(selected!==best){
   selected=best;lake.forceUpdate=true
   if(best){
    best.geometry??=waterGeometry(best)
    lake.geometry=best.geometry;lake.position.y=best.level+.007
   }
  }
  lake.visible=!!best
 }
 return {tick,lake}
}
