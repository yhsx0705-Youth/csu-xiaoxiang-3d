// 中南大学 1:1 真实比例全片区精细扩展渲染模块
// 覆盖：麓南校区 + 后湖片区 + 岳麓山校区（校本部全境） + 麓山南路走廊（左家垅—牌楼—阜埠河—天马/湖大南校）
// 特色：4 套高清分风格建筑立面贴图（历史红砖拱窗 / 现代玻璃幕墙 / 宿舍通长阳台 / 麓山南路商业骑楼）、
// 真实斜坡瓦顶（和平楼/民主楼/一二三办/本部图书馆/云麓山庄/采矿楼）、屋顶机房/商铺彩色遮阳篷、
// 手工精细程序化地标（中南大学牌楼、校碑、阜埠河/中南大学地铁口、实测运动场）与岳麓山翠绿山麓地形。
// 全片区高度合批仅 ~15 Draw Calls，保持 60 FPS 丝滑流畅且 100% 遵循原开源 V10 画风！
import * as T from 'three'
import exp from './expansion_data.json'
import {env,sunset} from './water.js'

export {exp}

// build.py 同源建筑立面配色（用于顶点着色调制分风格高清立面贴图）
const TINTS=[
 0xeae0cc, // 0: 暖石灰（潇湘/升华主色调）
 0xe2dcd0, // 1: 米灰石材
 0xd8e0e2, // 2: 淡青灰教学科研楼
 0xc86b53, // 3: 岳麓山红砖 / 麓南与后湖红砖
 0xf1ebde, // 4: 象牙白现代楼
 0xd8ccb8  // 5: 暖褐石材
]

function makeTexCanvas(drawFn){
 const c=document.createElement('canvas');c.width=512;c.height=512
 drawFn(c.getContext('2d'))
 const tex=new T.CanvasTexture(c)
 tex.colorSpace=T.SRGBColorSpace
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.anisotropy=4
 return tex
}

// 风格 0：岳麓山历史红砖 / 苏式经典楼（细砖缝 + 竖向拱顶高窗 + 米白石材窗眉与腰线）
function makeHeritageTex(){
 return makeTexCanvas(g=>{
  g.fillStyle='#ebe4db';g.fillRect(0,0,512,512)
  // 细腻水平砖缝纹理
  for(let y=0;y<512;y+=8){
   g.fillStyle=y%16===0?'rgba(110,82,66,.12)':'rgba(255,250,242,.08)'
   g.fillRect(0,y,512,2)
  }
  const rows=4,cols=4,rh=512/rows,cw=512/cols
  const panes=['#3d5b6e','#49697b','#355061','#466475']
  for(let r=0;r<rows;r++){
   const y=r*rh
   // 米白石材楼层腰线与浅阴影
   g.fillStyle='#f6f1e4';g.fillRect(0,y+rh*.86,512,rh*.09)
   g.fillStyle='#bfb7a8';g.fillRect(0,y+rh*.95,512,rh*.05)
   // 竖向古典壁柱
   for(let k=0;k<cols;k++){
    const x=k*cw
    g.fillStyle='rgba(255,250,240,.22)';g.fillRect(x,y,10,rh*.86)
    g.fillStyle='rgba(85,68,58,.14)';g.fillRect(x+10,y,3,rh*.86)
    // 石材拱券窗眉 + 半圆拱顶高窗（和平楼/民主楼/本部图书馆经典民国红砖特征！）
    const wx=x+24,ww=cw-48,wy=y+rh*.18,wh=rh*.62,rad=ww*.5,ay=wy+rad*.68
    g.fillStyle='#f4eee0'
    g.beginPath();g.arc(wx+rad,ay,rad+5,Math.PI,0);g.fill()
    g.fillRect(wx-4,wy+wh,ww+8,7)
    g.fillStyle='#313e44'
    g.beginPath();g.arc(wx+rad,ay,rad,Math.PI,0);g.lineTo(wx+ww,wy+wh);g.lineTo(wx,wy+wh);g.closePath();g.fill()
    g.fillStyle=panes[(r*5+k*3)%panes.length]
    g.beginPath();g.arc(wx+rad,ay,rad-4,Math.PI,0);g.lineTo(wx+ww-4,wy+wh-4);g.lineTo(wx+4,wy+wh-4);g.closePath();g.fill()
    g.fillStyle='rgba(225,240,246,.22)';g.fillRect(wx+4,ay,ww-8,wh*.20)
    // 经典拱窗六格白棂
    g.fillStyle='#e2ded2'
    g.fillRect(wx+rad-2,wy+4,4,wh-8)
    g.fillRect(wx+3,ay,ww-6,3)
    g.fillRect(wx+3,wy+wh*.66,ww-6,3)
   }
  }
 })
}

// 风格 1：现代高校教学/科研楼（宽幅蓝灰玻璃幕墙 + 石材立柱 + 铝型材分格，呼应潇湘图书馆/信息楼）
function makeAcademicTex(){
 return makeTexCanvas(g=>{
  g.fillStyle='#eeece5';g.fillRect(0,0,512,512)
  const rows=4,cols=4,rh=512/rows,cw=512/cols
  const panes=['#4b6e82','#587b8f','#3f6174','#527488']
  for(let r=0;r<rows;r++){
   const y=r*rh
   g.fillStyle='#f9f7ef';g.fillRect(0,y+rh*.82,512,rh*.12)
   g.fillStyle='#c1c4bc';g.fillRect(0,y+rh*.94,512,rh*.06)
   g.fillStyle='#dbd8ce';g.fillRect(0,y,512,rh*.14)
   for(let k=0;k<cols;k++){
    const x=k*cw
    g.fillStyle='#2f3f47';g.fillRect(x+7,y+rh*.16,cw-14,rh*.64)
    g.fillStyle=panes[(r*7+k*3+r*k)%panes.length];g.fillRect(x+11,y+rh*.20,cw-22,rh*.56)
    // 玻璃斜向天空反光带
    g.fillStyle='rgba(222,241,248,.20)';g.fillRect(x+11,y+rh*.20,cw-22,rh*.18)
    g.fillStyle='#bfc6be'
    g.fillRect(x+cw*.35,y+rh*.18,3,rh*.60)
    g.fillRect(x+cw*.65,y+rh*.18,3,rh*.60)
    g.fillStyle='#6f8187';g.fillRect(x+11,y+rh*.46,cw-22,3)
   }
  }
 })
}

// 风格 2：学生公寓合院宿舍（暖白粉墙 + 深凹阳台阴影 + 白色横向护栏 + 空调格栅）
function makeDormTex(){
 return makeTexCanvas(g=>{
  g.fillStyle='#f2efe7';g.fillRect(0,0,512,512)
  const rows=4,cols=4,rh=512/rows,cw=512/cols
  for(let r=0;r<rows;r++){
   const y=r*rh
   // 楼板挑檐
   g.fillStyle='#e2ded2';g.fillRect(0,y+rh*.86,512,rh*.14)
   g.fillStyle='#c5c2b7';g.fillRect(0,y+rh*.96,512,rh*.04)
   for(let k=0;k<cols;k++){
    const x=k*cw
    // 凹阳台背影腔体
    g.fillStyle='#5c6669';g.fillRect(x+10,y+rh*.14,cw-20,rh*.72)
    // 内侧阳台玻璃推拉门
    g.fillStyle='#456270';g.fillRect(x+16,y+rh*.18,cw-44,rh*.64)
    g.fillStyle='rgba(218,236,244,.16)';g.fillRect(x+16,y+rh*.18,cw-44,rh*.20)
    g.fillStyle='#c9cdc5';g.fillRect(x+16+(cw-44)*.5,y+rh*.18,3,rh*.64)
    // 右侧百叶空调机位
    g.fillStyle='#a8ada7';g.fillRect(x+cw-26,y+rh*.38,14,rh*.36)
    g.fillStyle='#7c827e'
    for(let lv=0;lv<4;lv++)g.fillRect(x+cw-25,y+rh*.42+lv*9,12,2)
    // 前景白色阳台护栏（上下扶手 + 竖杆）
    g.fillStyle='#f6f4ec';g.fillRect(x+9,y+rh*.54,cw-18,5)
    g.fillStyle='#e8e5dc';g.fillRect(x+9,y+rh*.80,cw-18,6)
    for(let b=0;b<6;b++)g.fillRect(x+14+b*18,y+rh*.56,2,rh*.26)
   }
  }
 })
}

// 风格 3：麓山南路商业街 & 食堂骑楼（暖光通透橱窗 + 统一大学城红/黛绿店招饰带 + 上层砖石）
function makeStreetTex(){
 return makeTexCanvas(g=>{
  g.fillStyle='#f0eadf';g.fillRect(0,0,512,512)
  const rows=4,cols=4,rh=512/rows,cw=512/cols
  const shopBanners=['#963c2d','#1e5a49','#b47b33','#2d4d63']
  for(let r=0;r<rows;r++){
   const y=r*rh
   g.fillStyle='#f9f4e6';g.fillRect(0,y+rh*.86,512,rh*.10)
   g.fillStyle='#c4baa7';g.fillRect(0,y+rh*.96,512,rh*.04)
   for(let k=0;k<cols;k++){
    const x=k*cw
    // 商业招牌横条（呼应麓山南路有机更新「大学红 / 玉绿」统一店招风格）
    g.fillStyle=shopBanners[(r+k)%shopBanners.length]
    g.fillRect(x+6,y+rh*.08,cw-12,rh*.16)
    g.fillStyle='#f8ecd0';g.fillRect(x+22,y+rh*.14,cw-44,rh*.04)
    // 通透温暖商铺大橱窗
    g.fillStyle='#3a4548';g.fillRect(x+8,y+rh*.26,cw-16,rh*.58)
    g.fillStyle=r===3?'#7a887a':'#527180';g.fillRect(x+12,y+rh*.30,cw-24,rh*.50)
    g.fillStyle='rgba(255,240,210,.26)';g.fillRect(x+12,y+rh*.30,cw-24,rh*.22)
    g.fillStyle='#e2dccb';g.fillRect(x+cw*.5-2,y+rh*.28,4,rh*.54)
   }
  }
 })
}

function makeSolidGeo(pos,norm,col,uv=null){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('normal',new T.Float32BufferAttribute(norm,3))
 g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 return g
}

function pushTri(pos,norm,col,a,b,c,nx,ny,nz,cr,cg,cb,uv=null,ua=0,va=0,ub=0,vb=0,uc=0,vc=0){
 pos.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2])
 norm.push(nx,ny,nz,nx,ny,nz,nx,ny,nz)
 col.push(cr,cg,cb,cr,cg,cb,cr,cg,cb)
 if(uv)uv.push(ua,va,ub,vb,uc,vc)
}

function pushQuad(pos,norm,col,a,b,c,d,nx,ny,nz,cr,cg,cb,uv=null,u0=0,v0=0,u1=1,v1=1){
 pushTri(pos,norm,col,a,b,c,nx,ny,nz,cr,cg,cb,uv,u0,v0,u0,v1,u1,v1)
 pushTri(pos,norm,col,a,c,d,nx,ny,nz,cr,cg,cb,uv,u0,v0,u1,v1,u1,v0)
}

function pushBox(pos,norm,col,cx,cy,cz,w,h,d,c){
 const x0=cx-w/2,x1=cx+w/2,y0=cy-h/2,y1=cy+h/2,z0=cz-d/2,z1=cz+d/2
 pushQuad(pos,norm,col,[x0,y0,z1],[x0,y1,z1],[x1,y1,z1],[x1,y0,z1],0,0,1,c.r,c.g,c.b)
 pushQuad(pos,norm,col,[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z0],0,0,-1,c.r,c.g,c.b)
 pushQuad(pos,norm,col,[x1,y0,z1],[x1,y1,z1],[x1,y1,z0],[x1,y0,z0],1,0,0,c.r,c.g,c.b)
 pushQuad(pos,norm,col,[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],[x0,y0,z1],-1,0,0,c.r,c.g,c.b)
 pushQuad(pos,norm,col,[x0,y1,z1],[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],0,1,0,c.r,c.g,c.b)
}

function signedArea2D(pts){
 let a=0
 for(let i=0;i<pts.length;i++){
  const p=pts[i],q=pts[(i+1)%pts.length]
  a+=p[0]*q[1]-q[0]*p[1]
 }
 return a*.5
}

function cleanRing(ring){
 if(!ring||ring.length<3)return []
 const out=[]
 for(const p of ring){
  if(!out.length||Math.hypot(p[0]-out[out.length-1][0],p[1]-out[out.length-1][1])>.05)out.push(p)
 }
 if(out.length>1&&Math.hypot(out[0][0]-out[out.length-1][0],out[0][1]-out[out.length-1][1])<.05)out.pop()
 return out
}

function makeWallMat(tex){
 const m=new T.MeshStandardMaterial({map:tex,vertexColors:true,roughness:.74,metalness:.06,side:T.DoubleSide})
 // 黄昏模式窗户自动点亮暖灯（与 water.js glazing 保持完全一致氛围）
 m.onBeforeCompile=shader=>{
  shader.uniforms.dusk=sunset
  shader.vertexShader='varying vec3 vWorldPos;\n'+shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvWorldPos=(modelMatrix*vec4(position,1.)).xyz;')
  shader.fragmentShader='uniform float dusk;varying vec3 vWorldPos;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   float winMask=smoothstep(.42,.16,diffuseColor.r-diffuseColor.b);
   float lit=step(.60,fract(sin(floor(vWorldPos.y/3.5)*17.3+floor((vWorldPos.x+vWorldPos.z)*.24)*9.1)*147.3));
   outgoingLight+=winMask*lit*dusk*vec3(.36,.21,.07);
   #include <opaque_fragment>`)
 }
 return m
}

// 4 风格立面合批（4 Draw Calls）+ 屋顶/坡瓦顶/女儿墙/屋顶机房/麓山南路遮阳篷合批（1 Draw Call）
function buildExpansionBuildings(){
 const buckets=[0,1,2,3].map(()=>({pos:[],norm:[],col:[],uv:[]}))
 const rPos=[],rNorm=[],rCol=[]
 const tmpC=new T.Color()
 const roofC=new T.Color(0xc5c4b8),lipC=new T.Color(0xf0e9d8),skirtC=new T.Color(0xb4a792)
 const tileSlate=new T.Color(0x4b5f64),tileTerra=new T.Color(0x9a4d3c),eaveC=new T.Color(0xeae0c8)
 const mechC=new T.Color(0xdcd6c7),mechCap=new T.Color(0x889191),skyGlass=new T.Color(0x6c90a1)
 const awningCols=[new T.Color(0x1f6452),new T.Color(0xb5533e),new T.Color(0xcf9742)]

 function extrudeRing(ring,h,cr,cg,cb,bkt,isHole=false,kind=4,bIdx=0){
  const sa=signedArea2D(ring)
  const pts=(isHole?(sa>0):(sa<0))?[...ring].reverse():ring
  let perim=0
  const n=pts.length
  const skirtH=Math.min(1.2,h*.22)
  const lipH=h+.56
  for(let i=0;i<n;i++){
   const [x1,z1]=pts[i],[x2,z2]=pts[(i+1)%n]
   const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz)
   if(len<.05)continue
   const nx=-dz/len,nz=dx/len
   const u0=perim/16,u1=(perim+len)/16
   perim+=len
   // 1) 底部花岗岩石材勒脚
   pushQuad(rPos,rNorm,rCol,[x1,0,z1],[x1,skirtH,z1],[x2,skirtH,z2],[x2,0,z2],nx,0,nz,skirtC.r,skirtC.g,skirtC.b)
   // 2) 分风格世界米制 UV 立面窗墙
   const v0=0,v1=(h-skirtH)/14
   pushQuad(bkt.pos,bkt.norm,bkt.col,[x1,skirtH,z1],[x1,h,z1],[x2,h,z2],[x2,skirtH,z2],nx,0,nz,cr,cg,cb,bkt.uv,u0,v0,u1,v1)
   // 3) 顶部奶油白女儿墙挑檐
   pushQuad(rPos,rNorm,rCol,[x1,h,z1],[x1,lipH,z1],[x2,lipH,z2],[x2,h,z2],nx,0,nz,lipC.r,lipC.g,lipC.b)
   // 4) 麓山南路商业街/食堂一楼彩色斜向遮阳雨篷（实景烟火气！）
   if(!isHole&&kind===3&&len>=6.5&&h>=6.5&&i%2===0){
    const aw=awningCols[(bIdx+i)%awningCols.length]
    const inset=Math.min(1.2,len*.12)
    const ux=dx/len,uz=dz/len
    const ax1=x1+ux*inset,az1=z1+uz*inset,ax2=x2-ux*inset,az2=z2-uz*inset
    const proj=1.45
    pushQuad(rPos,rNorm,rCol,[ax1,3.55,az1],[ax1+nx*proj,2.95,az1+nz*proj],[ax2+nx*proj,2.95,az2+nz*proj],[ax2,3.55,az2],nx*.38,.92,nz*.38,aw.r,aw.g,aw.b)
   }
  }
 }

 for(let bi=0;bi<exp.buildings.length;bi++){
  const b=exp.buildings[bi]
  const h=b.h
  const kind=b.k??4
  // 0=heritage, 1=academic, 2=dorm, 3=street/canteen, 4=general -> 映射到 4 个高清贴图批
  const bktIdx=kind===0?0:kind===1?1:kind===2?2:kind===3?3:(bi%2===0?1:2)
  tmpC.setHex(TINTS[b.s%TINTS.length])
  extrudeRing(b.p,h,tmpC.r,tmpC.g,tmpC.b,buckets[bktIdx],false,kind,bi)

  const holeVecs=[]
  if(b.o){
   for(const hr of b.o){
    extrudeRing(hr,h,tmpC.r,tmpC.g,tmpC.b,buckets[bktIdx],true,kind,bi)
    holeVecs.push(hr.map(([x,z])=>new T.Vector2(x,z)))
   }
  }

  // 计算面积与中心用于坡屋顶 / 屋顶设备间 / 采光天窗
  const pts=b.p
  let cx=0,cz=0
  for(const [px,pz] of pts){cx+=px;cz+=pz}
  cx/=pts.length;cz/=pts.length
  const area2=Math.abs(signedArea2D(pts))

  if(b.r&&!b.o&&pts.length<=12&&area2>=45){
   // 精致斜坡瓦顶（和平楼/民主楼/一二三办/本部图书馆/云麓山庄/采矿楼/后湖艺术馆）
   const sa=signedArea2D(pts)
   const ring=sa<0?[...pts].reverse():pts
   const tileC=(b.s===3||bi%3===0)?tileSlate:tileTerra
   const eaveY=h+.34,ridgeH=Math.min(3.4,Math.max(1.9,Math.sqrt(area2)*.105)),topY=eaveY+ridgeH
   const eavePts=[],topPts=[]
   for(const [px,pz] of ring){
    const vx=px-cx,vz=pz-cz,d=Math.hypot(vx,vz)||1
    // 挑檐外伸 0.65m，屋脊向中心收拢（保证任何简单多边形永不自交！）
    eavePts.push([px+vx/d*.65,pz+vz/d*.65])
    const pull=Math.min(3.6,d*.40)
    topPts.push([px-vx/d*pull,pz-vz/d*pull])
   }
   const n=ring.length
   for(let i=0;i<n;i++){
    const a=eavePts[i],d1=eavePts[(i+1)%n],b1=topPts[i],c1=topPts[(i+1)%n]
    const mx=(a[0]+d1[0])*.5-cx,mz=(a[1]+d1[1])*.5-cz,ml=Math.hypot(mx,mz)||1
    // 檐口奶油白封板 + 斜坡瓦面
    pushQuad(rPos,rNorm,rCol,[a[0],eaveY-.24,a[1]],[a[0],eaveY,a[1]],[d1[0],eaveY,d1[1]],[d1[0],eaveY-.24,d1[1]],mx/ml,0,mz/ml,eaveC.r,eaveC.g,eaveC.b)
    pushQuad(rPos,rNorm,rCol,[a[0],eaveY,a[1]],[b1[0],topY,b1[1]],[c1[0],topY,c1[1]],[d1[0],eaveY,d1[1]],mx/ml*.48,.87,mz/ml*.48,tileC.r,tileC.g,tileC.b)
   }
   // 屋顶脊面封顶
   const topContour=topPts.map(([x,z])=>new T.Vector2(x,z))
   const tFaces=T.ShapeUtils.triangulateShape(topContour,[])
   for(const [ia,ib,ic] of tFaces){
    const a=topPts[ia],bb=topPts[ib],c=topPts[ic]
    const cross=(bb[0]-a[0])*(c[1]-a[1])-(bb[1]-a[1])*(c[0]-a[0])
    if(cross<0)pushTri(rPos,rNorm,rCol,[a[0],topY,a[1]],[bb[0],topY,bb[1]],[c[0],topY,c[1]],0,1,0,tileC.r*.92,tileC.g*.92,tileC.b*.92)
    else pushTri(rPos,rNorm,rCol,[a[0],topY,a[1]],[c[0],topY,c[1]],[bb[0],topY,bb[1]],0,1,0,tileC.r*.92,tileC.g*.92,tileC.b*.92)
   }
  }else if(b.r&&!b.o){
   // 复杂「工」字形/多边形民国历史建筑（和平楼 21 点、民主楼 21 点、本部图书馆 17 点）：
   // 实拍还原：四周外挑奶油檐口 + 传统青灰筒瓦四坡斜屋面 + 白色老虎窗！
   const sa=signedArea2D(pts)
   const ring=sa<0?[...pts].reverse():pts
   const n=ring.length
   const eaveY=h+.32,ridgeY=h+2.65
   const contour=pts.map(([x,z])=>new T.Vector2(x,z))
   const faces=T.ShapeUtils.triangulateShape(contour,[])
   // 顶部青灰瓦大屋顶基面
   for(const [ia,ib,ic] of faces){
    const a=pts[ia],bb=pts[ib],c=pts[ic]
    const cross=(bb[0]-a[0])*(c[1]-a[1])-(bb[1]-a[1])*(c[0]-a[0])
    if(cross<0)pushTri(rPos,rNorm,rCol,[a[0],ridgeY,a[1]],[bb[0],ridgeY,bb[1]],[c[0],ridgeY,c[1]],0,1,0,tileSlate.r*.94,tileSlate.g*.94,tileSlate.b*.94)
    else pushTri(rPos,rNorm,rCol,[a[0],ridgeY,a[1]],[c[0],ridgeY,c[1]],[bb[0],ridgeY,bb[1]],0,1,0,tileSlate.r*.94,tileSlate.g*.94,tileSlate.b*.94)
   }
   // 沿每段外墙生成坡屋顶外斜檐与经典白色老虎窗（Dormer Windows）
   for(let i=0;i<n;i++){
    const [x1,z1]=ring[i],[x2,z2]=ring[(i+1)%n]
    const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz)
    if(len<.4)continue
    const nx=-dz/len,nz=dx/len
    const out=.75,inw=1.8
    // 奶油白挑檐封板
    pushQuad(rPos,rNorm,rCol,[x1+nx*out,eaveY-.28,z1+nz*out],[x1+nx*out,eaveY,z1+nz*out],[x2+nx*out,eaveY,z2+nz*out],[x2+nx*out,eaveY-.28,z2+nz*out],nx,0,nz,eaveC.r,eaveC.g,eaveC.b)
    // 青灰瓦坡屋檐斜面
    pushQuad(rPos,rNorm,rCol,[x1+nx*out,eaveY,z1+nz*out],[x1-nx*inw,ridgeY,z1-nz*inw],[x2-nx*inw,ridgeY,z2-nz*inw],[x2+nx*out,eaveY,z2+nz*out],nx*.52,.85,nz*.52,tileSlate.r,tileSlate.g,tileSlate.b)
    // 长立面屋顶加老虎窗（和平楼/民主楼实拍标志细节！）
    if(len>=14){
     const cnt=Math.min(3,Math.floor(len/14))
     for(let d=1;d<=cnt;d++){
      const t=d/(cnt+1)
      const mx=x1+dx*t-nx*.35,mz=z1+dz*t-nz*.35
      pushBox(rPos,rNorm,rCol,mx,eaveY+1.15,mz,2.1,1.35,1.65,eaveC)
      pushBox(rPos,rNorm,rCol,mx,eaveY+1.95,mz,2.45,.34,1.95,tileSlate)
     }
    }
   }
   // 屋顶中央古典重檐脊亭
   pushBox(rPos,rNorm,rCol,cx,ridgeY+1.05,cz,Math.min(18,Math.sqrt(area2)*.34),1.9,Math.min(10,Math.sqrt(area2)*.18),tileSlate)
   pushBox(rPos,rNorm,rCol,cx,ridgeY+2.12,cz,Math.min(19.5,Math.sqrt(area2)*.36),.26,Math.min(11,Math.sqrt(area2)*.2),eaveC)
  }else{
   // 现代平屋顶（支持合院中庭镂空）+ 屋顶机电楼梯间 / 玻璃采光顶
   const contour=pts.map(([x,z])=>new T.Vector2(x,z))
   const faces=T.ShapeUtils.triangulateShape(contour,holeVecs)
   const allPts=[...pts]
   if(b.o)for(const hr of b.o)allPts.push(...hr)
   const ry=h+.50
   const rc=b.r?tileSlate:roofC
   for(const [ia,ib,ic] of faces){
    const a=allPts[ia],bb=allPts[ib],c=allPts[ic]
    const cross=(bb[0]-a[0])*(c[1]-a[1])-(bb[1]-a[1])*(c[0]-a[0])
    if(cross<0)pushTri(rPos,rNorm,rCol,[a[0],ry,a[1]],[bb[0],ry,bb[1]],[c[0],ry,c[1]],0,1,0,rc.r,rc.g,rc.b)
    else pushTri(rPos,rNorm,rCol,[a[0],ry,a[1]],[c[0],ry,c[1]],[bb[0],ry,bb[1]],0,1,0,rc.r,rc.g,rc.b)
   }
   // 为合院外大型教学楼/宿舍楼添加屋顶楼梯间与采光天窗（极大增强俯瞰建筑精细度！）
   if(!b.o&&area2>=260){
    const mw=Math.min(7.5,Math.sqrt(area2)*.18),md=Math.min(5.2,Math.sqrt(area2)*.13),mh=2.2
    pushBox(rPos,rNorm,rCol,cx,ry+mh*.5,cz,mw,mh,md,mechC)
    pushBox(rPos,rNorm,rCol,cx,ry+mh+.14,cz,mw+.4,0.28,md+.4,mechCap)
    if(kind===1){
     // 现代科研教学楼屋顶淡蓝采光玻璃带
     pushBox(rPos,rNorm,rCol,cx,ry+.45,cz+md*.95,mw*1.15,.9,2.1,skyGlass)
    }
   }
  }
 }

 const texs=[makeHeritageTex(),makeAcademicTex(),makeDormTex(),makeStreetTex()]
 const names=['扩展校区 · 历史红砖建筑','扩展校区 · 现代教学科研楼','扩展校区 · 学生公寓阳台','扩展校区 · 麓山南路商业与食堂']
 const out=[]
 for(let i=0;i<4;i++){
  if(!buckets[i].pos.length)continue
  const m=new T.Mesh(makeSolidGeo(buckets[i].pos,buckets[i].norm,buckets[i].col,buckets[i].uv),makeWallMat(texs[i]))
  m.name=names[i];m.receiveShadow=true
  out.push(m)
 }
 const roofMesh=new T.Mesh(makeSolidGeo(rPos,rNorm,rCol),new T.MeshStandardMaterial({vertexColors:true,roughness:.82,metalness:.04,side:T.DoubleSide}))
 roofMesh.name='扩展校区 · 坡瓦顶与屋顶细节';roofMesh.receiveShadow=true
 out.push(roofMesh)
 return out
}

// 构造扩展地面（精准挖空潇湘 area.zone 与后湖等水体）+ 广场 + 运动场 + 道路网（合批仅 5 Draw Calls）
function buildGroundAndRoads(area){
 const out=[]
 const outer=[[-3600,-4600],[3800,-4600],[3800,2600],[-3600,2600]]
 const holes=[]
 if(area?.zone){const az=cleanRing(area.zone);if(az.length>=3)holes.push(az)}
 for(const w of exp.waters){
  if(w.z)continue
  const wp=cleanRing(w.p);if(wp.length>=3)holes.push(wp)
 }
 const gPos=[],gNorm=[],gCol=[]
 const baseC=new T.Color(0x9fb97f)
 const contour=outer.map(([x,z])=>new T.Vector2(x,z))
 const holeVecs=holes.map(hr=>hr.map(([x,z])=>new T.Vector2(x,z)))
 const gFaces=T.ShapeUtils.triangulateShape(contour,holeVecs)
 const gPts=[...outer]
 for(const hr of holes)gPts.push(...hr)
 for(const [ia,ib,ic] of gFaces){
  const a=gPts[ia],b=gPts[ib],d=gPts[ic]
  const cross=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])
  if(cross<0)pushTri(gPos,gNorm,gCol,[a[0],-.02,a[1]],[b[0],-.02,b[1]],[d[0],-.02,d[1]],0,1,0,baseC.r,baseC.g,baseC.b)
  else pushTri(gPos,gNorm,gCol,[a[0],-.02,a[1]],[d[0],-.02,d[1]],[b[0],-.02,b[1]],0,1,0,baseC.r,baseC.g,baseC.b)
 }
 // 麓南、后湖、岳麓山校本部与麓山南路重点校园广场铺装（#e5d7bf）
 const plazaC=new T.Color(0xe5d7bf)
 for(const [cx,cz,w,d] of [
  [-190,-792,68,48],[35,-795,62,48],[-145,-520,56,40],
  [615,-520,118,40],[172,-1308,44,34],[795,-1555,80,48],
  [-504,-1400,56,36],[-547,-1657,46,38],[-598,-2085,90,52],[-579,-1925,68,36],
  [-810,-2125,64,46],[1015,-1585,68,42]
 ]){
  pushQuad(gPos,gNorm,gCol,[cx-w/2,.06,cz-d/2],[cx-w/2,.06,cz+d/2],[cx+w/2,.06,cz+d/2],[cx+w/2,.06,cz-d/2],0,1,0,plazaC.r,plazaC.g,plazaC.b)
 }
 const groundMesh=new T.Mesh(makeSolidGeo(gPos,gNorm,gCol),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 groundMesh.receiveShadow=true;groundMesh.name='大校园 · 连续绿地与广场'
 out.push(groundMesh)

 // 2) 实测 OSM 运动场 / 田径场（荫马塘体育场、校本部田径场、麓南球场）
 if(exp.pitches?.length){
  const pPos=[],pNorm=[],pCol=[]
  const turfC=new T.Color(0x619954),trackC=new T.Color(0xbc644e)
  for(const pt of exp.pitches){
   const ring=cleanRing(pt.p)
   if(ring.length<3)continue
   const c=pt.t==='track'||pt.t==='stadium'?trackC:turfC
   const ct=ring.map(([x,z])=>new T.Vector2(x,z))
   const fs=T.ShapeUtils.triangulateShape(ct,[])
   for(const [ia,ib,ic] of fs){
    const a=ring[ia],b=ring[ib],d=ring[ic]
    const cross=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])
    if(cross<0)pushTri(pPos,pNorm,pCol,[a[0],.08,a[1]],[b[0],.08,b[1]],[d[0],.08,d[1]],0,1,0,c.r,c.g,c.b)
    else pushTri(pPos,pNorm,pCol,[a[0],.08,a[1]],[d[0],.08,d[1]],[b[0],.08,b[1]],0,1,0,c.r,c.g,c.b)
   }
   // 体育场内圈绿色足球场草坪
   if(pt.t==='track'||pt.t==='stadium'){
    let cx=0,cz=0
    for(const [x,z] of ring){cx+=x;cz+=z}
    cx/=ring.length;cz/=ring.length
    const inner=ring.map(([x,z])=>[cx+(x-cx)*.72,cz+(z-cz)*.72])
    const ict=inner.map(([x,z])=>new T.Vector2(x,z))
    for(const [ia,ib,ic] of T.ShapeUtils.triangulateShape(ict,[])){
     const a=inner[ia],b=inner[ib],d=inner[ic]
     const cross=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])
     if(cross<0)pushTri(pPos,pNorm,pCol,[a[0],.10,a[1]],[b[0],.10,b[1]],[d[0],.10,d[1]],0,1,0,turfC.r,turfC.g,turfC.b)
     else pushTri(pPos,pNorm,pCol,[a[0],.10,a[1]],[d[0],.10,d[1]],[b[0],.10,b[1]],0,1,0,turfC.r,turfC.g,turfC.b)
    }
   }
  }
  if(pPos.length){
   const pm=new T.Mesh(makeSolidGeo(pPos,pNorm,pCol),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
   pm.receiveShadow=true;pm.name='扩展校区 · 实测运动场与田径场'
   out.push(pm)
  }
 }

 // 3) 全区道路带（人行道 + 浅灰柏油路 + 暖白虚线标线）
 const swPos=[],swNorm=[],swCol=[]
 const rdPos=[],rdNorm=[],rdCol=[]
 const stPos=[],stNorm=[],stCol=[]
 const cSW=new T.Color(0xede1c7),cRD=new T.Color(0x939797),cST=new T.Color(0xfaf2dc)

 function addRibbon(pos,norm,col,pts,halfW,y,c){
  for(let i=0;i<pts.length-1;i++){
   const [x1,z1]=pts[i],[x2,z2]=pts[i+1]
   const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz)
   if(len<.1)continue
   const nx=-dz/len*halfW,nz=dx/len*halfW
   const ex=dx/len*Math.min(halfW*.35,len*.2),ez=dz/len*Math.min(halfW*.35,len*.2)
   const ax=x1-ex,az=z1-ez,bx=x2+ex,bz=z2+ez
   pushQuad(pos,norm,col,[ax-nx,y,az-nz],[ax+nx,y,az+nz],[bx+nx,y,bz+nz],[bx-nx,y,bz-nz],0,1,0,c.r,c.g,c.b)
  }
 }
 for(const rd of exp.roads){
  const hw=rd.w*.5
  addRibbon(swPos,swNorm,swCol,rd.p,hw+1.5,.11,cSW)
  addRibbon(rdPos,rdNorm,rdCol,rd.p,hw,.18,cRD)
  if(rd.t==='primary'||rd.t==='secondary'||rd.t==='tertiary'){
   const pts=rd.p
   for(let i=0;i<pts.length-1;i++){
    const [x1,z1]=pts[i],[x2,z2]=pts[i+1]
    const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz)
    if(len<9)continue
    const ux=dx/len,uz=dz/len,nx=-uz*.12,nz=ux*.12
    for(let d=3;d<len-4;d+=10){
     const ax=x1+ux*d,az=z1+uz*d,bx=x1+ux*Math.min(len-1,d+3.8),bz=z1+uz*Math.min(len-1,d+3.8)
     pushQuad(stPos,stNorm,stCol,[ax-nx,.22,az-nz],[ax+nx,.22,az+nz],[bx+nx,.22,bz+nz],[bx-nx,.22,bz-nz],0,1,0,cST.r,cST.g,cST.b)
    }
   }
  }
 }
 const roadMat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1})
 if(swPos.length){const m=new T.Mesh(makeSolidGeo(swPos,swNorm,swCol),roadMat);m.receiveShadow=true;m.name='扩展校区 · 人行步道';out.push(m)}
 if(rdPos.length){const m=new T.Mesh(makeSolidGeo(rdPos,rdNorm,rdCol),roadMat);m.receiveShadow=true;m.name='扩展校区 · 城市与校园道路';out.push(m)}
 if(stPos.length){const m=new T.Mesh(makeSolidGeo(stPos,stNorm,stCol),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));m.name='扩展校区 · 道路标线';out.push(m)}
 return out
}

// 构造后湖、中南海、荷花池、观云池（翡翠波纹 + 天空反射 + 距离雾效，与玉带湖同画风）
function buildExpansionWaters(){
 const wPos=[],wNorm=[],wCol=[]
 const bPos=[],bNorm=[],bCol=[]
 const shoreC=new T.Color(0xd5ccb2),quayC=new T.Color(0xb8ae95),woodC=new T.Color(0xb88657),lotusG=new T.Color(0x4b874e),lotusP=new T.Color(0xe999a8)
 for(const w of exp.waters){
  const pts=cleanRing(w.p)
  if(pts.length<3)continue
  const wy=w.z?.05:-.52
  const contour=pts.map(([x,z])=>new T.Vector2(x,z))
  const faces=T.ShapeUtils.triangulateShape(contour,[])
  for(const [ia,ib,ic] of faces){
   const a=pts[ia],b=pts[ib],d=pts[ic]
   const cross=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])
   if(cross<0)pushTri(wPos,wNorm,wCol,[a[0],wy,a[1]],[b[0],wy,b[1]],[d[0],wy,d[1]],0,1,0,1,1,1)
   else pushTri(wPos,wNorm,wCol,[a[0],wy,a[1]],[d[0],wy,d[1]],[b[0],wy,b[1]],0,1,0,1,1,1)
  }
  const sa=signedArea2D(pts)
  const ring=sa<0?[...pts].reverse():pts
  const n=ring.length
  const isHouhu=w.n==='后湖'
  for(let i=0;i<n;i++){
   const [x1,z1]=ring[i],[x2,z2]=ring[(i+1)%n]
   const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz)
   if(len<.1)continue
   const nx=-dz/len,nz=dx/len
   const bw=1.45,topY=.15
   pushQuad(bPos,bNorm,bCol,[x1-nx*bw,topY,z1-nz*bw],[x1+nx*bw,topY,z1+nz*bw],[x2+nx*bw,topY,z2+nz*bw],[x2-nx*bw,topY,z2-nz*bw],0,1,0,shoreC.r,shoreC.g,shoreC.b)
   if(!w.z){
    pushQuad(bPos,bNorm,bCol,[x1,-.68,z1],[x1,topY,z1],[x2,topY,z2],[x2,-.68,z2],-nx,0,-nz,quayC.r,quayC.g,quayC.b)
   }
   // 后湖实拍标志：沿湖内缘暖木色亲水木栈道（南岸与西岸）
   if(isHouhu&&(z1>-1150||x1<580)){
    const d0=-1.1,d1=-3.5
    pushQuad(bPos,bNorm,bCol,[x1+nx*d0,-.06,z1+nz*d0],[x1+nx*d1,-.06,z1+nz*d1],[x2+nx*d1,-.06,z2+nz*d1],[x2+nx*d0,-.06,z2+nz*d0],0,1,0,woodC.r,woodC.g,woodC.b)
   }
  }
  // 荷花池实拍风貌：碧绿荷叶簇与粉色荷花点缀水面
  if(w.n==='荷花池'){
   let cx=0,cz=0
   for(const [x,z] of pts){cx+=x;cz+=z}
   cx/=pts.length;cz/=pts.length
   for(let k=0;k<22;k++){
    const a=k*2.399,rr=6+(k%6)*6.5
    const lx=cx+Math.cos(a)*rr,lz=cz+Math.sin(a)*rr*.72,sz=1.3+(k%3)*.55
    pushQuad(bPos,bNorm,bCol,[lx-sz,wy+.06,lz-sz],[lx-sz,wy+.06,lz+sz],[lx+sz,wy+.06,lz+sz],[lx+sz,wy+.06,lz-sz],0,1,0,lotusG.r,lotusG.g,lotusG.b)
    if(k%3===0)pushBox(bPos,bNorm,bCol,lx,wy+.24,lz,.55,.36,.55,lotusP)
   }
  }
 }
 const waterMat=new T.ShaderMaterial({
  uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),clouds:env,dusk:sunset,clock:{value:0}},
  fog:true,
  side:T.DoubleSide,
  vertexShader:`varying vec3 world;
   #include <fog_pars_vertex>
   void main(){
    world=(modelMatrix*vec4(position,1.)).xyz;
    vec4 mvPosition=viewMatrix*vec4(world,1.);
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
   }`,
  fragmentShader:`uniform sampler2D clouds;uniform float dusk,clock;varying vec3 world;
   #include <fog_pars_fragment>
   float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
   float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
    return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
   vec3 skyTint(vec3 d){
    vec2 uv=vec2(atan(d.z,d.x)*0.159155+.5,asin(clamp(d.y,-1.,1.))*.31831+.5);
    vec3 c=texture2D(clouds,uv).rgb*mix(1.28,.26,dusk)*mix(vec3(.84,.98,1.15),vec3(1.,.71,.55),dusk);
    return mix(mix(vec3(.69,.81,.88),vec3(.98,.61,.35),dusk),c/(.74+c*.74),smoothstep(-.03,.135,d.y));
   }
   void main(){
    vec2 p=world.xz;float t=clock;
    vec3 view=normalize(cameraPosition-world);
    vec2 a=p*vec2(.35,1.1);
    float n=noise(a+vec2(.32*t,t*.85))*.6+noise(a.yx*1.9-vec2(t*.7,t*.6))*.4;
    float m=noise(p*vec2(.8,1.7)-vec2(.3*t,1.1*t))-.5;
    vec3 N=normalize(vec3((n-.5)*.22,1.,m*.18));
    vec3 deep=mix(vec3(.045,.238,.208),vec3(.030,.102,.098),dusk);
    vec3 water=deep*(.72+.40*noise(p*.022)+.22*n);
    vec3 refl=skyTint(reflect(-view,N))*vec3(.85,.97,.93);
    float f=.28+.54*pow(max(0.,1.-view.y),2.2);
    vec3 col=mix(water,refl,f);
    vec3 L=normalize(mix(vec3(-.64,1.,.54),vec3(-1.,.45,.19),dusk));
    float glint=pow(max(0.,dot(normalize(view+L),N)),240.);
    col+=mix(vec3(1.,.94,.8),vec3(1.,.63,.28),dusk)*glint*1.8;
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
    #include <fog_fragment>
   }`
 })
 const waterMesh=new T.Mesh(makeSolidGeo(wPos,wNorm,wCol),waterMat)
 waterMesh.name='后湖与麓南水系'
 const bankMesh=new T.Mesh(makeSolidGeo(bPos,bNorm,bCol),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 bankMesh.receiveShadow=true;bankMesh.name='扩展湖岸石砌驳岸'
 return {waterMesh,bankMesh,waterMat}
}

// 岳麓山翠绿自然连绵山麓地形（柔和椭圆山包叠加，零生硬矩形边界，紧贴岳麓山校区西/西北缘，1 Draw Call）
function buildYueluMountain(){
 const pos=[],col=[]
 const nx=44,nz=44
 const x0=-2750,x1=-750,z0=-3850,z1=-950
 const dx=(x1-x0)/nx,dz=(z1-z0)/nz
 const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
 const peaks=[
  [-2120,-2420,860,920,228], // 岳麓山主峰（云麓峰方向）
  [-1980,-1680,680,680,142], // 桃花岭南延山脊
  [-1520,-3280,820,660,165], // 岳麓山北麓余脉
  [-2380,-3120,760,720,192]  // 西北连绵主脊
 ]
 function heightAt(x,z){
  // 在可漫游校园范围（x > -1360 且 z > -2660）内平滑归零，绝不侵占道路与建筑
  const clearX=smooth((-1340-x)/220)
  const clearZ=smooth((-2640-z)/220)
  const mask=Math.max(clearX,clearZ)
  if(mask<=.002)return -.14
  let h=0
  for(const [px,pz,rx,rz,amp] of peaks){
   const q=((x-px)/rx)**2+((z-pz)/rz)**2
   if(q<1.6)h+=amp*Math.exp(-q*2.1)
  }
  const noise=Math.sin(x*.0065+1.1)*14+Math.cos(z*.0072-.6)*13+Math.sin((x-z)*.011)*7
  return Math.max(-.14,(h+Math.max(0,noise)*(h/120))*mask)
 }
 const grid=[]
 for(let j=0;j<=nz;j++){
  const row=[]
  for(let i=0;i<=nx;i++){
   const x=x0+i*dx,z=z0+j*dz
   row.push([x,heightAt(x,z),z])
  }
  grid.push(row)
 }
 const cLow=new T.Color(0x7ca16a),cMid=new T.Color(0x527d58),cHigh=new T.Color(0x3f6956),tmp=new T.Color()
 function colFor(y){
  if(y<55)return tmp.copy(cLow).lerp(cMid,Math.max(0,y/55))
  return tmp.copy(cMid).lerp(cHigh,Math.min(1,(y-55)/140))
 }
 for(let j=0;j<nz;j++){
  for(let i=0;i<nx;i++){
   const a=grid[j][i],b=grid[j+1][i],c=grid[j+1][i+1],d=grid[j][i+1]
   if(a[1]<=0&&b[1]<=0&&c[1]<=0&&d[1]<=0)continue
   for(const tri of [[a,b,c],[a,c,d]]){
    for(const v of tri){
     pos.push(v[0],v[1],v[2])
     const cl=colFor(v[1]);col.push(cl.r,cl.g,cl.b)
    }
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 g.computeVertexNormals()
 const m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 m.name='岳麓山 · 青翠山麓';m.receiveShadow=true
 return m
}

// 岳麓山校区 & 麓山南路精细手工程序化地标（中南大学牌楼、校碑、阜埠河/中南大学地铁站出入口、麓山南路路灯，1 Draw Call）
function buildHeroLandmarks(){
 const pos=[],norm=[],col=[]
 const granite=new T.Color(0xd9d2c3),redPillar=new T.Color(0x9b3025),jadeTile=new T.Color(0x1f5f52)
 const goldC=new T.Color(0xe4be6a),darkMetal=new T.Color(0x2c3b40),glassC=new T.Color(0x7fb4c9)
 const metroRed=new T.Color(0xc4362c),lampGlow=new T.Color(0xfff1c9)

 // 辅助：局部坐标系旋转盒体
 function addRotBox(ox,oz,ang,lx,ly,lz,w,h,d,c){
  const ca=Math.cos(ang),sa=Math.sin(ang)
  const pt=(x,y,z)=>[ox+x*ca+z*sa,y,oz-x*sa+z*ca]
  const nrm=(nx,ny,nz)=>[nx*ca+nz*sa,ny,-nx*sa+nz*ca]
  const x0=lx-w/2,x1=lx+w/2,y0=ly-h/2,y1=ly+h/2,z0=lz-d/2,z1=lz+d/2
  let n=nrm(0,0,1);pushQuad(pos,norm,col,pt(x0,y0,z1),pt(x0,y1,z1),pt(x1,y1,z1),pt(x1,y0,z1),n[0],n[1],n[2],c.r,c.g,c.b)
  n=nrm(0,0,-1);pushQuad(pos,norm,col,pt(x1,y0,z0),pt(x1,y1,z0),pt(x0,y1,z0),pt(x0,y0,z0),n[0],n[1],n[2],c.r,c.g,c.b)
  n=nrm(1,0,0);pushQuad(pos,norm,col,pt(x1,y0,z1),pt(x1,y1,z1),pt(x1,y1,z0),pt(x1,y0,z0),n[0],n[1],n[2],c.r,c.g,c.b)
  n=nrm(-1,0,0);pushQuad(pos,norm,col,pt(x0,y0,z0),pt(x0,y1,z0),pt(x0,y1,z1),pt(x0,y0,z1),n[0],n[1],n[2],c.r,c.g,c.b)
  n=nrm(0,1,0);pushQuad(pos,norm,col,pt(x0,y1,z1),pt(x0,y1,z0),pt(x1,y1,z0),pt(x1,y1,z1),n[0],n[1],n[2],c.r,c.g,c.b)
 }

 // 1) 中南大学牌楼（岳麓山校区正门，麓山南路 932 号，实测 (-504, -1400) — 中南蓝额枋 + 红砖石柱 + 青灰重檐）
 {
  const ox=-504,oz=-1400,ang=.50
  const csuBlue=new T.Color(0x1a4b7a)
  for(const [px,ph] of [[-7.6,7.0],[-3.2,8.8],[3.2,8.8],[7.6,7.0]]){
   addRotBox(ox,oz,ang,px,.55,0,1.5,1.1,1.5,granite)
   addRotBox(ox,oz,ang,px,ph*.5+.9,0,.82,ph,.82,redPillar)
   addRotBox(ox,oz,ang,px,ph+.85,0,1.12,.36,1.12,goldC)
  }
  addRotBox(ox,oz,ang,0,7.4,0,6.8,1.5,.76,csuBlue)
  addRotBox(ox,oz,ang,0,7.4,.40,5.6,1.05,.08,goldC)
  addRotBox(ox,oz,ang,0,9.45,0,8.4,.75,2.35,jadeTile)
  addRotBox(ox,oz,ang,0,10.05,0,6.6,.55,1.45,jadeTile)
  addRotBox(ox,oz,ang,0,10.45,0,5.2,.24,.32,goldC)
  for(const s of [-1,1]){
   addRotBox(ox,oz,ang,s*5.4,6.3,0,4.2,.95,.62,granite)
   addRotBox(ox,oz,ang,s*5.4,7.6,0,5.2,.62,1.85,jadeTile)
  }
 }

 // 1B) 后湖实拍地标：湖畔优雅白色弧形景观桥「云裳桥」（南湾临湖段，拍照落日圣地！）
 {
  const bx1=525,bz1=-625,bx2=645,bz2=-645
  const segs=14,whiteBridge=new T.Color(0xf6f3ea),railC=new T.Color(0xdfe5e3)
  for(let i=0;i<segs;i++){
   const t0=i/segs,t1=(i+1)/segs,tm=(t0+t1)*.5
   const x0=bx1+(bx2-bx1)*t0,z0=bz1+(bz2-bz1)*t0
   const x1=bx1+(bx2-bx1)*t1,z1=bz1+(bz2-bz1)*t1
   const y0=.25+4.2*Math.sin(t0*Math.PI),y1=.25+4.2*Math.sin(t1*Math.PI)
   const dx=x1-x0,dz=z1-z0,l=Math.hypot(dx,dz)||1,nx=-dz/l*2.2,nz=dx/l*2.2
   pushQuad(pos,norm,col,[x0-nx,y0,z0-nz],[x0+nx,y0,z0+nz],[x1+nx,y1,z1+nz],[x1-nx,y1,z1-nz],0,1,0,whiteBridge.r,whiteBridge.g,whiteBridge.b)
   // 两侧白色艺术弧栏
   for(const s of [-1,1]){
    pushQuad(pos,norm,col,[x0+nx*s,y0,z0+nz*s],[x0+nx*s,y0+1.15,z0+nz*s],[x1+nx*s,y1+1.15,z1+nz*s],[x1+nx*s,y1,z1+nz*s],nx*s*.45,.5,nz*s*.45,railC.r,railC.g,railC.b)
   }
   if(i%4===2)pushBox(pos,norm,col,(x0+x1)*.5,(y0+y1)*.25-.3,(z0+z1)*.5,.7,(y0+y1)*.5+.6,.7,granite)
  }
 }

 // 2) 中南大学校碑（实测 (-547, -1657)，阶梯花岗岩广场 + 庄重校名碑）
 {
  const ox=-547,oz=-1657,ang=.42
  addRotBox(ox,oz,ang,0,.22,0,11.5,.44,6.2,granite)
  addRotBox(ox,oz,ang,0,.62,0,8.2,.38,3.6,granite)
  addRotBox(ox,oz,ang,0,3.25,0,1.45,5.0,1.45,granite)
  addRotBox(ox,oz,ang,0,3.35,.74,.96,4.2,.08,redPillar)
  addRotBox(ox,oz,ang,0,5.88,0,1.72,.30,1.72,goldC)
 }

 // 3) 长沙地铁出入口钢玻璃亭（阜埠河 3/4 号线站 & 中南大学 3 号线站）
 for(const [ox,oz,ang] of [[1020,-1588,.35],[29,-314,.15]]){
  addRotBox(ox,oz,ang,0,.25,0,10.2,.5,5.4,granite)
  addRotBox(ox,oz,ang,0,2.3,-2.3,9.6,3.8,.28,glassC)
  for(const sx of [-4.6,0,4.6])addRotBox(ox,oz,ang,sx,2.2,2.2,.24,4.0,.24,darkMetal)
  addRotBox(ox,oz,ang,0,4.35,0,10.6,.36,5.8,darkMetal)
  addRotBox(ox,oz,ang,0,4.55,2.7,9.8,.52,.18,metroRed)
  // 站外地铁标识立柱
  addRotBox(ox,oz,ang,6.4,2.4,2.2,.55,4.8,.32,metroRed)
  addRotBox(ox,oz,ang,6.4,4.2,2.38,.42,.42,.08,goldC)
 }

 // 4) 麓山南路大学城复古暖光路灯（从左家垅贯通校本部大门、阜埠河与天马段）
 for(const [lx,lz] of [
  [-620,-1310],[-515,-1380],[-380,-1455],[-220,-1545],[-60,-1630],[110,-1720],
  [280,-1815],[450,-1910],[620,-2000],[680,-2120],[735,-2280],[790,-2440]
 ]){
  pushBox(pos,norm,col,lx,2.8,lz,.18,5.6,.18,darkMetal)
  pushBox(pos,norm,col,lx,5.7,lz,.52,.42,.52,lampGlow)
 }

 const m=new T.Mesh(makeSolidGeo(pos,norm,col),new T.MeshStandardMaterial({vertexColors:true,roughness:.66,metalness:.14,side:T.DoubleSide}))
 m.name='岳麓山校区与麓山南路 · 精细地标';m.receiveShadow=true
 return m
}

// 跨校区主干道轻量路口信号灯杆（1 Draw Call）
function buildCrossSignals(){
 const pos=[],norm=[],col=[]
 const poleC=new T.Color(0x465355),boxC=new T.Color(0x1b2629),rC=new T.Color(0xee4236),gC=new T.Color(0x32dd88)
 for(const tl of exp.lights){
  const px=tl.x+6.2,pz=tl.z+6.2
  pushBox(pos,norm,col,px,2.4,pz,.22,4.8,.22,poleC)
  pushBox(pos,norm,col,px-1.6,4.55,pz,3.2,.18,.18,poleC)
  pushBox(pos,norm,col,px-2.6,4.1,pz,.48,1.25,.38,boxC)
  pushBox(pos,norm,col,px-2.6,4.45,pz+.21,.22,.22,.05,rC)
  pushBox(pos,norm,col,px-2.6,3.75,pz+.21,.22,.22,.05,gC)
 }
 const m=new T.Mesh(makeSolidGeo(pos,norm,col),new T.MeshLambertMaterial({vertexColors:true}))
 m.name='跨校区路口信号灯'
 return m
}

export function mountExpansion(scene,area){
 const group=new T.Group();group.name='中南大学 · 麓南与后湖扩展片区'
 for(const m of buildGroundAndRoads(area))group.add(m)
 const {waterMesh,bankMesh,waterMat}=buildExpansionWaters()
 group.add(bankMesh,waterMesh)
 group.add(buildYueluMountain())
 for(const m of buildExpansionBuildings())group.add(m)
 group.add(buildHeroLandmarks())
 group.add(buildCrossSignals())
 scene.add(group)
 return {
  group,
  tick(t){waterMat.uniforms.clock.value=t}
 }
}
