import {atelier,clamp,fit,group,palette,shade,tone,vec,TAU} from './figureTools.js'
const exp=Math.exp,abs=Math.abs
const bell=(a,w)=>exp(-((a/w)**2))
const cheeks=[0xd9796c,0xb56751,0xd47b6b,0xc9775d,0xe18166,0x784331]
const complexions=[0xffd2b4,0xeeb08b,0xffd9be,0xf5c3a2,0xffc9a5,0x884e35]
const irisTones=[0x784331,0x4d352c,0x83543d,0x3b444a,0x7d522c,0x634232]
const hairTones=[0x2b1d23,0x211d24,0x593032,0x292538,0x4a2720,0x201a19]
export function sculptHead(root,id,seated){
 const girl=id%2===0,skin=complexions[id],hair=hairTones[id],blush=tone(cheeks[id]),R=palette(394+id)
 const width=[.995,1.04,.978,1.02,1.01,1.035][id],jaw=girl?.89:1
 const head=group(root,'head',0,seated?1.613:1.598,seated?.046:0)
 const form=atelier(head,'面部 · 颌骨、鼻梁、颧骨和耳廓','skin')
 const line=atelier(head,'眉骨、唇线、耳饰','skin')
 const eyeLine=[-.003,-.006,-.001,-.006,0,-.004][id]
 const eyeRig=group(head,'eyelids',0,eyeLine,0)
 const eyes=atelier(eyeRig,'虹膜、瞳孔和眼睑','iris')
 const locks=group(head,'hair')
 const mane=atelier(locks,'发冠与分束','strand')
 const accessory=atelier(head,'镜架与发饰','trim')
 const frame=[
  [-.123,.003,.006,-.055],[-.119,.024,.032,-.045],[-.107,.049*jaw,.057,-.029],
  [-.088,.074*jaw,.079,-.009],[-.059,.088*jaw,.096,.003],[-.026,.097,.106,.008],
  [.002,.099,.109,.010],[.033,.101,.111,.011],[.070,.098,.107,.012],
  [.098,.087,.094,.014],[.122,.065,.068,.018],[.136,.036,.040,.016],[.141,.002,.002,.015]]
 function sculpt(x,y){
  const ax=abs(x)
  const eyes=bell(ax-.042,.029)*bell(y-eyeLine,.019)
  const cheek=bell(ax-.048,.027)*bell(y+.032,.024)
  const nose=bell(x,.0115)*bell(y+.013,.041)*.012+bell(x,.0135)*bell(y+.038,.0115)*(girl?.015:.019)+
   bell(ax-.011,.006)*bell(y+.043,.006)*.005
  const lip=bell(x,.033)*bell(y+.068,.019)*.009
  return .0063*eyes-.0058*cheek-nose-lip-.008*bell(x,.030)*bell(y+.101,.013)-.004*bell(ax-.045,.04)*bell(y-.025,.015)
 }
 function front(x,y){
  const [,w,d,z]=fit(frame,y)
  const c=Math.sqrt(Math.max(.001,1-(x/(w*width))**2))
  return z-d*c+sculpt(x,y)*c
 }
 form.grid(88,85,(u,t)=>{
  const y=-.123+.264*t,[,w,d,z]=fit(frame,y),a=TAU*u,s=Math.sin(a),q=Math.cos(a)
  const x=w*s*width,ax=abs(x),front=Math.max(q,0)
  const point=vec(x,y,z-d*q+front*sculpt(x,y))
  const skinTone=tone(skin)
  const high=bell(ax-.058,.026)*bell(y+.032,.018)*.43+bell(x,.021)*bell(y+.039,.014)*.29
  const shadow=.10*bell(ax-.04,.025)*bell(y-eyeLine-.012,.012)+.125*bell(y+.05,.006)*bell(x,.013)
  skinTone.lerp(blush,high*front).multiplyScalar(.82+.18*front-shadow-.15*clamp((-y-.091)*28))
  return [point,skinTone]
 },true)
 for(const side of [-1,1]){
  const sx=side*width
  form.oval(skin,.097*sx,-.021,.004,.0155,.030,.019,.1*side,0,0,19)
  form.oval(cheeks[id],.103*sx,-.021,-.004,.010,.019,.012)
  line.sweep(shade(skin,.95),[[.098*sx,-.04,-.007],[.108*sx,-.016,-.012],[.105*sx,.001,-.009],[.097*sx,-.005,-.013]],.0032)
  if(girl){
   accessory.oval(0xdbac66,.103*sx,-.045,-.004,.0044,.0044,.0044)
   accessory.oval(0xfff4d5,.103*sx,-.051,-.006,.0034,.0056,.0034)
  }
  const span=girl?.0238:.022,half=girl?.0115:.0098
  const centerX=(.0405+(id===4?.002:0))*sx
  const ux=t=>centerX+side*t*span
  const lids=(t,upper)=>eyeLine+.0021*t+(upper?half:-half*.66)*Math.pow(Math.max(.0001,1-t*t),.7)
  const cornea=(x,y,t)=>front(x,y)-.00145-.0036*(1-t*t)*bell(y-eyeLine,.014)
  eyes.grid(36,9,(u,v)=>{
   const t=u*2-1,x=ux(t),y=lids(t,false)*(1-v)+lids(t,true)*v
   return [vec(x,y-eyeLine,cornea(x,y,t)),shade(0xfff7ed,.98-.25*v**3-.15*t*t)]
  })
  // The iris conforms to the socket and is clipped by both lids.
  const iris=girl?.01145:.0101
  eyes.grid(32,20,(u,v)=>{
   const t=2*u-1,x=centerX+iris*t*.95-side*.0014,y0=eyeLine+.0017
   const ht=iris*Math.sqrt(Math.max(.0001,1-t*t)),local=(x-centerX)*side/span
   const low=Math.max(lids(local,false),y0-ht),high=Math.min(lids(local,true),y0+ht)
   const y=low+(high-low)*v,r=Math.hypot(t,(y-y0)/iris)
   const c=tone(irisTones[id]).multiplyScalar((.50+(.88-v)*1.45)*(.89+.16*R()))
   if(r<.51)c.setHex(0x1d1820)
   else if(r>.84)c.lerp(tone(0x1a1520),clamp((r-.84)*6))
   return [vec(x,y-eyeLine,cornea(x,y,local)-.00053),c]
  })
  for(const [rx,ry,r] of [[.0031,.0055,.00275],[-.004,-.0029,.00125]]){
   const x=centerX+rx,y=eyeLine+ry
   eyes.oval(0xfffced,x,y-eyeLine,cornea(x,y,rx/span)-.00135,r,r,.0013,0,0,0,9)
  }
  for(const top of [false,true]){
   const pts=[]
   for(let k=0;k<=12;k++){
    const t=k/6-1,x=ux(t),y=lids(t,top)
    pts.push([x,y-eyeLine,cornea(x,y,t)-.00095])
   }
   if(top)pts.push([ux(1.18),.0045,front(ux(1.18),eyeLine+.0045)-.0013])
   eyes.sweep(top?0x362128:0x925f51,pts,t=>(top?(girl?.00165:.00134):.00073)*(.22+Math.sin(Math.PI*t)**.58),{steps:20})
  }
  const brow=[],crease=[]
  for(let j=0;j<=12;j++){
   const t=j/6-1,x=ux(t*1.18),y=eyeLine+(girl?.026:.024)+.003*t+.0046*(1-t*t)
   brow.push([x,y,front(x,y)-.0018])
   const yy=lids(t,true)+.0041
   crease.push([ux(t),yy,front(ux(t),yy)-.0008])
  }
  line.sweep(hair,brow,t=>(girl?.0027:.0037)*(.13+Math.pow(Math.sin(Math.PI*t),.57))*(1.23-.56*t),{steps:18})
  line.sweep(0xc2826d,crease,t=>.00078*Math.sin(t*Math.PI),{steps:16})
  const x=.0082*side,y=-.045
  line.oval(0x905646,x,y,front(x,y)-.0002,.0037,.0013,.0012,-side*.19)
  if([2,3,5].includes(id)){
   const metal=id===2?0xb58152:id===5?0x71543b:0x252538
   const ring=[]
   for(let i=0;i<=40;i++){
    const a=TAU*i/40,px=Math.cos(a),py=Math.sin(a)
    const X=.0435*side+Math.sign(px)*Math.pow(abs(px),id===5?.65:.94)*.0368
    ring.push([X,eyeLine-.002+.030*Math.sign(py)*Math.pow(abs(py),id===5?.69:.96),-.126+.012*(X/.09)**2])
   }
   accessory.sweep(metal,ring,id===3?.00245:.0016,{steps:48,sides:7})
   accessory.sweep(metal,[[.079*side,.004,-.116],[.093*side,.004,-.108],[.103*side,.002,-.033],[.10*side,-.005,.016]],.0021)
   accessory.oval(0xeac784,side*.080,.004,-.118,.0038,.0024,.0021)
  }
 }
 if([2,3,5].includes(id))accessory.sweep(0x765845,[[-.010,.008,-.126],[0,.011,-.129],[.010,.008,-.126]],.0018)
 const smile=t=>-.071+(girl?.0045:.0034)*t*t+.0008*Math.cos(t*TAU)
 for(const upper of [false,true]){
  line.grid(34,5,(u,v)=>{
   const t=u*2-1,x=t*(girl?.025:.027),s=1-t*t
   const y=smile(t)+v*s*(upper?.004+.0019*bell(abs(t)-.33,.19):-.0061)
   return [vec(x,y,front(x,y)-.0011-.0016*s*Math.sin(v*Math.PI)),shade(upper?(girl?0xb44f51:0x9f5148):(girl?0xe68279:0xc77561),.88+.21*v)]
  })
 }
 const lip=Array.from({length:15},(_,k)=>{
  const t=k/7-1,x=t*(girl?.025:.027),y=smile(t)
  return [x,y,front(x,y)-.0022]
 })
 line.sweep(0x773637,lip,t=>.00092*(.1+Math.sin(Math.PI*t)),{steps:20})
 form.finish();line.finish();eyes.finish()
 // Layered elliptical hair ribbons. Root, ridge and tip have different width and tint.
 function lock(path,size,scale=1,lean=.46){
  const c=shade(hair,scale)
  mane.sweep(c,path,t=>size*(.046+.95*Math.pow(Math.sin((t*.78+.15)*Math.PI),.49))*(1-.977*t**3),{
   steps:16,sides:10,axis:[0,0,1],aspect:lean,
   paint:(p,t,u)=>p.multiplyScalar((.65+.32*t+.39*bell(t-.34,.17))*(.75+.21*Math.cos(u*TAU*3)+.32*bell(u-.5,.17)))})
 }
 mane.grid(54,21,(u,v)=>{
  const a=u*TAU,front=Math.cos(a),edge=1.74-.56*front+.32*(1-Math.max(0,front))
  const b=.002+v*edge
  return [vec(.109*width*Math.sin(b)*Math.sin(a),.018+.139*Math.cos(b),.015-.124*Math.sin(b)*front),shade(hair,.67+.20*Math.sin(13*a)+.22*(1-v))]
 },true)
 for(let i=0;i<24;i++){
  const phi=.82+(TAU-1.64)*i/23,dx=Math.sin(phi),dz=-Math.cos(phi)
  const a=(id===0||id===4)?.021:-.064
  const tail=(id===2?-.189:a)-R()*.039
  const skew=R()*.03-.015
  lock([[dx*.02,.145,dz*.025+.012],[dx*.089,.098,dz*.098+.017],[dx*.105,.035,dz*.121+.018],[dx*.096+skew,tail,dz*.096+.037]],.018+R()*.012,.77+R()*.57,.68)
 }
 const split=[-.022,.027,-.043,.016,-.01,-.032][id]
 for(const side of [-1,1]){
  const fringe=[.046,.070,.052,.035,.064,.060][id]
  const count=side*split>0?7:10
  for(let k=0;k<count;k++){
   const f=k/(count-1),ex=side*(.012+f*.094),ey=fringe+.017*Math.sin(f*4.6)-f**4*.075+.019*(R()-.5)
   const tip=-.111+.057*f**2
   const path=[[split+.01*side,.126+.017*R(),-.008],[split*.85+ex*.39,.135+R()*.011,-.062],[ex*.83+split*.37,.105-.017*f,-.103+.023*f*f],[ex,ey,tip]]
   if(id===1||id===5){path[1][1]+=.022;path[2][0]+=.014;path[3][0]+=.01;path[3][1]+=.013*R()}
   lock(path,.014+R()*.008,.9+R()*.56,.47)
   if(k%2===0){
    const strand=path.map(([x,y,z],j)=>[x+.003*side,y-.001,z-(j===2?.009:.002)])
    mane.sweep(shade(hair,1.87),strand,t=>.00068*Math.sin(Math.PI*t),{steps:17,sides:4})
   }
  }
  for(let k=0;k<4;k++){
   const x=side*(.093+.003*k)
   lock([[x*.7,.105,-.065],[x,.057,-.056],[x+.004*side,.003,-.046],[x*.93,(girl?-.081:-.026)+.012*k,-.051+.006*k]],.012-.0011*k,1.1+.1*k)
  }
 }
 if(id===0){
  const tail=group(locks,'ponytail',0,.113,.112),bundle=atelier(tail,'丝带和马尾','strand')
  bundle.oval(0x782e32,0,.008,.016,.045,.03,.043)
  for(let i=0;i<12;i++){
   const a=i*TAU/12
   bundle.sweep(shade(hair,.9+.45*R()),[[0,0,0],[.029*Math.sin(a),.043,.063],[.046*Math.sin(a),-.023,.118+.035*Math.cos(a)],[.038*Math.sin(a)+.014,-.146,.118+.029*Math.cos(a)],[.045+.019*Math.sin(a),-.233+.049*R(),.102]],t=>.022*(1-t**3)+.001,{steps:23,sides:8})
  }
  bundle.finish()
 }else if(id===4){
  for(const side of [-1,1]){
   mane.oval(hair,side*.092,.123,.061,.057,.052,.054,0,0,0,24)
   for(let j=0;j<9;j++){
    const a=j*.65
    lock([[side*.086,.09,.031],[side*(.093+.049*Math.cos(a)),.138,.067+.048*Math.sin(a)],[side*.09,.174,.056],[side*.066,.142,.061]],.011,1.+j*.046)
   }
   accessory.sweep(0xf0af55,[[side*.061,.106,.026],[side*.101,.105,.007],[side*.131,.107,.052]],.004)
  }
 }else if(id===2){
  for(const side of [-1,1])for(let j=0;j<10;j++)lock([[side*.08,.086,-.011],[side*.108,-.016,.01-j*.006],[side*.113,-.108,.032-j*.005],[side*(.077+.025*R()),-.186+.037*R(),.068-j*.008]],.019,1+.12*(j%3))
 }
 if(girl)for(const t of [0,.008])accessory.sweep(0xe1ad5d,[[.076,.074+t,-.093],[.089,.061+t,-.079],[.098,.054+t,-.06]],.0022)
 mane.finish();accessory.finish()
 return head
}
export const skinColor=id=>complexions[id]
