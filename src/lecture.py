"""Lecture wings laid out from the overhead DM_...5741 reference (south at top)."""
from architecture import *
from inscriptions import typeface
from surfaces import photo

def fan():
 name='教学楼 D座'
 shell='e1e1da';rim='f5f4ed';charcoal='47565d';steel='8d9491'
 for side,x,z,w,d in [(-1,380,330,75,54),(1,433,304,89,80)]:
  group(name+' · 弧形阶梯教室')
  def p(t,r):return x+side*w*r*cos(t),z+d*r*sin(t)
  def band(r,R,a=0,b=pi/2):
   ts=np.linspace(a,b,41)
   return P([p(t,r) for t in ts]+[p(t,R) for t in reversed(ts)]).buffer(0)
  inner=band(.32,.555)
  outer=band(.668,.995)
  # Four deeply recessed terraces break the outer rim.
  for a in (.145,.562,.981,1.403):
   outer=outer.difference(band(.846,1.07,a-.067,a+.067))
  for g,h in [(inner,14.86),(outer,9.88)]:
   solid(g,0,h,'3e5259','bec2c2')
   wall(g.buffer(.22),h-.3,h+.15,'a3a39d')
   solid(g.buffer(.44),h+.12,h+.56,shell,rim)
   add(g,name,h+.56)
   for A,B in edges(g.simplify(.08)):
    line(A,B,.24,.03,.74,'bcb4a9')
    line(A,B,.22,4.75,5.06,shell)
    length=hypot(B[0]-A[0],B[1]-A[1])
    for k in range(max(1,round(length/2.07))):
     t=k/max(1,round(length/2.07));u=A[0]+(B[0]-A[0])*t;v=A[1]+(B[1]-A[1])*t
     block(u,v,.24,.26,.68,h-.2,'c6c8c3')
  solid(band(.553,.67),0,9.59,'61727a','334650')
  add(band(.551,.672),name,10)
  group(name+' · 弧形采光带')
  def point(t,r,y):
   a,b=p(t,r);return a,y,b
  for j in range(48):
   a=j*pi/96;b=(j+1)*pi/96
   quad(point(a,.551,15.22),point(b,.551,15.22),point(b,.677,10.27),point(a,.677,10.27),['40535b','516775','435861'][j%3])
   rod(point(a,.551,15.37),point(a,.677,10.5),.32 if j%2==0 else .115,'d4d4cc')
   for r,y in [(.588,13.91),(.63,12.27)]:
    line(p(a,r),p(b,r),.11,y,y+.089,'27363c')
   for r,R,h in [(.323,.542,15.45),(.686,.84 if any(abs(a-t)<.074 for t in (.145,.562,.981,1.403)) else .984,10.47)]:
    line(p(a,r),p(a,R),.047,h,h+.016,'cecfc9')
   if j%12 in (4,5,6):
    quad(point(a,.349,15.47),point(b,.349,15.47),point(b,.553,15.47),point(a,.553,15.47),'485a65')
    line(p(a,.349),p(a,.553),.088,15.47,15.55,'b7bcb8')
  for a in (.145,.562,.981,1.403):
   A=p(a,.849);B=p(a,1.083)
   line(A,B,6.95,.021,.206,'ede1c7')
   dx=B[0]-A[0];dz=B[1]-A[1];q=hypot(dx,dz)
   for k in [-1,1]:
    X=k*dz*3.28/q;Z=-k*dx*3.28/q
    line((A[0]+X,A[1]+Z),(B[0]+X,B[1]+Z),.32,.19,.86,'bfbaa9')
    line((A[0]+X,A[1]+Z),(B[0]+X,B[1]+Z),.36,.85,.92,'ebe6d9')
  # Roof returns beside the central spine, interrupted by courtyards.
  for r,R,h in [(.325,.55,15.42),(.674,.996,10.44)]:
   Z=z+(r+R)*d/2
   X=406.4+side*19
   block((X+x)/2,Z,abs(x-X),d*(R-r),0,h,'66777c',cap=rim)
   add(rect(min(X,x),z+r*d,max(X,x),z+R*d),name,h)
  for j in range(3):
   X=x+side*(9+8*j)
   dots.append([X,z+6,6.1+j*.5,2.84,1+j,0])
  group(name+' · 外缘柱网')
  for j in range(65):
   a=j*pi/128
   if any(abs(a-t)<.073 for t in (.145,.562,.981,1.403)):continue
   X,Z=p(a,.998)
   block(X,Z,.58,.39,.04,10.1,'d5d3c9',a*side)
   if j%2==0:
    X,Z=p(a,1.006)
    block(X,Z,.33,.21,.1,9.84,'f4f2ea',a*side)
  for k in range(6):
   u=380 if side==-1 else 435
   block(u+side*4,298+4*k,.09,3.9,.192,.202,'938d7e')
 group(name+' · 中轴门厅')
 top(rect(375,296,437,393).difference(road),.187,'ede1c7')
 block(406,341.5,18.4,87,.02,13.8,'425862',cap='777c7c')
 add(rect(396.72,298,415.28,385.3),name,14.4)
 for k in range(6):
  z=305.75+k*14.41
  block(406,z,19.6,14.38,13.78,14.45,'c6c8c3',cap=rim if k%2 else charcoal)
  if k%2==0:
   for m in range(11):block(397.21+m*1.756,z,.096,14.28,14.45,14.57,'909ea3')
 for side in (-1,1):
  X=406+side*13.1
  block(X,341.7,5.98,88.4,8.7,9.1,'354950',bottom=True)
  for j in range(21):
   z=299.2+j*4.28
   block(X,z,6.04,.126,9.11,9.27,'bdbdb8')
   block(X+side*2.73,z,.29,.34,.05,8.78,shell)
   block(406+side*9.31,z,.33,.21,.05,13.9,shell)
   add(rect(X+side*2.73-.28,z-.32,X+side*2.73+.28,z+.32),'教学楼 D座 · 柱廊',9)
  for h in (4.6,8.5,13.49):block(406+side*9.31,341.5,.43,87,h,h+.33,shell)
  for j in range(12):
   X=406+side*(20+j*5.82)
   if side==1 or j<10:dots.append([X,295.4,6+j%4,2.66,2,0])
 for j in range(4):
  x=396.8+4.6*j
  photo(name+' · 正门','teachdoor',(x,385.18),(x+4.6,385.18),.22,4.42)
  for k in range(3):block(x+k*1.54,385.25,.083,.29,.18,4.65,'3b454b')
 for i in range(13):
  block(396.88+i*1.52,385.2,.145,.31,4.56,13.89,'8d9ba0')
 for y in (4.44,8.7,13.47):block(406,385.32,18.79,.56,y,y+.28,rim)
 block(406,387.56,26.31,5.05,4.54,4.98,shell,bottom=True)
 for i in range(14):block(393.3+i*1.95,387.58,.16,5.07,4.41,4.54,steel)
 for x in (393.47,418.53):
  block(x,389.42,.47,.41,.17,4.61,shell)
  add(rect(x-.31,389.1,x+.31,389.8),name,4.54)
 f=face(406,385.35,0)
 typeface(f,'D',0,.06,10.88,2.72,2.86,'f3f3e5',.13,'en')
 group('教学楼 C座 · 中央弧厅')
 for j in range(26):
  def point(k):return (405.55+13.63*cos(k*pi/26),278.7+7.07*sin(k*pi/26))
  A,B=point(j),point(j+1)
  line(A,B,.21,.16,26.65,'344f62')
  line(A,B,.52,26.66,27.09,shell)
  for k in range(6):line(A,B,.37,.1+k*4.41,.52+k*4.41,'d4d3cb')
  block(*A,.143,.145,.16,26.88,'b5b9b2')
 hull=P([point(j) for j in range(27)])
 top(hull,27.09,'7b807f');add(hull,'教学楼 C座',27)
 for x in (387,423):
  for z in (228,244,255):
   for i in [-1,1]:rod((x,.14,z),(x+i*1.85,6.28,z),.21,'657075')
  for j in range(43):
   block(x,218.45+j,4.73,.093,6.11,6.29,'424e53',bottom=True)
  for i in (-1,1):
   block(x+i*1.47,240,.078,44.63,6.09,6.22,'b7c0c2')
