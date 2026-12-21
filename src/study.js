import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// A camera-relative paperback. Dimensions in metres, local +Z faces the reader.
export function textbook(){
 const rig=new T.Group(),book=new T.Group()
 rig.name='随身物品 · 数学分析';rig.add(book)
 const c=document.createElement('canvas');c.width=768;c.height=1088
 const g=c.getContext('2d'),bg=g.createLinearGradient(0,0,650,1088)
 bg.addColorStop(0,'#183a54');bg.addColorStop(1,'#0a6970')
 g.fillStyle=bg;g.fillRect(0,0,768,1088)
 g.fillStyle='#071b29aa';g.fillRect(0,0,29,1088)
 g.fillStyle='#ffdb94';g.fillRect(51,0,4,1088);g.fillRect(111,158,553,3)
 g.font='30px "Microsoft YaHei"';g.fillText('高等学校数学教材',110,125)
 g.fillStyle='#fff6df';g.font='bold 125px "Microsoft YaHei"';g.fillText('数学分析',102,328)
 g.font='32px Georgia';g.fillText('MATHEMATICAL ANALYSIS',110,398)
 g.fillStyle='#ffdb94';g.font='bold 36px "Microsoft YaHei"';g.fillText('上 册',112,480)
 for(let j=0;j<24;j++){
  g.beginPath();g.strokeStyle=j===0?'#ffd994':'#87d6cc99';g.lineWidth=j===0?5:2
  for(let x=54;x<769;x++)g.lineTo(x,750+120*Math.sin(x*.008+j*.07)+j*6)
  g.stroke()
 }
 g.font='italic 39px Georgia';g.fillText('∫  f (x) dx',490,1003)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const mat=color=>new T.MeshStandardMaterial({color,roughness:.85})
 const cover=mat(0x104756),paper=mat(0xeee4c9),skin=mat(0xd49973),sleeve=mat(0x233b50)
 function box(w,h,d,x,y,z,m,r=.002){
  const o=new T.Mesh(new RoundedBoxGeometry(w,h,d,2,r),m)
  o.position.set(x,y,z);book.add(o);return o
 }
 box(.162,.228,.026,0,0,0,paper)
 for(const z of [-.014,.014])box(.166,.233,.002,0,0,z,cover,.0008)
 box(.006,.233,.031,-.081,0,0,cover)
 const face=new T.Mesh(new T.PlaneGeometry(.165,.232),new T.MeshBasicMaterial({map}))
 face.position.z=.0152;book.add(face)
 function oval(x,y,z,w,h,d,a,m=skin){
  const o=new T.Mesh(new T.SphereGeometry(1,18,14),m)
  o.scale.set(w,h,d);o.position.set(x,y,z);o.rotation.z=a;book.add(o)
 }
 oval(.114,-.158,.004,.046,.104,.045,.43,sleeve)
 oval(.088,-.095,-.006,.035,.062,.033,.29)
 for(let i=0;i<4;i++)oval(.069,-.101+i*.018,-.023,.031,.010,.012,-.21)
 oval(.071,-.067,.024,.015,.043,.014,.92)
 oval(.049,-.051,.026,.016,.013,.012,.65)
 oval(.048,-.05,.037,.009,.006,.002,.63,mat(0xe5b498))
 book.rotation.set(-.09,-.23,-.11)
 rig.pose=(cam,meters)=>{
  const h=.44*Math.tan(cam.fov*Math.PI/360)
  const size=h*Math.min(1.13,cam.aspect*.92)
  rig.scale.setScalar(size/.30)
  rig.position.set(Math.min(h*cam.aspect*.61,h*.99),-h*.49+.004*Math.sin(meters*3),-.44)
 }
 return rig
}
