// 校园动态行人物理仿真：实时主动侧身避让来车、真实碰撞动量推开与摔倒起身动画
import {world,worldWater,worldObstacle} from './worldGround.js'
import {student,roster} from './students.js'
import {floor} from './level.js'
import * as T from 'three'
const originalRoutes=[
 [671,302.6,719,302.6,1.09,.24],[719,303.4,673,303.4,1.12,.43],[673,301.64,721,301.64,1.06,.72],
 [664,256.8,716,256.8,1.14,.36],[719.2,259,719.2,298,1.1,.14],[-141,-249,-84,-249,1.22,.81],[-109,-250,-142,-250,1.18,.5],[570.1,387.9,584.6,375.35,1.04,.36],[-70,-247,-70,-265,1.17,.65],
 [787,200.8,955,167.84,1.24,.114,1],[785,195.25,957,161.52,1.15,.86,1],[786,201.7,955,168.56,1.23,.117,1],
 [785,196.6,956,163.09,1.37,.341,1],[785,194.25,955,160.92,1.37,.35,1],[786,199.55,955,166.41,1.11,.91,1],
 [632,201,632,219,1.08,.72],[610,206,632,206,1.08,.28],[610,207.2,632,207.2,1.09,.276],
 [569.6,388.21,545,404.4,1.25,.024],[568.6,388.04,545,403.53,1.27,.028],[591,365,596,356,1.1,.65],[640,213,649,213,.85,.2,2],[649,207,639,207,.84,.4,2],[328,242,505,242,1.21,.19],[334,241,518,241,1.25,.2],
 [371,234,449,234,1.07,.7],[543,180,610,180,1.19,.17],[548,194,606,194,1.2,.27],
 [342,99,420,99,1.19,.34],[390,97,425,97,1.11,.77],[390,98,425,98,1.1,.762],
 [412,395,454,395,1.27,.11],[377,397,451,397,1.16,.315],[385,396,446,396,1.24,.66],
 [519,574,519,607,1.28,.25],[522,564,522,607,1.17,.89],[659.3,317.35,713.5,390.1,1.22,.68,3],[666.8,312,720.9,384.6,1.19,.19,3],
 [580,248,580,268,1.35,.43],[576,342,573.2,351,1.11,.32],[548,245,559,265,1.18,.34],
 // 麓南、后湖、岳麓山校区（牌楼/校碑/本部图书馆/和平楼/民主楼/云麓山庄）与麓山南路实测 0 碰撞步行学生！
 [40,-782,68,-782,1.14,.15],[68,-782,40,-782,1.10,.62],
 [172,-1290,172,-1340,1.18,.22],[172,-1340,172,-1290,1.12,.71],
 [-505,-1425,-530,-1495,1.16,.18],[-530,-1495,-505,-1425,1.14,.64],
 [-538,-1640,-558,-1680,1.10,.31],[-558,-1680,-538,-1640,1.15,.79],
 [-540,-1928,-595,-1928,1.12,.14],[-595,-1928,-540,-1928,1.16,.58],
 [-560,-2080,-640,-2072,1.15,.20],[-635,-2078,-565,-2086,1.13,.66],
 [-565,-2258,-605,-2258,1.08,.35],[-605,-2258,-565,-2258,1.11,.82],
 [195,-1758,300,-1815,1.22,.19],[300,-1815,195,-1758,1.18,.63],
 [970,-1555,1020,-1572,1.20,.27],[1020,-1572,970,-1555,1.16,.74],
 [45,-330,82,-330,1.19,.12],[82,-330,45,-330,1.15,.57]
]
// Keep a route only if both walking lanes clear buildings, trees and water.
export function clearRoute([x,z,u,v]){
 const length=Math.hypot(u-x,v-z)
 if(length<6)return false
 for(let i=0,n=Math.ceil(length/.7);i<=n;i++)for(const w of [-.52,0,.52]){
  const a=x+(u-x)*i/n-(v-z)*w/length,b=z+(v-z)*i/n+(u-x)*w/length
  if(worldObstacle(a,b)||worldWater(a,b))return false
 }
 return true
}
const routes=world?originalRoutes.filter(clearRoute):originalRoutes
if(world){
 // Distribute pedestrians over the actual paths in all three campuses.
 const used=new Set()
 for(const [points,width] of world.nav.roads){
  if(width>6)continue
  for(let j=1;j<points.length;j++){
   const [x,z]=points[j-1],[u,v]=points[j],tile=Math.floor((x+u)/240)*10000+Math.floor((z+v)/240)
   if(used.has(tile)||Math.hypot(x-u,z-v)<18||Math.hypot(x-u,z-v)>120)continue
   if(!clearRoute([x,z,u,v]))continue
   used.add(tile)
   routes.push([x,z,u,v,1.05+used.size%6*.061,(used.size*.618)%1])
   if(used.size>=128)break
  }
  if(used.size>=128)break
 }
}
export function askWalker(x,z,interact=false){
 let best,dist=3.1
 for(const p of peds){
  if(p.fall>0||p.dodging)continue
  const d=Math.hypot(x-p.x,z-p.z)
  if(d<dist){dist=d;best=p}
 }
 if(!best)return null
 if(interact){
  best.greeting=3.4;best.dwell=1.1
  best.face=Math.atan2(best.x-x,best.z-z)
 }
 return roster[best.i%roster.length][0]
}
const col=new T.Color(),v=new T.Vector3(),o=new T.Object3D(),m=new T.Matrix4()

const peds=routes.map(([X,Z,A,B,speed,f],i)=>{
 const dist=Math.hypot(A-X,B-Z)
 const fx=(A-X)/(dist||1),fz=(B-Z)/(dist||1),nx=-fz,nz=fx
 // 用独立进度 s ∈ [0, dist] + 方向 dir (+1 / -1) + 端点驻足 dwell + 平滑换边 laneOff，彻底消除原地 180° 瞬间掉头！
 const initDir=f>=.5?-1:1
 const s=(f>=.5?(1-(f-.5)*2):f*2)*dist
 const lane=initDir*.52
 const x=X+fx*s+nx*lane,z=Z+fz*s+nz*lane
 return {
  i,X,Z,A,B,fx,fz,nx,nz,speed,dist,s,dir:initDir,lane,ph:i*2.67,
  x,z,y:.18,yaw:Math.atan2(-fx*initDir,-fz*initDir),
  dwell:0,pause:0,fall:0,hitCd:0,ox:0,oz:0,kvx:0,kvz:0,dodging:false,look:0
 }
})

const obs={active:false,x:0,z:0,vx:0,vz:0,riding:false}
export function setWalkerObserver(x,z,vx,vz,riding,active){
 obs.x=x;obs.z=z;obs.vx=vx;obs.vz=vz;obs.riding=!!riding;obs.active=!!active
}

let lastPedT=0
export function stepWalkers(dt){
 dt=Math.min(dt,.06)
 if(dt<=0)return
 const pSpd=Math.hypot(obs.vx,obs.vz)
 const pfx=pSpd>.2?obs.vx/pSpd:0,pfz=pSpd>.2?obs.vz/pSpd:0
 const pnx=-pfz,pnz=pfx

 for(const p of peds){
  if(p.hitCd>0)p.hitCd=Math.max(0,p.hitCd-dt)
  p.dodging=false

  // 被撞动量滑行衰减
  if(p.kvx||p.kvz){
   p.ox+=p.kvx*dt;p.oz+=p.kvz*dt
   const dec=Math.exp(-dt*5.8)
   p.kvx*=dec;p.kvz*=dec
   if(Math.abs(p.kvx)<.04)p.kvx=0
   if(Math.abs(p.kvz)<.04)p.kvz=0
  }

  if(p.fall>0){
   p.fall=Math.max(0,p.fall-dt)
   p.x=p.X+p.fx*p.s+p.nx*p.lane+p.ox
   p.z=p.Z+p.fz*p.s+p.nz*p.lane+p.oz
   p.y=floor(p.x,p.z)
   continue
  }

  if(p.greeting>0&&!obs.riding&&Math.hypot(p.x-obs.x,p.z-obs.z)<5){
   p.greeting-=dt;p.moving=false;p.y=floor(p.x,p.z)
   const dy=p.face-p.yaw
   p.yaw+=Math.atan2(Math.sin(dy),Math.cos(dy))*Math.min(1,dt*6)
   p.look=.065*Math.sin(p.greeting*4)
   continue
  }
  p.greeting=0
  // 真实校园行人避让：看到前方快速驶来的电动车时平滑侧移闪避并微微转头观察（不再瞬间原地掉头）
  let yieldStop=false
  if(obs.active&&obs.riding&&pSpd>1.8){
   const dx=p.x-obs.x,dz=p.z-obs.z
   if(dx*dx+dz*dz<56){
    const ahead=dx*pfx+dz*pfz
    const side=dx*pnx+dz*pnz
    if(ahead>.4&&ahead<7.2&&Math.abs(side)<2.1){
     p.dodging=true
     const dir=side>=0?1:-1
     const dodgeSpd=2.0
     p.ox=Math.max(-2.1,Math.min(2.1,p.ox+pnx*dir*dodgeSpd*dt))
     p.oz=Math.max(-2.1,Math.min(2.1,p.oz+pnz*dir*dodgeSpd*dt))
     if(ahead<3.8)yieldStop=true
    }
   }
  }

  // 走到步道端点后自然驻足 2.2~4.2 秒（看风景/看手机），然后平滑弧线转身走另一侧回程
  let moving=false
  if(p.pause>0){
   p.pause=Math.max(0,p.pause-dt)
  }else if(p.dwell>0){
   p.dwell=Math.max(0,p.dwell-dt)
   p.look=Math.sin((p.dwell+p.i)*1.4)*.45
   // 驻足最后 0.9 秒开始平滑转身准备迈步
   if(p.dwell<.9){
    const targetYaw=Math.atan2(-p.fx*p.dir,-p.fz*p.dir)
    const diff=Math.atan2(Math.sin(targetYaw-p.yaw),Math.cos(targetYaw-p.yaw))
    p.yaw+=Math.max(-dt*3.0,Math.min(dt*3.0,diff))
   }
  }else if(!yieldStop){
   if(!p.dodging){
    const rec=Math.exp(-dt*1.9)
    p.ox*=rec;p.oz*=rec
   }
   const targetLane=p.dir*.52
   p.lane+=(targetLane-p.lane)*Math.min(1,dt*2.4)
   const targetYaw=Math.atan2(-p.fx*p.dir,-p.fz*p.dir)
   const diff=Math.atan2(Math.sin(targetYaw-p.yaw),Math.cos(targetYaw-p.yaw))
   p.yaw+=Math.max(-dt*3.4,Math.min(dt*3.4,diff))
   // 转身未完成时放慢脚步，绝不倒着滑步
   const align=Math.max(.25,Math.cos(diff))
   const step=dt*p.speed*align
   p.s+=step*p.dir
   p.ph+=step*4.58
   moving=true
   p.look*=.9
   if(p.dir>0&&p.s>=p.dist){
    p.s=p.dist;p.dir=-1;p.dwell=2.2+(p.i%5)*.48
   }else if(p.dir<0&&p.s<=0){
    p.s=0;p.dir=1;p.dwell=2.2+((p.i+2)%5)*.48
   }
  }
  p.x=p.X+p.fx*p.s+p.nx*p.lane+p.ox
  p.z=p.Z+p.fz*p.s+p.nz*p.lane+p.oz
  if(world&&(p.ox||p.oz)&&(worldObstacle(p.x,p.z)||worldWater(p.x,p.z))){
   p.x-=p.ox;p.z-=p.oz;p.ox=p.oz=0
  }
  p.y=floor(p.x,p.z)
  p.moving=moving
 }
}

export function collideWalkers(px,pz,rad=.56){
 const minD=rad+.34
 const minD2=minD*minD
 for(const p of peds){
  const dx=px-p.x,dz=pz-p.z
  const d2=dx*dx+dz*dz
  if(d2<minD2&&d2>.0001){
   const d=Math.sqrt(d2)
   return {ped:p,nx:dx/d,nz:dz/d,pen:minD-d}
  }
 }
 return null
}

export function reactWalker(p,nx,nz,heavy=false,impSpeed=3){
 if(!p)return
 p.hitCd=.9
 p.pause=heavy?3.4:2.0
 const kick=heavy?Math.min(5.2,2.2+impSpeed*.45):1.6
 p.kvx=-nx*kick;p.kvz=-nz*kick
 p.ox-=nx*(heavy?.65:.35);p.oz-=nz*(heavy?.65:.35)
 p.x-=nx*(heavy?.65:.35);p.z-=nz*(heavy?.65:.35)
 if(heavy)p.fall=2.5
}

export function crowd(scene){
 const close=new Map()
 const g=new T.SphereGeometry(1,8,6)
 const people=new T.InstancedMesh(g,new T.MeshLambertMaterial(),routes.length*30)
 people.frustumCulled=false;scene.add(people)
 const shadows=new T.InstancedMesh(new T.CircleGeometry(1,14),new T.MeshBasicMaterial({color:0x3c3526,opacity:.27,transparent:true,depthWrite:false}),routes.length)
 shadows.frustumCulled=false;scene.add(shadows)
 return function(now,cam){
  if(lastPedT>0){
   const dt=Math.min(.08,Math.max(0,now-lastPedT))
   if(dt>0)stepWalkers(dt)
  }
  lastPedT=now
  for(const a of close.values())a.visible=false
  let j=0,num=0
  people.visible=shadows.visible=cam.position.y<208
  if(!people.visible)return
  function part(x,y,z,a,b,d,c,rot=0){
   o.position.set(x,y,z);o.scale.set(a,b,d);o.rotation.set(rot,0,0);o.updateMatrix()
   people.setMatrixAt(j,o.matrix.premultiply(m));people.setColorAt(j++,col.set(c))
  }
  for(const p of peds){
   const i=p.i,x=p.x,z=p.z,y=p.y
   if((cam.position.x-x)**2+(cam.position.z-z)**2>290**2)continue
   const ph=p.ph,height=.945+(i%7)*.016
   o.position.set(x,y+.049,z);o.rotation.set(-Math.PI/2,0,-.4);o.scale.set(.28,.55,1);o.updateMatrix();shadows.setMatrixAt(num++,o.matrix)
   if((cam.position.x-x)**2+(cam.position.z-z)**2<(world?44:85)**2){
    if(!close.has(i)){const a=student(i%roster.length);scene.add(a);close.set(i,a)}
    const a=close.get(i);a.visible=true;a.scale.setScalar(height)
    a.position.set(x,y+(p.fall>0?.12:0),z)
    const tilt=p.fall>0?Math.min(1,p.fall/.75)*1.28:0
    a.rotation.set(-tilt,p.yaw,0,'YXZ')
    a.pose(ph,p.moving?.88:0,p.dwell>0?p.look:.15*Math.sin(now*.6+i))
    if(p.greeting>0){
     const hand=a.getObjectByName('arm1')
     hand.rotation.x=.39;hand.rotation.z=1.28
     a.getObjectByName('elbow1').rotation.z=1.56+.28*Math.sin(p.greeting*9)
    }
    continue
   }
   m.makeRotationY(p.yaw+Math.PI);m.scale(v.setScalar(height));m.setPosition(x,y,z)
   // 远景服装配色与近景 student 配色保持完全一致，杜绝走近时突兀变身/空刷感
   const [,,shirt,hair,skin,trousers]=roster[i%roster.length]
   const moving=p.moving?1:0
   let bob=.018*Math.cos(ph*2)*moving,mid=.9+bob
   part(0,mid+.27,.025,.212,.365,.147,shirt,-.06)
   part(0,mid+.56,.055,.071,.124,.072,skin)
   part(0,mid+.724,.064,.111,.144,.128,skin)
   part(0,mid+.779,.032,.121,.112,.14,hair)
   if(i%3===0)part(0,mid+.65,-.07,.118,.184,.081,hair)
   if(i%4!==1)part(0,mid+.25,-.13,.177,.242,.123,i%3?0x32312d:0x78563a,.08)
   part(0,mid,.01,.185,.135,.124,trousers)
   for(let side of [-1,1]){
    let stride=side*Math.sin(ph)*moving,swing=side*Math.cos(ph)*moving,ang=stride*.48+.115
    let thigh=ang,shin=ang-.25-Math.max(0,swing)*.49
    let kneeY=mid-.42*Math.cos(thigh),kneeZ=.42*Math.sin(thigh)
    let footY=Math.max(.077,kneeY-.415*Math.cos(shin)),footZ=kneeZ+.415*Math.sin(shin)
    part(.095*side,mid-.203*Math.cos(thigh),kneeZ*.5,.1,.257,.104,trousers,-thigh)
    part(.095*side,(kneeY+footY)/2,(kneeZ+footZ)/2,.075,.245,.078,trousers,-shin)
    part(.095*side,footY-.01,footZ+.052,.078,.06,.147,0xe1dfd5)
    let aa=-stride*.39-.15,elbow=aa+.35
    let eY=mid+.428-.273*Math.cos(aa),eZ=.273*Math.sin(aa)
    part(.207*side,mid+.428-.13*Math.cos(aa),eZ*.48,.076,.177,.081,shirt,-aa)
    part(.219*side,eY-.122*Math.cos(elbow),eZ+.123*Math.sin(elbow),.057,.149,.061,i%2?shirt:skin,-elbow)
    part(.219*side,eY-.26*Math.cos(elbow),eZ+.26*Math.sin(elbow),.049,.065,.048,skin)
   }
  }
  people.count=j;shadows.count=num;people.instanceMatrix.needsUpdate=shadows.instanceMatrix.needsUpdate=true
  if(people.instanceColor)people.instanceColor.needsUpdate=true
 }
}
