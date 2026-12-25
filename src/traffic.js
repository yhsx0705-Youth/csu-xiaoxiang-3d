// 校园真实物理闭环车流仿真（零空刷、零瞬移）：
// - 所有汽车与移动电动车沿 6 条经几何校验的闭环校园路网平滑转弯循环行驶，绝不在路口凭空出现/消失；
// - 真实 IDM 跟车排队防追尾、入弯减速、前方遇玩家主动刹车礼让与鸣笛；
// - 受真实制动距离约束的物理碰撞与动量传递；GTA 征用后仅在视野外（>130m）回收补位。
import * as T from 'three'
import {world,worldObstacle} from './worldGround.js'
import parking from './parking.json'
import {floor} from './level.js'
const park=world?parking.filter(([,x,z])=>!worldObstacle(x,z)):parking
const cells=new Map(),id=(x,z)=>Math.floor(x/10)*10000+Math.floor(z/10)
for(const p of park){
 const [car,x,z]=p,r=car?3:1.4
 for(let a=x-r;a<=x+r+10;a+=10)for(let b=z-r;b<=z+r+10;b+=10){
  const k=id(a,b)
  if(!cells.has(k))cells.set(k,[])
  cells.get(k).push(p)
 }
}
export function parked(x,z){
 for(const [c,X,Z,a] of cells.get(id(x,z))||[]){
  const u=x-X,v=z-Z
  if(Math.abs(u*Math.cos(a)+v*Math.sin(a))<(c?1.14:.495)&&Math.abs(v*Math.cos(a)-u*Math.sin(a))<(c?2.45:1.02))return true
 }
 return false
}

// 闭环平滑路径构建：对折线拐角做 5 点贝塞尔大圆角细分，过弯丝滑自然且永不突兀急调头
function buildLoop(rawPts,slope=false){
 const pts=[]
 const n=rawPts.length
 for(let i=0;i<n;i++){
  const prev=rawPts[(i-1+n)%n],cur=rawPts[i],next=rawPts[(i+1)%n]
  const d1=Math.hypot(cur[0]-prev[0],cur[1]-prev[1])
  const d2=Math.hypot(next[0]-cur[0],next[1]-cur[1])
  if(d1<.1||d2<.1)continue
  const cut1=Math.min(8.5,d1*.35),cut2=Math.min(8.5,d2*.35)
  const pA=[cur[0]+(prev[0]-cur[0])*(cut1/d1),cur[1]+(prev[1]-cur[1])*(cut1/d1)]
  const pB=[cur[0]+(next[0]-cur[0])*(cut2/d2),cur[1]+(next[1]-cur[1])*(cut2/d2)]
  // 5 点二次贝塞尔圆滑过弯
  for(const t of [0,.25,.5,.75,1]){
   const u=1-t
   pts.push([u*u*pA[0]+2*u*t*cur[0]+t*t*pB[0],u*u*pA[1]+2*u*t*cur[1]+t*t*pB[1]])
  }
 }
 const segs=[]
 let total=0
 for(let i=0;i<pts.length;i++){
  const a=pts[i],b=pts[(i+1)%pts.length]
  const len=Math.hypot(b[0]-a[0],b[1]-a[1])
  if(len<.05)continue
  const fx=(b[0]-a[0])/len,fz=(b[1]-a[1])/len
  segs.push({s0:total,len,x0:a[0],z0:a[1],fx,fz,nx:-fz,nz:fx})
  total+=len
 }
 // 预计算每段弯道曲率系数（入弯自然减速）
 for(let i=0;i<segs.length;i++){
  const cur=segs[i],nxt=segs[(i+1)%segs.length]
  const dot=cur.fx*nxt.fx+cur.fz*nxt.fz
  cur.turnSlow=dot<.92?.62:dot<.97?.82:1
 }
 function sample(s){
  s=((s%total)+total)%total
  // 二分查找当前路段
  let lo=0,hi=segs.length-1
  while(lo<hi){
   const mid=(lo+hi+1)>>1
   if(segs[mid].s0<=s)lo=mid;else hi=mid-1
  }
  const seg=segs[lo],t=s-seg.s0
  const x=seg.x0+seg.fx*t,z=seg.z0+seg.fz*t
  return {x,z,fx:seg.fx,fz:seg.fz,nx:seg.nx,nz:seg.nz,turnSlow:seg.turnSlow}
 }
 return {total,slope,sample}
}

// 6 条 0 障碍闭环路网（汽车道 + 非机动车道分流，绝无端点瞬移！）
const LOOP_DEFS=[
 // 图书馆西路 <-> 北路 <-> 教学楼B/C东路 <-> 中轴大道（顺时针内环：校内汽车 ~31 km/h，电单车 ~23 km/h）
 {car:true, count:3,speed:8.6,pts:[[546,91],[611,93],[619.5,101],[620.4,230],[613,241],[546,245],[538,236],[537.5,98]]},
 {car:false,count:8,speed:6.3,pts:[[546,92.5],[611,94.5],[621,102],[621.8,230],[614,242.5],[546,246.5],[536.5,236],[536.2,98]]},
 // 内环逆时针
 {car:true, count:3,speed:8.5,pts:[[614.5,228],[614.5,100],[607,89],[546,87],[541.5,97],[542,223],[549,230],[608,233]]},
 {car:false,count:7,speed:6.4,pts:[[613,228],[613,100],[606,87.5],[546,86],[542.8,97],[543.5,223],[550,228.5],[608,231.5]]},
 // 教学楼外环顺时针（北三门路 -> 教学楼东路 -> 中轴大道 -> 综合实验楼东路）
 {car:true, count:4,speed:9.2,pts:[[308,84],[534,90],[541.5,99],[542,224],[534,230],[308,232],[302,224],[302,94]]},
 {car:false,count:10,speed:6.2,pts:[[308,85.5],[534,91.5],[543,99],[543.5,224],[534,228.5],[308,230.5],[303.5,224],[303.5,94]]},
 // 教学楼外环逆时针（4 路口真实右转大环，绝无路中急掉头）
 {car:true, count:4,speed:9.0,pts:[[532,246],[306,249],[296,240],[296,87],[306,80],[533,86],[537.5,95],[537.5,237]]},
 {car:false,count:9,speed:6.3,pts:[[532,248],[306,251],[295,240],[295,87],[306,79],[533,84.5],[536,95],[536,237]]},
 // 跨校区主干道 1：靳江路双向实测闭环（市政汽车 ~47 km/h，电单车 ~24.5 km/h）
 {car:true, count:6,speed:13.2,pts:[[389.7,38.3],[574.7,44.6],[639.4,46.5],[690.4,46.5],[740.2,44.6],[786.3,40.9],[833.5,33.6],[949.9,14.1],[1014.8,3.0],[1058.4,-4.1],[1112.4,-14.0],[1146.9,-20.4],[1196.4,-28.0],[1336.6,-46.3],[1344.3,-62.0],[1239.6,-45.0],[1145.5,-29.3],[1072.8,-16.1],[1020.9,-7.3],[948.1,3.7],[854.9,19.0],[816.1,25.6],[771.9,31.5],[728.6,34.6],[670.6,35.5],[553.3,33.2],[409.8,29.3]]},
 {car:false,count:10,speed:6.8,pts:[[390,41],[574.7,47],[690.4,49],[786.3,43.5],[833.5,36],[950,16.5],[1058,-1.5],[1196,-25.5],[1337,-43.5],[1345,-64.5],[1240,-47.5],[1145,-31.8],[1021,-9.8],[948,1.2],[855,16.5],[772,29],[671,33],[553,30.7],[410,26.8]]},
 // 跨校区主干道 2：清水路—麓南西路双向实测闭环（市政汽车 ~45 km/h，贯穿升华公寓与校本部南口）
 {car:true, count:6,speed:12.6,pts:[[-27.3,-443.2],[-76.6,-487.1],[-124.3,-530.5],[-162.0,-563.7],[-208.1,-604.1],[-264.8,-655.1],[-304.6,-690.4],[-347.2,-733.8],[-374.5,-769.2],[-402.7,-819.2],[-423.8,-868.3],[-437.2,-920.3],[-444.8,-972.9],[-452.4,-1026.1],[-459.2,-1078.2],[-464.5,-1124.9],[-472.5,-1186.7],[-479.1,-1234.8],[-488.9,-1339.9],[-508.1,-1375.8],[-501.6,-1331.3],[-494.8,-1277.8],[-486.2,-1230.3],[-467.4,-1089.6],[-459.8,-1028.8],[-452.5,-972.2],[-447.0,-929.5],[-435.6,-878.7],[-419.4,-836.9],[-401.8,-799.2],[-368.0,-747.5],[-330.5,-704.2],[-295.9,-671.9],[-260.1,-640.5],[-222.0,-606.5],[-167.4,-557.7],[-89.9,-489.2],[-8.1,-412.2]]},
 {car:false,count:10,speed:6.7,pts:[[-25,-445],[-122,-532],[-206,-606],[-302,-692],[-372,-771],[-421,-870],[-442,-974],[-457,-1079],[-470,-1187],[-486,-1340],[-511,-1377],[-497,-1278],[-470,-1090],[-455,-972],[-438,-879],[-404,-799],[-333,-704],[-224,-607],[-92,-489],[-10,-412]]},
 // 跨校区主干道 3：麓南东大道—后湖西岸—德智园—天马双向闭环（市政汽车 ~46.5 km/h）
 {car:true, count:7,speed:12.9,pts:[[43.4,-389.1],[70.6,-425.3],[97.1,-484.0],[112.0,-543.8],[122.7,-596.1],[138.1,-671.5],[153.4,-727.8],[168.1,-800.7],[177.7,-858.8],[188.5,-902.8],[213.3,-960.9],[256.6,-1052.4],[283.4,-1109.7],[309.0,-1156.7],[334.7,-1193.9],[380.1,-1247.0],[433.4,-1294.8],[477.1,-1325.9],[519.7,-1350.2],[601.8,-1394.6],[655.2,-1420.0],[707.2,-1438.2],[765.1,-1450.6],[819.3,-1456.2],[869.1,-1458.9],[869.0,-1464.7],[819.0,-1463.0],[763.9,-1457.5],[714.9,-1447.1],[670.6,-1433.1],[609.1,-1405.8],[547.0,-1372.9],[486.2,-1339.1],[438.3,-1307.6],[399.3,-1277.0],[361.4,-1240.4],[330.8,-1201.8],[300.5,-1156.5],[271.9,-1103.3],[250.4,-1055.9],[229.2,-1011.3],[208.5,-967.0],[189.9,-919.8],[176.7,-873.8],[164.2,-811.6],[149.2,-739.2],[126.2,-649.3],[110.0,-553.7],[93.2,-487.7],[69.7,-437.8],[35.4,-394.4],[21.7,-341.9]]},
 {car:false,count:12,speed:6.8,pts:[[46,-389],[99,-484],[125,-596],[156,-728],[180,-859],[216,-961],[286,-1110],[337,-1194],[436,-1295],[522,-1350],[657,-1420],[766,-1450],[871,-1458],[871,-1467],[764,-1460],[670,-1436],[546,-1375],[436,-1310],[330,-1204],[270,-1105],[206,-968],[174,-874],[147,-740],[108,-554],[67,-438],[19,-342]]},
 // 跨校区主干道 4：麓山南路 5.32km 贯通大干线（市政汽车 ~49 km/h，左家垅 <-> 中南牌楼 <-> 商业街 <-> 阜埠河 <-> 湖大南校）
 {car:true, count:12,speed:13.6,pts:[[-1078.8,-1112.4],[-953.7,-1101.1],[-866.8,-1095.0],[-784.4,-1097.1],[-714.7,-1126.3],[-657.8,-1180.6],[-610.2,-1267.9],[-560.9,-1336.6],[-492.5,-1371.8],[-459.8,-1381.1],[-374.6,-1399.4],[-219.0,-1461.2],[-128.3,-1499.0],[-30.9,-1533.3],[92.8,-1575.1],[172.2,-1601.9],[261.4,-1634.1],[346.0,-1671.2],[418.7,-1712.6],[480.9,-1768.7],[538.6,-1849.0],[585.4,-1918.2],[644.8,-2001.3],[676.7,-2086.7],[723.0,-2215.2],[759.0,-2313.6],[782.5,-2391.3],[789.2,-2468.9],[785.1,-2530.2],[766.5,-2587.3],[782.4,-2500.7],[781.3,-2424.9],[753.3,-2320.0],[706.6,-2194.3],[667.1,-2085.8],[655.1,-2050.0],[644.1,-2022.6],[602.0,-1953.2],[554.1,-1885.2],[490.4,-1791.3],[437.9,-1734.1],[359.6,-1683.7],[265.3,-1641.1],[172.2,-1607.9],[90.8,-1580.4],[-39.4,-1535.0],[-121.9,-1506.1],[-207.6,-1471.1],[-291.0,-1429.2],[-400.9,-1399.8],[-483.1,-1381.6],[-493.9,-1379.3],[-508.1,-1375.8],[-573.2,-1333.8],[-617.1,-1270.8],[-653.5,-1202.2],[-710.2,-1137.6],[-785.7,-1103.2],[-877.2,-1103.1],[-953.4,-1109.4]]},
 {car:false,count:18,speed:6.9,pts:[[-1075,-1110],[-865,-1092],[-712,-1124],[-608,-1266],[-490,-1369],[-372,-1397],[-126,-1496],[94,-1572],[263,-1631],[420,-1710],[540,-1846],[647,-1999],[725,-2214],[784,-2390],[787,-2530],[764,-2589],[779,-2425],[704,-2195],[642,-2025],[552,-1887],[435,-1737],[263,-1644],[89,-1583],[-124,-1509],[-293,-1432],[-485,-1384],[-575,-1336],[-656,-1204],[-787,-1106],[-956,-1112]]}
]

const lanes=[]
const agents=[]
for(let i=0;i<LOOP_DEFS.length;i++){
 const def=LOOP_DEFS[i]
 const loop=buildLoop(def.pts,!!def.slope)
 const laneList=[]
 for(let k=0;k<def.count;k++){
  const s=((k+.22)/def.count+i*.17)%1*loop.total
  const st=loop.sample(s)
  const ag={
   id:agents.length,lane:i,car:def.car,loop,
   cruise:def.speed,v:def.speed,s,
   fx:st.fx,fz:st.fz,nx:st.nx,nz:st.nz,
   a:Math.atan2(-st.fx,st.fz),
   lat:0,kvx:0,kvz:0,ox:0,oz:0,
   idx:(i*3+k*5)%8,
   x:st.x,z:st.z,y:world||def.slope?floor(st.x,st.z):.22,
   pause:0,stolen:0,hitCd:0,waitT:0,honkCd:0
  }
  agents.push(ag);laneList.push(ag)
 }
 lanes.push(laneList)
}

const obs={active:false,x:0,z:0,onHorn:null}
export function setTrafficObserver(x,z,active,onHorn){
 obs.x=x;obs.z=z;obs.active=!!active
 if(onHorn)obs.onHorn=onHorn
}

let lastTick=0
export function stepTraffic(dt){
 dt=Math.min(dt,.06)
 if(dt<=0)return
 for(let li=0;li<lanes.length;li++){
  const list=lanes[li],n=list.length
  for(let j=0;j<n;j++){
   const ag=list[j]
   if(ag.hitCd>0)ag.hitCd=Math.max(0,ag.hitCd-dt)
   if(ag.honkCd>0)ag.honkCd=Math.max(0,ag.honkCd-dt)

   // 被 GTA 征用的车辆：仅当玩家远离原位 >130m 且冷却结束后才静默回到闭环，绝不视野内空刷！
   if(ag.stolen>0){
    ag.stolen=Math.max(0,ag.stolen-dt)
    if(ag.stolen===0&&obs.active){
     const st0=ag.loop.sample(ag.s)
     if((st0.x-obs.x)**2+(st0.z-obs.z)**2<130**2)ag.stolen=4
    }
    continue
   }

   if(ag.kvx||ag.kvz){
    ag.ox+=ag.kvx*dt;ag.oz+=ag.kvz*dt
    const decay=Math.exp(-dt*5.5)
    ag.kvx*=decay;ag.kvz*=decay
    if(Math.abs(ag.kvx)<.04)ag.kvx=0
    if(Math.abs(ag.kvz)<.04)ag.kvz=0
   }
   if(ag.pause<=0&&(ag.ox||ag.oz)){
    const rec=Math.exp(-dt*2.4)
    ag.ox*=rec;ag.oz*=rec
    if(Math.abs(ag.ox)<.02)ag.ox=0
    if(Math.abs(ag.oz)<.02)ag.oz=0
   }

   const cur=ag.loop.sample(ag.s)
   let desiredV=ag.cruise*cur.turnSlow
   let targetLat=0
   let blockedByPlayer=false

   if(ag.pause>0){
    ag.pause=Math.max(0,ag.pause-dt)
    desiredV=0
   }else{
    // 1) 同环路真实跟车防追尾
    if(n>1){
     const minBody=ag.car?5.2:2.2
     const safeHead=ag.car?11.8:6.5
     let minGap=1e9,leadV=ag.cruise
     for(let m=0;m<n;m++){
      if(m===j||list[m].stolen>0)continue
      let gap=list[m].s-ag.s
      if(gap<0)gap+=ag.loop.total
      gap-=minBody
      if(gap>=0&&gap<minGap){minGap=gap;leadV=list[m].v}
     }
     if(minGap<safeHead){
      const stopD=ag.car?2.5:1.4
      if(minGap<=stopD)desiredV=0
      else{
       const k=(minGap-stopD)/(safeHead-stopD)
       desiredV=Math.min(desiredV,leadV+(ag.cruise-leadV)*k*k)
      }
     }
    }

    // 2) 识别前方玩家：提前平滑刹车礼让，挡道过久按喇叭
    if(obs.active){
     const dx=obs.x-ag.x,dz=obs.z-ag.z
     if(dx*dx+dz*dz<260){
      const ahead=dx*cur.fx+dz*cur.fz
      const side=dx*cur.nx+dz*cur.nz
      const scanDist=ag.car?13.5:8.8
      const halfW=ag.car?1.92:1.35
      if(ahead>.4&&ahead<scanDist&&Math.abs(side)<halfW){
       const stopGap=ag.car?3.7:2.35
       if(ahead<=stopGap){
        desiredV=0;blockedByPlayer=true
       }else{
        const k=(ahead-stopGap)/(scanDist-stopGap)
        desiredV=Math.min(desiredV,ag.cruise*k)
        if(ahead<stopGap+2.6)blockedByPlayer=true
       }
       if(!ag.car&&Math.abs(side)>.38)targetLat=-Math.sign(side)*.62
      }
     }
    }
   }

   if(blockedByPlayer&&ag.v<.75){
    ag.waitT+=dt
    if(ag.waitT>1.3&&ag.honkCd<=0){
     ag.honkCd=3.8
     obs.onHorn?.(ag.car,ag.x,ag.z)
    }
   }else{
    ag.waitT=Math.max(0,ag.waitT-dt*2)
   }

   const maxAcc=ag.car?2.5:3.1
   const maxBrake=ag.car?7.2:6.5
   if(desiredV>ag.v)ag.v=Math.min(desiredV,ag.v+maxAcc*dt)
   else ag.v=Math.max(desiredV,ag.v-maxBrake*dt)

   ag.lat+=(targetLat-ag.lat)*Math.min(1,dt*3.8)
   ag.s=(ag.s+ag.v*dt)%ag.loop.total
   const nxt=ag.loop.sample(ag.s)
   ag.fx=nxt.fx;ag.fz=nxt.fz;ag.nx=nxt.nx;ag.nz=nxt.nz
   // 平滑车头转向，过弯自然不生硬
   const targetA=Math.atan2(-nxt.fx,nxt.fz)
   let da=Math.atan2(Math.sin(targetA-ag.a),Math.cos(targetA-ag.a))
   ag.a+=da*Math.min(1,dt*10)
   ag.x=nxt.x+nxt.nx*ag.lat+ag.ox
   ag.z=nxt.z+nxt.nz*ag.lat+ag.oz
   ag.y=world||ag.loop.slope?floor(ag.x,ag.z):.22
  }
 }
}

export function collideTraffic(px,pz,rad=.55){
 for(const ag of agents){
  if(ag.stolen>0)continue
  const dx=px-ag.x,dz=pz-ag.z
  const maxR=ag.car?3.4:1.8
  if(dx*dx+dz*dz>(maxR+rad)*(maxR+rad))continue
  const ca=Math.cos(ag.a),sa=Math.sin(ag.a)
  const lx=dx*ca+dz*sa,lz=dz*ca-dx*sa
  const hw=(ag.car?1.08:.46)+rad,hl=(ag.car?2.38:.94)+rad
  if(Math.abs(lx)<hw&&Math.abs(lz)<hl){
   const ox=hw-Math.abs(lx),oz=hl-Math.abs(lz)
   let nx=0,nz=0,pen=0
   if(ox<oz){
    const s=lx>=0?1:-1;pen=ox;nx=s*ca;nz=s*sa
   }else{
    const s=lz>=0?1:-1;pen=oz;nx=-s*sa;nz=s*ca
   }
   return {
    agent:ag,car:ag.car,nx,nz,pen,
    vx:ag.fx*ag.v,vz:ag.fz*ag.v,
    mass:ag.car?1500:95
   }
  }
 }
 return null
}

export function reactTraffic(ag,pauseSec=3.5,impVx=0,impVz=0){
 if(!ag)return
 ag.pause=Math.max(ag.pause,pauseSec)
 ag.v=0
 ag.hitCd=.85
 if(!ag.car){
  ag.kvx=Math.max(-5.5,Math.min(5.5,impVx))
  ag.kvz=Math.max(-5.5,Math.min(5.5,impVz))
 }
}

export function findHijackScooter(px,pz,maxDist=3.9){
 let best=null,bd=maxDist*maxDist
 for(const ag of agents){
  if(ag.car||ag.stolen>0)continue
  const d=(ag.x-px)**2+(ag.z-pz)**2
  if(d<bd){bd=d;best=ag}
 }
 return best
}
export function stealTrafficScooter(ag){
 if(!ag)return null
 ag.stolen=30
 const yaw=Math.atan2(-ag.fx,-ag.fz)
 return {x:ag.x,z:ag.z,yaw}
}

export function traffic(scene,models,makeCyclist){
 const nearby=new Map()
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.51,metalness:.11,side:T.DoubleSide})
 const batches={},sphere=new T.SphereGeometry(1,9,7),o=new T.Object3D(),col=new T.Color()
 const people=new T.InstancedMesh(sphere,new T.MeshLambertMaterial(),2200)
 const m=new T.Matrix4()
 const shadow=new T.InstancedMesh(new T.CircleGeometry(1,16),new T.MeshBasicMaterial({color:0x282522,opacity:.32,transparent:true,depthWrite:false}),2400)
 for(let a of [people,shadow]){a.frustumCulled=false;scene.add(a)}
 for(let i=0;i<8;i++)for(let k of ['_car','_scooter']){
  let a=batches[k+i]=new T.InstancedMesh(models[k+i],mat,280)
  a.frustumCulled=false;a.receiveShadow=true;scene.add(a)
 }
 let j,num
 function add(car,x,z,a,idx,y,s=1,rider=false){
  const b=batches[(car?'_car':'_scooter')+idx]
  o.position.set(x,y,z);o.rotation.set(0,-a,0);o.scale.set(s,1,s);o.updateMatrix()
  b.setMatrixAt(b.count++,o.matrix)
  if(rider){
   m.copy(o.matrix)
   function part(x,y,z,w,h,d,c,rot=0){
    o.rotation.set(rot,0,0);o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix()
    people.setMatrixAt(j,o.matrix.premultiply(m));people.setColorAt(j++,col.set(c))
   }
   const shirt=[0xffeace,0xa13e2e,0xe1ebed,0x394e64,0x5b9298,0x917359,0xe5b555,0x303a47][idx]
   part(0,1.06,-.19,.212,.343,.157,shirt,.13)
   part(0,1.488,-.116,.124,.152,.136,0xc59776)
   part(0,1.564,-.14,.145,.117,.171,idx%3?0xf5ebe0:0x354041)
   part(0,1.142,-.366,.161,.217,.099,0x253141)
   for(let k of [-1,1]){
    part(k*.103,.769,-.036,.087,.09,.237,0x26384b)
    part(k*.104,.569,.168,.078,.228,.071,0x26384b,.14)
    part(k*.115,.336,.244,.074,.06,.128,0xe4dfcc)
    part(k*.21,1.128,.122,.064,.306,.067,shirt,-1.11)
    part(k*.211,1.01,.393,.057,.053,.057,0xc89a78)
   }
  }
  o.position.set(x,y+.024,z);o.rotation.set(-Math.PI/2,-a,0,'YXZ');o.scale.set(car?1.13:.34,car?2.53:.85,1);o.updateMatrix()
  shadow.setMatrixAt(num++,o.matrix)
 }
 return function(now,cam,compact){
  if(lastTick>0){
   const dt=Math.min(.08,Math.max(0,now-lastTick))
   if(dt>0)stepTraffic(dt)
  }
  lastTick=now
  j=num=0
  for(const group of nearby.values())group.visible=false
  let riderCount=0
  const {x:X,y:Y,z:Z}=cam.position
  for(let b of Object.values(batches))b.count=0
  for(const [c,x,z,a,k,y] of park){
   if((x-X)**2+(z-Z)**2>(compact?c?154**2:64**2:c?333**2:137**2)||Y>(c?325:154))continue
   add(c,x,z,a,k,world?floor(x,z):y)
  }
  for(const ag of agents){
   if(ag.stolen>0)continue
   // 拉大剔除半径至 320m，确保视野内永不突兀空刷
   if((ag.x-X)**2+(ag.z-Z)**2>(compact?165**2:320**2)||Y>245)continue
   if(makeCyclist&&!ag.car&&riderCount<5&&(ag.x-X)**2+(ag.z-Z)**2+(ag.y-Y)**2<(compact?13:25)**2){
    if(!nearby.has(ag)){
     const bike=makeCyclist(ag.idx)
     nearby.set(ag,bike);scene.add(bike)
    }
    const b=nearby.get(ag);b.visible=true;b.position.set(ag.x,ag.y,ag.z);b.rotation.y=Math.PI-ag.a
    b.userData.pose?.(now,ag.v);riderCount++
   }else add(ag.car,ag.x,ag.z,ag.a,ag.idx,ag.y,1,!ag.car)
  }
  people.count=j;shadow.count=num
  for(let b of [...Object.values(batches),people,shadow])b.instanceMatrix.needsUpdate=true
  if(people.instanceColor)people.instanceColor.needsUpdate=true
 }
}
