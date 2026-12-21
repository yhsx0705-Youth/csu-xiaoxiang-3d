from mesh import *
from pathlib import Path
import os
# World space repeat lengths in metres. Gain restores the relative brightness of scanned albedo.
mats={
 'pavers':('concrete_pavement',2.9,2.45,.81),
 'road':('asphalt_02',4.1,1.11,.94),
 'grass':('leafy_grass',4.6,1.35,.98),
 'tile':('rectangular_facade_tiles',4.6,7.28,.68),
 'granite':('granite_tile',3.4,4.35,.56),
 'roof':('grey_roof_01',7.5,3.47,.74),
 'brick':('brick_pavement_02',2.3,3,.88),
 'timber':('bark_platanus',2.6,1.5,.84),
 'cement':('concrete_panels',9,1.47,.81),
 'lake':('',1,1,.115),
 'canal':('',1,1,.16),
 'base':('',1,1,.75)
}
# Each generated facade cell has a margin to avoid bleeding at its edges.
from panels import keys as panel_keys, draw_panels
samples={k:('panels',i) for i,k in enumerate(panel_keys)}
samples['qsbridge']=('qsbridge',0)
for key,(fn,uv) in samples.items():mats[key]=(fn,1,1.05 if key in ['bsLogo','artsPanel','artsTall','artsWarm','artslab','chemPane','chemShade','chemSide','redbay','gymwall','mainhall','gatewall','libfrieze','west','gymwest','qsbridge'] else .88,.32)
special={}
def photo(name,key,a,b,h,H):
 group(name)
 import mesh
 i=len(mesh.V)
 x,z=a;u,v=b
 quad((x,h,z),(u,h,v),(u,H,v),(x,H,z),'ffffff')
 special.setdefault(name,[]).append((i,key))
def uvbox(k):
 if k=='qsbridge':return np.asarray([(0,1),(1,1),(1,0),(0,1),(1,0),(0,0)])
 i=samples[k][1];x=i%6;y=i//6
 return np.asarray([((x+u)/6,(y+v)/6) for u,v in [(.04,.96),(.96,.96),(.96,.04),(.04,.96),(.96,.04),(.04,.04)]])
def saveV2():
 draw_panels()
 data=bytearray();access=[];views=[];meshes=[];nodes=[];tex=[];imgs=[];matsOut=[];mt={};texmap={}
 def view(b):
  views.append(dict(buffer=0,byteOffset=len(data),byteLength=len(b)));data.extend(b);data.extend(b'\0'*(-len(data)%4));return len(views)-1
 def texture(fn):
  if fn not in texmap:
   f=next(Path('assets').glob(fn+'.*'))
   imgs.append({'name':fn,'mimeType':('image/png' if f.suffix=='.png' else 'image/jpeg'),'bufferView':view(f.read_bytes())})
   texmap[fn]=len(tex);tex.append({'source':len(imgs)-1})
  return texmap[fn]
 def material(k):
  if k not in mt:
   file,scale,gain,rough=mats[k]
   pm=dict(roughnessFactor=rough,metallicFactor=.26 if k=='lake' else .08 if k in samples else 0)
   m=dict(name=k,doubleSided=True,pbrMetallicRoughness=pm,extras=dict(gain=gain,window=k=='glazing' or k in samples and k not in ['bsLogo','artsPanel','artsTall','artsWarm','redbay','gymwall','mainhall','gatewall','west','ac','qsbridge']))
   if k=='shopPane':
    m['alphaMode']='BLEND';pm['baseColorFactor']=[1,1,1,.17]
   if file:
    pm['baseColorTexture']={'index':texture(file)}
    if Path('assets/'+file+'_n.jpg').exists():m['normalTexture']=dict(index=texture(file+'_n'),scale=.5)
   mt[k]=len(matsOut);matsOut.append(m)
  return mt[k]
 def arr(t,a,k):
  a=np.ascontiguousarray(a,dtype=('uint8' if k==5121 else '<f4'))
  r={'bufferView':view(a.tobytes()),'componentType':k,'count':len(a),'type':t}
  if k==5121:r['normalized']=True
  elif t=='VEC3':r.update(min=a.min(0).tolist(),max=a.max(0).tolist())
  access.append(r);return len(access)-1
 rules={}
 def rule(key,colors):
  for c in colors.split():rules[col(c)]=key
 rule('grass','a6c780 a1c17a abc982 99bd78 94b967 79aa55 669753 8eac79')
 rule('road','939797')
 rule('pavers','ede1c7 e5d7bf eddbbe d9cbae d1c8ad efe2ce d2c5b6 c1af99')
 rule('brick','ce896b')
 rule('tile','e4d7bf faefd9 ded4c3 d9cdb6 e8daca eae2d2 e5d4bc f0debf f8e7cf eae3d5 e6ded1 e9e0ca e0d9ce ece4d3 eddfca efe7d8')
 rule('tile','d7d6d3 e9e8e4 d3d2ce d5d7d5 d3d8da e2dfd9 dcdedd d2c6b5 c9ae95 c4ad96 ded7c9 cdccc8 dfdeda dddcd8 c8cccb e1e3e2 c7cbca bcbdb8 d1cac1 dbdfdf d5d9da')
 rule('granite','b7aa95 b2aa9b cec3a8 b09c7b bfb9ad c8c4b6')
 rule('roof','c3c3b7 c4c4b9 ef eff0 f6f4e9 e7e6dc'.replace('ef eff0','efeff0'))
 rule('cement','d3d4c6 ad826b 937d65')
 rule('lake','479f9e')
 rule('canal','5f9fa8 66a6ae 5b98a2 6aabb4')
 windows=set(col(c) for c in '507284 5d8090 638796 547589 6b8993 5c808e 7194a2 759caa 466678 354e56'.split())
 clear=set(col(c) for c in '395567 4a6475 3c5663 496574 344f62 355061 384f60 2b3944 425b64 475a66 566877 738990 34424d'.split())
 mats['glazing']=('',1,1,.19)
 mats['shopPane']=('',1,1,.12)
 total=0
 for key,(v,c) in groups.items():
  if not v:continue
  p=np.asarray(v,dtype=np.float32)
  a,b,d=p.reshape(-1,3,3).transpose(1,0,2);n=np.cross(b-a,d-a);norm=np.linalg.norm(n,axis=1)
  n=(n/np.maximum(norm[:,None],1e-7)).repeat(3,0)
  ids=defaultdict(list);cc=np.array(c,'uint8')
  explicit={i+j:k for i,k in special.get(key,[]) for j in [0,3]}
  for i in range(0,len(v),3):
   if norm[i//3]<.000001:continue
   color=c[i];k=rules.get(color,'base')
   if key.startswith('周边街区'):k='base'
   if color in windows and abs(n[i,1])<.1:
    if '教学楼' in key:k='screen' if 6<p[i,1]<12 and 'D座' not in key else ('lecture' if p[i,1]>12 else 'lecture2')
    elif '图书馆' in key:k='bay' if p[i,1]>1 else 'curtain'
    elif '连廊' in key:k='reflect'
    else:k='lecture' if color==col('507284') else 'reflect' if color==col('354e56') else 'lecture2'
   if color==col('354e56'):k='reflect'
   if color in clear:k='glazing'
   if key.endswith(' · 玻璃'):k='shopPane'
   if i in explicit:k=explicit[i]
   if k=='roof' and 'D座' in key:k='base'
   ids[k].append(i)
  prim=[]
  for k,starts in ids.items():
   ix=(np.array(starts)[:,None]+np.arange(3)).ravel()
   total+=len(starts)
   fn,period,gain,r=mats[k]
   pos,normal,color=p[ix],n[ix],cc[ix]
   if k in samples:
    color[:]=[255,255,255,255] if key in special else [192,211,223,255]
    baseIx=np.array([0 if i in quads[key] else 3 for i in starts])[:,None]
    uv=uvbox(k)[(baseIx+np.arange(3)).ravel()]
    if key not in special:
     uv[:,1]=uv[:,1].min()+uv[:,1].max()-uv[:,1]
     loc=(pos.reshape(-1,6,3).mean(axis=1) if len(pos)%6==0 else None)
     if loc is not None:
      tone=np.clip(175+37*np.sin(loc[:,0]*12.01+loc[:,1]*3.733+loc[:,2]*.713),137,212).repeat(6)
      color[:,:3]=np.stack([tone,tone+16,tone+29],axis=1)
   
   else:
    x,y,z=pos.T;nx,ny,nz=normal.T
    uv=np.column_stack([np.where(abs(ny)>.6,x,x*nz-z*nx),np.where(abs(ny)>.6,z,-y)])/period
    if k=='grass':color[:]=[84,147,66,255]
    if k=='road':color[:]=[220,238,255,255]
    if k in ['pavers','roof','tile','brick','granite','cement']:
     color[:,:3]=np.clip(color[:,:3].astype(float)*[1.36,1.46,1.58],0,255)
    if k=='tile':
     tint=np.array(c,dtype=np.uint8)[ix,:3].astype(float)
     if key.startswith(('图书馆','潇湘校区图书馆')):
      color[:,:3]=np.clip(tint*.72+np.mean(tint,axis=1)[:,None]*.28,0,255)*[1.03,1.0,.93]
     else:
      if key.startswith(('潇湘校区','中南讲堂','教学楼','体育馆','游泳馆','外语','综合实验楼')):tint=tint*.54+np.mean(tint,axis=1)[:,None]*.46
      color[:,:3]=np.clip(tint*[.906,1.018,1.254],0,255)
     color[:,:3]=np.clip(color[:,:3],0,255)
    if k=='pavers':color[:,:3]=[156,181,218]
    if k=='granite':color[:,:3]=[172,169,163]
    if k=='brick':color[:]=[238,119,84,255]
   attr={'POSITION':arr('VEC3',pos,5126),'NORMAL':arr('VEC3',normal,5126),'COLOR_0':arr('VEC4',color,5121)}
   if fn:attr['TEXCOORD_0']=arr('VEC2',uv,5126)
   prim.append(dict(attributes=attr,material=material(k)))
  nodes.append(dict(name=key,mesh=len(meshes)));meshes.append(dict(name=key,primitives=prim))
 # Place linked meshes with glTF nodes, reusing each paint variant.
 index={m['name']:j for j,m in enumerate(meshes)}
 for k in ('_car','_scooter'):
  nodes.remove(next(a for a in nodes if a['name']==k))
 palette=[['f1f0ec','1c2934','213d59','898c98','9d3831','e1e3dd','c2c8c9','3c454d'],['aa3943','e7dbc2','458698','2d394c','a8b1b1','835b56','80afb5','48464c']]
 variants={}
 for j,(car,x,z,a,color,y) in enumerate(json.loads(Path('src/parking.json').read_text('utf8'))):
  k='_car' if car else '_scooter';name=k+str(color)
  if name not in variants:
   src=meshes[index[k]]['primitives'][0];attrs=src['attributes'].copy()
   srcCol=np.array(groups[k][1],'uint8');pos=np.array(groups[k][0],'float32').reshape(-1,3,3)
   A,B,D=pos.transpose(1,0,2);valid=(np.linalg.norm(np.cross(B-A,D-A),axis=1)>.000001).repeat(3)
   srcCol=srcCol[valid];srcCol[(srcCol==col('ff00ff')).all(axis=1)]=col(palette[car][color])
   attrs['COLOR_0']=arr('VEC4',srcCol,5121)
   variants[name]=len(meshes);meshes.append(dict(name=name,primitives=[dict(attributes=attrs,material=src['material'])]))
  nodes.append(dict(name=('汽车' if car else '电动车')+str(j),mesh=variants[name],translation=[x,y,z],rotation=[0,-sin(a/2),0,cos(a/2)]))
 doc={'asset':{'version':'2.0','copyright':'OSM contributors ODbL | procedural facades | Poly Haven CC0'},'scene':0,'scenes':[dict(nodes=list(range(len(nodes))))],'nodes':nodes,'meshes':meshes,'materials':matsOut,'images':imgs,'textures':tex,'accessors':access,'bufferViews':views,'buffers':[dict(byteLength=len(data))]}
 txt=json.dumps(doc,ensure_ascii=False,separators=(',',':')).encode();txt+=b' '*(-len(txt)%4)
 with open('campus.glb','wb') as f:
  f.write(struct.pack('<4sIII4s',b'glTF',2,28+len(txt)+len(data),len(txt),b'JSON'));f.write(txt);f.write(struct.pack('<I4s',len(data),b'BIN\0'));f.write(data)
 print(len(nodes),total,'triangles',len(tex),'textures',len(matsOut),'materials')


