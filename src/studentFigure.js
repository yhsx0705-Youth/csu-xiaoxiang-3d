import * as T from 'three'
import {atelier,clamp,group,palette,shade,tone,vec,TAU} from './figureTools.js'
import {sculptHead,skinColor} from './studentFace.js'

const uniforms=[
 [0xa93446,0xfff0d8,0x29334c,0x35425a,0xe8ae66],
 [0x136b6c,0x203e48,0x242f40,0xce852e,0xf9ae4b],
 [0x866a91,0xad8db0,0x46405d,0x9d5c41,0xe9b676],
 [0x334e86,0x263356,0x938572,0x455147,0xe4bd73],
 [0xcf5826,0x913d28,0x263550,0x435762,0xfcdd9a],
 [0x345647,0x283e36,0x41393c,0x73402d,0xd1a16b]
]
const cached=new Map()
const cream=0xfff3e0,black=0x25252b,rubber=0xe1dbca
const shape=(color,contrast=1)=>shade(color,contrast)
const fold=(a,t,y,col)=>{
 const lines=Math.cos(a*8+y*3.4)*.007+Math.sin(5*a-y*1.32)*.013
 const slack=Math.sin(a*4.2+y*44)*.018*Math.exp(-((t-.24)**2)*18)
 const rim=.5+.5*Math.cos(a)
 col.multiplyScalar(.78+rim*.19+slack*3+lines*1.68)
 return lines+slack
}
function hand(parent,skin,side,riding){
 const palm=group(parent,'hand'+side)
 const f=atelier(palm,'手腕、拇指和四指','skin')
 if(riding){
  f.oval(skin,0,0,0,.049,.036,.043)
  for(let k=0;k<4;k++){
   const x=(k-1.5)*.019
   f.sweep(skin,[[x,.014,-.005],[x,.022,-.026],[x,.008,-.046],[x,-.016,-.042],[x,-.025,-.024]],t=>.0102-.0024*t,{steps:11})
  }
  f.sweep(skin,[[0,0,.008],[-side*.026,-.024,.008],[-side*.043,-.027,-.014]],.013)
 }else{
  f.lathe(skin,[[-.094,.012,.016,-.011],[-.086,.022,.036,-.013],[-.056,.024,.042,-.009],[-.028,.025,.033,-.003],[0,.025,.029,0],[.014,.026,.029,0]],22)
  for(let k=0;k<4;k++){
   const len=[.078,.088,.082,.067][k],z=(k-1.5)*.0185-.01
   f.sweep(shade(skin,1-.02*k),[[0,-.068,z],[-.003*side,-.077-len*.28,z-.003],[-.010*side,-.073-len*.67,z-.006],[-.018*side,-.072-len*.92,z-.006]],t=>(.0109-.003*t)*(k===3?.90:1),{steps:11,sides:8})
   f.oval(skin,-.018*side,-.072-len*.92,z-.006,.0078,.008,.0076)
   f.oval(0xf0b998,-.013*side,-.063-len*.92,z-.006,.004,.008,.0049)
  }
  f.sweep(skin,[[0,-.028,-.022],[-side*.01,-.045,-.043],[-side*.021,-.061,-.058],[-side*.024,-.084,-.064]],t=>.019-.008*t,{sides:9})
  f.oval(skin,-side*.024,-.084,-.064,.011,.012,.011)
 }
 f.finish()
}
function trainers(parent,id,side){
 const [coat,,pants]=uniforms[id]
 const f=atelier(parent,'拼色运动鞋 · 鞋带、鞋舌和橡胶外底')
 const last=(a,t,y,c)=>{
  const toe=Math.max(Math.cos(a),0)
  c.multiplyScalar(.84+t*.16)
  return -.093*Math.cos(a*2+.25*side)+toe*toe*.03
 }
 f.lathe(black,[[-.105,.043,.117,-.046],[-.101,.055,.143,-.047],[-.083,.058,.141,-.045]],30,3,last)
 f.lathe(rubber,[[-.093,.057,.139,-.046],[-.073,.059,.144,-.046],[-.059,.059,.141,-.045],[-.052,.052,.121,-.039]],32,3,last)
 f.lathe(cream,[[-.063,.058,.139,-.043],[-.044,.058,.131,-.04],[-.025,.053,.091,-.006],[.025,.046,.065,.012],[.04,.039,.058,.014]],29,3,last)
 for(const s of [-1,1]){
  f.sweep(coat,[[s*.053,-.046,-.102],[s*.057,-.027,-.061],[s*.055,-.003,.015],[s*.042,.015,.068]],.009,{aspect:.57,axis:[1,0,0]})
  f.sweep(shade(pants,.87),[[s*.056,-.066,-.12],[s*.06,-.063,-.057],[s*.055,-.060,.047]],.0031)
 }
 f.box(coat,0,.011,.073,.065,.057,.014,.005,.18)
 for(let i=0;i<5;i++)for(const s of [-1,1]){
  const y=-.035+i*.012,z=-.124+i*.017
  f.sweep(0xfaf8ec,[[-s*.034,y-.003,z],[0,y+.005,z-.007],[s*.034,y+.006,z+.012]],.00265,{steps:6,sides:5})
 }
 f.finish()
}
function jacket(root,id,seated){
 const [coat,accent,pants,bag,trim]=uniforms[id],girl=id%2===0
 const body=group(root,'body',0,seated?.044:0,seated?.313:0)
 if(seated)body.rotation.x=-.169
 const skin=skinColor(id),t=atelier(body,'衣身 · 织物、罗纹、接缝与胸袋')
 const q=atelier(body,'颈部和锁骨','skin')
 const chest=girl?.166:.191,waist=girl?.136:.161
 q.lathe(skin,[[1.288,.097,.077,-.016],[1.367,.074,.065,-.01],[1.404,.052,.058,0],[1.468,.048,.053,.002],[1.515,.058,.067,.005]],28,4,(a,t,y,c)=>{
  c.multiplyScalar(.90-.23*t*t);return .014*Math.sin(a*4)
 })
 q.finish()
 const bulk=id===3?.016:id===1?.012:.003
 const rows=[[.861,waist+.017,.108,0],[.881,waist+.037,.123,0],[.944,waist+.038,.126,-.001],[1.007,waist+.013+bulk,.111+bulk,0],[1.087,waist+.012+bulk,.107+bulk,.003],[1.18,chest+.007+bulk,.125+bulk,-.003],[1.266,chest+.017,.123+bulk,-.009],[1.318,chest+.022,.107+bulk,.001],[1.356,chest-.016,.09,.007],[1.395,.074,.068,.009]]
 t.lathe(coat,rows,45,4,fold)
 t.lathe(id===0?coat:accent,[[.851,waist+.025,.114],[.858,waist+.036,.125],[.885,waist+.035,.126],[.9,waist+.039,.129]],34,3,(a,t,y,c)=>{
  c.multiplyScalar(.76+.22*Math.cos(56*a));return .003*Math.cos(a*48)})
 for(let k=0;k<(id===0?2:1);k++){
  const y=.862+k*.016
  t.lathe(id===0||id===4?cream:shape(accent,1.3),[[y,waist+.038,.128],[y+.005,waist+.038,.128]],40,1)
 }
 // A short placket follows the garment surface so it bends with the torso.
 const seam=[[0,.888,-.131],[0,.95,-.133],[0,1.03,-.12-bulk],[0,1.095,-.118-bulk],[0,1.185,-.137-bulk],[0,1.277,-.142-bulk],[0,1.343,-.101-bulk],[0,1.382,-.073]]
 t.sweep(id===0||id===2?shape(coat,.59):black,seam,.0065,{aspect:.64})
 const piping=id===0?cream:trim
 for(let s of [-1,1]){
  t.sweep(id===1||id===5?shape(coat,1.35):piping,seam.map(([x,y,z])=>[x+.0089*s,y,z]),.00175)
  t.sweep(shape(coat,.67),[[s*.148,.916,-.073],[s*.12,.965,-.092],[s*.079,1.037,-.108-bulk]],.009,{aspect:.66})
  t.sweep(piping,[[s*.154,.915,-.076],[s*.125,.969,-.096],[s*.082,1.039,-.11-bulk]],.0025)
  t.sweep(shape(coat,.72),[[s*(waist+.02),1.029,.005],[s*(chest+.007),1.185,.004],[s*(chest+.021),1.295,.009]],.0026)
 }
 if(id===0||id===2)for(let j=0;j<6;j++){
  const [,y,z]=seam[j]
  t.oval(0xe3bf87,0,y+.024,z-.005,.0064,.0064,.0034)
  t.oval(cream,0,y+.024,z-.0082,.0048,.0048,.0017)
 }
 if(id===1||id===3){
  t.oval(accent,0,1.334,.114,.189,.092,.091,0,.19,0,23)
  t.sweep(shape(coat,.78),[[-.109,1.38,-.077],[-.173,1.401,.052],[0,1.411,.192],[.173,1.401,.052],[.109,1.38,-.077]],.025,{sides:10})
 }
 t.lathe(cream,[[1.34,.093,.091,-.005],[1.382,.077,.074,0],[1.403,.062,.064,.001]],32,4)
 if(id===5||id===2){
  for(const s of [-1,1]){
   t.box(id===5?accent:shape(coat,1.25),s*.071,1.339,-.083,.082,.103,.024,.006,.46,0,s*.48)
   if(id===5){
    t.box(shape(coat,1.09),s*.095,1.193,-.116,.078,.092,.017,.008,0,-s*.39)
    t.box(accent,s*.095,1.232,-.124,.084,.025,.019,.006,0,-s*.39)
    t.oval(trim,s*.095,1.227,-.135,.005,.005,.005)
   }
  }
 }else{
  t.lathe(accent,[[1.34,.117,.101,0],[1.38,.101,.088,0],[1.403,.086,.082,0],[1.411,.076,.072,0]],36,3)
  t.lathe(id===0||id===4?cream:trim,[[1.389,.099,.089],[1.395,.095,.088]],36,1)
 }
 const pack=atelier(body,'双肩包 · 拉链、侧袋和压线')
 for(const s of [-1,1]){
  const strap=[[s*.136,.981,.144],[s*.17,1.087,.021],[s*.136,1.235,-.11-bulk],[s*.13,1.348,-.067],[s*.122,1.37,.016],[s*.123,1.333,.11],[s*.11,1.27,.157]]
  pack.sweep(bag,strap,.022,{aspect:.49,sides:10})
  for(const side of [-1,1])pack.sweep(shade(bag,1.64),strap.map(([x,y,z])=>[x+side*.013,y,z-.006]),.0013,{sides:4})
  pack.box(0x484441,s*.136,1.208,-.112-bulk,.039,.037,.012,.004,0,-s*.36)
  pack.box(trim,s*.135,1.208,-.119-bulk,.023,.006,.009,.002,0,-s*.36)
 }
 pack.box(shade(bag,.63),0,1.119,.172,.30,.393,.156,.057,-.055)
 pack.box(bag,0,1.12,.195,.292,.384,.145,.056,-.03)
 pack.box(shade(bag,.67),0,1.056,.258,.256,.18,.064,.031)
 pack.box(bag,0,1.05,.269,.245,.158,.064,.031)
 pack.box(shade(bag,1.4),0,1.10,.299,.198,.009,.009,.004)
 pack.box(0xb87243,0,1.236,.27,.082,.052,.01,.004)
 pack.box(cream,0,1.239,.278,.047,.008,.006,.002)
 pack.sweep(shade(bag,.65),[[-.048,1.297,.177],[-.037,1.341,.177],[.037,1.341,.177],[.048,1.297,.177]],.010)
 for(const s of [-1,1]){
  pack.sweep(shade(bag,1.43),[[s*.146,.985,.215],[s*.146,1.208,.215],[s*.128,1.291,.213],[s*.045,1.312,.20]],.0035)
  pack.box(trim,s*.113,1.261,.239,.012,.046,.008,.003,0,0,s*.18)
 }
 pack.box(0xbecbd0,.152,1.087,.186,.062,.184,.067,.021)
 pack.box(black,.152,1.183,.186,.062,.026,.067,.007)
 pack.box(bag,.154,1.02,.182,.082,.11,.098,.023)
 pack.finish()
 const hardware=atelier(body,'相机、校卡与徽章','trim')
 if(id!==5){
  hardware.sweep(0x1a7468,[[-.063,1.397,-.051],[-.079,1.302,-.133-bulk],[0,1.121,-.157-bulk],[.079,1.302,-.133-bulk],[.063,1.397,-.051]],.0045,{aspect:.31})
  hardware.box(cream,0,1.084,-.155-bulk,.052,.077,.006,.002)
  hardware.box(0x156e65,0,1.103,-.161-bulk,.05,.011,.006,.001)
  hardware.box(0x6297a1,.009,1.078,-.161-bulk,.017,.020,.003,.001)
  for(let k=0;k<3;k++)hardware.box(0x5d696d,-.01,1.085-k*.006,-.16-bulk,.017,.0018,.004,.0002)
 }else{
  for(const s of [-1,1])hardware.sweep(0x402d22,[[s*.094,1.369,-.069],[s*.11,1.242,-.143],[s*.089,1.09,-.173]],.007)
  hardware.box(black,0,1.063,-.171,.193,.114,.066,.014)
  hardware.box(0xbfc6c5,0,1.106,-.174,.19,.027,.073,.004)
  hardware.box(black,.016,1.13,-.178,.059,.028,.044,.003)
  for(const [r,z,c] of [[.049,-.215,0x898d8b],[.047,-.239,0x161d20],[.032,-.254,0x4c7984],[.024,-.26,0x11222c]])hardware.shape(new T.CylinderGeometry(r,r,.025,24),c,.012,1.061,z,Math.PI/2)
 }
 if(id===0||id===4){
  hardware.oval(cream,.082,1.245,-.131,.024,.024,.008)
  hardware.oval(coat,.082,1.245,-.138,.020,.020,.004)
  hardware.sweep(cream,[[.089,1.255,-.144],[.077,1.255,-.144],[.074,1.244,-.144],[.078,1.235,-.144],[.09,1.235,-.144]],.0028)
 }
 if(id===3||id===1)for(const s of [-1,1]){
  t.sweep(cream,[[s*.051,1.364,-.092],[s*.064,1.288,-.158],[s*.057,1.21,-.156]],.0032)
  t.box(trim,s*.057,1.206,-.156,.009,.021,.009,.002)
 }
 t.finish();hardware.finish()
 return body
}
function makeFigure(id,seated){
 const root=new T.Group(),[coat,accent,pants,bag,trim]=uniforms[id],girl=id%2===0
 root.name='学生-'+id+(seated?'-骑行':'-步行')
 const skin=skinColor(id)
 sculptHead(root,id,seated)
 jacket(root,id,seated)
 const hips=atelier(root,'裤腰和裆部')
 hips.oval(pants,0,.899,seated?.192:0,.168,.107,.115,0,0,0,22)
 hips.finish()
 for(const s of [-1,1]){
  const sleeve=id===0?cream:coat
  const shoulder=group(root,'arm'+s,s*(girl?.188:.211),1.310,seated?.102:0)
  const forearm=group(shoulder,'elbow'+s,0,-.301,.011)
  const upper=atelier(shoulder,'外套 · 袖山与上臂')
  upper.lathe(sleeve,[[-.329,.052,.054,.007],[-.296,.061,.065,.009],[-.263,.068,.069,.011],[-.218,.063,.069,.015],[-.061,.073,.077,0],[-.005,.080,.074,.010],[.044,.054,.053,.006],[.061,.004,.004,.008]],24,4,fold)
  upper.sweep(shade(sleeve,.63),[[.033*s,.037,.011],[.078*s,-.017,.014],[.073*s,-.10,.011],[.063*s,-.22,.01],[.059*s,-.286,.015]],.0018)
  if([0,1,4].includes(id))for(const offset of [0,.018]){
   upper.lathe(id===4?cream:id===1?trim:coat,[[-.164+offset,.072,.076,.011],[-.153+offset,.072,.076,.011]],24,1)
  }
  upper.finish()
  const lower=atelier(forearm,'前臂 · 褶皱和袖口')
  lower.lathe(sleeve,[[-.263,.038,.037,0],[-.249,.044,.044,0],[-.232,.053,.05,0],[-.209,.047,.045,.001],[-.198,.054,.055,0],[-.155,.052,.057,.002],[-.068,.061,.066,0],[-.025,.065,.065,0],[.013,.059,.062,.002],[.044,.023,.033,.004]],25,3,(a,t,y,c)=>{
   c.multiplyScalar(.82+.13*(1+Math.cos(a))+.055*Math.sin(96*y+a*3))
   return .013*Math.cos(a*6)+.022*Math.sin(89*y+3*a)
  })
  lower.lathe(id===0?coat:accent,[[-.279,.033,.034],[-.268,.039,.039],[-.244,.041,.041]],25,2)
  lower.lathe(id===0?cream:trim,[[-.264,.04,.04],[-.259,.04,.04]],25,1)
  if(s<0){
   lower.lathe(0x2a2d38,[[-.286,.035,.037],[-.269,.036,.038]],18,1)
   lower.box(black,-.033,-.277,0,.014,.036,.031,.006)
   lower.box(0x7cbbc6,-.041,-.277,0,.004,.023,.017,.002)
  }
  lower.finish()
  hand(forearm,skin,s,seated)
  forearm.getObjectByName('hand'+s).position.set(0,seated?-.301:-.274,0)
  const hip=group(root,'leg'+s,s*.089,.90,seated?.198:0)
  const shin=group(hip,'shin'+s,0,-.413,0)
  const ankle=group(shin,'shoe'+s,0,-.382,0)
  const denim=atelier(hip,'裤装 · 前袋与大腿')
  denim.lathe(pants,[[-.447,.053,.057],[-.416,.068,.071],[-.37,.073,.079],[-.253,.079,.089],[-.116,.090,.101],[0,.091,.107],[.061,.081,.099]],25,5,fold)
  denim.sweep(shade(pants,1.32),[[s*.089,.005,-.02],[s*.089,-.141,-.012],[s*.078,-.262,-.01],[s*.071,-.39,0]],.0024)
  denim.sweep(shade(pants,.63),[[s*.068,-.094,-.075],[s*.081,-.052,-.06],[s*.092,-.008,-.031]],.0047)
  denim.finish()
  const calf=atelier(shin,'裤装 · 膝褶与束脚')
  calf.lathe(pants,[[-.339,.048,.052],[-.321,.058,.060],[-.312,.053,.056],[-.296,.061,.065],[-.27,.051,.056],[-.154,.059,.063,.009],[-.094,.06,.072,.015],[-.04,.066,.067],[-.012,.069,.074],[.018,.070,.069],[.046,.049,.045]],24,3,(a,t,y,c)=>{
   const pleat=.025*Math.sin(y*136+a*1.3)*Math.exp(-18*(t-.82)**2)
   c.multiplyScalar(.88+.096*Math.cos(a)+pleat*3);return pleat+.018*Math.sin(a*4)
  })
  calf.lathe(cream,[[-.388,.036,.039],[-.326,.043,.045]],18)
  calf.lathe(accent,[[-.349,.044,.047],[-.342,.044,.047]],22)
  calf.finish()
  trainers(ankle,id,s)
 }
 return root
}
export function detailedStudent(id,seated=false){
 const key=id+(seated?100:0)
 if(!cached.has(key))cached.set(key,makeFigure(id,seated))
 const root=cached.get(key).clone(),find=name=>root.getObjectByName(name)
 const face=find('head'),body=find('body'),eyes=find('eyelids'),tail=find('ponytail')
 const limbs=[-1,1].map(s=>['arm','elbow','hand','leg','shin','shoe'].map(name=>find(name+s)))
 const hair=find('hair')
 const phaseBias=palette(7301+id*43)()*6
 root.pose=function(phase,amount=1,look=0,turn=0){
  const t=performance.now()*.001+phaseBias
  const idle=1-amount
  const bob=seated?0:(.0036*Math.sin(t*2)*idle-.026*amount*Math.cos(phase)**2)
  const blink=Math.abs((t+1.57*id)%(3.55+id*.27)-.14)
  eyes.scale.y=1-.935*clamp(1-blink/.088)**1.8
  face.position.y=(seated?1.613:1.598)+bob
  face.rotation.set(idle*.021*Math.cos(t*2.02)+.023*amount*Math.sin(phase*2),look+.018*Math.sin(t*1.7),idle*.015*Math.sin(t*1.22),'YXZ')
  if(tail){tail.rotation.x=.11*Math.sin(phase*2)*amount+.043*Math.sin(t*2.4);tail.rotation.z=.26*amount*Math.sin(phase)+.055*Math.sin(t)}
  hair.scale.setScalar(root.helmet?.visible?.945:1)
  body.position.y=(seated?.044:0)+bob
  body.rotation.y=seated?turn*.17:.084*amount*Math.sin(phase)
  body.rotation.z=.028*amount*Math.sin(phase)
  for(let i=0;i<2;i++){
   const s=i?1:-1,[arm,forearm,hand,hip,knee,ankle]=limbs[i]
   if(seated){
    arm.position.y=1.324
    arm.rotation.set(.55+s*turn*.21,0,s*.086,'YXZ')
    forearm.rotation.set(.78+s*turn*.21,0,0)
    hand.rotation.set(-.72,0,0)
    hip.position.y=.875;hip.rotation.set(1.134,-s*.088,s*.063)
    knee.rotation.x=-1.445;ankle.rotation.x=.31
    continue
   }
   const u=phase+Math.PI*i,stride=Math.sin(u),swing=Math.cos(u)
   arm.position.y=1.31+bob
   arm.rotation.set(-.072-.51*stride*amount+.036*Math.cos(t*1.54+i)*idle,0,s*(.074+.032*Math.abs(stride)*amount),'YXZ')
   forearm.rotation.set(.15+.42*amount*Math.max(0,-stride)+.051*amount,0,-s*.094)
   hand.rotation.set(.075+.061*amount*stride,.17*s,-s*.043)
   // Two-link leg solution. The loaded foot stays at pavement level while the other clears it.
   hip.position.y=.899+bob
   const fall=.233*stride*amount,lift=.118*Math.max(0,swing)**1.4*amount
   let vertical=.793+bob-lift
   const reach=clamp(Math.hypot(vertical,fall),.16,.79499)
   const A=.413,B=.382,k=Math.acos(clamp((reach**2-A*A-B*B)/(2*A*B),-1,1))
   hip.rotation.x=Math.atan2(fall,vertical)+Math.atan2(B*Math.sin(k),A+B*Math.cos(k))
   knee.rotation.x=-k
   ankle.rotation.x=-hip.rotation.x+k+.132*Math.sin(u+.64)*amount*Math.max(0,swing)
   ankle.rotation.y=-s*.066
  }
 }
 root.pose(0,0)
 return root
}
