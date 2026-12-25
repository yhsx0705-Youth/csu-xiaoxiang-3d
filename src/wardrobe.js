import * as T from 'three'

const wardrobeCss=`
body.world-edition #cast.studio[open]{
 width:min(970px,95vw);max-width:95vw;max-height:95dvh;display:grid;
 grid-template-columns:minmax(0,.98fr) minmax(0,1fr);
 grid-template-rows:auto auto auto;gap:17px 24px;align-items:center;padding:20px 23px 20px 20px;
 background:#faf9f4;border-radius:23px;box-shadow:0 22px 100px #132b3385;
}
#cast.studio .fitting{grid-row:1/4;grid-column:1;align-self:stretch;position:relative;isolation:isolate;
 border-radius:16px;overflow:hidden;min-height:485px;display:flex;align-items:center;justify-content:center}
.fitting canvas{width:100%;height:100%;position:absolute;inset:0;touch-action:none;cursor:grab;display:block;user-select:none}
.fitting canvas:active{cursor:grabbing}
#cast.studio .fitting-nav{display:flex;background:#122c2deb;backdrop-filter:blur(9px);position:absolute;bottom:15px;left:50%;transform:translateX(-50%);border-radius:28px;padding:4px;gap:3px;white-space:nowrap}
#cast.studio .fitting-nav button{min-width:50px;padding:8px 10px;font-size:13px;font-weight:600;border-radius:22px;color:#fffef6}
#cast.studio .fitting-nav button[aria-pressed=true]{background:#f8f6eb;color:#143935}
#cast.studio .fitting-code{font:bold 13px/1.1 system-ui;color:#173635a8;position:absolute;top:17px;left:16px;letter-spacing:1.4px;pointer-events:none}
#cast.studio .fitting-hint{position:absolute;right:14px;top:15px;line-height:1.5;font-size:12px;color:#213f3a;pointer-events:none}
#cast.studio #cast-title{grid-row:1;grid-column:2;margin:8px 0 0;font-weight:700;font-size:23px;letter-spacing:.5px}
#cast.studio #cast-back{top:26px;right:22px;position:absolute;color:#486b61}
body.world-edition #cast.studio #portraits{grid-template-columns:repeat(3,minmax(0,1fr));grid-column:2;grid-row:2;gap:11px}
#cast.studio #portraits button{border-radius:12px;border:2px solid transparent;background:#f0eee7;padding-bottom:9px}
#cast.studio #portraits button[aria-pressed=true]{background:#e2efe7;border-color:#21715d}
#cast.studio #portraits button:focus-visible{outline:2px solid #bd8936;outline-offset:2px}
#cast.studio #portraits img{margin:0 0 7px;aspect-ratio:1.14;object-fit:cover;object-position:50% 33%;max-height:137px}
#cast.studio #portraits strong{font-size:16px;line-height:1.4}
body.world-edition #cast.studio #portraits small{font-size:11px;display:block;overflow:hidden;text-overflow:ellipsis}
#cast.studio #casting{grid-column:2;grid-row:3;border-top:1px solid #d3dcd2;padding:15px 0 0;margin:0;align-self:end}
#cast.studio #cast-name{color:#173a34;font-size:19px}
#cast.studio #casting #cast-ok{background:#15584c;color:white;border-radius:12px;padding:13px 25px;font-size:15px;font-weight:600}
#cast.studio>p{display:none}
@media(max-width:760px) and (min-height:490px){
 body.world-edition #cast.studio[open]{width:min(500px,95vw);display:flex;flex-direction:column;gap:10px;align-items:stretch;padding:13px;max-height:96dvh}
 #cast.studio #cast-title{order:0;font-size:18px;margin:2px 0 1px 3px}
 #cast.studio #cast-back{top:11px;right:15px}
 #cast.studio .fitting{order:1;min-height:0;flex:1 0 auto;height:min(43dvh,405px)}
 body.world-edition #cast.studio #portraits{order:2;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
 #cast.studio #portraits button{padding-bottom:3px}
 #cast.studio #portraits img{height:clamp(48px,10dvh,89px);object-fit:cover;object-position:50% 40%;margin-bottom:4px}
 #cast.studio #portraits strong{font-size:13px;text-align:center;padding:0}
 body.world-edition #cast.studio #portraits small{display:none}
 #cast.studio #casting{order:3;align-self:stretch;padding:8px 0 0}
 #cast.studio #casting #cast-ok{padding:9px 16px}
 #cast.studio .fitting-nav{bottom:7px}
 #cast.studio .fitting-nav button{min-width:41px;padding:6px 7px;font-size:12px}
}
@media(max-height:489px){
 body.world-edition #cast.studio[open]{padding:11px;gap:6px 16px;width:94vw;max-height:96dvh}
 #cast.studio .fitting{min-height:245px}
 #cast.studio #cast-title{font-size:16px;margin:0}
 #cast.studio #cast-back{top:8px;right:12px}
 #cast.studio #portraits img{height:22vh;margin-bottom:2px}
 body.world-edition #cast.studio #portraits{gap:5px}
 #cast.studio #portraits button{padding-bottom:3px}
 #cast.studio #portraits strong{font-size:12px}
 body.world-edition #cast.studio #portraits small{display:none}
 #cast.studio #casting{padding:5px 0 0}
 #cast.studio #casting #cast-ok{padding:7px 12px;font-size:13px}
 #cast.studio .fitting-nav button{min-width:0;padding:5px;font-size:11px}
 #cast.studio .fitting-nav{bottom:5px}
}`
export function wardrobe(menu,roster,student,makeScooter){
 const css=document.createElement('style');css.textContent=wardrobeCss;document.head.append(css)
 const stage=document.createElement('div')
 stage.className='fitting'
 menu.classList.add('studio')
 menu.append(stage)
 const draw=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
 const lens=new T.PerspectiveCamera(24,1,.02,12),scene=new T.Scene(),pivot=new T.Group()
 const panel=draw.domElement
 panel.setAttribute('aria-label','旋转查看学生模型')
 panel.tabIndex=0
 stage.append(panel)
 const modes=document.createElement('div'),code=document.createElement('div'),hint=document.createElement('div')
 modes.className='fitting-nav';code.className='fitting-code';hint.className='fitting-hint'
 hint.textContent='拖动旋转 · 滚轮缩放'
 stage.append(code,hint,modes)
 function softbox(hex,power,x,y,z){
  const light=new T.DirectionalLight(hex,power);light.position.set(x,y,z);scene.add(light)
 }
 scene.add(pivot,new T.HemisphereLight(0xfff6ed,0xb9cddd,1.61))
 softbox(0xffe4cc,2.12,3.8,4.2,-4.7)
 softbox(0xe4f1ff,1.83,-3,2.2,3.8)
 softbox(0xdeeefb,.63,-3,.3,-2)
 const fog=document.createElement('canvas');fog.width=fog.height=96
 const ctx=fog.getContext('2d'),gr=ctx.createRadialGradient(48,48,0,48,48,48)
 gr.addColorStop(0,'#172d34b8');gr.addColorStop(.38,'#172d3462');gr.addColorStop(1,'#172d3400')
 ctx.fillStyle=gr;ctx.fillRect(0,0,96,96)
 const shadow=new T.Mesh(new T.PlaneGeometry(1.13,.69),new T.MeshBasicMaterial({map:new T.CanvasTexture(fog),transparent:true,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=-.014;pivot.add(shadow)
 const shots=[[1.587,.47],[1.358,1.06],[.836,2.265],[.846,2.29],[.83,2.34]]
 let mode=0,id=-1,model,bike,angle=.31,tilt=.027,drag,zoom=1,wasSeated=false
 let scheduled=0,last=0,selected=0
 const controls=['特写','半身','全身','行走','骑行'].map((label,i)=>{
  const b=document.createElement('button');b.type='button';b.textContent=label
  b.onclick=()=>{mode=i;zoom=1;angle=[.31,.37,.47,.89,1.28][mode];tilt=mode>=2?.062:.027;select(selected)}
  modes.append(b);return b
 })
 function render(time){
  scheduled=0
  if(!menu.open||!model||!stage.clientWidth)return
  scheduled=requestAnimationFrame(render)
  if(time-last<33&&!drag)return
  last=time
  const w=stage.clientWidth,h=stage.clientHeight
  const scale=Math.min(2,Math.max(devicePixelRatio,1.55))
  if(panel.width!==Math.round(scale*w)||panel.height!==Math.round(scale*h)){
   draw.setSize(Math.round(scale*w),Math.round(scale*h),false)
   lens.aspect=w/h;lens.updateProjectionMatrix()
  }
  const walking=mode===3
  model.pose(time*.0066,walking?.92:0,.035*Math.sin(time*.0014),0)
  const centre=model.userData.realStudent?(mode===0?model.userData.eye[1]-.026:mode===1?model.userData.eye[1]-.205:model.userData.height*.46):shots[mode][0]
  const span=(model.userData.realStudent&&mode===0?.45:shots[mode][1]),distance=span/(2*Math.tan(lens.fov*Math.PI/360))*zoom*Math.max(1,(mode===4?.98:.72)/lens.aspect)
  pivot.rotation.y=angle
  lens.position.set(0,centre+Math.sin(tilt)*distance,-Math.cos(tilt)*distance);lens.lookAt(0,centre,0)
  draw.render(scene,lens)
 }
 function select(next){
  selected=next
  const seated=mode===4
  if(id!==selected||seated!==wasSeated){
   model?.removeFromParent()
   id=selected;wasSeated=seated;model=student(id,seated)
   if(seated&&!bike){bike=makeScooter().group;pivot.add(bike)}
   if(bike)bike.visible=seated
   shadow.scale.set(seated?1.45:1,1,seated?1.5:1)
   shadow.position.z=seated?.083:0
   pivot.add(model)
   code.textContent='CSU  /  '+String(id+1).padStart(2,'0')
   stage.style.background='radial-gradient(ellipse at 47% 31%, #fffdf4 0%, '+roster[id][7]+' 93%)'
  }
  controls.forEach((c,k)=>c.setAttribute('aria-pressed',String(mode===k)))
  if(!scheduled)scheduled=requestAnimationFrame(render)
 }
 panel.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,a:angle,t:tilt};panel.setPointerCapture(e.pointerId)}
 panel.onpointermove=e=>{
  if(!drag)return
  angle=drag.a+(e.clientX-drag.x)*.012
  tilt=T.MathUtils.clamp(drag.t+(e.clientY-drag.y)*.0033,-.30,.39)
 }
 panel.onlostpointercapture=panel.onpointercancel=panel.onpointerup=()=>drag=null
 panel.onwheel=e=>{e.preventDefault();zoom=T.MathUtils.clamp(zoom*Math.exp(e.deltaY*.00087),.64,1.8)}
 panel.onkeydown=e=>{if(e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault();angle+=e.code==='ArrowRight'?.32:-.32}}
 return {select}
}
