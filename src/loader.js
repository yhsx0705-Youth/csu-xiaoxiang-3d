import {world} from './worldGround.js'
import {waterGarden} from './riparian.js'
import * as T from 'three'
import {makeLake,glazing,skytexture} from './water.js'
import {garden} from './garden.js'
export async function unpack(buf,doc,offset,scene,draw,area){
 skytexture()
 const tex=await Promise.all(doc.images.map(async({name,bufferView,mimeType})=>{
  const v=doc.bufferViews[bufferView],blob=new Blob([new Uint8Array(buf,offset+v.byteOffset,v.byteLength)],{type:mimeType})
  const t=new T.Texture(await createImageBitmap(blob,{colorSpaceConversion:'none'}))
  t.flipY=false;t.colorSpace=name.endsWith('_n')?T.NoColorSpace:T.SRGBColorSpace
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;t.needsUpdate=true;return t
 }))
 const mats=doc.materials.map(({name,extras,pbrMetallicRoughness:p,normalTexture})=>{
  const params={vertexColors:true,side:T.DoubleSide,color:new T.Color().setScalar(extras.gain)}
  if(p.baseColorTexture)params.map=tex[p.baseColorTexture.index]
  let m
  if(normalTexture){
   m=new T.MeshStandardMaterial({...params,roughness:.89,normalMap:tex[normalTexture.index],normalScale:new T.Vector2(.42,.42)})
  }else m=new T.MeshLambertMaterial(params)
  if(extras.window)glazing(m)
  m.name=name;return m
 })
 function attr(idx){
  const a=doc.accessors[idx],v=doc.bufferViews[a.bufferView],c=a.componentType===5121,k=c?4:a.type==='VEC2'?2:3
  return new T.BufferAttribute(new (c?Uint8Array:Float32Array)(buf,offset+v.byteOffset,a.count*k),k,c)
 }
 let models={}
 for(let {name,primitives} of doc.meshes){
  if(name==='图书馆 · 树冠'||name==='清水路 · 禁行边界')continue

  for(let {attributes:a,material:id} of primitives){
   let g=new T.BufferGeometry(),mat=mats[id]
   if(name.endsWith(' · 玻璃'))mat=new T.MeshBasicMaterial({color:0xaccfe7,transparent:true,opacity:.145,side:T.DoubleSide,depthWrite:false})
   if(name==='图书馆 · 电子屏'||name.endsWith(' · 灯箱'))mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
   g.setAttribute('position',attr(a.POSITION));g.setAttribute('normal',attr(a.NORMAL));g.setAttribute('color',attr(a.COLOR_0))
   if(a.TEXCOORD_0!==undefined)g.setAttribute('uv',attr(a.TEXCOORD_0))
   if(name.startsWith('_')){models[name]=g;continue}
   if(mat.name==='lake'){scene.add(makeLake(g,draw));continue}
   if(name.endsWith(' · 灯串'))mat=new T.MeshBasicMaterial({color:0xffbd54,side:T.DoubleSide})
   let m=new T.Mesh(g,mat);m.name=name;m.receiveShadow=true;m.castShadow=!['grass','road','pavers','brick','canal'].includes(mat.name)&&!name.includes('地形')
   scene.add(m)
  }
 }
 if(world)return models
 const bark=new T.TextureLoader().load('data:image/jpeg;base64,BARKFILE')
 bark.colorSpace=T.SRGBColorSpace;bark.wrapT=T.RepeatWrapping;bark.repeat.y=2
 garden(scene,area,bark)
 waterGarden(scene,area,bark)
 return models
}
