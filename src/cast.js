import * as T from 'three'
import {student,roster} from './students.js'
import {createHelmet} from './helmet.js'
import {dressHands} from './cockpit.js'
import {world,enhanced} from './worldGround.js'
import {wardrobe} from './wardrobe.js'
import {makeScooter} from './scooter.js'
import {floor} from './level.js'
const $=s=>document.querySelector(s)
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem('csu.'+k);localStorage.setItem('csu.'+k,v)}catch{}}
function portraits(){
 const draw=new T.WebGLRenderer({antialias:true,alpha:true})
 draw.setSize(320,368)
 const stage=new T.Scene(),lens=new T.PerspectiveCamera(23,320/368,.1,8)
 lens.position.set(0,1.55,enhanced?-1.49:-1.81);lens.lookAt(0,enhanced?1.535:1.49,0)
 const sun=new T.DirectionalLight(0xfff0da,2)
 sun.position.set(3,4,-4)
 stage.add(sun,new T.HemisphereLight(0xfffafa,0xe4d6ce,1.96))
 roster.forEach(([name,outfit,,,,,bg],i)=>{
  const a=student(i)
  a.rotation.y=i%2?.32:-.32;a.pose(0,0,enhanced?(i%2?-.05:.05):(i%2?-.17:.17))
  if(enhanced&&a.userData.realStudent){
   const y=a.userData.eye[1]-.032
   lens.position.set(0,y+.015,-1.255);lens.lookAt(0,y,0)
  }else if(enhanced)a.getObjectByName('eyelids').scale.y=1
  stage.add(a);draw.render(stage,lens)
  const b=document.createElement('button');b.type='button'
  b.innerHTML='<img alt="" style="background:'+bg+'" src="'+draw.domElement.toDataURL()+'"><strong>'+name+'</strong><small>'+outfit+'</small>'
  $('#portraits').appendChild(b);stage.remove(a)
 })
 draw.dispose();draw.forceContextLoss()
}
export function cast(scene,cam,blocked,invalidate){
 let who=Number(store('role'))||0,third=false,choice
 if(!roster[who])who=0
 let fitting,actor,seat,step=0,dist=0,weight=0,range=0
 const lens=cam.clone(false),menu=$('#cast')
 const ground=new T.Mesh(new T.CircleGeometry(1,24),new T.MeshBasicMaterial({color:0x302416,transparent:true,opacity:.3,depthWrite:false}))
 ground.rotation.x=-Math.PI/2;ground.scale.set(.29,.39,1);ground.visible=false;scene.add(ground)
 function refresh(){
  dressHands(who,roster[who][2],roster[who][4])
  actor?.removeFromParent();seat?.removeFromParent()
  actor=student(who);seat=student(who,true);actor.visible=seat.visible=false
  for(const m of [actor,seat]){
   const h=createHelmet(0x1d6856,0xf4ead2)
   if(enhanced)h.scale.setScalar(m.userData.realStudent?.71:.855)
   h.position.set(0,m.userData.realStudent?.044:.032,.004);h.visible=false
   m.getObjectByName('head').add(h);m.helmet=h
  }
  scene.add(actor)
 }
 refresh()
 function paint(){
  Array.from($('#portraits').children).forEach((el,i)=>el.setAttribute('aria-pressed',i===choice))
  $('#cast-name').textContent=roster[choice][0]
  fitting?.select(choice)
 }
 function toggle(v){
  third=v;range=0;invalidate()
  for(const id of ['#perspective','#ph-view','#gh-view']){
   const button=$(id)
   button.textContent=third?'第三人称':'第一人称'
   button.title='切换到'+(third?'第一人称':'第三人称')+'（V）'
   button.setAttribute('aria-label',button.title)
   button.setAttribute('aria-pressed',String(third))
  }
 }
 toggle(third)
 function open(first=false){
  $('#cast-back').textContent=first?'先看地图':'取消'
  $('#cast-ok').textContent=first?'进入校园':'确认选择'
  if(!$('#portraits').children.length){
   portraits()
   if(enhanced)fitting=wardrobe(menu,roster,student,makeScooter)
   Array.from($('#portraits').children).forEach((el,i)=>el.onclick=()=>{choice=i;paint()})
  }
  const focus=first&&enhanced?Number(new URLSearchParams(location.search).get('role'))-1:-1
  choice=roster[focus]?focus:who;paint();menu.showModal()
  $('#portraits').children[choice].focus({preventScroll:true})
 }
 $('#cast-back').onclick=()=>menu.close()
 $('#cast-ok').onclick=()=>{
  if(choice!==who){who=choice;store('role',who);refresh()}
  invalidate();menu.close('apply')
 }
 function view({walk,ride,game,meters,yaw,pitch,dt,hand,heldBook,helmetOn=false}){
  actor.visible=seat.visible=ground.visible=false
  if(actor.helmet)actor.helmet.visible=helmetOn
  if(seat.helmet)seat.helmet.visible=helmetOn
  const onBike=ride.on,playing=!game.active||game.phase==='red'||game.phase==='ride'
  const delta=Math.min(.6,Math.abs(meters-dist));dist=meters
  if(hand)hand.visible=playing&&(!third||!walk)
  if(heldBook)heldBook.visible=!third
  if(actor.paper)actor.paper.visible=false
  if(!third||!walk||!playing){range=0;return cam}
  const x=onBike?ride.x:cam.position.x,z=onBike?ride.z:cam.position.z,y=world&&!onBike?cam.position.y-1.68:floor(x,z)
  const targetY=y+(onBike?1.16:1.12)
  const turn=onBike?yaw+ride.slip*.52:yaw
  const elev=T.MathUtils.clamp(.27-pitch*.68,.03,1.18)
  const dx=Math.sin(turn)*Math.cos(elev),dz=Math.cos(turn)*Math.cos(elev),dy=Math.sin(elev)
  let limit=(onBike?4.12:3.87)*Math.max(1,Math.min(1.4,1/cam.aspect))
  for(let r=.38;r<limit;r+=.18){
   if(blocked(x+dx*r,z+dz*r,targetY+dy*r)){limit=Math.max(.2,r-.25);break}
  }
  range=range?Math.min(limit,range+dt*6):limit
  if(range<1.15){if(hand)hand.visible=true;if(heldBook)heldBook.visible=true;return cam}
  if(onBike){
   if(seat.parent!==ride.bike.group)ride.bike.group.add(seat)
   seat.visible=true;seat.pose(0,0,ride.look*.28,ride.bike.steer.rotation.y)
  }else{
   actor.visible=ground.visible=true
   if(heldBook){
    if(!actor.paper){
     const paper=new T.Group()
     for(const part of heldBook.children[0].children.slice(0,5))paper.add(part.clone())
     actor.getObjectByName('arm1').add(paper)
     actor.paper=paper;paper.position.set(.045,-.636,-.13);paper.rotation.set(.1,Math.PI/2,0)
    }
    actor.paper.visible=true
   }
   ground.position.set(x,y+.037,z)
   step+=Math.min(delta*(world&&delta>dt*3?3.8:4.5),dt*16);weight=T.MathUtils.damp(weight,delta>.0001?1:0,15,dt)
   if(world){
    const sprint=T.MathUtils.clamp((delta/Math.max(.001,dt)-2.4)/2.4,0,1)
    actor.rotation.x=T.MathUtils.damp(actor.rotation.x,-.095*sprint,9,dt)
    actor.rotation.z=.016*Math.sin(step)*weight
   }
   actor.position.set(x,y,z);actor.rotation.y=yaw;actor.pose(step,weight)
  }
  lens.aspect=cam.aspect;lens.fov=onBike?cam.fov-6:61
  lens.position.set(x+dx*range,targetY+dy*range,z+dz*range)
  lens.lookAt(x,targetY+(onBike?.34:.10),z);lens.rotateZ(onBike?-ride.lean*.14:0);lens.updateProjectionMatrix()
  return lens
 }
 return {view,open,toggle:()=>toggle(!third),get third(){return third},get who(){return who}}
}