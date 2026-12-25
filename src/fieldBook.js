import * as T from 'three'
import {student,roster} from './students.js'
import {floor} from './level.js'
import {askWalker} from './walkers.js'

export const stops=[
 ['潇湘','图书馆前坪','贝拉克',5,[604.3,215.2,688,220,.12], '我是贝拉克，来中南留学后就加入了摄影社。拍图书馆时我总要等一会儿，等长廊里有人走出来，画面才有了故事。','借一束光'],
 ['潇湘','南门','小棠',4,[520,575,520,610,.09], '我每天夜跑都从这儿折返。要不要和我数数，回图书馆之前能碰见几辆小电驴？','晚风作伴'],
 ['麓南','升华二食堂','阿越',1,[-185,-780,-201,-825,.14], '下课铃一响，楼下就全是熟人。先去占个靠窗的位置，我去看看今天窗口还剩什么。','人间烟火'],
 ['麓南','半月湖（荷花池）','小芮',2,[12,-1093,20,-1133,.045], '你看，曲桥把水面分开了。站在岸边看亭子，和走到亭子里回望岸边，像两张不同的明信片。','一池夏色'],
 ['岳麓山','校本部牌楼','陈同学',3,[-478,-1372,-504,-1400,.14], '我们班约好，毕业时还要站回第一次合影的位置。等你把三校区走完，记得到这里再拍一张。','初见麓山'],
 ['岳麓山','本部图书馆','林同学',0,[-530,-1928,-579,-1974,.19], '上坡有点累吧？在这里停一会儿，回头看看刚才走过的路。山下那片灯光，正是我们出发的方向。','山间书声']
]

const sheet=`
#field-book{width:min(466px,93vw);max-width:93vw;border-radius:22px;padding:23px 24px 20px;background:#faf9f2;color:#153d36;box-shadow:0 18px 65px #112f3640;max-height:88dvh;overflow:auto}
#field-book::backdrop{background:rgba(13,38,39,.46);backdrop-filter:blur(3px)}
#field-book .fb-line{display:flex;align-items:center;justify-content:space-between;gap:10px}
#field-book .fb-label{font-size:12px;letter-spacing:2px;color:#85612e;font-weight:700}
#field-book h2{font-size:26px;line-height:1.4;margin:4px 0 7px;letter-spacing:1px}
#field-book p{font-size:14px;line-height:1.85;margin:8px 0 16px;color:#45625b}
#field-book button{font:600 14px system-ui;justify-content:center;padding:11px 13px;border-radius:11px;color:#19574a;border:1px solid #15493d20;background:#f8f7ec}
#field-book button:hover,#field-book button:focus-visible{background:#e5f0e8;outline:2px solid #1c7966;outline-offset:1px}
#field-book .fb-x{background:transparent;border:0;padding:4px 10px;font-size:21px;line-height:1.2}
#field-book .fb-primary,#spots #field-trigger,#field-trigger{background:#17584d;color:#fffbeb;display:flex;gap:10px;align-items:center;justify-content:center}
#field-book .fb-primary:hover,#spots #field-trigger:hover{background:#267768}
#field-book .fb-stop{display:flex;align-items:center;gap:12px;border:0;background:none;border-top:1px solid #dedfd0;border-radius:0;width:100%;text-align:left;justify-content:start;padding:12px 6px}
#field-book .fb-stop b{flex:1}
#field-book .fb-stop small{color:#5e766e;letter-spacing:.3px;min-width:3em}
#field-book .fb-stop span,#field-trigger span{font-size:11px;opacity:.84;letter-spacing:1px}
#field-book .fb-stop i{font-size:12px;color:#a3522e;letter-spacing:1px;font-style:normal}
#field-book .fb-stamp{margin:8px 0 14px;display:inline-flex;padding:4px 14px;border:2px solid;border-radius:5px;letter-spacing:5px;color:#b25433;font:700 20px/1.6 KaiTi,serif;transform:rotate(-3deg)}
#field-book .fb-under{padding:13px 0 0;font-size:12px;color:#607972}
#field-book .fb-alt{flex:1}
#field-book .fb-primary{flex:1}
#spots #field-trigger{grid-column:1/-1;font-weight:700;border-radius:11px;height:35px}
#field-trigger kbd{font:600 11px system-ui;border:1px solid #deecdc66;padding:0 4px;border-radius:4px}
body>#field-trigger{position:fixed;bottom:73px;left:15px;z-index:8;padding:8px 12px;border-radius:28px;font-size:12px}
body>#field-trigger kbd{display:none}
body.riding #field-trigger,body:has(dialog[open]) #field-trigger{display:none}
#field-mark{position:fixed;top:132px;left:50%;transform:translateX(-50%);border-radius:20px;background:#173c39de;color:#fffae6;font-size:12px;padding:6px 14px;z-index:6;pointer-events:none}
body.world-edition #cast{width:min(900px,94vw)}
body.world-edition #portraits{grid-template-columns:repeat(6,minmax(0,1fr))}
body.world-edition #portraits small{font-size:11px;white-space:nowrap}
body.world-edition #portraits strong,body.world-edition #portraits small{padding-left:8px}
body.world-edition #act-btn{max-width:min(85vw,390px)}
body.world-edition:not(.riding):not(.phone) #act-btn{bottom:145px}
body.world-edition #spots #spot-fold{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;font-size:13px;padding:7px 12px;height:33px}
body.world-edition #spots.folded [data-v]{display:none}
body.world-edition #spots.folded{min-width:195px}
body.world-edition #spots:not(.folded) #spot-fold{border-bottom:1px solid #16443822;border-radius:0}
body.world-edition #spots:not(.folded){max-height:calc(100vh - 332px)}
@media(max-width:810px){body.world-edition #spots{display:none}body.world-edition #act-btn{max-width:75vw;white-space:normal}}
body.world-edition #terrain-state{bottom:14px!important;left:12px!important;transform:none!important;font-size:10px!important}
@media(max-width:680px){
 body.world-edition:not(.phone) header{top:9px;left:9px;padding:6px 9px}
 body.world-edition:not(.phone) header h1{font-size:15px}
 body.world-edition:not(.phone) #tools{top:9px;right:9px;gap:1px;padding:4px}
 body.world-edition:not(.phone) #tools #perspective{position:fixed;top:60px;right:9px;height:31px}
 body.world-edition:not(.phone) #tools #redeem{position:fixed;top:60px;right:85px;height:31px;font-size:11px}
 body.world-edition:not(.phone) #speed{top:60px;right:175px;height:31px;font-size:11px}
 body.world-edition:not(.phone)>#field-trigger{top:60px;left:9px;bottom:auto;height:31px;font-size:11px;padding:5px 10px;gap:5px}
 body.world-edition:not(.phone) #field-trigger span{font-size:10px;letter-spacing:0}
 body.world-edition:not(.phone) #dock{width:calc(100% - 18px);left:9px;right:9px;bottom:21px;transform:none;justify-content:start;display:flex;overflow-x:auto;scrollbar-width:thin;scroll-snap-type:x proximity;padding:3px}
 body.world-edition:not(.phone) #dock button{flex:1 0 60px;min-width:60px;height:45px;padding:4px 3px;font-size:11px;white-space:nowrap;scroll-snap-align:start}
 body.world-edition:not(.phone) #by{right:10px;left:10px;font-size:8px;text-align:right;bottom:5px;white-space:nowrap;overflow:hidden}
 body.world-edition:not(.phone) #pad{bottom:88px;left:9px;transform:scale(.85);transform-origin:left bottom}
 body.world-edition:not(.phone) #ride,body.world-edition:not(.phone) #act-btn,body.world-edition:not(.phone) #helmet-btn{left:auto;right:10px;transform:none;max-width:calc(100vw - 144px);min-height:33px;height:auto;line-height:1.4;font-size:12px;padding:7px 11px;white-space:normal}
 body.world-edition:not(.phone) #ride{bottom:87px}
 body.world-edition:not(.phone):not(.riding) #act-btn,body.world-edition:not(.phone).riding #act-btn{bottom:129px}
 body.world-edition:not(.phone) #helmet-btn{bottom:184px}
 body.world-edition:not(.phone) #hide{top:103px;right:10px}
 body.world-edition:not(.phone) .rail{display:none}
 body.world-edition:not(.phone) #hint{white-space:normal;max-width:calc(100vw - 85px);line-height:1.5;font-size:10.5px;letter-spacing:0;padding:6px 10px;bottom:auto;top:103px;left:10px;right:auto;transform:none;border-radius:12px;width:fit-content}
 body.world-edition:not(.phone):has(#cop-alert:not([hidden])) #hint{display:none}
 body.world-edition:not(.phone) #cop-alert{top:102px;left:10px;right:auto;transform:none;max-width:calc(100vw - 68px);white-space:normal;padding:7px 10px;line-height:1.5;border-radius:14px;font-size:11px}
 body.world-edition:not(.phone) #ca-txt{white-space:normal;overflow-wrap:anywhere}
 body.world-edition:not(.phone).riding #ridehud{top:59px;height:31px;width:max-content;max-width:94vw;font-size:11px}
 body.world-edition:not(.phone).riding #tools #redeem,body.world-edition:not(.phone).riding #tools #perspective,body.world-edition:not(.phone).riding #speed{display:none}
 body.world-edition:not(.phone) #field-mark{top:156px;max-width:65vw}
 body.world-edition #terrain-state{bottom:4px!important;left:6px!important;font-size:8px!important;padding:1px 6px!important}
 body.world-edition:has(#terrain-state:not([hidden])) #by{max-width:58vw;left:auto}
}
@media(max-width:380px){
 body.world-edition:not(.phone)>#field-trigger span,body.world-edition:not(.phone) header h1{display:none}
 body.world-edition:not(.phone) #tools #redeem{padding:0 6px}
}
@media(max-width:810px) and (min-height:491px){body.world-edition #portraits{grid-template-columns:repeat(3,minmax(0,1fr))}body.world-edition #portraits img{height:min(20vh,150px);object-fit:cover;object-position:50% 28%}}
@media(max-width:600px){body.world-edition #portraits small{display:none}#field-book{padding:15px}#field-mark{top:82px}}
@media(max-height:490px){body.world-edition #portraits small{display:none}body.world-edition #portraits img{max-height:28vh}#field-book{padding:14px 18px}}
`
const storageKey='csu.world.postmarks.v1'
function readMarks(){
 try{return new Set(JSON.parse(localStorage.getItem(storageKey)||'[]').filter(v=>Number.isInteger(v)&&stops[v]))}
 catch{return new Set()}
}
const distance=(a,b,x,z)=>Math.hypot(a-x,b-z)
export function createFieldBook({scene,travel,release,notice,canTravel,player,mode,toggleMode,atlas}){
 document.body.classList.add('world-edition')
 const css=document.createElement('style')
 css.textContent=sheet;document.head.append(css)
 const marks=readMarks(),panel=document.createElement('dialog'),trigger=document.createElement('button')
 const pin=document.createElement('div')
 panel.id='field-book';panel.setAttribute('aria-labelledby','field-title')
 trigger.id='field-trigger';trigger.title='三校寻访（N）'
 pin.id='field-mark';pin.hidden=true;document.body.append(panel,pin)
 const spots=document.getElementById('spots')
 const fold=document.createElement('button')
 fold.id='spot-fold';spots.prepend(fold)
 function setFold(value){
  spots.classList.toggle('folded',value)
  fold.setAttribute('aria-expanded',String(!value))
  fold.innerHTML='校园地点 <span>'+(value?'展开 ＋':'收起 －')+'</span>'
 }
 setFold(true)
 fold.onclick=()=>setFold(!spots.classList.contains('folded'))
 function placeButton(){
  if(!document.body.classList.contains('phone')&&innerWidth>810&&innerHeight>620)spots.prepend(trigger)
  else document.body.append(trigger)
 }
 placeButton();addEventListener('resize',placeButton)
 new MutationObserver(placeButton).observe(document.body,{attributes:true,attributeFilter:['class']})
 function count(){trigger.innerHTML='三校寻访 <span>'+marks.size+' / 6</span> <kbd>N</kbd>'}
 count()
 let selected=-1,near=null
 const guides=stops.map(([campus,title,name,role,view,body,label],i)=>{
  const [a,b,u,v]=view,length=Math.hypot(u-a,v-b)
  const x=a+((u-a)*3.88+(v-b)*1.65)/length,z=b+((v-b)*3.88-(u-a)*1.65)/length
  return {x,z,view,i,campus,title,name,body,label,role,model:null,playing:-1,d:Infinity,face:Math.atan2(x-a,z-b)}
 })
 const ring=new T.RingGeometry(.33,.38,36)
 const ink=new T.MeshBasicMaterial({color:0xf2bd63,transparent:true,opacity:.83,depthWrite:false,side:T.DoubleSide})
 function title(k,t){
  panel.innerHTML='<div class="fb-line"><span class="fb-label"></span><button type="button" aria-label="关闭寻访" class="fb-x">×</button></div><h2 id="field-title"></h2>'
  panel.querySelector('.fb-label').textContent=k
  panel.querySelector('h2').textContent=t
  panel.querySelector('button').onclick=()=>panel.close()
  release();if(!panel.open)panel.showModal()
 }
 function el(tag,cls,text,where=panel){
  const node=document.createElement(tag);node.className=cls;node.textContent=text;where.append(node);return node
 }
 function action(where,text,fn,primary=false){
  const b=el('button',primary?'fb-primary':'fb-alt',text,where)
  b.onclick=fn;return b
 }
 function arrival(g){
  if(!canTravel()){notice('请先下车，结束当前任务或追击后再换地点',2800);panel.close();return}
  panel.close();selected=g.i;travel(g.view)
  notice(g.campus+' · '+g.title+'　靠近同学按 E 交谈',3200)
 }
 function book(){
  title('校园手记　 /　'+marks.size+' 枚邮戳',marks.size===stops.length?'走过三校区':'三校寻访')
  el('p','',marks.size===stops.length?'六站的故事已经收齐。选择地点可以重访。':'选一站出发，找到身边的同学。按 E 或点交谈按钮，收下这段校园故事。')
  if(atlas)action(panel,'校园图鉴与拍摄委托　L',()=>{panel.close();atlas()},true)
  for(const g of guides){
   const btn=el('button','fb-stop','')
   el('span','',String(g.i+1).padStart(2,'0'),btn)
   el('small','',g.campus,btn);el('b','',g.title,btn)
   el('i','',marks.has(g.i)?'✓ '+g.label:'前往　→',btn)
   btn.onclick=()=>arrival(g)
  }
  if(innerWidth<=810){
   const row=el('div','fb-line','')
   action(row,mode()==='gta'?'切到校园模式':'切到 GTA 模式',()=>{panel.close();toggleMode()})
  }
  el('div','fb-under','进度保存在此浏览器，可按 N 再次查看。')
 }
 trigger.onclick=book
 function talk(g){
  title(g.campus+'　 /　'+g.title,g.name+'的留言')
  el('p','',g.body)
  el('div','fb-stamp',g.label)
  const actions=el('div','fb-line','')
  action(actions,'查看寻访册',book)
  if(marks.has(g.i)){
   const next=guides.find(v=>!marks.has(v.i))
   action(actions,next?'去下一站':'回到校园',()=>next?arrival(next):panel.close(),true)
  }else action(actions,'收下邮戳',()=>{
   marks.add(g.i);count();selected=-1;panel.close()
   let saved=true
   try{localStorage.setItem(storageKey,JSON.stringify([...marks]))}catch{saved=false}
   notice(marks.size===6?'集齐六枚邮戳，三校寻访完成！':'收到「'+g.label+'」　'+marks.size+' / 6　·　N 查看下一站',3700)
   if(!saved)notice('邮戳仅在本次游玩中保留',3200)
  },true)
 }
 function ask(){
  const {x,z}=player(),name=askWalker(x,z,true)
  if(!name)return
  const next=[...guides].sort((a,b)=>a.d-b.d).find(g=>!marks.has(g.i))||guides[0]
  const compass=['东','东南','南','西南','西','西北','北','东北'][Math.round(Math.atan2(next.z-z,next.x-x)*4/Math.PI+8)%8]
  title('校园问路',name+'同学')
  el('p','','去'+next.campus+'的'+next.title+'吗？从这里往'+compass+'，直线距离约 '+Math.round(next.d)+' 米。'+next.name+'正在那边等你。')
  const row=el('div','fb-line','')
  action(row,'在地图上标记',()=>{selected=next.i;panel.close()})
  action(row,'直接前往',()=>arrival(next),true)
 }
 function tick({x,z,yaw,active,t,dt}){
  near=null
  if(trigger.hidden!==!active)trigger.hidden=!active
  for(const g of guides){
   g.d=distance(g.x,g.z,x,z)
   if(g.d>58){if(g.model)g.model.visible=false;continue}
   const substitute=g.role===player().who
   const speaker=substitute?(g.role+2)%roster.length:g.role
   if(!g.model||g.playing!==speaker){
    g.model?.removeFromParent()
    g.model=student(speaker);scene.add(g.model)
    g.playing=speaker
    g.name=substitute?roster[speaker][0]:stops[g.i][2]
    g.body=substitute&&g.i===0?'贝拉克，你上次在这里拍的那张照片我还留着。再等一会儿，等长廊里有人走出来，今天的故事就开始了。':stops[g.i][5]
    g.hand=g.model.getObjectByName('arm1');g.elbow=g.model.getObjectByName('elbow1')
    const halo=new T.Mesh(ring,ink);halo.rotation.x=-Math.PI/2;halo.position.y=.035
    g.model.add(halo);g.halo=halo
   }
   const a=g.model
   a.visible=true;a.position.set(g.x,floor(g.x,g.z),g.z)
   if(active&&g.d<5&&Math.abs(player().y-1.68-a.position.y)<1.4)near=g
   const heading=g.d<10?Math.atan2(g.x-x,g.z-z):g.face
   const angle=heading-a.rotation.y
   a.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*Math.min(1,dt*7)
   a.pose(t*.002,0,.076*Math.sin(t*.0015+g.i))
   const wave=g.d<7.5&&!marks.has(g.i)&&Math.sin(t*.0017+g.i)>-.32
   g.wave=T.MathUtils.damp(g.wave||0,wave?1:0,5,dt)
   g.hand.rotation.z+=g.wave*1.34
   g.hand.rotation.x+=g.wave*.33
   g.elbow.rotation.z+=g.wave*(1.7+.34*Math.sin(t*.007))
   g.halo.visible=!marks.has(g.i)&&g.d<22
  }
  const hidePin=selected<0||!active||near?.i===selected
  if(pin.hidden!==hidePin)pin.hidden=hidePin
  if(!pin.hidden){
   const g=guides[selected],a=Math.atan2(g.x-x,z-g.z)+yaw
   const arrow=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(a*4/Math.PI)%8+8)%8]
   const label=arrow+'　'+g.title+'　'+Math.round(g.d)+' m'
   if(pin.textContent!==label)pin.textContent=label
  }
 }
 function prompt(){
  if(near)return '与'+near.name+'交谈 · '+near.title
  const {x,z}=player(),name=askWalker(x,z)
  return name?'向'+name+'问路':''
 }
 function map(ctx,project){
  for(const g of guides){
   const [x,z]=project(g.x,g.z)
   ctx.beginPath();ctx.arc(x,z,g.i===selected?8:4,0,Math.PI*2)
   ctx.fillStyle=marks.has(g.i)?'#246757':'#c15e35';ctx.fill()
   ctx.strokeStyle='white';ctx.lineWidth=2;ctx.stroke()
  }
 }
 return {tick,prompt,book,map,get guide(){return near},get open(){return panel.open},close:()=>panel.close(),
  blocks:(x,z)=>guides.some(g=>(g.x-x)**2+(g.z-z)**2<.55**2),
  interact:()=>near?talk(near):ask()}
}
