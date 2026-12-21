"""清水路起始区域：南校区（升华公寓）与潇湘校区之间的红绿灯过街路口。

红网 2015-07-10《天桥两侧入口被封》（桥下斑马线、两侧红绿指示灯、主桥连升华公寓与校区、
新校区侧加宽推坡道）、ref/full.osm 的 way 382796826「过街天桥」与 node 3860143359
「升华公寓天桥路口」。

坐标沿用 entrance.py 的 gateway() 局部系：d0=232 为原点，u 沿行进方向，v 向左（东）。
u ≈ d-232。清水路横切 u=-54…-17（双向四车道 + 中央分隔），斑马线贯穿整条路。
南校区（u<-70）与清水路两端（|v|>76）按要求不建模，仅做禁行封口。
"""
from architecture import *

def qingshui(d):
 route=L([tuple(p) for p in d['rideRoute']])
 A=route.interpolate(179.1);Bp=route.interpolate(215.5)
 ang=math.atan2(Bp.y-A.y,Bp.x-A.x);ca,sa=cos(ang),sin(ang)
 def P(u,v):return (A.x+ca*(u+54.15)+sa*v,A.y+sa*(u+54.15)-ca*v)
 def RP(u,v,y):
  x,z=P(u,v);return (x,y,z)
 def T(u0,u1,v0,v1,y,c):
  a,b,c2,e=P(u0,v0),P(u0,v1),P(u1,v1),P(u1,v0)
  quad((a[0],y,a[1]),(b[0],y,b[1]),(c2[0],y,c2[1]),(e[0],y,e[1]),c)
 def W(u,v,wu,wv,y,Y,c,a_off=0,cap=None):
  x,z=P(u,v);block(x,z,wu,wv,y,Y,c,ang+a_off,cap)
 def local(x,z):
  dx=x-A.x;dz=z-A.y
  return dx*ca+dz*sa-54.15,dx*sa-dz*ca
 # 路面上的原有树木清掉，避免树长在车道/斑马线上
 d['trees']=[p for p in d['trees'] if not (-66<local(p[0],p[1])[0]<-14 and abs(local(p[0],p[1])[1])<78)]
 # ---------- 清水路路面与等待区 ----------
 group('清水路 · 双向车道与路口')
 T(-54,-17,-76,76,.222,'939797')
 T(-64,-54,-15,15,.222,'939797')
 # 车道虚线：沿 v（东西向）延伸，u 为横向车道位置
 for u in (-45.0,-39.0,-29.2,-23.2):
  for v in np.arange(-75,75,7.2):
   if -6.5<v<6.5:continue
   T(u-.055,u+.055,float(v),float(v)+3.6,.239,'e3e0d4')
 # 路口导向箭头（斑马线两侧）
 for s in (-1,1):
  for k in range(3):
   v=s*(13.5+k*6.6)
   T(-49,-46,v-.12,v+.12,.238,'ddd9cc')
   T(-46,-44.5,v-.12,v+.12,.238,'ddd9cc')
 # ---------- 宽斑马线：从南校区侧跨过整条清水路 ----------
 group('清水路 · 过街斑马线与停止线')
 for k in range(26):
  u=-52.2+k*1.32
  T(u,u+.72,-4.65,4.65,.24,'ebe9e0')
 T(-54.4,-53.9,-4.9,4.9,.241,'ebe9e0')   # 南校区侧停止线（游戏判定基准 d≈179）
 T(-17.6,-17.1,-4.9,4.9,.241,'ebe9e0')   # 新校区侧停止线
 # 斑马线两侧红白柔性隔离柱（视频 00:38–00:44 最显眼的细节）
 group('清水路 · 红白柔性隔离柱')
 for v in (-5.55,5.55):
  for k in range(16):
   u=-53.0+k*2.35
   W(u,v,.24,.24,.176,.235,'2f3335')
   for y,Y,c in [(.235,.42,'c83c32'),(.42,.62,'f0eee6'),(.62,.80,'c83c32'),(.80,.98,'f0eee6')]:
    W(u,v,.165,.165,y,Y,c)
   W(u,v,.18,.18,.96,1.0,'3c4142')
 # ---------- 中央分隔栏与两侧机非护栏（白色拱形栏） ----------
 group('清水路 · 白色拱形护栏')
 def arch_v(u,v0,v1,step=2.35,yb=.176):
  n=int((v1-v0)//step)
  for i in range(n+1):
   v=v0+i*step
   W(u,v,.13,.13,yb,1.32,'f1f2ea');W(u,v,.26,.26,yb,.38,'d5d2c4')
  for i in range(n):
   v=v0+i*step;q=v+step
   rod(RP(u,v,yb+.45),RP(u,q,yb+.45),.052,'edf0e7')
   rod(RP(u,v,yb+.96),RP(u,q,yb+.96),.048,'edf0e7')
   for k in range(4):
    vv=v+.42+k*.5;W(u,vv,.055,.055,yb+.96,yb+1.2,'f2f3ea')
   pts=[(v,yb+1.03),(v+.55,yb+1.38),(v+1.17,yb+1.43),(v+1.8,yb+1.38),(q,yb+1.03)]
   for p,q2 in zip(pts,pts[1:]):rod(RP(u,p[0],p[1]),RP(u,q2[0],q2[1]),.05,'f1f3eb')
 # 斑马线通道 v=-6.5…6.5 断开，保证玩家能骑过去
 for v0,v1 in [(-64,-6.5),(6.5,64)]:
  arch_v(-34.6,v0,v1)
  arch_v(-17.9,v0,v1)
  arch_v(-53.4,v0,v1,step=2.35)
 # 护栏端头：黄色防撞桶
 for u in (-34.6,-17.9,-53.4):
  for v in (-6.5,6.5):
   W(u,v,.38,.38,.176,.72,'e9b93c');W(u,v,.395,.395,.5,.58,'2f3335')
 # ---------- 悬臂式红绿灯与路灯 ----------
 group('清水路 · 悬臂红绿灯与路灯')
 def light(u,v):
  W(u,v,.19,.19,.176,5.45,'5c6466');W(u,v,.3,.3,.176,.34,'454c4e')
  s=-1 if v>0 else 1
  rod(RP(u,v,5.32),RP(u,v+s*5.6,5.32),.075,'6a7274')
  rod(RP(u,v,5.32),RP(u+s*1.1,v,4.15),.045,'6a7274')
  for k in range(3):
   vv=v+s*(3.45+k*.62)
   W(u,vv,.34,.34,4.32,5.33,'22282a')
   W(u,vv+s*.18,.09,.09,4.55+(2-k)*.28,4.71+(2-k)*.28,['c94a3c','d3a83c','3f8f62'][k])
 for u,v in [(-56.2,9.4),(-56.2,-9.4),(-15.2,9.4),(-15.2,-9.4)]:light(u,v)
 for u in (-58.5,-14.4):
  for v in np.arange(-68,69,21.0):
   W(float(u),float(v),.14,.14,.176,7.6,'7b8283')
   s=-1 if v>0 else 1 if v<0 else -1
   rod(RP(float(u),float(v),7.55),RP(float(u),float(v)+s*1.7,8.05),.055,'8c9292')
   W(float(u),float(v)+s*1.72,.42,.2,7.96,8.12,'f1e9cd')
 # ---------- 东侧过街天桥：立面贴图 + 箱梁 + 支柱 + 新校区侧推坡道 ----------
 group('清水路 · 升华公寓过街天桥')
 vb=60.0
 W(-33.0,vb,37.6,4.62,5.52,6.30,'aab3b5',cap='d8ddda')
 for side in (-1,1):
  a=P(-51.8,vb+side*2.32);b=P(-14.2,vb+side*2.32)
  photo('清水路 · 过街天桥立面','qsbridge',a,b,6.30,11.50)
 for u in (-50.3,-15.7):
  W(u,vb,1.05,3.9,.176,5.55,'b9c0c0')
  for s in (-1,1):rod(RP(u,vb+s*1.6,5.5),RP(u+(1 if u>-30 else -1)*3.2,vb+s*1.6,6.28),.13,'b9c0c0')
  W(u,vb,1.5,4.4,.176,.34,'929b9c')
 # 新校区侧加宽推坡道（自行车推行，据红网 2014 设计说明）
 a,b,c,e=RP(-14.2,vb-2.0,6.30),RP(-14.2,vb+2.0,6.30),RP(3.2,vb+2.0,.34),RP(3.2,vb-2.0,.34)
 quad(a,b,c,e,'d3d8d6');quad(e,c,b,a,'c9cfcd')
 for s in (-1,1):
  rod(RP(-14.2,vb+s*2.0,7.25),RP(3.2,vb+s*2.0,1.28),.075,'e6eae5')
  rod(RP(-14.2,vb+s*2.0,6.35),RP(3.2,vb+s*2.0,.4),.05,'b9c0c0')
 lettering('升华公寓天桥',*RP(-33.0,vb-2.45,8.9),7.4,.72,math.pi-ang,'ffffff')
 # ---------- 禁行封口：南校区与清水路两端校外区域不建模 ----------
 group('清水路 · 禁行边界')
 for v in (76.0,-76.0):
  W(-35.5,float(v),38.0,.55,.176,1.42,'e6e3d8',cap='c8c4b7')
  W(-35.5,float(v),38.0,.62,1.42,1.52,'9ea49e')
  lettering('校外区域 · 禁行',*RP(-35.5,float(v)+(2.2 if v>0 else -2.2),1.9),7.0,.62,math.pi-ang,'b0473b')
 # 南校区方向：留 v=-6.5…6.5 的通道口，两侧封栏与提示牌
 arch_v(-69.0,-64.0,-6.5)
 arch_v(-69.0,6.5,64.0)
 for v in (-9.2,9.2):
  W(-68.5,float(v),.16,.16,.176,2.55,'4e5658')
  W(-68.5,float(v),2.6,.12,1.6,2.5,'e9e6da',cap='d4d0c2')
  lettering('南校区 · 暂不开放',*RP(-68.5,float(v)+.16,2.1),2.3,.36,math.pi-ang,'b0473b')
 # 校内一侧少量行道树，避免路口外缘过空
 for v in (-30,-18,18,30,44):
  x,z=P(-11.5,float(v))
  if not any(hypot(x-t[0],z-t[1])<4.0 for t in d['trees']):
   d['trees'].append([round(x,2),round(z,2),8.4+.6*sin(v),3.0,int(abs(v))%3,0])
 print('qingshui ok, trees',len(d['trees']))
