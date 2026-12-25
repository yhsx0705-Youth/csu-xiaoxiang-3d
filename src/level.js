import {world,worldFloor} from './worldGround.js'
import area from './area.json'
const ALL_SPANS=[...area.spans,['云裳桥',502,-734,642,-752,2.35,4.2,.25,'arch']]
export function deck(x,z){
 for(const [,a,b,u,v,w,h,y,k] of ALL_SPANS){
  const dx=u-a,dz=v-b,L=Math.hypot(dx,dz)
  const t=((x-a)*dx+(z-b)*dz)/(L*L),r=Math.abs((z-b)*dx-(x-a)*dz)/L
  if(t<0||t>1||r>w+.29)continue
  return {edge:r>w-(k==='moon'?.275:.34),y:y+h*Math.sin(t*Math.PI)**(k==='moon'?1.62:1)+(k==='pier'||k==='stone'?r>w-1.32?.105:0:0)}
 }
}
export function floor(x,z,eye){
 if(world)return worldFloor(x,z,eye)

 if(x>-295&&x< -222&&Math.abs(z-12.29)<88){
  const u=(x+258.63)*Math.cos(.268)+(z-12.29)*Math.sin(.268)
  const t=(z-12.29)*Math.cos(.268)-(x+258.63)*Math.sin(.268)
  if(Math.abs(u)<9.43&&Math.abs(t)<82){
   const k=Math.min(1,(82-Math.abs(t))/57)
   return .21-4.27*k*k*(3-2*k)+(Math.abs(u)>6.77?.145:0)
  }
 }
 if(x>=-103.55&&x<=83.56&&Math.abs(z-251.28+(x+103.55)*.00814)<4)return .31
 let span=deck(x,z)
 if(span)return span.y
 if(x>550&&x<585&&z>331&&z<405)return .23
 if(x>-77&&x<-57&&z< -246.12&&z> -274.58)return Math.min(6.29,.23+(-246.12-z)*.356)
 if(x>-148.4&&x<=-77&&z< -263.2&&z> -274.57)return .07
 if(x>637.04&&x<656&&Math.abs(z-209.4)<16)return Math.min(3.15,.19+(x-637.04)*.2372)
 if(x>811.7&&x<=826.88&&z>578.5&&z<599.5)return .27
 if(x>826.88&&x<830&&Math.abs(z-589.2)<9.8)return Math.min(.76,.21+(x-826.88)*.28)
 if(x>396.7&&x<410&&z>103.7&&z<111)return Math.min(.7,.19+(z-103.7)*.195)
 let r=Math.hypot(x-598,z-350.8)
 if(r<4.45)return r<3.56?.43:r<4?.31:.19
 if(x>-380&&x<-276&&z>-288&&z<-101)return .54
 for(let [a,b,w,d,h] of [[509,390,23,11,3.75],[481,407,18,9,2.1],[537,361,11,18,3.2],[340,389,14,7,2.4]]){
  let q=1-((x-a)/w)**2-((z-b)/d)**2
  if(q>0)return Math.sqrt(q)*h+.1
 }
 if(x>664.5&&x<726&&z>300.6&&z<305.68)return .24
 if(x>650&&x<726&&z>254&&z<303||x>-162&&x<-51&&z<-243&&z>-384)return .074
 return .175
}
