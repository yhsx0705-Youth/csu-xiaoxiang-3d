// Release assets-v2. Road centrelines are extracted from
// actual asphalt faces (tint.a == 3), eroded against the 0.5 m navigation grid.
// Knots are metre offsets from a named places-3campus landmark, not lat/lon.
// Data © OpenStreetMap contributors, ODbL. See tests/traffic-roads.mjs.
const ROUTES = {
  yuelu: {
    from: '南校门',
    points: [
      [-34,-254], [-49,-269], [-67.5,-275.5], [-76,-284.5], [-81.5,-298],
      [-141,-694], [-82,-700.5], [-68.5,-704.5], [-50.5,-705], [-46.5,-701],
      [8.5,-313.5], [29.5,-315.5], [33.5,-310], [66,-258], [75,-205.5],
      [79,-159.5], [74.5,-156], [56,-152.5], [-16.5,-143.7], [-6.5,-73],
      [-1.8,-51], [-11,-50], [-12.2,-72], [-21.5,-143], [-32,-231.5]
    ]
  },
  lunan: {
    from: '半月湖',
    points: [
      [-97,-123.5], [-86.5,-15.5], [-84,-6], [-74,4], [-74.5,14],
      [-81,20.5], [-105,17.5], [-127.5,34.5], [-174,39.85], [-204.5,47],
      [-228,49.5], [-314.5,47.5], [-364,51.5], [-370.5,52.5], [-374.5,56.5],
      [-356,199.5], [-351,210.5], [-308,255], [-289.5,292.5], [-269.5,316],
      [-237.5,339], [-230.5,339.5], [-199,352], [-177.5,368.5], [-148,378],
      [-109,378], [-104,371], [-102,339.5], [-91.5,331], [-39.5,333],
      [-3.5,330.5], [3,325], [-23.5,55.5], [-30.5,39.5], [-62,10],
      [55.5,-3.5], [47,-100], [43,-131], [39,-136.5]
    ]
  },
  xiaoxiang: {
    from: '东门',
    points: [
      [-599.5,135], [-598.5,151.5], [-588.5,172.5], [-526,263.5], [-515,273],
      [-515,288.5], [-519.5,297.5], [-552.5,328.5], [-575,344], [-603,357.5],
      [-643.5,368], [-680.5,368], [-719,361.5], [-772.5,342], [-870,295.5],
      [-900.5,284], [-937.5,277.5], [-944.5,270.5], [-942,152.5], [-944.5,40],
      [-943,15], [-938,10], [-666,9.5], [-662,13.5], [-660.5,84],
      [-656.5,131], [-652.5,135]
    ]
  }
}

export function routePoints(s) {
  const route = ROUTES[s.id]
  const campus = s.campuses?.find(c => c.id === s.id)
  const origin = campus?.places.find(p => p.name === route?.from)
  if (!route || !origin) return []
  return route.points.map(([x, z]) => [origin.x + x, origin.z + z])
}

export function circuitPoints(s){
  const roads=[routePoints(s)]
  if(s.id==='xiaoxiang'){
    const gate=s.campuses?.find(c=>c.id===s.id)?.places.find(p=>p.name==='东门')
    if(gate){
      const offsets=[[-56,25 ], [-68,-50],[-48,-50],[-49,-69],[-13,-72],[-7,-85],[10,-75],[14,-52],[20,-48],[22,22],[1,16],[-17,19],[-36,24]]
      roads.push(offsets.map(([x,z])=>[x+gate.x,z+gate.z]))
    }
  }
  return roads
}

// S.side points left when facing increasing path.t in the X/Z world. Stay
// right on each leg. Turn around on the straight before the gate junctions
// instead of crossing the curb on the sharp last bends of 麓山南路.
export function municipalCircuit(path, gates, ground){
  const {S,width}=path
  const end=S.length-1, inset=Math.ceil(22*end/path.len)
  if(end<=2*inset)return null
  const points=[],radius=width*.46
  for(const sign of [1,-1]){
    const first=sign===1?inset:end-inset, last=end-first
    for(let i=first;i!==last+sign;i+=sign){
      const {c,side}=S[i]
      points.push([c.x-sign*radius*side.x,c.z-sign*radius*side.z])
    }
    const {c,side}=S[last]
    for(let j=1;j<16;j++){
      const a=j*Math.PI/16,forward=sign*radius*Math.sin(a),left=-sign*radius*Math.cos(a)
      points.push([c.x+left*side.x-forward*side.z,c.z+left*side.z+forward*side.x])
    }
  }
  const route=makeCircuit(points,ground)
  if(!route)return null
  route.id=path.id
  route.stops=[]
  // Intersect the two actual lane trajectories with each physical gantry.
  // Arc lengths differ on bends, so the centreline fraction isn't sufficient.
  for(const gate of gates){
    const along=p=>(p.x-gate.x)*gate.dx+(p.z-gate.z)*gate.dz
    for(let i=1;i<route.samples.length;i++){
      const a=route.samples[i-1],b=route.samples[i]
      const u=along(a),v=along(b)
      if((u<0)===(v<0)||Math.hypot(b.x-gate.x,b.z-gate.z)>width)continue
      route.stops.push(a.s+(b.s-a.s)*u/(u-v))
    }
  }
  return route
}

// Estimate a support plane from the four wheel contacts. Three neighbouring
// samples suppress discrete 0.5 m height-grid jitter, never bridging invalid cells.
function fitGround(samples, ground){
  const n=samples.length, axle=1.225, halfTrack=.86
  for(const p of samples){
    const dx=Math.sin(p.yaw), dz=Math.cos(p.yaw)
    const h=(u,v)=>ground(p.x+u*dx+v*dz,p.z+u*dz-v*dx)
    const fl=h(axle,-halfTrack),fr=h(axle,halfTrack)
    const rl=h(-axle,-halfTrack),rr=h(-axle,halfTrack)
    if(![fl,fr,rl,rr].every(y=>Number.isFinite(y)&&y>-200))return false
    p.surface=(fl+fr+rl+rr)*.25
    p.long=(fl+fr-rl-rr)/(4*axle)
    p.bank=(fr+rr-fl-rl)/(4*halfTrack)
  }
  for(let i=0;i<n;i++){
    const p=samples[i],a=samples[(i+n-1)%n],b=samples[(i+1)%n]
    p.y=(a.surface+p.surface*2+b.surface)*.25
    p.rise=(a.long+p.long*2+b.long)*.25
    p.cross=(a.bank+p.bank*2+b.bank)*.25
    const grade=Math.hypot(p.rise,p.cross)
    p.limit=Math.min(p.limit,10.4/Math.sqrt(1+13*grade*grade))
  }
  return true
}

export function makeCircuit(points, ground) {
  if (points.length < 3) return null
  const samples = []
  const nodes = points.map(([x,z], i) => {
    const [a,b] = points[(i+points.length-1) % points.length]
    const [u,v] = points[(i+1) % points.length]
    const incoming = Math.hypot(x-a,z-b), outgoing = Math.hypot(u-x,v-z)
    const turn = Math.atan2(Math.abs((x-a)*(v-z)-(z-b)*(u-x)),(x-a)*(u-x)+(z-b)*(v-z))
    // Clip an 8 metre corner fillet to the available roadway on either side.
    const trim = Math.min(incoming*.45,outgoing*.45,7*Math.tan(turn*.5))
    return {x,z,trim,weight:Math.cos(turn*.5),ax:x-(x-a)*trim/incoming,az:z-(z-b)*trim/incoming,
      bx:x+(u-x)*trim/outgoing,bz:z+(v-z)*trim/outgoing}
  })
  let length = 0
  function add(x,z) {
    const last = samples.at(-1)
    const d = last ? Math.hypot(x-last.x,z-last.z) : 0
    if (last && d < .001) return
    length += d
    samples.push({x,z,y:ground(x,z),s:length})
  }
  for (let i=0;i<nodes.length;i++) {
    const p=nodes[i], prev=nodes[(i+nodes.length-1)%nodes.length]
    const straight=Math.ceil(Math.hypot(p.ax-prev.bx,p.az-prev.bz)/.5)
    for(let j=0;j<straight;j++){
      const t=j/straight
      add(prev.bx+(p.ax-prev.bx)*t,prev.bz+(p.az-prev.bz)*t)
    }
    const curve=Math.ceil(p.trim*5)
    for(let j=0;j<curve;j++){
      const t=j/curve, q=1-t
      const w=2*t*q*p.weight, denominator=q*q+w+t*t
      add((q*q*p.ax+w*p.x+t*t*p.bx)/denominator,(q*q*p.az+w*p.z+t*t*p.bz)/denominator)
    }
  }
  const n=samples.length
  if(n<4) return null
  length+=Math.hypot(samples[n-1].x-samples[0].x,samples[n-1].z-samples[0].z)
  for(let i=0;i<n;i++){
    const p=samples[i], a=samples[(i+n-1)%n], b=samples[(i+1)%n]
    if (!Number.isFinite(p.y) || p.y < -200 || Math.abs(a.y-p.y)>.35) return null
    p.yaw=Math.atan2(b.x-a.x,b.z-a.z)
    const da=Math.hypot(p.x-a.x,p.z-a.z), db=Math.hypot(b.x-p.x,b.z-p.z)
    p.curvature=2*((p.z-a.z)*(b.x-p.x)-(p.x-a.x)*(b.z-p.z))/(da*db*Math.hypot(b.x-a.x,b.z-a.z))
    p.limit=Math.min(10.4,Math.sqrt(2.55/Math.max(.001,Math.abs(p.curvature))))
  }
  if(!fitGround(samples,ground))return null
  // Propagate comfortable braking distances backwards, including the seam.
  for(let i=2*n-1;i>=0;i--){
    const p=samples[i%n],next=samples[(i+1)%n]
    p.limit=Math.min(p.limit,Math.sqrt(next.limit*next.limit+5.6*Math.hypot(next.x-p.x,next.z-p.z)))
  }
  return {length,samples}
}

export function follow(route, distance, out) {
  const {length,samples}=route
  const s=((distance%length)+length)%length
  let i=0, hi=samples.length
  while(i+1<hi){
    const m=(i+hi)>>1
    if(samples[m].s<=s)i=m
    else hi=m
  }
  const a=samples[i],b=samples[hi%samples.length], t=(s-a.s)/((b.s||length)-a.s)
  out.s=s
  out.x=a.x+t*(b.x-a.x)
  out.y=a.y+t*(b.y-a.y)
  out.rise=a.rise+t*(b.rise-a.rise)
  out.cross=a.cross+t*(b.cross-a.cross)
  out.z=a.z+t*(b.z-a.z)
  const delta=b.yaw-a.yaw
  out.yaw=a.yaw+t*Math.atan2(Math.sin(delta),Math.cos(delta))
  out.limit=a.limit+t*(b.limit-a.limit)
  out.curvature=a.curvature+t*(b.curvature-a.curvature)
  return out
}
