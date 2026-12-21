from siteplan import *
from surfaces import photo
ash='bab6a8';milk='eee9dc';dark='364141';iron='596161'
def bridge(b):
 name,x,z,u,v,W,H,y,kind,n=b
 group(name+' · 桥面')
 length=hypot(u-x,v-z);a=math.atan2(v-z,u-x)
 small=kind=='moon';openwork=kind=='open'
 def ht(t):return y+H*(sin(pi*t)**1.62 if small else sin(pi*t))
 def pt(t,r,h=0):
  return (x+(u-x)*t-r*sin(a),ht(t)+h,z+(v-z)*t+r*cos(a))
 def beam(t,T,r,h,w,c):rod(pt(t,r,h),pt(T,r,h),w,c)
 N=32 if small else n*(12 if openwork else 8)
 for i in range(N):
  t=i/N;T=(i+1)/N
  lane=W if small or openwork else W-1.32
  def surface(r,R,h,c):
   quad(pt(t,r,h),pt(T,r,h),pt(T,R,h),pt(t,R,h),c)
  surface(lane,-lane,0,'d1c8ad' if small or openwork else '939797')
  surface(-W,W,-.43,'8b8476')
  for side in [-1,1]:
   if lane<W:
    surface(side*W,side*lane,.105,'d9cbae')
    beam(t,T,side*lane,.037,.145,'d2c5b6')
    if i%4<2:surface(-.064,.064,.009,'f8f3de')
   r=side*W
   quad(pt(t,r,-.47),pt(T,r,-.47),pt(T,r,.06),pt(t,r,.06),'b7aa95')
   beam(t,T,r,.105,.205,'d2c5b6')
   if small:
    quad(pt(t,r,.14),pt(T,r,.14),pt(T,r,.87),pt(t,r,.87),'eae7de')
    beam(t,T,r,.94,.16,'faf9f1')
    for h in [.26,.77]:beam(t,T,r+.027*side,h,.085,'fcf9ef')
    if i%4==0:
     P0=pt(t,r,0);block(P0[0],P0[2],.26,.3,P0[1],P0[1]+1.13,'f8f8ef',a)
     block(P0[0],P0[2],.34,.35,P0[1]+1.11,P0[1]+1.22,'fffdf1',a)
   elif openwork:
    for h in [.26,.412,.564,.716,.868,1.05]:beam(t,T,r,h,.046 if h<1 else .088,'646a68')
    X,Y,Z=pt(t,r)
    block(X,Z,.34,.41,Y-.2,Y+1.125,'c8bbab',a)
    if i%12==3:
     block(X,Z,.065,.073,Y+1,Y+3.98,'b5b8b2',a)
     block(X,Z,.097,.11,Y+3.34,Y+4.11,'fff5d1',a)
   else:
    for h in [.25,1,1.13]:beam(t,T,r,h,.082,'ede9d9')
    for f in np.linspace(t,T,9,endpoint=False):
     rod(pt(f,r,.22),pt(f,r,1.02),.041,'f1ece0')
    X,Y,Z=pt(t,r);block(X,Z,.18,.2,Y,Y+1.2,'ece7da',a)
  if small or openwork and i%2==0:rod(pt(t,-W,.005),pt(t,W,.005),.012,'948c7c')
 group(name+' · '+('拱券' if small or openwork else '桥墩'))
 for i in range(n+1):
  t=i/n
  for r in ([-W+.47,0,W-.47] if openwork else [-W*.68,W*.68]):
   X,Y,Z=pt(t,r)
   if not openwork and not small:
    solid(Point(X,Z).buffer(.79,quad_segs=6),-2,Y-.42,'ada48f')
    block(X,Z,1.98,2.16,Y-.97,Y-.43,'bba998',a)
   else:
    block(X,Z,1.55,1.5,-2,-.53,'a29180',a)
  if i==n:break
  if small:
   for j in range(32):
    def arc(k,r):return pt(k/32,r,-ht(k/32)-1.08+2.35*math.sqrt(max(0,1-((k-16)/14)**2)))
    for r in [-W,W]:
     quad(arc(j,r),arc(j+1,r),pt((j+1)/32,r,-.35),pt(j/32,r,-.35),'e3e0d7')
     rod(arc(j,r),arc(j+1,r),.23,'f7f3ea')
    quad(arc(j,W),arc(j,-W),arc(j+1,-W),arc(j+1,W),'a29c92')
  elif openwork:
   for r in (-W+.27,0,W-.27):
    def ar(k):
     q=k/24;t=(i+q)/n
     return pt(t,r,-ht(t)-.64+4*q*(1-q)*(ht(t)+.01))
    for j in range(24):
     rod(ar(j),ar(j+1),.51,'cfb793')
     if j in (2,4,20,22):rod(ar(j),pt((i+j/24)/n,r,-.29),.167,'bfa882')
def pavilion():
 group('滨水步道 · 透水跑道')
 g=trail.buffer(1.98,quad_segs=5).difference(cut).intersection(land)
 top(g,.228,'f0e5c9')
 top(trail.buffer(1.81).intersection(g),.237,'b84d49')
 top(trail.buffer(.04).intersection(g),.244,'ecd0af')
 x,z=598,350.8
 group('滨水步道 · 六角亭')
 def p(i,r,h):
  a=i*pi/3
  return x+r*cos(a),h,z+r*sin(a)
 for r,y,c in [(4.58,.19,'b7aa95'),(4.23,.31,'d2c5b6'),(3.95,.43,'efe2ce')]:
  solid(P([(p(i,r,0)[0],p(i,r,0)[2]) for i in range(6)]),0,y,c)
 for i in range(6):
  X,Y,Z=p(i,2.86,0)
  solid(Point(X,Z).buffer(.236,quad_segs=4),.45,4.5,'a83720')
  add(Point(X,Z).buffer(.38),'亭柱',4.5)
  for h,c,r in [(.45,'bab4a5',.32),(.77,'213d39',.26),(3.2,'276855',.26),(3.73,'143c41',.3)]:
   solid(Point(X,Z).buffer(r,quad_segs=4),h,h+.21,c)
  for h,w,c in [(3.49,.18,'236555'),(3.68,.07,'deb658'),(3.92,.39,'0c4850'),(4.15,.085,'efb946'),(4.34,.29,'9d3222')]:
   rod(p(i,2.9,h),p(i+1,2.9,h),w,c)
  def edge(j,h,r=2.86):return np.array(p(i,r,h))+(np.array(p(i+1,r,h))-p(i,r,h))*j/16
  for j in range(16):
   rod(edge(j,3.7),edge(j+1,4.1),.045,'dbb859')
   rod(edge(j,4.1),edge(j+1,3.7),.045,'38827b')
   if i not in [1,4]:
    rod(edge(j,.75),edge(j,1.29,3.1),.065,'ab4324')
  if i not in [1,4]:
   rod(p(i,2.87,.79),p(i+1,2.87,.79),.33,'802c1c')
   rod(p(i,3.1,1.32),p(i+1,3.1,1.32),.12,'a34a28')
  def roof(j,k):
   f=k/10;s=j/18
   h=4.15+2.62*f**2+.82*abs(2*s-1)**3*(1-f)**2
   return edge(s*16,h,4.32*(1-f)+.11)
  for j in range(18):
   for k in range(10):
    quad(roof(j,k),roof(j+1,k),roof(j+1,k+1),roof(j,k+1),'354554')
    rod(roof(j,k),roof(j,k+1),.092 if j else .19,'586a76' if j else '243644')
   rod(roof(j,0),roof(j+1,0),.155,'a63e22')
  rod(roof(0,0),p(i,4.53,5.32),.135,'314455')
 solid(Point(x,z).buffer(.15),6.71,7.2,'293742')
 for X,Z,h,r in [(586.7,362,8,3),(595.2,364.1,8.8,3.2),(605,353,8,3),(591,372.8,6,2.6),(567,353,7,2.8),(568,363,8,3),(568,342,6,2.3),(602,339,7,2.4),(606,344,8.4,3.6)]:
  dots.append([X,Z,h,r,2,0])

def construct():
 from venues import auditorium,gym
 from gymwest import gym_west,pool_west
 from gymcomplex import gym_complex
 for b in spans:bridge(b)
 from courts import courts
 from schools import schools
 courts();schools()
 from mobility import vehicles
 auditorium();pavilion();gym();gym_west();pool_west();gym_complex();vehicles()
