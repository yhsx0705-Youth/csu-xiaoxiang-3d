// 安全头盔：与 students.js / scooter.js 同源的程序化低面建模，支持佩戴在角色头顶或放在电单车车筐内
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const helmetMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.36,metalness:.14,side:T.DoubleSide})
const visorMat=new T.MeshStandardMaterial({color:0x1b3338,roughness:.12,metalness:.25,transparent:true,opacity:.58,side:T.DoubleSide})
const cache=new Map()

function buildHelmetGeo(shellColor=0x1d6856,stripeColor=0xf4ead2){
 const parts=[]
 function add(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  if(g.index)g=g.toNonIndexed()
  for(const k of Object.keys(g.attributes))if(k!=='normal'&&k!=='position')g.deleteAttribute(k)
  const n=g.attributes.position.count,col=new T.Color(c),v=new Float32Array(n*3)
  for(let i=0;i<n;i++)col.toArray(v,i*3)
  g.setAttribute('color',new T.BufferAttribute(v,3))
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
  parts.push(g)
 }
 // 主盔壳（覆盖额头到后脑，预留面部开口）
 const dome=new T.SphereGeometry(.168,20,14,0,Math.PI*2,0,Math.PI*.64)
 dome.scale(1.01,1.02,1.09)
 add(dome,shellColor,0,.048,.012,-.08,0,0)
 // 后脑护颈弧
 const back=new T.SphereGeometry(.164,16,10,Math.PI*.18,Math.PI*.64,Math.PI*.48,Math.PI*.3)
 back.scale(1.01,1.02,1.08)
 add(back,shellColor,0,.045,.018,-.08,0,0)
 // 顶部中线装饰条 + 校园反光条
 add(new T.BoxGeometry(.028,.016,.24),stripeColor,0,.208,.015,-.08)
 add(new T.BoxGeometry(.058,.018,.012),0xdcf048,0,.042,.192,0,0,0)
 // 下缘橡胶包边
 const rim=new T.TorusGeometry(.163,.011,8,26)
 rim.scale(1.01,1.08,1)
 add(rim,0x222a2c,0,.018,.012,Math.PI/2-.08,0,0)
 // 两侧风镜卡扣与下颌带
 for(const s of [-1,1]){
  add(new T.CylinderGeometry(.018,.018,.014,12),0x273033,s*.166,.042,-.048,0,0,Math.PI/2)
  add(new T.BoxGeometry(.011,.135,.018),0x252c2e,s*.142,-.042,-.022,0,0,s*-.24)
 }
 // 下颌卡扣
 add(new T.BoxGeometry(.054,.016,.02),0xb8352a,0,-.116,-.036)
 // 顶部小透气口
 add(new T.BoxGeometry(.044,.014,.044),0x253033,0,.192,-.085,.35)
 return mergeGeometries(parts)
}

export function createHelmet(shellColor=0x1d6856,stripeColor=0xf4ead2){
 const key=shellColor+':'+stripeColor
 if(!cache.has(key))cache.set(key,buildHelmetGeo(shellColor,stripeColor))
 const g=new T.Group()
 g.name='安全头盔'
 const shell=new T.Mesh(cache.get(key),helmetMat)
 g.add(shell)
 // 半透明防风护目镜（面向 -Z）
 const visor=new T.Mesh(new T.CylinderGeometry(.169,.169,.086,20,1,true,Math.PI*.72,Math.PI*.56),visorMat)
 visor.position.set(0,.028,-.014)
 visor.rotation.x=-.08
 g.add(visor)
 return g
}
