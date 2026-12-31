// Run with Node 24. The sources are external, fully dressed campus GLBs.
// Runtime needs only the generated modules and Three's bundled decoder.
import {readFileSync,writeFileSync,readdirSync,mkdirSync} from 'node:fs'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {MeshoptEncoder as encoder,MeshoptSimplifier as simplify} from 'meshoptimizer'
import {packAtlas} from './atlas.mjs'
import {readStudent,retarget} from './retarget.mjs'

await Promise.all([encoder.ready,simplify.ready])
const folder=process.argv[2]
if(!folder)throw Error('Provide the folder containing the six numbered campus GLBs')
const out=fileURLToPath(new URL('../roam-src/students/',import.meta.url))
mkdirSync(out,{recursive:true})
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const table={
  // Per-part triangle targets for close-ups, regular pedestrians and the far field.
  skin:  [19300, 2050, 300],
  outfit:[ 4650, 1260, 420],
  jersey:[ 2500,  680, 160],
  shoes: [  880,  225,  55],
  eyes:  [  670,  140,   0],
  brow:  [  174,   48,   0],
  lash:  [  250,    0,   0],
  hair:  [ 2670,  640, 190]
}
const tags=Object.keys(table)

function levels(m){
  const {pos,normal,uv,weights,skin}=m
  const count=pos.length/3,stride=10
  const attributes=new Float32Array(count*stride)
  const locks=new Uint8Array(count)
  for(let i=0;i<count;i++){
    attributes.set(normal.subarray(3*i,3*i+3),i*stride)
    attributes.set(uv.subarray(2*i,2*i+2),i*stride+3)
    // Group influences by joint so a changing index order cannot create
    // artificial seams. Keep wrist, elbow, hip, knee and ankle bends smooth.
    for(let k=4*i;k<4*i+4;k++){
      if(skin[k]<4)continue
      const segment=(skin[k]-4)%6
      if(segment>0)attributes[i*stride+segment+4]+=weights[k]
    }
    const x=Math.abs(pos[i*3]),y=pos[i*3+1],z=pos[i*3+2]
    const face=m.name==='skin'&&y>.532&&y<.764
    if(face&&((z<-.101&&Math.abs(y-.671)<.015&&x<.055)||
      (z<-.104&&Math.abs(y-.607)<.018&&x<.035)||
      (x>.061&&z<.015&&y<.710)))locks[i]=1
  }
  const scale=simplify.getScale(pos,3)
  const target=[m.name==='skin'?.00084:.002,.013,.047]
  const list=[]
  let indices=m.indices
  for(let l=0;l<3;l++){
    const wanted=table[m.name][l]*3
    const boundary=l===0?locks:null
    if(!wanted){list.push(new Uint32Array());continue}
    if(indices.length>wanted){
      const influence=l===0?1:l===1?.48:.16
      const weights=[.009,.009,.009,.07,.07,.021,.021,.021,.021,.021].map(w=>w*influence)
      const [result]=simplify.simplifyWithAttributes(indices,pos,3,attributes,stride,
        weights,boundary,wanted,target[l]/scale,l?['Prune']:[])
      if(result.length)indices=result
    }
    list.push(indices.slice())
  }
  return list
}

function vertex(out,i,m,j){
  const off=i*20
  const b=Buffer.from(out.buffer,out.byteOffset+off,20)
  for(let k=0;k<3;k++)b.writeInt16LE(Math.round(m.pos[j*3+k]*24000),k*2)
  for(let k=0;k<2;k++)b.writeUInt16LE(Math.round(m.uv[j*2+k]*65535),6+k*2)
  for(let k=0;k<3;k++)b.writeInt8(Math.round(m.normal[j*3+k]*127),10+k)
  b[13]=tags.indexOf(m.name)
  let remaining=255
  for(let k=0;k<4;k++){
    b[14+(k>>1)]|=m.skin[j*4+k]<<((k%2)*4)
    // Allocate the fractional residual to the largest influence.
    if(k){
      const w=clamp(Math.round(m.weights[j*4+k]*255),0,remaining)
      b[16+k]=w
      remaining-=w
    }
  }
  b[16]=remaining
}
const base64=bytes=>Buffer.from(bytes).toString('base64')

async function compile(source){
  const student=readStudent(source)
  const {meshes,name,height}=student
  const original=meshes.reduce((a,m)=>a+m.indices.length/3,0)
  retarget(student)
  const atlas=await packAtlas(meshes)
  meshes.sort((a,b)=>tags.indexOf(a.name)-tags.indexOf(b.name))
  const colors=tags.map(tag=>meshes.find(m=>m.name===tag)?.color||[1,1,1])
  const segments=meshes.map(m=>levels(m))
  let count=0
  const offsets=[]
  const remap=segments.map(row=>{
    offsets.push(count)
    const [map,size]=encoder.reorderMesh(row[0],true,true)
    count+=size
    return map
  })
  assert(count<65536)
  const data=new Uint8Array(count*20)
  for(const [i,m] of meshes.entries()){
    for(let j=0;j<remap[i].length;j++)if(remap[i][j]!==0xffffffff)
      vertex(data,offsets[i]+remap[i][j],m,j)
  }
  const lod=[0,1,2].map(l=>{
    const size=segments.reduce((a,row)=>a+row[l].length,0)
    const idx=new Uint16Array(size)
    let k=0,hair=0
    for(const [i,row] of segments.entries()){
      if(meshes[i].name==='hair')hair=row[l].length
      for(const j of row[l]){
        const v=l?remap[i][j]:j
        assert(v!==0xffffffff&&v+offsets[i]<count)
        idx[k++]=v+offsets[i]
      }
    }
    return {size,hair,tri:base64(encoder.encodeIndexBuffer(new Uint8Array(idx.buffer),size,2))}
  })
  return {name,height,original,sha256:createHash('sha256').update(source).digest('hex'),
    colors,count,vertices:base64(encoder.encodeVertexBuffer(data,count,20)),lod,atlas:base64(atlas)}
}

const files=readdirSync(folder).filter(f=>/^[1-6]-.+\.glb$/i.test(f)).sort()
assert.equal(files.length,6,'expected six numbered GLBs')
for(const [i,file] of files.entries()){
  assert(file.startsWith((i+1)+'-'))
  const asset=await compile(readFileSync(join(folder,file)))
  const output='// Generated by tools/build-students.mjs. See ../../STUDENTS.md for attribution.\nexport default '+JSON.stringify(asset)+'\n'
  writeFileSync(join(out,'student'+(i+1)+'.js'),output)
  console.log(asset.name,asset.original,'→',asset.lod.map(l=>l.size/3),asset.count,'vertices',Buffer.byteLength(output),'bytes')
}
