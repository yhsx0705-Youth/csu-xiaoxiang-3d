import {world,enhanced} from './worldGround.js'
import {campusActor,hasStudents} from './campusActor.js'
import {detailedStudent} from './studentFigure.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

export const roster=[
 ['林夏','高马尾 · 棒球衫',0xb63743,0x2f1f26,0xffcfad,0x2b3953,0x253b50,'#ecd3bd'],
 ['周越','短发 · 冲锋衣',0x166e70,0x201f27,0xe9a778,0x262e3c,0xda8c32,'#b7d8d0'],
 ['苏芮','短发 · 针织开衫',0x7463a2,0x542f25,0xffcfb4,0x363048,0xf0cc91,'#dad5eb'],
 ['陈屿','圆框眼镜 · 连帽衫',0x263f78,0x291e1c,0xf4b88c,0x84745e,0x384753,'#c0d5ea']
]
if(world)roster.push(
 ['许棠','双丸子头 · 运动衫',0xd36b34,0x351d1d,0xffc6a0,0x232d43,0x405650,'#f3d1b8'],
 ['贝拉克','留学生 · 摄影社',0x345b47,0x201b1a,0x884e35,0x403d39,0x795039,'#cce1c3']
)
if(enhanced&&hasStudents()){
 const styles=['马尾 · 牛仔裤','短发 · 衬衫','长发 · 细框眼镜','眼镜 · 夹克','长辫 · 运动装','留学生 · 摄影社']
 for(let i=0;i<roster.length;i++)roster[i][1]=styles[i]
}
const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.76,side:T.DoubleSide})
const white=0xfff3db,dark=0x212331,sole=0xe2dece
const cache=new Map()
const V=(...a)=>new T.Vector3(...a)
function build(id,seated){
 const [,,coat,hair,skin,pants,bag]=roster[id],girl=id%2===0
 const root=new T.Group()
 let parts=[]
 function add(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  if(g.index)g=g.toNonIndexed()
  for(const k of Object.keys(g.attributes))if(k!=='normal'&&k!=='position')g.deleteAttribute(k)
  const n=g.attributes.position.count,col=new T.Color(c),v=new Float32Array(n*3)
  for(let i=0;i<n;i++)col.toArray(v,i*3)
  g.setAttribute('color',new T.BufferAttribute(v,3))
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z);parts.push(g)
 }
 function egg(c,x,y,z,w,h,d,angle=0,tilt=0){
  add(new T.SphereGeometry(1,14,10).scale(w,h,d),c,x,y,z,tilt,0,angle)
 }
 function box(c,x,y,z,w,h,d,r=.008,a=0){
  add(new RoundedBoxGeometry(w,h,d,2,r),c,x,y,z,a)
 }
 function line(c,p,r){
  const curve=new T.CatmullRomCurve3(p.map(a=>V(...a)))
  add(new T.TubeGeometry(curve,p.length*3,r,7),c)
 }
 // Swept elliptic sections. Local forward is -Z.
 function form(c,rows,n=22){
  const pos=[],idx=[]
  rows.forEach(([y,w,d,z=0,x=0],j)=>{
   for(let k=0;k<n;k++){
    const a=k*Math.PI*2/n
    pos.push(x+w*Math.cos(a),y,z+d*Math.sin(a))
    if(j){const l=j*n+k,r=j*n+(k+1)%n;idx.push(l-n,l,r,r,r-n,l-n)}
   }
  })
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();add(g,c)
 }
 function mesh(name,x=0,y=0,z=0,parent=root){
  const m=new T.Mesh(mergeGeometries(parts),material);m.name=name
  m.position.set(x,y,z);parent.add(m);parts=[];return m
 }
 const headY=1.605
 form(skin,[[1.437,.016,.017,-.048],[1.45,.052,.068,-.045],[1.486,.096,.098,-.028],[1.54,.129,.125,-.012],[1.615,.135,.134],[1.68,.13,.128],[1.749,.08,.09],[1.76,.01,.01]],30)
 egg(skin,0,1.407,0,.065,.099,.064)
 for(const s of [-1,1]){
  egg(skin,s*.131,1.555,0,.024,.037,.022)
  egg(0xd89c78,s*.133,1.555,-.006,.012,.022,.010) // 耳廓内凹层次
  egg(white,s*.054,1.568,-.129,.029,.017,.006)
  egg(0x422b26,s*.054,1.567,-.136,.015,.018,.006)
  egg(0x1b1320,s*.054,1.569,-.141,.010,.013,.004)
  egg(white,s*.054+.004,1.576,-.145,.0045,.0045,.003)
  egg(white,s*.054-.005,1.563,-.144,.0028,.0028,.002) // 二次眼神高光
  line(hair,[[s*.025,1.577,-.139],[s*.052,1.586,-.14],[s*.083,1.579,-.126]],girl?.0045:.0038)
  line(hair,[[s*.025,1.606,-.138],[s*.058,1.615,-.128],[s*.084,1.608,-.11]],.0052)
  egg(0xe79680,s*.085,1.534,-.108,.017,.005,.006)
  if(girl)egg(0xffcd69,s*.142,1.524,-.007,.008,.009,.008)
  if(id===3||id===2||id===5){
   add(new T.TorusGeometry(.041,.0037,6,28),id===3?dark:0x966835,s*.055,1.568,-.151)
   line(dark,[[s*.095,1.574,-.15],[s*.137,1.58,-.014]],.003)
  }
 }
 if(id>=2&&id!==4)line(dark,[[-.014,1.572,-.15],[0,1.579,-.151],[.014,1.572,-.15]],.003)
 egg(skin,0,1.544,-.138,.012,.015,.014)
 line(girl?0xa94750:0x994f44,[[-.032,1.503,-.122],[0,1.497,-.124],[.032,1.504,-.122]],.0038)
 egg(hair,0,1.68,.021,.153,.134,.155)
 egg(hair,0,1.61,.078,.143,.139,.094)
 for(let i=0;i<9;i++){
  const x=(i-4)*.028
  egg(hair,x,1.70+.018*Math.cos(i),-.106+x*x*3,.039,.084+(id===2?.008:.018*Math.cos(i*2)),.041,(id===1?-.69:.52)+i*.041)
 }
 if(girl)box(0xe6be63,id===0?.092:-.092,1.668,-.118,.034,.009,.012,.003) // 发夹点缀
 for(const s of [-1,1]){
  egg(hair,s*.128,1.637,-.036,.024,.085,.052,s*.16)
  if(id===2)egg(hair,s*.132,1.529,.03,.035,.168,.112,s*.03)
 }
 if(id===0){
  egg(coat,0,1.725,.16,.062,.059,.049)
  egg(0xf2d180,0,1.722,.146,.066,.022,.024) // 马尾丝带发圈
  line(hair,[[0,1.732,.165],[0,1.762,.255],[0,1.659,.312],[.025,1.525,.303],[.048,1.459,.274]],.049)
  line(hair,[[-.015,1.72,.175],[-.022,1.64,.28],[.008,1.50,.288]],.028) // 发束层次
  egg(hair,.047,1.46,.274,.05,.08,.044)
 }else if(id===2)egg(hair,0,1.506,.102,.139,.147,.09)
 if(id===1){
  for(let i=0;i<6;i++)egg(hair,(i-2.5)*.039,1.76+.013*Math.sin(i*.95),-.055,.051,.05,.086,-.5+i*.085)
 }
 if(id===4)for(const s of [-1,1]){
  egg(hair,s*.121,1.762,.049,.072,.066,.073)
  egg(0xf1b473,s*.109,1.725,.053,.067,.018,.063)
  egg(hair,s*.141,1.553,.042,.031,.121,.078)
 }
 if(id===5)for(let i=0;i<7;i++)egg(hair,(i-3)*.035,1.745+.015*Math.sin(i*.92),-.065,.043,.063,.098,.14,0)
 const head=mesh('head')
 head.geometry.translate(0,-headY,0);head.position.set(0,headY,0)
 const width=girl?.183:.21
 form(coat,[[.837,.12,.095],[.853,.183,.135],[.91,.19,.139],[1.01,.17,.12],[1.19,width,.135,-.008],[1.306,width+.016,.119],[1.358,.146,.092],[1.39,.072,.07]],26)
 form(white,[[1.27,.055,.036,-.101],[1.356,.085,.056,-.056],[1.398,.073,.075]])
 form(coat,[[1.337,.122,.103],[1.366,.112,.096],[1.39,.078,.082]])
 // 胸前中南大学校园卡挂绳与工牌/学生卡
 line(0x18604d,[[-.048,1.375,-.062],[-.036,1.25,-.134],[0,1.165,-.152],[.036,1.25,-.134],[.048,1.375,-.062]],.0038)
 box(0xf7f4eb,0,1.135,-.156,.056,.078,.009,.003)
 box(0x1a6854,0,1.158,-.161,.048,.018,.004,.002)
 if(id===3||id===1){
  egg(coat,0,1.339,.09,.167,.096,.099)
  for(let s of [-1,1])line(white,[[s*.047,1.356,-.098],[s*.058,1.286,-.14],[s*.054,1.201,-.151]],.004)
 }
 const trim=id===1?0xf8ad41:white
 line(trim,[[0,.872,-.142],[0,1.009,-.123],[0,1.2,-.151],[0,1.327,-.119]],.004)
 // 胸袋与外套口袋饰线
 box(dark,girl?.095:-.098,1.215,-.138,.058,.012,.012,.003)
 if(girl)for(let i=0;i<6;i++)egg(white,.012,.91+i*.07,-.142,.008,.008,.006)
 for(const s of [-1,1]){
  line(bag,[[s*.123,1.07,-.099],[s*.137,1.234,-.119],[s*.143,1.355,-.045],[s*.133,1.349,.077],[s*.119,1.252,.156]],.019)
  line(trim,[[s*.135,1.028,-.087],[s*.079,.961,-.12]],.006)
 }
 form(dark,[[.828,.18,.125],[.85,.19,.135],[.891,.187,.14]])
 form(trim,[[.85,.191,.136],[.859,.19,.137]])
 box(bag,0,1.142,.166,.31,.379,.149,.058)
 box(dark,0,1.092,.233,.261,.17,.067,.029)
 box(bag,0,1.081,.247,.252,.149,.056,.025)
 box(white,0,1.124,.277,.205,.009,.006)
 box(0xc58049,0,1.245,.241,.071,.046,.01)
 box(white,0,1.244,.247,.039,.008,.005)
 // 背包侧袋透明保温杯
 add(new T.CylinderGeometry(.029,.028,.145,12),0x8ec1c7,.166,1.07,.168)
 add(new T.CylinderGeometry(.031,.031,.025,12),0xf3efe4,.166,1.15,.168)
 line(dark,[[-.053,1.316,.159],[-.033,1.36,.159],[.033,1.36,.159],[.053,1.316,.159]],.009)
 egg(pants,0,.838,0,.177,.089,.112)
 if(id===5){
  for(const s of [-1,1])line(0x392a22,[[s*.094,1.37,-.054],[s*.111,1.25,-.143],[s*.088,1.09,-.165]],.007)
  box(dark,0,1.058,-.175,.208,.124,.073,.013)
  box(0xc0c3c0,-.054,1.126,-.165,.068,.025,.058)
  for(const [r,z,c] of [[.052,-.216,0xb7aaa0],[.044,-.24,0x121b20],[.028,-.255,0x315871]])
   add(new T.CylinderGeometry(r,r,.032,20),c,.015,1.058,z,Math.PI*.5)
 }
 if(id===4){
  for(const s of [-1,1])line(white,[[s*.19,1.267,-.065],[s*.10,1.214,-.119],[s*.024,1.18,-.14]],.009)
 }
 const body=mesh('body')
 const sleeve=id===0?white:coat
 for(const s of [-1,1]){
  const ax=s*(width+.018)
  const knee=seated?-.18:0
  if(seated){
   line(sleeve,[[ax,1.32,.074],[s*.237,1.251,-.036],[s*.265,1.164,-.158],[s*.263,1.167,-.353]],.059)
   egg(sleeve,ax,1.33,.071,.083,.078,.089)
   egg(dark,s*.264,1.168,-.351,.055,.05,.033)
   egg(skin,s*.266,1.18,-.405,.053,.043,.065)
   mesh('arm'+s)
   line(pants,[[s*.089,.867,.187],[s*.15,.842,.041],[s*.19,.766,knee]],.084)
   line(pants,[[s*.19,.766,knee],[s*.167,.633,-.126],[s*.142,.472,-.08]],.063)
   egg(pants,s*.189,.766,knee,.08,.076,.082)
  }else{
   const upper=[[-.32,.067,.068,-.013],[-.268,.071,.073],[0,.08,.082],[.043,.066,.069],[.069,.034,.043],[.075,0,0]]
   const lower=[[-.546,.047,.047,-.104],[-.502,.056,.059,-.094]]
   let arm
   if(world){
    form(sleeve,upper)
    egg(sleeve,0,-.301,-.01,.069,.067,.066)
    arm=mesh('arm'+s,ax,1.297,0)
    form(sleeve,[...lower,[-.334,.065,.066,-.018],[-.29,.065,.064,-.011]])
   }else form(sleeve,[...lower,...upper])
   form(dark,[[-.555,.047,.05,-.107],[-.53,.05,.052,-.105]])
   form(trim,[[-.53,.051,.052,-.103],[-.518,.052,.055,-.101]])
   if(s<0)add(new T.TorusGeometry(.051,.008,8,18),0x2b3036,0,-.558,-.108,Math.PI/2) // 左腕运动手表
   egg(skin,0,-.604,-.126,.043,.071,.049)
   egg(skin,-s*.034,-.598,-.148,.014,.045,.021)
   if(arm){
    const elbow=mesh('elbow'+s,0,-.30,-.01,arm)
    elbow.geometry.translate(0,.30,.01)
   }else mesh('arm'+s,ax,1.297,0)
   form(pants,[[-.429,.074,.073],[-.39,.076,.081],[-.26,.081,.094],[0,.095,.112],[.046,.078,.089]])
   const thigh=mesh('leg'+s,s*.093,.858,0)
   form(pants,[[-.371,.062,.061],[-.348,.067,.064],[-.21,.067,.073,.008],[-.064,.073,.076],[.023,.074,.074],[.049,.06,.05]])
   form(white,[[-.418,.052,.052],[-.368,.054,.054]]) // 脚踝白袜边
   mesh('shin'+s,0,-.395,0,thigh)
  }
  egg(white,0,.022,-.032,.066,.052,.136)
  box(sole,0,-.012,-.032,.137,.038,.28,.016)
  box(coat,0,.041,.057,.122,.033,.044)
  box(trim,0,.008,-.032,.141,.011,.22,.005) // 运动鞋侧饰条
  for(let j=0;j<3;j++)box(dark,0,.063-j*.006,-.057-j*.021,.072,.006,.008)
  mesh('shoe'+s,seated?s*.142:0,seated?.424:-.432,seated?-.08:0,seated?root:root.getObjectByName('shin'+s))
 }
 if(seated){
  body.position.set(0,.066,.33);body.rotation.x=-.19
  head.position.set(0,1.644,.023)
 }
 return root
}
export function student(id,seated=false){
 if(enhanced&&hasStudents())return campusActor(id,seated)
 if(enhanced)return detailedStudent(id,seated)
 const key=id+':'+seated
 if(!cache.has(key))cache.set(key,build(id,seated))
 const g=cache.get(key).clone()
 const head=g.getObjectByName('head'),body=g.getObjectByName('body')
 const elbows=world&&!seated?[-1,1].map(s=>g.getObjectByName('elbow'+s)):null
 const sides=[-1,1].map(s=>['arm','leg','shin','shoe'].map(k=>g.getObjectByName(k+s)))
 g.pose=(phase,amount=1,look=0,turn=0)=>{
  head.rotation.y=look
  if(world&&!seated){
   const idle=1-amount,time=performance.now()*.002
   head.rotation.x=.026*Math.cos(time)*idle
   head.rotation.z=.028*Math.sin(time*.58)*idle
   body.scale.y=1+.0038*idle*Math.sin(time)
   head.scale.y=1+.0015*idle*Math.sin(time)
  }
  if(seated){
   for(let i=0;i<2;i++)sides[i][0].position.z=(i?1:-1)*Math.sin(turn)*-.264
   return
  }
  const rise=-.024*amount*Math.pow(Math.sin(phase),2)
  head.position.y=1.605+rise;body.position.y=rise
  body.rotation.y=.072*Math.sin(phase)*amount
  for(let i=0;i<2;i++){
   const [arm,thigh,calf,foot]=sides[i],t=phase+Math.PI*i
   arm.rotation.x=-.46*Math.sin(t)*amount
   if(world){
    elbows[i].rotation.set(.05+.33*amount*Math.max(0,Math.sin(t)),0,0)
    arm.rotation.z=(i?1:-1)*.042
    arm.position.y=1.297+rise
    arm.rotation.x+=.04*Math.sin(performance.now()*.002+i)*(1-amount)
   }
   const bend=(.12+.82*Math.max(0,Math.cos(t)))*amount
   thigh.rotation.x=(.37*Math.sin(t)+.06+.23*Math.max(0,Math.cos(t)))*amount
   thigh.position.y=.858+rise
   calf.rotation.x=-bend
   foot.rotation.x=-(thigh.rotation.x-bend)*.83
  }
 }
 return g
}

// 共享精细雕琢执勤人物构建器（与 students.js 同源扫掠头型/五官/耳廓/肩颈/裤褶，合并为单一 BufferGeometry 零多余 Draw Call）
export function buildOfficerGeometry({role='guard',seated=false}={}){
 const isCop=role==='police'
 const shirt=isCop?0x1f3d6b:0x76a2cc
 const vest=isCop?0xc2f238:0
 const pants=isCop?0x152236:0x1b293c
 const capC=isCop?0xf4f7f8:0x1c314e
 const skin=0xeab28a,hair=0x232024,belt=0x1b1e23,silver=0xe5ecee,gold=0xe5bc54,band=0xb93228
 const parts=[]
 function add(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  if(g.index)g=g.toNonIndexed()
  for(const k of Object.keys(g.attributes))if(k!=='normal'&&k!=='position')g.deleteAttribute(k)
  const n=g.attributes.position.count,col=new T.Color(c),v=new Float32Array(n*3)
  for(let i=0;i<n;i++)col.toArray(v,i*3)
  g.setAttribute('color',new T.BufferAttribute(v,3))
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
  parts.push(g)
 }
 function egg(c,x,y,z,w,h,d,rx=0,rz=0){add(new T.SphereGeometry(1,12,9).scale(w,h,d),c,x,y,z,rx,0,rz)}
 function box(c,x,y,z,w,h,d,r=.01,rx=0){add(new RoundedBoxGeometry(w,h,d,2,r),c,x,y,z,rx)}
 function line(c,p,r){add(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>V(...a))),Math.max(6,p.length*3),r,7),c)}
 function form(c,rows,n=20){
  const pos=[],idx=[]
  rows.forEach(([y,w,d,z=0,x=0],j)=>{
   for(let k=0;k<n;k++){
    const a=k*Math.PI*2/n
    pos.push(x+w*Math.cos(a),y,z+d*Math.sin(a))
    if(j){const l=j*n+k,r=j*n+(k+1)%n;idx.push(l-n,l,r,r,r-n,l-n)}
   }
  })
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();add(g,c)
 }

 const dy=seated?.04:0,dz=seated?.025:0
 // 1) 精细雕琢头部 + 真实五官（眼白/虹膜/瞳孔/眉毛/鼻梁/嘴唇/双耳）
 form(skin,[[1.44+dy,.016,.017,-.045+dz],[1.46+dy,.056,.070,-.04+dz],[1.50+dy,.098,.098,-.022+dz],[1.55+dy,.128,.124,-.008+dz],[1.62+dy,.134,.132,dz],[1.68+dy,.126,.126,dz],[1.74+dy,.082,.088,dz]],22)
 egg(skin,0,1.415+dy,dz,.064,.095,.064)
 for(const s of [-1,1]){
  egg(skin,s*.130,1.565+dy,dz,.023,.036,.020)
  egg(0xfdfbf4,s*.050,1.578+dy,-.126+dz,.026,.015,.006)
  egg(0x281e1c,s*.050,1.578+dy,-.132+dz,.013,.015,.005)
  egg(0x141016,s*.050,1.579+dy,-.136+dz,.008,.010,.004)
  line(hair,[[s*.024,1.610+dy,-.133+dz],[s*.056,1.618+dy,-.124+dz],[s*.084,1.608+dy,-.106+dz]],.0055)
 }
 egg(skin,0,1.553+dy,-.134+dz,.013,.017,.015)
 line(0x9b574b,[[-.028,1.514+dy,-.120+dz],[0,1.511+dy,-.122+dz],[.028,1.514+dy,-.120+dz]],.0038)
 egg(hair,0,1.655+dy,.035+dz,.136,.106,.132)

 // 2) 警盔 / 保安大檐帽
 if(isCop||seated){
  // 白色安全执勤盔 + 深蓝条纹 + 护目镜檐
  add(new T.SphereGeometry(.162,18,12,0,Math.PI*2,0,Math.PI*.64),0xf4f7f8,0,1.645+dy,.01+dz,-.06)
  add(new T.TorusGeometry(.158,.011,7,22),isCop?0x1c4f94:0x1b334e,0,1.62+dy,.01+dz,Math.PI/2-.06)
  box(0x233845,0,1.622+dy,-.145+dz,.16,.056,.035,.012) // 护目镜
  box(gold,0,1.695+dy,-.142+dz,.044,.044,.014,.005)   // 帽徽
 }else{
  // 保安大檐帽 + 金帽绳 + 金属徽章
  add(new T.CylinderGeometry(.156,.136,.078,18),capC,0,1.745,.006,-.05)
  add(new T.CylinderGeometry(.138,.138,.032,18),0x122238,0,1.698,.004,-.05)
  box(belt,0,1.682,-.126,.182,.014,.095,.005,.18)
  add(new T.TorusGeometry(.138,.006,6,20),gold,0,1.692,.004,Math.PI/2-.05)
  egg(gold,0,1.742,-.134,.025,.028,.012)
 }

 // 3) 扫掠塑形躯干（制服衬衫 + 领带 + 肩章 + 胸袋 + 对讲机天线 + 反光背心/执勤腰带）
 const tz=seated?.24:0
 form(shirt,[[.85,.13,.098,tz],[.88,.186,.134,tz],[1.02,.178,.124,tz],[1.20,.216,.138,-.008+tz],[1.32,.228,.122,tz],[1.37,.152,.094,tz],[1.40,.076,.072,tz]],22)
 // 衬衫翻领 + 藏青领带
 form(0xf5f7f9,[[1.345,.096,.078,-.018+tz],[1.398,.078,.076,tz]])
 box(0x162844,0,1.18,-.132+tz,.044,.32,.016,.005)
 // 双肩金色肩章
 for(const s of [-1,1]){
  box(0x182b44,s*.165,1.356,-.005+tz,.095,.020,.052,.005)
  box(gold,s*.165,1.367,-.005+tz,.075,.008,.024,.002)
 }
 if(isCop){
  // 荧光黄绿交警反光背心 + 双道高反光银条
  form(vest,[[.90,.198,.144,tz],[1.06,.190,.134,tz],[1.24,.225,.146,-.008+tz],[1.32,.198,.126,tz]],20)
  form(silver,[[.99,.201,.146,tz],[1.03,.200,.145,tz]],20)
  form(silver,[[1.21,.228,.149,-.008+tz],[1.25,.228,.148,-.008+tz]],20)
 }else{
  // 保安胸袋 + 工号牌 + 银色胸徽
  for(const s of [-1,1])box(0x618cb6,s*.098,1.215,-.134+tz,.076,.086,.014,.005)
  box(silver,-.098,1.268,-.141+tz,.048,.024,.008,.003)
 }
 // 肩部对讲机与细长天线
 box(belt,.132,1.295,-.132+tz,.050,.095,.030,.008)
 add(new T.CylinderGeometry(.004,.005,.12,6),belt,.148,1.395,-.132+tz)
 // 武装执勤腰带 + 金属带扣
 form(belt,[[.855,.192,.138,tz],[.905,.194,.140,tz]],20)
 box(silver,0,.88,-.144+tz,.058,.044,.016,.005)

 // 4) 扫掠双臂、手套/手掌与双腿、皮鞋
 if(seated){
  for(const s of [-1,1]){
   const sleeveC=isCop?0x1f3d6b:shirt
   line(sleeveC,[[s*.21,1.31,.24],[s*.24,1.24,.08],[s*.25,1.18,-.08],[s*.25,1.17,-.28]],.058)
   if(!isCop&&s<0)box(band,-.24,1.25,.12,.118,.095,.118,.012)
   egg(isCop?0xf5f7f8:skin,s*.25,1.17,-.33,.046,.042,.058)
   line(pants,[[s*.095,.86,.22],[s*.145,.80,.02],[s*.165,.74,-.16]],.082)
   line(pants,[[s*.165,.74,-.16],[s*.15,.56,-.22],[s*.14,.38,-.20]],.064)
   box(belt,s*.14,.35,-.23,.116,.082,.24,.026)
  }
 }else{
  for(const s of [-1,1]){
   if(s>0){
    // 右手微举指挥/敬礼姿态
    line(shirt,[[.22,1.31,0],[.255,1.18,-.05],[.245,1.15,-.19]],.056)
    egg(isCop?0xf5f7f8:skin,.245,1.15,-.245,.042,.048,.056)
   }else{
    line(shirt,[[-.22,1.31,0],[-.245,1.08,0],[-.245,.88,-.02]],.056)
    if(!isCop)add(new T.CylinderGeometry(.065,.065,.105,14),band,-.236,1.19,0) // 红色校园安保袖章
    egg(isCop?0xf5f7f8:skin,-.245,.82,-.02,.042,.056,.045)
   }
   // 扫掠长裤腿 + 亮面皮鞋
   form(pants,[[.08,.066,.068,0,s*.104],[.42,.078,.082,0,s*.104],[.84,.098,.112,0,s*.100]],16)
   egg(belt,s*.104,.052,-.038,.064,.048,.134)
   box(belt,s*.104,.020,-.038,.128,.038,.268,.018)
  }
 }
 return mergeGeometries(parts)
}
