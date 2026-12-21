from siteplan import *
def decorate():
 group('中轴 · 树池与休憩区')
 for x in range(312,534,11):
  if 377<x<435:continue
  for z in (237.7,):
   block(x,z,8.3,4.8,.06,.65,'b2aa9b',cap='84ae5f')
   dots.append([x,z,round(rng.uniform(6.6,8.7),1),3,rng.choice([0,1,2]),0])
 for x in range(552,603,12):
  for z in (172,114):dots.append([x,z,8,3.05,rng.randrange(5),0])
 for z in range(160,267,12):
  if z in (208,220,232):continue
  for x in [608,630]:
   if not lake.contains(Point(x,z)):dots.append([x,z,7.5,3.2,rng.randrange(4),0])
 for x in range(540,610,10):
  for z in [185,197]:
   block(x,z,3.3,.84,.5,.71,'a97646')
   for u in [-1.3,1.3]:block(x+u,z,.13,.68,.02,.55,'3f4646')
   block(x,z+.4,3.2,.14,.68,1.42,'ae815a')
 group('风景园林 · 环湖草坡')
 for x,z,w,d,h in [(509,390,23,11,3.75),(481,407,18,9,2.1),(537,361,11,18,3.2),(340,389,14,7,2.4)]:
  for j in range(8):
   def p(i,k):
    a=i*pi/12;r=cos(k*pi/16)
    return (x+w*r*cos(a),h*sin(k*pi/16)-.1,z+d*r*sin(a))
   for i in range(24):quad(p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j),'94b967')
 group('教学楼 · 遮阳构架')
 for x in (331,344,358,371,383,430,443,457,471,485,498):
  for z in [218.7,278.6]:
   block(x,z,.58,1.7,1,26.7,'e6ded1')
   for u in [-3,0,3]:
    block(x+u,z,.19,1.16,4.4,23,'d3d4c6')
 for x in (323,447):
  for j in range(38):
   X=x+j*1.68
   rod((X,22.9,220.7),(X,26.8,222.2),.48,'eae3d5')
  block(x+31,221.7,64,2,26.6,27.08,'d5cfc1')
 group('环湖 · 步道')
 rav=lake.buffer(6,quad_segs=2).boundary.intersection(rect(45,295,396,440))
 trail=rav.buffer(1.55).intersection(land).difference(union(avoid+[road.buffer(1.3)]))
 top(trail,.12,'ce896b')
 for x in [250,561,791]:
  for z in [237]:
   if lake.contains(Point(x,z)):continue
   for v in range(-4,5):block(x-1,z+v*1.6,2.9,.72,.22,.27,'fdf8e4')

