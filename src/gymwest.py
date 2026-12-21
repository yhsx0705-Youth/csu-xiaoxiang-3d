"""体育馆西立面（面向清水路 / 体育馆入口大道）：斜板金属幕墙、点阵 CSU 校徽、馆名墙、斜柱与前廊。
"""
from architecture import *

def gym_west():
 name='体育馆 · 西立面（入口大道侧）'
 group(name)
 def wx(y):
  return -150.9-.04*max(0,min(y,30)-8)
 def wq(z0,z1,y0,y1,c,off=0):
  x0=wx(y0)-off;x1=wx(y1)-off
  quad((x0,y0,z0),(x0,y0,z1),(x1,y1,z1),(x1,y1,z0),c)
 def wtri(z0,y0,z1,y1,z2,y2,c,off=.02):
  a=(wx(y0)-off,y0,z0);b=(wx(y1)-off,y1,z1);d=(wx(y2)-off,y2,z2)
  ux,uy,uz=b[0]-a[0],b[1]-a[1],b[2]-a[2]
  vx,vy,vz=d[0]-a[0],d[1]-a[1],d[2]-a[2]
  if uy*vz-uz*vy>0:b,d=d,b
  tri(a,b,d,c)
 def seam(z0,y0,z1,y1,r,c,off=.06):
  rod((wx(y0)-off,y0,z0),(wx(y1)-off,y1,z1),r,c)

 YB=12.2
 # ===== 南段：整面平板金属幕墙 + 馆名墙 =====
 def top_s(z):
  return 27.8 if z<=-282 else 27.8-(z+282)*(27.8-17.4)/8.0
 for j,z in enumerate(np.arange(-332,-273.8,1.0)):
  y1=max(YB+.8,min(top_s(z+.5),top_s(z)))
  wq(float(z),float(z)+1.0,YB,float(y1),'cacac7' if j%2 else 'c2c4c2',.02)
 for y in np.arange(13.3,27.6,1.52):
  wq(-332,-282,float(y)-.04,float(y)+.04,'9ea5b0',.045)
  if y<17.0:wq(-282,-276,float(y)-.04,float(y)+.04,'9ea5b0',.045)
 for z in np.arange(-330,-284,2.08):
  wq(float(z)-.04,float(z)+.04,YB,top_s(float(z))-.05,'a4abb5',.045)
 # 馆名墙：程序化馆名面板
 sx=wx(24.78)-.06
 photo(name+' · 校徽与馆名','gymwest',(sx,-319.0),(sx,-287.0),18.3,24.78)
 # 馆名墙上下的材质分缝与顶部压顶
 wq(-332,-282,27.72,27.9,'d6dbe0',.05)
 wq(-332,-284,15.95,16.03,'7f8894',.05)
 # ===== 北段：六折斜面金属瓣 + 点阵 CSU =====
 hs=[24.5,25.55,26.6,27.65,28.7,29.75]
 for i in range(6):
  z0=-386+i*9.0;z1=z0+9.0;h0=hs[i];h1=h0+.55
  wtri(z0,YB,z1,YB,z1,h1,'bbc1c2');wtri(z0,YB,z1,h1,z0,h0,'d0d2cf')
  seam(z0,YB,z1,h1,.065,'7b858f',.075)
  seam(z0,YB,z0,h0,.11,'6d7880',.065)
  seam(z0+.3,h0+.32,z1-.25,h1+.32,.055,'d9dee0',.02)
  for y in (16.2,20.0):
   seam(z0+.35,y,z1-.35,y-(z1-z0)*.03,.035,'919aa3',.05)
 # 点阵 CSU（ON 暖光 / OFF 银灰凹格）
 pat=['01111','10000','10000','10000','10000','10000','01111',
      '01111','10000','10000','01111','00001','00001','11110',
      '10001','10001','10001','10001','10001','10001','01110']
 px_w=.98;py=.94;z_start=-385.0;y_top=23.2
 for r in range(7):
  for cidx in range(17):
   li=(cidx//6);cc=cidx%6
   if cc==5:continue
   on=pat[li*7+r][cc]=='1'
   z=z_start+(cidx+.5)*px_w;y=y_top-(r+.5)*py
   wq(z-.31,z+.31,y-.29,y+.29,'ffe7b0' if on else '8b959d',.10 if on else .075)
 # 小方窗带
 for j,z in enumerate(np.arange(-383.0,-334.0,3.62)):
  wq(float(z)-.4,float(z)+.4,12.95,13.78,'3b4a52',.07)
  lit=j in (2,7,11)
  wq(float(z)-.26,float(z)+.26,13.08,13.65,'ffe6ad' if lit else '24353d',.085)
 # ===== 下层：混凝土基座、通长横窗、柱列、斜柱与入口 =====
 for j,z in enumerate(np.arange(-386,-274,1.0)):
  wq(float(z),float(z)+1.0,.08,9.25,'bab8b1' if j%2 else 'b6b4ad',.01)
 # 通长横窗带
 wq(-386,-274,9.25,12.25,'1e2c34',.015)
 pal=['2d4855','365767','3d5f6e','29424f','32525f']
 for j,z in enumerate(np.arange(-385.2,-275.2,2.2)):
  wq(float(z),float(z)+2.02,9.48,12.02,pal[(j*3+j//4)%5],.035)
  if j%4==1:wq(float(z)+.22,float(z)+.72,9.52,11.98,'8fa9b3',.045)
  wq(float(z)-.09,float(z)+.09,9.35,12.15,'1a262d',.05)
 wq(-386,-274,10.62,10.72,'24343c',.055)
 # 柱列
 for z in np.arange(-383.6,-275,6.86):
  wq(float(z)-.36,float(z)+.36,.08,12.62,'d7d1c3',.16)
  wq(float(z)-.42,float(z)+.42,12.25,12.62,'c3bcae',.17)
  wq(float(z)-.15,float(z)+.15,.08,9.35,'e0dacd',.185)
 # 斜向扶壁板
 for zc in (-380.6,-369.3,-358.0,-346.7,-323.8,-312.5,-301.2,-289.9):
  gb=(-154.9,.18);gt=(wx(11.3)-.30,11.3)
  zb=1.34;zt=.78
  quad((gb[0],gb[1],zc-zb*.5),(gb[0],gb[1],zc+zb*.5),(gt[0],gt[1],zc+zt*.5),(gt[0],gt[1],zc-zt*.5),'d3cec1')
  quad((gb[0],gb[1],zc-zb*.5),(gt[0],gt[1],zc-zt*.5),(wx(11.3)-.05,gt[1],zc-zt*.5),(wx(.18)-.05,gb[1],zc-zb*.5),'aca89e')
  quad((gb[0],gb[1],zc+zb*.5),(gt[0],gt[1],zc+zt*.5),(wx(11.3)-.05,gt[1],zc+zt*.5),(wx(.18)-.05,gb[1],zc+zb*.5),'b9b5aa')
 # 主入口（玻璃门 + 混凝土雨棚 + 台阶）
 geo_glass=['2b4653','355460','3e5f6c','2f4b58']
 zc=-333.4
 for i in range(4):
  z0=zc-5.4+i*2.7
  wq(z0+.09,z0+2.52,.35,4.95,geo_glass[i%4],.42)
  wq(z0,z0+.09,.3,5.05,'172228',.44)
  wq(z0+.09,z0+2.52,2.95,3.03,'aeb9ba',.45)
 for dz in (-3.28,-6.15):
  wq(zc+dz-.16,zc+dz+.16,.12,5.3,'d8d2c4',.48)
 wq(zc-6.3,zc+6.3,5.1,5.42,'dcd6c8',.46)
 block(-153.2,zc,3.4,13.2,5.42,5.78,'d1cbbd',cap='e3ded2')
 block(-154.0,zc,2.4,12.8,.12,.3,'c2bdb1')
 block(-154.8,zc,1.4,12.8,.06,.15,'b3aea3')
 # 基座压顶石与暖色地埋灯
 block(-151.05,-326.5,.34,132,.18,.54,'c8c1b3',cap='d9d2c2')
 for z in range(-382,-276,5):
  block(-152.1,z,.2,.46,.19,.34,'ffe2a3')
  block(-152.08,z,.24,.22,.2,.3,'fff4d2')
 # 前廊铺装、分缝与座椅
 top(rect(-162.2,-394,-151.2,-260),.186,'e2dac9')
 for x in np.arange(-160.0,-151.5,3.0):
  top(rect(float(x)-.055,-393.4,float(x)+.055,-260.6),.189,'c9c0ae')
 for z in np.arange(-390,-262,3.6):
  top(rect(-162.0,float(z)-.055,-151.4,float(z)+.055),.189,'c9c0ae')
 block(-151.32,-327,0.52,134,.176,.232,'b1a999')
 for z in (-358.0,-336.0,-300.0,-284.0):
  block(-156.4,z,.66,2.6,.19,.52,'cdc4b2',cap='e0d7c4')
  block(-156.4,z,.74,2.72,.52,.6,'d9d0bc')
 # 北端封边，遮住加建幕墙与老墙之间的缝
 quad((-151.0,0.08,-386.06),(-145.0,0.08,-386.06),(-145.0,24.5,-386.06),(-151.0,24.5,-386.06),'b1b6b9')
 quad((-152.0,24.5,-386.06),(-151.0,24.5,-386.06),(-151.0,25.0,-386.06),(-152.0,25.0,-386.06),'c6ccd0')
 # 替换地名栏里的“弧面金属屋顶”仍保留；西立面整体命名为新组



def pool_west():
 """游泳馆（体育馆综合体西翼）：沿实际斜向轮廓的两个可视立面做银灰折面幕墙。
 主立面 P1(-231.4,-387.9)→P2(-208.1,-318.5)，次立面 P2→P3(-161.9,-335.9)。"""
 from shapely.geometry import LineString
 name='游泳馆 · 金属幕墙'
 group(name)
 def facade(P0,P1,h0s,h1s,ytop,winY,nb,title=None,title_at=None):
  x0,z0=P0;x1,z1=P1
  length=hypot(x1-x0,z1-z0);ang=math.atan2(z1-z0,x1-x0)
  ca,sa=cos(ang),sin(ang)
  def px(u,d):return (x0+ca*u-sa*d,z0+sa*u+ca*d)
  def wd(y):return .92+.03*max(0,min(y,ytop+1)-8)
  def wq(u0,u1,y0,y1,c,off=0):
   a=px(u0,wd(y0)+off);b=px(u1,wd(y0)+off);c2=px(u1,wd(y1)+off);d=px(u0,wd(y1)+off)
   quad((a[0],y0,a[1]),(b[0],y0,b[1]),(c2[0],y1,c2[1]),(d[0],y1,d[1]),c)
  def wtri(u0,y0,u1,y1,u2,y2,c,off=.02):
   def V(u,y):
    a=px(u,wd(y)+off);return (a[0],y,a[1])
   a=V(u0,y0);b=V(u1,y1);d=V(u2,y2)
   ux,uy,uz=b[0]-a[0],b[1]-a[1],b[2]-a[2];vx,vy,vz=d[0]-a[0],d[1]-a[1],d[2]-a[2]
   if uy*vz-uz*vy>0:b,d=d,b
   tri(a,b,d,c)
  def seam(u0,y0,u1,y1,r,c,off=.06):
   a=px(u0,wd(y0)+off);b=px(u1,wd(y1)+off)
   rod((a[0],y0,a[1]),(b[0],y1,b[1]),r,c)
  def W(u,d,wu,wv,y,Y,c,cap=None):
   a=px(u,d);block(a[0],a[1],wu,wv,y,Y,c,ang,cap)
  YB=winY+1.12
  step=length/nb
  for i in range(nb):
   u0=i*step;u1=u0+step;top0=h0s+(h1s-h0s)*i/(nb-1);top1=top0+.5
   wtri(u0,YB,u1,YB,u1,top1,'c7cbcb');wtri(u0,YB,u1,top1,u0,top0,'d0d2ce')
   seam(u0,YB,u1,top1,.06,'7b858e',.075)
   seam(u0,YB,u0,top0,.105,'6d7881',.065)
   seam(u0+.25,top0+.34,u1-.25,top1+.34,.05,'d8dde0',.025)
   seam(u0+.3,(YB+top0)*.5+.4,u1-.3,(YB+top1)*.5+.35,.034,'919aa2',.05)
  # 窄横窗带
  wq(0,length,winY,winY+1.0,'1e2d35',.015)
  for u in np.arange(.9,length-1.0,2.34):
   wq(float(u),float(u)+2.1,winY+.22,winY+.78,'2d4a58' if int(u)%3 else '3a5f6e',.035)
  # 下层玻璃与柱列
  seg_n=max(2,int(length//1.0))
  for j in range(seg_n):
   u0=length*j/seg_n;u1=length*(j+1)/seg_n
   wq(u0,u1,.08,winY,'b4b3ad' if j%2 else 'b0afa9',.01)
  wq(0,length,.72,winY-.5,'1c2a32',.015)
  pal=['2c4653','355663','3d5f6c','29414d','31515e']
  u=0.6;j=0
  while u<length-2.1:
   wq(u,u+2.0,.96,winY-.68,pal[(j*3+j//3)%5],.04)
   if j%4==2:wq(u+.16,u+.6,.98,winY-.72,'8ea6af',.052)
   wq(u-.085,u+.085,.88,winY-.54,'182329',.055)
   u+=2.2;j+=1
  for u in np.arange(length/nb*.5,length-1.0,length/8.6):
   wq(float(u)-.32,float(u)+.32,.08,YB+.04,'d6d0c2',.16)
   wq(float(u)-.15,float(u)+.15,.08,YB-.5,'dfd9cc',.18)
  wq(0,length,YB-.14,YB+.02,'c7c1b5',.075)
  # 斜扶壁
  for u in np.arange(3.0,length-4.0,11.4):
   gb=px(float(u),2.2);gt=px(float(u),wd(5.8)+.34);zb=1.3;zt=.76
   a0=px(float(u)-zb*.5,2.2);a1=px(float(u)+zb*.5,2.2)
   b0=px(float(u)-zt*.5,wd(5.8)+.34);b1=px(float(u)+zt*.5,wd(5.8)+.34)
   quad((a0[0],.18,a0[1]),(a1[0],.18,a1[1]),(b1[0],5.8,b1[1]),(b0[0],5.8,b0[1]),'d2cdc0')
   e0=px(float(u)-zb*.5,wd(.18));e1=px(float(u)-zt*.5,wd(5.8)+.05)
   quad((a0[0],.18,a0[1]),(b0[0],5.8,b0[1]),(e1[0],5.8,e1[1]),(e0[0],.18,e0[1]),'aaa69c')
  if title:
   tu=title_at[0];ty=title_at[1]
   a=px(tu,wd(ty)+.16)
   # 文字平面朝外（法线指向 d+ 方向）
   lettering(title,a[0],ty,a[1],title_at[2],title_at[3],-ang,'f4f5f0')
  # 基座与前廊
  W(length*.5,-.85,length,.7,.12,.46,'c8c1b3',cap=None)
  a0=px(0,-2.2);a1=px(length,-2.2);b1=px(length,-.6);b0=px(0,-.6)
  quad((a0[0],.183,a0[1]),(a1[0],.183,a1[1]),(b1[0],.183,b1[1]),(b0[0],.183,b0[1]),'ded7c8')
  for u in np.arange(5,length-2,6.5):
   a=px(float(u),-.75);block(a[0],a[1],.2,.44,.19,.34,'ffe2a3',ang)
   block(a[0],a[1],.24,.22,.2,.3,'fff2cc',ang)
  for u in np.arange(2.0,length-3,11.0):
   a=px(float(u),-1.5);block(a[0],a[1],.62,2.2,.19,.52,'cdc4b2',ang,cap='e0d7c4')
  return px,ang
 # 主立面（面向道路）：北端低、南端高；点阵 CSU 与馆名墙放在最显眼的主立面上
 pxf,a1=facade((-231.4,-387.9),(-208.1,-318.5),18.0,23.2,25.4,6.25,8,None,None)
 # The pool has its own facade, without a second copy of the main gym sign.
 for t in range(1,72):
  x,z=pxf(t,1.86)
  if t%9==0:
   block(x,z,.35,.35,.17,.69,'98948e')
  elif t%2==0:
   block(x,z,.10,.10,1.12,4.64,'607e80',a1)
 for k in range(8):
  for m in range(5):
   h=8.06+1.6*m
   x,z=pxf(k*9.1+4.55,1.08+.03*(h-8))
   block(x,z,9.08,.055,h,h+.034,'959da3',a1)
 # 次立面（南端，斜向朝体育馆前区）
 facade((-208.1,-318.5),(-161.9,-335.9),23.4,21.2,25.2,6.25,6,'游泳馆',(37.0,16.4,5.0,.9))
