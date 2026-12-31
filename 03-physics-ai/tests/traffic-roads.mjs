// From the repository root: node 03-physics-ai/tests/traffic-roads.mjs
// Uses the official assets-v2 data and Blender's alpha tag 3 (asphalt).
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {inflateSync} from 'node:zlib'
import {campuses} from '../../02-story-gameplay/roam-src/places-3campus.js'
import {circuitPoints, makeCircuit, follow} from '../roam-src/traffic-routes.js'

function readZone(id,[ox,oy,oz]){
  const bytes=readFileSync(new URL('../../runtime/data/'+id+'.js',import.meta.url),'ascii')
  const raw=inflateSync(Buffer.from(bytes.slice(bytes.indexOf("'",bytes.indexOf(',')+1)+1,bytes.lastIndexOf("'")),'base64'))
  let offset=raw.readUInt32LE()+4
  const H=JSON.parse(raw.toString('utf8',4,offset))
  const {w,h,bounds:[x0,,z0],rate}=H
  const grid=new Int16Array(raw.buffer,raw.byteOffset+offset,w*h)
  offset+=w*h*2+H.trees*10+H.lights*6
  const road=new Uint8Array(w*h)
  // Rasterise only the lane surface. Use the same quantisation as zone.ground().
  for(const [count,,x,,z,sx,,sz] of H.chunks){
    const xyz=new Uint16Array(raw.buffer,raw.byteOffset+offset,count*9)
    offset+=count*18
    for(let t=0;t<count;t++){
      if(raw[offset+t*4+3]!==3)continue
      const X=k=>(x+xyz[9*t+k*3]*sx-x0)*rate
      const Z=k=>(z+xyz[9*t+k*3+2]*sz-z0)*rate
      const a=X(0),b=Z(0),c=X(1),d=Z(1),u=X(2),v=Z(2)
      const det=(c-a)*(v-b)-(u-a)*(d-b)
      if(Math.abs(det)<1e-8)continue
      const l=Math.max(0,Math.ceil(Math.min(a,c,u))),r=Math.min(w-1,Math.floor(Math.max(a,c,u)))
      const top=Math.max(0,Math.ceil(Math.min(b,d,v))),bottom=Math.min(h-1,Math.floor(Math.max(b,d,v)))
      for(let j=top;j<=bottom;j++)for(let i=l;i<=r;i++){
        const s=((i-a)*(v-b)-(j-b)*(u-a))/det,q=((c-a)*(j-b)-(d-b)*(i-a))/det
        if(Math.min(s,q,1-s-q)>=-.0001)road[j*w+i]=1
      }
    }
    offset+=count*(H.faceMaterials==='u16'?6:4)
  }
  assert.equal(offset,raw.length)
  const index=(x,z)=>{
    const i=Math.round((x-ox-x0)*rate),j=Math.round((z-oz-z0)*rate)
    return i<1||j<1||i>=w-1||j>=h-1?-1:j*w+i
  }
  return {H,ground:(x,z)=>grid[index(x,z)]/100+oy,asphalt:(x,z)=>road[index(x,z)]===1}
}

for(const {id,origin} of campuses){
  const zone=readZone(id,origin)
  for(const knots of circuitPoints({id,campuses})){
  const route=makeCircuit(knots,zone.ground)
  assert(route,'Disconnected terrain: '+id)
  let worst=0,wheel=0
  let hits=0,offRoad=0,steep=0,n=0,minRadius=Infinity
  const examples={}
  for(let d=0;d<route.length;d+=.20){
    const c=follow(route,d,{})
    n++
    const sin=Math.sin(c.yaw),cos=Math.cos(c.yaw)
    const bad=key=>examples[key]??=[c.x.toFixed(1),c.z.toFixed(1),d.toFixed(1)]
    minRadius=Math.min(minRadius,1/Math.abs(c.curvature))
    if(!zone.asphalt(c.x,c.z)){offRoad++;bad('asphalt')}
    for(let i=-8;i<=8;i++)for(let j=-4;j<=4;j++){
      const x=c.x+(i*sin+j*cos)/4,z=c.z+(i*cos-j*sin)/4
      const y=zone.ground(x,z)
      if(y < -200||!Number.isFinite(y)){hits++;bad('footprint')}
      else {
        const delta=Math.abs(c.y+(i*c.rise+j*c.cross)*.25-y)
        worst=Math.max(worst,delta)
        if(Math.abs(i)===5&&Math.abs(j)===3)wheel=Math.max(wheel,delta)
        if(delta>.42){steep++;bad('grade')}
      }
    }
  }
  console.log(id,{length:route.length.toFixed(1),minRadius:minRadius.toFixed(2),n,offRoad,hits,steep,worst,wheel,examples})
  if(hits||offRoad||steep||minRadius<3.65)process.exitCode=1
  }
}
