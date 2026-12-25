import * as T from 'three'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'
const skies=[]
export const env={value:null},sunset={value:0}
export function skytexture(){
 for (const str of ['DAYLIGHTDATA','SUNSETDATA']){
  const raw=atob(str),bytes=new Uint8Array(raw.length)
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
  const im=new RGBELoader().parse(bytes.buffer)
  const t=new T.DataTexture(im.data,im.width,im.height,T.RGBAFormat,T.HalfFloatType)
  t.colorSpace=T.LinearSRGBColorSpace;t.flipY=true;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true
  skies.push(t)
 }
 env.value=skies[0]
}
export function switchSky(dusk){env.value=skies[+dusk];sunset.value=dusk?1:0}
const skyFn=`
uniform sampler2D clouds;uniform float dusk;
vec3 skyTint(vec3 d){
 vec2 uv=vec2(atan(d.z,d.x)*0.159155+.5,asin(clamp(d.y,-1.,1.))*.31831+.5);
 vec3 c=texture2D(clouds,uv).rgb*mix(1.28,.26,dusk)*mix(vec3(.84,.98,1.15),vec3(1.,.71,.55),dusk);
 return mix(mix(vec3(.69,.81,.88),vec3(.98,.61,.35),dusk),c/(.74+c*.74),smoothstep(-.03,.135,d.y));
}`
export function skyMat(){
 return new T.ShaderMaterial({uniforms:{clouds:env,dusk:sunset},side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:skyFn+`varying vec3 v;
 void main(){gl_FragColor=vec4(skyTint(normalize(v)),1.);
 #include <colorspace_fragment>
 }`})
}
export function glazing(material){
 material.onBeforeCompile=shader=>{
  shader.uniforms.clouds=env;shader.uniforms.dusk=sunset
  shader.vertexShader='varying vec3 positionWorld; varying vec3 normalWorld;\n'+shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\npositionWorld=(modelMatrix*vec4(position,1.)).xyz;normalWorld=mat3(modelMatrix)*normal;')
  shader.fragmentShader=skyFn+'\nvarying vec3 positionWorld; varying vec3 normalWorld;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
  vec3 dir=normalize(positionWorld-cameraPosition);
  vec3 N=normalize(normalWorld);
  float grazing=pow(1.-abs(dot(dir,N)),3.);
  vec3 spec=reflect(dir,N);
  float r=fract(sin(dot(floor(vec2((positionWorld.x+positionWorld.z)*.5,positionWorld.y*.24)),vec2(17.1,37.8)))*439.3);
  float b=smoothstep(.01,.27,spec.y);
  vec3 tint=mix(vec3(.064,.116,.135),skyTint(spec)*vec3(.50,.68,.86),b)*(.74+r*.37);
  outgoingLight*=.83+.32*r;
  float lit=step(.73,fract(sin(floor(positionWorld.y/4.2)*14.2+floor((positionWorld.x+positionWorld.z)*.21)*7.4)*159.43));
  outgoingLight=mix(outgoingLight,tint,.21+.4*grazing)+lit*dusk*vec3(.34,.18,.05);
  #include <opaque_fragment>`)
 }
}
export function makeLake(geo,renderer){
 geo.translate(0,.83,0).rotateX(Math.PI/2)
 const shader={
 uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},clock:{value:0},gold:{value:0}},
 vertexShader:`uniform mat4 textureMatrix; varying vec4 mirror;varying vec3 world;
 void main(){
  mirror=textureMatrix*vec4(position,1.);
  world=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }`,
 fragmentShader:`uniform sampler2D tDiffuse;uniform float clock,gold;
 varying vec4 mirror;varying vec3 world;
 float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
 float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
 void main(){
  vec2 p=world.xz;float t=clock;
  vec3 view=normalize(cameraPosition-world);float d=distance(world,cameraPosition);
  vec2 a=p*vec2(1.4,4.6);
  float n=noise(a+vec2(.41*t,t*1.12))*.55+noise(a.yx*1.8-vec2(t*.93,t*.81))*.28+noise(a*4.+t*.46)*.17;
  float m=noise(p*vec2(2.6,6.3)-vec2(.43*t,1.46*t))-.5;
  float fade=1.-smoothstep(90.,520.,d);
  vec2 offset=(vec2(n-.5,m)*.013+vec2(.0009,.0018)*sin(vec2(p.y,p.x)*3.+t))*mix(.13,1.,fade);
  vec2 uv=clamp(mirror.xy/mirror.w+offset,vec2(.001),vec2(.999));
  vec3 sampleColor=texture2D(tDiffuse,uv).rgb;
  vec3 deep=mix(vec3(.033,.215,.182),vec3(.028,.095,.091),gold);
  vec3 water=deep*(.68+.45*noise(p*.04)+.24*n);
  float f=.36+.48*pow(max(0.,1.-view.y),2.);
  vec3 c=mix(water,sampleColor*vec3(.83,.96,.92),f);
  vec3 N=normalize(vec3((n-.5)*.4,1.,m*.28));
  vec3 L=normalize(mix(vec3(-.64,1.,.54),vec3(-1.,.45,.19),gold));
  float glint=pow(max(0.,dot(normalize(view+L),N)),310.);
  c+=mix(vec3(1.,.94,.8),vec3(1.,.63,.28),gold)*glint*2.2;
  c+=.042*(n-.45)*fade;
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`}
 const size=innerWidth<700?640:1280
 const lake=new Reflector(geo,{textureWidth:size,textureHeight:Math.round(size*.68),multisample:0,shader})
 if(!renderer.extensions.has('EXT_color_buffer_float'))lake.getRenderTarget().texture.type=T.UnsignedByteType
 lake.rotation.x=-Math.PI/2;lake.position.y=-.83;lake.name='玉带湖'
 const render=lake.onBeforeRender,prev=new T.Matrix4(),prj=new T.Matrix4()
 let time=-1
 lake.onBeforeRender=function(r,s,cam,...rest){
  this.material.uniforms.clock.value=performance.now()*.001
  if(!prev.equals(cam.matrixWorld)||!prj.equals(cam.projectionMatrix)||time!==sunset.value||this.forceUpdate||(cam.position.y<12&&performance.now()-(this.lastRefresh||0)>300)){
   this.lastRefresh=performance.now()
   prev.copy(cam.matrixWorld);prj.copy(cam.projectionMatrix);time=sunset.value
   this.material.uniforms.gold.value=time
   render.call(this,r,s,cam,...rest)
  }
 }
 return lake
}
