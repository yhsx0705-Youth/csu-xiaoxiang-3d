"""素B楼与东门广场。建筑沿底图长轴，屋顶依据航拍 13–18 秒。"""
from architecture import *
from inscriptions import typeface
def museum():
 a=-.3825
 f=face(979.35,96,a);pt,B,F,R,T=f
 def xyz(u,v,y):
  x,z=pt(u,v);return x,y,z
 def ob(u,v,w,b,h,name):
  add(P([pt(u+i*w/2,v+j*b/2) for i,j in ((1,1),(-1,1),(-1,-1),(1,-1))]),name,h)
 group('校史馆 · 入口广场及架空柱廊')
 B(0,0,77,60,.015,.202,'d2c5b6')
 B(39,0,11,54,.04,.207,'d2c5b6')
 for u in range(30,45,2):B(u,0,.04,54,.208,.215,'8f8f86')
 for v in range(-26,27,2):B(37,v,14,.035,.21,.216,'96968d')
 B(-1,0,59.8,46,.18,5.1,'363e40')
 ob(-1,0,59.8,46,5,'校史馆')
 for i in range(4):
  angle=a+i*pi/2
  l,d=[(36.5,28.3),(28.3,36.5)][i%2]
  inner=[23,30.9,23,28.9][i]
  sf=face(*pt(0,0),angle);_,C,H,S,N=sf
  glass(sf,-l+6,l-6,.27,4.85,int(l-6),1,inner+.06,.15,'504137',['263c45','3e5257','32454a','435653','253b42'])
  for j in range(7 if i%2 else 9):
   u=(j-3)*8 if i%2 else (j-4)*8
   C(u,d-1,.52,.63,.16,5.85,'603c32')
   C(u,d-1,.65,.74,.203,.58,'837568')
   C(u,d-1,.83,.78,4.59,5.04,'382f2d')
   x,z=sf[0](u,d-1)
   add(Point(x,z).buffer(.38,quad_segs=2),'校史馆 · 柱廊',5.85)
  C(0,d-1,2*l,.43,4.82,5.21,'473b37')
  C(0,d-.36,2*l,.67,5.14,5.68,'5a5050')
  C(0,d,2*l,.15,5.69,13.72,'a49f97')
  for j in range(round(l*1.4)):
   w=2*l/round(l*1.4);u=-l+(j+.5)*w
   H(u,d+.092,w-.044,5.73,13.67,['bcbab5','b5b5b2','b7b6b1','b9b8b4'][j%4])
   for y in [7.75,9.75,11.75]:H(u,d+.115,w-.02,y,y+.032,'959690')
  C(0,d,2*l+.34,.47,13.59,13.98,'e2ddd0')
  if i==3:
   C(0,d-2.5,18,6.2,4.44,4.75,'665048')
   C(0,d+.32,17,.32,7.85,8.04,'958270')
   typeface(sf,'中南大学校史馆',0,d+.19,9.86,15.4,1.82,'765239',.11,'kai')
   N('UNIVERSITY HISTORY MUSEUM',0,d+.23,8.57,12.8,.48,'624736')
   for u in (-3.6,-1.2,1.2,3.6):
    C(u,inner+.31,2.29,.13,.28,3.6,'344246')
    for t in (-.16,.16):C(u+t,inner+.41,.042,.08,1.06,2.32,'b6a074')
 group('校史馆 · 灰瓦聚落与天井')
 block(979.35,96,72.95,56.53,5.16,13.68,'534c49',a,cap='cfcac1',bottom=True)
 # Double ring of gabled roofs; the centre is a recessed skylit court.
 def house(x,z,w,b,h,rise,turn=False):
  def p(u,v,y):return xyz(x+(-v if turn else u),z+(u if turn else v),y)
  ft=face(*pt(x,z),a+turn*pi/2);C=ft[1]
  C(0,0,w-.17,b-.18,13.69,h,'f2eee3')
  for t in (-1,1):
   v=t*(b/2-.09)
   tri(p(-w/2,v,h),p(w/2,v,h),p(0,v,h+rise),'f6f3ee')
   col=['434648','535659','484b4c','585755'][int(x+z+t)%4]
   quad(p(0,-b/2,h+rise),p(0,b/2,h+rise),p(t*w/2,b/2,h),p(t*w/2,-b/2,h),col)
   for j in range(1,6):
    r=j/6
    rod(p(t*r*w/2,-b/2,h+rise*(1-r)),p(t*r*w/2,b/2,h+rise*(1-r)),.065,'646568')
   rod(p(-w/2,v,h),p(0,v,h+rise),.15,'444547')
   rod(p(w/2,v,h),p(0,v,h+rise),.15,'444547')
  rod(p(0,-b/2,h+rise),p(0,b/2,h+rise),.23,'403f3f')
 for s in (-1,1):
  for j in range(8):house(-27.65+7.9*j,19*s,7.91,12.1,15.31+.22*(j%3),1.91)
  for j in range(4):house(25.35*s,-9.75+6.5*j,6.51,12.58,15.33,1.73,True)
  for j in range(4):house(-13.5+9*j,8.55*s,9,8.75,15.16,2.26)
  house(14.32*s,0,8.31,7.39,15.02,1.76,True)
 B(0,0,21.2,8.1,13.9,14.12,'668089')
 for j in range(-10,11):B(j,0,.075,8.3,14.12,14.28,'c4c2b7')
 for z in [-17.3,17.3]:
  B(-28.8,z,5.6,8.4,15,18.9,'344e56')
  B(-28.8,z,6.02,8.81,18.9,19.22,'444749')
  for k in range(-4,5):B(-28.8,z+k,5.68,.09,16.05,18.9,'212f35')
def eastern_walk(d):
 # Paving and low flowerbeds flank the pedestrian axis, leaving the roadway open.
 group('东门 · 林荫中轴与花坛')
 for i in range(25):
  x=1248-i*8.6;z=86+(1248-x)*.17
  block(x,z,8.81,15.4,.02,.186,'e5d7bf',-.169)
  for u in range(4):block(x+u*2.15-3.22,z-(u*2.15-3.22)*.17,.06,15.35,.186,.19,'ada594',-.169)
  if i%4!=1:
   for v in (-9,9):
    block(x+.2*v,z+v,8.78,2.09,.15,.42,'a69f92',-.169,cap='667a43')
    block(x+.2*v,z+v,8.5,1.89,.42,.73,'456037',-.169,cap='728247')
 for s in (-1,1):
  for j in range(4):
   z=85+s*(20+11.86*j)
   block(1306,z,3.1,10.94,.15,.51,'ac9f87',cap='4f6b31')
   for k in range(12):
    block(1306+.51*sin(k),z-4.8+k*.87,1.51,.93,.52,.67+.07*cos(k),['b44732','d68d38','8c3d30'][k%3])
 # Keep trees off the entrance steps.
 d['trees']=[v for v in d['trees'] if not (1020<v[0]<1032 and 73<v[1]<93)]
