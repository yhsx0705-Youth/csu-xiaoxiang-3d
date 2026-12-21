from architecture import *
from inscriptions import typeface

def north_one(data):
 name='北一门 · 靳江路';group(name)
 angle=pi-.16
 f=face(1038.42,13.65,angle);pt,B,F,R,T=f
 def obstacle(u,d,w,b,H):
  add(P([pt(u+i*w/2,d+j*b/2) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]),name,H)
 trim='46545b';pale='e2ded4';grey='b3ada4';glass='395567'
 # The two lanes meet Jinjiang Road on a skew, the gate follows the boundary.
 B(0,-.45,30,9.6,.04,.179,'c8c6bd')
 B(0,12,63,14.1,-.15,.227,'939797')
 B(0,17.1,64,.14,.229,.237,'edc772')
 for j in range(10):B((j-4.5)*6.6,11.87,3.28,.105,.229,.238,'edeae2')
 block(1038.48,13.1,11.5,29.32,.17,.26,'939797',.046)
 for j in (-1,1):
  for k in range(6):
   a=j*(5.85+k*.78);B(a,.12,.022,8.64,.179,.184,'8c8f8e')
  for k in range(8):B(j*8,.25+(k-4)*1.04,4.38,.027,.179,.184,'8c8f8e')
  for d in [-7.59,-6.92,5,5.67]:
   B(j*3,d,4.66,.116,.267,.275,'eff1ed')
 for j in range(9):
  block(1034.28+j*1.07,24.9,.54,2.86,.261,.267,'efefe5',.046)
 for u in [-5.47,5.47]:
  block(1038.43+u,16.3,.1,18.4,.26,.275,'edede3',.046)
 block(1038.42,14.1,1.25,9.72,.25,.45,'bdb9b1',.046)
 block(1038.42,14.1,1.05,9.39,.45,.54,'506d3c',.046)
 obstacle(0,-.3,1.21,9,.55)
 for j in range(3):
  B(0,-.4+1.71*j,.135,.135,.54,1.38,trim)
  B(0,-.4+1.71*j,.16,.16,1.17,1.26,'f4c861')
 # Low guard room with sliding windows, overhanging fascia and a stone base.
 u=-9.42
 B(u,-1.3,4.62,3.67,.15,3.48,'d4d1c9')
 B(u,-1.29,4.8,3.8,.19,.66,'827c73')
 B(u,-1.3,4.97,3.9,1,1.16,grey)
 B(u,-1.3,4.68,3.71,1.16,2.94,glass)
 for k in [-1,1]:
  B(u+2.16*k,-1.3,.26,3.8,.59,3.39,pale)
  for d in (-2.59,-1.62,-.63,.35):B(u+2.34*k,d,.11,.067,1.13,2.96,trim)
  for y in (1.2,2.47,2.91):B(u+2.34*k,-1.3,.098,3.7,y,y+.06,trim)
 for j in range(5):B(u-2+j,.591,.077,.077,1.13,2.97,trim)
 for y in (1.2,2.47,2.91):B(u,.59,4.11,.081,y,y+.06,trim)
 for j in range(4):F(u-1.5+j,.58,.91,2.56,2.87,'688490')
 B(u,-.86,5.62,5.03,3.21,3.36,trim)
 B(u,-.86,5.75,5.08,3.36,3.88,pale)
 B(u,-.86,5.88,5.21,3.88,3.98,'767975')
 B(u,-.86,5.47,4.82,3.98,4.02,'9a9c9a')
 typeface(f,'北一门',u,1.704,3.63,1.45,.4,'293b46',.04)
 obstacle(u,-1.3,4.9,3.82,4)
 # Separate the pedestrian opening from the folded vehicle gate.
 for side in [-1,1]:
  for k in range(8):
   a=side*(6.56-k*.183)
   B(a,0,.061,.29,.2,1.51,'c5c9c9')
   for y,Y in [(.34,1.33),(1.33,.34)]:R(a,y,a-side*.18,Y,.156,.037,'839093')
   B(a,.15,.069,.05,1.39,1.46,'d6b264')
  B(5.08*side,0,.25,.42,.26,1.36,trim)
  obstacle(5.93*side,0,1.95,.65,1.52)
  for k in range(3):
   a=side*(7.23+1.22*k)
   B(a,2.85,.107,.11,.17,.92,'757b7e')
   B(a,2.85,.116,.12,.76,.83,'f7d07a')
   obstacle(a,2.85,.33,.33,.9)
 for u in (-15.68,-12.1,10.1,17.86):
  B(u,0,.59,.66,.04,2.39,'b6ada2')
  B(u,0,.69,.75,2.39,2.51,pale)
  B(u,0,.49,.54,2.51,2.64,trim)
  obstacle(u,0,.72,.78,2.65)
 B(14,0,7.61,.57,.06,2.08,'c7bcad')
 B(14,0,7.68,.69,2.08,2.18,pale)
 B(14,0,7.67,.75,.11,.47,'766d67')
 for i in range(7):F(11+i,.292,.013,.47,2.08,'a19991')
 for y in [.93,1.5]:F(14,.296,7.58,y,y+.017,'a19991')
 typeface(f,'中南大学',14,.31,1.47,5.3,1.04,'812b21',.089,'kai')
 typeface(f,'CENTRAL SOUTH UNIVERSITY',14,.31,.76,5.25,.235,'524c46',.043,'en')
 obstacle(14,0,7.8,.9,2.18)
 for sign in [-1,1]:
  for j in range(11):
   a=sign*(18.5+j*1.32)
   B(a,.72,1.38,.88,0,.73+.105*sin(j*5),'465f39')
   B(a,.72,1.3,.86,.73+.105*sin(j*5),.84+.105*sin(j*5),'668143')
 for j in range(25):
  B(-12.34-j*.22,0,.048,.08,.16,1.85,trim)
 for y in [.48,1.61]:B(-15,0,5.8,.082,y,y+.087,trim)
 data['trees']=[p for p in data['trees'] if not(1019<p[0]<1057 and p[1]<26 or 1026<p[0]<1049 and 26<p[1]<99)]
 group('北一门 · 海棠道')
 rand=random.Random(183)
 for sign in [-1,1]:
  for j,z in enumerate((23,28,43,49,55,61,67,73,79,85,91)):
   x=1037.4+sign*8.55+(.9 if j<2 else 0)
   h=4.6+rand.random()*1.25;r=h*.41
   data['trees'].append([x,z,h,r,1,0])
   for k in range(38):
    a=rand.random()*pi*2;b=rand.uniform(-.31,1.15)
    X=x+r*.96*cos(a)*cos(b);Z=z+r*.96*sin(a)*cos(b);Y=h*(.686+.27*sin(b))
    c=rand.choice(['efc4c3','fbded6','d99997','deadae'])
    for m in range(3):
     q=rand.random()*.16+.065
     quad((X-q,Y,Z),(X,Y-q,Z+q),(X+q,Y,Z),(X,Y+q,Z-q),c)
     X+=q;Z+=q*.6;Y+=q*.7
 for j in range(3):
  if j==0:
   for k in range(3):F(-10.78+k*.067,.625,.033,1.25,2.38,'96a7ad')
   F(-8.31,.618,.93,1.46,2.11,'dfdecf')
   F(-8.31,.626,.82,1.893,2.027,'314f75')
  F(-8.31,.626,.67,1.56+j*.103,1.584+j*.103,'81949b')
 data['blocks']=buildings

def perimeter(data):
 north_one(data)
 boundary=L(site.exterior.coords).simplify(.45)
 # Allow road crossings. Keep long runs beside parallel streets.
 breaks=[rect(1020.7,7,1056.1,23),rect(334,42,401,59),rect(480,600,560,620),rect(1324,17,1350,154)]
 for part in s.get_parts(boundary.intersection(road.buffer(.83))):
  if part.length<28:breaks.append(part.buffer(.35))
 for part in s.get_parts(boundary.intersection(walk.buffer(.35))):
  if part.length<7:breaks.append(part.buffer(.19))
 sections=list(s.get_parts(boundary.difference(union(breaks))))
 sections.extend([L([(1300,18.8),(1339.8,17.05)]),L([(1300,151.2),(1336,154)])])
 sections.extend([L([(480,608.57),(480,606.87)]),L([(560,606.87),(560,611.3)])])
 fence=[];iron='34423f'
 for l in sections:
  for (x,z),(X,Z) in zip(l.coords,list(l.coords)[1:]):
   w=hypot(X-x,Z-z)
   if w<.1:continue
   group('校园围栏 · '+str(int((X+x)//420))+' / '+str(int((Z+z)//420)))
   fence.append([round(q,3) for q in [x,z,X,Z]])
   a=math.atan2(Z-z,X-x);n=max(1,round(w/2.72))
   pt,B,F,R,T=face(x,z,a)
   B(w/2,0,w,.31,-.12,.36,'877f73')
   B(w/2,0,w,.37,.36,.44,'b7b1a5')
   for h in (.56,1.58,1.77):B(w/2,0,w,.074,h,h+.057,iron)
   for j in range(n+1):
    u=w*j/n
    if j%4==0 or j==n:
     B(u,0,.37,.4,-.04,2.03,'b7aa99')
     B(u,0,.45,.49,2.03,2.14,'d1ccc0')
     B(u,0,.4,.43,2.14,2.18,'787675')
    else:B(u,0,.1,.113,.37,1.98,iron)
    if j==n:continue
    for k in range(1,14):
     q=u+w/n*k/14
     F(q,0,.039,.42,1.91,iron)
     if w/n>1.7 and (x>950 and z<30 or 350<x<580):
      X1,Z1=pt(q,-.019);X2,Z2=pt(q,.019)
      quad((X1,.44,Z1),(X2,.44,Z2),(X2,1.91,Z2),(X1,1.91,Z1),iron)
 data['fences']=fence
 print('fence segments',len(fence),'metres',round(sum(hypot(a-c,b-d) for a,b,c,d in fence)))
