from map import *
from layout import *
from mesh import *
import shapely.affinity as af
from pathlib import Path
def outline(g):
 return [[round(a,1),round(b,1)] for a,b in g.exterior.coords]
def north():
 doc=ET.parse('ref/north.osm')
 n={p.get('id'):[round((float(p.get('lon'))-112.932)*98170,2),round((28.155-float(p.get('lat')))*110820,2)] for p in doc.findall('node')}
 for w in doc.findall('way'):
  if w.get('id') not in existing:ways.append((w.get('id'),tags(w),[n[a.get('ref')] for a in w.findall('nd')]))
existing={i for i,t,p in ways}
if Path('ref/north.osm').exists():north()
def union(a):return s.union_all(list(a))
raw={int(i):P(p).buffer(0) for i,t,p in ways if len(p)>3 and p[0]==p[-1]}
site=raw[966198402].union(rect(-285,-12,12,70)).union(rect(-42,190,32,425)).simplify(1)
ground=site.buffer(12).buffer(-4).simplify(1.4)
lake=union(raw[i] for i in [382863590,382863603,382863560,382863580,382873102]).intersection(ground).simplify(.55)
lake=lake.difference(isle).union(canal).simplify(.12)
cut=union(strip(b) for b in spans)
main=rect(-525,-313,-201,-85);west=af.rotate(rect(-507,-691,-397,-498),-21,(-452,-594))
balls=rect(-486,-510,-262,-320)
roads=[];paths=[];wide=[];bridges=[];stripes=[]
for i,t,p in ways:
 if i in ('382809538','382807524','1026958182','382884737'):continue
 if not 'highway' in t or t.get('tunnel')=='yes' or len(p)<2:continue
 if i in ('1025548248','1025548249'):
  v=113 if i=='1025548248' else 57
  p=[(1257,104 if v>100 else 94),(1270,v),(1317,v),(1345,88 if v>100 else 70)]
 l=L(p);h=t['highway'];foot=h in ['footway','pedestrian','steps','path','cycleway']
 if not l.intersects(ground) or h in ['construction','proposed']:continue
 w=2.7 if foot else 4.5 if h=='service' else 9 if h in ['primary','secondary','tertiary'] else 6.4
 if t.get('bridge')=='yes' or i in ['1026958182','1025796095']:
  w=5.3 if foot else w+1.6
  bridges.append((p,w))
 (paths if foot else roads).append(l.buffer(w/2,quad_segs=3))
 if w>=6 and not foot:
  wide.append(l)
  if l.length>55 and h!='secondary':
   for d in range(7,int(l.length-4),10):
    a=l.interpolate(d);b=l.interpolate(d+3.5)
    if ground.contains(a):stripes.append(L([a,b]).buffer(.115,cap_style='flat'))
for p,w in [([(78,265),(80,319),(135,326),(186,315)],3), ([(385,84),(385,106),(428,106),(428,84)],5), ([(542,240),(580,240),(631,239),(662,219)],8), ([(738,217),(779,201)],5), ([(960,163),(1274,98),(1302,94)],10), ([(568,307),(551,363),(509,410),(451,418),(414,406)],3), ([(533,201),(617,201)],5), ([(-478,-82),(-470,-299),(-428,-316),(-269,-316)],5), ([(-245,-297),(-242,-115),(-340,-85)],4),([(-227,-207),(-168,-197),(-64,-194)],3),([(-562,-755),(-489,-791),(-485,-1177)],6), ([(738,244),(751,207),(741,162),(727,111)],3)]:
 paths.append(L(p).buffer(w/2))
road=union(roads).intersection(ground).simplify(.4).difference(rect(812,578.5,827.15,599.5))
plaza=union([rect(615,171,660,232),rect(624,232,668,261),rect(544,219,625,248),rect(543,177,620,199),rect(379,94,432,111),rect(373,386,441,407),rect(529,148,549,226),rect(296,224,540,256),rect(303,281,524,297),rect(1229,53,1330,117),Point(-331,-198).buffer(124).intersection(main),rect(-474,-501,-271,-317),rect(643,125,704,189),rect(531,229,554,299)])
walk=union(paths).intersection(ground).simplify(.25)
extra=union(pads).intersection(ground)
plaza=plaza.union(extra)
# The Jinjiang crossing has two vertical levels, with open approach ramps.
bore=af.rotate(rect(-268.08,-69.71,-249.18,94.29),math.degrees(.268),(-258.63,12.29))
group('01 · 校园地形')
solid(ground.difference(bore),-10,-1.2,'cec3a8','c6b699')
land=ground.difference(lake)
solid(land.difference(bore),-1.2,0,'adab86','a6c780')
group('02 · 玉带湖与水岸')
shore=lake.buffer(1.45).difference(lake)
solid(shore.intersection(ground),.01,.18,'d1c8ad')
top(lake,-.83,'479f9e')
group('03 · 道路与人行步道')
pave=plaza.union(rect(499,585,546,607)).intersection(land)
top(pave.difference(cut).difference(bore),.07,'e5d7bf')
top(road.buffer(1.7,quad_segs=2).intersection(ground).simplify(.35).difference(cut).difference(bore),.13,'ede1c7')
top(walk.difference(cut).difference(bore).difference(canal),.17,'eddbbe')
top(road.difference(cut).difference(bore).difference(canal),.21,'939797')
top(union(stripes).difference(rect(-360,-660,-180,218)).intersection(road).difference(cut).difference(bore),.25,'faf2dc')
for p,w in bridges:
 if not L(p).intersects(lake) or L(p).intersects(cut):continue
 for a,b in zip(p,p[1:]):
  line(a,b,w,-1,.31,'d9cbae')
  x,z=a;u,v=b;d=hypot(u-x,v-z)
  for side in [1,-1]:
   dx=side*(v-z)*w/(2*d);dz=-side*(u-x)*w/(2*d)
   line((x+dx,z+dz),(u+dx,v+dz),.27,.33,1.24,'e9e0ca')
   line((x+dx,z+dz),(u+dx,v+dz),.35,1.24,1.44,'586567')
buildings=[];avoid=[];dots=[]
def add(g,name,H):
 for p in parts(g):
  buildings.append([outline(p),round(H,1),name]);avoid.append(p)
def landscape():
 lampBlock=cut.buffer(1)
 group('05 · 林荫道与路灯')
 forbidden=union(avoid+[trail.buffer(2.35),cut,lake,main,balls,west,pave,road,walk,rect(598,161,655,260),rect(1230,29,1334,144),rect(539,190,635,211)])
 green=land.difference(forbidden.buffer(2.3,quad_segs=2)).buffer(-.6)
 s.prepare(green)
 placed=set()
 def plant(x,z,street=False):
  if not s.contains_xy(green,x,z):return
  if (859<x<879 and 604<z<629) or (370<x<442 and 380<z<411) or (324<x<467 and 210<z<263) or (559<x<582 and 380<z<396) or 379<x<437 and 212<z<314:return
  if (round(x/6),round(z/6)) in placed:return
  placed.add((round(x/6),round(z/6)))
  tall=rng.random()<(.22 if street else .1)
  h=rng.uniform(7.1,10.7) if street else rng.uniform(4.6,12.5)
  if tall:h*=1.28
  dots.append([round(x,2),round(z,2),round(h,1),round(h*(rng.uniform(.17,.23) if tall else rng.uniform(.31,.48)),1),rng.randrange(6),int(tall)])
 for r in wide:
  for side in [-7.4,7.4]:
   l=r.offset_curve(side)
   for k in range(2,int(l.length),10):
    p=l.interpolate(k)
    plant(p.x,p.y,True)
 for _ in range(15500):
  x=rng.uniform(-630,1340);z=rng.uniform(-1210,618)
  if -265<x<-58 and -190<z<236 or 340<x<498 and 485<z<606 or 430<x<550 and 397<z<454 or 546<x<606 and 99<z<219:
   if rng.random()<.92:continue
  if (sin(x*.041)+cos(z*.082)+sin(z*.033+x*.029))<-.5 and rng.random()<.72:continue
  plant(x,z)
 for r in wide:
  l=r.offset_curve(4.4)
  for k in range(18,int(l.length),35):
   p=l.interpolate(k)
   if bore.buffer(2).contains(p) or (1020<p.x<1057 and -5<p.y<68) or (362<p.x<412 and 26<p.y<85) or (498<p.x<538 and 585<p.y<625) or (766<p.x<805 and 462<p.y<500) or (860<p.x<874 and 603<p.y<621) or (790<p.x<830 and 577<p.y<602) or lampBlock.contains(p) or not land.contains(p) or (590<p.x<640 and 191<p.y<236) or (392<p.x<414 and 70<p.y<102):continue
   x,z=p.coords[0];block(x,z,.16,.16,0,5.8,'424d50');block(x,z,.52,.52,5.8,6.6,'fff1c9');block(x,z,.68,.68,6.6,6.79,'3c4848')
 for k in range(240):
  x=rng.uniform(0,960);z=rng.uniform(60,600)
  if s.contains_xy(green,x,z) and not (-316<x<-198 and -110<z<130):
   r=rng.uniform(6,25)
   top(Point(x,z).buffer(r,quad_segs=4).intersection(green),.025+k*.00009,rng.choice(['a1c17a','abc982','99bd78']))
 print('Trees',len(dots))
 Path('src/area.json').write_text(json.dumps(dict(site=outline(ground),islands=[outline(P(h)) for p in parts(lake) for h in p.interiors],lake=[outline(p) for p in parts(lake)],bridges=[outline(p) for p in parts(union([road,walk]).intersection(lake.buffer(2)).difference(canal))],trees=dots,blocks=buildings),ensure_ascii=False,separators=(',',':')),encoding='utf8')


