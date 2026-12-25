import * as T from 'three'
import {env,sunset} from './water.js'

// Projection in campus metres keeps the joint width constant across the individual mesh chunks.
const surface=`
varying vec3 here,faceN;
uniform sampler2D csuEnv;
uniform float csuEvening;
float salt(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float granules(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(salt(i),salt(i+vec2(1,0)),f.x),mix(salt(i+vec2(0,1)),salt(i+vec2(1,1)),f.x),f.y);
}
float groove(float x,float w){
 float f=max(.0001,fwidth(x));
 return (1.-smoothstep(w*.25,w+f,min(fract(x),1.-fract(x))))*(1.-smoothstep(.055,.54,f))*min(1.,w*2.5/f);
}
vec3 glassTint(vec3 p,vec3 n,vec3 original){
 vec3 dir=normalize(p-cameraPosition);
 vec3 refl=reflect(dir,n);
 float u=abs(n.x)>abs(n.z)?p.z:p.x;
 vec2 pane=vec2(u*.65,p.y*.278);
 float r=salt(floor(pane)),r2=salt(floor(pane*vec2(.27,1.)));
 float top=smoothstep(-.035,.27,refl.y);
 vec2 skyUV=vec2(atan(refl.z,refl.x)/6.283185+.5,.50+asin(clamp(refl.y,-1.,1.))*.31831);
 vec3 sky=texture2D(csuEnv,skyUV+vec2(.009,.003)*(r-.5)).rgb;
 sky=sky/(.7+sky);
 vec3 horizon=mix(vec3(.048,.094,.104),vec3(.155,.227,.286),smoothstep(-.23,.36,refl.y));
 float lane=fract(u*.65);
 float louver=1.-groove(p.y*2.61,.15)*.16;
 float fabric=(1.-smoothstep(.06,.13,abs(lane-.27)))*step(.77,r)*louver;
 float glint=pow(1.-abs(dot(n,-dir)),3.);
 float blinds=step(.56,r2)*step(.78-r*.42,fract(pane.y));
 vec3 cold=mix(horizon,sky*vec3(.53,.7,.87),.50*top+.1);
 vec3 lit=mix(cold*(.66+r*.19+r2*.29),vec3(.40,.372,.278),fabric*.18+blinds*.28);
 float stripe=max(groove(pane.x,.009),groove(pane.y,.005));
 float warm=step(.69,r2*.65+r*.35);
 lit=mix(lit,vec3(.254,.304,.296),stripe*.44);
 lit+=vec3(.65,.353,.128)*warm*csuEvening*(.82+.17*louver);
 return mix(original*.83,lit,.64+.32*glint);
}
`
const weathering=`
 #include <color_fragment>
 vec3 nSurf=normalize(faceN);
 vec2 stoneUV=abs(nSurf.y)>.64?here.xz:vec2(abs(nSurf.x)>abs(nSurf.z)?here.z:here.x,here.y);
 float surfDist=length(here-cameraPosition);
 float nearAmount=1.-smoothstep(70.,305.,surfDist);
 float smallScale=1.-smoothstep(.01,.12,max(length(dFdx(here)),length(dFdy(here))));
 float slab=granules(stoneUV*.34)-.5;
 float grit=granules(stoneUV*4.7)-.5;
 float aggregate=salt(floor(stoneUV*92.))-.5;
 vec3 pigment=diffuseColor.rgb;
 #if defined(CSU_TURF)
  float field=granules(stoneUV*.044);
  float edge=granules(stoneUV*.174);
  float green=field*.49+edge*.36+.15*grit;
  vec3 meadow=mix(vec3(.050,.107,.043),vec3(.235,.304,.092),clamp(green,.0,1.));
  diffuseColor.rgb=mix(pigment*.70,meadow,.55)*(.84+.49*slab+.28*grit+aggregate*.27*smallScale);
 #elif defined(CSU_PAVING)
  float stain=granules(stoneUV*.11+vec2(8.7,1.45));
  diffuseColor.rgb*=.82+.22*stain+.18*grit+.24*aggregate*smallScale;
  #ifdef CSU_ROAD
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.066,.078,.083),.28);
   float wear=granules(stoneUV*vec2(.127,1.54));
   diffuseColor.rgb*=.9+.19*wear;
  #endif
 #elif defined(CSU_ARCH)
  bool brick=length(here.xz-vec2(19.4,-1132.9))>70.&&pigment.r>pigment.g*1.81&&pigment.r>.17&&abs(nSurf.y)<.5;
  bool roof=abs(nSurf.y)>.9&&pigment.r>.16&&abs(pigment.r-pigment.g)<.18;
  bool plaster=pigment.r>.24&&pigment.b>.12&&pigment.g>.19;
  if(brick){
   vec2 uvBrick=stoneUV*vec2(3.90,11.23);
   uvBrick.x+=.5*mod(floor(uvBrick.y),2.);
   float mortar=max(groove(uvBrick.y,.042),groove(uvBrick.x,.022));
   float variation=1.+(salt(floor(uvBrick))-.5)*.16*nearAmount+.15*slab;
   diffuseColor.rgb=mix(pigment*variation*vec3(.78,.91,1.),vec3(.31,.21,.153),mortar*.65);
  }else if(roof||plaster){
   vec2 uvSlab=stoneUV*(roof?vec2(.62,.62):vec2(.87,1.73));
   float seam=max(groove(uvSlab.x,.008),groove(uvSlab.y,.012));
   float panel=.98+salt(floor(uvSlab))*.04;
   float runoff=granules(stoneUV*vec2(2.7,.36))-.5;
   diffuseColor.rgb*=panel*(1.-seam*.34)*(.94+.075*slab+.08*runoff+.085*grit+.105*aggregate*smallScale);
   if(roof)diffuseColor.rgb*=vec3(.84,.86,.89);
  }else if(pigment.g>pigment.r*1.24&&pigment.g>pigment.b*1.23){
   diffuseColor.rgb*=.73+.36*slab+.25*grit;
  }else diffuseColor.rgb*=.93+.08*slab+.12*grit;
 #endif
`
export function finishMaterial(mat,id){
 const glazing=[9,20,21].includes(id),turf=id===4,paving=[2,5,30].includes(id)
 const arch=[0,1,3,8,15,16,17,18,19,24,25,27].includes(id)
 if(!glazing&&!turf&&!paving&&!arch&&id!==11&&id!==32&&id!==10&&id!==29)return
 if(id===11||id===32){mat.emissive.setRGB(.34,.254,.12);return}
 if(id===10||id===29){mat.color.setRGB(.68,.82,.96);mat.metalness=.29;mat.roughness=.36;return}
 mat.defines={...mat.defines}
 if(turf)mat.defines.CSU_TURF=1
 if(arch)mat.defines.CSU_ARCH=1
 if(paving)mat.defines.CSU_PAVING=1
 if(id===2||id===30)mat.defines.CSU_ROAD=1
 mat.customProgramCacheKey=()=>glazing?'csu-glass-v3':'csu-envelope-v3'
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{csuEnv:env,csuEvening:sunset})
  s.vertexShader='varying vec3 here,faceN;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    here=(modelMatrix*vec4(position,1.)).xyz;
    faceN=mat3(modelMatrix)*normal;
  `)
  s.fragmentShader=surface+s.fragmentShader
  if(glazing){
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    outgoingLight=glassTint(here,normalize(faceN),outgoingLight);
    #include <opaque_fragment>
   `)
  }else{
   s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',weathering)
  }
 }
}

const quadVertex='varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}'
const contactFragment=`
 varying vec2 st;
 uniform sampler2D depthMap;
 uniform vec2 pixel;
 uniform mat4 inverseP;
 vec3 positionAt(vec2 uv){
  vec4 q=inverseP*vec4(uv*2.-1.,texture2D(depthMap,uv).r*2.-1.,1.);
  return q.xyz/q.w;
 }
 void main(){
  vec3 p=positionAt(st);
  float z=-p.z,shade=1.;
  if(z<720.&&z>.11){
   vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
   vec3 u=positionAt(st+dx)-p,v=p-positionAt(st-dx);
   vec3 a=positionAt(st+dy)-p,b=p-positionAt(st-dy);
   vec3 normal=normalize(cross(abs(u.z)<abs(v.z)?u:v,abs(a.z)<abs(b.z)?a:b));
   if(dot(normal,p)>0.)normal=-normal;
   float metres=clamp(.39+z*.052,.34,8.);
   float radius=clamp(metres/max(min(length(u),length(v)),.001),4.,35.);
   float start=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283185;
   float occ=0.;
   vec2 dir=vec2(cos(start),sin(start));
   for(int i=0;i<16;i++){
    vec3 delta=positionAt(st+pixel*dir*(1.51+float(i)*radius*.0625))-p;
    float d=max(length(delta),.0004);
    occ+=max(0.,dot(delta,normal)/d-.079)*(1.-smoothstep(metres*.13,metres*1.64,d));
    dir=mat2(-.737369,.67549,-.67549,-.737369)*dir;
   }
   shade-=min(.5,occ*.125);
  }
  gl_FragColor=vec4(shade,0.,0.,1.);
 }`
const combineFragment=`
 varying vec2 st;uniform sampler2D photo,ao;uniform vec2 pixel;uniform float evening;
 void main(){
  vec3 c=texture2D(photo,st).rgb;
  vec2 p=1.4*pixel;
  float shade=texture2D(ao,st).r*.4;
  shade+=.15*(texture2D(ao,st+p).r+texture2D(ao,st-p).r+texture2D(ao,st+vec2(-p.x,p.y)).r+texture2D(ao,st+vec2(p.x,-p.y)).r);
  c*=vec3(shade*(.72+.28*shade),shade*(.80+.20*shade),shade*(.87+.13*shade));
  float l=dot(c,vec3(.2126,.7152,.0722));
  float dark=1.-smoothstep(.015,.31,l);
  c=mix(vec3(l),c,.91);
  c*=mix(vec3(1.02,.992,.968),vec3(.855,.943,1.052),dark);
  c*=1.105+.17*evening;
  c=c*(1.04+.20*c)/(1.+c*.45);
  c=max(c-.002,vec3(.0015));
  c*=1.025-.24*pow(dot(st-.5,st-.5),1.25);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`
export function lensPass(draw){
 const usable=draw.extensions.has('EXT_color_buffer_float')
 if(!usable)return null
 const main=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,samples:Math.min(2,draw.capabilities.maxSamples)})
 main.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
 const shade=new T.WebGLRenderTarget(1,1,{format:T.RedFormat,depthBuffer:false})
 const pixel={value:new T.Vector2()},size=new T.Vector2()
 const orbit=new T.OrthographicCamera(-1,1,1,-1,.1,2)
 const scene=new T.Scene(),screen=new T.Mesh(new T.PlaneGeometry(2,2))
 screen.frustumCulled=false;scene.add(screen)
 const pass=(uniforms,fragmentShader)=>new T.ShaderMaterial({uniforms,fragmentShader,vertexShader:quadVertex,depthTest:false,depthWrite:false})
 const ao=pass({pixel,depthMap:{value:main.depthTexture},inverseP:{value:new T.Matrix4()}},contactFragment)
 const combine=pass({pixel,photo:{value:main.texture},ao:{value:shade.texture},evening:sunset},combineFragment)
 return function render(scene3d,cam){
  draw.getDrawingBufferSize(size)
  if(size.x!==main.width||size.y!==main.height){
   main.setSize(size.x,size.y);shade.setSize(Math.ceil(size.x*.5),Math.ceil(size.y*.5))
   pixel.value.set(1/size.x,1/size.y)
  }
  ao.uniforms.inverseP.value.copy(cam.projectionMatrixInverse)
  draw.setRenderTarget(main);draw.render(scene3d,cam)
  screen.material=ao;draw.setRenderTarget(shade);draw.render(scene,orbit)
  screen.material=combine;draw.setRenderTarget(null);draw.render(scene,orbit)
 }
}
