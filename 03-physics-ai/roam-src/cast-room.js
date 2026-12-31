import {students,loadStudent,saveStudent} from './student-model.js'
import {studentStudio} from './student-studio.js'
import {castStyle} from './cast-style.js'

const notes=['高马尾 · 红色校衫','短发 · 靛蓝衬衫','长发 · 细金属框','圆框眼镜 · 夹克','长辫 · 运动校衫','留学生 · 摄影社']
const icon=path=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>'
const avatar=icon('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>')
const exit=icon('<path d="M6 6l12 12M18 6L6 18"/>')
const arrow=icon('<path d="M3 12h17m-7-7 7 7-7 7"/>')
const rotate=icon('<path d="M5 16C.4 14 .7 9 6 7s14-1 16 3-4 8-11 8m3-3-3 3 3 3"/><path d="M12 3v9"/>')

export function castRoom({s,renderer,scene,camera,hero,hands,release,toast,resize,canOpen}){
  const style=document.createElement('style')
  style.textContent=castStyle
  document.head.append(style)
  const menu=document.createElement('dialog')
  menu.id='csu-cast'
  menu.setAttribute('aria-labelledby','cast-title')
  menu.innerHTML=`
    <div class="cast-drag" aria-hidden="true"></div>
    <header>
      <h2 id="cast-title">${avatar}选择角色</h2>
      <button class="cast-exit" aria-label="取消并返回校园">${exit} 返回</button>
    </header>
    <section class="cast-board">
      <div class="cast-heading" aria-live="polite">
        <h3 class="cast-name"></h3>
        <p class="cast-detail"></p>
      </div>
      <div class="cast-people" role="group" aria-label="六名同学">
        ${students.map(({name})=>`<button class="cast-person"><canvas width="144" height="144" aria-hidden="true"></canvas>${name}</button>`).join('')}
      </div>
      <button class="cast-apply">确认选择 ${arrow}</button>
      <p class="cast-message" role="status"></p>
    </section>
    <div class="cast-views" role="group" aria-label="预览动作">
      ${['近景','全身','步行','骑行'].map(label=>`<button>${label}</button>`).join('')}
    </div>
    <p class="cast-tip">${rotate} 拖动旋转人物，左右方向键切换角色</p>`
  document.body.append(menu)
  const find=selector=>menu.querySelector(selector)
  const people=[...menu.querySelectorAll('.cast-person')]
  const views=[...menu.querySelectorAll('.cast-views button')]
  const accept=find('.cast-apply'),drag=find('.cast-drag'),message=find('.cast-message')
  const vertical=matchMedia('(max-aspect-ratio:1/1),(max-width:620px) and (min-height:530px)')
  let choice=0,mode=0,studio=null,grab=null,portraits=false,ready=false
  function select(index,view=mode){
    choice=index
    mode=view
    const {name,height}=students[index]
    find('.cast-name').textContent=name
    find('.cast-detail').textContent=notes[index]+'　'+Math.round(height*100)+' cm'
    people.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
    views.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)))
    studio.setView(index,view)
  }
  function open(){
    if(menu.open)return
    if(!canOpen()){toast('请先结束当前挑战或返回校园');return}
    release()
    studio??=studentStudio(renderer)
    choice=hero.userData.student.index
    studio.show(scene,camera,hero,hands,choice)
    select(choice,0)
    accept.disabled=!ready
    message.textContent=ready?'':'正在准备角色…'
    menu.showModal()
    people[choice].focus({preventScroll:true})
    if(!ready)Promise.all(students.map((_,i)=>loadStudent(i))).then(()=>{
      ready=true;message.textContent='';accept.disabled=false
    }).catch(()=>{
      message.textContent='有角色未能载入，请返回游戏后重新加载。'
    })
  }
  function close(apply){
    if(!menu.open)return
    if(apply&&ready){
      hero.userData.student.select(choice)
      const saved=saveStudent(choice)
      s.first=false
      toast('已选择'+students[choice].name+(saved?'　·　V 切换视角':'　·　此浏览器未保存选择'))
    }
    grab=null;menu.close();release();resize()
    renderer.domElement.focus({preventScroll:true})
  }
  function draw(dt){
    if(ready&&!portraits){
      studio.portraits(menu.querySelectorAll('.cast-person canvas'))
      portraits=true
    }
    studio.paint(dt,innerWidth,innerHeight,vertical.matches,true)
  }
  accept.onclick=()=>close(true)
  find('.cast-exit').onclick=()=>close(false)
  menu.oncancel=e=>{e.preventDefault();close(false)}
  people.forEach((b,i)=>b.onclick=()=>select(i))
  views.forEach((b,i)=>b.onclick=()=>select(choice,i))
  menu.addEventListener('keydown',e=>{
    e.stopPropagation()
    const key=e.key
    if(key==='ArrowLeft'||key==='ArrowRight'){
      e.preventDefault()
      select((choice+(key==='ArrowLeft'?-1:1)+students.length)%students.length)
      people[choice].focus({preventScroll:true})
    }else if(key==='ArrowDown'||key==='ArrowUp'){
      e.preventDefault()
      select(choice,(mode+(key==='ArrowDown'?1:-1)+views.length)%views.length)
      views[mode].focus({preventScroll:true})
    }else if(key==='Escape'||e.code==='Digit6'){
      e.preventDefault()
      if(!e.repeat)close(false)
    }else if(key==='Enter'&&people.includes(e.target)){
      e.preventDefault()
      if(!e.repeat&&!accept.disabled)close(true)
    }
  })
  drag.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    grab={id:e.pointerId,x:e.clientX}
    drag.setPointerCapture(e.pointerId)
  }
  drag.onpointermove=e=>{
    if(!grab&&e.pointerType==='mouse'){
      const centre=vertical.matches?.5:.69
      studio.gazeAt((e.clientX/innerWidth-centre)*.86,(.34-e.clientY/innerHeight)*.42)
    }
    if(grab?.id!==e.pointerId)return
    studio.turnBy((e.clientX-grab.x)*-.011)
    grab.x=e.clientX
  }
  drag.onpointerleave=()=>studio.gazeAt(0,0)
  drag.onlostpointercapture=()=>{grab=null;studio.gazeAt(0,0)}
  const button=document.createElement('button')
  button.type='button'
  button.id='csu-cast-open'
  button.setAttribute('aria-label','选择角色 (6)')
  button.innerHTML='<kbd>6</kbd> 角色'
  button.onclick=e=>{e.stopPropagation();open()}
  const hint=document.querySelector('#roam-ui .r-hint')
  hint?.querySelector('#r-move')?.after(document.createElement('i'),button)
  return {open,draw,isOpen:()=>menu.open}
}
