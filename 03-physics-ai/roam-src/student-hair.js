import * as T from 'three'

// A small groom on top of the existing hair mesh. Guides are authored in
// millimetres in the same bind space as the face. Every strip has a 3D curve,
// tapered tip and its own melanin variation, so silhouettes survive rotation.
const templates=new Map()
const {lerp,clamp}=T.MathUtils
const {sin,cos,PI}=Math
const vec=(...p)=>new T.Vector3(...p)

function fibres(){
  const w=128,h=128,data=new Uint8Array(w*h*4)
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=4*(y*w+x),t=y/(h-1),u=x/(w-1)
    const q=u*117+.33*sin(4*u+8*t)+.41*sin(9*u-4*t)
    const grain=.53+.25*cos(q)+.13*cos(q*1.78)+.09*sin(q*.45)
    const edge=Math.min(u,1-u)
    const cover=clamp(edge*12,0,1)*clamp((1-t)*8,0,1)
    data[i]=data[i+1]=data[i+2]=Math.round(117+137*grain)
    data[i+3]=Math.round(255*clamp(cover*(.26+1.15*grain),0,1))
  }
  const map=new T.DataTexture(data,w,h)
  map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
  map.generateMipmaps=true;map.needsUpdate=true
  return map
}

let sharedMaterial
function hairMaterial(){
  if(sharedMaterial)return sharedMaterial
  const m=new T.MeshStandardMaterial({map:fibres(),vertexColors:true,
    roughness:.8,metalness:0,alphaTest:.32,alphaToCoverage:true,side:T.DoubleSide})
  m.name='发束'
  // Strand highlights follow the tangent of each lock instead of the camera.
  m.customProgramCacheKey=()=> 'csu_fibres'
  m.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec3 strand; varying vec3 strandView;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nstrandView=normalMatrix*strand;')
    shader.fragmentShader='varying vec3 strandView;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>',`
        vec3 eye=normalize(vViewPosition);
        vec3 H=normalize(eye+vec3(-.46,.83,.52));
        float d=dot(normalize(strandView),H);
        float sheen=pow(max(0.,1.-d*d),19.);
        outgoingLight*=.85+.46*sheen;
        outgoingLight+=diffuseColor.rgb*.15*sheen;
        #include <opaque_fragment>
      `)
  }
  sharedMaterial=m
  return m
}

function build(id){
  let seed=5043+171*id
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const wiggle=()=>rand()*2-1
  const xyz=[],normal=[],uv=[],color=[],tangents=[],indices=[]
  const base=new T.Color([0x301d1b,0x1f1a1b,0x43261d,0x31201a,0x241b1a,0x1e1412][id])
  const side=vec(),tangent=vec(),out=vec(),axis=vec(),point=vec()
  function ribbon(points,diameter,tone,soft=false){
    const start=xyz.length/3
    for(let j=0;j<points.length;j++){
      const p=points[j],t=j/(points.length-1)
      tangent.subVectors(points[Math.min(j+1,points.length-1)],points[Math.max(j-1,0)]).normalize()
      axis.set(p.x*1.23,Math.max(-24,p.y-684),p.z+16).normalize()
      side.crossVectors(axis,tangent).normalize()
      if(!side.lengthSq())side.set(1,0,0)
      out.crossVectors(tangent,side).normalize()
      const width=diameter*(.14+.86*Math.pow(sin(PI*(.18+.82*t)),.68))*(1-.76*t*t)
      const tint=tone*(.64+sin(t*PI)*.36+.07*t)
      for(const sign of [-1,1]){
        point.copy(p).addScaledVector(side,sign*width*.5)
        xyz.push(point.x/1000,(point.y-566)/1000,(point.z+7)/1000)
        normal.push(out.x+sign*.19*side.x,out.y+sign*.19*side.y,out.z+sign*.19*side.z)
        tangents.push(tangent.x,tangent.y,tangent.z)
        color.push(base.r*tint,base.g*tint,base.b*tint)
        uv.push(soft?(sign<0?.27:.73):(sign<0?0:1),t)
      }
      if(j>0){
        const a=start+2*j
        indices.push(a-2,a,a-1,a-1,a,a+1)
      }
    }
  }
  function strands(guide,n,width,scatter,steps=17){
    for(let j=0;j<n;j++){
      const fly=j%5===0,spread=(fly?1.55:1)*scatter
      const offset=wiggle()*spread
      const controls=guide.map(([x,y,z],k)=>{
        const end=k===guide.length-1
        return vec(x+offset+wiggle()*spread*.38,
          y+wiggle()*spread*(end?1.1:.55),z+wiggle()*spread*.49-(fly?1.5:0))
      })
      const curve=new T.CatmullRomCurve3(controls)
      ribbon(curve.getPoints(steps),fly?.28+rand()*.39:width*(.32+.70*rand()),.65+1.28*rand(),fly)
    }
  }

  if(id===0||id===2){
    // Pulled-back ponytail and shoulder-length hair share a loose part, but
    // the long side locks fall to different heights and at different depths.
    for(const s of [-1,1]){
      const long=id===2
      const start=long?-8:6
      // Soft, layered baby hairs in front of the solid hair line.
      for(let i=0;i<6;i++){
        const w=i/5
        strands([[start+6*s,757+16*w,-107],[s*(24+w*4),740+22*w,-119],
          [s*(49+6*w),723+13*w,-110],[s*(65+6*w),690+11*w,-98],
          [s*(68+7*w),656+27*w,-85+21*w]],7,2.2,4,16)
      }
      // Keep the part seated on the crown. Taper finer strands over the ears.
      for(let j=0;j<4;j++){
        const offset=5*j
        strands([[start+1*s,771,-88],[s*(27+offset),781-offset*.55,-83],
          [s*(56+offset*.36),750-offset,-85+offset*.8],
          [s*(77+offset*.15),702,-62+offset],[s*78,673,-25+offset]],9,4.9,3)
      }
      const sweep=long?11:0
      strands([[start,776,-86],[32*s,770,-108],[58*s,743,-106],
        [70*s,711,-94],[78*s,677,-75]],21,3.3,6.6)
      strands([[start,756,-97],[37*s,758,-117],[59*s,734,-109],[68*s,712,-87],
        [70*s,675,-70],[71*s,650,-65]],12,2.1,4.1)
      if(long){
        strands([[4*s,782,-77],[30*s,763,-111],[59*s,735,-126],
          [71*s,685,-107],[79*s,642,-95],[82*s,577,-69],[74*s,526,-45]],18,3.8,5.9,22)
      }
      strands([[start,777,-51],[start+16*s,768,-108],[42*s,738,-112-sweep],
        [63*s,704,-99-sweep],[72*s,668,-75-sweep],[75*s,622,-57-sweep]],21,5,6)
      strands([[start,781,-75],[start+8*s,755,-116],[37*s,728,-121],
        [56*s,692,-105],[64*s,658,-91],[62*s,629,-84],[68*s,599,-76]],14,long?2.4:.94,4.3)
      strands([[start-2*s,768,-95],[start+9*s,744,-120],
        [43*s,717,-117],[60*s,684,-102],[66*s,651,-97]],12,1.19,4)
      strands([[start,776,-58],[35*s,769,-74],[70*s,743,-60],
        [83*s,695,-29],[84*s,657,-16]],7,5,3)
      if(long){
        strands([[34*s,750,-96],[72*s,705,-91],[84*s,653,-64],
          [87*s,575,-37],[79*s,509,-1],[82*s,482,21]],12,5,3.6,16)
        strands([[61*s,728,-55],[87*s,654,-40],[86*s,602,4],[90*s,529,52]],10,1.7,4.5,14)
      }else{
        strands([[61*s,717,-84],[68*s,690,-85],[72*s,646,-65],[72*s,615,-62]],8,1.2,2.6)
        strands([[9*s,774,11],[18*s,764,95],[23*s,684,150],[32*s,513,130],[19*s,429,127]],7,3,4)
      }
    }
    if(id===0)strands([[19,758,-107],[27,737,-124],[41,718,-115],[55,698,-109]],7,.67,5.5)
  }
  if(id===1){
    // A high, swept fringe. Stagger the roots across the part and pull the
    // tips back into the temples rather than letting them hang vertically.
    for(let i=0;i<12;i++){
      const w=i/11
      strands([[-29+7*w,742+37*w,-105],[-20+14*w,758+32*w,-133+w*32],
        [12+18*w,749+44*w,-138+w*37],[52+10*w,738+32*w,-121+w*34],
        [76+6*w,722+20*w,-87+w*31],[81,701+8*w,-56+w*19]],9,4.6,5.8,18)
      strands([[-21,747+32*w,-104],[-43,754+23*w,-114+w*21],
        [-66,738+18*w,-103+w*23],[-78,713+11*w,-80+w*20],[-78,684+20*w,-50]],5,4.4,4.6)
    }
    for(let j=0;j<8;j++){
      const a=j/7
      strands([[-24+6*a,751+6*a,-108],[-33-13*a,752+5*a,-123],
        [-33-24*a,734+8*a,-130+15*a],[-38-29*a,721+a*7,-122+27*a],
        [-51-23*a,705+a*11,-111+25*a]],6,1.55,5.4,19)
      strands([[-22,748+5*a,-114],[-5,754+10*a,-133],
        [31+11*a,739+11*a,-127],[51+15*a,715+23*a,-120+8*a],[61+12*a,690+19*a,-92+13*a]],5,2.4,5.2,20)
    }
    strands([[-22,753,-124],[-9,745,-132],[19,731,-132],[41,708,-124]],4,.9,4)
    for(let i=0;i<8;i++){
      const v=i/7
      strands([[-24,762,-108],[-19+16*v,749+11*v,-131],
        [8+8*v,751-11*v,-138],[32+9*v,747-19*v,-132],
        [53+6*v,736-27*v,-110]],7,3.8-v,3.9,20)
      strands([[-33,773,-97],[-48,757,-120],[-48-12*v,733,-117],
        [-60-8*v,716+9*v,-106],[-73,699+11*v,-76]],6,3.15,4.7,18)
    }
  }
  if(id===3){
    for(let i=0;i<11;i++){
      const w=i/10
      strands([[44-22*w,768+25*w,-77],[28-26*w,761+23*w,-130+w*23],
        [-4-33*w,745+28*w,-149+w*26],[-33-28*w,733+20*w,-141+w*28],
        [-53-20*w,714+19*w,-121+w*19],[-65-14*w,698+11*w,-82]],9,4.3,6.3,20)
      strands([[22+11*w,770+19*w,-92],[38+13*w,753+19*w,-133+w*31],
        [62+10*w,739+11*w,-111+w*25],[68+10*w,710,-107+w*13],[72,691,-81]],6,4.6,6)
    }
    for(let j=0;j<7;j++){
      const x=42-j*11,y=714+9*wiggle()
      strands([[x,761,-108],[x+6,742,-136],[x-4,723,-144],
        [x-11,y,-142],[x-23,y-7,-127]],9,3.5,6)
    }
  }
  if(id===1||id===3){
    for(const s of [-1,1]){
      strands([[23*s,785,-55],[57*s,765,-93],[79*s,733,-72],
        [81*s,701,-53],[80*s,671,-43]],16,3.5,4.5)
      strands([[24*s,784,-15],[60*s,776,-25],[81*s,727,-27],[83*s,695,-22]],10,4,4)
    }
  }
  if(id===4){
    for(let j=0;j<13;j++){
      const a=j/12,x=40*a
      strands([[-43,762,-73],[-31,782-26*a,-104],
        [4-x*.25,749+17*a,-137],[36+x*.11,726+22*a,-139],
        [58+11*a,689+23*a,-126],[71+9*a,642+44*a,-99],
        [65+19*a,586+32*a,-73]],8,5.2,5.6,22)
      strands([[-29,757,-89],[-51,748+12*a,-103],[-66,711,-112],
        [-76,663,-98],[-83,623,-74],[-75,595,-46]],6,4,4.4,20)
    }
    // Cover the original braid's straight diagonal seam using a layered wave.
    for(let j=0;j<=9;j++){
      const f=j/9
      strands([[-34,759,-106],[-25,752+f*11,-130],
        [7,723+f*28,-141],[38,705+f*22,-138],
        [57,687+f*12,-126],[67,648+f*16,-110],[71,606+f*14,-77]],10,4.2,3.1,22)
    }
    strands([[-26,750,-131],[11,716,-141],[39,700,-135],[60,665,-119],[59,635,-94]],7,.91,4.1,24)
  }
  if(id===5){
    // Follow the measured skull sections under the coiled crop. The shorter
    // temple fade and nape get their own rim, leaving the ears unobstructed.
    const rings=[
      [559,43,54,-22],[595,56,70,-20],[635,69,81,-21],[675,78,100,-24],
      [709,83,108,-25],[735,84,106,-23],[758,81,98,-20],
      [778,73,86,-18],[790,61,69,-16],[800,44,55,-14],
      [806,31,37,-14],[810,18,24,-14],[812,.4,.6,-14]
    ]
    function edge(angle){
      const a=Math.abs(Math.atan2(sin(angle),cos(angle)))
      return 727+4.5*sin(3*a)-46*T.MathUtils.smoothstep(a,.51,1.01)
        -29*Math.exp(-((a-1.23)**2)/.013)+6*Math.exp(-((a-1.54)**2)/.018)
        -97*T.MathUtils.smoothstep(a,1.78,2.61)
    }
    function surface(angle,t){
      const h=edge(angle),y=lerp(h,812,t)
      const j=Math.max(1,rings.findIndex(r=>r[0]>=y))
      const A=rings[j-1],B=rings[j]
      const blend=(y-A[0])/(B[0]-A[0])
      const r=k=>lerp(A[k],B[k],blend)
      const fade=.91+.09*T.MathUtils.smoothstep(t,0,.42)
      return vec(r(1)*sin(angle)*fade,y,r(3)-r(2)*cos(angle)*fade)
    }
    const count=92
    for(let j=0;j<=24;j++)for(let k=0;k<count;k++){
      const angle=2*PI*k/count,t=j/24
      const p=surface(angle,t)
      const n=vec(p.x*1.3,p.y-684,p.z+17).normalize()
      p.addScaledVector(n,wiggle()*1.2)
      xyz.push(p.x/1000,(p.y-566)/1000,(p.z+7)/1000)
      normal.push(n.x,n.y,n.z)
      tangents.push(cos(angle),0,sin(angle))
      const tint=rand()*.86+.23
      color.push(base.r*tint,base.g*tint,base.b*tint)
      uv.push(.465,.34)
      if(j>0){
        const a=count*(j-1)+k,b=count*(j-1)+(k+1)%count
        indices.push(a,a+count,b,b,a+count,b+count)
      }
    }
    const a=vec(),b=vec(),n=vec()
    for(let j=0;j<2270;j++){
      const angle=rand()*2*PI,t=j<220?.02*rand():rand(),p=surface(angle,t)
      n.set(p.x*1.25,p.y-681,p.z+15).normalize()
      a.crossVectors(n,vec(0,1,0)).normalize()
      b.crossVectors(a,n).normalize()
      const r=(2.7+rand()*3.2)*(.6+.4*T.MathUtils.smoothstep(t,0,.24)),phi=rand()*PI*2
      const pts=[]
      for(let k=0;k<=6;k++){
        const v=phi+k*1.05
        pts.push(p.clone().addScaledVector(a,r*cos(v)).addScaledVector(b,r*sin(v))
          .addScaledVector(n,-1.7+k*r*.265))
      }
      ribbon(pts,2.5+rand()*2.9,.54+rand()*1.16,true)
    }
  }
  const geo=new T.BufferGeometry()
  for(const [name,array] of [['position',xyz],['normal',normal],['color',color],['uv',uv],['strand',tangents]]){
    geo.setAttribute(name,new T.Float32BufferAttribute(array,name==='uv'?2:3))
  }
  geo.setIndex(indices)
  return geo
}

export function hairFor(index){
  if(!templates.has(index))templates.set(index,build(index))
  const mesh=new T.Mesh(templates.get(index),hairMaterial())
  mesh.name='额发与鬓角'
  mesh.receiveShadow=true
  return mesh
}
