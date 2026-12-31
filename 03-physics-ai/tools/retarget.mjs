// Convert the campus cast's standing rest pose to the live scooter IK skeleton.
// The six source GLBs all use Y-up, face -Z, and have translation-only rest nodes.
import {Quaternion,Vector3} from 'three'
import assert from 'node:assert/strict'

const v=(...xyz)=>new Vector3(...xyz)
const down=v(0,-1,0)
const point=v(),normal=v(),p=v(),n=v()

export function readStudent(buffer){
  assert.equal(buffer.toString('ascii',0,4),'glTF')
  assert.equal(buffer.readUInt32LE(4),2)
  const end=20+buffer.readUInt32LE(12)
  const doc=JSON.parse(buffer.toString('utf8',20,end))
  const raw=buffer.subarray(end+8)
  function view(id){
    const {byteOffset=0,byteLength,byteStride}=doc.bufferViews[id]
    assert.equal(byteStride,undefined,'expected packed attributes')
    return raw.subarray(byteOffset,byteOffset+byteLength)
  }
  function attribute(id){
    const {bufferView,componentType,byteOffset=0,count,type}=doc.accessors[id]
    const b=view(bufferView),ArrayType={5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[componentType]
    return new ArrayType(b.buffer,b.byteOffset+byteOffset,count*({SCALAR:1,VEC2:2,VEC3:3,VEC4:4})[type])
  }
  const joints=doc.skins[0].joints.map(i=>doc.nodes[i])
  const root=doc.nodes.find(n=>n.name==='campusRig')
  const {displayName:name,eye,height}=root.extras
  assert.equal(joints.length,16)
  const rest={}
  function walk(id,anchor){
    const node=doc.nodes[id]
    assert(!node.matrix&&!node.rotation&&!node.scale)
    const joint=rest[node.name]=anchor.clone().add(v(...node.translation))
    for(const next of node.children||[])walk(next,joint)
  }
  walk(doc.skins[0].skeleton,v())
  const meshes=doc.meshes.map(({name,primitives})=>{
    const {indices,attributes:a,material}=primitives[0]
    const {baseColorFactor,baseColorTexture}=doc.materials[material].pbrMetallicRoughness
    const image=baseColorTexture&&view(doc.images[doc.textures[baseColorTexture.index].source].bufferView)
    return {name,image,color:baseColorFactor.slice(0,3),indices:Uint32Array.from(attribute(indices)),
      pos:attribute(a.POSITION),uv:attribute(a.TEXCOORD_0),normal:attribute(a.NORMAL),
      skin:attribute(a.JOINTS_0),weights:attribute(a.WEIGHTS_0)}
  })
  return {name,height,meshes,rest,eye:v(...eye),jointNames:joints.map(j=>j.name)}
}

function bindTransforms({height,rest,jointNames,eye}){
  const scale=1.735/height
  const target={}
  function set(name,id,origin,dest,size,rotate=new Quaternion()){
    target[name]={id,origin,dest,size,rotate}
  }
  // Preserve the natural width of shoulders, face and hands. Body and pelvis
  // share an origin in the simulation. Both GLB head nodes follow the neck.
  for(const [name,id] of [['pelvis',0],['body',1]]){
    set(name,id,rest.pelvis,v(),v(scale,.456/(rest.arm1.y-rest.pelvis.y),scale))
  }
  const centre=eye.clone()
  centre.x=0
  const headScale=1+(scale-1)*.4
  const headGoal=v(0,.672,-.103)
  for(const name of ['neck','head'])set(name,2,centre,headGoal,v(headScale,headScale,headScale))

  for(const side of [-1,1]){
    const i=side===-1?4:10
    function segment(start,end,id,offset,length){
      const axis=rest[end+side].clone().sub(rest[start+side])
      const q=new Quaternion().setFromUnitVectors(axis.clone().normalize(),down)
      set(start+side,id,rest[start+side],offset,v(scale,length/axis.length(),scale),q)
    }
    segment('leg','shin',i,v(side*.089,0,0),.423)
    segment('shin','shoe',i+1,v(side*.089,-.423,0),.414)
    const ankle=rest['shoe'+side]
    set('shoe'+side,i+2,ankle,v(side*.089,-.837,0),v(scale,.083/ankle.y,scale))
    segment('arm','elbow',i+3,v(side*.21,.456,0),.294)
    segment('elbow','hand',i+4,v(side*.21,.162,0),.27)
    set('hand'+side,i+5,rest['hand'+side],v(side*.21,-.108,0),v(scale,scale,scale))
  }
  return jointNames.map(name=>{
    assert(target[name],'unknown joint '+name)
    return target[name]
  })
}

// Transform each bind vertex through the GLB weights. Retain all influences
// (including twist across the cuffs) and sum joints merged by the mapping.
export function retarget(student){
  const transforms=bindTransforms(student)
  for(const mesh of student.meshes){
    const {pos,normal:normals,skin,weights}=mesh
    const count=pos.length/3
    const nextPos=new Float32Array(pos.length),nextNormals=new Float32Array(pos.length)
    const nextSkin=new Uint8Array(skin.length),nextWeights=new Float32Array(weights.length)
    for(let i=0;i<count;i++){
      point.set(0,0,0)
      normal.set(0,0,0)
      let used=0
      for(let j=i*4;j<i*4+4;j++){
        const w=weights[j]
        if(w<=0)continue
        const {origin,dest,size,rotate,id}=transforms[skin[j]]
        p.fromArray(pos,i*3).sub(origin).applyQuaternion(rotate).multiply(size).add(dest)
        n.fromArray(normals,i*3).applyQuaternion(rotate).divide(size).normalize()
        point.addScaledVector(p,w)
        normal.addScaledVector(n,w)
        let k=0
        while(k<used&&nextSkin[i*4+k]!==id)k++
        if(k===used)used++
        nextSkin[i*4+k]=id
        nextWeights[i*4+k]+=w
      }
      assert(used>0)
      // Keep soles anchored to the shoe and clear the shin under long jeans.
      if(mesh.name==='shoes'&&point.y<-.86){
        nextSkin[i*4]=point.x<0?6:12
        nextWeights.fill(0,i*4,i*4+4)
        nextWeights[i*4]=1
      }
      if(mesh.name==='skin'&&point.y<-.4){
        const legX=Math.sign(point.x)*.089
        point.x=legX+.84*(point.x-legX)
        point.z*=.84
      }
      point.toArray(nextPos,i*3)
      normal.normalize().toArray(nextNormals,i*3)
    }
    Object.assign(mesh,{pos:nextPos,normal:nextNormals,skin:nextSkin,weights:nextWeights})
  }
}
