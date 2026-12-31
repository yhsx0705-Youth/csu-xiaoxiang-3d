import {BufferAttribute,MathUtils} from 'three'

// Local landmarks of the six heads and the albedo atlas. Coordinates in mm
// in the student bind pose, then pixels from the top left of the full sheet.
// Eyes stay on their own articulated surfaces, never on the face texture.
const heads=[
 // pupil X/Y, half aperture, nose base, mouth, chin, jaw width factor
 [31.5,671.5,4.5,621,602,560,.96],
 [32.5,670.7,4,617,593.5,551,.995],
 [31.5,671.5,4.5,621,602,560,.945],
 [32.5,670.7,4,618,595,553,1.028],
 [31.5,671.5,4.5,621,601.5,560,.96],
 [29.5,669.6,4,619,602,554,1.006]
]
const atlas=[
 // midline, eye height, half IPD, eye opening width, upper to lower lid,
 // nose base, lip seam, chin, mouth half-width, temple
 [269,238.5,53,58,22,325,357,432,46,117],
 [774,222,55,57,18,311,349,433,47,123],
 [1287,234,53,57,20,322,352,427,46,113],
 [272,732.5,55,58,18,824,859,943,47,122],
 [781,746,55,54,20,836,867,944,46,110],
 [1287,730,60,62,19,811,853,943,53,119]
]
const {smoothstep:smooth,lerp:mix,clamp}=MathUtils
const falloff=(d,inner,outer)=>1-smooth(Math.abs(d),inner,outer)
function project(id,x,y,z,part,coords,vertex){
  const [cx,cy,ry,nose,lip,chin]=heads[id]
  const [mid,eyeline,pupil,width,opening,base,seam,end,mouth,temple]=atlas[id]
  const a=Math.abs(x),sign=Math.sign(x),d=a-cx,dy=y-cy
  if(part===4){
    coords.setXYZ(vertex,x-sign*cx,dy,sign)
    return
  }
  if(part!==0||y<chin-18||z> -46)return
  const nearEye=falloff(dy,6,26)
  const nearLips=falloff(y-lip,11,24)*falloff(x,22,42)
  // V seams correspond to physical nose, lip and eyelid rings. Gradually
  // return to the source UV on the temples, ears, hairline and underside.
  const slope=(base-eyeline)/(cy-nose)
  let v=y<nose?(y<lip?
    seam+(lip-y)*(end-seam)/(lip-chin):
    base+(nose-y)*(seam-base)/(nose-lip)):eyeline-dy*(dy>0?1.79:slope)
  const tilt=d>0?-.14:-.32
  const half=(width+4)*.5
  const eyeU=d<-11.5?(pupil-half)*a/(cx-11.5):d>11.5?
    pupil+half+(d-11.5)*(temple-half-pupil)/(68-cx-11.5):pupil+d*half/11.5
  const extra=opening*.5+1-ry*(dy>0?1.79:slope)
  const local=falloff(d,13,26)
  v+=local*(d*tilt*nearEye-extra*Math.tanh(dy/ry*1.4)*falloff(dy,5,27))
  let u=mix(a*temple/68,eyeU,nearEye)
  u=mix(u,a*mouth/(id===5?25:22.7),nearLips)
  // The lip seam rises towards the corners in the bind mesh.
  v+=nearLips*smooth(a,4,19)*[4.8,3,4.2,3.5,4,1.75][id]
  if((id===1||id===3)&&x<0){
    // The photographed fringe is replaced by the three-dimensional groom.
    // Keep the upper forehead on the clean source UV above the outer brow.
    if(dy>25&&a>10)u=mix(u,a*1.08,smooth(dy,25,45))
  }
  const radius=mix(62,37,smooth(dy,15,48))-7*smooth(chin+52-y,5,40)
  const forehead=(id===1||id===3)&&x<0?1.-smooth(dy,24,33):1.
  const fade=forehead*smooth(-z,76,104)*smooth(y,chin+3,chin+27)*
    falloff(a,radius-13,radius)*(1-smooth(dy,29,57))
  coords.setXYZ(vertex,(mid-sign*u)/1536,v/1024,fade)
}

export function faceUV(id,attributes){
  const {position,partId}=attributes
  const uv=new BufferAttribute(new Float32Array(position.count*3),3)
  const margin=new BufferAttribute(new Float32Array(position.count*3),3)
  attributes.lid=margin
  const [cx,cy,ry,,,,jaw]=heads[id]
  for(let i=0;i<position.count;i++){
    const x=position.getX(i)*1000,y=position.getY(i)*1000,z=position.getZ(i)*1000
    const tag=partId.getX(i)
    if(y<524){
      if(tag===0&&id%2===0&&y>458&&Math.abs(x)<128){
        const trim=smooth(Math.abs(x),54,80)*falloff(y-492,11,30)
        position.setX(i,x*(1-.27*trim)/1000)
        position.setY(i,(y-11*trim)/1000)
      }
      continue
    }
    // Fit the front layers of the original hairstyles to the brow. Preserve
    // the ponytail and braid behind the head, including their skin weights.
    if(tag===7){
      const fringe=smooth(-z,72,119)*falloff(x,30,77)*(1-smooth(y,693,781))
      if(id===4){
        position.setXYZ(i,(x+7*fringe)/1000,(y+43*fringe)/1000,(z+10*fringe)/1000)
      }
      if(id===0){
        const blend=smooth(-z,64,110)*falloff(x,33,78)*(1-smooth(y,732,777))
        position.setXYZ(i,x/1000,(y-11*blend)/1000,(z-9*blend)/1000)
      }
      continue
    }
    project(id,x,y,z,tag,uv,i)
    if(tag!==0&&tag!==4&&tag!==6)continue
    const front=smooth(-z,48,84)
    const lower=falloff(y-607,14,53)
    const shape=x*(1+front*lower*(jaw-1))
    const socket=Math.abs(x)-cx
    const open=falloff(socket,12,26)*falloff(y-cy,8,24)*front
    const temple=1.88*Math.tanh(socket*.14)*open*Math.sign(x)
    position.setX(i,(shape+temple)/1000)
    // Lift the canthus, and round the nearly horizontal lower edge of the lid.
    const curve=clamp(socket/12,-1,1)
    const bottom=1-smooth(y-cy,-3,.4)
    const lift=open*((y-cy)*.025+.32*curve+bottom*(curve*curve*1.17-.13))
    position.setY(i,(y+lift)/1000)
    // Store the final eyelid profile rather than the pre-fit aperture. Ignore
    // internal socket vertices behind the cornea.
    // Keep x/y continuous around the eye. Interpolating from zero can put
    // a second eyelid shadow on a cheek when the head turns.
    if(tag===0)margin.setXYZ(i,socket,y+lift-cy,z< -100&&y>641&&y<706?ry:0)
    if(tag===0){
      // Ease the corners of the lips, soften the bridge and retain cheek volume.
      const smile=falloff(y-heads[id][4],2,17)*falloff(x,1,22)*front
      const tip=falloff(y-635,4,28)*falloff(x,5,21)*front
      position.setY(i,(y+lift+smile*[1.67,.87,1.45,.92,1.33,.9][id])/1000)
      position.setZ(i,(z+tip*1.3)/1000)
    }
  }
  return uv
}

// Bind-pose coordinates are interpolated through the animated surface. The
// cornea, iris, pupil, limbal ring, tear film and catchlight rotate with gaze.
export const complexionShader=`
uniform sampler2D studentSheet;
uniform vec2 glance;
uniform float blink;
uniform vec3 tintSkin;
uniform float sheetGain;
uniform float coils;
uniform vec3 clothTint;
varying vec3 portrait;
varying vec3 lidPos;
vec3 lidTint(vec3 c,vec3 baseColor){
  if(lidPos.z<.01)return c;
  vec3 base=c;
  float u=clamp(lidPos.x/12.,-1.,1.);
  float a=lidPos.z*(1.-u*u*.66)+1.25*u+.3;
  float b=-lidPos.z+max(u,0.)*max(u,0.)*2.95;
  float seam=-2.27+2.31*u*u+1.1*u;
  a=mix(a,seam,blink);
  b=mix(b,seam,blink);
  float cover=1.-smoothstep(10.4,13.95,abs(lidPos.x));
  float lash=1.-smoothstep(.22,1.36,abs(lidPos.y-a));
  float fold=1.-smoothstep(.04,.91,abs(lidPos.y-a-2.16));
  float rim=1.-smoothstep(.02,1.04,abs(lidPos.y-b));
  float shadow=cover*(lash*.74+fold*.17+rim*.11);
  c=mix(c,baseColor*vec3(.99,.915,.915),cover*blink*(1.-smoothstep(3.,8.,abs(lidPos.y))));
  float lower=(1.-smoothstep(8.,19.,abs(lidPos.x)))*
    smoothstep(2.,5.,-lidPos.y)*(1.-smoothstep(9.,18.,-lidPos.y));
  c=mix(c,baseColor*vec3(1.055,.98,.96),.81*lower);
  return mix(base,c*(1.-shadow*vec3(.94,1.,.98)),smoothstep(1.6,3.8,lidPos.z));
}
vec3 studentEye(vec3 p){
  vec2 q=p.xy-glance;
  q.x+=.19*p.z;
  q.x*=1.14;
  float r=length(q);
  float angle=atan(q.y,q.x);
  float strands=sin(29.*angle+r*.8)*.10+sin(43.*angle-r*.56)*.08;
  vec3 iris=vec3(.075,.031,.014)*(.97+strands)*(.73+.27*cos(r*1.6));
  iris=mix(vec3(.005,.004,.004),iris,smoothstep(2.2,2.7,r)*(1.-smoothstep(4.6,5.45,r)));
  vec3 sclera=vec3(.44,.382,.35)*(.31+.69*(1.-smoothstep(3.,13.,length(p.xy))));
  vec3 c=mix(iris,sclera,smoothstep(5.29,5.94,r));
  float medial=-p.x*p.z;
  c=mix(c,vec3(.202,.087,.075),smoothstep(6.8,10.,medial));
  c*=.93-.49*smoothstep(-1.,4.,p.y);
  c*=1.-.43*smoothstep(8.,12.,abs(p.x));
  c+=vec3(.82,.95,1.)*(.65*(1.-smoothstep(.26,.84,length(q-vec2(1.6,2.0))))
       +.18*(1.-smoothstep(.15,.64,length(q-vec2(-2.65,.82)))));
  return c;
}`
export const tintShader=`
  #include <map_fragment>
  if(part<.5){
    vec3 baseColor=diffuseColor.rgb*tintSkin;
    vec3 albedo=texture2D(studentSheet,portrait.xy).rgb*vec3(1.,.966,.901)*sheetGain;
    diffuseColor.rgb=lidTint(mix(baseColor,albedo,portrait.z),baseColor);
  }else if(part<2.5){
    diffuseColor.rgb*=clothTint;
  }else if(abs(part-4.)<.5){
    diffuseColor.rgb=studentEye(portrait);
  }else if(part>6.5&&coils>.5){
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.008,.005,.004),.88);
  }else if(abs(part-5.5)<.99){
    discard;
  }
`
