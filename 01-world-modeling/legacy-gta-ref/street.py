from siteplan import *
from surfaces import photo
stone='e4d7bf';white='faefd9';steel='576267';bronze='584a3e'
def district():
 zone=ground.buffer(185,quad_segs=3).simplify(3).intersection(rect(-815,-1356,1370,826))
 zone=zone.union(P(zone.exterior)).buffer(0)
 zone=P(zone.exterior);outer=zone.difference(ground)
 group('周边街区 · 街道')
 solid(outer,-9.9,-.09,'a1a68e','9baf88')
 roads2=[];count=0
 for i,t,p in ways:
  if 'highway' not in t:continue
  l=L(p);h=t['highway']
  if not l.intersects(outer):continue
  w={'primary':10,'secondary':10,'tertiary':7,'service':4,'path':2,'footway':2}.get(h,5)
  roads2.append(l.buffer(w/2,quad_segs=2))
 g=union(roads2).intersection(outer).simplify(.6)
 top(g.buffer(1.4,quad_segs=2).intersection(outer),-.04,'d0cdba')
 top(g,-.02,'777f82')
 occupied=[]
 for i,t,p in ways:
  if 'building' not in t or int(i) not in raw:continue
  f=raw[int(i)].simplify(1.3)
  if not outer.contains(f) or f.area<106 or any(a.overlaps(f) and a.intersection(f).area>f.area*.55 for a in occupied):continue
  count+=1
  occupied.append(f);x,z=center(p)
  group('周边街区 · '+str(int(x//460))+' / '+str(int(z//460)))
  n=min(13,int(t.get('building:levels',rng.choice([4,5,6,7]))))
  h=3.3*n
  add(f,'周边建筑',h)
  tint=rng.choice(['a7a69a','c9c1ac','bfb09b','b4b7ad','b5ad9b','dad4c9'])
  solid(f,-.15,h,tint,rng.choice(['a7a9a4','a7a598','999d9e']))
  for (x,z),(u,v) in edges(f):
   d=hypot(x-u,z-v)
   if d<9:continue
   X=(u-x)/d;Z=(v-z)/d
   for j in range(n):
    y=j*3.3+1
    a=x+X*1.2+Z*.06;b=z+Z*1.2-X*.06;c=u-X*1.2+Z*.06;e=v-Z*1.2-X*.06
    quad((a,y,b),(a,y+1.6,b),(c,y+1.6,e),(c,y,e),'76888c')
   for j in np.arange(4,d-1,4):
    a=x+X*j+Z*.11;b=z+Z*j-X*.11
    quad((a,y-h,b),(a,h,b),(a+X*.75,h,b+Z*.75),(a+X*.75,y-h,b+Z*.75),tint)
 openArea=outer.difference(union(occupied+[g]).buffer(3))
 s.prepare(openArea)
 for i in range(6500):
  x=rng.uniform(-820,1370);z=rng.uniform(-1350,820)
  if s.contains_xy(openArea,x,z):dots.append([round(x,1),round(z,1),rng.randrange(6,12),rng.randrange(3,5),rng.randrange(5),0])
 print('extended area',zone.area,'urban buildings',count)
 return zone
def landmarks():
 # The east elevation is read from the bridge, looking west. Right on the image is north.
 g='图书馆 · 东立面'
 photo(g,'libraryEast',(725.96,241),(725.96,225),3,28.8)
 group(g)
 photo(g,'bay',(725.95,193.4),(725.95,186.5),3,29)
 photo(g,'libfrieze',(726,241),(726,186.5),30,34.1)
 group(g)
 for z in (247,182.6):block(726,z,5.2,8,.1,36.1,stone)
 for z in np.linspace(224.5,193.2,10):block(727,z,2.25,.64,2,29.6,white)
 for z in (224.8,193):block(726.6,z,3.42,1.58,.1,31,stone)
 for z in np.arange(188,241,3.2):block(726.9,z,1.42,.23,29.4,34.65,white)
 for h in (2.7,29.2,34.8):block(726.4,214.5,4.35,62,h,h+.75,stone,bottom=True)
 for y in np.arange(4,28,4.1):
  block(726.15,233,.25,16,y,y+.18,steel)
  for z in range(226,241,2):block(726.14,z,.19,.11,y,y+4.1,'929480')
 g='教学楼 A座 · 北立面'
 photo(g,'mainhall',(426.3,110.36),(380.5,110.36),.26,17.95)
 for x in np.linspace(380.8,426,11):block(x,110.06,.38,.64,.15,18.25,'e0d9ce')
 for y in (11.25,16.3,17.83):block(403.4,110.09,46.6,.9,y,y+.35,'e0d9ce')
 block(403.4,108.42,11.4,4,.0+4.04,4.3,steel,bottom=True)
 for x in (398.6,408.2):block(x,107.3,.28,.32,.05,4.24,steel)
 for x in (397.4,409.4):block(x,109.5,.6,1.4,.12,11.88,white)
 for i in range(5):block(403.4,104+i*.58,13,.62,.03,.23+i*.115,'efe2ce')

 for x in (387,423):
  for X in [x-2.4,x+2.4]:
   for z in range(219,262,4):
    rod((X,6.7,z),(X,10.6,z+2),.145,steel);rod((X,10.6,z+2),(X,6.7,z+4),.145,steel)
   for y in [7,7.3,7.6,7.91,10.44]:block(X,240,.095,44,y,y+.085,steel)
 for z in (261,279):
  for x in [317,337,357,437,457,477]:
   if z==279:photo('教学楼 C座 · 格栅','wing',(x,z),(x+20,z),5,21.25)
def bike(x,z,c):
 def p(u,h):return (x+u,h+.17,z)
 for a in [-.56,.56]:
  for i in range(14):
   def q(i):return p(a+.34*cos(i*pi/7),.36+.34*sin(i*pi/7))
   rod(q(i),q(i+1),.045,'262c2d')
   if i%2==0:rod(p(a,.36),q(i),.013,'8b9998')
 for a,b in [((-.56,.36),(-.24,.79)),((-.56,.36),(.02,.32)),((-.24,.79),(.38,.78)),((.02,.32),(.38,.78)),((.02,.32),(-.29,.93)),((.56,.36),(.32,1.03))]:rod(p(*a),p(*b),.055,c)
 block(x-.29,z,.26,.17,1.08,1.16,'3b3630');block(x+.32,z,.06,.56,1.18,1.24,steel)
 block(x+.57,z,.29,.33,.87,1.12,'435055')
def furnishings():
 group('图书馆 · 单车与座椅')
 for x,z,n in [(600,179,6),(570,222,4),(546,207,7),(432,294,11),(485,425,5)]:
  for i in range(n):bike(x+rng.uniform(-.25,.25),z+i*.81,rng.choice(['dba432','4caba5','4982ae','e8ad2a']))
 for x,z in [(603,197),(603,229),(630,245),(633,182),(540,378),(556,366),(528,391),(390,101),(454,233.1),(380,258.4),(422,402),(463,410),(783,181)]:
  for k in range(6):block(x,z+k*.1,2.8,.085,.59,.68,'b4794c')
  for k in range(4):block(x,z+.55,2.8,.075,.82+k*.124,.912+k*.124,'a56c42')
  for i in [-1,1]:
   block(x+i,z+.25,.11,.51,.08,.59,'384a4c')
   block(x+i,z+.55,.095,.1,.1,1.29,'3b494b')
   block(x+i,z+.27,.095,.63,.88,.95,'3b494b')
  block(x+2.1,z,.68,.5,.16,1.15,'3e5250')
  for i in range(6):block(x+1.81+i*.109,z+.26,.074,.08,.26,1.01,'956b44')
  block(x+2.1,z,.75,.57,1.28,1.36,'55625d')
 for x,z,ang in [(628,198,-pi/2),(628,235,-pi/2),(607,187,-pi/2),(414,104,pi),(393,239,0),(418,251,pi),(779,204,pi/2),(564,378,0),(440,403,0)]:
  block(x,z,1.08,.29,.12,3.28,'184953',-ang)
  block(x,z,1.12,.33,3.23,3.33,'bd9c63',-ang)
  block(x,z,1.29,.49,.01,.35,'b7aa95',-ang)
 for x,z in [(616,233),(616,199),(533,239),(438,230),(427,248),(383,239)]:
  for i in range(-3,4):
   X=x+i*.69
   block(X,z,.15,.15,.21,1.08,'61696c')
   block(X,z,.164,.164,.86,.96,'f6c463')
 for z in [201,232]:
  for j in range(9):block(621+(z-197)*.02,z-2.6+j*.65,12,.36,.213,.241,'eceae0')
 for z in (194,238):
  for j in range(2):
   block(638,z+1.2*j,12,.16,.16,.22,'a49781')
 for i in range(0,16):
  x=639+i
  for z in [195,239]:
   block(x,z,.94,3.62,.55,.97+.18*sin(i),'55854d')
 for x,z in [(421,98),(392,101),(780,209),(598,205),(628,238),(613,189),(645,251),(733,218),(765,197)]:
  for k in range(3):
   block(x+k*.6,z,.53,.54,.2,.83,'986e56')
   block(x+k*.6,z,.63,.65,.82,.92,'c7a185')
   block(x+k*.6,z,.55,.52,.93,1.09,'719451')
def generate():
 from precision import construct
 landmarks();furnishings();construct()
 zone=district()
 willows=[(570,378,6.5),(584,369,5.6),(609,343,7.4),(555,401,6.7),(544,411,6),(530,425,7.1),(581,327,6.1),(734,283,8.2),(750,256,9.7),(764,247,7.1),(779,222,8),(746,175,8.3),(866,225,8.1),(895,218,6.9),(838,243,8.1)]
 willows=[(x,z,h) for x,z,h in willows if land.contains(Point(x,z))]
 for x,z,h in willows:add(Point(x,z).buffer(.37,quad_segs=3),'垂柳',h)
 banks=[]
 r=random.Random(622)
 for ring in parts(lake.buffer(.66)):
  path=ring.exterior
  for u in np.arange(0,path.length,.73):
   p=path.interpolate(u)
   east=(405<p.x<925 and 118<p.y<475) and not (650<p.x<733 and 290<p.y<323)
   north=-310<p.x<5 and -585<p.y<-250
   if not (east or north) or cut.distance(p)<.3:continue
   if east and p.x>800 and r.random()<.66:continue
   if north and r.random()<.62:continue
   if r.random()<.88:banks.append([round(p.x,2),round(p.y,2)])
 landscape()
 d=json.loads(Path('src/area.json').read_text(encoding='utf8'))
 d['trees']=[p for p in d['trees'] if not (350<p[0]<416 and 27<p[1]<58 or 487<p[0]<559 and 599<p[1]<652 or 1220<p[0]<1363 and 61<p[1]<105 or 1053<p[0]<1189 and 98<p[1]<157 and p[2]<7.81 or 802<p[0]<843 and 316<p[1]<362 and p[2]>6.3 or 900<p[0]<951 and 413<p[1]<445 and p[2]>8.1 or 558<p[0]<605 and 494<p[1]<526 or 788<p[0]<833 and 581<p[1]<596 or 800<p[0]<823 and 574<p[1]<604 and p[2]>7 or 200<p[0]<220 and 274<p[1]<330)]
 from perimeter import perimeter
 perimeter(d)
 from avenue import finish
 finish(d)
 d['banks']=banks;d['willows']=willows;d['zone']=outline(zone);d['spans']=spans
 d['bridges'] += [outline(strip(b).buffer(.24)) for b in spans]
 Path('src/area.json').write_text(json.dumps(d,ensure_ascii=False,separators=(',',':')),encoding='utf8')



