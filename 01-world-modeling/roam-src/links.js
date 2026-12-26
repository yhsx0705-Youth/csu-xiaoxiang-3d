// Planimetric origins in metres relative to 麓南. The 1.14535 scale and rotation
// correction of the old 潇湘 survey are applied at its connecting junction.
// Centre lines adapted from © OpenStreetMap contributors under ODbL 1.0,
// upgraded with the real CSU commute routes (校内路线 / 清水路-后湖校外路线 / 麓山南路).
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const origins={yuelu:[-648.25,7,-1163.61],lunan:[0,0,0],xiaoxiang:[493,.1,1139]}

const specs=[
 {
  id:'lushannan',a:'yuelu',b:'lunan',name:'麓山南路',shortName:'麓山南路（市政）',
  mode:'municipal',halfWidth:4.5,
  desc:'岳麓山南校门 ⇄ 麓南楚怡路北口（市政主干道 · 红绿灯与交警查头盔）',
  points:[
   [-364.55,5.10,-445.61],[-364,5.11,-438.8],[-355.5,5.14,-437.8],[-339,5.17,-441.5],
   [-322.5,5.22,-443.4],[-312.47,5.27,-445.5],[-262.66,5.52,-456.51],[-237.23,5.63,-461.46],
   [-204.07,5.7,-468.9],[-185.15,5.75,-474.3],[-165.83,5.79,-481.49],[-81.56,5.44,-523.21],
   [-36.49,5.21,-543.03],[-14.92,5.13,-552.2],[9.1,5.04,-560.99],[29.87,4.98,-568.4],
   [39.9,4.96,-571.4],[42.1,4.85,-566.8],[42.6,4.77,-562.5]
  ]
 },
 {
  id:'campus_inner',a:'lunan',b:'xiaoxiang',name:'校内路线 · 问渠长廊',shortName:'校内路线（不查头盔）',
  mode:'campus',halfWidth:4.3,
  desc:'升华公寓南门直行 ⇄ 问渠长廊 / 副体育场 / 体育馆 / 鸟巢 → A/B/C/D座（校内不查头盔）',
  points:[
   [-4.4,.08,379.6],[-11.5,.11,381.4],[-22,.13,381.8],[-34,.14,381.3],
   [-46,.14,380.4],[-57,.15,379.6],[-67,.15,379.0]
  ]
 },
 {
  id:'qingshui_outer',a:'lunan',b:'xiaoxiang',name:'清水路 · 后湖校外路线',shortName:'校外路线（查头盔）',
  mode:'municipal',halfWidth:4.9,
  desc:'升华南门左拐清水路 → 升华天桥 → 后湖小区（中南最大食堂）→ 靳江路红绿灯与交警 → 潇湘北二门（A座）',
  points:[
   [-4.4,.08,379.6],[4,.12,389],[22,.16,410],[54,.18,448],[102,.20,498],
   [164,.22,552],[238,.23,608],[320,.22,664],[398,.21,724],[456,.19,788],
   [485,.17,848],[492.5,.16,892],[493,.15,914]
  ]
 }
]

const paths=specs.map(spec=>{
 const curve=new T.CatmullRomCurve3(spec.points.map(v=>new T.Vector3(...v)))
 const len=curve.getLength(),n=Math.max(18,Math.ceil(len/2)),P=curve.getSpacedPoints(n),width=spec.halfWidth
 const S=P.map((c,i)=>{
  const dir=P[Math.min(i+1,n)].clone().sub(P[Math.max(0,i-1)]).normalize()
  return {c,dir,side:new T.Vector3(dir.z,0,-dir.x).normalize(),t:i/n}
 })
 function at(x,z){
  let d=Infinity,h=0,t=0,side=1
  for(let j=0;j<n;j++){
   const p=P[j],q=P[j+1],X=q.x-p.x,Z=q.z-p.z,dx=x-p.x,dz=z-p.z
   if(Math.abs(dx)>28||Math.abs(dz)>28)continue
   const denom=X*X+Z*Z
   const k=denom>1e-6?T.MathUtils.clamp((dx*X+dz*Z)/denom,0,1):0
   const f=(dx-k*X)**2+(dz-k*Z)**2
   if(f<d){d=f;h=p.y+(q.y-p.y)*k;t=(j+k)/n;side=Math.sign(Z*dx-X*dz)}
  }
  return {d:Math.sqrt(d),h,t,side,w:width}
 }
 return {...spec,S,n,len,width,at,lights:[]}
})

// Reuse campus trees, lighting, wind and snow so the avenues share a palette.
export function streetPlanting(id,trees,lights){
 const base=origins[id]
 if(!base)return [trees.slice(),lights.slice()]
 const t=[],l=[],relevant=paths.filter(p=>p.a===id||p.b===id)
 for(let i=0;i<trees.length;i+=5){
  const x=base[0]+trees[i]/10,z=base[2]+trees[i+2]/10
  for(const p of relevant){
   const minZ=Math.min(p.S[0].c.z,p.S[p.n].c.z)-55,maxZ=Math.max(p.S[0].c.z,p.S[p.n].c.z)+55
   if(z<minZ||z>maxZ)continue
   const a=p.at(x,z)
   if(a.d<a.w+.6){trees[i+1]=-30000;trees[i+3]=1}
  }
 }
 for(const p of relevant){
  const startI=p.id==='campus_inner'?4:9,endI=p.n-(p.id==='campus_inner'?4:7)
  const treeStep=p.id==='campus_inner'?6:7,lampStep=p.id==='campus_inner'?8:11
  for(let i=startI;i<endI;i++)for(const e of [-1,1]){
   // 后湖小区商铺带一侧留空给沿街小吃商铺，不挡招牌
   if(p.id==='qingshui_outer'&&e===1&&p.S[i].t>.40&&p.S[i].t<.70)continue
   const pos=offset=>p.S[i].c.clone().addScaledVector(p.S[i].side,e*offset).sub(new T.Vector3(...base))
   if(i%treeStep===0){
    const v=pos(p.width+2.5)
    t.push(Math.round(v.x*10),Math.round(v.y*50),Math.round(v.z*10),Math.round(740+83*Math.sin(i+e)),i%35===0?5:2)
   }
   if(i%lampStep===1){
    const v=pos(p.width-.75)
    l.push(Math.round(v.x*10),Math.round((v.y+4.6)*50),Math.round(v.z*10))
   }
  }
 }
 const append=(a,b)=>{const buffer=new Int16Array(a.length+b.length);buffer.set(a);buffer.set(b,a.length);return buffer}
 return [append(trees,t),append(lights,l)]
}

function makeCanvasSign(w,h,drawFn){
 const c=document.createElement('canvas');c.width=w;c.height=h
 drawFn(c.getContext('2d'),w,h)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 return tex
}

function buildTrafficCop(pos,yaw){
 const g=new T.Group()
 const navy=new T.MeshStandardMaterial({color:0x172554,roughness:.65})
 const vest=new T.MeshStandardMaterial({color:0xbef264,emissive:0x4d7c0f,emissiveIntensity:.45,roughness:.4})
 const white=new T.MeshStandardMaterial({color:0xf8fafc,roughness:.5})
 const skin=new T.MeshStandardMaterial({color:0xf1c29b,roughness:.72})
 const legs=new T.Mesh(new T.CylinderGeometry(.17,.19,.86,8),navy);legs.position.y=.43;g.add(legs)
 const torso=new T.Mesh(new T.BoxGeometry(.48,.58,.28),vest);torso.position.y=1.14;g.add(torso)
 const head=new T.Mesh(new T.SphereGeometry(.16,12,10),skin);head.position.y=1.58;g.add(head)
 const cap=new T.Mesh(new T.CylinderGeometry(.19,.17,.11,12),white);cap.position.y=1.73;g.add(cap)
 const arm=new T.Mesh(new T.BoxGeometry(.12,.46,.12),vest);arm.position.set(.32,1.35,.1);arm.rotation.z=-.75;g.add(arm)
 // 白色防晒执法台 / 警示锥
 const coneMat=new T.MeshStandardMaterial({color:0xf97316,emissive:0x7c2d12,emissiveIntensity:.25,roughness:.55})
 for(const oz of [-1.2,1.2]){
  const cone=new T.Mesh(new T.ConeGeometry(.2,.55,10),coneMat);cone.position.set(-.6,.275,oz);g.add(cone)
 }
 g.position.copy(pos);g.rotation.y=yaw
 return g
}

function buildSignalGantry(path,idx){
 const {S,width:w}=path,g=new T.Group()
 const center=S[idx].c,dir=S[idx].dir,side=S[idx].side,yaw=Math.atan2(dir.x,dir.z)
 const poleMat=new T.MeshStandardMaterial({color:0x334155,roughness:.55,metalness:.2})
 const boxMat=new T.MeshStandardMaterial({color:0x0f172a,roughness:.5})
 const span=w*2+1.2
 const beam=new T.Mesh(new T.BoxGeometry(span,.18,.18),poleMat)
 beam.position.set(0,5.2,0);g.add(beam)
 for(const e of [-1,1]){
  const pole=new T.Mesh(new T.CylinderGeometry(.09,.13,5.3,10),poleMat)
  pole.position.set(e*(span/2),2.65,0);g.add(pole)
 }
 const mats={
  red:new T.MeshBasicMaterial({color:0x3b0f0f}),
  yellow:new T.MeshBasicMaterial({color:0x3b2f0b}),
  green:new T.MeshBasicMaterial({color:0x22c55e})
 }
 for(const face of [-1,1]){
  for(const lx of [-1.8,1.8]){
   const housing=new T.Mesh(new T.BoxGeometry(.44,1.18,.26),boxMat)
   housing.position.set(lx,5.05,face*.16);g.add(housing)
   const cols=[['red',.34],['yellow',0],['green',-.34]]
   for(const [k,oy] of cols){
    const lamp=new T.Mesh(new T.CircleGeometry(.13,14),mats[k])
    lamp.position.set(lx,5.05+oy,face*.30)
    if(face<0)lamp.rotation.y=Math.PI
    g.add(lamp)
   }
  }
 }
 // 路口斑马线
 const zebraMat=new T.MeshBasicMaterial({color:0xf1f5f9})
 for(let x=-w+.6;x<=w-.6;x+=1.05){
  const zMesh=new T.Mesh(new T.PlaneGeometry(.46,2.8),zebraMat)
  zMesh.rotation.x=-Math.PI/2;zMesh.position.set(x,.03,0);g.add(zMesh)
 }
 g.position.copy(center);g.rotation.y=yaw
 return {group:g,mats}
}

function road(path){
 const {S,n,width:w}=path,g=new T.Group(),batch=[[],[]]
 const isCampus=path.mode==='campus'
 const asphalt=isCampus?0x4d565b:0x3f474e,curb=0xd8d5c2,post=0x3d545c
 const at=(i,x=0,h=0)=>S[i].c.clone().addScaledVector(S[i].side,x).add(new T.Vector3(0,h,0))
 function add(geom,color,lit=0){
  const c=new T.Color(color),data=new Float32Array(geom.attributes.position.count*3)
  for(let j=0;j<data.length;j+=3)c.toArray(data,j)
  geom.setAttribute('color',new T.BufferAttribute(data,3))
  geom.deleteAttribute('uv')
  batch[lit].push(geom.index?geom.toNonIndexed():geom)
 }
 function box(i,x,h,width,height,depth,color,lit=0){
  const p=at(i,x,h),d=S[i].dir
  add(new T.BoxGeometry(width,height,depth).rotateY(Math.atan2(d.x,d.z)).translate(...p),color,lit)
 }
 function strip(x,x2,h,col,first=0,last=n){
  const vs=[],ix=[]
  for(let i=first;i<=last;i++){
   vs.push(...at(i,x,h),...at(i,x2,h))
   if(i!==last){const k=(i-first)*2;ix.push(k,k+2,k+1,k+2,k+3,k+1)}
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vs,3));geo.setIndex(ix);geo.computeVertexNormals();add(geo,col)
 }
 // 主沥青路面
 strip(-w,w,.01,asphalt)
 // 校外/校内两侧人行道、绿化坡面与路灯
 for(const e of [-1,1]){
  strip(e*(w-.22),e*(w-.10),.022,curb)
  strip(e*w,e*(w+1.9),.04,isCampus?0x9ea39d:0x968b7e,1,n-1)
  if(!isCampus)strip(e*(w+1.9),e*(w+26),-.14,0x5f7447,4,n-4)
  for(let i=2;i<n-2;i++){
   box(i,e*(w+.08),.03,.16,.13,1.95,curb)
   if(i%10===2){
    box(i,e*(w+.26),2.35,.11,4.7,.11,post)
    box(i,e*(w-.34),4.7,1.25,.11,.17,post)
    box(i,e*(w-.86),4.6,.60,.1,.34,0xffefba,1)
   }
   // 校内路线：加白色机非隔离短护栏（还原实拍视频靠右行驶护栏）
   if(isCampus&&i%2===0&&i>3&&i<n-3){
    box(i,e*(w-.08),.45,.09,.82,1.65,0xe2e8f0)
   }
  }
 }
 // 路面中线：市政路双黄虚线 / 校内路线绿色慢行引导线
 for(let i=2;i<n-2;i++){
  if(isCampus){
   if(i%2===0)strip(-.08,.08,.024,0x34d399,i,i+1)
  }else{
   if(i%3===0)strip(-.07,.07,.024,0xfacc15,i,i+1)
  }
 }
 // 校内路线专属实景：起点斑马线 + 减速带 + 校内门岗保安亭（不查头盔）
 if(isCampus){
  for(let x=-w+.6;x<=w-.6;x+=1.05){
   box(2,x,.028,.45,.02,2.4,0xf8fafc,1)
   box(n-2,x,.028,.45,.02,2.4,0xf8fafc,1)
  }
  box(5,0,.04,w*1.7,.06,.38,0xfacc15)
  box(n-5,0,.04,w*1.7,.06,.38,0xfacc15)
  // 校内门卫保安亭（深青框 + 白屋顶）
  box(Math.round(n*.32),w+1.35,1.35,2.2,2.7,2.4,0xf1f5f9)
  box(Math.round(n*.32),w+1.35,2.78,2.6,.22,2.8,0x0f766e)
  box(Math.round(n*.32),w+1.35,1.55,2.26,.9,1.6,0x38bdf8,1)
 }

 // 清水路·后湖校外路线专属实景（100% 对应 PPT 校外路线视频！）
 if(path.id==='qingshui_outer'){
  // 1) 升华蓝色人行天桥（t ≈ 0.20）
  const bi=Math.round(n*.20)
  box(bi,0,5.35,w*2+3.8,1.15,3.2,0x2563eb)     // 天桥蓝色钢梁主桥面
  box(bi,0,6.15,w*2+3.8,.22,3.4,0x93c5fd)      // 天桥浅蓝顶檐
  box(bi,-(w+2.0),2.65,.75,5.3,2.6,0x64748b)   // 左侧桥墩与梯道
  box(bi,w+2.0,2.65,.75,5.3,2.6,0x64748b)      // 右侧桥墩与梯道
  box(bi,-(w+3.5),1.8,2.2,3.6,5.2,0x475569)    // 左侧梯道体量
  box(bi,w+3.5,1.8,2.2,3.6,5.2,0x475569)       // 右侧梯道体量

  // 2) 后湖小区「中南最大的食堂」沿街商铺小吃街（t ≈ 0.42..0.69，右侧一排商铺 + 发光店招 + 路中白色隔离护栏）
  const shopColors=[0xf5e6d3,0xe9dcc9,0xf1e5d8,0xdfe7eb,0xf3e8d2]
  const signColors=[0xef4444,0xf59e0b,0x10b981,0x3b82f6,0xec4899,0xf97316]
  let si=0
  for(let i=Math.round(n*.42);i<=Math.round(n*.68);i+=7){
   const sc=shopColors[si%shopColors.length],lc=signColors[si%signColors.length]
   const hB=7.2+(si%3)*2.2
   box(i,w+6.2,hB/2,7.4,hB,10.5,sc)            // 沿街商铺及住宅楼体
   box(i,w+2.45,3.4,.35,1.05,9.6,lc,1)         // 彩色发光小吃店招
   box(i,w+2.55,1.4,.22,2.6,8.2,0xfef3c7,1)    // 一楼明亮店铺橱窗
   si++
  }
  // 路中央白色隔离护栏（还原视频后湖路段中央护栏）
  for(let i=Math.round(n*.40);i<=Math.round(n*.72);i+=2){
   box(i,0,.46,.12,.88,1.8,0xf1f5f9)
  }

  // 3) 后湖国际艺术园左侧景观牌坊/矮楼剪影（t ≈ 0.30..0.55，左侧）
  for(let i=Math.round(n*.32);i<=Math.round(n*.56);i+=12){
   box(i,-(w+7.5),3.2,7.0,6.4,11.0,0xd6d3d1)
   box(i,-(w+7.5),6.6,7.4,.38,11.4,0x0f766e)
  }

  // 4) 潇湘北二门校门柱（t ≈ 0.96，直对 A 座教学楼）
  const gi=Math.max(4,n-6)
  box(gi,-(w+1.2),2.4,1.4,4.8,1.6,0xd6d3d1)
  box(gi,w+1.2,2.4,1.4,4.8,1.6,0xd6d3d1)
  box(gi,0,5.0,w*2+3.6,.85,1.5,0x0c4a6e)
 }

 for(let k=0;k<2;k++){
  if(!batch[k].length)continue
  const m=k?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.74})
  const obj=new T.Mesh(mergeGeometries(batch[k]),m);obj.receiveShadow=obj.castShadow=!k
  obj.name=k?'道灯与招牌':'联络路 · 沥青与街景';g.add(obj)
 }

 // 龙门指示牌（清晰区分校内路线绿牌 vs 校外市政路线蓝牌）
 function addGantrySign(i,dir,title,sub,bg,border,accent){
  const tex=makeCanvasSign(1024,256,(b,W,H)=>{
   b.fillStyle=bg;b.fillRect(0,0,W,H)
   b.strokeStyle=border;b.lineWidth=8;b.strokeRect(12,12,W-24,H-24)
   b.fillStyle='#f8fffe';b.textAlign='center'
   b.font='bold 78px Microsoft YaHei';b.fillText(title,W/2,114)
   b.font='bold 46px Microsoft YaHei';b.fillStyle=accent;b.fillText(sub,W/2,196)
  })
  const board=new T.Mesh(new T.PlaneGeometry(5.6,1.4),new T.MeshBasicMaterial({map:tex}))
  board.position.copy(at(i,0,4.85)).addScaledVector(S[i].dir,-dir*.14)
  board.lookAt(at(Math.max(0,Math.min(n,i-dir)),0,4.85))
  g.add(board)
 }

 const cName={lunan:'麓南校区',yuelu:'岳麓山校区',xiaoxiang:'潇湘校区'}
 const signStops=path.id==='campus_inner'?[3,Math.round(n/2),n-3]:[6,Math.round(n*.5),n-6]
 const poleMat=new T.MeshStandardMaterial({color:post,roughness:.6})
 const bg=isCampus?'#065f46':'#0c4a6e',bd=isCampus?'#6ee7b7':'#7dd3fc',ac=isCampus?'#a7f3d0':'#fde047'
 const sub=isCampus?'校内路线 · 限速25 · 不查头盔':'校外市政路 · 查头盔（按U）· 罚款¥20'

 for(const i of signStops){
  const span=w*2+1.0
  const beam=new T.Mesh(new T.BoxGeometry(span,.16,.16),poleMat)
  beam.position.copy(at(i,0,4.82));beam.rotation.y=Math.atan2(S[i].dir.x,S[i].dir.z);g.add(beam)
  for(const e of [-1,1]){
   const pole=new T.Mesh(new T.CylinderGeometry(.08,.12,4.85,9),poleMat)
   pole.position.copy(at(i,e*(span/2),2.42));g.add(pole)
  }
  const destB=path.id==='qingshui_outer'?'↑ 潇湘北二门（直达A座）':path.id==='campus_inner'?'↑ 潇湘·问渠/体育场（校内）':'↑ '+cName[path.b]
  const destA=path.id==='qingshui_outer'?'↑ 麓南·升华公寓（经后湖）':path.id==='campus_inner'?'↑ 麓南·升华南门（校内）':'↑ '+cName[path.a]
  addGantrySign(i,1,destB,sub,bg,bd,ac)
  addGantrySign(i,-1,destA,sub,bg,bd,ac)
 }

 // 后湖小区「中南最大的食堂」特色路牌（仅校外路线）
 if(path.id==='qingshui_outer'){
  const hi=Math.round(n*.55)
  const hhTex=makeCanvasSign(768,192,(b,W,H)=>{
   b.fillStyle='#9a3412';b.fillRect(0,0,W,H)
   b.strokeStyle='#fed7aa';b.lineWidth=8;b.strokeRect(10,10,W-20,H-20)
   b.fillStyle='#fff7ed';b.textAlign='center'
   b.font='bold 64px Microsoft YaHei';b.fillText('后湖小区 · 小吃街',W/2,86)
   b.font='42px Microsoft YaHei';b.fillStyle='#fde68a';b.fillText('“中南最大的食堂” · 前方北二门直通A座',W/2,152)
  })
  const hhBoard=new T.Mesh(new T.PlaneGeometry(4.8,1.2),new T.MeshBasicMaterial({map:hhTex}))
  hhBoard.position.copy(at(hi,w+1.9,3.6));hhBoard.rotation.y=Math.atan2(S[hi].dir.x,S[hi].dir.z)-Math.PI/2
  g.add(hhBoard)
 }

 // 市政路线：3D 实时红绿灯龙门架 + 3D 执勤交警 NPC
 path.lights=[]
 if(!isCampus){
  const stops=path.id==='qingshui_outer'?[Math.round(n*.34),Math.round(n*.78)]:[Math.round(n*.48)]
  for(const si of stops){
   const sig=buildSignalGantry(path,si)
   g.add(sig.group)
   path.lights.push(sig.mats)
   // 路口侧边执勤交警（查头盔！）
   const copPos=at(si,w-.85,0)
   const copYaw=Math.atan2(-S[si].side.x,-S[si].side.z)
   g.add(buildTrafficCop(copPos,copYaw))
  }
 }

 return g
}

export function roads(scene,s,{load,zone,cross,toast}){
 // Cache only one adjacent campus. Two-pass ground check enables clean Y-forks.
 let other=null,pending='',epoch=0,wanted=null
 function reset(){
  epoch++;pending='';wanted=null
  if(other){scene.remove(other.root);other.dispose();other=null}
  for(const p of paths)if(p.group)p.group.visible=false
  s.street=null;s.campusRouteText=''
 }
 function attach(z){
  const id=z.H.id,o=origins[id];if(!o)return
  if(!z.base){
   z.base=z.ground
   const list=paths.filter(p=>p.a===id||p.b===id)
   z.ground=(x,y)=>{
    const [ox,oy,oz]=o
    // Pass 1: if inside ANY connector road's drivable surface, return its elevation immediately (clean Y-forks!)
    let curbBlocked=false
    for(const p of list){
     const a=p.at(x+ox,y+oz)
     if(a.d<a.w-.05)return a.h-oy
     if(a.d<a.w+1.15&&a.t>.035&&a.t<.965)curbBlocked=true
    }
    if(curbBlocked)return -999
    return z.base(x,y)
   }
  }
  for(const p of paths){
   if(p.a!==id&&p.b!==id){if(p.group)p.group.visible=false;continue}
   if(!p.group){p.group=road(p);scene.add(p.group)}
   p.group.position.set(...o).multiplyScalar(-1)
  }
 }
 function next(id){
  if(other?.H.id===id||pending===id)return
  const n=++epoch;pending=id
  load(id).then(z=>{
   if(n!==epoch){z.dispose();return}
   if(other){scene.remove(other.root);other.dispose()}
   other=z;pending='';other.root.visible=false;scene.add(other.root)
  }).catch(e=>{if(n===epoch){pending='';toast('校区读取失败，请检查离线资源')};console.error(e)})
 }
 function hop(dest,preferRoute=null){
  if(!origins[s.id]||!origins[dest]||s.id===dest)return null
  const id=s.id==='lunan'?dest:'lunan'
  const places=s.campuses.find(c=>c.id===s.id)?.places||[]
  if(preferRoute){
   const exact=places.find(p=>p.to===id&&p.routeId===preferRoute)
   if(exact)return exact
  }
  return places.find(p=>p.to===id)||null
 }
 function navigate(row,index,preferRoute=null){
  const gate=hop(row.id,preferRoute)
  if(!gate)return false
  wanted={row,index,routeId:preferRoute||gate.routeId||null}
  s.nav=gate
  const hint=gate.routeId==='campus_inner'?'（校内路线 · 不查头盔）':gate.routeId==='qingshui_outer'?'（校外清水路/后湖 · 需戴头盔）':''
  toast('已导航至跨校入口：'+gate.name+hint+' · 步行或按 G 骑车即可无缝跨校')
  return true
 }
 function syncSignals(){
  const col=s.signalState?.color||'green'
  for(const p of paths){
   if(!p.group?.visible||!p.lights?.length)continue
   for(const m of p.lights){
    m.red.color.setHex(col==='red'?0xef4444:0x3b0f0f)
    m.yellow.color.setHex(col==='yellow'?0xfacc15:0x3b2f0b)
    m.green.color.setHex(col==='green'?0x22c55e:0x0f3b1e)
   }
  }
 }
 function update(q,time,night,snow,wind){
  const id=s.id,o=origins[id],on=!!o&&!s.room&&!s.sky&&!s.rush
  s.street=null;s.campusRouteText=''
  if(other)other.root.visible=false
  const x=s.x+(o?.[0]||0),z=s.z+(o?.[2]||0)
  let bestPreload=null,bestPreloadDist=Infinity
  for(const p of paths){
   if(!p.group)continue
   const possible=on&&(p.a===id||p.b===id)
   const forward=p.a===id,start=forward?0:p.n,end=p.S[start].c
   const a=possible?p.at(x,z):null
   const distToGate=possible?Math.hypot(end.x-x,end.z-z):Infinity
   // 大幅扩大可见范围（650m）让玩家在校园远端也能一眼看到跨校道路和指示龙门架
   p.group.visible=possible&&(distToGate<650||a.d<160)
   if(!p.group.visible)continue
   const dest=forward?p.b:p.a
   if((distToGate<460||a.d<110)&&distToGate<bestPreloadDist){bestPreload=dest;bestPreloadDist=distToGate}
   // 相邻校区在靠近路口或上路时提前显现远景，避免驶向虚空
   if(other?.H.id===dest&&(a.d<48||distToGate<140)){
    const ox=origins[dest].map((v,i)=>v-o[i])
    other.root.position.set(...ox)
    other.root.visible=true;other.park.group.visible=false
    other.update(s.x-ox[0],s.z-ox[2],0,time,night,snow,wind)
   }
   if(a.d>=a.w+.35)continue
   const progress=forward?a.t:1-a.t
   if(a.t>.012&&a.t<.988){
    const direction=(wanted?(hop(wanted.row.id,wanted.routeId)?.to===dest?forward:!forward):-Math.sin(s.yaw)*p.S[Math.round(a.t*p.n)].dir.x-Math.cos(s.yaw)*p.S[Math.round(a.t*p.n)].dir.z>=0)
    const id2=direction?p.b:p.a,distance=Math.round((direction?1-a.t:a.t)*p.len)
    const destName=s.campuses.find(c=>c.id===id2)?.name||id2
    if(p.mode==='municipal'){
     s.street=p.name
     s.roadText=`沿 ${p.name} 前往 ${destName}　·　${distance} m（校外路需戴头盔）`
    }else{
     s.campusRouteText=`校内路线（不查头盔）前往 ${destName}　·　${distance} m`
    }
   }
   if(progress<.50)continue
   if(other?.H.id!==dest){
    next(dest)
    if(progress>.85&&pending===dest)toast('正在无缝加载 '+s.campuses.find(c=>c.id===dest)?.name+'，请稍候 1 秒...')
    continue
   }
   const origin=origins[dest],old=zone(),fresh=other
   const delta=o.map((v,i)=>v-origin[i])
   old.root.position.set(...delta);fresh.root.position.set(0,0,0);fresh.root.visible=true;fresh.park.group.visible=true
   other=old;attach(fresh);cross(fresh,delta,p.id)
   if(wanted){
    if(dest===wanted.row.id){s.nav=wanted.row.places[wanted.index];wanted=null}
    else s.nav=hop(wanted.row.id,wanted.routeId)
   }else s.nav=null
   toast(`已无缝进入 ${s.campus}　·　${p.name}`)
   break
  }
  if(bestPreload)next(bestPreload)
  syncSignals()
 }
 return {reset,attach,update,navigate,clear:()=>{wanted=null},paths,origins,specs}
}
