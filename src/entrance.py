"""新校区入口（清水路一侧、过马路后）：斑马线、入口广场、钢棚、共享单车、值班室、
白色拱栏与行道树。坐标以路线里程 d≈232m 处为原点，u 沿行进方向，v 向左（东）。
注：初版误把入口旁浅色边界当作水渠，回看视频确认是白栏与铺装，驳岸几何已移除。"""
from architecture import *

def gateway(d):
 route=L([tuple(p) for p in d['rideRoute']])
 total_len=route.length
 def at(dist):
  return route.interpolate(max(0,min(total_len,float(dist))))
 d0=232.0
 O=at(d0); A=at(d0-6); Bp=at(d0+6)
 ang=math.atan2(Bp.y-A.y,Bp.x-A.x);ca,sa=cos(ang),sin(ang)
 r=[tuple(p) for p in d['rideRoute']]
 bins=[0.0]
 for i in range(1,len(r)):bins.append(bins[-1]+hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1]))
 def P(u,v):return (O.x+ca*u+sa*v,O.y+sa*u-ca*v)
 def RP(u,v,y):
  x,z=P(u,v);return (x,y,z)
 def W(u,v,wu,wv,y,Y,c,a_off=0,cap=None,bottom=False):
  x,z=P(u,v);block(x,z,wu,wv,y,Y,c,ang+a_off,cap,bottom)
 def T(u0,u1,v0,v1,y,c):
  a=P(u0,v0);b=P(u0,v1);c2=P(u1,v1);e=P(u1,v0)
  quad((a[0],y,a[1]),(b[0],y,b[1]),(c2[0],y,c2[1]),(e[0],y,e[1]),c)
 def local(x,z):
  dx=x-O.x;dz=z-O.y
  return dx*ca+dz*sa,dx*sa-dz*ca
 def proj(x,z):
  # 返回 (signed offset, distance, distance along route)
  best=None
  for i in range(1,len(bins)):
   if bins[i]<240 or bins[i-1]>642:continue
   ax,az=r[i-1];bx,bz=r[i]
   dx,dz=bx-ax,bz-az;L2=dx*dx+dz*dz
   if L2<=0:continue
   t=((x-ax)*dx+(z-az)*dz)/L2
   if t<0 or t>1:continue
   px,pz=ax+t*dx,az+t*dz;dd=hypot(x-px,z-pz)
   ln=math.sqrt(L2);off=(x-px)*(dz/ln)-(z-pz)*(dx/ln);s=bins[i-1]+t*ln
   if best is None or dd<best[1]:best=(off,dd,s)
  return best or (0,999,0)
 def keep_tree(p):
  u,v=local(p[0],p[1])
  if -22<u<36 and -17<v<15:return False
  return True
 d['trees']=[p for p in d['trees'] if keep_tree(p)]
 # ---------- 入口内侧路面：减速带、道闸标线、防撞柱 ----------
 # 过街斑马线与停止线已移到 src/qingshui.py（清水路上，横跨双向车道）
 group('新校区入口 · 路面标线与防撞柱')
 W(6.9,0,1.0,8.9,.208,.246,'3a3e40')
 for k in range(15):
  v=-4.2+k*.6
  T(6.4,7.4,v,v+.32,.247,'e6b53a');T(6.4,7.4,v+.32,v+.6,.247,'2f3436')
 T(22.5,22.95,-4.4,4.4,.218,'e8e6dc')
 for u,v in [(-7.6,-4.95),(-7.6,4.95),(-2.0,-4.95),(-2.0,4.95)]:
  W(u,v,.2,.2,.18,1.02,'b63a30');W(u,v,.21,.21,.45,.63,'f1ede2');W(u,v,.21,.21,.80,.98,'f1ede2')
 for u,v in [(-9.2,4.55),(-9.2,-4.55),(1.8,4.55),(1.8,-4.55),(13.8,4.55),(13.8,-4.55),(25.5,4.55),(25.5,-4.55)]:
  W(u,v,.18,.18,.18,1.06,'e8b936')
  for h in (.38,.74,.96):W(u,v,.195,.195,h,h+.12,'2f3335')
 # ---------- 左侧（东）入口人行道与钢棚 ----------
 group('新校区入口 · 东侧广场与钢棚')
 T(-16,26,4.9,12.4,.186,'e4dccb')
 for u in np.arange(-14,26,2.8):T(float(u)-.05,float(u)+.05,4.95,12.35,.189,'c9c0ae')
 for v in np.arange(5.6,12.2,2.6):T(-15.9,25.9,float(v)-.05,float(v)+.05,.189,'c9c0ae')
 W(-5.5,4.92,41,.42,.176,.232,'b2aa99')
 # 棚下抬高平台
 T(-2.8,23.0,5.8,10.0,.34,'cdc5b6')
 W(10.1,5.86,25.8,.22,.30,.345,'b3aa98')
 # 钢棚顶：深色钢檐 + 两列采光板
 T(-2.8,23.0,5.25,10.45,4.26,'463f38')
 W(10.1,10.45,25.8,.14,4.05,4.3,'38322d')
 W(10.1,5.25,25.8,.14,4.05,4.3,'38322d')
 W(-2.8,7.85,.14,5.2,4.05,4.3,'38322d')
 W(23.0,7.85,.14,5.2,4.05,4.3,'38322d')
 for col_v in (6.45,8.1,9.55):W(10.1,float(col_v),25.4,.12,3.92,4.06,'332d28')
 for u in np.arange(-1.6,22.8,2.2):W(float(u),7.85,.13,4.7,3.94,4.06,'332d28')
 for rrow,(v0,v1) in enumerate([(6.25,7.55),(8.15,9.45)]):
  for k in range(9):
   u0=-1.4+k*2.56
   T(u0,u0+2.1,v0,v1,4.275,'c6d3d4' if (k+rrow)%3 else 'b9c8cc')
   T(u0+2.1,u0+2.2,v0,v1,4.276,'39332e')
   T(u0,u0+2.1,v1,v1+.07,4.276,'39332e')
 # 棚下 V 形钢柱
 for uj in (0.6,5.1,9.6,14.1,18.6,22.4):
  for s in (-1,1):
   rod(RP(uj+s*1.12,7.85,.37),RP(uj+s*.22,7.85,3.96),.085,'3f3934')
   W(uj+s*1.12,7.85,.4,.4,.34,.4,'4a4440')
  rod(RP(uj-.22,7.85,3.96),RP(uj+.22,7.85,3.96),.1,'3f3934')
 for uj in np.arange(2.0,22.5,3.4):
  W(float(uj),7.85,.95,.12,3.78,3.86,'ffe7b2')
  rod(RP(uj,6.45,3.85),RP(uj,9.55,3.85),.045,'4a433c')
 # 靠背长椅与公告栏
 for ub in (3.2,15.0):
  W(ub,9.35,8.6,.1,.34,1.08,'3f3832')
  W(ub,9.48,8.8,.46,.68,.76,'b98d60',cap='c99c6d')
  for k in range(3):W(ub,9.42,8.6,.05,.68+k*.09,.7+k*.09,'8f6b48')
  for du in (-3.6,-1.2,1.2,3.6):W(ub+du,9.49,.08,.4,.34,.68,'39332e')
 for k in range(2):
  ub=11.4+k*2.05
  W(ub,9.55,1.78,.12,1.02,2.75,'324248')
  for q in range(4):
   W(ub-.58+q*.39,9.47,.32,.02,1.35,1.95,'d9e3dc' if q%2 else 'c3d3dc')
  W(ub,9.47,1.5,.02,2.02,2.42,'e9dcc0')
 # 入口导览牌与值班室
 group('新校区入口 · 导览牌与值班室')
 def board(u,v,wu,hh,title=None,title_ang=None):
  for s in (-1,1):W(u+s*(wu*.5-.08),v,.14,.14,.18,hh+1.35,'4a5356')
  W(u,v,wu,.16,1.35,1.35+hh,'3a4b52',cap='55666c')
  W(u,v+.09,wu-.26,.03,1.52,1.35+hh-.18,'eef2ec')
  W(u,v+.11,wu-.26,.02,1.95,2.22,'7fa7b2')
  for j in range(4):
   W(u-.25*(wu-.26)+j*.16*(wu-.26),v+.12,.09*(wu-.26),.01,1.72,2.06,'5f8d98')
  W(u,v+.1,wu-.44,.02,1.42,1.58,'c67b4a')
  if title:lettering(title,*RP(u,v+.14,hh+1.08),wu*.78,.34,title_ang or (math.pi-ang),'ffffff')
 board(1.8,-12.9,2.9,1.75,'新校区入口 · 导览图',math.pi-ang)
 bu,bv=-8.2,-7.0
 W(bu,bv,2.9,2.25,.18,3.02,'e7e1d3')
 W(bu,bv+1.14,2.3,.05,1.0,2.35,'27414d')
 W(bu+.25,bv+1.16,1.55,.06,1.06,2.3,'42626e')
 W(bu+.25,bv+1.17,.05,.06,1.06,2.3,'9db2ba')
 for s in (-1,1):W(bu+s*1.46,bv,.05,1.85,.95,2.3,'27414d')
 W(bu,bv,3.22,2.55,3.02,3.28,'3a4a52',cap='4c5d64')
 W(bu,bv,3.1,2.45,3.28,3.36,'2d6c9e')
 lettering('中南大学',*RP(bu,bv+1.3,3.12),1.85,.32,math.pi-ang,'ffffff')
 # ---------- 右侧（西）共享单车广场 ----------
 group('新校区入口 · 共享单车停放区')
 T(-14,34,-15.5,-4.9,.186,'ded7c8')
 for u in np.arange(-12,34,3.4):T(float(u)-.05,float(u)+.05,-15.45,-4.95,.189,'c4bbaa')
 for v in np.arange(-12.4,-5.2,2.6):T(-13.9,33.9,float(v)-.05,float(v)+.05,.189,'c4bbaa')
 W(-5.5,-4.92,41,.42,.176,.232,'b2aa99')
 def share_bike(u,v,c):
  ba=math.pi/2
  for wv in (v-.5,v+.5):
   def wheel(k):return RP(u,wv+.31*cos(k*pi/7),.518+.31*sin(k*pi/7))
   for k in range(14):
    rod(wheel(k),wheel(k+1),.04,'272c30')
    if k%2==0:rod(RP(u,wv,.518),wheel(k),.012,'c2bebe')
   W(u,wv,.126,.12,.458,.578,'6e8384')
  rear=RP(u,v+.5,.518);front=RP(u,v-.5,.518);bb=RP(u,v+.02,.518);seat=RP(u,v+.22,.93);head=RP(u,v-.38,.94)
  for a,b,rr in [(rear,seat,.032),(seat,head,.03),(bb,head,.034),(rear,bb,.028),(seat,bb,.034),(head,front,.03)]:
   rod(a,b,rr,c)
  rod(RP(u-.24,v-.43,1.05),RP(u+.24,v-.43,1.05),.026,'2a3033')
  W(u,v-.63,.36,.28,.8,.98,'3b7fb8' if c in ('4f9bd8','56a3de','3d86c4','65aee5','498fc9','54a0d9') else c)
  W(u,v-.63,.3,.22,.98,.995,'262d30')
  W(u,v+.22,.24,.3,.92,.99,'22282b')
 blue=['4f9bd8','56a3de','3d86c4','65aee5','498fc9','54a0d9']
 rng=random.Random(515);idx=0
 for vrow,count,u0 in [(-6.45,25,1.0),(-8.35,25,2.0),(-10.4,11,7.2),(-12.35,11,7.2)]:
  for k in range(count):
   u=u0+k*.86
   c=blue[idx%len(blue)] if rng.random()<.84 else rng.choice(['ecc33c','efb737','e07f35'])
   share_bike(u+rng.uniform(-.03,.03),vrow+rng.uniform(-.04,.04),c);idx+=1
 for u in np.arange(-11,30,3.0):
  W(float(u),-14.4,.12,.12,.18,.86,'596467');W(float(u+1.5),-14.4,2.9,.06,.68,.74,'8c9899')
 # ---------- 棚后白色拱栏 ----------
 group('新校区入口 · 白色拱栏')
 def arch_fence(u0,u1,v,yb=.186):
  n=int((u1-u0)//2.35)
  for i in range(n+1):
   u=u0+i*2.35;W(u,v,.14,.14,yb,1.34,'f3f3eb');W(u,v,.27,.27,yb,.38,'d6d3c5')
  for i in range(n):
   a0=u0+i*2.35;b0=a0+2.35
   rod(RP(a0,v,yb+.42),RP(b0,v,yb+.42),.055,'edf0e7')
   rod(RP(a0,v,yb+.96),RP(b0,v,yb+.96),.05,'edf0e7')
   for k in range(4):
    uk=a0+.42+k*.5;W(uk,v,.055,.055,yb+.96,yb+1.2,'f2f3ea')
   pts=[(a0,yb+1.03),(a0+.55,yb+1.38),(a0+1.18,yb+1.43),(a0+1.8,yb+1.38),(b0,yb+1.03)]
   for p,q in zip(pts,pts[1:]):rod(RP(p[0],v,p[1]),RP(q[0],v,q[1]),.05,'f1f3eb')
 arch_fence(-10.5,23.4,10.95)
 # ---------- 行道树 ----------
 def tree(u,v,h,r,t=0):
  x,z=P(u,v);d['trees'].append([round(x,2),round(z,2),h,r,t,0])
 for u,v,h,r,t in [(1.5,11.9,9.2,3.2,0),(8.0,12.4,10.4,3.5,0),(15.5,12.1,9.6,3.3,2),(21.5,11.9,10.2,3.4,0),
                   (-7.5,11.7,8.6,3.0,0),(-12.5,-15.2,8.8,3.1,0),(2.0,-15.8,9.4,3.3,0),(12.5,-15.6,10.2,3.5,2),
                   (22.0,-16.0,9.6,3.2,0),(30.0,-15.5,9.8,3.3,0),(29.5,12.3,9.0,3.1,0)]:
  tree(u,v,h,r,t)
 for s in np.arange(268,636,26):
  p=at(float(s));q=at(float(s)+1)
  a=math.atan2(q.y-p.y,q.x-p.x);lx,lz=math.sin(a),-math.cos(a);off=9.6
  x,z=p.x+lx*off,p.y+lz*off
  if not any(hypot(x-t[0],z-t[1])<3.0 for t in d['trees']):
   d['trees'].append([round(x,2),round(z,2),8.6+1.4*sin(s),3.0+.3*cos(s),int(s)%3,0])
 print('gateway ok, trees',len(d['trees']))
