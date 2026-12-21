from architecture import *
from inscriptions import typeface
def entrance():
 group('图书馆 · 西阶与入口平台')
 f=face(659.92,209.4,pi/2);pt,B,F,R,T=f
 B(0,6.5,32,7,.1,3.15,'c1af99')
 B(0,26,32,7.5,.05,.187,'ede1c7')
 for i in range(16):
  x=637.48+i*.78; h=.19+2.96*(i+1)/16
  block(x,209.4,.81,31.4,.1,h,'b2aa9b',cap='c1af99')
  block(x-.318,209.4,.089,31.4,h,h+.009,'88847e')
 for z in [193.4,225.4]:
  for j in range(16):
   x=637.48+j*.78;h=.63+2.96*(j+1)/16
   block(x,z,.788,.63,.06,h,'d7d6d3',cap='b2aa9b')
  add(rect(637.04,z-.42,649.96,z+.42),'图书馆 · 台阶侧墙',3.55)
 for z in [195,204.55,214.25,223.8]:
  for y,r in [(1.15,.065),(.68,.036)]:
   rod((637.31,y,z),(649.8,y+2.96,z),r,silver)
   rod((649.8,y+2.96,z),(651,y+2.96,z),r,silver)
  for i in range(9):
   x=637.37+i*1.55;h=.18+i*.37
   block(x,z,.062,.062,h,h+1.01,'8d9393')
  add(rect(637.23,z-.19,651,z+.19),'图书馆 · 扶手',1)
 group('图书馆 · 西门厅与雨棚')
 add(rect(655.73,191.5,660,227.2),'图书馆 · 门厅',30)
 for a,b in [(-17.6,-5.15),(-4.54,4.54),(5.15,17.6)]:
  n=round((b-a)/1.5)
  glass(f,a,b,3.16,10.37,n,2,3.71,.06,'566467',['486370','45616c','385869','395567','3c5663'])
  if a!=-4.54:
   for i in range(n):
    u=a+(i+.5)*(b-a)/n
    F(u,3.76,(b-a)/n-.092,3.75,4.93,'a9bbb9')
    for h in [4,4.73]:F(u,3.78,(b-a)/n-.092,h,h+.038,'eff1e9')
    F(u,3.78,.76,6.11,6.16,'fff3cb')
    B(u,3.82,(b-a)/n,.08,3.2,3.34,'717a7a')
 for u in [-17.4,-4.85,4.85,17.4]:
  B(u,4.09,.7,.98,.14,10.33,'d7d6d3')
  B(u,4.19,.78,1.06,3.14,3.5,'b2aa9b')
  add(rect(655,209+u,656.5,209.8+u),'图书馆 · 门柱',10)
 B(0,4,8.99,.22,3.16,6.8,'1b2b30')
 for i in range(8):
  u=(i-3.5)*1.11
  F(u,4.14,1.074,3.23,5.94,['304b55','496574','32494e','395567'][i%4])
  B(u,4.25,1.11,.08,3.15,3.31,'828d90')
  B(u,4.22,1.11,.12,5.75,5.97,silver)
  F(u,4.16,1.1,4.26,4.39,'dee3dd')
  for k in (-.53,.53):B(u+k,4.2,.04,.115,3.19,5.92,silver)
  p=u+(.405 if i%2==0 else -.405)
  for h in (3.99,4.97):B(p,4.29,.046,.19,h,h+.044,silver)
  B(p,4.4,.042,.04,3.98,5.03,'d1b47d')
  if i in (0,7):
   B(u,4.22,.63,.04,4.45,5.33,'2b6284')
   for k in range(6):F(u,4.248,.48,4.61+k*.1,4.63+k*.1,'f6f9ec')
 B(0,4.4,9.1,.67,5.92,6.91,'20252a')
 for j in range(12):F(0,4.739,8.95,5.94+.078*j,5.955+.078*j,'482525')
 group('图书馆 · 电子屏')
 typeface(f,'中南大学图书馆欢迎您',0,4.747,6.41,7.88,.667,'ff4324',.018,'hei',side='cd2517')
 group('图书馆 · 西门厅与雨棚')
 B(0,5.83,34.5,4.35,7.07,7.18,'708987')
 B(0,8.01,34.62,.14,6.99,7.21,'abb9b9')
 for i in range(23):
  u=(i-11)*1.54
  B(u,5.87,.109,4.23,6.77,7.1,'737d7b')
  B(u,5.87,.21,4.24,6.75,6.81,'b6bebb')
  rod((655.9,6.39,209.4+u),(652.21,6.94,209.4+u),.074,'929c9c')
  if i%2:B(u,5.16,.67,.36,6.68,6.76,'fff7d7')
 for d in (4.15,5.4,6.66,7.87):B(0,d,34.4,.08,6.94,7.09,'848d8e')
 for u in [-16.64,16.64]:
  B(u,7,.89,1.14,3.13,3.51,'7b7771')
  solid(Point(*pt(u,7)).buffer(.55,quad_segs=4),3.51,4.11,'395629','57743a')
 group('图书馆 · 前坪')
 top(rect(622.7,195,637.05,238),.182,'ede1c7')
 for z in (196,198.2,221,233,236.2):
  block(629.95,z,13.8,.174,.184,.191,'8c8b86')
 for x in (623,625,634.9,636.9):block(x,216,.065,42,.185,.193,'a7a4a1')
 twins()
def twins():
 x,z=629,226.7
 group('图书馆 · 双干树池')
 add(Point(x,z).buffer(5.73,quad_segs=14),'图书馆 · 树池',.94)
 def point(i,r,h):
  a=i*pi/32
  return (x+cos(a)*r,h,z+sin(a)*r)
 r=random.Random(106)
 for i in range(64):
  for radius,h,H,c in [(5.51,.16,.96,['9c9998','979492','a2a09d'][i%3]),(5.59,.94,1.04,'d3cec5')]:
   quad(point(i,radius,h),point(i,radius,H),point(i+1,radius,H),point(i+1,radius,h),c)
  quad(point(i,5.59,1.04),point(i,5.12,1.04),point(i+1,5.12,1.04),point(i+1,5.59,1.04),'d2c6b5')
  rod(point(i,5.52,.2),point(i,5.52,.94),.019,'615f61')
  for j in range(12):
   def g(k,l):return point(k,5.23*(1-l/12),1.02+1.53*(1-cos(l*pi/12))*.5+.042*sin(k*2.15+l*.87)*sin(l*pi/12))
   quad(g(i,j),g(i,j+1),g(i+1,j+1),g(i+1,j),r.choice(['657634','697e38','758740','718241']))
 group('图书馆 · 双干大树')
 def limb(a,b,R,S,white=False):
  a=np.array(a);b=np.array(b);v=b-a;v/=np.linalg.norm(v)
  q=np.cross(v,[1,0,0]);q/=np.linalg.norm(q);t=np.cross(v,q)
  def ray(i):return q*cos(i*pi/5)+t*sin(i*pi/5)
  for i in range(10):
   c=r.choice(['e5e6df','d8d6cf','ddded8'] if white else ['453a31','554b3f','443c34','604e3f'])
   quad(a+ray(i)*R,a+ray(i+1)*R,b+ray(i+1)*S,b+ray(i)*S,c)
 crowns=[]
 for sign in (-1,1):
  base=np.array([x,2.48,z+sign*.64])
  for j in range(8):limb(base+[0,.43,0],base+[.94*cos(j*.785),-.09,.95*sin(j*.785)],.275,.04,True)
  mid=base+[.07,1.49,sign*.18];fork=base+[-.19,4.3,sign*.48]
  limb(base,mid,.495,.36,True);limb(mid,fork,.364,.32)
  for j in range(7):
   a=(j-3)*.72+sign*pi/2
   v=np.array([cos(a),0,sin(a)])
   h=r.uniform(3.74,7.5)
   tip=fork+v*(8.4-h*.78)+[0,h,sign*1.28]
   knot=fork+v*r.uniform(.35,1.54)+[0,r.uniform(1.5,3),0]
   bend=(tip+knot)/2+[r.uniform(-.53,.53),r.uniform(-.71,.61),r.uniform(-.79,.79)]
   limb(fork,knot,.214,.156);limb(knot,bend,.164,.122);limb(bend,tip,.132,.084)
   for k in range(6):
    b=a+k*2.45
    end=tip+[cos(b)*r.uniform(.86,2.6),r.uniform(-1,2.51),sin(b)*2.22]
    limb(tip,end,.08,.025);crowns.append([*end,r.uniform(1.9,3.23)])
    for j1 in range(3):
     leaf=end+[r.random()-.5,r.uniform(-.3,1.23),r.random()-.5]
     limb(end,leaf,.036,.011)
 group('图书馆 · 灯串')
 for X,Y,Z,w in sorted(crowns,key=lambda v:v[1])[:29:2]:
  rod((X,Y,Z),(X,Y-1.81,Z),.024,'81715c')
  for j in range(13):block(X,Z,.053,.052,Y-1.8+j*.093,Y-1.744+j*.093,'ffe099')
 group('图书馆 · 树冠')
 for X,Y,Z,w in crowns:
  for _ in range(7):
   pos=np.array([X+r.uniform(-1,1),Y+r.uniform(-.7,.9),Z+r.uniform(-1,1)])
   width=w*r.uniform(.18,.408)
   def leaf(i,j):
    a=i*pi/4;b=(j-2)*pi/4
    return pos+width*np.array([cos(b)*cos(a),.8*sin(b),cos(b)*sin(a)])*(1+.054*sin((i%8)*1.9+j*2.7)*cos(b))
   for j in range(4):
    for i in range(8):quad(leaf(i,j),leaf(i,j+1),leaf(i+1,j+1),leaf(i+1,j),r.choice(['324523','405823','536e31','476232'] if j<2 else ['638436','708f3e','55712c','557b36']))
 Path('src/crown.json').write_text(json.dumps(np.round(crowns,3).tolist()),'utf8')
 for X,Z in [(623.6,199.4),(623.62,234.6)]:
  group('图书馆 · 玉兰灯')
  for R,h,H in [(.28,.18,.66),(.183,.66,6.82),(.231,6.82,7.23)]:
   solid(Point(X,Z).buffer(R,quad_segs=3),h,H,'916e39')
  for i in range(7):
   dx,dz=cos(i*pi/3),sin(i*pi/3);height=8.85 if i==6 else 7.97
   if i==6:dx=dz=0
   last=(X,6.65,Z)
   for j in range(1,7):
    a=j*pi/12;nxt=(X+dx*(1-cos(a)),6.65+(height-6.65)*sin(a),Z+dz*(1-cos(a)))
    rod(last,nxt,.099,'a78043');last=nxt
   for j,rr in enumerate([.128,.21,.23,.19,.11,.042]):
    solid(Point(X+dx,Z+dz).buffer(rr,quad_segs=3),height+j*.113,height+(j+1)*.113,'f7f4e5')
  add(Point(X,Z).buffer(.32),'图书馆 · 玉兰灯',9)
