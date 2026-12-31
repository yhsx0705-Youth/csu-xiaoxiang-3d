// Pack the existing GLB maps into one mobile-friendly WebP per student.
// Padding and clamped UVs keep neighbouring tiles apart through the first mips.
import {readFileSync} from 'node:fs'
import jpeg from 'jpeg-js'
import {PNG} from 'pngjs'
import encode,{init} from '@jsquash/webp/encode.js'

const wasm=readFileSync(new URL(import.meta.resolve('@jsquash/webp/codec/enc/webp_enc.wasm')))
await init(await WebAssembly.compile(wasm))

const width=1792,height=1536,pad=6
const tiles={
  skin:[0,0,1024],outfit:[1024,0,768],hair:[1024,768,768],
  shoes:[0,1024,384],eyes:[384,1024,384],
  brow:[768,1024,256],lash:[768,1280,256],
  jersey:[0,1408,128]
}

function jersey(mesh){
  // Front UVs of the three pullovers were authored with a square print area.
  const size=128,data=new Uint8ClampedArray(size*size*4)
  const fabric=mesh.color.map(c=>Math.round((1.055*c**(1/2.4)-.055)*255))
  mesh.color=[1,1,1]
  const type=['11110111101001','10000100001001','10000111101001','10000000101001','11110111101111']
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const row=Math.floor((y-56)/3),col=Math.floor((x-43)/3)
    const logo=type[row]?.[col]==='1'||(y===75&&x>=43&&x<85)
    const weave=(x%3===0?2:-1)+(y%3===0?3:-1)
    const i=(y*size+x)*4
    for(let q=0;q<3;q++)data[i+q]=logo?[255,246,227][q]:fabric[q]+weave
    data[i+3]=255
  }
  return {width:size,height:size,data}
}

const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x))
function packMap(out,mesh){
  const [left,top,size]=tiles[mesh.name]
  const src=mesh.name==='jersey'?jersey(mesh):
    mesh.image[0]===137?PNG.sync.read(mesh.image):jpeg.decode(mesh.image,{useTArray:true})
  const inside=size-2*pad
  const range=(n,i)=>{
    const k=clamp(i-pad,0,inside-1)
    return [Math.floor(k*n/inside),Math.max(Math.floor(k*n/inside)+1,Math.floor((k+1)*n/inside))]
  }
  const columns=Array.from({length:size},(_,x)=>range(src.width,x))
  for(let y=0;y<size;y++){
    const [y0,y1]=range(src.height,y)
    for(let x=0;x<size;x++){
      const [x0,x1]=columns[x]
      let r=0,g=0,b=0,a=0
      for(let j=y0;j<y1;j++)for(let k=x0;k<x1;k++){
        const q=(j*src.width+k)*4,weight=src.data[q+3]
        r+=src.data[q]*weight
        g+=src.data[q+1]*weight
        b+=src.data[q+2]*weight
        a+=weight
      }
      const dst=((y+top)*width+x+left)*4
      const inv=a?1/a:0
      out[dst]=r*inv;out[dst+1]=g*inv;out[dst+2]=b*inv
      out[dst+3]=a/((x1-x0)*(y1-y0))
    }
  }
  for(let i=0;i<mesh.uv.length;i+=2){
    mesh.uv[i]=(left+pad+.5+clamp(mesh.uv[i],0,1)*(inside-1))/width
    mesh.uv[i+1]=(top+pad+.5+clamp(mesh.uv[i+1],0,1)*(inside-1))/height
  }
}

export async function packAtlas(meshes){
  const data=new Uint8ClampedArray(width*height*4)
  for(const mesh of meshes)packMap(data,mesh)
  const result=await encode({width,height,data},{quality:85,alpha_quality:86,method:5})
  return Buffer.from(result)
}
