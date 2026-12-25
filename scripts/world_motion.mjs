// Entry built only for the local CSU-World edition. Use the creator's original walk surfaces.
import {venueSurface} from '../campus-world/motion/venue_surface.mjs'
import {libraryMotion} from '../campus-world/motion/library_walk.mjs'
import {facultyWalk} from '../campus-world/motion/college_walk.mjs'
import {southWalk} from '../campus-world/motion/south_walk.mjs'
import {hillWalk} from '../campus-world/motion/hill_walk.mjs'
import {axes} from '../campus-world/motion/axis_walk.mjs'
import {musicAreas} from '../campus-world/motion/arts_walk.mjs'
import {publicRooms} from '../campus-world/motion/public_rooms.mjs'
import {crossing} from '../campus-world/motion/qing.mjs'
import {layerAt} from '../campus-world/motion/access.mjs'
import local from '../campus-world/motion/walk.json' with {type:'json'}

const world=globalThis.CSU_WORLD
local.h=world.nav.h.map(row=>row.map(y=>y*.001))
const venues=venueSurface(local)
const arts=musicAreas(local),hill=hillWalk(local),south=southWalk(local),axis=axes(local)
const lib=libraryMotion(local),college=facultyWalk(local),rooms=publicRooms(local)
function ground(x,z){
 const a=(x+2300)*.1,b=(z+1400)*.1,i=Math.floor(a),j=Math.floor(b),h=local.h
 const u=a-i,v=b-j
 return h[j][i]*(1-Math.max(u,v))+h[j+1][i+1]*Math.min(u,v)+
  h[j][i+1]*Math.max(0,u-v)+h[j+1][i]*Math.max(0,v-u)
}
world.motion=function motion(X,Z,eye=10000,collision=false){
 const x=(X-294.51)/(.999622535-.00000008375*(Z+1662.3))
 const z=(Z+1662.3-.000000041949*x*x)/(.99998017+.00000000066*(Z+1662.3))
 if(x< -2299||x>1499||z< -1399||z>2699)return null
 let q
 if(arts.active(x,z)&&(q=arts.where(x,z,eye)))return q
 if(hill.active(x,z)&&(q=hill.sample(x,z,eye)))return q
 if(south.active(x,z)&&(q=south.where(x,z,eye)))return {h:q.h,stop:collision&&!south.clear(x,z,eye)}
 if(lib.active(x,z)&&(q=lib.locate(x,z,eye)))return {h:q.h,stop:collision&&!lib.clear(x,z,eye),above:q.i>0}
 if(z>=506&&z<=551&&(q=lib.lake(x,z)))return {h:q.h,stop:!q.free,span:q.free}
 if(axis.active(x,z)&&(q=axis.where(x,z)))return {h:q.h,stop:collision&&!axis.clear(x,z)}
 if(college.active(x,z)){
  const height=college.sample(x,z,eye)
  if(height!=null){
   const layer=college.region(x,z,eye)
   return {h:height,stop:collision&&!college.clear(x,z,eye),above:['upper','landing','stair'].includes(layer)}
  }
 }
 q=layerAt(local.access,x,z,ground,eye)||crossing(local.overpass,x,z,ground,eye)
 if(q)return {h:q.y,stop:q.wall,span:true}
 const h=rooms.floor(x,z)
 if(h!=null)return {h,stop:collision&&!rooms.clear(x,z)}
 const hall=venues.floor(x,z)
 if(hall!=null)return {h:hall,stop:collision&&!venues.clear(x,z)}
 return null
}
