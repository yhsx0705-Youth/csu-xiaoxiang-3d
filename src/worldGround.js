// Metric mesh origin (112.935E,28.17N) -> the shared GTA coordinates.
// All scene users, including moving vehicles, use exactly the same ground function.
export const world=globalThis.CSU_WORLD || null
export const enhanced=!!world?.landscape&&new URLSearchParams(globalThis.location?.search).get('look')!=='base'
const nav=world?.nav
const blocks=new Map()
const id=(x,z)=>Math.floor(x/20)*10000+Math.floor(z/20)
function insert(bounds,kind,value,r=0){
 const xs=bounds.map(q=>q[0]),zs=bounds.map(q=>q[1])
 for(let x=Math.floor((Math.min(...xs)-r)/20);x<=Math.floor((Math.max(...xs)+r)/20);x++)
  for(let z=Math.floor((Math.min(...zs)-r)/20);z<=Math.floor((Math.max(...zs)+r)/20);z++){
   const key=x*10000+z
   if(!blocks.has(key))blocks.set(key,{walls:[],trees:[],water:[],buildings:[],spans:[],roads:[]})
   blocks.get(key)[kind].push(value)
  }
}
function inside(x,z,p){
 let hit=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const [a,b]=p[i],[u,v]=p[j]
  if((b>z)!=(v>z)&&x<a+(u-a)*(z-b)/(v-b))hit=!hit
 }
 return hit
}
function within(x,z,[outer,holes]){
 return inside(x,z,outer)&&!holes.some(h=>inside(x,z,h))
}
function distSq(x,z,a,b,u,v){
 const dx=u-a,dz=v-b
 const f=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
 return (x-a-f*dx)**2+(z-b-f*dz)**2
}
if(nav){
 // At the gate the source footprint includes the open span. Keep just its surveyed piers.
 for(const b of nav.blocks)if(b[2]!=='1023634498')insert(b[0],'buildings',b)
 for(const item of nav.water)insert(item[0],'water',item)
 for(const w of nav.walls)insert([w.slice(0,2),w.slice(2)],'walls',w,.34)
 for(const p of nav.trees)insert([p],'trees',p,.27)
 for(const [points,width] of nav.roads){
  for(let k=1;k<points.length;k++)insert([points[k-1],points[k]],'roads',[...points[k-1],...points[k],width/2],width/2)
 }
 for(const [points,width] of nav.crossings){
  for(let k=1;k<points.length;k++)insert([points[k-1],points[k]],'spans',[...points[k-1],...points[k],width/2],width/2)
 }
}
export function worldWater(x,z){
 if(world?.motion?.(x,z)?.span)return false
 const group=blocks.get(id(x,z))
 return !!group&&group.water.some(w=>within(x,z,w))&&!group.spans.some(([a,b,c,d,w])=>distSq(x,z,a,b,c,d)<w*w)
}
export function worldObstacle(x,z,r=.3,eye=10000){
 const surface=world?.motion?.(x,z,eye,true)
 if(surface?.stop)return true
 if(surface?.above||surface?.span)return false
 if(x>-511&&x< -497&&Math.abs(z+1399.8+.095*(x+504.3))<1.59&&Math.abs(x+504.3)>3.5&&Math.abs(x+504.3)<5.94)return true
 const group=blocks.get(id(x,z))
 if(!group)return false
 if(group.trees.some(([a,b])=>(x-a)**2+(z-b)**2<.27**2))return true
 if(group.walls.some(([a,b,c,d])=>distSq(x,z,a,b,c,d)<r*r))return true
 return !surface&&group.buildings.some(b=>within(x,z,b))
}
export function ground(x,z){
 // Invert the local projection, then interpolate on the same diagonal as the GLB.
 const rx=x-294.51,rz=z+1662.3
 const east=rx/(.999622535-.00000008375*rz)
 const south=(rz-.000000041949*east*east)/(.99998017+.00000000066*rz)
 const u=Math.min(379.999999,Math.max(0,(east+2300)*.1))
 const v=Math.min(409.999999,Math.max(0,(south+1400)*.1))
 const i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,h=nav.h
 return .001*(a>=b?h[j][i]*(1-a)+h[j][i+1]*(a-b)+h[j+1][i+1]*b:
  h[j][i]*(1-b)+h[j+1][i]*(b-a)+h[j+1][i+1]*a)
}
export function worldFloor(x,z,eye=10000){
 const refined=world.motion?.(x,z,eye)
 if(refined&&Number.isFinite(refined.h))return refined.h
 const h=ground(x,z),group=blocks.get(id(x,z))
 const inStrip=([a,b,c,d,w])=>distSq(x,z,a,b,c,d)<=w*w
 const bridge=group?.spans.some(inStrip)
 let y=h+(bridge ? .2 : (group?.roads.some(inStrip) ? .19 : .01))
 // Only walkable upward-facing surfaces are indexed. Roads take precedence over grass.
 const surfaces=support.get(id(x,z))
 if(surfaces)for(const p of surfaces){
  if(x<p.x0||x>p.x1||z<p.z0||z>p.z1)continue
  const dx=x-p.x,dz=z-p.z
  const a=dx*p.a+dz*p.b,b=dx*p.c+dz*p.d
  if(a<0||b<0||a+b>1)continue
  const actual=p.y+a*p.u+b*p.v
  if(actual<=h+(bridge?4.5:.46)&&actual>h-.08)y=Math.max(y,actual+.008)
 }
 return y
}
// Index the visible deck triangles themselves so that moving actors, wheels and contact
// shadows share the same continuous surface. Unloading a tile frees its index as well.
const support=new Map()
export function bindSurface(geometry,material,owner){
 if(![2,3,5,7,15,25,30].includes(material))return
 const attr=geometry.attributes.position,index=geometry.index.array
 for(let i=0;i<index.length;i+=3){
  const j=index[i],k=index[i+1],l=index[i+2]
  const x=attr.getX(j),z=attr.getZ(j),y=attr.getY(j)
  const X=attr.getX(k),Z=attr.getZ(k),U=attr.getX(l),W=attr.getZ(l)
  const u=attr.getY(k)-y,v=attr.getY(l)-y,dx=X-x,dz=Z-z,ex=U-x,ez=W-z
  const det=dx*ez-dz*ex
  if(Math.abs(det)<.1||Math.abs(u*ez-v*dz)>Math.abs(det)*.75||Math.abs(v*dx-u*ex)>Math.abs(det)*.75)continue
  if(Math.abs(y-ground(x,z))>5)continue
  const p={x,y,z,u,v,a:ez/det,b:-ex/det,c:-dz/det,d:dx/det,
    x0:Math.min(x,X,U),x1:Math.max(x,X,U),z0:Math.min(z,Z,W),z1:Math.max(z,Z,W),owner}
  for(let ix=Math.floor(p.x0/20);ix<=Math.floor(p.x1/20);ix++)
   for(let iz=Math.floor(p.z0/20);iz<=Math.floor(p.z1/20);iz++){
    const key=ix*10000+iz
    if(!support.has(key))support.set(key,[])
    support.get(key).push(p);owner.cells.add(key)
   }
 }
}
export function freeSurface(owner){
 for(const key of owner.cells){
  const keep=support.get(key).filter(p=>p.owner!==owner)
  if(keep.length)support.set(key,keep)
  else support.delete(key)
 }
 owner.cells.clear()
}
