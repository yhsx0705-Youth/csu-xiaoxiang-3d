// Bake the same joint motion used in the game onto the fully dressed source GLBs.
// Accessories and the CSU print are game-time additions and intentionally independent.
import * as T from 'three'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {resolve,join} from 'node:path'
import assert from 'node:assert/strict'
import {poseCampusModel} from '../src/campusActor.js'

const output=resolve(process.argv[2]||'../六人角色模型')
mkdirSync(output,{recursive:true})
const uint=v=>{const b=Buffer.alloc(4);b.writeUInt32LE(v);return b}
for(let id=0;id<6;id++){
 const raw=readFileSync('campus-world/'+(71000000+id)+'.bin')
 const length=raw.readUInt32LE(12)
 const doc=JSON.parse(raw.subarray(20,length+20).toString())
 const chunks=[raw.subarray(28+length)]
 let offset=chunks[0].length
 assert.equal(doc.buffers[0].byteLength,offset)
 const nodes=doc.nodes.map(n=>{
  const item=new T.Group()
  item.name=n.name
  if(n.translation)item.position.fromArray(n.translation)
  return item
 })
 for(const [i,n] of doc.nodes.entries())for(const child of n.children||[])nodes[i].add(nodes[child])
 const figure=nodes[0]
 figure.userData=doc.nodes[0].extras
 function attribute(values,lanes){
  const buf=Buffer.from(new Float32Array(values).buffer)
  const bufferView=doc.bufferViews.push({buffer:0,byteOffset:offset,byteLength:buf.length})-1
  chunks.push(buf);offset+=buf.length
  const desc={bufferView,componentType:5126,type:['','SCALAR','','VEC3','VEC4'][lanes],count:values.length/lanes}
  if(lanes===1){desc.min=[values[0]];desc.max=[values.at(-1)]}
  return doc.accessors.push(desc)-1
 }
 doc.animations=[]
 for(const [name,seconds] of [['Idle',4],['Walk',1],['Wave',2],['Ride',3]]){
  const count=seconds*30,actor=poseCampusModel(figure,id,name==='Ride')
  const joint=doc.skins[0].joints
  const pos=[],rotations=new Map(joint.map(n=>[n,[]]))
  const times=[]
  for(let frame=0;frame<=count;frame++){
   const t=frame/count,phase=2*Math.PI*t
   actor.pose(phase,name==='Walk'?.98:0,.088*Math.sin(phase),name==='Ride'?.13*Math.sin(phase):0,seconds*Math.sin(phase)*.44)
   if(name==='Wave'){
    const wave=Math.sin(Math.PI*t)**.56
    actor.getObjectByName('arm1').rotation.z+=wave*1.34
    actor.getObjectByName('arm1').rotation.x+=wave*.33
    actor.getObjectByName('elbow1').rotation.z+=wave*(1.7+.34*Math.sin(phase*3))
   }
   actor.updateMatrixWorld(true);times.push(t*seconds)
   pos.push(...nodes[1].position.toArray())
   for(const n of joint){
    const q=nodes[n].quaternion
    assert(Math.abs(q.length()-1)<1e-5)
    rotations.get(n).push(...q.toArray())
   }
  }
  const anim={name,channels:[],samplers:[]}
  const input=attribute(times,1)
  function add(index,path,values,stride){
   assert(values.every(Number.isFinite))
   const sampler=anim.samplers.push({input,output:attribute(values,stride),interpolation:'LINEAR'})-1
   anim.channels.push({sampler,target:{node:index,path}})
  }
  add(1,'translation',pos,3)
  for(const [joint,values]of rotations)add(joint,'rotation',values,4)
  doc.animations.push(anim)
 }
 doc.buffers[0].byteLength=offset
 const json=Buffer.from(JSON.stringify(doc),'utf8')
 const jsonData=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)])
 const glb=Buffer.concat([Buffer.from('glTF'),uint(2),uint(28+jsonData.length+offset),uint(jsonData.length),Buffer.from('JSON'),jsonData,uint(offset),Buffer.from('BIN\0'),...chunks])
 assert.equal(glb.length,glb.readUInt32LE(8))
 const file=(id+1)+'-'+figure.userData.displayName+'.glb'
 writeFileSync(join(output,file),glb)
 console.log(file,glb.length,doc.animations.length,'clips')
}
