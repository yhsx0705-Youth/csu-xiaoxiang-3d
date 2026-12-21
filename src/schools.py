from siteplan import *
from surfaces import photo
def schools():
 group('外语网络楼 · 南入口')
 name='外语网络楼 · 南入口'
 for j in range(13):
  x=115+j*3.77
  for k in range(5):
   y=.24+k*4.84
   photo(name,'hallglass',(x,191.1),(x+3.773,191.1),y,y+4.84)
   block(x+1.8,191.28,3.91,.18,y+3.65,y+3.78,'495861')
   for a in [0,1.8]:block(x+a,191.26,.127,.18,y,y+4.91,'374b4d')
  if j in [0,4,6,8,10,12]:block(x,192,1.14,2.21,.1,25.6,'eae3d5')
 block(139.2,191.91,50,2.93,24.29,26.69,'e6ded1',bottom=True)
 block(162.5,192.08,3,2.5,.05,26.73,'e6ded1')
 for x in [119,126]:block(x,193,.96,3,.1,7.7,'eae2d2')
 block(122.5,193,8,3.2,7.1,8.1,'faefd9',bottom=True)
 for x in [110,141,147,153,159]:
  block(x,198,5.89,2.88,.06,.36,'b7aa95')
  for j in range(8):
   solid(Point(x-2.24+j*.64,198).buffer(.71,quad_segs=2),.36,.96+.21*cos(x+j),'45612b', '658c35')
  add(rect(x-2.94,196.5,x+2.94,199.5),'花台',1)
 add(rect(114,189.55,164,193.1),'外语网络楼 · 门厅',25)
 group('地信楼 · 红陶板与展馆')
 # East frontage of the geology building
 def q(s,d=0):return (-511.15-.129*s+d,-1008.79-.992*s-.13*d)
 for j in range(21):
  a,b=q(j*4,1),q(j*4+4,1)
  photo('地信楼 · 红陶板与展馆','redbay',a,b,10.47,21.69)
  line(q(j*4,1.18),q(j*4+.38,1.18),.48,10.4,21.94,'9b3b32')
  for h in [10.46,15.94,21.44]:
   line(a,b,.48,h,h+.45,'a03e35')
  photo('地信楼 · 红陶板与展馆','hallglass',a,b,.22,10.35)
  for h in [4.62,9.47]:line(a,b,.69,h,h+.83,'657079')
  for f in (0,2):line(q(j*4+f,1),q(j*4+f+.146,1),.27,.1,10.54,'283c40')
 for j in range(6):
  a,b=q(19+j*4,3.9),q(23+j*4,3.9)
  if j<2 or j==5:line(a,b,1.16,.1,10.47,'687986')
  line(a,b,1.16,8.52,10.6,'748591')
  for h in (2,4,6,8,10):
   if j<2 or j==5:line(q(19+j*4,4.49),q(23+j*4,4.49),.07,h,h+.052,'485565')
 for j in (19,43):line(q(j),q(j,4.45),.58,.11,10.64,'596b78')
 for j in (27,39):line(q(j,1.),q(j,4.36),.17,.11,8.52,'5c707e')
 add(P([q(19),q(43),q(43,4.55),q(19,4.55)]),'地信楼 · 入口',10)
 for j in [2,6,10,14,47,51,55,59,63,67,71,75,79]:
  line(q(j,2.11),q(j+3.85,2.11),1.44,.05,1.15,'507043')
 group('院楼 · 近景绿化与铺装')
 for x,z,u,v in [(853,604,858,604),(874,605,890,605),(559,520,571,520),(589,523,598,523),(240,210,229,210),(260,210,277,210),(785,489,798,483),(816,475,835,468),(903,452,925,444),(847,326,842,311),(343,530,343,537),(342,498,342,508),(-491,-702,-490,-708),(-548,-915,-548,-902),(-549,-936,-550,-946)]:
  l=L([(x,z),(u,v)])
  if l.intersects(road) or any(l.intersects(g) for g in avoid):continue
  line((x,z),(u,v),1.36,.0,.42,'b7aa95')
  add(l.buffer(.73,cap_style='flat'),'院楼花台',.95)
  for j in range(int(l.length/.68)):
   pt=l.interpolate(j*.68+.25)
   solid(pt.buffer(.59,quad_segs=2),.41,1.04+.17*sin(j+x),'466735','678a41')
