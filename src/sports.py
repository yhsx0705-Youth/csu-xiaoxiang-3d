from mesh import *
from shapely import affinity as af
def stadium():
 group('新校体育场 · 鸟巢')
 # 红砖铺装广场环
 from shapely import affinity as _af
 _c=Point(-356,-196)
 _outer=_af.scale(_c.buffer(1,quad_segs=64),150,114)
 _inner=_af.scale(_c.buffer(1,quad_segs=64),119,94)
 _ring=_outer.difference(_inner)
 top(_ring,.181,'8b5855')
 for _x in np.arange(-504,-207,5.2):
  _q=_ring.intersection(rect(float(_x)-.07,-312,float(_x)+.07,-80))
  if not _q.is_empty:top(_q,.184,'b69c93')
 for _z in np.arange(-308,-80,5.2):
  _q=_ring.intersection(rect(-508,float(_z)-.07,-206,float(_z)+.07))
  if not _q.is_empty:top(_q,.184,'b69c93')
 def field(X,Z,A,scale):
  def tr(g):return af.translate(af.rotate(af.scale(g,scale,scale,origin=(0,0)),A,origin=(0,0)),X,Z)
  def paint(g,y,c='fff9ed'):top(tr(g),y,c)
  def stripe(l):paint(l.buffer(.165),.63)
  l=L([(0,-42),(0,42)])
  paint(l.buffer(51),.35,'b75a45')
  for j in range(9):paint(l.buffer(39.5+j*1.38).boundary.buffer(.093),.52)
  paint(l.buffer(39),.48,'6caa79')
  for j in range(14):paint(rect(-34,-52.5+7.5*j,34,-45+7.5*j),.54,'72ad71' if j%2 else '649f65')
  stripe(rect(-34,-52.5,34,52.5).boundary);stripe(Point(0,0).buffer(9.15).boundary);stripe(L([(-34,0),(34,0)]))
  for i in [1,-1]:
   stripe(L([(-20,52*i),(-20,36*i),(20,36*i),(20,52*i)]))
   stripe(L([(-9,52*i),(-9,47*i),(9,47*i),(9,52*i)]))
   stripe(Point(0,41*i).buffer(9).boundary.intersection(rect(-18,-36,18,36)))
   p=tr(L([(-3.7,i*52),(3.7,i*52)]))
   line(*p.coords,.25,2.84,3,'f6f7f1')
   for x,z in p.coords:block(x,z,.2,.2,.55,3,'f6f7f1')
 field(-452,-594,-21,.92)
 field(-328,-195,0,1)
 for side in [1,-1]:
  def point(i,k,h):
   t=i/24
   w=(1-t*t)
   return (-328+side*(49-4*t*t+w*k),h,-196+t*94)
  for i in range(-24,24):
   for j in range(10):
    w=3.3 if side<0 else 1.9
    def row(ii,jj):return point(ii,jj*w,1+(1-(ii/24)**2)*jj*w*.53)
    quad(row(i,j),row(i+1,j),row(i+1,j+1),row(i,j+1),'96a59f' if i%7 else 'cfc8b6')
    rod(row(i,j),row(i+1,j),.36,'d6d0c1')
   for j in range(5):
    def r(t,q):
     a=t/24;h=(26 if side<0 else 16)*(1-a*a)+4
     return point(t,(q-1)*10 if side<0 else (q-1)*6,h+sin(q*pi/5)*2.7-q*.7)
    quad(r(i,j),r(i,j+1),r(i+1,j+1),r(i+1,j),'f2f3ee' if side<0 else 'cbc7b9')
    if j==0:rod(r(i,0),r(i+1,0),1.05,'eeece3')
    if i%2==0:rod(r(i,j),r(i,j+1),.6,'e1ddd1')
   if i%2==0:
    for di in ([-2,2] if side<0 else [0]):
     rod(point(i,31 if side<0 else 19,0),r(i+di,5),.74,'e1d5bd')
    if side<0:rod(point(i,32,0),r(i,2),.71,'b3a891')
   rod(r(i,5),r(i+1,5),1.4,'f5f5f0')
  # 外圈米色混凝土柱列与环梁（呼应鸟巢外立面）
  _kk=31 if side<0 else 19
  for i in range(-23,24):
   rod(point(i,_kk,.15),point(i,_kk+.55,8.9),.86,'d9cdb5')
   rod(point(i,_kk+.1,5.35),point(i+1,_kk+.1,5.35),.46,'c6baa2')
   rod(point(i,_kk+.5,8.85),point(i+1,_kk+.5,8.85),.56,'d0c4ac')
 for x in (-391,-264):
  for z in (-292,-99):
   block(x,z,1,1,0,27,'778083');block(x,z,7,1,26,29,'fbf9de')
 group('室外球场')
 for j in range(3):
  for i in range(8 if j!=2 else 11):
   x=-469+i*17;z=-450+j*34 if j!=2 else -349
   top(rect(x-8,z-15,x+8,z+15),.33,'31635e' if j!=2 else '376f69')
   top(rect(x-7.3,z-14,x+7.3,z+14).boundary.buffer(.1),.4,'eff2dc')
   top(Point(x,z).buffer(2).boundary.buffer(.1),.4,'eff2dc')
   line((x-7,z),(x+7,z),.2,.34,.4,'eff2dc')
   for k in [-1,1]:
    block(x,z+11.5*k,5,5,.4,.44,'a44c40')
    block(x,z+14*k,.16,.16,.4,3.4,'d9e0da');block(x,z+14*k,1.9,.16,3.4,4.4,'faf4df')
   for k in [-1,1]:
    block(x,z+13.75*k,.218,.221,.43,3.44,'256156')
    block(x,z+13.7*k,1.92,.16,3.4,3.52,'c8d8ce')
    for m in range(12):
     def rim(i):return (x+.26*cos(i*pi/6),3.32,z+13.32*k+.26*sin(i*pi/6))
     rod(rim(m),rim(m+1),.045,'ce4930')
    top(Point(x,z+9.17*k).buffer(1.82,quad_segs=7).boundary.buffer(.055),.46,'ece9d8')
    top(Point(x,z+12.7*k).buffer(6.47,quad_segs=11).boundary.buffer(.062).intersection(rect(x-7,z-13,x+7,z+13)),.467,'efecdc')
 group('室外球场 · 绿网与灯杆')
 for X,Z,W,D in [(-477.5,-466,136,66),(-477.5,-365,187,32),(-494,-507,137,28)]:
  for A,B in edges(rect(X,Z,X+W,Z+D)):
   x,z=A;u,v=B;length=hypot(u-x,v-z);count=math.ceil(length/3)
   for j in range(count):
    a=x+(u-x)*j/count;b=z+(v-z)*j/count
    block(a,b,.089,.089,.19,4.46,'1f514d')
    if j%6==0:
     block(a,b,.156,.156,.12,8.82,'4c6565')
     block(a,b,1.43,.44,8.64,9.08,'eff4ed')
   for h in (.53,2.26,4.35):line(A,B,.076,h,h+.068,'225a52')
   for j in range(1,16):
    h=.53+.234*j
    quad((x,h,z),(u,h,v),(u,h+.022,v),(x,h+.022,z),'2d5e54')
   for j in range(count*10):
    t=j/(count*10);s=(j+.091)/(count*10)
    a=x+(u-x)*t;b=z+(v-z)*t;c=x+(u-x)*s;d=z+(v-z)*s
    quad((a,.53,b),(a,4.4,b),(c,4.4,d),(c,.53,d),'345c55')
 for i in range(8):
  x=-485+i*17
  block(x,-493,13,26,.1,.31,'588896')
  top(rect(x-5.6,-505,x+5.6,-481).boundary.buffer(.13),.4,'eff2dc')
  block(x,-493,12,.15,.4,1.43,'e6ede1')
