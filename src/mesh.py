import math, random, json, struct, numpy as np, shapely as s
from shapely import Polygon as P, Point, LineString as L,box as rect
from math import cos,sin,pi,hypot
from collections import defaultdict
from functools import lru_cache
rng=random.Random(2010)
groups=defaultdict(lambda:[[],[]])
quads=defaultdict(set)
def group(k):
 global V,C,Q
 Q=quads[k]
 V,C=groups[k]
@lru_cache(None)
def col(c):
 if type(c)!=str:return c
 return tuple(round(255*((v/255+.055)/1.055)**2.4) for v in bytes.fromhex(c))+(255,)
def tri(a,b,c,color):
 V.extend((a,b,c));C.extend([col(color)]*3)
def quad(a,b,c,d,color):
 Q.add(len(V));V.extend([a,b,c,a,c,d]);C.extend([col(color)]*6)
def parts(g):
 if g.is_empty:return
 if g.geom_type=='Polygon':yield g
 elif hasattr(g,'geoms'):
  for p in g.geoms:yield from parts(p)
def top(g,h,c):
 for p in parts(g):
  for t in s.constrained_delaunay_triangles(p).geoms:
   a,b,d=list(t.exterior.coords)[:3]
   if (b[0]-a[0])*(d[1]-a[1])>(b[1]-a[1])*(d[0]-a[0]):d,b=b,d
   tri((a[0],h,a[1]),(b[0],h,b[1]),(d[0],h,d[1]),c)
def edges(g):
 for p in parts(g):
  p=s.orient_polygons(p)
  for r in [p.exterior,*p.interiors]:
   a=list(r.coords)
   yield from zip(a,a[1:])
def wall(g,y,Y,color):
 for (x,z),(u,v) in edges(g):
  quad((x,y,z),(x,Y,z),(u,Y,v),(u,y,v),color)
def solid(g,y,Y,c,cap=None):
 top(g,Y,cap or c);wall(g,y,Y,c)
def block(x,z,w,d,y,Y,c,a=0,cap=None,bottom=False):
 u,v=cos(a),sin(a)
 pts=[(x+i*w*u/2-j*d*v/2,z+i*w*v/2+j*d*u/2) for i,j in ((-1,-1),(1,-1),(1,1),(-1,1))]
 l=[(X,y,Z) for X,Z in pts];h=[(X,Y,Z) for X,Z in pts]
 for i in range(4):quad(l[i-1],h[i-1],h[i],l[i],c)
 quad(*h[::-1],cap or c)
 if bottom:quad(*l,c)
def line(a,b,w,y,Y,c):
 x,z=a;X,Z=b
 block((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),w,y,Y,c,math.atan2(Z-z,X-x))
def rod(a,b,w,c):
 ax=np.array(b)-a;ax=ax/np.linalg.norm(ax)
 bx=np.cross(ax,[0,1,0] if abs(ax[1])<.98 else [1,0,0]);bx*=.5*w/np.linalg.norm(bx);cx=np.cross(ax,bx)
 k=[bx+cx,-bx+cx,-bx-cx,bx-cx]
 for i in range(4):quad(a+k[i-1],a+k[i],b+k[i],b+k[i-1],c)
def save():
 data=bytearray();access=[];views=[];meshes=[];nodes=[]
 def arr(t,a,k):
  a=np.ascontiguousarray(a,dtype=('uint8' if k==5121 else '<f4'))
  r={'bufferView':len(views),'componentType':k,'count':len(a),'type':t}
  if k==5121:r['normalized']=True
  else:r.update(min=a.min(0).tolist(),max=a.max(0).tolist())
  views.append(dict(buffer=0,byteOffset=len(data),byteLength=a.nbytes));data.extend(a.tobytes());access.append(r)
  return len(access)-1
 for key,(v,c) in groups.items():
  if not v:continue
  p=np.asarray(v,dtype=np.float32)
  a,b,d=p.reshape(-1,3,3).transpose(1,0,2)
  n=np.cross(b-a,d-a);norm=np.linalg.norm(n,axis=1)
  valid=(norm>0.000001).repeat(3)
  n=n/np.maximum(norm[:,None],1e-7)
  attr={'POSITION':arr('VEC3',p[valid],5126),'NORMAL':arr('VEC3',n.repeat(3,0)[valid],5126),'COLOR_0':arr('VEC4',np.asarray(c)[valid],5121)}
  nodes.append(dict(name=key,mesh=len(meshes)));meshes.append(dict(name=key,primitives=[dict(attributes=attr,material=0)]))
 doc={'asset':{'version':'2.0','copyright':'Campus geometry based on OpenStreetMap contributors, ODbL 1.0'},'scene':0,'scenes':[dict(nodes=list(range(len(nodes))))],'nodes':nodes,'meshes':meshes,'materials':[{'name':'Campus','doubleSided':True,'pbrMetallicRoughness':{'metallicFactor':0,'roughnessFactor':.88}}],'accessors':access,'bufferViews':views,'buffers':[dict(byteLength=len(data))]}
 txt=json.dumps(doc,ensure_ascii=False,separators=(',',':')).encode();txt+=b' '*(-len(txt)%4)
 with open('campus.glb','wb') as f:
  f.write(struct.pack('<4sIII4s',b'glTF',2,28+len(txt)+len(data),len(txt),b'JSON'));f.write(txt);f.write(struct.pack('<I4s',len(data),b'BIN\0'));f.write(data)
 print(len(nodes),len(data)//84,'triangles')
