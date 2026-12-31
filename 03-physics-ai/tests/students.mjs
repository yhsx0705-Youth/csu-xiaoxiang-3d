import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {makeHuman,makeBike} from '../roam-src/actors.js'
import {observeStudents,getStudent,loadStudent,saveStudent,studentLevel,students} from '../roam-src/student-model.js'
import {attention,passingGlance} from '../roam-src/student-attention.js'
import {officer} from '../roam-src/law-guards.js'
import {wristOffset} from '../roam-src/student-pose.js'

const models=await Promise.all(students.map((_,i)=>loadStudent(i)))
const identity=i=>{
  const actor=makeHuman()
  assert.equal(actor.userData.student.select(i),true)
  sample(actor,{})
  return actor
}
function sample(actor,state){
  actor.userData.animate({time:.2,dt:1/60,...state})
  actor.updateMatrixWorld(true)
}
const v=()=>new T.Vector3()

test('all six GLBs decode with valid weights, UVs, joint indices and three LODs',async()=>{
  assert.deepEqual(students.map(a=>a.name),['林夏','周越','苏芮','陈屿','许棠','贝拉克'])
  for(const [i,m] of models.entries()){
    assert.equal(await loadStudent(i),m)
    const [near,mid,far]=m.levels
    assert.ok(near[0].index.count<3*38000)
    assert.ok(mid[0].index.count<3*6000)
    assert.ok(far[0].index.count<3*1700)
    const a=near[0].attributes
    assert.ok(a.position.count>10000)
    for(const attr of Object.values(a))assert.ok(attr.array.every(Number.isFinite))
    assert.ok(a.skinIndex.array.every(k=>k<16))
    for(let j=0;j<a.position.count;j++){
      const w=new T.Vector4().fromBufferAttribute(a.skinWeight,j)
      assert.ok(Math.abs(w.x+w.y+w.z+w.w-1)<1e-6)
      if(a.partId.getX(j)===0&&a.portraitUv.getZ(j)>.001){
        const x=a.portraitUv.getX(j)*3, y=a.portraitUv.getY(j)*2
        assert.equal(Math.floor(x),i%3)
        assert.equal(Math.floor(y),Math.floor(i/3))
      }
    }
    for(const [normal,helmet] of m.levels){
      assert.equal(normal.index,helmet.index)
      assert.equal(normal.attributes.position,a.position)
      assert.ok(normal.index.array.every(n=>n<a.position.count))
      assert.ok(helmet.drawRange.count<normal.drawRange.count)
      assert.equal(normal.drawRange.count%3,0)
      let locks=0
      for(let j=0;j<normal.index.count;j++){
        const vertex=normal.index.getX(j)
        const hair=a.partId.getX(vertex)===7
        if(j>=helmet.drawRange.count)assert.ok(hair)
        if(hair&&j<helmet.drawRange.count){
          assert.ok(a.position.getY(vertex)<.735)
          if(a.position.getY(vertex)<.58)locks++
        }
      }
      if([0,2,4].includes(i))assert.ok(locks>0,'long hair should remain below the helmet')
    }
  }
  await assert.rejects(loadStudent(6),RangeError)
})

test('measured stature, ground contact, true hair geometry and accessories survive swapping',()=>{
  const actor=identity(0),skin=actor.children[0],rig=skin.skeleton
  for(let k=0;k<2;k++)for(const [i,m] of models.entries()){
    actor.userData.student.select(i)
    sample(actor,{})
    assert.equal(skin.skeleton,rig)
    // Measure the actual skinned body. Box3.setFromObject also includes the
    // cached invisible helmet from the previous ride.
    const bounds=new T.Box3(),point=v()
    for(let j=0;j<skin.geometry.attributes.position.count;j++)
      bounds.expandByPoint(skin.getVertexPosition(j,point).applyMatrix4(skin.matrixWorld))
    assert.ok(Math.abs(bounds.min.y)<.003)
    assert.ok(Math.abs(bounds.max.y-m.height)<.036)
    const locks=actor.getObjectByName('额发与鬓角')
    assert.ok(locks.visible&&locks.geometry.index.count>3000)
    assert.equal(Boolean(actor.getObjectByName('细金属框')),i===2)
    assert.equal(Boolean(actor.getObjectByName('深色圆框')),i===3)
    assert.equal(Boolean(actor.getObjectByName('摄影社 · 相机')),i===5)
    assert.ok(actor.getObjectByName('口腔内侧').visible)
    sample(actor,{ride:true,helmet:true})
    assert.equal(locks.visible,false)
    assert.ok(actor.getObjectByName('安全头盔').visible)
    assert.equal(skin.geometry,m.levels[0][1])
    sample(actor,{ride:false})
    assert.equal(actor.getObjectByName('安全头盔').visible,false)
    assert.ok(locks.visible)
  }
  assert.equal(actor.userData.student.select('2'),false)
  assert.equal(actor.userData.student.index,5)
  actor.userData.dispose()
})

test('all fingers wrap around the 23 mm bar during banking and reverse steering',()=>{
  const bike=makeBike()
  for(let i=0;i<6;i++){
    const h=identity(i),mesh=h.children[0]
    for(const steer of [-1,0,1])for(const speed of [-3,9]){
      const state={speed,ride:true,helmet:true,motion:{steer,lean:.5*steer,brake:1,
        impact:.3,pitch:-.3,slip:.15,signedSpeed:speed}}
      sample(h,state); sample(bike,state)
      const fork=bike.children[1],attr=mesh.geometry.attributes
      const toFork=fork.matrixWorld.clone().invert().multiply(mesh.matrixWorld)
      for(const [name,side] of [['左腕',-1],['右腕',1]]){
        const anchor=new T.Vector3(.285*side,1.057,.105)
        const grip=h.getObjectByName(name).localToWorld(wristOffset.clone().negate())
        assert.ok(grip.distanceTo(fork.localToWorld(anchor.clone()))<.00001)
        const point=v()
        let near=0
        for(let j=0;j<attr.position.count;j++){
          if(attr.skinIndex.getX(j)!==(side>0?15:9))continue
          mesh.getVertexPosition(j,point).applyMatrix4(toFork).sub(anchor)
          if(Math.abs(point.x)>.047)continue
          const r=Math.hypot(point.y,point.z)
          assert.ok(r>.0227,'finger inside the bar')
          if(r<.042)near++
        }
        assert.ok(near>140)
      }
    }
    h.userData.dispose()
  }
})

test('each blink closes the rim without moving eyebrows or the jaw',()=>{
  for(const [i,m] of models.entries()){
    const a=identity(i),mesh=a.children[0]
    sample(a,{time:2.13})
    assert.equal(mesh.morphTargetInfluences[1],1)
    assert.equal(mesh.material.userData.blink.value,1)
    const g=m.levels[0][0],{position,partId,lid}=g.attributes
    const blink=g.morphAttributes.position[1]
    let covered=0
    for(let j=0;j<position.count;j++){
      if(partId.getX(j)!==0)continue
      const dx=lid.getX(j),dy=lid.getY(j)
      if(Math.abs(dy)>10||position.getY(j)<.64)assert.equal(Math.abs(blink.getY(j)),0)
      if(lid.getZ(j)>0&&Math.abs(dx)<8&&Math.abs(dy)<4.38){
        const seam=-2.27+2.31*(dx/12)**2+1.1*dx/12
        assert.ok(Math.abs(dy+blink.getY(j)*1000-seam)<.001)
        covered++
      }
    }
    assert.ok(covered>30)
    sample(a,{time:2.52})
    assert.equal(mesh.morphTargetInfluences[1],0)
    a.userData.dispose()
  }
})

test('eyes find the target first, settle with the head, and stop for a paused frame',()=>{
  const look=attention(2)
  const dt=1/60
  look.update({time:0,dt,attentionYaw:0})
  const first={...look.update({time:dt,dt,attentionYaw:.51})}
  assert.ok(first.x<-.85&&first.yaw>0&&first.yaw<.04)
  for(let i=2;i<90;i++)look.update({time:i*dt,dt,attentionYaw:.51})
  const settled={...look.state}
  assert.ok(settled.yaw>.26&&settled.yaw<.28)
  assert.deepEqual({...look.update({time:1.5,dt:0,attentionYaw:-.51})},settled)
  for(let i=90;i<145;i++)look.update({time:i*dt,dt,ride:true,attentionYaw:.51})
  assert.ok(look.state.yaw<.002)
  const p={x:0,y:0,z:0,yaw:0}
  assert.ok(passingGlance({x:1,y:0,z:-2},p,2.2)<0)
  assert.equal(passingGlance({x:0,y:0,z:2},p,2),undefined)
  assert.equal(passingGlance({x:0,y:0,z:-2},{...p,bike:{}},2),undefined)
})

test('gaze, helmet and gear changes do not leak across actors sharing the same appearance',()=>{
  const a=identity(3),b=identity(3)
  sample(a,{attentionYaw:.44,helmet:true,time:1,chat:true})
  sample(b,{attentionYaw:-.44,time:1})
  const x=a.children[0],y=b.children[0]
  assert.notEqual(x.material,y.material)
  assert.ok(x.material.userData.glance.x<0&&y.material.userData.glance.x>0)
  assert.ok(x.morphTargetInfluences[2]>0&&y.morphTargetInfluences[2]===0)
  assert.equal(x.geometry.attributes.position,y.geometry.attributes.position)
  assert.notEqual(x.geometry.drawRange.count,y.geometry.drawRange.count)
  a.userData.dispose()
  b.userData.dispose()
})

test('LOD avoids rapid swaps and patrol officers retain uniforms after student loading',()=>{
  assert.equal(studentLevel(8.5,false,0),0)
  assert.equal(studentLevel(8.5,false,1),1)
  assert.equal(studentLevel(23,false,2),2)
  assert.equal(studentLevel(23,false,1),1)
  assert.equal(studentLevel(16,true,1),2)
  const cop=officer(1).actor,skin=cop.children[0],uniform=skin.geometry
  const other=makeHuman(4),actor=other.children[0]
  for(const distance of [2,11,42,24,7,3]){
    sample(cop,{distance});sample(other,{distance})
    assert.equal(skin.geometry,uniform)
    assert.ok(skin.geometry.attributes.finish)
    assert.equal(actor.geometry,models[4].levels[distance<8?0:distance>=24?2:1][0])
    assert.equal(other.getObjectByName('额发与鬓角').visible,distance<8)
  }
  other.userData.dispose();cop.userData.dispose()
})

test('role save validates the index and copes with disabled browser storage',()=>{
  const old=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  let value='null'
  try{
    Object.defineProperty(globalThis,'localStorage',{value:{getItem:()=>value,setItem:(k,v)=>value=v},configurable:true})
    assert.equal(getStudent(),0)
    assert.equal(saveStudent(3),true)
    assert.equal(getStudent(),3)
    assert.equal(makeHuman().userData.student.index,3)
    for(const invalid of [-1,6,.33,'2',null,NaN])assert.equal(saveStudent(invalid),false)
    assert.equal(getStudent(),3)
    Object.defineProperty(globalThis,'localStorage',{get(){throw Error('disabled')},configurable:true})
    assert.equal(getStudent(),0)
    assert.equal(saveStudent(2),false)
  }finally{
    if(old)Object.defineProperty(globalThis,'localStorage',old)
    else delete globalThis.localStorage
  }
})

test('pooled challenge walkers obey scene-local distance and quality without extra inputs',()=>{
  const a=new T.Scene(),b=new T.Scene(),group=new T.Group()
  const viewer={x:32,z:0,rush:{},quality:'均衡'}
  observeStudents(a,viewer)
  observeStudents(b,{x:0,z:0,quality:'均衡'})
  const m=makeHuman(210),skin=m.children[0],geometry=()=>skin.geometry
  a.add(group)
  group.add(m)
  group.position.x=32
  m.position.x=1
  sample(m,{})
  assert.equal(geometry(),models[0].levels[0][0])
  assert.ok(m.getObjectByName('额发与鬓角').visible)
  m.position.x=6
  sample(m,{})
  assert.equal(geometry(),models[0].levels[1][0])
  assert.ok(!m.getObjectByName('额发与鬓角').visible)
  viewer.rush=null
  sample(m,{})
  assert.equal(geometry(),models[0].levels[0][0])
  b.add(group)
  sample(m,{})
  assert.equal(geometry(),models[0].levels[2][0])
  assert.ok(!m.getObjectByName('额发与鬓角').visible)
  m.userData.dispose()
})

// Compare the sock and denim on the actual indexed surfaces in bind space.
// Include both sides. The fabric must cover the sock well above the heel.
function crossSection(g){
  const {position:p,partId:t}=g.attributes
  const spans=[[],[]]
  for(let j=0;j<g.index.count;j+=3){
    const v=[0,1,2].map(k=>g.index.getX(j+k))
    const part=t.getX(v[0])
    if(part!==1&&part!==3)continue
    const [a,b,c]=v.map(k=>[p.getX(k),p.getY(k),p.getZ(k)])
    if(v.every(k=>p.getY(k)<-.795)||v.every(k=>p.getY(k)>-.68))continue
    const dx=b[0]-a[0],dy=b[1]-a[1],ux=c[0]-a[0],uy=c[1]-a[1]
    const det=dx*uy-dy*ux
    if(Math.abs(det)<1e-8)continue
    for(let row=0;row<12;row++)for(let col=0;col<26;col++){
      const x=.049+col*.004-a[0],y=-.79+row*.009-a[1],i=row*26+col
      const u=(x*uy-y*ux)/det,w=(dx*y-dy*x)/det
      if(u<0||w<0||u+w>1)continue
      const depth=a[2]+u*(b[2]-a[2])+w*(c[2]-a[2])
      const face=spans[part===1?0:1][i]??=[Infinity,-Infinity]
      face[0]=Math.min(face[0],depth)
      face[1]=Math.max(face[1],depth)
    }
  }
  return spans
}

test('trouser cuffs contain the sock geometry above each shoe',()=>{
  for(const m of models){
    const [jeans,socks]=crossSection(m.levels[0][0])
    let probes=0
    for(const [i,sock] of socks.entries()){
      if(!sock)continue
      const denim=jeans[i]
      assert.ok(denim&&denim[0]<sock[0]&&denim[1]>sock[1],m.name+' exposed sock at sample '+i)
      probes++
    }
    assert.ok(probes>24)
  }
})
