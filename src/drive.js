import * as T from 'three'
import snd from './audio.js'
const $=s=>document.querySelector(s)
export function drive(ride,active,scene){
 const button=$('#gh-boost'),brake=$('#gh-drift'),label=$('#gh-thrust')
 const gauge=$('#gh-nitro'),fill=$('#gh-fill'),hud=$('#ghud'),value=$('#gh-charge'),status=$('#gh-status')
 const input=new Set()
 const jets={
  mini:{duration:.65,top:12.5,acc:11,fov:4,length:.74,name:'漂移小喷'},
  normal:{duration:.9,top:12.5,acc:13,fov:5.5,length:1,name:'喷气冲刺'},
  big:{duration:3,top:12.5,acc:15,fov:7,length:1.55,name:'满槽疾驰'}
 }
 let charge=0,turn=0,kind='',braking=false
 function fire(type){
  kind=type;time=jets[type].duration;snd.whoosh()
 }
 function cut(){time=0;kind=''}
 let since=0,time=0,rest=0,hold=false,sliding=false,phase=0
 ride.slip=0
 // Separate keyboard and touch presses. Cancelled or paused presses never fire.
 function press(id){
  if(!active()||input.has(id))return
  if(!input.size)since=performance.now()
  input.add(id)
 }
 function release(id,cancel=false){
  if(!input.delete(id)||input.size)return
  if(!cancel&&active()&&!braking&&performance.now()-since<260&&!hold&&kind!=='big'){
   // A full tank overrides a mini boost and the normal jet cooldown.
   if(charge>=1){charge=0;fire('big')}
   else if(rest<=0&&kind!=='mini'){rest=3.2;fire('normal')}
  }
  hold=false
 }
 function bind(el,down,up){
  let finger=null
  el.onpointerdown=e=>{
   e.preventDefault();if(finger!==null)return
   finger=e.pointerId
   try{el.setPointerCapture(finger)}catch{}
   down()
  }
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
   if(finger!==e.pointerId)return
   finger=null;up(e.type!=='pointerup')
  }
  el.oncontextmenu=e=>e.preventDefault()
 }
 bind(button,()=>press('touch'),cancel=>release('touch',cancel))
 bind(brake,()=>sliding=active(),cancel=>{sliding=false;if(cancel)turn=0})
 const flame=new T.Group()
 const pipe=new T.MeshStandardMaterial({color:0x384956,metalness:.72,roughness:.35})
 for(const side of [-1,1]){
  const nozzle=new T.Mesh(new T.CylinderGeometry(.052,.045,.17,14),pipe)
  nozzle.rotation.x=Math.PI/2;nozzle.position.set(side*.155,.49,.653);flame.add(nozzle)
  for(const [r,len,color] of [[.067,.98,0x169eff],[.041,.67,0x55faff],[.026,.42,0xffffff]]){
   const o=new T.Mesh(new T.ConeGeometry(r,len,12,1,true).translate(0,len*.5,0),new T.MeshBasicMaterial({color,blending:T.AdditiveBlending,transparent:true,opacity:.88,depthWrite:false,side:T.DoubleSide}))
   o.rotation.x=Math.PI/2;o.position.set(side*.155,.49,.73);o.name='jet';flame.add(o)
  }
 }
 // Short-lived wheel dust, pooled across turns.
 const fog=new T.InstancedMesh(new T.SphereGeometry(1,8,5),new T.MeshBasicMaterial({color:0xe2e3dc,transparent:true,opacity:.23,depthWrite:false}),22)
 const puffs=Array.from({length:22},()=>({life:0,x:0,y:0,z:0}))
 const o=new T.Object3D()
 let next=0,emit=0
 fog.visible=false;fog.frustumCulled=false;scene.add(fog)
 function smoke(dt){
  const a=ride.bike.group.rotation.y
  emit-=dt
  if(Math.abs(ride.slip)>.16&&emit<=0){
   emit=.035
   const f=puffs[next++%puffs.length]
   f.life=.67;f.x=ride.x+.59*Math.sin(a);f.z=ride.z+.59*Math.cos(a);f.y=ride.y+.045
  }
  let count=0
  for(const f of puffs){
   if(f.life<=0)continue
   f.life-=dt
   const age=.67-f.life
   o.position.set(f.x,f.y+age*.32,f.z)
   o.scale.setScalar(.026+.165*Math.sin(Math.PI*age/.7));o.updateMatrix()
   fog.setMatrixAt(count++,o.matrix)
  }
  fog.count=count;fog.visible=!!count
  if(count)fog.instanceMatrix.needsUpdate=true
 }
 function clear(full=true){
  input.clear();hold=sliding=braking=false;turn=0
  if(full){
   cut();charge=rest=ride.slip=0;flame.visible=fog.visible=false
   for(const p of puffs)p.life=0
   if(button.textContent!=='喷气')button.textContent='喷气'
   gauge.hidden=true
  }
  brake.classList.remove('on');button.classList.remove('on');label.hidden=true
 }
 function tick(dt,steer,speed,driftKey,stopping){
  if(!active()){clear();return}
  hold=input.size>0&&performance.now()-since>=260
  braking=stopping
  phase+=dt;rest=Math.max(0,rest-dt)
  time-=dt
  if(stopping||time<=0)cut()
  const angle=Math.abs(steer)
  const drift=!!(sliding||driftKey)&&speed>3.6&&angle>.1&&!stopping
  ride.slip=T.MathUtils.damp(ride.slip,drift?steer*.66:0,drift?7:8,dt)
  // Charge only on manual turns. Soft steering earns less, independent of frame rate.
  if(drift){
   const weight=Math.min(1,angle*1.35)*Math.min(1,speed/7)
   turn+=dt*weight
   if(kind!=='big')charge=Math.min(1,charge+dt*weight/1.6)
  }else{
   if(turn>=.2&&speed>3.6&&!stopping&&!kind)fire('mini')
   turn=0
  }
  smoke(dt)
  if(flame.parent!==ride.bike.group)ride.bike.group.add(flame)
  flame.visible=true
  const jet=jets[kind],big=kind==='big',ready=charge>=1
  for(const o of flame.children)if(o.name==='jet'){
   o.visible=!!jet
   if(jet){
    const width=big?1.36:kind==='mini'?.86:1
    o.scale.set(width,jet.length*(.94+.12*Math.sin(phase*53+o.position.x))*Math.min(1,time*6),width)
   }
  }
  button.classList.toggle('on',hold||!!jet);brake.classList.toggle('on',!!(sliding||driftKey))
  const word=big?'大喷中':ready?'大喷':kind==='mini'?'小喷':hold?'加速中':jet?'喷气中':rest>0?rest.toFixed(1)+' s':'喷气'
  if(button.textContent!==word)button.textContent=word
  const text=jet?jet.name:drift?'漂移集气':hold?'持续加速':''
  label.hidden=!text
  if(label.textContent!==text)label.textContent=text
  label.classList.toggle('boosting',!!jet)
  gauge.hidden=false
  const fraction=big?time/jet.duration:charge
  const pct=big?time.toFixed(1)+' s':Math.floor(fraction*100)+'%'
  if(value.textContent!==pct)value.textContent=pct
  const title=big?'大喷剩余':ready?(hud.classList.contains('touch')?'点按大喷':'Ctrl 大喷'):'氮气'
  if(status.textContent!==title)status.textContent=title
  gauge.classList.toggle('ready',ready||big)
  fill.style.transform='scaleX('+fraction+')'
 }
 return {press,release,tick,clear,get jet(){return jets[kind]},get kind(){return kind},get charge(){return charge},
  get time(){return time},get hold(){return hold},get rest(){return rest}}
}
