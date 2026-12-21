from siteplan import *
def vehicles():
 park=[];rnd=random.Random(283)
 def row(x,z,count,dx,dz,a,car=False,y=.077):
  for j in range(count):
   X=x+dx*j;Z=z+dz*j
   if road.distance(Point(X,Z))<(.56 if not car else 2.34) or lake.distance(Point(X,Z))<1 or any(abs(X-a)<.62 and abs(Z-b)<.92 for a,b,*k in dots):continue
   if any(g.distance(Point(X,Z))<(.98 if not car else 2.4) for g in avoid):continue
   if car and not (1075<X<1159 and -6<Z<0):
    group('停车场 · 标线')
    block(X+1.25*cos(a),Z+1.25*sin(a),.085,5.23,y,y+.009,'efede4',a)
    block(X+2.59*sin(a),Z-2.59*cos(a),2.55,.082,y,y+.009,'efede4',a)
   if rnd.random()<(0.17 if car else .105):continue
   A=a+rnd.uniform(-.033,.033)*(1 if car else 6)
   if car and rnd.random()<.25:A+=pi
   park.append([int(car),round(X+rnd.uniform(-.08,.08),2),round(Z+rnd.uniform(-.12,.12),2),round(A,3),rnd.randrange(8),y+.014])
 for i,(x,z,u,v) in enumerate(parking):
  group('停车场 · 分区铺装')
  top(rect(x,z,u,v).difference(road).intersection(land),.076,'939797' if i>3 else 'eddbbe')
 for a in [(700,110,12),(700,126,12),(700,137,12),(508,111,8),(508,126,8),(508,139,8),(154,75,17),(154,96,17),(125,220,10),(84,104,10),(218,100,27),(218,114,27),(680,573,21),(680,593,21),(1080,-3,43),(1080,10,43)]:
  row(*a,2.63,0,0,True)
 for x in [-185,-166]:row(x,-301,16,0,2.65,pi/2,True)
 for x,z,n in [(788,464,21),(239,422.7,21),(239,425.4,21),(563,204.35,22),(421,69,43),(421,76,43),(156,208,35),(571,74,54),(571,80.5,54),(333,222.4,39),(444,222.4,42),(326,254.1,48),(442,254.1,55),(421,96,19),(374,96,15),(540,251.7,33),(585,251.7,24),(630,250,32),(547,174,48),(-144,-254,12),(-101,-254,14),(-169,-245,16),(213,211,31),(562,515,24),(621,515,22),(152,413,21),(415,395,20),(381,395,19)]:
  row(x,z,n,.88,0,pi if z in (76,80.5,255,96,395,515) else 0,False,.18 if z==251.7 else .18 if z==204.35 else .078)
 for x,z,n in [(-496,-1056,11),(-493,-1029,13),(337,472,17),(637,179,14),(644,179,14),(624.4,159,30),(624.4,238,14),(611,174,21),(662.75,267,22),(665,267,23),(530,165,47),(535,166,47),(-156,-303,54),(-152,-303,54),(811,335,22)]:
  row(x,z,n,0,.88,pi/2,False,.078)
 for x,z,n in [(624.55,219.85,4),(624.48,231.3,6),(635.31,224.1,14),(637.9,227.9,11),(641.2,228,10),(632.78,194.42,9)]:
  row(x,z,n,0,.89,pi/2,False,.19 if x<637 else .14)
 # Remove the old overflow bays across the north boundary first.
 drop={i for i,(car,x,z,*_) in enumerate(park) if car and 1075<x<1159 and -6<z<0}
 drop.update(random.Random(7).sample([i for i,p in enumerate(park) if p[0] and i not in drop],40-len(drop)))
 park[:]=[p for i,p in enumerate(park) if i not in drop]
 print('parked cars',sum(a[0] for a in park),'electric bikes',sum(1-a[0] for a in park))
 Path('src/parking.json').write_text(json.dumps(park,separators=(',',':')),'utf8')
 # Two reusable templates for Blender linked instances and the web batched geometry.
 group('_scooter')
 def tube(a,b,r,c,n=12):
  d=np.array(b)-a;d=d/np.linalg.norm(d);q=np.cross(d,[0,1,0] if abs(d[1])<.97 else [1,0,0]);q*=r/np.linalg.norm(q);v=np.cross(d,q)
  for i in range(n):
   X=q*cos(i*2*pi/n)+v*sin(i*2*pi/n);Y=q*cos((i+1)*2*pi/n)+v*sin((i+1)*2*pi/n)
   quad(a+X,a+Y,b+Y,b+X,c)
   tri(a,a+Y,a+X,c);tri(b,b+X,b+Y,c)
 def pod(x,y,z,w,h,d,c,n=10):
  def p(j,k):
   t=k*pi/6;a=2*pi*j/n;return x+w*cos(a)*sin(t),y+h*cos(t),z+d*sin(a)*sin(t)
  for j in range(n):
   for k in range(6):quad(p(j,k),p(j+1,k),p(j+1,k+1),p(j,k+1),c)
 black='23252b';chrome='b3b8b6';red='cf3828';body='ff00ff'
 for j in [-1,1]:
  z=.55*j
  tube((-.056,.236,z),(.056,.236,z),.232,black,16)
  tube((-.059,.236,z),(.059,.236,z),.156,chrome)
  tube((-.061,.236,z),(.061,.236,z),.124,'39434b')
  tube((-.076,.236,z),(.076,.236,z),.056,chrome)
  for s0 in [-.084,.084]:
   rod((s0,.236,z),(s0,.57,z*.77),.04,chrome)
  pod(0,.472,z,.089,.046,.223,body,8)
 block(0,0,.34,.94,.177,.273,black)
 block(0,-.31,.364,.53,.27,.63,body)
 pod(0,.512,-.343,.208,.139,.411,body)
 pod(0,.68,-.345,.205,.082,.405,'282429')
 rod((0,.22,.29),(0,.96,.46),.092,black)
 pod(0,.552,.412,.167,.303,.107,body,8)
 tube((-.32,.985,.396),(.32,.985,.396),.024,black,7)
 for s0 in [-1,1]:
  rod((s0*.19,.985,.396),(s0*.29,1.174,.41),.016,chrome)
  pod(s0*.29,1.19,.41,.062,.04,.02,black,7)
  for j in range(5):
   rod((s0*.186,.67,.506+j*.06),(s0*.204,.852,.501+j*.062),.012,black)
  for j in range(3):rod((s0*.196,.688+j*.08,.5),(s0*.196,.688+j*.08,.76),.014,black)
 for j in [0,1]:
  block(0,.628,.385,.27,.672+j*.171,.691+j*.171,black if j==0 else '515556')
 for j in range(9):
  rod((-.165+j*.041,.672,.756),(-.17+j*.0425,.86,.756),.014,black)
 pod(0,.97,.43,.146,.095,.127,body)
 pod(0,.97,.494,.11,.078,.087,'f1efe3')
 block(0,-.737,.18,.04,.498,.571,red)
 block(0,-.741,.159,.035,.38,.47,'87bba1')
 rod((-.116,.632,-.68),(-.116,.86,-.759),.03,chrome)
 pod(0,.86,-.747,.173,.083,.059,black)
 group('_car')
 def shell(slices,col):
  def sect(z,w,B,T,t):
   return [(-w*.89,B,z),(-w,B+.12,z),(-w,T-.083,z),(-t,T,z),(t,T,z),(w,T-.083,z),(w,B+.12,z),(w*.89,B,z)]
  rings=[sect(*s) for s in slices]
  for i in range(8):
   for a,b in zip(rings,rings[1:]):quad(a[i-1],a[i],b[i],b[i-1],col)
   for r in [rings[0],rings[-1]]:tri(r[i-1],r[i],(0,r[i][1]*.1+.64,r[i][2]),col)
 shell([(-2.25,.77,.31,.83,.69),(-2.04,.931,.202,.976,.83),(-.92,.964,.173,.99,.81),(1.15,.952,.171,.879,.79),(2.03,.929,.25,.79,.758),(2.26,.814,.333,.7,.679)],body)
 # windows and roof
 for k in [-1,1]:
  for z in [-1.45,1.398]:
   tube((k*.804,.328,z),(k*.971,.328,z),.324,black,18)
   tube((k*.972,.328,z),(k*.977,.328,z),.217,chrome,16)
   tube((k*.978,.328,z),(k*.981,.328,z),.175,'4d5052',12)
   for i in range(6):
    a=i*pi/3
    rod((k*.99,.328,z),(k*.99,.328+.178*cos(a),z+.178*sin(a)),.038,chrome)
  glass='29414d'
  quad((k*.851,.958,-1.71),(k*.672,1.463,-.93),(k*.672,1.454,.421),(k*.851,.882,1.21),glass)
  for z,Z in [(-1.71,-.93),(-.24,-.24),(1.21,.42)]:
   rod((k*.85,.923,z),(k*.672,1.468,Z),.074,body if z!=-.24 else black)
  for z in [-.99,.09]:block(k*.958,z,.041,.19,.803,.836,chrome)
  pod(k*.99,.969,.75,.155,.065,.091,body)
  block(k*.588,2.213,.42,.189,.56,.69,'fbf6dc')
  block(k*.61,-2.206,.428,.149,.623,.78,red)
  block(k*.691,2.223,.19,.088,.41,.453,'232425')
  rod((k*.87,.92,1.2),(k*.87,.97,-1.72),.041,chrome)
 quad((-.85,.902,1.21),(.85,.902,1.21),(.68,1.461,.418),(-.68,1.461,.418),glass)
 quad((-.85,.979,-1.71),(.85,.979,-1.71),(.68,1.464,-.93),(-.68,1.464,-.93),glass)
 block(0,-.25,1.397,1.431,1.45,1.509,body)
 block(0,2.267,.895,.057,.354,.655,black)
 for j in range(5):block(0,2.298,.841,.012,.389+j*.059,.401+j*.059,chrome)
 for z in [2.313,-2.263]:block(0,z,.433,.033,.412,.553,'2c637f')
