import * as T from 'three'
import {library,canopy,tile} from '../src/worldLayer.js'

const W=960,H=576,world=globalThis.CSU_WORLD
const output=document.querySelector('output'),main=document.querySelector('main')
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.setSize(W,H)
const lens=new T.PerspectiveCamera(51,W/H,.1,76)
function stage(){
 const group=new T.Scene()
 group.background=new T.Color(0xc4dfef)
 const sun=new T.DirectionalLight(0xfffaf1,2.49)
 sun.position.set(940,1230,600)
 group.add(sun,new T.HemisphereLight(0xe4f4ff,0xe3e4e6,1.83))
 return group
}
function render(scene,section){
 const canvas=document.createElement('canvas')
 canvas.width=W;canvas.height=H
 renderer.render(scene,lens)
 const ctx=canvas.getContext('2d',{willReadFrequently:true})
 ctx.drawImage(renderer.domElement,0,0)
 section.append(canvas)
 scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(o.isInstancedMesh)o.dispose()}})
 renderer.renderLists.dispose()
 return ctx.getImageData(0,0,W,H).data
}
async function reference(number,mat){
 const res=await fetch('/'+number+'.raw.gz')
 const buf=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 const scene=stage()
 let off=0
 while(off<buf.byteLength){
  const [id,flags,n,ni,tree]=new Uint32Array(buf,off,5)
  off+=20
  const geom=new T.BufferGeometry(),obj=new T.Mesh(geom,mat(id,flags))
  if(tree){
   const t=new Float32Array(buf,off,10)
   obj.position.fromArray(t,0);obj.quaternion.fromArray(t,3);obj.scale.fromArray(t,7);off+=40
  }
  for(const [name,width,type] of [['position',3,Float32Array],['normal',3,Float32Array],['uv',2,Float32Array],['color',4,Uint8Array]]){
   if(name==='uv'&&!(flags&1)||name==='color'&&!(flags&2))continue
   const a=new type(buf,off,n*width);off+=a.byteLength
   geom.setAttribute(name,new T.BufferAttribute(a,width,type===Uint8Array))
  }
  geom.setIndex(new T.BufferAttribute(new Uint32Array(buf,off,ni),1));off+=ni*4
  scene.add(obj)
 }
 return scene
}
async function packed(mat,x,z){
 const scene=stage(),trees=[]
 const parts=world.parts.filter(([id,x0,,z0,x1,,z1])=>id>=40000000||
    Math.hypot(Math.max(0,x0-x,x-x1),Math.max(0,z0-z,z-z1))<=112)
 for(let i=0;i<parts.length;i+=4)await Promise.all(parts.slice(i,i+4).map(async ([id])=>{
  const rows=await tile(id)
  if(id>=40000000){trees.push([id,rows]);return}
  for(const part of rows)scene.add(new T.Mesh(part.g,mat(part.mat,part.flags)))
 }))
 canopy(scene,trees,mat)(x,z,105,0)
 return scene
}
async function mainCheck(){
 const mat=await library()
 for(const [i,[label,x,y,z,tx,ty,tz]] of globalThis.cameras.entries()){
  output.textContent='正在核对 '+label
  const header=document.createElement('header'),section=document.createElement('section')
  main.append(header,section)
  lens.position.set(x,y,z);lens.lookAt(tx,ty,tz)
  const left=render(await reference(i,mat),section)
  const right=render(await packed(mat,x,z),section)
  let diff=0,changed=0
  for(let j=0;j<left.length;j+=4){
   let k=0
   for(let c=0;c<3;c++){const delta=Math.abs(left[j+c]-right[j+c]);diff+=delta;k=Math.max(k,delta)}
   if(k>3)changed++
  }
  const a=document.createElement('h2'),b=document.createElement('h2')
  a.textContent=label+'　·　原 GLB 近景'
  b.textContent='分块版　·　平均通道差 '+(diff/(W*H*3)).toFixed(4)+' / 255　·　差值超过 3 的像素 '+(100*changed/(W*H)).toFixed(3)+'%'
  header.append(a,b)
 }
 output.textContent='已核对 3 处近景。高差、远景裁剪、动态光影与交互需在游戏内复核。'
 renderer.dispose()
}
mainCheck().catch(e=>{output.textContent=e.message;console.error(e)})
