import {world} from './worldGround.js'

// Each leg starts on a checked, traversable path. The two floor elevations distinguish
// an upper corridor from the lawn underneath it. The target is a shooting position.
export const assignments=[
 ['潇湘','拾级入馆','沿前坪向东，踏上图书馆的入口台阶。',[624,1.64,210.30],[649,2.72,210.30],.17],
 ['潇湘','窗间的光','走过 B 至 C 座的西侧空中连廊。',[387.04,6.902,222.1],[387,6.91,252.2],-.025],
 ['麓南','曲桥入画','顺着木桥走向六角亭。到亭前停下，不必走到水里。',[8.867,10.697,-1135.171],[16.37,10.697,-1133.77],.09],
 ['麓南','饭点之前','从二食堂二楼的桌椅间穿过，找一处向光的位置。',[-213.2384,14.404,-811.6382],[-201.1,14.41,-828.24],-.04],
 ['岳麓山','穿过牌楼','穿过门柱之间的通道，沿着求知路向北。',[-503,17,-1374],[-505,17.1,-1407],.05],
 ['岳麓山','山间拾阶','沿本部图书馆的台阶向上，到二楼平台。',[-571,28.2,-1929],[-574,33.21,-1948],.12]
]
const css=`
#notebook{box-sizing:border-box;width:min(670px,95vw);max-width:95vw;height:min(680px,90dvh);padding:0;color:#173637;background:#faf9f3;box-shadow:0 22px 85px #102d3240;border-radius:21px;overflow:hidden;line-height:1.4}
#notebook[open]{display:flex;flex-direction:column}
#notebook::backdrop{background:#1028287a;backdrop-filter:blur(6px)}
#notebook .nb-top{display:flex;align-items:center;justify-content:space-between;padding:22px 24px 14px}
#notebook h2{font-size:25px;letter-spacing:1px;font-weight:700;margin:0}
#notebook small{font-size:12px;color:#697e70}
#notebook button,#notebook a{font:600 14px/1.4 system-ui;color:#16483e;border:none;background:none;padding:10px 13px;cursor:pointer;border-radius:9px;display:inline-flex;gap:6px;align-items:center;justify-content:center}
#notebook button:focus-visible,#notebook button:hover{outline:2px solid #a5c7b3;outline-offset:-2px;background-color:#e5efe8}
#notebook .nb-tabs{display:flex;margin:0 24px;padding:4px;background:#e7ede5;border-radius:12px;flex-shrink:0}
#notebook .nb-tabs button{flex:1;line-height:1;white-space:nowrap;font-size:13px}
#notebook .nb-tabs [aria-pressed=true]{background:#174e44;color:white}
#notebook .nb-content{min-height:0;display:flex;flex-direction:column;padding:16px 24px 21px;flex:1}
#notebook .nb-list{min-height:0;overflow:auto;scrollbar-width:thin;scrollbar-color:#b0c5b8 transparent;overscroll-behavior:contain}
#notebook .nb-row{display:flex;align-items:center;gap:13px;border-radius:0;border:0;border-top:1px solid #e0e5dc;text-align:left;width:100%;padding:14px 6px}
#notebook .nb-row b{flex:1;color:#1a3734;font-weight:600}
#notebook .nb-row span{color:#956736;font-size:13px;white-space:nowrap}
#notebook .nb-filters{display:flex;gap:10px;margin-bottom:15px;align-items:center}
#notebook input,#notebook select{padding:10px 12px;border:1px solid #ccd9cc;background:#fffefb;border-radius:10px;font:14px system-ui;min-width:0;color:#153934}
#notebook input{flex:1}#notebook .nb-sub{margin:0 0 13px;color:#53695e;font-size:13px;line-height:1.7}
#notebook .nb-photo{display:block;padding:10px 0;border-top:1px solid #dce3da}
#notebook .nb-photo img{display:block;border-radius:8px;max-width:100%;margin:8px auto}
#notebook .nb-photo a{padding:8px 0;color:#1c6554;text-decoration:underline}
#notebook .nb-request{display:block;text-align:left;flex:1}
#notebook .nb-request small{display:block;font-weight:400;margin-top:4px}
#notebook .nb-start{background:#155748;color:#fff;padding:12px 16px;border-radius:10px;display:inline-flex;align-self:start}
#spots #world-atlas{grid-column:1/-1;justify-content:space-between;color:#194f43;background:#e4ece2;height:34px;font-size:13px;padding:4px 12px}
#world-atlas kbd{font:600 11px system-ui;border:1px solid #58877555;border-radius:4px;padding:0 4px}
#shutter-job{position:fixed;top:135px;left:50%;transform:translateX(-50%);z-index:11;display:flex;align-items:center;gap:12px;max-width:94vw;padding:9px 12px;background:#0c302edc;color:#fff;border-radius:15px;box-shadow:0 6px 20px #152e3425}
#shutter-job[hidden]{display:none}
#shutter-job span{font-size:13px;white-space:nowrap}
#shutter-job button{background:#fff7d9;color:#24483f;padding:8px 12px;border-radius:11px;white-space:nowrap}
#shutter-job button:disabled{opacity:.53}
#shutter-job button:last-child{padding:5px;background:none;color:white;font-size:19px}
#shutter-job i{display:block;width:100%;position:absolute;bottom:0;left:0;transform-origin:left;background:#e8bd75;height:3px;border-radius:8px}
body.world-edition.picturing #cop-alert:not(.chase):not(.warn),body.world-edition.picturing #act-btn.shop{display:none!important}
@media(max-width:650px),(max-height:490px){
 #notebook .nb-top{padding:11px 15px 9px}#notebook h2{font-size:20px}#notebook .nb-tabs{margin:0 14px}#notebook .nb-tabs button{font-size:12px;padding:10px 3px}
 #notebook .nb-content{padding:12px 14px}#notebook .nb-row{gap:8px;padding:13px 4px}#notebook .nb-row b{font-size:13px}#notebook .nb-filters{gap:6px}
 #notebook .nb-filters input{font-size:13px;padding:9px}#shutter-job{top:102px;padding:5px 9px;gap:6px}#shutter-job span{font-size:12px}
}
`
export function createNotebook({available,visit,look,stop,notice,reward,canvas,invalidate,location}){
 const points=world.landscape.views
 const saved='csu.album.v2.'
 const make=(tag,parent,cls,text)=>{
  const el=document.createElement(tag)
  if(cls)el.className=cls
  if(text)el.textContent=text
  parent.append(el);return el
 }
 make('style',document.head,'',css)
 const openButton=make('button',document.getElementById('spots'),'','校园图鉴')
 openButton.id='world-atlas';make('kbd',openButton,'','L')
 const modal=make('dialog',document.body)
 modal.id='notebook';modal.setAttribute('aria-label','三校区图鉴')
 const top=make('div',modal,'nb-top'),titles=make('div',top)
 make('small',titles,'','中南大学　 /　校园摄影社')
 make('h2',titles,'','三校区图鉴')
 const button=(parent,text,fn,cls)=>{
  const b=make('button',parent,cls,text);b.type='button';b.onclick=fn;return b
 }
 button(top,'关闭',()=>modal.close())
 const tabs=make('div',modal,'nb-tabs'),body=make('div',modal,'nb-content')
 const awards=new Map()
 for(let i=0;i<assignments.length;i++){
  try{const image=localStorage.getItem(saved+i);if(image?.startsWith('data:image/jpeg;base64,'))awards.set(i,image)}catch{}
 }
 const hud=make('div',document.body)
 hud.id='shutter-job';hud.hidden=true;hud.setAttribute('aria-label','拍摄委托')
 const marker=make('span',hud),shot=button(hud,'拍摄 R',take)
 button(hud,'×',()=>end()).setAttribute('aria-label','结束本次委托')
 const progress=make('i',hud)
 let requested=false,filter='',area='全部',task=null
 function end(){
  task=null;requested=false;hud.hidden=true;document.body.classList.remove('picturing')
 }
 function depart(run){
  if(!available()){notice('先下车并结束正在进行的任务，再换地点。',2600);modal.close();return}
  end();modal.close();run()
 }
 function activate(n){
  const [zone,name,desc,from,to,pitch]=assignments[n]
  depart(()=>{
   if(!visit(zone+' · '+name,from,to,pitch))return
   task={n,name,from,to,total:Math.hypot(to[0]-from[0],to[2]-from[2])}
   document.body.classList.add('picturing')
   hud.hidden=false;shot.disabled=true
   notice(desc+'　W 前进，按住 Shift 加速。',4100)
   invalidate()
  })
 }
 function take(){
  if(!task)return
  if(shot.disabled){notice('沿箭头到达取景点后再按 R。',1900);return}
  requested=true;invalidate()
 }
 function afterRender(){
  if(!requested||!task)return
  requested=false
  if(shot.disabled)return
  // Capture the real rendered frame before the drawing buffer is discarded.
  const thumb=document.createElement('canvas'),k=Math.min(1,1080/Math.max(canvas.width,canvas.height))
  thumb.width=Math.round(canvas.width*k);thumb.height=Math.round(canvas.height*k)
  thumb.getContext('2d').drawImage(canvas,0,0,thumb.width,thumb.height)
  const img=thumb.toDataURL('image/jpeg',.90),first=!awards.has(task.n)
  awards.set(task.n,img)
  let stored=true
  try{localStorage.setItem(saved+task.n,img)}catch{stored=false}
  if(first&&stored)reward(20,'校园摄影社',task.name)
  end();open(2)
  body.querySelector('.nb-sub').textContent=stored?
   (first?'已完成委托，校园卡收入 20 元。':'已更新取景照片。')+'　'+awards.size+' / 6 张':
   '浏览器存储空间不足，这张照片只在本次游戏中可见。请先保存。'
 }
 function tick(){
  if(!task)return
  const {x,y,z,yaw,active,loading}=location()
  if(!active){end();return}
  const dx=task.to[0]-x,dz=task.to[2]-z,d=Math.hypot(dx,dz)
  const ready=d<2.05&&Math.abs(task.to[1]-y)<1.48
  const a=Math.atan2(dx,-dz)+yaw
  const arrow=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(a*4/Math.PI)%8+8)%8]
  const msg=task.name+'　'+(ready?loading?'正在取景':'调整角度后拍摄':arrow+' '+Math.ceil(d)+' m')
  if(marker.textContent!==msg)marker.textContent=msg
  shot.disabled=!ready||loading
  progress.style.transform='scaleX('+Math.max(0,Math.min(1,1-d/task.total))+')'
 }
 function showPage(n){
  body.replaceChildren()
  Array.from(tabs.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
  if(n===0){
   const filters=make('div',body,'nb-filters')
   const search=make('input',filters)
   search.placeholder='搜图书馆、曲桥、食堂或连廊';search.value=filter
   search.setAttribute('aria-label','搜索校园地点')
   const sel=make('select',filters)
   sel.setAttribute('aria-label','筛选校区')
   for(const label of ['全部','潇湘','麓南','岳麓山','可步行'])make('option',sel,'',label)
   sel.value=area
   const desc=make('p',body,'nb-sub')
   const list=make('div',body,'nb-list')
   function populate(){
    list.replaceChildren()
    let num=0
    for(const [i,[name,from,to,walk]] of points.entries()){
     const campus=from[2]>-500?'潇湘':from[2]<-1350&&from[0]<-378?'岳麓山':'麓南'
     if(area!=='全部'&&(area==='可步行'?!walk:campus!==area))continue
     if(!(name+campus).toLowerCase().includes(filter.trim().toLowerCase()))continue
     const b=button(list,'',()=>depart(()=>walk?visit(name,from,to):look(i)),'nb-row')
     make('small',b,'',campus);make('b',b,'',name);make('span',b,'',walk?'步行 →':'观景 →');num++
    }
    desc.textContent=num?'共 '+num+' 处。步行点可接管角色，观景点可拖动和缩放。':'没有匹配的地点。试试楼名或楼层。'
    list.scrollTop=0
   }
   search.oninput=()=>{filter=search.value;populate()}
   sel.onchange=()=>{area=sel.value;populate()}
   search.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)list.querySelector('button')?.click()}
   populate()
  }else if(n===1){
   make('p',body,'nb-sub','选一条路线，沿指引步行到取景点。按 R 留一张现场照片。每项首次完成可获得 20 元游戏内校园卡奖励。')
   const list=make('div',body,'nb-list')
   for(const [i,[campus,name,brief]] of assignments.entries()){
    const row=button(list,'',()=>activate(i),'nb-row')
    const t=make('div',row,'nb-request');make('b',t,'',campus+' · '+name);make('small',t,'',brief)
    make('span',row,'',awards.has(i)?'已拍 · 重访':'出发 →')
   }
  }else if(n===2){
   make('p',body,'nb-sub',awards.size?'已收集 '+awards.size+' / 6 张，照片保存在本机浏览器中。':'相册还空着。完成一次拍摄委托，第一张校园照片就会出现在这里。')
   if(!awards.size)button(body,'选择拍摄委托',()=>showPage(1),'nb-start')
   const list=make('div',body,'nb-list')
   for(const [i,data] of [...awards.entries()].reverse()){
    const name=assignments[i][1],item=make('div',list,'nb-photo')
    make('b',item,'',assignments[i][0]+' · '+name)
    const img=make('img',item);img.alt=name;img.src=data
    const a=make('a',item,'','保存照片 ↓');a.href=data;a.download='中南大学-'+name+'.jpg'
   }
  }
 }
 function open(n=0){stop();showPage(n);if(!modal.open)modal.showModal()}
 ;['地点 '+points.length,'拍摄委托','我的相册'].forEach((s,i)=>button(tabs,s,()=>showPage(i)))
 openButton.onclick=()=>open()
 return {open,take,tick,end,afterRender,get visible(){return modal.open},get active(){return !!task},
  key(e){if(e.code==='KeyL'&&e.target.tagName!=='INPUT')modal.close()}}
}
