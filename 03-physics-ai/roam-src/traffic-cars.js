import * as T from 'three';

// Coordinates in metres. +Z is forward, Y=0 is the road. The overhangs and
// mirrors fit the collision envelope (half-width 1, half-length 2).
const AXLE = 1.225;
const TRACK = .754;
const RADIUS = .315;
const TAU = 2 * Math.PI;
const shells = new Map();
const rigs = new WeakMap();
const SIDES = [-1, 1];
const STYLES = [
  // roof height, rear roof edge, front roof edge, top half-width, trunk edge
  [1.47, -.94, .35, .641, -1.57],  // fastback
  [1.57, -1.38, .49, .688, -1.77], // hatch
  [1.62, -1.29, .42, .702, -1.74], // estate
];
const PAINT = 0, GLASS = 1, TRIM = 2, ALLOY = 3, HEAD = 4, BRAKE = 5, AMBER = 6;
const WHITE = 0xffffff, DARK = 0x182027, RUBBER = 0x212328, SILVER = 0xa9b6bb;

function buildShell(style, far) {
  const [height, back, front, roofX, tail] = STYLES[style];
  const positions = [], colors = [], tags = [], indices = [];
  const tint = new T.Color();
  // Each vertex belongs to one material and one axle. Sharing a buffer lets
  // the renderer submit the whole vehicle, including its wheels, in one call.
  function strip(part, color, rings, axle = 0) {
    const width = rings[0].length;
    tint.setHex(color);
    for (let j = 0; j < rings.length; ++j) {
      for (let k = 0; k < width; ++k) {
        const i = positions.length / 3;
        positions.push(...rings[j][k]);
        colors.push(tint.r, tint.g, tint.b);
        tags.push(part, axle);
        if (j && k) indices.push(i - width - 1, i - 1, i, i, i - width, i - width - 1);
      }
    }
  }
  const quad = (tag, color, a, b, c, d, axle) => strip(tag, color, [[a,b],[d,c]], axle);
  const box = (tag, color, x, y, z, w, h, l) => {
    // Keep metal bevels sharp by not sharing normals across faces.
    for (const s of SIDES) {
      const a = x + s*w/2, b = y + s*h/2, c = z + s*l/2;
      const A = x - s*w/2, B = y - s*h/2, C = z - s*l/2;
      quad(tag, color, [a,b,c],[A,b,c],[A,B,c],[a,B,c]);
      quad(tag, color, [a,b,c],[a,b,C],[a,B,C],[a,B,c]);
      quad(tag, color, [a,b,c],[A,b,c],[A,b,C],[a,b,C]);
    }
  };

  const belt = z => .866 + (height-1.47)*.38 - .04*z - .072*Math.max(0,z-1.08);
  const width = z => .879 - .017*Math.cos(z*2.03) - .132*Math.max(0, (Math.abs(z)-1.64)/.31)**2;
  function arch(z) {
    const t = Math.abs(Math.abs(z)-AXLE);
    if (t >= .412) return .195;
    if (t >= .368) return .195 + (.412-t)*(.12/.044);
    return RADIUS + Math.sqrt(.368**2-t*t);
  }
  const stations = [-1.95,-1.91,-1.83,-1.68,-.55,0,.55,1.68,1.83,1.91,1.95];
  for (const s of SIDES) {
    const n = far ? 4 : 12;
    stations.push(s*AXLE-.412, s*AXLE+.412);
    for (let i=0;i<=n;i++) stations.push(s*AXLE+.368*Math.cos(i*Math.PI/n));
  }
  stations.sort((a,b)=>a-b);
  const sides = s => stations.map(z=>{
    const x=s*width(z), low=arch(z), y=belt(z);
    const flank=[[x*.955,low,z],[x,low+(y-low)*.28,z],[x*.993,y-.055,z],[x*.961,y,z],[x*.82,y+.035,z]];
    if(!far)flank.push([x*.685,y+.044,z],[x*.644,y+.038,z]);
    return [...flank,[0,y+.053,z]];
  });
  for (const s of SIDES) {
    strip(PAINT,WHITE,sides(s));
    strip(TRIM,DARK,stations.map(z=>{
      const x=s*width(z), y=arch(z);
      return [[x*.695,.176,z],[x*.723,y-.017,z],[x*.962,y-.017,z],[x*.981,y+.018,z]];
    }));
  }
  quad(TRIM,DARK,[-.63,.176,-1.94],[.63,.176,-1.94],[.63,.176,1.94],[-.63,.176,1.94]);
  for (const s of SIDES) {
    const z=s*1.95,x=width(z),y=belt(z);
    strip(PAINT,WHITE,[-1,-.82,0,.82,1].map(k=>[
      [x*k*.955,.19,z],[x*k,.4,z],[x*k*.963,y+.053*(1-Math.abs(k)**2),z]
    ]));
  }

  // Glazing is a continuous curved shell with opaque pillars over the edges.
  const windshield = 1.05;
  function canopy(u,t,side,pad=0) {
    const z=T.MathUtils.lerp(tail,back,t)+u*T.MathUtils.lerp(windshield-tail,front-back,t);
    const w=T.MathUtils.lerp(.816,roofX,t)+.021*Math.sin(Math.PI*t);
    const y=T.MathUtils.lerp(belt(z)+.006,height-.055,t);
    return [side*(w+pad),y,z];
  }
  const grid = far ? [0,1] : [0,.17,.69,1];
  for (const s of SIDES) {
    const pane = (tag,color,u,v,a,b,extra) => strip(tag,color,grid.map(t=>[
      canopy(T.MathUtils.lerp(u,a,t),t,s,extra),canopy(T.MathUtils.lerp(v,b,t),t,s,extra)]));
    pane(GLASS,0x293c50,0,1,0,1,0);
    pane(PAINT,WHITE,0,.113,0,.079,.008);
    pane(TRIM,DARK,.49,.532,.491,.566,.009);
    pane(PAINT,WHITE,.968,1,.957,1,.007);
    if (!far) {
      pane(TRIM,DARK,.101,.118,.068,.086,.013);
      pane(TRIM,DARK,.956,.972,.944,.961,.013);
      for (const t of [0,.971]) {
        strip(ALLOY,SILVER,[0,.51,1].map(u=>[canopy(u,t,s,.015),canopy(u,t+.023,s,.015)]));
      }
    }
  }
  for(const u of [0,1]) {
    const edge=u?1:-1;
    function paneAt(t,ratio,offset=0){
      const [x,y,z]=canopy(u,t,1);
      const bow=1-ratio*ratio;
      return [x*ratio,y+.042*bow,z+edge*((.068-.049*t)*bow+.025*Math.sin(Math.PI*t)+offset)];
    }
    const columns=far?[-1,0,1]:[-1,-.88,-.52,0,.52,.88,1];
    const field=(tag,color,start,end,ratio=columns,offset=0)=>strip(tag,color,grid.map(t=>
      ratio.map(k=>paneAt(T.MathUtils.lerp(start,end,t),k,offset))));
    field(GLASS,0x324454,0,1);
    if(!far){
      field(TRIM,DARK,.0,.11,columns,.009);
      field(TRIM,DARK,.935,1,columns,.009);
      for(const s of SIDES){
        field(TRIM,DARK,0,1,[s,s*.958],.012);
        field(PAINT,WHITE,0,1,[s,s*.982],.017);
      }
      if(u){
        for(const off of [-.39,.38]){
          const a=paneAt(.105,off-.35,.014),b=paneAt(.14,off+.35,.014);
          quad(TRIM,0x080d15,a,b,[b[0],b[1]+.016,b[2]],[a[0],a[1]+.016,a[2]]);
        }
      }else{
        field(BRAKE,0xb71828,.948,.985,[-.38,0,.38],.018);
        for(let j=1;j<7;j++)field(TRIM,0x384855,.135+.101*j,.14+.101*j,columns,.003);
      }
    }
  }
  strip(PAINT,WHITE,[back-.035,back,back+.143,front-.143,front,front+.035].map(z=>{
    const y=height-.009*((z-.5*(back+front))/(.5*(front-back)))**2;
    return [[-roofX-.01,y-.049,z],[-roofX+.063,y-.012,z],[0,y,z],[roofX-.063,y-.012,z],[roofX+.01,y-.049,z]];
  }));

  // Nose and tail: recessed grille, daylight guides, lamp signatures, reflectors.
  for (const s of SIDES) {
    const z=s*1.958;
    const w=s>0 ? .575 : .694;
    quad(TRIM,DARK,[-w,.268,z],[w,.268,z],[w-.063,.431,z],[-w+.063,.431,z]);
    quad(TRIM,0x20282e,[-.716,.192,z],[.716,.192,z],[.702,.248,z],[-.702,.248,z]);
    if(!far){
      box(ALLOY,0xc4cccd,0,.249,z,.89,.017,.014);
      for(let i=0;i<4;i++)box(TRIM,0x354149,0,.288+.033*i,z,.928,.007,.012);
      box(TRIM,0x142b36,0,.445,z,.47,.127,.025);
      box(TRIM,0x487e87,0,.445,z+s*.014,.437,.097,.009);
      for(let k=-3;k<=3;k++)box(TRIM,0xebf6ec,k*.055,.445,z+s*.02,.022,.049-.009*(k%2),.004);
    }
  }
  const lampY=belt(-1.95)-.184;
  box(TRIM,0x372027,0,lampY,-1.957,1.454,.135,.023);
  box(BRAKE,0x8c1021,0,lampY+.033,-1.971,1.365,.019,.009);

  for (const s of SIDES) {
    const lamp=(tag,c,sgn,y,w,h,zOffset)=>strip(tag,c,[
      [[s*(.699-w),y,sgn*(1.962+zOffset)],[s*(.699-w),y+h,sgn*(1.962+zOffset)]],
      [[s*.699,y+.012,sgn*(1.958+zOffset)],[s*.699,y+h+.019,sgn*(1.958+zOffset)]],
      [[s*.824,y+.069,sgn*(1.838+zOffset)],[s*.824,y+h+.053,sgn*(1.838+zOffset)]]
    ]);
    lamp(TRIM,0x1f2d38,1,.528,.398,.128,0);
    lamp(HEAD,0xc3e3ff,1,.612,.374,.023,.011);
    lamp(HEAD,0xd4e7ff,1,.559,.229,.036,.011);
    lamp(BRAKE,0xe22032,-1,lampY-.053,.293,.051,.014);
    for(const sign of SIDES){
      box(AMBER,0xe86914,s*.726,sign===1 ? .57 : lampY+.022,sign*1.949,.05,.059,.04);
    }
    if(far)continue;
    box(BRAKE,0x7c1b1b,s*.574,.324,-1.965,.153,.019,.012);
    box(ALLOY,0x657580,s*.833,.207,0,.045,.052,1.50);
    // Door reveals follow the side curvature, not the bounding box.
    for(const z of [-.89,-.16,.768]){
      const sideWall=offset=>{
        const x=s*(width(z+offset)+.002), low=arch(z+offset), y=belt(z+offset);
        return [[x*.961,low+.03,z+offset],[x,low+(y-low)*.28,z+offset],[x*.993,y-.055,z+offset],[x*.962,y,z+offset]];
      };
      strip(TRIM,0x43515a,[sideWall(-.004),sideWall(.004)]);
    }
    for(const z of [-.754,.012]){
      box(TRIM,DARK,s*(width(z)-.002),belt(z)-.124,z,.018,.042,.171);
      box(ALLOY,SILVER,s*(width(z)+.009),belt(z)-.115,z,.018,.025,.15);
    }
    const wingY=belt(.721)+.097;
    box(TRIM,DARK,s*.837,wingY-.013,.725,.168,.045,.065);
    strip(PAINT,WHITE,[[.853,.038],[.881,.051],[.96,.048],[.994,.028],[.999,.006]].map(([x,r])=>[
      [s*x,wingY+.024-r,.65],[s*x,wingY+.021-r,.724],[s*x,wingY+.011,.769],
      [s*x,wingY+.017+r,.740],[s*x,wingY+.027+r,.682],[s*x,wingY+.024+r,.65]
    ]));
    box(GLASS,0xbdd1dc,s*.923,wingY+.024,.652,.135,.059,.009);
    if(style===2){
      const length=front-back;
      box(TRIM,0x36424d,s*.544,height+.016,(front+back)/2,.039,.042,length-.11);
      for(const f of [.093,.87])box(TRIM,DARK,s*.544,height-.016,back+length*f,.053,.058,.174);
    }
    // Swept corner light pipes follow both bumpers all the way around.
    for(const sign of SIDES){
      const path=(y,h,pad)=>[1.701,1.76,1.83,1.91,1.947].map(z=>{
        const rise=(1.95-z)*(sign===1 ? .38 : .19);
        const x=s*(width(z)*.995+pad);
        return [[x,y+rise,z*sign],[x-s*.004,y+rise+h,z*sign]];
      });
      const y=sign===1 ? .567 : lampY-.029;
      strip(TRIM,DARK,path(y-.014,.089,.006));
      strip(sign===1?HEAD:BRAKE,sign===1?0xb6deff:0xb20e24,path(y+.028,.026,.01));
      strip(AMBER,0xe9781e,path(y-.002,.024,.011).slice(0,3));
    }
  }
  // Wheel rims and rubber are turned surfaces of revolution about the X axle.
  // The shared wheel-local tag lets the GPU spin and steer them in place.
  for(const side of SIDES)for(const axle of SIDES){
    const vertex=(lateral,r,a)=>[side*(TRACK+lateral),RADIUS+r*Math.cos(a),axle*AXLE+r*Math.sin(a)];
    const n=far ? 10 : 22;
    function turn(tag,color,profile){
      strip(tag,color,Array.from({length:n+1},(_,k)=>profile.map(([x,r])=>vertex(x,r,TAU*k/n))),axle);
    }
    turn(TRIM,RUBBER,far
      ? [[-.102,.196],[-.102,RADIUS],[.102,RADIUS],[.102,.197]]
      : [[-.102,.192],[-.103,.279],[-.073,RADIUS],[.073,RADIUS],[.103,.279],[.107,.196]]);
    turn(ALLOY,far?0x828c92:0x424950,[[.096,.198],[.096,.012]]);
    if(!far){
      turn(ALLOY,0xc1c7ca,[[.102,.186],[.111,.195],[.105,.211]]);
      turn(TRIM,0x14191e,[[.107,.225],[.106,.231]]);
      turn(ALLOY,0xb5bcc2,[[.108,.002],[.108,.052],[.101,.065]]);
      for(let i=0;i<6;i++){
        const a=i*TAU/6;
        strip(ALLOY,0xcbd0d3,[[vertex(.106,.050,a-.24),vertex(.11,.048,a+.16)],
          [vertex(.099,.128,a+.03),vertex(.109,.117,a+.29)],
          [vertex(.108,.195,a+.024),vertex(.112,.191,a+.23)]],axle);
        quad(ALLOY,0x789098,vertex(.108,.106,a+.25),vertex(.109,.106,a+.31),
          vertex(.107,.19,a+.56),vertex(.108,.19,a+.42),axle);
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.setAttribute('carPart',new T.Float32BufferAttribute(tags,2));
  g.setIndex(indices);
  g.computeVertexNormals();
  g.computeBoundingSphere();
  g.computeBoundingBox();
  return g;
}

function geometry(style,far){
  const key=style*2+Number(far);
  if(!shells.has(key))shells.set(key,buildShell(style,far));
  return shells.get(key);
}

const runningGear = /* glsl */`
  attribute vec2 carPart;
  uniform vec2 wheelAngles;
  vec3 orientWheel(vec3 p, bool pivot){
    if(carPart.y == 0.)return p;
    vec3 center=pivot ? vec3(sign(position.x)*${TRACK}, ${RADIUS}, carPart.y*${AXLE}) : vec3(0.);
    p-=center;
    float a=wheelAngles.x;
    p.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.yz;
    if(carPart.y>0.){
      float b=wheelAngles.y;
      p.xz=mat2(cos(b),-sin(b),sin(b),cos(b))*p.xz;
    }
    return p+center;
  }
`;

function vehicleMaterial(color,angles,lamps){
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.64});
  mat.onBeforeCompile=shader=>{
    shader.uniforms.paint={value:new T.Color(color)};
    shader.uniforms.wheelAngles={value:angles};
    shader.uniforms.lamps={value:lamps};
    shader.vertexShader=runningGear+'varying vec2 marker;\n'+shader.vertexShader
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = orientWheel(objectNormal,false);')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed = orientWheel(transformed,true); marker=vec2(carPart.x,sign(position.x));');
    shader.fragmentShader='varying vec2 marker; uniform vec3 paint; uniform vec4 lamps;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        int kind=int(marker.x+.5);
        if(kind == ${PAINT}) diffuseColor.rgb *= paint;
      `)
      .replace('#include <metalnessmap_fragment>',`
        #include <metalnessmap_fragment>
        if(kind == ${GLASS})roughnessFactor=.16;
        if(kind == ${PAINT} || kind == ${ALLOY}){
          roughnessFactor=.32;
          metalnessFactor=kind == ${ALLOY} ? .4 : .13;
        }
      `)
      .replace('#include <opaque_fragment>',`
        if(kind == ${HEAD})outgoingLight+=vec3(.93,.97,1.)*(.65+3.15*lamps.x);
        if(kind == ${BRAKE})outgoingLight+=vec3(.96,.012,.018)*(.12+.59*lamps.x+2.45*lamps.y);
        if(kind == ${AMBER})outgoingLight+=vec3(2.8,.75,.02)*(marker.y>0. ? lamps.z : lamps.w);
        if(kind == ${GLASS} || kind == ${PAINT}){
          // The outdoor scene uses a procedural sky, without an environment map.
          vec3 eye=normalize(vViewPosition);
          float rim=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
          float ry=inverseTransformDirection(reflect(-eye,normal),viewMatrix).y;
          vec3 sky=mix(vec3(.27,.36,.39),vec3(.08,.21,.35),smoothstep(-.05,.68,ry));
          sky*=mix(.12,1.,smoothstep(-.13,.08,ry))*(1.-.83*lamps.x);
          outgoingLight+=sky*(kind == ${GLASS} ? .28+.54*rim : .027+.24*rim);
        }
        #include <opaque_fragment>
      `);
  };
  mat.customProgramCacheKey=()=>'csu-traffic-shell-1';
  return mat;
}

// One translucent road decal per nearby car provides tyre contact and headlamp
// spill. It needs no real-time point lights or additional shadow-map passes.
let footprint;
function makeFootprint(lamps) {
  footprint??=new T.PlaneGeometry(5.6,11).rotateX(-Math.PI/2).translate(0,.028,2.35);
  const material=new T.ShaderMaterial({
    uniforms:{lamps:{value:lamps}},transparent:true,depthWrite:false,
    vertexShader:`
      varying vec2 ground;
      void main(){
        ground=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 ground;
      uniform vec4 lamps;
      void main(){
        vec2 p=ground;
        vec2 q=max(abs(p)-vec2(.69,1.59),vec2(0.));
        float shadow=.51*(1.-smoothstep(.0,.42,length(q)));
        float nearLight=smoothstep(1.56,2.62,p.y);
        float fade=1.-smoothstep(2.04,7.76,p.y);
        float radius=max(.16,.34+.225*p.y);
        float cone=(1.-smoothstep(.0,radius,abs(abs(p.x)-.54)));
        float white=lamps.x*cone*nearLight*fade*.43;
        float red=(.17*lamps.y+.16*lamps.x)*(1.-smoothstep(.0,.8,length((vec2(abs(p.x),p.y)-vec2(.52,-1.98))*vec2(1.45,.8))));
        float alpha=shadow+white+red;
        if(alpha<.003)discard;
        gl_FragColor=vec4((white*vec3(.89,.94,1.)+red*vec3(.98,.006,.009))/alpha,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const plane=new T.Mesh(footprint,material);
  plane.name='Road contact and lamp spill';
  plane.raycast=()=>{}; // Projected light must not block interaction rays.
  return plane;
}

export function buildCarMesh(colorHex,index=0){
  const root=new T.Group();
  const style=Math.abs(Math.trunc(index))%STYLES.length;
  const angles=new T.Vector2(),lamps=new T.Vector4(0,0,0,0);
  const car=new T.Mesh(geometry(style,false),vehicleMaterial(colorHex,angles,lamps));
  car.name=['Fastback','Hatch','Estate'][style];
  car.castShadow=car.receiveShadow=true;
  const road=makeFootprint(lamps);
  root.add(car,road);
  rigs.set(root,{car,road,style,angles,lamps,phase:0,far:false});
  return root;
}

// Signed speed in m/s; positive steering (radians) turns from +Z toward +X.
// Distance hysteresis avoids swapping silhouettes repeatedly at the LOD boundary.
export function updateCarMesh(mesh,{speed=0,braking=false,steer=0,dt=0,night=0,distance=0}={}){
  const rig=rigs.get(mesh);
  if(!rig)return;
  const {angles,lamps,car,road}=rig;
  const seconds=Math.max(0,dt);
  angles.x=(angles.x+speed*seconds/RADIUS)%TAU;
  angles.y=T.MathUtils.damp(angles.y,T.MathUtils.clamp(steer,-.59,.59),13,seconds);
  const turning=Math.abs(steer)>.13;
  rig.phase=turning?(rig.phase+seconds)%.82:0;
  const flash=turning&&rig.phase<.40;
  lamps.x=T.MathUtils.clamp(Number(night),0,1);
  lamps.y=T.MathUtils.damp(lamps.y,T.MathUtils.clamp(Number(braking),0,1),braking?34:11,seconds);
  lamps.z=flash&&steer>0?1:0;
  lamps.w=flash&&steer<0?1:0;
  const far=distance>(rig.far?47:57);
  if(far!==rig.far){
    rig.far=far;
    car.geometry=geometry(rig.style,far);
    road.visible=car.castShadow=!far;
  }
}

export function disposeCarMesh(mesh){
  const rig=rigs.get(mesh);
  if(!rig)return;
  rig.car.material.dispose();
  rig.road.material.dispose();
  rigs.delete(mesh); // Geometry pool remains shared across campuses.
}
