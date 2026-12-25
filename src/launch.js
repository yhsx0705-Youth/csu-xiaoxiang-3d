import {loadStudents} from './campusActor.js'
import {world,enhanced} from './worldGround.js'

async function launch(){
 if(enhanced&&world.castReady){
  try{await loadStudents([5,0,1,2,3,4])}
  catch(e){console.warn('未能加载全部写实角色，将使用轻量学生模型',e)}
 }
 await import('./app.js')
}
launch().catch(error=>{
 document.getElementById('loading').textContent='加载失败 · '+error.message
 console.error(error)
})
