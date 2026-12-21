from siteplan import *
from surfaces import photo
from pathlib import Path
# Local facade axes run to the viewer's right and outwards
silver='aeb3b1'; frame='35424b'; pale='e9e8e4'; stone='d7d6d3'; grey='878c90'; ash='555b61'
titles=[]
def lettering(t,x,y,z,w,h,angle,c):
 titles.append([t,x,y,z,w,h,angle,'#'+c])
def face(x,z,a):
 def pt(u,d):return (x+cos(a)*u-sin(a)*d,z+sin(a)*u+cos(a)*d)
 def bar(u,d,w,b,h,H,c):
  X,Z=pt(u,d);block(X,Z,w,b,h,H,c,a,bottom=b>.3 and h>1.3)
 def panel(u,d,w,h,H,c):
  X,Z=pt(u-w*.5,d);U,V=pt(u+w*.5,d)
  quad((X,h,Z),(U,h,V),(U,H,V),(X,H,Z),c)
 def beam(u,y,v,Y,d,b,c):
  X,Z=pt(u,d);U,V=pt(v,d)
  rod((X,y,Z),(U,Y,V),b,c)
 def label(t,u,d,h,w,b,c='273846'):
  X,Z=pt(u,d);lettering(t,X,h,Z,w,b,-a,c)
 return pt,bar,panel,beam,label
def glass(f,l,r,y,H,n,m,d=0,s=.27,metal=frame,pal=None):
 pt,B,F,R,T=f
 w=(r-l)/n;h=(H-y)/m
 F((l+r)/2,d,r-l,y,H,frame)
 for j in range(m):
  b=y+j*h
  for i in range(n):
   u=l+(i+.5)*w
   F(u,d+.03,w-.086,b+.09,b+h-s,(pal or ['395567','4a6475','3c5663','496574','344f62'])[(i*9+j*3+i*j)%5])
   if (i+3*j)%6==1:
    for k in range(5):F(u,d+.04,w-.12,b+.4+k*.21,b+.43+k*.21,'84939a')
  B((l+r)/2,d+.08,r-l,.16,b+h-s,b+h-s+.085,metal)
  B((l+r)/2,d+.09,r-l,.18,b+h*.62,b+h*.62+.064,metal)
 for i in range(n+1):B(l+i*w,d+.095,.084,.19,y,H,metal)
def screen(f,u,w,b,h,d,count=8):
 pt,B,F,R,T=f
 for i in range(count):
  x=u-w*.5+w*(i+.5)/count
  F(x,d,.055,b,h,'bac1be')
  for y in np.arange(b+.36,h-.16,.83):
   F(x,d+.01,.24,y,y+.042,'c1c7c5')
   F(x+.09,d+.01,.042,y,y+.34,'c1c7c5')
def library_front():
 group('图书馆 · 前坪西立面')
 f=face(659.92,216,pi/2);pt,B,F,R,T=f
 # recessed portal and openwork screen
 B(-6.6,1.81,36,3.45,3.15,35.22,stone)
 glass(f,-24.4,11.3,10.08,30.41,25,5,3.61,.71)
 for i in range(12):
  u=-24.45+3.22*i
  B(u,4.38,.64,1.58,9.85,30.54,pale)
  if i==11:break
  B(u+1.61,4.08,2.94,.94,26.21,27.02,stone)
  for j in range(4):screen(f,u+1.61,2.54,10.13+j*4,14.04+j*4,4.96,8)
 B(-6.65,4.13,36.4,2.18,29.94,31.25,pale)
 glass(f,-24.6,11.34,31.24,34.18,26,1,4.25,.12,silver)
 for j in range(14):B(-24.6+2.76*j,4.51,.16,.51,31.1,34.4,pale)
 B(-6.8,3.58,36.85,3.41,34.1,35.56,stone)
 # taller dark glazed vertical joint, followed by set-back wing
 B(14.37,2.6,7.26,6.27,0,39.79,stone)
 glass(f,11.07,14.02,.24,39.74,3,9,5.77,.35)
 glass(f,14.14,17.77,.24,32.12,3,7,5.77,.33)
 B(26.9,-1,18.14,2.95,0,35.14,stone)
 glass(f,18,33.5,.45,29,10,6,.72,.64)
 for j in range(6):
  for k in range(9):F(18.81+k*1.64,1.14,1.48,j*4.68+1.12,j*4.68+1.19,'7d9195')
 B(27.1,2.22,18.5,3.57,29.1,30.41,stone)
 glass(f,18.05,36.24,30.4,33.33,13,1,3.15,.27,silver)
 B(27.2,2.16,18.6,3.83,33.26,35.16,stone)
 B(34.68,2.4,3.91,3.31,.01,30.1,pale)
 B(27.66,1.33,2.14,1.95,.1,29.3,stone)
 add(rect(653.9,226.7,660,234.2),'图书馆 · 竖向玻璃塔',40)
 add(rect(655.65,248.5,660,252.8),'图书馆 · 端柱',30)
 f=face(649.94,168,pi/2);pt,B,F,R,T=f
 B(0,.36,48,1.65,.06,20.24,stone)
 glass(f,-19.1,20.3,.39,18.5,26,5,1.27,.54)
 for i in range(14):
  u=-19.2+i*3.06
  B(u,1.91,.59,1.15,.22,19.1,pale)
  if i<13:
   if i<8:
    for j in range(4):screen(f,u+1.51,2.56,.99+j*3.54,4.42+j*3.54,2.28,7)
   else:B(u+1.45,2.08,.81,1.06,.41,19.2,stone)
 B(0,1.4,48.73,2.24,18.63,20.38,pale)
 add(rect(647.3,144,650,192),'图书馆 · 北翼',20)
 # side facing the auditorium
 f=face(695,254.18,0);pt,B,F,R,T=f
 B(0,0,59,1.01,5.02,35.22,stone)
 for i in range(6):
  for u in (-24,-20,18,22):F(u,.53,1.42,6+4.36*i,7.98+4.36*i,'395567')
 glass(f,-14,13,5.15,30.4,16,6,.53,.54)
 for j in range(10):
  B(-14+j*3,.91,.54,.77,5.1,31.05,pale)
 B(0,.76,57,.91,30.2,31.27,pale)
 glass(f,-14,13,31.3,34,17,1,.61,.13)
 group('图书馆 · 临湖窗格')
 f=face(728.21,216,-pi/2);pt,B,F,R,T=f
 for i in range(9):
  u=-8.47+(i+.5)*3.48
  for j in range(5):screen(f,u,2.84,3.52+j*4.31,7.56+j*4.31,.06,8)
 for j in range(9):B(-8.53+j*3.48,0,.25,.5,2.94,29.47,pale)
 for u in (-29,33.4):B(u,-1,6.86,3.55,0,35.99,stone)
 for u in (-16,27.8):
  w=14.9 if u<0 else 9.5
  glass(f,u-.47*w,u+.47*w,3,28.95,round(w/1.72),6,-1.26,.44,silver)
 for j in range(15):
  B(-23.75+j*3.69,-.25,.19,.4,30.16,34.91,pale)

 from plaza import entrance
 entrance()

def planting(x,z,l,a=0,red=False):
 block(x,z,l,1.55,.04,.38,'858782',a)
 for j in range(int(l/.52)):
  u=.52*j-l*.5+.32
  solid(Point(x+cos(a)*u,z+sin(a)*u).buffer(.77,quad_segs=2),.37,.97+.13*sin(j*4.11+x),'483231' if red else '394f2d','883440' if red else '627e3e')
