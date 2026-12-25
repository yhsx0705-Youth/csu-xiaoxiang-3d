// Static inspection stops. The pond, gate and ridge use Geo13 camera reference points.
export const views3D=[
 ['半月湖 · 曲桥',-19.266,10.355,-1147.487,19.331,11.607,-1132.8,32],
 ['潇湘 · 图书馆',582,4.5,189,674,13,211,38],
 ['岳麓山 · 牌楼',-502.52,16.843,-1375.777,-504.613,20.567,-1399.948,38],
 ['潇湘 · 玉带湖',795,15.886,314.787,706.275,13.778,286.19,40],
 ['岳麓山 · 校本部',-868.991,141.202,-1562.232,-477.867,49,-2041.761,32],
 ['麓南 · 生活区',-124,85,-727,-203,10,-885,44],
 ['潇湘 · 教学区',570,148,479,402,8,215,45],
 ['潇湘 · 图书馆前坪',604.3,1.33,215.2,675,11.5,213,63]
]
export const requestedView3D=Number(new URLSearchParams(location.search).get('view'))-1
export function scenicCamera({scene,cam,ctrl,shadows,toggleWeather,clear,back,refresh}){
 let index=-1,series=views3D
 const style=document.createElement('style')
 style.textContent='body.lens> :not(#scene):not(#view-controls):not(#terrain-state){display:none!important}body.lens #view-controls{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:5px;font-size:13px;line-height:1.4;padding:5px 7px;border-radius:32px;color:white;white-space:nowrap;background:#0b211dd9;box-shadow:0 3px 18px #00120b22}#view-controls button{padding:7px 11px;background:transparent;font-size:13px;color:white;border:0;cursor:pointer}#view-controls button:hover{background:#ffffff24;border-radius:24px}#view-controls b{font-weight:500;padding:0 8px}body.lens #terrain-state{bottom:80px!important}#view-controls[hidden],body.lens.nobar #view-controls{display:none!important}@media(max-width:540px){body.lens #view-controls{gap:1px;font-size:11px}#view-controls button{font-size:11px;padding:8px 6px}#view-controls b{padding:0 4px;max-width:36vw;text-overflow:ellipsis;overflow:hidden}}'
 document.head.append(style)
 const bar=document.createElement('div')
 bar.id='view-controls';bar.hidden=true
 bar.innerHTML='<button aria-label="上一景">◀</button><b></b><button aria-label="下一景">▶</button><button title="切换晴日与黄昏">日照</button><button>进入游戏</button>'
 document.body.append(bar)
 const [prev,next,light,play]=bar.querySelectorAll('button')
 light.onclick=toggleWeather
 function show(i,group=views3D){
  series=group
  if(index<0)clear()
  index=(i+series.length)%series.length
  bar.setAttribute('aria-busy','true')
  document.body.classList.add('lens');bar.hidden=false
  const [title,x,y,z,a,h,b,angle]=series[index]
  bar.querySelector('b').textContent=(index+1)+' / '+series.length+'　'+title
  cam.fov=Math.min(78,Math.atan(Math.tan(angle*Math.PI/360)*Math.max(1,1.58/cam.aspect))*360/Math.PI);cam.updateProjectionMatrix()
  ctrl.enabled=true;ctrl.maxPolarAngle=Math.PI*.86;ctrl.minDistance=.15
  ctrl.target.set(a,h,b);cam.position.set(x,y,z);ctrl.update()
  shadows(a,b,Math.min(800,Math.max(96,ctrl.getDistance()*.85)))
  refresh()
 }
 function exit(){
  index=-1;bar.hidden=true;document.body.classList.remove('lens','nobar')
  ctrl.maxPolarAngle=Math.PI*.476;ctrl.minDistance=5;back();refresh()
 }
 function showPoint(n){
  const points=globalThis.CSU_WORLD.landscape.views
  const selected=points[n]
  const shots=points.filter(p=>!p[3])
  show(shots.indexOf(selected),shots.map(([name,from,to])=>[name,...from,...to,51]))
 }
 next.onclick=()=>show(index+1,series);prev.onclick=()=>show(index-1,series);play.onclick=exit
 return {show,showPoint,get active(){return index>=0},key(e){
  if(e.repeat)return
  if(e.code==='ArrowRight'||e.code==='KeyG')show(index+1,series)
  if(e.code==='ArrowLeft')show(index-1,series)
  if(e.code==='Escape'||e.code==='Enter')exit()
  if(e.code==='KeyT')toggleWeather()
  if(e.code==='Tab')document.body.classList.toggle('nobar')
 }}
}
