// 中南大学 1:1 真实比例全片区精细扩展渲染模块（V10 精品重做版）
// 对照最新航拍与实拍资料还原：
// - 岳麓山校区：和平楼/民主楼（1936 清水红砖+雪白石材拱窗腰线+青灰筒瓦坡顶+真玻璃老虎窗）、
//   本部图书馆（米黄石材经典立面）、云麓山庄（白墙黛瓦小青瓦）、中南大学牌楼（四柱三间+抱鼓石+飞檐翘角斗拱重檐）
// - 麓南校区：升华公寓（暖白凹阳台+空调格栅）、升华二食堂（深灰面砖+大面积玻璃幕墙）、荷花池（圆形辐射荷叶与荷花）
// - 后湖国际艺术园：素白文创画廊、云裳桥（拱肋+竖向白栏+扶手圆管）、2024 新地标「镜像」湖石艺术亭、湖畔遮阳伞休闲区
// - 麓山南路走廊：统一店招骑楼+彩色遮阳篷+鹅颈复古路灯+阜埠河/中南大学地铁出入口（下沉楼梯+格栅雨棚）
// 全片区高度合批 + 世界米制高清纹理 + 实时太阳阴影，兼顾精品画质与丝滑帧率！
import * as T from 'three'
import exp from './expansion_data.json'
import {env,sunset} from './water.js'

export {exp}

// build.py 同源建筑立面配色（现代/宿舍/商业楼顶点调色；历史红砖楼改为贴图直绘红砖，顶点给纯白保真白石线条！）
const TINTS=[
 0xf1eadb, // 0: 暖石灰（潇湘/升华主色调）
 0xe7e2d8, // 1: 米灰石材
 0xdee5e7, // 2: 淡青灰教学科研楼
 0xd9a896, // 3: 暖陶土点缀（仅非红砖楼用）
 0xf5f1e8, // 4: 象牙白现代楼
 0xe0d6c4  // 5: 暖褐石材
]

function makeTexCanvas(size,drawFn,repeat=true){
 const c=document.createElement('canvas');c.width=size;c.height=size
 drawFn(c.getContext('2d'),size)
 const tex=new T.CanvasTexture(c)
 tex.colorSpace=T.SRGBColorSpace
 if(repeat)tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.anisotropy=8
 return tex
}

function hash2(x,y){
 const s=Math.sin(x*127.1+y*311.7)*43758.5453123
 return s-Math.floor(s)
}

// 风格 0：岳麓山 1936 经典清水红砖楼（红砖本体直绘 + 雪白石灰岩拱券/窗眉/腰线/壁柱，彻底修复白线被染红！）
function makeHeritageTex(){
 return makeTexCanvas(1024,(g,S)=>{
  // 真实温暖清水红砖底色 + 细腻色差砖块肌理
  g.fillStyle='#9b4a3a';g.fillRect(0,0,S,S)
  const bh=16,bw=44
  for(let r=0;r<S/bh;r++){
   const off=(r%2)*(bw/2)
   for(let c=-1;c<S/bw+1;c++){
    const n=hash2(c+r*13,r*7)
    const rr=Math.round(145+n*28),gg=Math.round(68+n*20),bb=Math.round(52+n*16)
    g.fillStyle=`rgb(${rr},${gg},${bb})`
    g.fillRect(c*bw+off+1,r*bh+1,bw-2,bh-2)
   }
  }
  const rows=4,cols=6,rh=S/rows,cw=S/cols
  const panes=['#324d5e','#3c5a6d','#2a4150','#385466']
  for(let r=0;r<rows;r++){
   const y=r*rh
   // 楼层雪白石材腰线 + 檐下 AO 阴影
   g.fillStyle='rgba(36,18,14,.28)';g.fillRect(0,y,S,11)
   g.fillStyle='#f6f2e8';g.fillRect(0,y+rh*.85,S,rh*.095)
   g.fillStyle='#cfc7b8';g.fillRect(0,y+rh*.945,S,rh*.055)
   // 竖向古典砖柱与白石饰条
   for(let k=0;k<cols;k++){
    const x=k*cw
    g.fillStyle='rgba(255,248,236,.12)';g.fillRect(x,y+11,11,rh*.74)
    g.fillStyle='rgba(55,24,18,.18)';g.fillRect(x+11,y+11,4,rh*.74)
    // 拱顶窄高民国窗（比例修长典雅，不再肥大拥挤！）
    const wx=x+38,ww=cw-76,wy=y+rh*.18,wh=rh*.59,rad=ww*.5,ay=wy+rad*.85
    // 雪白石材拱券外圈与拱心石
    g.fillStyle='#f7f3ea'
    g.beginPath();g.arc(wx+rad,ay,rad+7,Math.PI,0);g.lineTo(wx+ww+7,wy+wh+2);g.lineTo(wx-7,wy+wh+2);g.closePath();g.fill()
    g.fillRect(wx-11,wy+wh,ww+22,10)
    g.fillStyle='#d5ccbc';g.fillRect(wx-9,wy+wh+10,ww+18,5)
    // 深色窗洞内凹阴影
    g.fillStyle='#243138'
    g.beginPath();g.arc(wx+rad,ay,rad+1,Math.PI,0);g.lineTo(wx+ww+1,wy+wh);g.lineTo(wx-1,wy+wh);g.closePath();g.fill()
    // 窗玻璃 + 天空渐层反光
    const gl=g.createLinearGradient(wx,wy,wx,wy+wh)
    gl.addColorStop(0,'#6d8f9e');gl.addColorStop(.32,panes[(r*5+k*3)%panes.length]);gl.addColorStop(1,'#263842')
    g.fillStyle=gl
    g.beginPath();g.arc(wx+rad,ay,rad-3,Math.PI,0);g.lineTo(wx+ww-3,wy+wh-3);g.lineTo(wx+3,wy+wh-3);g.closePath();g.fill()
    // 室内微弱米色窗帘
    if(hash2(r,k)>.42){
     g.fillStyle='rgba(232,221,196,.20)'
     g.fillRect(wx+4,ay+4,ww*.26,wh-(ay-wy)-8)
     g.fillRect(wx+ww*.74-4,ay+4,ww*.26,wh-(ay-wy)-8)
    }
    // 细白十字六格木窗棂
    g.fillStyle='#efeae0'
    g.fillRect(wx+rad-2,wy+2,4,wh-4)
    g.fillRect(wx+2,ay,ww-4,3.5)
    g.fillRect(wx+2,wy+wh*.68,ww-4,3.5)
   }
  }
 })
}

// 风格 1：现代高校教学/科研楼（细密 6×4 石材立柱 + 蓝灰玻璃幕墙 + 天空反光与窗帘细节）
function makeAcademicTex(){
 return makeTexCanvas(1024,(g,S)=>{
  g.fillStyle='#eceae2';g.fillRect(0,0,S,S)
  // 细微石材挂板分缝
  g.strokeStyle='rgba(120,124,118,.18)';g.lineWidth=2
  for(let x=0;x<S;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,S);g.stroke()}
  for(let y=0;y<S;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(S,y);g.stroke()}
  const rows=4,cols=6,rh=S/rows,cw=S/cols
  const panes=['#3e6378','#497084','#36586c','#4d7589']
  for(let r=0;r<rows;r++){
   const y=r*rh
   g.fillStyle='rgba(40,52,58,.15)';g.fillRect(0,y,S,10)
   g.fillStyle='#faf8f2';g.fillRect(0,y+rh*.82,S,rh*.11)
   g.fillStyle='#c4c8c0';g.fillRect(0,y+rh*.93,S,rh*.07)
   for(let k=0;k<cols;k++){
    const x=k*cw,wx=x+12,ww=cw-24,wy=y+rh*.16,wh=rh*.64
    // 铝型材深灰窗框 + 阴影
    g.fillStyle='#2a3840';g.fillRect(wx-2,wy-2,ww+4,wh+4)
    const gl=g.createLinearGradient(wx,wy,wx+ww,wy+wh)
    gl.addColorStop(0,'#7aa0b3');gl.addColorStop(.38,panes[(r*7+k*3)%panes.length]);gl.addColorStop(1,'#2d4a5a')
    g.fillStyle=gl;g.fillRect(wx+3,wy+3,ww-6,wh-6)
    // 斜向天空反光条
    g.fillStyle='rgba(232,246,252,.18)'
    g.beginPath();g.moveTo(wx+3,wy+wh*.45);g.lineTo(wx+ww*.52,wy+3);g.lineTo(wx+ww*.78,wy+3);g.lineTo(wx+3,wy+wh*.70);g.closePath();g.fill()
    // 室内百叶隐影
    if(hash2(r*3,k+5)>.5){
     g.fillStyle='rgba(240,236,220,.16)'
     g.fillRect(wx+4,wy+4,ww-8,wh*.28)
    }
    // 精致竖横分格窗挺
    g.fillStyle='#cad2cd'
    g.fillRect(wx+ww*.33,wy+2,3,wh-4)
    g.fillRect(wx+ww*.67,wy+2,3,wh-4)
    g.fillStyle='#5c7078';g.fillRect(wx+3,wy+wh*.42,ww-6,3)
   }
  }
 })
}

// 风格 2：学生公寓合院宿舍（暖白粉墙 + 真实深凹阳台 + 细白护栏 + 空调外机百叶 + 生活细节）
function makeDormTex(){
 return makeTexCanvas(1024,(g,S)=>{
  g.fillStyle='#f3f0e8';g.fillRect(0,0,S,S)
  // 细腻涂料颗粒感
  for(let i=0;i<600;i++){
   const x=hash2(i,1)*S,y=hash2(i,2)*S
   g.fillStyle=i%2?'rgba(180,175,165,.08)':'rgba(255,255,255,.12)'
   g.fillRect(x,y,14,14)
  }
  const rows=4,cols=5,rh=S/rows,cw=S/cols
  for(let r=0;r<rows;r++){
   const y=r*rh
   // 楼板挑檐阴影与白边
   g.fillStyle='rgba(48,54,56,.22)';g.fillRect(0,y,S,14)
   g.fillStyle='#e5e1d5';g.fillRect(0,y+rh*.86,S,rh*.10)
   g.fillStyle='#bfbcb0';g.fillRect(0,y+rh*.96,S,rh*.04)
   for(let k=0;k<cols;k++){
    const x=k*cw,bx=x+14,bw=cw-28,by=y+rh*.13,bh=rh*.73
    // 凹阳台背影腔体渐暗
    const bg=g.createLinearGradient(0,by,0,by+bh)
    bg.addColorStop(0,'#464f52');bg.addColorStop(.55,'#6a7478');bg.addColorStop(1,'#848d90')
    g.fillStyle=bg;g.fillRect(bx,by,bw,bh)
    // 阳台推拉门玻璃
    g.fillStyle='#3b5664';g.fillRect(bx+8,by+8,bw*.66,bh-12)
    g.fillStyle='rgba(220,238,246,.16)';g.fillRect(bx+8,by+8,bw*.66,bh*.24)
    g.fillStyle='#c5cbc4';g.fillRect(bx+8+bw*.33,by+8,3,bh-12)
    // 阳台晾晒微点（淡蓝/暖白衣物剪影，极小点缀增加校园生活感）
    const lh=hash2(r*11+k,k*5)
    if(lh>.68){
     g.fillStyle=lh>.84?'rgba(235,240,242,.55)':'rgba(130,175,198,.48)'
     g.fillRect(bx+24,by+22,20,38)
     g.fillStyle='rgba(242,216,165,.42)';g.fillRect(bx+50,by+26,16,32)
    }
    // 右侧百叶空调格栅与白色外机
    g.fillStyle='#a8aea8';g.fillRect(bx+bw-36,by+bh*.30,28,bh*.48)
    g.fillStyle='#eef0ec';g.fillRect(bx+bw-32,by+bh*.46,20,bh*.28)
    g.fillStyle='#6c7474';g.beginPath();g.arc(bx+bw-23,by+bh*.60,6.5,0,Math.PI*2);g.fill()
    g.fillStyle='#727874'
    for(let lv=0;lv<5;lv++)g.fillRect(bx+bw-34,by+bh*.32+lv*8,24,2)
    // 前景精致白色护栏
    g.fillStyle='#f8f6f0';g.fillRect(bx-1,by+bh*.53,bw+2,6)
    g.fillStyle='#e6e3da';g.fillRect(bx-1,by+bh*.89,bw+2,8)
    for(let b=0;b<=8;b++)g.fillRect(bx+4+b*(bw-10)/8,by+bh*.56,2.5,bh*.35)
   }
  }
 })
}

// 风格 3：麓山南路商业街 & 食堂骑楼（暖光通透橱窗 + 大学城有机更新红/黛绿/暖金店招 + 细格上层窗）
function makeStreetTex(){
 return makeTexCanvas(1024,(g,S)=>{
  g.fillStyle='#efe9de';g.fillRect(0,0,S,S)
  const rows=4,cols=5,rh=S/rows,cw=S/cols
  const banners=['#8f3428','#1b5948','#b2762b','#2a4d66','#693c35']
  for(let r=0;r<rows;r++){
   const y=r*rh
   g.fillStyle='#faf5ea';g.fillRect(0,y+rh*.86,S,rh*.10)
   g.fillStyle='#bfb5a0';g.fillRect(0,y+rh*.96,S,rh*.04)
   for(let k=0;k<cols;k++){
    const x=k*cw
    // 店招横匾（边框 + 模拟中文字块节奏）
    g.fillStyle=banners[(r*2+k)%banners.length]
    g.fillRect(x+8,y+rh*.08,cw-16,rh*.17)
    g.strokeStyle='#ecd7a2';g.lineWidth=2;g.strokeRect(x+12,y+rh*.11,cw-24,rh*.11)
    g.fillStyle='#fff4d6'
    for(let w=0;w<4;w++)g.fillRect(x+32+w*34,y+rh*.14,22,10)
    // 通透暖色橱窗
    g.fillStyle='#333d40';g.fillRect(x+10,y+rh*.28,cw-20,rh*.56)
    const wg=g.createLinearGradient(0,y+rh*.28,0,y+rh*.84)
    wg.addColorStop(0,'#7b959e');wg.addColorStop(.42,'#46606b');wg.addColorStop(1,'#8c724c')
    g.fillStyle=wg;g.fillRect(x+15,y+rh*.32,cw-30,rh*.48)
    g.fillStyle='rgba(255,236,190,.30)';g.fillRect(x+15,y+rh*.32,cw-30,rh*.20)
    g.fillStyle='#e5dfd0';g.fillRect(x+cw*.5-2,y+rh*.30,4,rh*.52)
   }
  }
 })
}

// 专属世界米制微噪点草坪贴图（与原版潇湘草坪色调无缝衔接）
function makeGrassTex(){
 return makeTexCanvas(512,(g,S)=>{
  g.fillStyle='#96b376';g.fillRect(0,0,S,S)
  for(let i=0;i<3600;i++){
   const x=hash2(i,3)*S,y=hash2(i,4)*S,w=4+hash2(i,5)*12,h=4+hash2(i,6)*10
   const n=hash2(i,7)
   g.fillStyle=n>.66?'rgba(170,196,122,.28)':n>.33?'rgba(122,158,92,.26)':'rgba(98,136,78,.18)'
   g.fillRect(x,y,w,h)
  }
 })
}

// 专属沥青颗粒道路贴图
function makeAsphaltTex(){
 return makeTexCanvas(512,(g,S)=>{
  g.fillStyle='#808586';g.fillRect(0,0,S,S)
  for(let i=0;i<5000;i++){
   const x=hash2(i,8)*S,y=hash2(i,9)*S,n=hash2(i,10)
   g.fillStyle=n>.5?'rgba(215,218,215,.12)':'rgba(48,52,54,.16)'
   g.fillRect(x,y,3,3)
  }
 })
}

// 专属花岗岩广场方砖铺装贴图
function makePlazaTex(){
 return makeTexCanvas(512,(g,S)=>{
  g.fillStyle='#e6dac2';g.fillRect(0,0,S,S)
  const step=64
  for(let r=0;r<S/step;r++)for(let c=0;c<S/step;c++){
   const n=hash2(r*9+c,c*3)
   const v=Math.round(n*16-8)
   g.fillStyle=`rgb(${228+v},${216+v},${193+v})`
   g.fillRect(c*step+1,r*step+1,step-2,step-2)
  }
  g.strokeStyle='rgba(155,142,122,.32)';g.lineWidth=2
  for(let i=0;i<=S;i+=step){
   g.beginPath();g.moveTo(i,0);g.lineTo(i,S);g.stroke()
   g.beginPath();g.moveTo(0,i);g.lineTo(S,i);g.stroke()
  }
 })
}

// 专属小青瓦/筒瓦屋顶贴图（用于和平楼/民主楼/本部图书馆/云麓山庄坡屋顶）
function makeRoofTileTex(){
 return makeTexCanvas(512,(g,S)=>{
  g.fillStyle='#d9d9d9';g.fillRect(0,0,S,S)
  // 竖向筒瓦瓦垄明暗立体感
  for(let x=0;x<S;x+=16){
   const grad=g.createLinearGradient(x,0,x+16,0)
   grad.addColorStop(0,'#a8a8a8');grad.addColorStop(.45,'#f4f4f4');grad.addColorStop(1,'#969696')
   g.fillStyle=grad;g.fillRect(x,0,16,S)
  }
  // 横向瓦片搭接缝阴影
  for(let y=0;y<S;y+=32){
   g.fillStyle='rgba(35,35,35,.22)';g.fillRect(0,y,S,4)
  }
 })
}

function makePlaqueTex(text,bg='#1a4b7a',fg='#ffe8a6',border='#e4be6a'){
 const c=document.createElement('canvas');c.width=512;c.height=160
 const g=c.getContext('2d')
 g.fillStyle=bg;g.fillRect(0,0,512,160)
 g.strokeStyle=border;g.lineWidth=8;g.strokeRect(10,10,492,140)
 g.lineWidth=2;g.strokeRect(22,22,468,116)
 g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle'
 g.font='bold 76px KaiTi,STKaiti,serif'
 g.fillText(text,256,83)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 return tex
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

function pushBox(pos,norm,col,cx,cy,cz,w,h,d,c,uv=null){
 const x0=cx-w/2,x1=cx+w/2,y0=cy-h/2,y1=cy+h/2,z0=cz-d/2,z1=cz+d/2
 pushQuad(pos,norm,col,[x0,y0,z1],[x0,y1,z1],[x1,y1,z1],[x1,y0,z1],0,0,1,c.r,c.g,c.b,uv)
 pushQuad(pos,norm,col,[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z0],0,0,-1,c.r,c.g,c.b,uv)
 pushQuad(pos,norm,col,[x1,y0,z1],[x1,y1,z1],[x1,y1,z0],[x1,y0,z0],1,0,0,c.r,c.g,c.b,uv)
 pushQuad(pos,norm,col,[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],[x0,y0,z1],-1,0,0,c.r,c.g,c.b,uv)
 pushQuad(pos,norm,col,[x0,y1,z1],[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],0,1,0,c.r,c.g,c.b,uv)
}

function pushCyl(pos,norm,col,cx,cy,cz,rTop,rBot,h,segs,c){
 const y0=cy-h*.5,y1=cy+h*.5
 for(let i=0;i<segs;i++){
  const a0=i*Math.PI*2/segs,a1=(i+1)*Math.PI*2/segs
  const c0=Math.cos(a0),s0=Math.sin(a0),c1=Math.cos(a1),s1=Math.sin(a1)
  const am=(a0+a1)*.5,nx=Math.cos(am),nz=Math.sin(am)
  pushQuad(pos,norm,col,
   [cx+rBot*c0,y0,cz+rBot*s0],[cx+rTop*c0,y1,cz+rTop*s0],
   [cx+rTop*c1,y1,cz+rTop*s1],[cx+rBot*c1,y0,cz+rBot*s1],
   nx,0,nz,c.r,c.g,c.b)
  // 顶盖
  pushTri(pos,norm,col,[cx,y1,cz],[cx+rTop*c0,y1,cz+rTop*s0],[cx+rTop*c1,y1,cz+rTop*s1],0,1,0,c.r,c.g,c.b)
 }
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
 const m=new T.MeshStandardMaterial({map:tex,vertexColors:true,roughness:.76,metalness:.05,side:T.DoubleSide})
 m.onBeforeCompile=shader=>{
  shader.uniforms.dusk=sunset
  shader.vertexShader='varying vec3 vWorldPos;\n'+shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvWorldPos=(modelMatrix*vec4(position,1.)).xyz;')
  shader.fragmentShader='uniform float dusk;varying vec3 vWorldPos;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   float winMask=smoothstep(.42,.15,diffuseColor.r-diffuseColor.b);
   float lit=step(.62,fract(sin(floor(vWorldPos.y/3.5)*17.3+floor((vWorldPos.x+vWorldPos.z)*.24)*9.1)*147.3));
   outgoingLight+=winMask*lit*dusk*vec3(.38,.22,.08);
   #include <opaque_fragment>`)
 }
 return m
}

// 4 风格高清立面合批（开启真实投影）+ 纹理化斜坡瓦顶（带真玻璃老虎窗）+ 屋顶机电间/空调外机/商铺遮阳篷
function buildExpansionBuildings(){
 const buckets=[0,1,2,3].map(()=>({pos:[],norm:[],col:[],uv:[]}))
 const rPos=[],rNorm=[],rCol=[]
 const tPos=[],tNorm=[],tCol=[],tUv=[] // 独立纹理化斜坡瓦顶批次
 const tmpC=new T.Color()
 const roofC=new T.Color(0xcbcac0),lipC=new T.Color(0xf4efe3),skirtC=new T.Color(0xb0a48e)
 const tileSlate=new T.Color(0x4a5e66),tileTerra=new T.Color(0x9b4d3a),eaveC=new T.Color(0xf3ece0)
 const mechC=new T.Color(0xded9cb),mechCap=new T.Color(0x889191),skyGlass=new T.Color(0x6d98ac),winDark=new T.Color(0x2f4858)
 const acWhite=new T.Color(0xecedec),acFan=new T.Color(0x3a4347)
 const awningCols=[new T.Color(0x1b6250),new T.Color(0xa94534),new T.Color(0xc89038)]

 function extrudeRing(ring,h,cr,cg,cb,bkt,isHole=false,kind=4,bIdx=0){
  const sa=signedArea2D(ring)
  const pts=(isHole?(sa>0):(sa<0))?[...ring].reverse():ring
  let perim=0
  const n=pts.length
  const skirtH=Math.min(1.3,h*.22)
  const lipH=h+.58
  const tileW=kind===0?22:kind===2?20:22
  for(let i=0;i<n;i++){
   const [x1,z1]=pts[i],[x2,z2]=pts[(i+1)%n]
   const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz)
   if(len<.05)continue
   const nx=-dz/len,nz=dx/len
   const u0=perim/tileW,u1=(perim+len)/tileW
   perim+=len
   // 1) 花岗岩石材勒脚基座 + 压顶线
   pushQuad(rPos,rNorm,rCol,[x1,0,z1],[x1,skirtH,z1],[x2,skirtH,z2],[x2,0,z2],nx,0,nz,skirtC.r,skirtC.g,skirtC.b)
   pushQuad(rPos,rNorm,rCol,[x1,skirtH,z1],[x1,skirtH+.14,z1],[x2,skirtH+.14,z2],[x2,skirtH,z2],nx,0,nz,eaveC.r,eaveC.g,eaveC.b)
   // 2) 世界米制高清分风格立面贴图
   const v0=0,v1=(h-skirtH)/14.5
   pushQuad(bkt.pos,bkt.norm,bkt.col,[x1,skirtH,z1],[x1,h,z1],[x2,h,z2],[x2,skirtH,z2],nx,0,nz,cr,cg,cb,bkt.uv,u0,v0,u1,v1)
   // 3) 奶油白女儿墙挑檐
   pushQuad(rPos,rNorm,rCol,[x1,h,z1],[x1,lipH,z1],[x2,lipH,z2],[x2,h,z2],nx,0,nz,lipC.r,lipC.g,lipC.b)
   // 4) 麓山南路商业街/食堂一楼彩色斜向遮阳篷
   if(!isHole&&kind===3&&len>=6.5&&h>=6.5&&i%2===0){
    const aw=awningCols[(bIdx+i)%awningCols.length]
    const inset=Math.min(1.2,len*.12)
    const ux=dx/len,uz=dz/len
    const ax1=x1+ux*inset,az1=z1+uz*inset,ax2=x2-ux*inset,az2=z2-uz*inset
    const proj=1.65
    pushQuad(rPos,rNorm,rCol,[ax1,3.6,az1],[ax1+nx*proj,2.95,az1+nz*proj],[ax2+nx*proj,2.95,az2+nz*proj],[ax2,3.6,az2],nx*.38,.92,nz*.38,aw.r,aw.g,aw.b)
    // 雨篷垂边
    pushQuad(rPos,rNorm,rCol,[ax1+nx*proj,2.68,az1+nz*proj],[ax1+nx*proj,2.95,az1+nz*proj],[ax2+nx*proj,2.95,az2+nz*proj],[ax2+nx*proj,2.68,az2+nz*proj],nx,0,nz,aw.r*.88,aw.g*.88,aw.b*.88)
   }
  }
 }

 for(let bi=0;bi<exp.buildings.length;bi++){
  const b=exp.buildings[bi]
  const h=b.h
  const kind=b.k??4
  const pts=b.p
  let cx=0,cz=0
  for(const [px,pz] of pts){cx+=px;cz+=pz}
  cx/=pts.length;cz/=pts.length

  // 针对实拍核实的地标建筑做精确材质归类与配色校准
  const isPeaceHall=Math.hypot(cx-(-591),cz-(-2049))<35||Math.hypot(cx-(-508),cz-(-2070))<35||Math.hypot(cx-(-524),cz-(-2138))<35
  const isMainLib=Math.hypot(cx-(-579),cz-(-1976))<35
  const isCanteen2=Math.hypot(cx-(-214),cz-(-825))<35
  const isYunlu=Math.hypot(cx-(-589),cz-(-2297))<35||Math.hypot(cx-(-573),cz-(-2248))<30
  const isHouhuArt=cx>360&&cx<920&&cz<-420&&cz>-1250&&h<=14

  let bktIdx=kind===0?0:kind===1?1:kind===2?2:kind===3?3:(bi%2===0?1:2)
  let useTint=TINTS[b.s%TINTS.length]
  let forcePitched=!!b.r
  let forceSlate=false

  if(isPeaceHall){
   // 1936 梁思成/林徽因「和平楼 / 民主楼」：纯正清水红砖贴图 + 纯白顶点调制（保真雪白拱窗与腰线！）+ 青灰筒瓦
   bktIdx=0;useTint=0xffffff;forcePitched=true;forceSlate=true
  }else if(isMainLib){
   // 校本部图书馆：米黄/浅咖石材大气立面
   bktIdx=1;useTint=0xe8d9be;forcePitched=false
  }else if(isCanteen2){
   // 升华学生二食堂：实拍深灰色面砖 + 大面积玻璃幕墙
   bktIdx=1;useTint=0x7a8388;forcePitched=false
  }else if(isYunlu){
   // 云麓山庄：实拍白墙黛瓦小青瓦坡顶
   bktIdx=1;useTint=0xf6f3ec;forcePitched=true;forceSlate=true
  }else if(isHouhuArt){
   // 后湖国际艺术园：素白文创画廊与有机改造民居
   bktIdx=1;useTint=bi%3===0?0xeae0cc:0xf7f4ec;forcePitched=bi%2===0;forceSlate=true
  }else if(bktIdx===0){
   // 其它历史红砖建筑同样不叠加红棕色顶点调制，保留雪白石材窗框！
   useTint=bi%2===0?0xfffaf2:0xf5efe6
  }

  tmpC.setHex(useTint)
  extrudeRing(pts,h,tmpC.r,tmpC.g,tmpC.b,buckets[bktIdx],false,kind,bi)

  const holeVecs=[]
  if(b.o){
   for(const hr of b.o){
    extrudeRing(hr,h,tmpC.r,tmpC.g,tmpC.b,buckets[bktIdx],true,kind,bi)
    holeVecs.push(hr.map(([x,z])=>new T.Vector2(x,z)))
   }
  }

  const area2=Math.abs(signedArea2D(pts))
  if(forcePitched&&!b.o&&pts.length<=12&&area2>=40){
   // 精致斜坡瓦顶（带世界米制筒瓦纹理）
   const sa=signedArea2D(pts)
   const ring=sa<0?[...pts].reverse():pts
   const tileC=(forceSlate||b.s===3||bi%3===0)?tileSlate:tileTerra
   const eaveY=h+.34,ridgeH=Math.min(3.5,Math.max(2.0,Math.sqrt(area2)*.11)),topY=eaveY+ridgeH
   const eavePts=[],topPts=[]
   for(const [px,pz] of ring){
    const vx=px-cx,vz=pz-cz,d=Math.hypot(vx,vz)||1
    eavePts.push([px+vx/d*.72,pz+vz/d*.72])
    const pull=Math.min(3.8,d*.42)
    topPts.push([px-vx/d*pull,pz-vz/d*pull])
   }
   const n=ring.length
   for(let i=0;i<n;i++){
    const a=eavePts[i],d1=eavePts[(i+1)%n],b1=topPts[i],c1=topPts[(i+1)%n]
    const mx=(a[0]+d1[0])*.5-cx,mz=(a[1]+d1[1])*.5-cz,ml=Math.hypot(mx,mz)||1
    const elen=Math.hypot(d1[0]-a[0],d1[1]-a[1])||1
    pushQuad(rPos,rNorm,rCol,[a[0],eaveY-.28,a[1]],[a[0],eaveY,a[1]],[d1[0],eaveY,d1[1]],[d1[0],eaveY-.28,d1[1]],mx/ml,0,mz/ml,eaveC.r,eaveC.g,eaveC.b)
    pushQuad(tPos,tNorm,tCol,[a[0],eaveY,a[1]],[b1[0],topY,b1[1]],[c1[0],topY,c1[1]],[d1[0],eaveY,d1[1]],mx/ml*.48,.87,mz/ml*.48,tileC.r,tileC.g,tileC.b,tUv,0,0,elen/5,ridgeH/3)
   }
   const topContour=topPts.map(([x,z])=>new T.Vector2(x,z))
   const tFaces=T.ShapeUtils.triangulateShape(topContour,[])
   for(const [ia,ib,ic] of tFaces){
    const a=topPts[ia],bb=topPts[ib],c=topPts[ic]
    const cross=(bb[0]-a[0])*(c[1]-a[1])-(bb[1]-a[1])*(c[0]-a[0])
    if(cross<0)pushTri(tPos,tNorm,tCol,[a[0],topY,a[1]],[bb[0],topY,bb[1]],[c[0],topY,c[1]],0,1,0,tileC.r*.92,tileC.g*.92,tileC.b*.92,tUv,a[0]/6,a[1]/6,bb[0]/6,bb[1]/6,c[0]/6,c[1]/6)
    else pushTri(tPos,tNorm,tCol,[a[0],topY,a[1]],[c[0],topY,c[1]],[bb[0],topY,bb[1]],0,1,0,tileC.r*.92,tileC.g*.92,tileC.b*.92,tUv,a[0]/6,a[1]/6,c[0]/6,c[1]/6,bb[0]/6,bb[1]/6)
   }
  }else if(forcePitched&&!b.o){
   // 复杂「工」字形民国历史建筑（和平楼 / 民主楼）：纹理化青灰筒瓦大屋顶 + 雪白挑檐 + 带真玻璃窗白色老虎窗 + 脊亭！
   const sa=signedArea2D(pts)
   const ring=sa<0?[...pts].reverse():pts
   const n=ring.length
   const eaveY=h+.34,ridgeY=h+2.85
   const contour=pts.map(([x,z])=>new T.Vector2(x,z))
   const faces=T.ShapeUtils.triangulateShape(contour,[])
   for(const [ia,ib,ic] of faces){
    const a=pts[ia],bb=pts[ib],c=pts[ic]
    const cross=(bb[0]-a[0])*(c[1]-a[1])-(bb[1]-a[1])*(c[0]-a[0])
    if(cross<0)pushTri(tPos,tNorm,tCol,[a[0],ridgeY,a[1]],[bb[0],ridgeY,bb[1]],[c[0],ridgeY,c[1]],0,1,0,tileSlate.r*.94,tileSlate.g*.94,tileSlate.b*.94,tUv,a[0]/5,a[1]/5,bb[0]/5,bb[1]/5,c[0]/5,c[1]/5)
    else pushTri(tPos,tNorm,tCol,[a[0],ridgeY,a[1]],[c[0],ridgeY,c[1]],[bb[0],ridgeY,bb[1]],0,1,0,tileSlate.r*.94,tileSlate.g*.94,tileSlate.b*.94,tUv,a[0]/5,a[1]/5,c[0]/5,c[1]/5,bb[0]/5,bb[1]/5)
   }
   for(let i=0;i<n;i++){
    const [x1,z1]=ring[i],[x2,z2]=ring[(i+1)%n]
    const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz)
    if(len<.4)continue
    const nx=-dz/len,nz=dx/len
    const out=.82,inw=2.0
    pushQuad(rPos,rNorm,rCol,[x1+nx*out,eaveY-.30,z1+nz*out],[x1+nx*out,eaveY,z1+nz*out],[x2+nx*out,eaveY,z2+nz*out],[x2+nx*out,eaveY-.30,z2+nz*out],nx,0,nz,eaveC.r,eaveC.g,eaveC.b)
    pushQuad(tPos,tNorm,tCol,[x1+nx*out,eaveY,z1+nz*out],[x1-nx*inw,ridgeY,z1-nz*inw],[x2-nx*inw,ridgeY,z2-nz*inw],[x2+nx*out,eaveY,z2+nz*out],nx*.52,.85,nz*.52,tileSlate.r,tileSlate.g,tileSlate.b,tUv,0,0,len/4.5,1.2)
    // 精致白色老虎窗（含深蓝玻璃窗面 + 挑檐瓦顶！）
    if(len>=13){
     const cnt=Math.min(4,Math.floor(len/13))
     for(let d=1;d<=cnt;d++){
      const t=d/(cnt+1)
      const mx=x1+dx*t-nx*.28,mz=z1+dz*t-nz*.28
      pushBox(rPos,rNorm,rCol,mx,eaveY+1.15,mz,2.25,1.4,1.75,eaveC)
      pushBox(rPos,rNorm,rCol,mx+nx*.88,eaveY+1.12,mz+nz*.88,1.18,.82,.14,winDark)
      pushBox(rPos,rNorm,rCol,mx,eaveY+1.98,mz,2.65,.32,2.1,tileSlate)
     }
    }
   }
   // 屋顶中央古典重檐脊亭
   const kw=Math.min(18,Math.sqrt(area2)*.34),kd=Math.min(10,Math.sqrt(area2)*.18)
   pushBox(rPos,rNorm,rCol,cx,ridgeY+1.0,cz,kw,1.8,kd,eaveC)
   pushBox(rPos,rNorm,rCol,cx,ridgeY+2.05,cz,kw+1.6,.35,kd+1.6,tileSlate)
   pushBox(rPos,rNorm,rCol,cx,ridgeY+2.45,cz,kw*.72,.45,kd*.72,tileSlate)
  }else{
   // 现代平屋顶（支持合院镂空）+ 屋顶机电楼梯间 + HVAC 空调冷却机组 + 采光玻璃顶
   const contour=pts.map(([x,z])=>new T.Vector2(x,z))
   const faces=T.ShapeUtils.triangulateShape(contour,holeVecs)
   const allPts=[...pts]
   if(b.o)for(const hr of b.o)allPts.push(...hr)
   const ry=h+.52
   const rc=b.r?tileSlate:roofC
   for(const [ia,ib,ic] of faces){
    const a=allPts[ia],bb=allPts[ib],c=allPts[ic]
    const cross=(bb[0]-a[0])*(c[1]-a[1])-(bb[1]-a[1])*(c[0]-a[0])
    if(cross<0)pushTri(rPos,rNorm,rCol,[a[0],ry,a[1]],[bb[0],ry,bb[1]],[c[0],ry,c[1]],0,1,0,rc.r,rc.g,rc.b)
    else pushTri(rPos,rNorm,rCol,[a[0],ry,a[1]],[c[0],ry,c[1]],[bb[0],ry,bb[1]],0,1,0,rc.r,rc.g,rc.b)
   }
   if(!b.o&&area2>=220){
    const mw=Math.min(7.8,Math.sqrt(area2)*.18),md=Math.min(5.2,Math.sqrt(area2)*.13),mh=2.3
    pushBox(rPos,rNorm,rCol,cx,ry+mh*.5,cz,mw,mh,md,mechC)
    pushBox(rPos,rNorm,rCol,cx,ry+mh+.15,cz,mw+.48,.3,md+.48,mechCap)
    // 屋顶楼梯间门扇
    pushBox(rPos,rNorm,rCol,cx,ry+.95,cz+md*.5+.04,1.15,1.9,.1,winDark)
    // 并列空调冷却机组（俯瞰精致度倍增！）
    for(const sx of [-1,1]){
     const ax=cx+sx*(mw*.5+1.8),az=cz
     pushBox(rPos,rNorm,rCol,ax,ry+.6,az,1.8,1.2,1.5,acWhite)
     pushCyl(rPos,rNorm,rCol,ax,ry+1.23,az,.48,.48,.08,8,acFan)
    }
    if(kind===1){
     pushBox(rPos,rNorm,rCol,cx,ry+.48,cz-md*.88,mw*1.15,.95,2.2,skyGlass)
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
  m.name=names[i];m.receiveShadow=true;m.castShadow=true
  out.push(m)
 }
 if(tPos.length){
  const tileMat=new T.MeshStandardMaterial({map:makeRoofTileTex(),vertexColors:true,roughness:.74,metalness:.06,side:T.DoubleSide})
  const tm=new T.Mesh(makeSolidGeo(tPos,tNorm,tCol,tUv),tileMat)
  tm.name='扩展校区 · 纹理化筒瓦坡屋顶';tm.receiveShadow=true;tm.castShadow=true
  out.push(tm)
 }
 const roofMesh=new T.Mesh(makeSolidGeo(rPos,rNorm,rCol),new T.MeshStandardMaterial({vertexColors:true,roughness:.80,metalness:.05,side:T.DoubleSide}))
 roofMesh.name='扩展校区 · 屋顶机房与建筑细部';roofMesh.receiveShadow=true;roofMesh.castShadow=true
 out.push(roofMesh)
 return out
}

// 构造纹理化扩展草坪、花岗岩广场、实测运动场与沥青道路网（含斑马线）
function buildGroundAndRoads(area){
 const out=[]
 const outer=[[-3600,-4600],[3800,-4600],[3800,2600],[-3600,2600]]
 const holes=[]
 if(area?.zone){const az=cleanRing(area.zone);if(az.length>=3)holes.push(az)}
 for(const w of exp.waters){
  if(w.z)continue
  const wp=cleanRing(w.p);if(wp.length>=3)holes.push(wp)
 }
 const gPos=[],gNorm=[],gCol=[],gUv=[]
 const baseC=new T.Color(0xffffff)
 const contour=outer.map(([x,z])=>new T.Vector2(x,z))
 const holeVecs=holes.map(hr=>hr.map(([x,z])=>new T.Vector2(x,z)))
 const gFaces=T.ShapeUtils.triangulateShape(contour,holeVecs)
 const gPts=[...outer]
 for(const hr of holes)gPts.push(...hr)
 for(const [ia,ib,ic] of gFaces){
  const a=gPts[ia],b=gPts[ib],d=gPts[ic]
  const cross=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])
  if(cross<0)pushTri(gPos,gNorm,gCol,[a[0],-.02,a[1]],[b[0],-.02,b[1]],[d[0],-.02,d[1]],0,1,0,baseC.r,baseC.g,baseC.b,gUv,a[0]/32,a[1]/32,b[0]/32,b[1]/32,d[0]/32,d[1]/32)
  else pushTri(gPos,gNorm,gCol,[a[0],-.02,a[1]],[d[0],-.02,d[1]],[b[0],-.02,b[1]],0,1,0,baseC.r,baseC.g,baseC.b,gUv,a[0]/32,a[1]/32,d[0]/32,d[1]/32,b[0]/32,b[1]/32)
 }
 const groundMesh=new T.Mesh(makeSolidGeo(gPos,gNorm,gCol,gUv),new T.MeshLambertMaterial({map:makeGrassTex(),vertexColors:true,side:T.DoubleSide}))
 groundMesh.receiveShadow=true;groundMesh.name='大校园 · 连续草坪绿地'
 out.push(groundMesh)

 // 重点广场花岗岩方砖铺装（独立网格 + 细腻方砖贴图）
 const plPos=[],plNorm=[],plCol=[],plUv=[]
 const pwC=new T.Color(0xffffff)
 for(const [cx,cz,w,d] of [
  [-190,-792,70,50],[35,-795,64,50],[-145,-520,58,42],
  [615,-520,122,42],[585,-714,96,30],[172,-1308,46,36],[795,-1555,82,50],
  [-504,-1400,60,40],[-547,-1657,48,40],[-590,-2090,104,64],[-579,-1925,70,38],
  [-810,-2125,66,48],[1015,-1585,70,44]
 ]){
  pushQuad(plPos,plNorm,plCol,[cx-w/2,.06,cz-d/2],[cx-w/2,.06,cz+d/2],[cx+w/2,.06,cz+d/2],[cx+w/2,.06,cz-d/2],0,1,0,pwC.r,pwC.g,pwC.b,plUv,0,0,w/14,d/14)
 }
 const plazaMesh=new T.Mesh(makeSolidGeo(plPos,plNorm,plCol,plUv),new T.MeshLambertMaterial({map:makePlazaTex(),vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1}))
 plazaMesh.receiveShadow=true;plazaMesh.name='扩展校区 · 花岗岩广场铺装'
 out.push(plazaMesh)

 // 实测 OSM 运动场 / 田径场（跑道白线分道）
 if(exp.pitches?.length){
  const pPos=[],pNorm=[],pCol=[]
  const turfC=new T.Color(0x5c9650),trackC=new T.Color(0xb85e47)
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

 // 全区纹理化沥青道路带 + 暖白人行道 + 虚线标线 + 重要路口斑马线
 const swPos=[],swNorm=[],swCol=[]
 const rdPos=[],rdNorm=[],rdCol=[],rdUv=[]
 const stPos=[],stNorm=[],stCol=[]
 const cSW=new T.Color(0xeae0c8),cRD=new T.Color(0xffffff),cST=new T.Color(0xf8f3e3)

 function addRibbon(pos,norm,col,pts,halfW,y,c,uv=null){
  for(let i=0;i<pts.length-1;i++){
   const [x1,z1]=pts[i],[x2,z2]=pts[i+1]
   const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz)
   if(len<.1)continue
   const nx=-dz/len*halfW,nz=dx/len*halfW
   const ex=dx/len*Math.min(halfW*.35,len*.2),ez=dz/len*Math.min(halfW*.35,len*.2)
   const ax=x1-ex,az=z1-ez,bx=x2+ex,bz=z2+ez
   pushQuad(pos,norm,col,[ax-nx,y,az-nz],[ax+nx,y,az+nz],[bx+nx,y,bz+nz],[bx-nx,y,bz-nz],0,1,0,c.r,c.g,c.b,uv,0,0,1,len/18)
  }
 }
 for(const rd of exp.roads){
  const hw=rd.w*.5
  addRibbon(swPos,swNorm,swCol,rd.p,hw+1.65,.11,cSW)
  addRibbon(rdPos,rdNorm,rdCol,rd.p,hw,.18,cRD,rdUv)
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
 // 为核心跨校路口与牌楼前补画清晰斑马线（均经道路坐标核验，不压草坪）
 for(const [zx,zz,ang,w] of [[-495,-1382,.50,14],[392,34,0,14],[1038,-6,-.16,14],[-164,-558,.75,13],[652,-2012,.45,14]]){
  const ca=Math.cos(ang),sa=Math.sin(ang)
  const pt=(u,v)=>[zx+u*ca+v*sa,.225,zz-u*sa+v*ca]
  const n=Math.floor(w/1.15)
  for(let i=0;i<n;i++){
   const u=-w*.5+.3+i*1.15
   pushQuad(stPos,stNorm,stCol,pt(u,-2.1),pt(u+.55,-2.1),pt(u+.55,2.1),pt(u,2.1),0,1,0,cST.r,cST.g,cST.b)
  }
 }
 const swMat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1})
 const rdMat=new T.MeshLambertMaterial({map:makeAsphaltTex(),vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1})
 if(swPos.length){const m=new T.Mesh(makeSolidGeo(swPos,swNorm,swCol),swMat);m.receiveShadow=true;m.name='扩展校区 · 人行步道';out.push(m)}
 if(rdPos.length){const m=new T.Mesh(makeSolidGeo(rdPos,rdNorm,rdCol,rdUv),rdMat);m.receiveShadow=true;m.name='扩展校区 · 城市与校园道路';out.push(m)}
 if(stPos.length){const m=new T.Mesh(makeSolidGeo(stPos,stNorm,stCol),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));m.name='扩展校区 · 道路标线与斑马线';out.push(m)}
 return out
}

// 构造后湖、中南海、荷花池（翡翠波纹 + 亲水木栈道 + 圆形辐射荷叶与绽放荷花）
function buildExpansionWaters(){
 const wPos=[],wNorm=[],wCol=[]
 const bPos=[],bNorm=[],bCol=[]
 const shoreC=new T.Color(0xd5ccb2),quayC=new T.Color(0xb8ae95),woodC=new T.Color(0xb58354)
 const lotusG=new T.Color(0x4a894d),lotusG2=new T.Color(0x5fa15c),lotusP=new T.Color(0xf09db0),lotusW=new T.Color(0xfff0f2)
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
   const bw=1.5,topY=.15
   pushQuad(bPos,bNorm,bCol,[x1-nx*bw,topY,z1-nz*bw],[x1+nx*bw,topY,z1+nz*bw],[x2+nx*bw,topY,z2+nz*bw],[x2-nx*bw,topY,z2-nz*bw],0,1,0,shoreC.r,shoreC.g,shoreC.b)
   if(!w.z){
    pushQuad(bPos,bNorm,bCol,[x1,-.68,z1],[x1,topY,z1],[x2,topY,z2],[x2,-.68,z2],-nx,0,-nz,quayC.r,quayC.g,quayC.b)
   }
   if(isHouhu&&(z1>-1150||x1<580)){
    const d0=-1.1,d1=-3.7
    pushQuad(bPos,bNorm,bCol,[x1+nx*d0,-.05,z1+nz*d0],[x1+nx*d1,-.05,z1+nz*d1],[x2+nx*d1,-.05,z2+nz*d1],[x2+nx*d0,-.05,z2+nz*d0],0,1,0,woodC.r,woodC.g,woodC.b)
   }
  }
  // 荷花池：圆形扇面碧绿荷叶 + 粉白层叠荷花（告别方块荷叶！）
  if(w.n==='荷花池'){
   let cx=0,cz=0
   for(const [x,z] of pts){cx+=x;cz+=z}
   cx/=pts.length;cz/=pts.length
   for(let k=0;k<36;k++){
    const a=k*2.399,rr=4+(k%7)*5.6
    const lx=cx+Math.cos(a)*rr,lz=cz+Math.sin(a)*rr*.72,rad=1.05+(k%3)*.45
    const lc=k%2?lotusG:lotusG2
    for(let s=0;s<8;s++){
     if(s===0)continue // 经典荷叶 V 形缺口
     const t0=s*Math.PI*.25+k,t1=(s+1)*Math.PI*.25+k
     pushTri(bPos,bNorm,bCol,[lx,wy+.06,lz],[lx+Math.cos(t0)*rad,wy+.06,lz+Math.sin(t0)*rad],[lx+Math.cos(t1)*rad,wy+.06,lz+Math.sin(t1)*rad],0,1,0,lc.r,lc.g,lc.b)
    }
    if(k%3===0){
     pushCyl(bPos,bNorm,bCol,lx,wy+.20,lz,.38,.18,.26,6,lotusP)
     pushCyl(bPos,bNorm,bCol,lx,wy+.36,lz,.18,.08,.18,6,lotusW)
    }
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
    vec3 deep=mix(vec3(.042,.232,.202),vec3(.030,.102,.098),dusk);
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

// 岳麓山翠绿自然连绵山麓地形
function buildYueluMountain(){
 const pos=[],col=[]
 const nx=48,nz=48
 const x0=-2750,x1=-750,z0=-3850,z1=-950
 const dx=(x1-x0)/nx,dz=(z1-z0)/nz
 const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
 const peaks=[
  [-2120,-2420,860,920,235],
  [-1980,-1680,680,680,148],
  [-1520,-3280,820,660,172],
  [-2380,-3120,760,720,198]
 ]
 function heightAt(x,z){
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
 const cLow=new T.Color(0x96b376),cMid=new T.Color(0x5d8958),cHigh=new T.Color(0x3a6452),tmp=new T.Color()
 function colFor(y){
  if(y<62)return tmp.copy(cLow).lerp(cMid,Math.max(0,y/62))
  return tmp.copy(cMid).lerp(cHigh,Math.min(1,(y-62)/145))
 }
 for(let j=0;j<nz;j++){
  for(let i=0;i<nx;i++){
   const a=grid[j][i],b=grid[j+1][i],c=grid[j+1][i+1],d=grid[j][i+1]
   if(a[1]<=.45&&b[1]<=.45&&c[1]<=.45&&d[1]<=.45)continue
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

// 精细手工程序化核心地标：中南大学牌楼、云裳桥、「镜像」湖石亭、校碑、长沙地铁口、复古路灯、休闲遮阳伞与花坛
function buildHeroLandmarks(group){
 const pos=[],norm=[],col=[]
 const granite=new T.Color(0xddd6c7),graniteDk=new T.Color(0xb6ae9d),redPillar=new T.Color(0xa63329)
 const jadeTile=new T.Color(0x1f5c51),slateTile=new T.Color(0x3a4d54),csuBlue=new T.Color(0x1a4b7a)
 const goldC=new T.Color(0xe6be68),darkMetal=new T.Color(0x28353a),glassC=new T.Color(0x7fb4c9)
 const metroRed=new T.Color(0xc4362c),lampGlow=new T.Color(0xfff1c9),shrubG=new T.Color(0x4b7740)
 const whiteC=new T.Color(0xf6f3ea),woodC=new T.Color(0x9e6c42),umbCream=new T.Color(0xf2e8cf),umbJade=new T.Color(0x246554)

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

 // 1) 中南大学校本部牌楼（三间四柱圆朱红柱 + 抱鼓石台基 + 斗拱饰带 + 飞檐翘角重檐青黛琉璃瓦 + 金宝顶）
 {
  const ox=-504,oz=-1400,ang=.50
  const ca=Math.cos(ang),sa=Math.sin(ang)
  const wp=(lx,ly,lz)=>[ox+lx*ca+lz*sa,ly,oz-lx*sa+lz*ca]
  for(const [px,ph] of [[-8.2,7.2],[-3.4,9.2],[3.4,9.2],[8.2,7.2]]){
   // 双层阶梯花岗岩柱础 + 前后抱鼓石
   addRotBox(ox,oz,ang,px,.22,0,1.95,.44,1.95,graniteDk)
   addRotBox(ox,oz,ang,px,.66,0,1.52,.44,1.52,granite)
   for(const s of [-1,1]){
    addRotBox(ox,oz,ang,px,.62,s*.96,.68,1.02,.52,granite)
    addRotBox(ox,oz,ang,px,1.16,s*.92,.58,.32,.46,graniteDk)
   }
   // 朱红漆圆立柱 + 上下金环箍
   const [cx,cy,cz]=wp(px,ph*.5+.88,0)
   pushCyl(pos,norm,col,cx,cy,cz,.40,.46,ph,14,redPillar)
   pushCyl(pos,norm,col,cx,1.06,cz,.49,.49,.16,14,goldC)
   pushCyl(pos,norm,col,cx,ph+.62,cz,.46,.46,.16,14,goldC)
   // 柱顶石雕斗盘
   addRotBox(ox,oz,ang,px,ph+.92,0,1.18,.34,1.18,granite)
  }
  // 主间中南蓝额枋 + 多层斗拱饰块 + 飞檐翘角重檐青黛瓦
  addRotBox(ox,oz,ang,0,7.55,0,7.2,1.65,.78,csuBlue)
  addRotBox(ox,oz,ang,0,6.68,0,6.9,.22,.96,goldC)
  addRotBox(ox,oz,ang,0,8.42,0,7.6,.22,1.05,goldC)
  for(let k=-4;k<=4;k++)addRotBox(ox,oz,ang,k*.78,8.76,0,.38,.42,1.28,goldC)
  // 下层重檐与两侧飞檐翘角
  addRotBox(ox,oz,ang,0,9.28,0,9.8,.52,2.85,jadeTile)
  addRotBox(ox,oz,ang,0,9.62,0,8.8,.42,2.25,jadeTile)
  addRotBox(ox,oz,ang,0,9.92,0,9.2,.18,.34,whiteC)
  // 翘角飞翼
  for(const s of [-1,1]){
   addRotBox(ox,oz,ang,s*5.2,9.56,0,1.1,.34,2.45,jadeTile)
   addRotBox(ox,oz,ang,s*5.65,9.88,0,.68,.26,1.65,jadeTile)
   addRotBox(ox,oz,ang,s*5.88,10.12,0,.28,.34,.28,goldC)
  }
  // 上层歇山宝顶楼冠
  addRotBox(ox,oz,ang,0,10.55,0,6.2,1.05,1.25,redPillar)
  addRotBox(ox,oz,ang,0,11.28,0,7.8,.48,2.4,jadeTile)
  addRotBox(ox,oz,ang,0,11.68,0,6.6,.36,1.6,jadeTile)
  addRotBox(ox,oz,ang,0,11.98,0,5.8,.22,.28,goldC)
  for(const s of [-1,1]){
   addRotBox(ox,oz,ang,s*4.1,11.55,0,.95,.28,1.9,jadeTile)
   addRotBox(ox,oz,ang,s*4.45,11.82,0,.35,.32,.35,goldC)
   // 左右边间花格额枋与飞檐瓦顶
   addRotBox(ox,oz,ang,s*5.8,6.55,0,4.8,1.15,.64,csuBlue)
   addRotBox(ox,oz,ang,s*5.8,7.25,0,5.0,.20,.88,goldC)
   addRotBox(ox,oz,ang,s*5.8,7.68,0,5.8,.48,2.25,jadeTile)
   addRotBox(ox,oz,ang,s*5.8,8.05,0,5.1,.24,1.35,jadeTile)
   addRotBox(ox,oz,ang,s*8.6,8.0,0,.78,.28,1.75,jadeTile)
   // 外侧对称花坛与常青修剪矮篱（不占主车道）
   addRotBox(ox,oz,ang,s*11.6,.24,0,4.4,.48,2.6,granite)
   addRotBox(ox,oz,ang,s*11.6,.68,0,3.8,.58,2.0,shrubG)
  }
  // 牌楼正反双面高清书法匾额（MeshBasic/Standard 独立清晰贴图，永不模糊！）
  const frontTex=makePlaqueTex('中南大学')
  const backTex=makePlaqueTex('知行合一')
  const pf=new T.Mesh(new T.PlaneGeometry(5.6,1.35),new T.MeshBasicMaterial({map:frontTex}))
  const [fx,fy,fz]=wp(0,7.55,.42)
  pf.position.set(fx,fy,fz);pf.rotation.y=ang;group.add(pf)
  const pb=new T.Mesh(new T.PlaneGeometry(5.6,1.35),new T.MeshBasicMaterial({map:backTex}))
  const [bx,by,bz]=wp(0,7.55,-.42)
  pb.position.set(bx,by,bz);pb.rotation.y=ang+Math.PI;group.add(pb)
 }

 // 2) 后湖实拍地标：优雅白色弧形景观桥「云裳桥」（精准横跨后湖南湾真实碧波水面！）
 {
  const bx1=502,bz1=-734,bx2=642,bz2=-752
  const segs=22
  const deckMat=new T.Color(0xf6f3ea),railMat=new T.Color(0xffffff),archC=new T.Color(0xdce6e4)
  for(let i=0;i<segs;i++){
   const t0=i/segs,t1=(i+1)/segs
   const x0=bx1+(bx2-bx1)*t0,z0=bz1+(bz2-bz1)*t0
   const x1=bx1+(bx2-bx1)*t1,z1=bz1+(bz2-bz1)*t1
   const y0=.25+4.2*Math.sin(t0*Math.PI),y1=.25+4.2*Math.sin(t1*Math.PI)
   const dx=x1-x0,dz=z1-z0,l=Math.hypot(dx,dz)||1,nx=-dz/l*2.35,nz=dx/l*2.35
   // 桥面与厚度底梁
   pushQuad(pos,norm,col,[x0-nx,y0,z0-nz],[x0+nx,y0,z0+nz],[x1+nx,y1,z1+nz],[x1-nx,y1,z1-nz],0,1,0,deckMat.r,deckMat.g,deckMat.b)
   for(const s of [-1,1]){
    // 桥身白色弧形侧板
    pushQuad(pos,norm,col,[x0+nx*s,y0-.38,z0+nz*s],[x0+nx*s,y0+.04,z0+nz*s],[x1+nx*s,y1+.04,z1+nz*s],[x1+nx*s,y1-.38,z1+nz*s],nx*s*.6,.2,nz*s*.6,archC.r,archC.g,archC.b)
    // 顶扶手厚带 + 中间扶手横杆 + 竖向精致白栏杆立柱
    pushQuad(pos,norm,col,[x0+nx*s,y0+1.12,z0+nz*s],[x0+nx*s,y0+1.24,z0+nz*s],[x1+nx*s,y1+1.24,z1+nz*s],[x1+nx*s,y1+1.12,z1+nz*s],nx*s*.45,.5,nz*s*.45,railMat.r,railMat.g,railMat.b)
    pushQuad(pos,norm,col,[x0+nx*s,y0+.58,z0+nz*s],[x0+nx*s,y0+.66,z0+nz*s],[x1+nx*s,y1+.66,z1+nz*s],[x1+nx*s,y1+.58,z1+nz*s],nx*s*.45,.5,nz*s*.45,archC.r,archC.g,archC.b)
    pushBox(pos,norm,col,x0+nx*s,y0+.62,z0+nz*s,.12,1.24,.12,railMat)
    // 桥面下方优美外凸拱肋
    const ay0=y0-.55-.8*Math.sin(t0*Math.PI)
    const ay1=y1-.55-.8*Math.sin(t1*Math.PI)
    pushQuad(pos,norm,col,[x0+nx*s*.92,ay0,z0+nz*s*.92],[x0+nx*s*.92,y0-.38,z0+nz*s*.92],[x1+nx*s*.92,y1-.38,z1+nz*s*.92],[x1+nx*s*.92,ay1,z1+nz*s*.92],nx*s*.5,-.3,nz*s*.5,whiteC.r,whiteC.g,whiteC.b)
   }
   if(i===0||i===segs-1)pushBox(pos,norm,col,i===0?bx1:bx2,.35,i===0?bz1:bz2,5.6,.9,5.6,granite)
   else if(i%5===0)pushCyl(pos,norm,col,(x0+x1)*.5,(y0+y1)*.25-.35,(z0+z1)*.5,.42,.52,(y0+y1)*.5+.7,10,granite)
  }
 }

 // 3) 后湖 2024 最新建成地标：「镜像」湖石斜切艺术展亭（南岸湖畔打卡点）
 {
  const ox=618,oz=-704,ang=.12
  addRotBox(ox,oz,ang,0,.18,0,16.5,.36,10.5,granite)
  addRotBox(ox,oz,ang,-3.2,2.6,0,6.2,4.6,5.8,whiteC)
  addRotBox(ox,oz,ang,3.6,3.4,1.0,6.8,6.2,5.4,whiteC)
  addRotBox(ox,oz,ang,-3.2,2.4,2.94,4.8,3.2,.18,glassC)
  addRotBox(ox,oz,ang,3.6,3.2,3.74,5.0,4.6,.18,glassC)
  addRotBox(ox,oz,ang,0,5.2,.4,13.8,.32,7.2,darkMetal)
 }

 // 4) 中南大学校碑（双层花岗岩阶梯台基 + 渐收校碑 + 护墩 + 四角常青矮篱）
 {
  const ox=-547,oz=-1657,ang=.42
  addRotBox(ox,oz,ang,0,.18,0,12.8,.36,7.4,graniteDk)
  addRotBox(ox,oz,ang,0,.52,0,9.4,.36,4.8,granite)
  addRotBox(ox,oz,ang,0,3.05,0,1.65,4.8,1.55,granite)
  addRotBox(ox,oz,ang,0,5.65,0,1.35,.75,1.25,graniteDk)
  addRotBox(ox,oz,ang,0,5.98,0,1.76,.26,1.62,goldC)
  for(const sx of [-1,1]){
   addRotBox(ox,oz,ang,sx*4.6,.68,2.2,2.4,.52,1.2,granite)
   addRotBox(ox,oz,ang,sx*4.6,1.08,2.2,2.0,.46,.9,shrubG)
   addRotBox(ox,oz,ang,sx*2.6,.72,0,.38,.78,.38,graniteDk)
  }
  const ca=Math.cos(ang),sa=Math.sin(ang)
  const stTex=makePlaqueTex('中南大学','#962b22','#ffe9a8','#e5be68')
  const stM=new T.Mesh(new T.PlaneGeometry(1.18,3.6),new T.MeshBasicMaterial({map:stTex}))
  stM.position.set(ox+.82*sa,3.15,oz+.82*ca);stM.rotation.y=ang;group.add(stM)
 }

 // 5) 长沙地铁出入口钢玻璃亭（阜埠河 3/4 号线站 & 中南大学 3 号线站：下沉楼梯洞口 + 格栅吊顶 + 地铁红标识柱）
 for(const [ox,oz,ang] of [[1020,-1588,.35],[29,-314,.15]]){
  addRotBox(ox,oz,ang,0,.22,0,11.2,.44,6.4,granite)
  // 下沉暗色楼梯洞口
  addRotBox(ox,oz,ang,0,.46,.2,7.8,.08,4.0,darkMetal)
  // 通透玻璃后幕墙与左右玻璃护栏
  addRotBox(ox,oz,ang,0,2.35,-2.55,10.2,3.9,.22,glassC)
  for(const sx of [-4.9,4.9]){
   addRotBox(ox,oz,ang,sx,1.65,.2,.18,2.6,5.2,glassC)
   addRotBox(ox,oz,ang,sx,2.25,2.5,.28,4.1,.28,darkMetal)
   addRotBox(ox,oz,ang,sx,2.25,-2.5,.28,4.1,.28,darkMetal)
  }
  addRotBox(ox,oz,ang,0,2.25,-2.5,.26,4.1,.26,darkMetal)
  // 金属挑檐雨棚 + 吊顶暖光条 + 长沙地铁红灯箱
  addRotBox(ox,oz,ang,0,4.35,0,11.4,.38,6.6,darkMetal)
  addRotBox(ox,oz,ang,0,4.12,0,10.0,.08,5.2,lampGlow)
  addRotBox(ox,oz,ang,0,4.55,3.25,10.8,.62,.18,metroRed)
  addRotBox(ox,oz,ang,0,4.55,-3.25,10.8,.62,.18,metroRed)
  // 站外高挑地铁红导视立柱
  addRotBox(ox,oz,ang,6.9,2.8,2.2,.62,5.6,.34,metroRed)
  addRotBox(ox,oz,ang,6.9,4.8,2.40,.46,.46,.08,goldC)
 }

 // 6) 复古鹅颈校园路灯（麓山南路 + 校本部中轴 + 后湖环湖）
 for(const [lx,lz] of [
  [-620,-1310],[-515,-1380],[-380,-1455],[-220,-1545],[-60,-1630],[110,-1720],
  [280,-1815],[450,-1910],[620,-2000],[680,-2120],[735,-2280],[790,-2440],
  [-556,-2050],[-556,-2120],[-540,-1915],[570,-520],[615,-520],[660,-520],[182,-1300]
 ]){
  pushCyl(pos,norm,col,lx,.22,lz,.20,.26,.44,8,graniteDk)
  pushCyl(pos,norm,col,lx,3.15,lz,.07,.12,5.5,8,darkMetal)
  pushBox(pos,norm,col,lx+.48,5.88,lz,1.02,.10,.12,darkMetal)
  pushCyl(pos,norm,col,lx+.94,5.72,lz,.26,.14,.22,8,slateTile)
  pushCyl(pos,norm,col,lx+.94,5.56,lz,.14,.16,.18,8,lampGlow)
 }

 // 7) 后湖艺术园南岸 & 和平/民主楼广场 & 麓山南路：户外咖啡遮阳伞与木质长椅
 for(const [ux,uz,alt] of [
  [558,-722,0],[568,-722,1],[578,-722,0],[588,-722,1],[598,-722,0],
  [162,-1718,1],[172,-1718,0],[-175,-774,0],[-165,-774,1]
 ]){
  const uc=alt?umbCream:umbJade
  pushCyl(pos,norm,col,ux,1.25,uz,.045,.05,2.5,6,darkMetal)
  pushCyl(pos,norm,col,ux,2.55,uz,.08,1.55,.46,8,uc)
  pushCyl(pos,norm,col,ux,.72,uz,.55,.55,.06,8,woodC)
  pushCyl(pos,norm,col,ux,.36,uz,.06,.22,.72,6,darkMetal)
 }
 for(const [bx,bz] of [[-548,-2066],[-548,-2084],[598,-522],[622,-522],[-180,-774],[46,-774]]){
  pushBox(pos,norm,col,bx,.46,bz,2.2,.12,.52,woodC)
  pushBox(pos,norm,col,bx,.78,bz-.22,2.2,.44,.08,woodC)
  for(const sx of [-.85,.85])pushBox(pos,norm,col,bx+sx,.23,bz,.10,.46,.46,darkMetal)
 }

 const m=new T.Mesh(makeSolidGeo(pos,norm,col),new T.MeshStandardMaterial({vertexColors:true,roughness:.60,metalness:.16,side:T.DoubleSide}))
 m.name='岳麓山校区与麓山南路 · 精细地标';m.receiveShadow=true;m.castShadow=true
 return m
}

// 跨校区主干道悬臂信号灯（真实 3 灯头遮阳罩外壳，不再红绿灯同亮）
function buildCrossSignals(){
 const pos=[],norm=[],col=[]
 const poleC=new T.Color(0x425054),boxC=new T.Color(0x162024),rC=new T.Color(0x3a2020),yC=new T.Color(0x3b3520),gC=new T.Color(0x2cd47f)
 for(const tl of exp.lights){
  const px=tl.x+6.8,pz=tl.z+6.8
  pushCyl(pos,norm,col,px,.24,pz,.22,.28,.48,8,poleC)
  pushCyl(pos,norm,col,px,2.7,pz,.10,.13,4.8,8,poleC)
  pushBox(pos,norm,col,px-1.7,4.92,pz,3.5,.16,.16,poleC)
  pushBox(pos,norm,col,px-3.1,4.35,pz,.52,1.42,.38,boxC)
  pushCyl(pos,norm,col,px-3.1,4.78,pz+.21,.13,.13,.06,10,rC)
  pushCyl(pos,norm,col,px-3.1,4.35,pz+.21,.13,.13,.06,10,yC)
  pushCyl(pos,norm,col,px-3.1,3.92,pz+.21,.13,.13,.06,10,gC)
 }
 const m=new T.Mesh(makeSolidGeo(pos,norm,col),new T.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.25}))
 m.name='跨校区路口信号灯';m.castShadow=true
 return m
}

export function mountExpansion(scene,area){
 const group=new T.Group();group.name='中南大学 · 麓南与后湖扩展片区'
 for(const m of buildGroundAndRoads(area))group.add(m)
 const {waterMesh,bankMesh,waterMat}=buildExpansionWaters()
 group.add(bankMesh,waterMesh)
 group.add(buildYueluMountain())
 for(const m of buildExpansionBuildings())group.add(m)
 group.add(buildHeroLandmarks(group))
 group.add(buildCrossSignals())
 scene.add(group)
 return {
  group,
  tick(t){waterMat.uniforms.clock.value=t}
 }
}
