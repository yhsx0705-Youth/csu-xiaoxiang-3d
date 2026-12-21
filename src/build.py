import sys

from siteplan import *
stone='e4d7bf';cream='faefd9';skirt='b7aa95';roof='c4c4b9';glass='466678';ink='324e5b'
def facade(g,levels,h,base=0,style=0,tint=stone,details=True):
 solid(g,base,h,tint,roof)
 lip=g.buffer(.48,join_style='mitre',mitre_limit=1.4)
 solid(lip,h,h+.57,cream,'e4e1d5')
 top(g.buffer(-.62),h+.62,'c3c3b7')
 wall(g.buffer(.18,join_style='mitre'),base,base+1.15,skirt)
 dy=(h-base)/levels
 for (x,z),(u,v) in edges(g.simplify(.38)):
  d=hypot(u-x,v-z)
  if d<3.8:continue
  a=math.atan2(v-z,u-x);U=cos(a);Z=sin(a)
  def F(i,y,w,height,depth,c,push=.06,box=False):
   X=x+U*i+Z*push;Y=z+Z*i-U*push
   if box:block(X,Y,w,depth,y,y+height,c,a)
   else:
    l=X-U*w/2;b=Y-Z*w/2;r=X+U*w/2;t=Y+Z*w/2
    quad((l,y,b),(l,y+height,b),(r,y+height,t),(r,y,t),c)
  n=max(1,round((d-1.4)/(4.4 if style!=2 else 5.3)))
  bay=(d-1.4)/n
  for j in range(levels):
   y=base+j*dy
   F(d/2,y+dy*.19,d-1,dy*.68,0,'333f46',.09)
   if details:
    F(d/2,y+dy*.82,d-.51,.105,.39,'818282',.16,True)
    F(d/2,y+dy*.71,d-.49,.12,0,'35454b',.16)
   if details:F(d/2,y+dy*.16,d-.52,.2,.47,cream,.14,True)
   for i in range(n):
    m=.7+bay*(i+.5)
    c=rng.choice(['507284','5d8090','638796','547589','6b8993'])
    if tint in ['c4ad96','ded7c9','cdccc8','dfdeda','dddcd8','e1e3e2','c7cbca','d3d2ce','d5d7d5','c8cccb']:
     F(m,y+dy*.23,bay-.24,dy*.56,0,['395567','4a6475','3c5663','496574','344f62'][(i*7+j*3+i*j)%5],.15)
     if tint in ['ded7c9','e1e3e2','dfdeda','c4ad96']:
      F(m,y+dy*.18,bay*.22,dy*.69,.37,tint,.26,True)
     if j>0 and (i+j)%5==0:
      F(m+.22*bay,y+dy*.23,bay*.33,dy*.26,0,'888a87',.18)
     if j>0 and details:
      for k0 in range(3):F(m,y+dy*.23+.11*k0,bay-.21,.042,0,'b0b6b3',.36)
    else:F(m,y+dy*.23,bay-.24,dy*.56,0,c,.15)
    F(m,y+dy*.25,.10,dy*.56,0,'c1c5ba',.2)
    if details and base==0 and j<4:
     F(m,y+dy*.62,bay-.22,.071,0,'67777b',.204)
     for a0 in (-.255,.255):F(m+a0*bay,y+dy*.23,.056,dy*.56,0,'9aabae',.218)
    if style==2:F(m,y+dy*.73,bay-.17,.1,0,'bdc7be',.21)
   if j==0 and d>18:
    F(d/2,.12,5.32,3.55,0,'354e56',.71)
    for j0 in range(5):
     F(d/2+(j0-2)*1.28,.12,.092,3.56,.126,'354346',.82,True)
    for j0 in (-1,1):
     F(d/2+j0*.144,1.01,.047,1.12,.076,'c8b99f',.89,True)
    for y0 in (.25,2.89,3.53):F(d/2,y0,5.37,.088,.102,'586265',.83,True)
    F(d/2,3.78,6.3,.35,2.1,cream,.82,True)
  for i in range(n+1):
   w=.36 if style==0 else .82 if style==1 else 1.15
   F(.7+bay*i,base+.45,w,h-base-.48,.52,tint,.22,details)
  if style==2 and d>10:
   for i in range(n*2):
    F(.7+bay*(i+.5)*.5,h-dy*.93,.2,dy*.87,0,cream,.38)
  if d>24 and details:
   for i in range(1,n,3):
    X=x+U*(.7+bay*i)-Z*1.9;Y=z+Z*(.7+bay*i)+U*1.9
    if g.contains(Point(X,Y)):block(X,Y,2.75,1.7,h+.58,h+1.45,'9d9e96',a,'ece8da')
def office():
 for i,t,p in ways:
  if 'building' not in t or not site.contains(Point(*center(p))):continue
  k=int(i)
  if k in [983556518,272333087,381902395,1304083515,1253896187,1253896188,1253865411,1546451604]:continue
  g=raw[k].simplify(.22)
  name=t.get('name','附属楼 '+str(k)[-4:])
  if name in ('A座','B座','C座'):name='教学楼 '+name
  if k in [983556518,1253865410]:name='体育馆' if k==983556518 else '游泳馆'
  if k in [1051625137,1051625138]:name='信息楼 · '+name
  n=int(t.get('building:levels',6 if g.area>1700 else 3 if g.area>600 else 1))
  n={1253865410:3,983556518:4,601681750:4,1029393708:5,382863583:5,382863604:5,382873103:5,1051625136:4,1546451604:5,1051625137:6,1051625138:6,1026484199:6}.get(k,n)
  group(name)
  h=n*4.25+.75
  if k in [983556518,1253865410]:h=22 if k==983556518 else 16
  if k==382796822:g=g.difference(rect(334,188,384,202)).difference(rect(425,187,494,202))
  if k==382786880:g=g.difference(rect(364,123,396,141)).difference(rect(427,128,477,141))
  if k==1546451604:g=g.difference(rect(233,280,261,309))
  if k==382863583:
   g=g.difference(rect(857,310,890,324));h=14.17;n=4
  if k in (1257104114,1257104115):
   name='商学院 · '+('裙楼' if k==1257104114 else '江湾楼主楼');group(name)
  if k==1257104114:h=12.61
  if k==1257104115:h=35.89
  style=2 if k in [382796822,382786880,382796818] else rng.randrange(2)
  tint=rng.choice([stone,'ded4c3','d9cdb6','e8daca','eae2d2'])
  if k in [660915680,1029393708]:tint='a44432'
  if k==382786879:tint='e2e2dc'
  colors={382863583:'c5bdb0',382873097:'ded7c9',382863581:'cdccc8',381902403:'d3d2ce',381902397:'c8cccb',1026484199:'d5d7d5',1051625137:'dfdeda',1051625138:'dddcd8',1257104115:'e9e8e4',1257104114:'d7d6d3',382796818:'d3d8da',382796822:'d3d8da',382786880:'e2dfd9',660915679:'bcbdb8',601681750:'d1cac1'}
  tint=colors.get(k,tint)
  if k in colors:style=0 if k in [381902403,382863581,1026484199] else 1
  if name=="数学与统计学院":g=g.difference(rect(820,580,842,598))
  if name=="村落研究中心":
   from historyhall import museum
   museum();continue
  facade(g,n,h,style=style,tint=tint,details=g.area>2200)
  add(g,name,h)
  if k==1253865410:
   for j in range(-26,30,7):block(-197-.34*j,-360+.94*j,36,3.5,16.65,17.2,'8399a3',-.36)
 group('教学区 · 玻璃连廊')
 for x in (387,423):
  for a,b in [(214,265),(278,310)]:
   block(x,(a+b)/2,4.6,b-a,6.2,6.86,skirt,bottom=True)
   block(x,(a+b)/2,4.4,b-a,6.86,10.47,'759caa')
   block(x,(a+b)/2,4.85,b-a,10.47,10.8,ink)
   for z in range(a,b,4):
    for X in (x-2.23,x+2.23):block(X,z,.2,.24,6.38,10.8,'344f5b')
   for z in range(a+8,b,16):block(x,z,.63,.63,.1,6.2,skirt)
def library():
 name='潇湘校区图书馆';group(name)
 for g,n,h in [(rect(650,144,690,190),4,19),(rect(660,182,724,254),7,34.5)]:
  facade(g,n,h,style=1,tint='e5d4bc');add(g,name,h)
  x,z,X,Z=g.bounds
  for ax in [x,X]:
   for az in [z,Z]:block(ax,az,2.25,2.25,.2,h+.65,stone)
  wall(g.buffer(.69,join_style='mitre'),h-1.1,h+.6,stone)
  wall(g.buffer(.75,join_style='mitre'),h-.98,h-.76,skirt)
 for z in range(185,254,4):
  block(725.1,z,1.5,1,2.9,29,'f8e7cf')
 for z in (198,235):block(695,z,37,12,35,36.8,'a69989',cap='ede4d4')
 block(694,216,31,16,35,37,'69878a')
 for x in range(679,711,3):block(x,216,.24,16,37,37.32,cream)
 for z in [208,212,216,220,224]:block(694,z,31,.24,37,37.32,cream)
 block(706,244,9,11,35,40,stone)
 for k in range(4):
  x=550+15*k
  for z in [153,212]:block(x,z,12,6,.1,.65,skirt,cap='79aa55')
from lecture import fan
from sports import stadium
from gates import gates
from faculties import departments,library_front
office();library();fan();stadium();gates()
library_front();departments()
from venues import canteen as build_canteen, shops as build_shops
build_canteen();build_shops()
from details import decorate
decorate()
from street import generate
from surfaces import saveV2
from polish import fine
fine();generate();saveV2()
from architecture import titles as _titles
Path('src/titles.json').write_text(json.dumps(_titles,ensure_ascii=False),'utf8')
