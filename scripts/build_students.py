"""Compile fully dressed, rigged, adult campus characters from MakeHuman CC0 assets.
Usage: python scripts/build_students.py /path/to/local/MakeHuman-data
The data directory contains 3dobjs/, targets/, rigs/ and system.zip. No network calls.
"""
from pathlib import Path
import os, sys, struct, json, zipfile, re
from io import BytesIO
import numpy as np
from scipy.spatial import cKDTree
from PIL import Image, ImageDraw, ImageFilter

OUT=Path(__file__).resolve().parents[1]/"campus-world"
DATA=Path(sys.argv[1])
PACK=zipfile.ZipFile(DATA/'system.zip')
RIG=json.loads((DATA/'rigs/default.mhskel').read_bytes())
WEIGHTS=json.loads((DATA/'rigs/default_weights.mhw').read_bytes())['weights']
PEOPLE=[
 ("林夏","asian-female",1.665,"ponytail01","female_casualsuit01","eyebrow010","eyelashes01",
  {"head-oval":.25,"chin-width-decr":.12,"eye-scale-incr":.19,"nose-scale-depth-incr":.055,"eyebrows-trans-up":.12}),
 ("周越","asian-male",1.784,"short01","male_casualsuit01","eyebrow012","eyelashes01",
  {"head-rectangular":.22,"head-scale-horiz-decr":.10,"nose-scale-depth-incr":.09,"chin-width-incr":.13,"eye-scale-incr":.12}),
 ("苏芮","asian-female",1.628,"long01","male_casualsuit02","eyebrow004","eyelashes01",
  {"head-oval":.21,"head-scale-vert-incr":.11,"eye-corner2-up":.12,"eye-scale-incr":.13,"mouth-lowerlip-height-incr":.12}),
 ("陈屿","asian-male",1.744,"short02","male_casualsuit05","eyebrow009","eyelashes01",
  {"head-round":.19,"eye-scale-incr":.11,"eyebrows-trans-up":.17,"nose-scale-depth-decr":.07,"chin-width-decr":.18}),
 ("许棠","asian-female",1.69,"braid01","male_casualsuit06","eyebrow001","eyelashes03",
  {"head-invertedtriangular":.15,"head-round":.18,"eye-scale-incr":.22,"eye-corner2-up":.07,"nose-scale-depth-decr":.065}),
 ("贝拉克","african-male",1.816,"afro01","male_casualsuit05","eyebrow012","eyelashes01",
  {"head-oval":.27,"head-scale-vert-incr":.045,"chin-width-incr":.07,"eye-scale-incr":.08,"nose-scale-depth-incr":.06})]
JOINTS=['pelvis','body','neck','head']
PARENTS=[-1,0,1,2]
for side in (-1,1):
    offset=len(JOINTS)
    JOINTS.extend(s+str(side) for s in ('arm','elbow','hand','leg','shin','shoe'))
    PARENTS.extend([1,offset,offset+1,0,offset+3,offset+4])

def obj(text,base=False):
    vs,uvs,faces,maps=[],[],[],[]
    use=not base
    for line in text.splitlines():
        row=line.split()
        if not row:continue
        if row[0]=='v':vs.append(row[1:4])
        elif row[0]=='vt':uvs.append([float(row[1]),1-float(row[2])])
        elif row[0]=='g' and base:use=row[1]=='body'
        elif row[0]=='f' and use:
            refs=[item.split('/') for item in row[1:]]
            assert len(refs)==4
            faces.append([int(item[0])-1 for item in refs])
            maps.append([int(item[1])-1 for item in refs])
    return np.array(vs,float),np.array(uvs),np.array(faces),np.array(maps)
BASE,UV,FACES,MAPS=obj((DATA/'3dobjs/base.obj').read_text('utf8'),True)

def joint_of(b):
    s='-1' if b.endswith('.L') else '1'
    k=b.split('.')[0]
    for prefix,group in [('upperarm','arm'),('lowerarm','elbow'),('wrist','hand'),('finger','hand'),
                         ('metacarpal','hand'),('upperleg','leg'),('lowerleg','shin'),('foot','shoe'),('toe','shoe')]:
        if k.startswith(prefix):return JOINTS.index(group+s)
    if k.startswith('neck'):return 2
    if k in ['root','pelvis','spine05','spine04']:return 0
    if k.startswith(('spine','breast','clavicle','shoulder')):return 1
    return 3
W=np.zeros((len(BASE),len(JOINTS)))
for bone,weight in WEIGHTS.items():
    if not weight:continue
    v,f=np.array(weight).T
    W[v.astype('i'),joint_of(bone)]+=f
W=W/np.maximum(W.sum(1)[:,None],1e-12)
targets={p.stem:p for p in (DATA/'targets').rglob('*.target')}
def morph(v,key,weight=1):
    p=targets[key]
    t=np.loadtxt(p,comments='#',ndmin=2)
    if t.size:v[t[:,0].astype('i')]+=weight*t[:,1:]
def anchor(v,b):
    return v[RIG['joints'][RIG['bones'][b]['head']]].mean(0)
def outfit(v,name,body):
    path=next(p for p in PACK.namelist() if p.endswith('/'+name+'.mhclo'))
    root=path.rsplit('/',1)[0]
    base,uv,q,quv=obj(PACK.read(root+'/'+name+'.obj').decode('utf-8-sig'))
    lines=PACK.read(path).decode('utf-8-sig').splitlines()
    factors=np.ones(3)
    remove=np.zeros(len(v),bool)
    points=[]
    state='head'
    for l in lines:
        r=l.strip().split()
        if not r:continue
        if r[0] in ('x_scale','y_scale','z_scale'):
            d='xyz'.index(r[0][0])
            factors[d]=abs(v[int(r[1]),d]-v[int(r[2]),d])/float(r[3])
        elif r[0]=='verts':state='verts'
        elif r[0]=='delete_verts':state='delete'
        elif r[0][0].isdigit():
            if state=='verts':points.append(r if len(r)>1 else r*3+['1','0','0','0','0','0'])
            elif state=='delete':
                for a,b in re.findall(r'(\d+)(?:\s*-\s*(\d+))?',l):
                    remove[int(a):int(b or a)+1]=True
    assert len(points)==len(base),(name,len(points),len(base))
    data=np.asarray(points,float)
    refs=data[:,:3].astype('i')
    coeff=data[:,3:6]
    coeff/=np.maximum(1e-8,coeff.sum(1)[:,None])
    fitted=np.einsum('ij,ijk->ik',coeff,v[refs])+data[:,6:9]*factors
    if root.startswith('clothes/'):
        weights=np.einsum('ij,ijk->ik',coeff,W[refs])
        weight_missing=weights.sum(1)<.55
        indices=body.query(fitted,k=5)[1]
        near=W[indices].mean(1)
        weights[weight_missing]=near[weight_missing]
        # Avoid weight transfers between the hands and the sides of the pants.
        if not name.startswith('shoes'):
            weights=np.maximum(weights,0)
            weights=weights*.68+near*.32
        weights=np.maximum(0,weights)
        weights/=np.maximum(weights.sum(1)[:,None],1e-7)
    else:
        weights=np.zeros((len(base),len(JOINTS)));weights[:,3]=1
    return fitted,uv,q,quv,weights,remove

def avg(arr,index,size):
    sums=np.zeros((size,arr.shape[1]))
    np.add.at(sums,index,arr)
    cnt=np.bincount(index,minlength=size)
    return sums/np.maximum(1,cnt[:,None]),cnt[:,None]
def refine(verts,f):
    # Catmull-Clark with an interpolating boundary, also used for the bind weights.
    n=len(verts)
    edges=np.stack((f,np.roll(f,-1,axis=1)),axis=2).reshape(-1,2)
    unique,inv=np.unique(np.sort(edges,axis=1),axis=0,return_inverse=True)
    e=inv.reshape(f.shape)
    mid=verts[unique].mean(1)
    centers=verts[f].mean(1)
    neighbors,multiplicity=avg(centers.repeat(4,axis=0),e.ravel(),len(unique))
    smoothEdges=np.where(multiplicity==2,(mid+neighbors)*.5,mid)
    avgFace,degree=avg(centers.repeat(4,axis=0),f.ravel(),n)
    avgEdge,_=avg(mid.repeat(2,axis=0),unique.ravel(),n)
    result=(avgFace+2*avgEdge+(degree-3)*verts)/np.maximum(1,degree)
    seam=unique[multiplicity[:,0]==1]
    adjacent,count=avg(verts[seam[:,::-1].ravel()],seam.ravel(),n)
    result=np.where(count>0,verts*.75+adjacent*.25,result)
    sub=np.stack([f,e+n,np.broadcast_to(np.arange(len(f))[:,None]+n+len(mid),f.shape),np.roll(e,1,axis=1)+n],axis=-1)
    return np.concatenate([result,smoothEdges,centers]),sub.reshape(-1,4)

def rotate(A,B):
    A=A/np.linalg.norm(A);B=B/np.linalg.norm(B)
    x,y,z=np.cross(A,B);skew=np.array([[0,-z,y],[z,0,-x],[-y,x,0]])
    return np.eye(3)+skew+skew@skew/(1+A@B)
def standing(v,height):
    # Normalize the elbows and wrists to a relaxed standing pose with the arms at the sides.
    pivots=np.zeros((len(JOINTS),3))
    pivots[0]=(anchor(v,'upperleg01.L')+anchor(v,'upperleg01.R'))*.5
    pivots[1:4]=[anchor(v,b)for b in ('spine03','neck01','head')]
    output=pivots.copy()
    mats=np.repeat(np.eye(3)[None,:,:],len(JOINTS),axis=0)
    for side,letter,k in [(-1,'L',4),(1,'R',10)]:
        pivots[k:k+6]=[anchor(v,f'{name}.{letter}')for name in ['upperarm01','lowerarm01','wrist','upperleg01','lowerleg01','foot']]
        output[k:k+6]=pivots[k:k+6]
        for i,wanted in ((k,[side*.175,-1,.023]),(k+1,[side*.016,-1,-.15]),(k+3,[side*.028,-1,-.045]),(k+4,[side*.023,-1,.045])):
            old=pivots[i+1]-pivots[i]
            mats[i]=rotate(old,np.array(wanted))
            output[i+1]=output[i]+mats[i]@old
        # The relaxed hand continues the forearm and follows the thigh.
        palm=anchor(v,'finger3-3.'+letter)-pivots[k+2]
        mats[k+2]=rotate(palm,np.array([side*-.025,-1,-.04]))
    return pivots,output,mats

class GLB:
    def __init__(self,name,pivots):
        self.d={"asset":{"version":"2.0","generator":"CSU campus cast / MakeHuman CC0 geometry","copyright":"Based on CC0 MakeHuman System Assets and original campus choreography"},"scene":0,
                "scenes":[{"nodes":[0]}],"nodes":[{"name":"campusRig","children":[1]}],"buffers":[{}],"bufferViews":[],"accessors":[],"meshes":[],"materials":[],"textures":[],"images":[]}
        self.raw=bytearray()
        for i,n in enumerate(JOINTS):
            p=PARENTS[i]
            self.d['nodes'].append({'name':n,'translation':(pivots[i]-(0 if p<0 else pivots[p])).tolist()})
            if p>=0:self.d['nodes'][p+1].setdefault('children',[]).append(i+1)
        inverse=np.repeat(np.eye(4)[None,:,:],len(JOINTS),axis=0)
        inverse[:,3,:3]=-pivots
        self.d['skins']=[{"skeleton":1,"joints":list(range(1,len(JOINTS)+1)),"inverseBindMatrices":self.acc(inverse.reshape(-1,16).astype('<f4'))}]
    def add(self,k,val):
        i=len(self.d[k]);self.d[k].append(val);return i
    def block(self,b):
        idx=self.add('bufferViews',dict(buffer=0,byteOffset=len(self.raw),byteLength=len(b)))
        self.raw+=b;self.raw+=b'\x00'*(-len(self.raw)%4)
        return idx
    def acc(self,m,bounds=False):
        assert np.isfinite(m).all()
        n=m.shape[1] if m.ndim==2 else 1
        row=dict(bufferView=self.block(m.tobytes()),count=len(m),componentType={'f':5126,'u':5123 if m.itemsize==2 else 5125}[m.dtype.kind],
                 type={1:'SCALAR',2:'VEC2',3:'VEC3',4:'VEC4',16:'MAT4'}[n])
        if bounds:row.update(min=m.min(axis=0).tolist(),max=m.max(axis=0).tolist())
        return self.add('accessors',row)
    def surface(self,name,src,mask=False,factor=(1.,1.,1.),limit=1024,is_skin=False,geom_uv=None,geom_faces=None):
        # Bake only the skin regions used by the fully dressed mesh. No unclothed base mesh is exported.
        pic=Image.open(BytesIO(PACK.read(src)))
        pic.thumbnail((limit,limit),Image.Resampling.LANCZOS)
        if is_skin:
            coverage=Image.new('L',pic.size)
            uv=geom_uv*np.array(pic.size)
            brush=ImageDraw.Draw(coverage)
            for face in geom_faces:brush.polygon([tuple(p)for p in uv[face]],255)
            coverage=coverage.filter(ImageFilter.MaxFilter(9))
            atlas=Image.new('RGB',pic.size,(134,92,69))
            atlas.paste(pic.convert('RGB'),(0,0),coverage)
            pic=atlas
        mem=BytesIO()
        if mask:pic.convert('RGBA').save(mem,format='PNG',compress_level=4)
        else:pic.convert('RGB').save(mem,format='JPEG',quality=91,subsampling=0)
        image=self.add('images',dict(mimeType="image/png" if mask else "image/jpeg",bufferView=self.block(mem.getvalue())))
        tex=self.add("textures",dict(source=image))
        rough={'eyes':.19,'hair':.68,'skin':.62}.get(name,.83)
        mat=dict(name=name,doubleSided=mask or name in ('outfit','shoes'),
              pbrMetallicRoughness=dict(baseColorTexture={"index":tex},baseColorFactor=[*factor,1],roughnessFactor=rough,metallicFactor=0))
        if mask:mat.update(alphaMode='MASK',alphaCutoff=.24 if name=='hair' else .31)
        return self.add("materials",mat)
    def piece(self,name,p,wt,q,uv,quv,material,sub=False):
        if sub:
            refined,q=refine(np.column_stack([p,wt]),q)
            p,wt=refined[:,:3],refined[:,3:]
            uv,quv=refine(uv,quv)
        # Normals are shared across texture seams, but UV indices remain distinct.
        norm=np.zeros_like(p)
        f=p[q]
        nn=np.cross(f[:,2]-f[:,0],f[:,3]-f[:,1])
        for k in range(4):np.add.at(norm,q[:,k],nn)
        norm/=np.maximum(np.linalg.norm(norm,axis=1,keepdims=True),1e-12)
        norm[np.linalg.norm(norm,axis=1)<.5]=[0,1,0]
        combined,idx=np.unique(q.astype('i8')*len(uv)+quv,return_inverse=True)
        iv=combined//len(uv);it=combined%len(uv)
        attrs=dict(POSITION=self.acc(p[iv].astype('<f4'),True),NORMAL=self.acc(norm[iv].astype('<f4')),TEXCOORD_0=self.acc(uv[it].astype('<f4')))
        joints=np.argsort(-wt[iv],axis=1,kind="stable")[:,:4]
        vals=np.maximum(0,np.take_along_axis(wt[iv],joints,axis=1))
        den=vals.sum(1,keepdims=True)
        assert den.min()>.01
        attrs['JOINTS_0']=self.acc(joints.astype('<u2'));attrs['WEIGHTS_0']=self.acc((vals/den).astype('<f4'))
        tri=idx.reshape(-1,4)[:,[0,1,2,0,2,3]].ravel()
        mesh=self.add('meshes',{"name":name,"primitives":[{"attributes":attrs,"material":material,"indices":self.acc(tri.astype('<u2' if len(iv)<65536 else '<u4'))}]})
        child=self.add('nodes',dict(name=name,mesh=mesh,skin=0))
        self.d['nodes'][0]['children'].append(child)
    def finish(self,path):
        self.d['buffers'][0]['byteLength']=len(self.raw)
        h=json.dumps(self.d,ensure_ascii=False,separators=(',',':')).encode()
        h+=b' '*(-len(h)%4)
        path.write_bytes(struct.pack('<4s4I',b'glTF',2,len(h)+len(self.raw)+28,len(h),0x4e4f534a)+h+
                        struct.pack('<II',len(self.raw),0x004e4942)+self.raw)

def source_for(asset):
    if asset=='high-poly':return "eyes/materials/brown_eye.png"
    prefix=next(k for k in PACK.namelist() if k.endswith('/'+asset+'.mhmat'))
    return prefix.rsplit('/',1)[0]+'/'+next(l.split()[1] for l in PACK.read(prefix).decode('utf8').splitlines() if l.strip().startswith('diffuseTexture '))
def build_character(index):
    name,form,H,hair,shirt,brows,lashes,changes=PEOPLE[index]
    v=BASE.copy();morph(v,form+'-young')
    for key,amount in changes.items():
        for part in ([key] if key in targets else ['l-'+key,'r-'+key]):
            morph(v,part,amount)
    # A slight, individual resting smile and a relaxed upper lid. Coordinates in decimetres.
    mouth=anchor(v,"oris03.L")
    mx,my,mz=max(.186,mouth[0]*1.49),mouth[1]-.106,mouth[2]
    cx=np.abs(v[:,0]);cy=v[:,1];cz=v[:,2]
    lip=np.exp(-((cx-mx)/.119)**2-((cy-my)/.164)**2-((cz-mz)/.32)**2)
    v[:,1]+=lip*[.036,.035,.038,.044,.031,.040][index]
    v[:,0]+=lip*np.sign(v[:,0])*.019
    eye=anchor(v,"eye.L")
    delta=v[:,1]-eye[1]
    lids=np.exp(-((cx-eye[0])/.15)**2-(delta/.109)**2-((cz-eye[2]-.128)/.095)**2)
    v[:13380,1]+=(lids*delta)[:13380]*.19
    tree=cKDTree(v[:13380])
    assets={role:outfit(v,asset,tree) for role,asset in [('outfit',shirt),('shoes','shoes05'),('hair',hair),('brow',brows),('lash',lashes),('eyes','high-poly')]}
    axis=np.array([-1.,1.,-1.])
    raw,bind,rotation=standing(v*axis,H)
    def pose(v,w):
        part=np.zeros_like(v)
        for i in range(len(JOINTS)):
            used=w[:,i]>.000001
            if np.any(used):part[used]+=(((v[used]*axis)-raw[i])@rotation[i].T+bind[i])*w[used,i,None]
        return part
    shoes=assets['shoes']
    shoe_from_ground=pose(shoes[0],shoes[4])[:,1].min()
    scale=H/(v[:13380,1].max()-shoe_from_ground)
    origin=np.array([0.,shoe_from_ground,bind[0,2]])
    output=(bind-origin)*scale
    glb=GLB(name,output)
    glb.d['nodes'][0]['extras']=dict(displayName=name,height=H,eye=((anchor(v,"eye.L")*axis-origin)*scale).tolist())
    # Keep the face, neck and hands of the adult base. Use the clothing's own masking map.
    gone=assets['outfit'][-1]|assets['shoes'][-1]
    keep=~gone[FACES].all(1)
    skin_path=next(s for s in PACK.namelist()if s.startswith('skins/young_'+form.replace('-','_')+'/') and s.endswith('.png'))
    piece=glb.surface('skin',skin_path,limit=2048,is_skin=True,geom_uv=UV,geom_faces=MAPS[keep])
    glb.piece('skin',(pose(v,W)-origin)*scale,W,FACES[keep],UV,MAPS[keep],piece,True)
    cloth_factor=[(1.,.89,.88),(.80,.94,.96),(.88,.72,.93),(.92,.90,1.),(1.,.76,.55),(.73,1.,.83)][index]
    hair_factor=[(.33,.30,.31),(.68,.68,.68),(.69,.50,.47),(.47,.45,.47),(.67,.57,.52),(.64,.57,.52)][index]
    for role,asset in [('outfit',shirt),('shoes','shoes05'),('hair',hair),('brow',brows),('lash',lashes),('eyes','high-poly')]:
        positions,uv,q,quv,weights,_=assets[role]
        transformed=(pose(positions,weights)-origin)*scale
        factor={'hair':hair_factor,'outfit':cloth_factor,'brow':(.56,.46,.41)}.get(role,(1.,1.,1.))
        mat=glb.surface(role,source_for(asset),role in ('hair','lash','brow','eyes'),factor,
                        limit={'hair':1280,'outfit':1536,'brow':512,'lash':512,'eyes':512}.get(role,768))
        if role=="outfit" and index in (0,2,4):
            # Keep denim UVs and replace only the independent top with a custom jersey.
            from scipy.sparse import coo_matrix
            from scipy.sparse.csgraph import connected_components
            adjacency=coo_matrix((np.ones(q.size),(q.ravel(),np.roll(q,1,axis=1).ravel())),shape=(len(positions),)*2)
            n,ids=connected_components(adjacency,directed=False)
            assert n==2
            top=ids==ids[np.argmax(positions[:,1])]
            selection=top[q[:,0]]
            glb.piece(role,transformed,weights,q[~selection],uv,quv[~selection],mat,True)
            palette={0:(.33,.052,.064),2:(.16,.135,.286),4:(.025,.20,.177)}
            fabric=glb.add('materials',dict(name="jersey",doubleSided=True,pbrMetallicRoughness=dict(
                baseColorFactor=[*palette[index],1],roughnessFactor=.84,metallicFactor=0)))
            x,y,z=transformed.T
            loose=np.clip((H*.817-y)/.115,0,1)*np.clip((.21-abs(x))/.068,0,1)
            x+=np.sign(x)*loose*.012
            z+=np.tanh((z+.02)*17)*loose*.018
            print_uv=np.column_stack([.5-x/.46,.52-(y-H*.714)/.50])
            print_uv[z>-.018]=[.004,.004]
            glb.piece("jersey",transformed,weights,q[selection],print_uv,q[selection],fabric,True)
        else:
            glb.piece(role,transformed,weights,q,uv,quv,mat,role=='outfit')
    file=OUT/(str(71000000+index)+'.bin')
    glb.finish(file)
    print(name,output[3].round(3),np.round(output[4],3),file.stat().st_size,flush=True)
if __name__=='__main__':
    for i in (list(map(int,sys.argv[2:])) or range(6)):
        build_character(i)
