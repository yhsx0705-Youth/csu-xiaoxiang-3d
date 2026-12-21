"""From the Qingshui crossing to the gym. Distance runs along the riding lane."""
from architecture import *
from inscriptions import typeface
def roadside(d):
 r=L(d['rideRoute'])
 def loc(s,v=0):
  p=r.interpolate(s);q=r.interpolate(s+1);a=math.atan2(q.y-p.y,q.x-p.x)
  return p.x+v*sin(a),p.y-v*cos(a),a
 def f(s,v=0):
  x,z,a=loc(s,v)
  return face(x,z,a)
 def slab(l,h,v,w,y,c):
  a=loc(l,v-w/2)[:2];b=loc(h,v-w/2)[:2];e=loc(h,v+w/2)[:2];g=loc(l,v+w/2)[:2]
  quad(*[(x,y,z) for x,z in (a,b,e,g)],c)
 def V(s,v,y):
  x,z,_=loc(s,v);return (x,y,z)
 def taper(x,z,y,h,r1,r2,c):
  def p(i,r,b):return (x+cos(i*pi/6)*r,b,z+sin(i*pi/6)*r)
  for j in range(12):quad(p(j,r1,y),p(j,r2,h),p(j+1,r2,h),p(j+1,r1,y),c)
  if r2:top(Point(x,z).buffer(r2,quad_segs=3),h,c)
 group('清水路 · 入口导流与伸缩门')
 for s in [218,223,228]:
  for side in [-1,1]:
   v=side*3.6
   x,z,a=loc(s,v)
   block(x,z,.42,.42,.21,.28,'2e2e33',a)
   for j in range(5):taper(x,z,.28+j*.13,.41+j*.13,.16-j*.025,.135-j*.025,'e5e3db' if j%2 else 'bd4330')
 for side in (-1,1):
  for s in [218,221,224,227,230]:
   x,z,a=loc(s,side*3.92)
   block(x,z,.39,.34,.17,.29,'282c32',a)
   block(x,z,.081,.091,.28,1.29,'ecebe7',a)
   if s==230:continue
   for h in (.37,1.15):rod(V(s,side*3.92,h),V(s+3,side*3.92,h),.055,'ecebe7')
   for k in range(12):rod(V(s+.25*k,side*3.92,.38),V(s+.25*k,side*3.92,1.16),.029,'f4f5ed')
  d['fences'].append([*loc(218,side*3.92)[:2],*loc(230,side*3.92)[:2]])
  pt,B,F,R,T=f(231,side*4.45)
  for i in range(6):
   u=i*.3
   B(u,0,.056,.22,.26,1.44,'778084')
   B(u,0,.18,.28,.19,.33,'252b2e')
   if i<5:
    for t in (-1,1):R(u,.91+t*.48,u+.3,.91-t*.48,0,.052,'bcc1c0')
 # Steel canopy fascia, glass security booths, tactile strips, drains
 pt,B,F,R,T=f(233,8.0)
 B(-2.8,0,.35,5.62,3.91,4.39,'383e3d')
 B(9.7,2.81,25.38,.25,3.92,4.33,'333937')
 for i in range(8):B(1+i*2.76,1.85,2.18,.086,3.86,3.96,'f7edd7')
 for k in [2.45,9.2,16.0]:
  B(k,.05,2.92,1.93,.32,1.13,'938d81')
  B(k,.05,2.86,1.82,1.13,2.93,'3f6067')
  B(k,.05,3.15,2.16,2.91,3.09,'53544f')
  for v in [-.91,.98]:
   B(k,v,2.95,.064,1.14,1.22,'e5ddd1')
   for t in range(4):B(k-1.43+t*.95,v,.055,.069,1.13,2.97,'232e31')
  B(k,1.04,2.85,.039,1.45,1.57,'6b92a3')
 for i in range(10):
  for j in range(2):slab(231+i*2.5,233.4+i*2.5,5.03+j*.1,.066,.269,'c0a264')
 for i in range(8):slab(217.3+i*.11,217.36+i*.11,0,6.6,.245,'4b5053')
 group('玉带路 · 路树支撑及人行道')
 def clear(t):
  p=Point(t[:2]);s=r.project(p)
  return not(262<s<620 and r.distance(p)<12.6)
 d['trees']=[t for t in d['trees'] if clear(t)]
 def gap(s):return any(abs(s-t)<w for t,w in [(310,5),(403,6),(476,12),(565,6)])
 for s in range(264,622,2):
  if gap(s):continue
  for v,k in [(-4.98,1),(11.18,-1)]:
   slab(s,s+2,v,3.81,.244,'d2c5b6')
   slab(s,s+.035,v,3.81,.249,'878984')
   slab(s,s+2,v+k*1.72,.32,.306,'b7b4a9')
   line(loc(s,v+k*1.72)[:2],loc(s+2,v+k*1.72)[:2],.29,.14,.30,'b5b1a7')
   slab(s,s+2,v+k*2.17,.11,.255,'ebe9d9')
  if s%16==0:
   for j in range(8):slab(s+j*.09,s+j*.09+.062,-3.0,.32,.262,'475054')
 for s in range(268,620,7):
  if gap(s):continue
  for v in (-5.7,11.8):
   if v>0 and (335<s<366 or 407<s<458):continue
   x,z,a=loc(s,v)
   if not land.contains(Point(x,z)) or any(P(p).distance(Point(x,z))<1 for p,h,n in buildings):continue
   d['trees'].append([x,z,10.42+1.41*sin(s),2.26+.45*cos(s),s%3,0])
   pt,B,F,R,T=f(s,v)
   B(0,0,1.77,1.62,.19,.27,'a9a699',)
   B(0,0,1.48,1.34,.269,.28,'655341')
   B(0,0,.33,.34,2.48,2.68,'385147')
   for j in (-1,1):
    for k in (-1,1):
     X,Z=pt(j*1.24,k*.74)
     rod((X,.25,Z),(x+.07*j,2.61,z+.07*k),.084,'286360')
     block(X,Z,.16,.16,.22,.36,'374845')
   if s%4==0:
    for k in (-1,1):B(.85*k,0,.095,1.7,.28,.61,'87877c')
 group('玉带路 · 双幅路旗和路灯')
 for i,s in enumerate(range(262,617,23)):
  if gap(s):continue
  for v in [-4.21,10.36]:
   x,z,a=loc(s,v);k=1 if v<0 else -1
   taper(x,z,.21,.72,.17,.115,'627478')
   rod((x,.68,z),(x,7.95,z),.118,'b9bdbc')
   rod((x,7.95,z),V(s,v+k*.35,8.46),.098,'b7b9b4')
   rod(V(s,v+k*.35,8.46),V(s,v+k*1.69,8.53),.105,'b4b8b1')
   pt,B,F,R,T=face(x,z,a+pi/2)
   B(-k*1.69,0,.96,.29,8.37,8.53,'737e7e')
   B(-k*1.69,0,.86,.28,8.32,8.38,'fff4d9')
   for y in (3.91,5.39):B(0,0,2,.053,y,y+.04,'e1dfd4')
   for j in (-1,1):
    u=j*.52
    B(u,0,.84,.048,3.93,5.39,['276e98','c64f3a','dfa535','2e8180'][(i+(j+1)//2)%4])
    for n in range(4):
     T(('知行合一' if j<0 else '经世致用')[n],u,.043,5.12-.31*n,.26,.27,'fff9e8')
 # Crossing paint, reflective drums, sign disk, bins.
 for s in [306,397,468,562]:
  for t in range(-3,10):slab(s-1.68,s+1.68,t,.54,.257,'e6e3d8')
  for ds in (-5,5):
   x,z,a=loc(s+ds,3.38)
   for k in range(4):taper(x,z,.2+k*.2,.4+k*.2,.274,.276,'b94229' if k%2 else 'f0e2bc')
 for s in [275,374,455,537,593]:
  x,z,a=loc(s,-4.52)
  pt,B,F,R,T=face(x,z,a+pi/2)
  for k in (-1,1):
   B(k*.287,0,.55,.54,.24,1.1,'42786e' if k<0 else '507589')
   B(k*.287,0,.55,.54,1.1,1.27,'252e30')
   B(k*.287,.29,.24,.024,.65,.84,'e6e5d9')
  B(0,0,1.25,.64,1.27,1.37,'435254')
  if s in [275,455]:
   B(0,0,.09,.09,1.32,3.91,'6e7a77')
   for h,c,depth in [(.42,'b0342b',.05),(.337,'fff9e9',.063)]:
    for i in range(24):
     def p(j):
      X,Z=pt(h*cos(j*pi/12),depth);return X,3.68+h*sin(j*pi/12),Z
     tri((x-depth*cos(a),3.68,z-depth*sin(a)),p(i),p(i+1),c)
   T('25',0,.08,3.68,.49,.406,'202524')
 group('室外球场 · 临路菱形围网')
 # Close the oblique edge visible on the rider's right.
 for s0,s1 in [(258,303),(318,358),(363,393)]:
  for s in range(s0,s1,3):
   t=min(s+3,s1)
   x,z,a=loc(s,-8.38)
   block(x,z,.13,.13,.19,4.03,'234e4a',a)
   line((x,z),loc(t,-8.38)[:2],.24,.14,.48,'a3a39a')
   for y in [.55,2.17,3.91]:rod(V(s,-8.38,y),V(t,-8.38,y),.075,'1c4e43')
   for i in range(-10,11):
    for k in [-1,1]:
     l=max(0,-i*.32);h=min(t-s,3.36-i*.32)
     if h<=l:continue
     def p(u):return V(s+u,-8.38,2.23+k*(u+.32*i-1.68))
     rod(p(l),p(h),.015,'31554a')
   d['fences'].append([x,z,*loc(t,-8.38)[:2]])
   if (s-s0)%24==0:
    pt,B,F,R,T=f(s,-8.54)
    B(0,0,.18,.18,.21,13.44,'6e7980')
    for j in range(4):
     B(j*.58-.87,0,.55,.31,13.25,13.98,'465258')
     B(j*.58-.87,.16,.47,.032,13.3,13.92,'f6f5e5')
 for s,t in [(264,301),(318,347)]:
  for i in range(s,t):slab(i,i+1,-13.5,10.18,.196,'668d53')
 group('体育馆 · 西广场石球与绿篱')
 for z in range(-296,-251,2):
  x=-196+.21*(z+285)
  if abs(z+277)<5:continue
  if z%4==0:
   for j in range(6):
    t=j*pi/6-pi/2;b=t+pi/6
    taper(x,z,.56+.32*sin(t),.56+.32*sin(b),.326*cos(t),.326*cos(b),'a7a69e')
  block(x+3,z,2.23,1.99,.224,.43,'b1aba1',cap='66764b')
  block(x+3,z,2.09,1.97,.415,.92+.04*sin(z),'43703c',cap='678246')
 for z in (-296,-285,-274,-262):
  for j in range(7):block(-187+j*1.45,z,1.36,.86,.211,.286,'cebeaa')
 stadium_details(d)
def stadium_details(d):
 group('新校体育场 · 东看台出入口与外廊')
 def rim(t,off=0):return (-328+(69-24*t*t)+off,-196+94*t)
 # stepped bleachers and layered trusses behind the eaves
 for side in [-1,1]:
  for j in range(41):
   t=(j-20)/24;X=-328+side*(49-4*t*t)
   w=3.3 if side<0 else 1.9
   for k in range(13):
    m=(1-t*t)*(k+.43)*w*.76
    block(X+side*m,-196+94*t,w*.55,3.7,1+m*.53,1.32+m*.53,'a52e30' if abs(j-20)<4 and k in [4,5,6,7] else ('ada99e' if j%5 else 'd9d1c3'))
   if j%2:continue
   def p(k,off):
    return (X+side*(k-1)*(10 if side<0 else 6)*(1-t*t),(26 if side<0 else 16)*(1-t*t)+4+sin(k*pi/5)*2.7-k*.7+off,-196+94*t)
   for k in range(5):
    rod(p(k,-1.12),p(k+1,-1.12),.16,'81878b')
    rod(p(k,-1.12),p(k+.5,-.15),.117,'a4afb2')
    rod(p(k+.5,-.15),p(k+1,-1.12),.117,'a4afb2')
 for i in range(-23,23):
  t=i/24;u=(i+1)/24
  for h,w,c in [(5.62,12,'b4aca1'),(5.94,12,'d4caba'),(6.94,.11,'746f67')]:
   line(rim(t,6),rim(u,6),w,h,h+(.29 if w>1 else .08),c) if w>1 else line(rim(t,12),rim(u,12),w,h,h+.08,c)
  for j in range(5):
   x,z=rim(t+j/120,12)
   block(x,z,.059,.06,6.15,6.96,'74726f')
  x,z=rim(t,10.72)
  if i%2==0:block(x,z,.67,.84,.18,5.68,'bdb8ad')
  if abs(i)>3:
   x,z=rim(t,-1.13)
   block(x,z,.35,4.14,.2,5.64,'4c5555')
   for k in [-1.7,0,1.7]:block(x+.25,z+k,.18,.14,.2,5.6,'a5aaa4')
 for side in (-1,1):
  for i in range(31):
   z=-196+side*(9.4+.37*i)
   block(-243.8,z,5.85,.4,.17,6.21-i*.19,'bdb9ae',cap='cecbc3')
  for x in [-246.65,-240.95]:
   rod((x,7.2,-196+side*9.4),(x,1.46,-196+side*20.5),.079,'44494a')
   for i in range(16):block(x,-196+side*(9.4+i*.72),.07,.07,6.12-i*.37,7.2-i*.37,'525657')
 f=face(-242,-196,-pi/2);pt,B,F,R,T=f
 B(0,-1.5,19,6.1,5.34,6.2,'b9b3a9')
 B(0,1.53,18.6,.34,4.24,6.18,'b2aba1')
 for u in [-8.6,-7,7,8.6]:B(u,1,.68,1.1,.18,5.4,'a6a194')
 typeface(f,'新校体育场',0,1.74,5.24,10.2,1.44,'e4c48e',.09,'kai')
 group('新校体育场 · 东广场砖缝与树池')
 plaza=rect(-260,-297,-210,-110).difference(road.buffer(1)).intersection(land)
 top(plaza,.19,'925957')
 for h in range(-294,-111,5):top(rect(-260,h,-210,h+.09).intersection(plaza),.204,'c9bcb4')
 for x in range(-258,-210,5):top(rect(x,-297,x+.09,-110).intersection(plaza),.205,'c9bcb4')
 for z in range(-273,-119,11):
  if abs(z+196)<11:continue
  x=-220-.0016*(z+196)**2
  block(x,z,2.4,2.4,.19,.56,'a49b8d',cap='587541')
  d['trees'].append([x,z,7.7,3.6,2,0])
