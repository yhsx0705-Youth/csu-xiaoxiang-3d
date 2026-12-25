"""Yudai Road and teaching-axis details, distances in metres."""
from architecture import *
from inscriptions import typeface

def tunnel(d):
 name='玉带路 · 下穿通道'
 group(name)
 x,z=-258.63,12.29
 a=.268
 f=face(x,z,a);pt,B,F,R,T=f
 def height(t):
  k=max(0,min(1,(82-abs(t))/57))
  return .21-4.27*k*k*(3-2*k)
 def panel(u,v,t,b,y,c):
  def point(q,s):X,Z=pt(q,s);return X,height(s)+y,Z
  quad(point(u,t),point(u,b),point(v,b),point(v,t),c)
 for i in range(-82,82):
  panel(-9.48,9.48,i,i+1,0,'939797')
  for side in [-1,1]:
   panel(side*6.77,side*9.48,i,i+1,.145,'ede1c7')
   panel(side*6.19,side*6.32,i,i+1,.016,'ebeae1')
   for u,y,Y,c in [(6.78,0,.15,'ada99f'),(9.22,0,4.11 if abs(i+.5)<25 else .53-height(i),'8b8981')]:
    def p(q,r):
     X,Z=pt(u*side,q);return X,height(q)+r,Z
    quad(p(i,y),p(i+1,y),p(i+1,Y),p(i,Y),c)
   if i%2==0:panel(side*6.79,side*9.18,i,i+.03,.152,'817f74')
   if i%3==0 and abs(i)>24:
    B(side*9.24,i+1.5,.35,3.005,-.09,.57,'bbb5a9')
    B(side*9.24,i+1.5,.067,3.005,.87,.946,'657674')
    B(side*9.24,i,.081,.09,.5,.98,'657674')
 for side in [-1,1]:
  B(side*9.25,0,.46,50,-4.13,.03,'686960')
  for j in range(25):
   B(side*9.006,-24+j*2,.054,1.98,-3.84,-.57,'989994' if j%2 else 'a2a39e')
  B(side*8.95,0,.19,50,-3.95,-3.47,'656862')
  B(side*7.63,0,.72,50,-.98,-.71,'77776d')
  B(side*9.21,0,.28,50,.11,.61,'b0ac9e')
  d['fences'].append([*pt(side*9.19,-82),*pt(side*9.19,82)])
 for t in range(-24,25,4):
  B(0,t,.65,.71,-4.09,-.59,'98988e')
  B(0,t,.89,.86,-4.09,-3.49,'757970')
  B(0,t,1.46,.82,-1.19,-.66,'78786e')
 B(0,0,.99,49.85,-4.08,-3.91,'b6b4ab')
 B(0,0,19.15,50,-.71,.08,'7f7d73')
 # underside, tarmac across the deck and grass verge
 B(0,0,18.9,49.67,.08,.11,'94b967')
 top(bore.intersection(road).intersection(rect(-284,-2,-231,24)),.21,'939797')
 top(bore.intersection(walk).intersection(rect(-284,-3,-231,27)),.172,'ede1c7')
 for j in range(12):
  t=-22+j*4
  B(0,t,18.4,.13,-.812,-.69,'4d5554')
  for side in [-1,1]:
   B(side*6.63,t,.29,1.65,-.94,-.798,'3a4244')
   group(name+' · 灯箱')
   B(side*6.63,t,.21,1.57,-.975,-.939,'ffffec')
   group(name)
 for sgn in [-1,1]:
  X,Z=pt(0,sgn*25)
  faceOut=face(X,Z,a+(pi if sgn<0 else 0));P0,C,G,J,_=faceOut
  C(0,0,19.4,.55,-.88,.254,'9c9a93')
  C(0,.29,19.5,.16,.18,.32,'c5bdaa')
  for u in [.69,8.71]:
   for j in range(10):
    C(u,2,.196,.196,-3.99+j*.356,-3.63+j*.356,'eeb232' if j%2==0 else '3c4346')
   C(u,2,.47,.51,-4.11,-3.61,'efa923')
   d['fences'].append([*P0(u-.19,2),*P0(u+.19,2)])
  for h in [-1.475,-.76]:
   for j in range(10):C(1.094+.8*j,2,.804,.162,h,h+.115,'34413f' if j%2 else 'ecb132')
  for j in range(8):J(.69+j,-1.43 if j%2 else -.704,1.69+j,-.704 if j%2 else -1.43,2,.067,'79827e')
  for j in range(4):panel(-sgn*.42,-sgn*6.46,sgn*(29+j*.48),sgn*(29.15+j*.48),.024,'ecebdc')
  for rad,c,dep in [(.439,'b2281f',2.13),(.367,'f6f4ec',2.14)]:
   def facePoint(u,y):
    X,Z=P0(u,dep);return X,y,Z
   for i in range(36):
    def edge(k):return facePoint(4.63+rad*cos(k*pi/18),-1.05+rad*sin(k*pi/18))
    tri(facePoint(4.63,-1.05),edge(i),edge(i+1),c)
  typeface(faceOut,'2.5m',4.63,2.157,-1.045,.63,.214,'212831',.016,'en')
  C(4.64,.364,4.11,.128,-.604,.019,'1e568d')
  typeface(faceOut,'玉带路',4.64,.455,-.28,1.64,.45,'f8f8ee',.036)
  for j in range(7):
   u=6.9+j*.32
   J(u,-2.67,u+.51,-1.66,.39,.137,'e9bb32' if j%2 else '353839')
  for k in range(9):
   C(-4+k,14.27,.58,2.6,height(39.27),height(39.27)+.012,'eeebdc')
  for side in [-1,1]:
   for j in range(17):
    t=sgn*(26+j*3.13)
    if j%3==0:
     X,Z=pt(side*11.87,t)
     d['trees'].append([X,Z,6+j%5,2.55,1,0])

  for t in (-12,8):
   X,Z=pt(sgn*8.94,t)
   mural=face(X,Z,a+sgn*pi/2)
   for j in range(40):
    v=j*.258-5
    for m,c in enumerate(['728f9e','537880','45625a']):
     mural[2](v,.02+.025*m,.263,-3.39,-2.18-m*.28+.26*sin(v*1.46+m)+.19*sin(2.9*v),c)
   typeface(mural,'中南大学' if t<0 else '知行合一',0,.138,-2.19,5.29,1.19,'e8ddc3',.038,'kai')
 d['fences'].append([*pt(0,-25),*pt(0,25)])
 # Rim joins the city road on both sides of the overpass.
 for k in [-1,1]:
  for t in (-23,23):
   B(k*5,t,9,1.53,.105,.362,'547943')
   B(k*5,t,9.1,1.61,.11,.18,'b8b09e')
 clear=bore.buffer(.47)
 d['trees']=[p for p in d['trees'] if not clear.contains(Point(p[:2]))]

def finish(d):
 byid={int(i):p for i,t,p in ways}
 west=byid[1024671590][3:]+byid[1025796090][:16]
 east=[[-264,253.03],[-103.55,251.28],[83.56,249.76],[195.41,248.69],[288.62,249.56],[406.79,248.88],[540.55,247.16],[562,246.92],[579,245.35],[590,241.6],[603,238],[611,232.5],[616,223],[622,216],[633,210]]
 route=L(west[:-1]+[[-269.34,248.12],[-267.36,251.59]]+east)
 d['rideRoute']=[list(p) for p in route.coords]
 d['trees']=[p for p in d['trees'] if route.distance(Point(p[:2]))>1.85]
 tunnel(d)
 # White arched median modules with weighted feet, set between the two streams.
 center=L(west).offset_curve(-3.39)
 # With x east and z south the left normal points west, hence negative offset.
 for j in range(9,int(center.length)-6,3):
  A=center.interpolate(j);B=center.interpolate(j+3)
  if 141<j<255 or any(abs(j-t)<5 for t in [306,397,468,562]):continue
  if bore.contains(A) or bore.contains(B):continue
  if abs(A.y+239)<10 or abs(A.y+310)<6 or A.y>224:continue
  X,Z=A.coords[0];U,V=B.coords[0]
  group('玉带路 · 白色分隔栏 '+str(int(Z//110)))
  a=math.atan2(V-Z,U-X);pt,C,F,R,T=face(X,Z,a)
  d['fences'].append([X,Z,U,V])
  C(0,0,.33,.43,.097,.31,'373e3f')
  C(0,0,.088,.095,.28,1.28,'eceee6')
  C(0,0,.105,.105,1.09,1.21,'7cabc2')
  for h in (.377,.993):C(1.5,0,3.02,.043,h,h+.047,'f6f6f2')
  for k in range(8):
   u=.19+.375*k
   for q in (-.14,.14):F(u+q,0,.038,.38,1.08,'f6f6ef')
   for m in range(4):
    t=m*pi/4;b=t+pi/4
    def vertex(r,t):X,Z=pt(u+r*cos(t),0);return X,1.08+r*sin(t),Z
    quad(vertex(.12,t),vertex(.157,t),vertex(.157,b),vertex(.12,b),'f6f6ed')
 for j in range(40,int(center.length)-10,32):
  if 145<j<625:continue
  q=center.interpolate(j);r=center.interpolate(j+1)
  a=math.atan2(r.y-q.y,r.x-q.x)
  X=q.x-7.51*sin(a);Z=q.y+7.51*cos(a)
  if bore.buffer(3).contains(Point(X,Z)) or any(P(p).distance(Point(X,Z))<1 for p,h,n in buildings):continue
  for k in (-1,1):
   block(X+k*1.84*cos(a),Z+k*1.84*sin(a),3.54,.21,.16,.38,'b5b2a7',a)
  if j%64==40:
   block(X,Z,.147,.147,.1,6.29,'667673')
   block(X,Z,.148,.148,.15,1.38,'2a5775')
   rod((X,6.17,Z),(X+1.14*sin(a),6.57,Z-1.14*cos(a)),.106,'829092')
   block(X+1.14*sin(a),Z-1.14*cos(a),.27,.74,6.52,6.67,'ede6cf',a)
 # Resolve conduits, crossings and cut-outs around the low passage.
 group('玉带路 · 慢行道')
 # Keep the approach divider between the lanes as the left bend straightens.
 for j in range(-80,-55,2):
  X,Z=face(-258.63,12.29,.268)[0](3.38*(-55-j)/25,j)
  y=.21-4.27*((82-abs(j))/57)**2*(3-2*((82-abs(j))/57))
  block(X,Z,.146,.145,y,y+.724,'e7eadf')
  block(X,Z,.164,.162,y+.43,y+.57,'c53c2d')

 for j in range(-80,81,4):
  if abs(j)<28 or j< -55:continue
  k=max(0,min(1,(82-abs(j))/57))
  x,z=face(-258.63,12.29,.268)[0](0,j)
  y=.21-4.27*k*k*(3-2*k)
  block(x,z,.19,.21,y,y+.74,'ecebe5')
  block(x,z,.202,.22,y+.42,y+.59,'c4432a')
  d['fences'].append([x-.15,z,x+.15,z])
 # Sidewalk and tripod-supported trees beside the sports grounds.
 group('玉带路 · 行道树与树撑')
 roadline=L(west)
 for j in range(47,140,8):
  p=roadline.interpolate(j)
  if abs(p.y+239)<13 or abs(p.y+309)<9 or -400<p.y<-317:continue
  q=roadline.interpolate(j+1);a=math.atan2(q.y-p.y,q.x-p.x)
  x=p.x-6.72*sin(a);z=p.y+6.72*cos(a)
  if any(P(g).distance(Point(x,z))<1.33 for g,h,n in buildings):continue
  if any(hypot(x-X,z-Z)<2.2 for X,Z,*_ in d['trees']):continue
  d['trees'].append([x,z,7.76+sin(j)*1.8,2.94+.43*cos(j),j%3,0])
  for k in range(3):
   b=k*2*pi/3
   rod((x+.11*cos(b),2.73,z+.11*sin(b)),(x+1.29*cos(b),.16,z+1.29*sin(b)),.082,'31554a')
 for j in range(71,139,4):
  p=roadline.interpolate(j);q=roadline.interpolate(j+4)
  if abs(p.y+239)<12 or abs(p.y+310)<6:continue
  a=math.atan2(q.y-p.y,q.x-p.x)
  for offset,w,h,c in [(3.19,.18,.34,'a69f94'),(4.62,2.75,.23,'ede1c7'),(2.86,.09,.257,'ecede2')]:
   block((p.x+q.x)*.5-offset*sin(a),(p.y+q.y)*.5+offset*cos(a),4.045,w,.067,h,c,a)
 from historyhall import eastern_walk
 eastern_walk(d)
 for i in range(23):
  x=1248-8.6*i;z=86+(1248-x)*.17
  for k in (-1,1):
   if i%4!=1:d['trees'].append([x+k*1.8,z+k*9.2,8.5+1.21*sin(i),3.43,2,0])
 for j in range(14):
  x=308+j*15.3;z=375+(1-((x-406)/109)**2)*16
  if abs(x-406)>14 and j%3:
   d['trees'].append([x,z,5.8+1.2*sin(j),2.44,2,0])
 boulevard(d)
 from entrance import gateway
 gateway(d)
 from qingshui import qingshui
 qingshui(d)
 from sportswalk import roadside
 roadside(d)

def boulevard(d):
 def grade(x):return 251.28-(x+103.55)*.00814 if x<83.56 else 249.76-(x-83.56)*.0095 if x<195.41 else 248.69+(x-195.41)*.0094 if x<288.62 else 249.56-(x-288.62)*.00576 if x<406.79 else 248.88-(x-406.79)*.01283
 group('中轴 · 路缘与标线')
 for a,b in [(-257,-107),(-99,79),(87,187),(204,281),(297,375),(432,531)]:
  for sgn in [-1,1]:
   for y,w,c,q in [(.268,.093,'e2dfcd',2.88),(.361,.217,'b6b5aa',3.46)]:
    if a==-99 and q>3:continue
    if a==-99:y=.334
    line((a,grade(a)+q*sgn),(b,grade(b)+q*sgn),w,y-.13,y,c)
   if a==-99:continue
   for x in range(a,b-3,18):
    z=grade(x)+sgn*2.46
    block(x,z,.71,.46,.243,.276,'505354')
    for j in range(7):block(x+j*.088-.263,z,.031,.405,.276,.284,'242e30')
 for x in [-115,94,183,278,529]:
  for k in range(-5,6):block(x,grade(x)+k*.539,3.38,.321,.253,.275,'e6e5d9')
 # Compact landscaped median and frequent shade trees beside the arcade.
 for x in range(302,537,8):
  if 374<x<435:continue
  z=grade(x)+6.37
  if any(hypot(x-a,z-b)<3.1 for a,b,*_ in d['trees']):continue
  d['trees'].append([x,z,10.71+1.5*sin(x),5.32+.74*cos(x),2,0])
  block(x,z,3.56,2.16,.1,.28,'a39886',cap='607d49')
 # Layered canopy north of the eastbound lane.
 rand=random.Random(4541)
 for x in range(92,561,8):
  if 179<x<211 or 274<x<306 or 374<x<435 or 522<x<550:continue
  z=grade(x)-5.96
  if any(hypot(x-a,z-b)<2.7 for a,b,*_ in d['trees']):continue
  d['trees'].append([x,z,9.7+rand.random()*3.5,4.52+rand.random()*1.65,rand.choice([0,1,2,4]),0])
  block(x,z,6.57,1.86,.09,.39,'ada593',cap='617b40')
  for j in [-1,1]:
   block(x+2*j,z,2.37,1.42,.4,.87,'476338',cap='638039')
 group('中轴 · 林荫道')
 for x,z,h,r,*_ in d['trees']:
  if (77<x<612 and 211<z<268 or -355<x<-172 and -668<z<234) and h>5:
   solid(Point(x,z).buffer(.023+.028*h,quad_segs=3),.104,1.12+.036*h,'e4e2d5')
 for x in [112,147,226,314,347,459,495,557]:
  z=grade(x)-4.62
  block(x,z,.135,.135,.12,5.46,'535f5c')
  block(x,z,.143,.143,.06,1.24,'284c62')
  for j in (-1,1):
   rod((x,5.44,z),(x,5.97,z+j*1.15),.085,'848786')
   block(x,z+j*1.26,.344,.79,5.95,6.12,'efedde')
 # A lake walk seat based on the stylised reference.
 group('湖畔长椅 · 中南大学')
 f=face(462,415,0);pt,B,F,R,T=f
 B(0,0,4.14,.71,.6,.72,'e5d4b1')
 for q in [-1.83,1.83]:B(q,0,.135,.57,.068,.61,'c7c0b1')
 B(0,-.153,3.65,.15,.05,.57,'4e4b42')
 typeface(f,'中南大学',.35,.25,.338,2.32,.55,'fffef1',.103)
 for k in range(52):
  def edge(i):
   t=i*pi/26
   return (460.88+.017*16*sin(t)**3,.345+.017*(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t)),415.32)
  tri((460.88,.34,415.32),edge(k),edge(k+1),'d92030')
 add(rect(459.86,414.58,464.14,415.42),'湖畔长椅',.74)
 d['blocks']=buildings
