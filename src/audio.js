// 校园环境音效：纯 Web Audio 程序化合成，无外部音频文件。
// 根据视角位置、昼夜与玩法，混入风声、鸟鸣、湖水、车流、人群、电动车电机和游戏提示音。
import area from './area.json'

const AC=typeof window!=='undefined'&&(window.AudioContext||window.webkitAudioContext)
const R=(a,b)=>a+Math.random()*(b-a)
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)}

// 车流经过的道路段（与 traffic.js 的车流路线一致）
const ROADS=[
 [620.45,108,620.39,231],[614.5,240,614.4,112],[664.32,319.2,714.92,387.24],[718.11,386.46,667.45,318.17],
 [205,232,536,227.3],[535,246.08,293,248.29],[541,90,542,222],[538.1,223,536.9,95],
 [308,83.3,613,93.4],[608,89.7,310,79.95],[-186,-237.99,-20,-234.1],[-15,-237.1,-185,-241.64],
 [-330,-662,-300,-668],[-200,-232,-199,-216],[-301,-669,-322,-628],[-245,-46,-104,251],[264,253,541,247],
 [-185,-518,-475,-443]
]
// 人多热闹的位置：广场、图书馆前坪、体育场、食堂与校门
const CROWD=[[700,300,58],[628,212,46],[-328,-195,125],[204,342,34],[452,242,32],[527,590,34],[409,345,46],[864,334,42]]

let ac=null,started=false,ok=false,master,amb,sfx,engine,layers={}
// 骑行音乐：原创的轻快泡泡糖小调（142 BPM，C 大调，8 小节循环）
const mp={on:false,next:0,step:0,bpm:142,gain:null}
const env={x:0,y:0,z:0,walk:false,riding:false,scenic:false,game:false,phase:'',paused:false,dusk:false}
const motor={v:0,brake:false,t:0}
let footM=null,footSide=1
const gs={loading:false,phase:'',lastRed:-1,lastLeft:-1,warnT:0,off:false}
const tm={bird:1.4,cricket:.6,car:R(1.5,4),gameCar:1.2}
let tt=0,proxT=-1,pr={water:0,traffic:0,crowd:0}

function gain(v=0){const g=ac.createGain();g.gain.value=v;return g}
function filt(type,f,q=1){const b=ac.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;return b}
function panner(p=0){
 if(ac.createStereoPanner){const n=ac.createStereoPanner();n.pan.value=clamp(p,-1,1);return n}
 return gain(1)
}
function set(node,v,tc=.15){
 try{node.gain.setTargetAtTime(v,ac.currentTime,tc)}catch(e){node.gain.value=v}
}
function setP(param,v,tc=.08){
 try{param.setTargetAtTime(v,ac.currentTime,tc)}catch(e){param.value=v}
}
function noiseBuf(type,sec=2.4){
 const n=Math.floor(ac.sampleRate*sec),b=ac.createBuffer(2,n,ac.sampleRate)
 for(let ch=0;ch<2;ch++){
  const d=b.getChannelData(ch)
  if(type==='white'){for(let i=0;i<n;i++)d[i]=Math.random()*2-1}
  else if(type==='pink'){
   let b0=0,b1=0,b2=0
   for(let i=0;i<n;i++){
    const w=Math.random()*2-1
    b0=.99765*b0+w*.099046;b1=.963*b1+w*.2965164;b2=.57*b2+w*.3258982
    d[i]=(b0+b1+b2+w*.1848)*.45
   }
  }else{
   let last=0
   for(let i=0;i<n;i++){last=(last+.02*(Math.random()*2-1))/1.02;d[i]=last*3.2}
  }
 }
 return b
}
function loop(buf){const s=ac.createBufferSource();s.buffer=buf;s.loop=true;s.start(0,Math.random()*buf.duration);return s}

// ---------------- 一次性音效底层 ----------------
function tone(freq,t0,dur,vol,{type='sine',freqEnd=null,pan=0,attack=.006,dest=sfx}={}){
 if(!ok)return
 const t=ac.currentTime+t0,o=ac.createOscillator(),g=ac.createGain()
 o.type=type;o.frequency.setValueAtTime(Math.max(20,freq),t)
 if(freqEnd)o.frequency.exponentialRampToValueAtTime(Math.max(20,freqEnd),t+dur)
 g.gain.setValueAtTime(.0001,t)
 g.gain.exponentialRampToValueAtTime(Math.max(.0002,vol),t+Math.min(attack,dur*.5))
 g.gain.exponentialRampToValueAtTime(.0001,t+dur)
 o.connect(g).connect(panner(pan)).connect(dest)
 o.start(t);o.stop(t+dur+.04)
}
function noiseHit(t0,dur,vol,{type='bandpass',f0=800,f1=null,q=1,pan=0,attack=.004,dest=sfx}={}){
 if(!ok)return
 const t=ac.currentTime+t0
 const s=ac.createBufferSource();s.buffer=layers.white;s.loop=true
 const f=filt(type,f0,q),g=ac.createGain()
 if(f1)f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur)
 g.gain.setValueAtTime(.0001,t)
 g.gain.exponentialRampToValueAtTime(Math.max(.0002,vol),t+Math.min(attack,dur*.5))
 g.gain.exponentialRampToValueAtTime(.0001,t+dur)
 s.connect(f).connect(g).connect(panner(pan)).connect(dest)
 s.start(t,Math.random()*1.5);s.stop(t+dur+.05)
}
function beep(freq=880,dur=.09,vol=.07,pan=0,delay=0){tone(freq,delay,dur,vol,{type:'sine',pan,attack:.008})}

// ---------------- 场景音效 ----------------
function birdCall(){
 const pan=R(-.8,.8),kind=Math.random()
 if(kind<.5){
  const n=2+Math.floor(R(0,3))
  const first=R(0,.04)
  for(let i=0;i<n;i++){
   const f0=R(3100,4300)
   tone(f0,first+i*R(.085,.13),R(.05,.09),R(.022,.04),{type:'sine',freqEnd:f0*R(.72,.9),pan,attack:.006})
  }
 }else if(kind<.82){
  const f0=R(2300,3100)
  tone(f0,0,.16,R(.028,.048),{type:'sine',freqEnd:f0*R(1.12,1.26),pan,attack:.012})
  tone(f0*1.05,R(.19,.24),.2,R(.022,.038),{type:'sine',freqEnd:f0*.86,pan:pan*.8,attack:.012})
 }else{
  const f0=R(720,900)
  tone(f0,0,.22,R(.02,.032),{type:'sine',freqEnd:f0*.97,pan:pan*.6,attack:.03})
  tone(f0*.9,R(.28,.36),.3,R(.016,.026),{type:'sine',freqEnd:f0*.86,pan:pan*.6,attack:.03})
 }
}
function cricketChirp(){
 const pan=R(-.85,.85),n=3+Math.floor(R(0,3))
 for(let i=0;i<n;i++)tone(R(4100,4600),i*.028,.016,R(.02,.032),{type:'sine',pan,attack:.003})
}
function carPass(strength=1,panDir=Math.random()<.5?-1:1){
 if(!ok)return
 const t=ac.currentTime,dur=R(1.6,2.8),pn=panner(panDir*.85),g=ac.createGain(),f=filt('bandpass',R(260,360),.8)
 const s=ac.createBufferSource();s.buffer=layers.brown;s.loop=true
 f.frequency.setValueAtTime(f.frequency.value,t)
 f.frequency.exponentialRampToValueAtTime(f.frequency.value*1.9,t+dur*.45)
 f.frequency.exponentialRampToValueAtTime(f.frequency.value*.62,t+dur)
 g.gain.setValueAtTime(.0001,t)
 g.gain.exponentialRampToValueAtTime(Math.max(.001,.36*strength),t+dur*.42)
 g.gain.exponentialRampToValueAtTime(.0001,t+dur)
 if(pn.pan){pn.pan.setValueAtTime(panDir*.85,t);pn.pan.linearRampToValueAtTime(-panDir*.85,t+dur)}
 s.connect(f).connect(g).connect(pn).connect(master)
 s.start(t,Math.random()*1.5);s.stop(t+dur+.05)
 // 一点胎噪
 noiseHit(0,dur,.06*strength,{type:'bandpass',f0:1000,f1:600,q:.7,pan:panDir*.4,attack:dur*.4,dest:master})
}
function stepSound(fast,side){
 const v=fast?.072:.048
 const pan=side*.16
 noiseHit(0,.075,v,{type:'bandpass',f0:R(430,640),q:.8,pan,attack:.002})
 noiseHit(.012,.03,v*.5,{type:'bandpass',f0:R(1800,2600),q:1.2,pan})
 tone(R(78,96),0,.075,v*1.1,{type:'sine',freqEnd:48,pan:pan*.7,attack:.004})
}
function bell(){
 for(const [dt,f,v] of [[0,2093,.085],[0,3136,.042],[.16,2093,.07],[.16,3136,.036]]){
  tone(f,dt,.7,v,{type:'sine',attack:.003})
  tone(f*2.76,dt,.18,v*.22,{type:'sine',attack:.002})
 }
}
function swellNoise(dur,vol,f0,f1,q=.8,pan=0){
 if(!ok)return
 const t=ac.currentTime,s=ac.createBufferSource();s.buffer=layers.pink;s.loop=true
 const f=filt('bandpass',f0,q),g=ac.createGain()
 f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur)
 g.gain.setValueAtTime(.0001,t)
 g.gain.exponentialRampToValueAtTime(Math.max(.0002,vol),t+dur*.42)
 g.gain.exponentialRampToValueAtTime(.0001,t+dur)
 s.connect(f).connect(g).connect(panner(pan)).connect(sfx)
 s.start(t,Math.random()*1.5);s.stop(t+dur+.05)
}
function whoosh(){swellNoise(R(.8,1.1),.04,240,760,.7,R(-.2,.2))}

// ---------------- 游戏音效 ----------------
function crashSound(kind){
 const t=0
 // 撞击闷响与碎裂
 tone(150,0,.34,.4,{type:'sine',freqEnd:42,attack:.004})
 tone(92,0,.26,.28,{type:'triangle',freqEnd:50,attack:.004})
 noiseHit(0,.28,.32,{type:'lowpass',f0:1100,f1:220,q:.6,attack:.003})
 noiseHit(0,.1,.2,{type:'bandpass',f0:3200,q:.8,attack:.002})
 noiseHit(.01,.42,.08,{type:'bandpass',f0:2400,q:3,attack:.01})
 noiseHit(.02,.55,.11,{type:'bandpass',f0:1500,f1:480,q:2,pan:R(-.4,.4),attack:.02})
 // 金属车架
 for(const [f,d,v] of [[523,.35,.03],[811,.5,.026],[1247,.42,.02],[1777,.6,.015]])
  tone(f,R(0,.03),d,v,{type:'triangle',attack:.004})
 if(kind==='bike'){
  // 被撞飞的小小滑稽感：弹一下 + 星星闪烁
  tone(240,.06,.26,.1,{type:'sine',freqEnd:780,attack:.02})
  tone(780,.32,.3,.075,{type:'sine',freqEnd:300,attack:.02})
  ;[1046.5,1318.5,1568,2093].forEach((f,i)=>tone(f,.32+i*.12,.5,.04,{type:'sine',pan:R(-.5,.5),attack:.004}))
 }else if(kind==='wall'){
  tone(84,.05,.42,.36,{type:'sine',freqEnd:34,attack:.004})
  noiseHit(.03,.32,.24,{type:'lowpass',f0:700,f1:160,q:.7,attack:.004})
 }else if(kind==='offline'){
  // 信号中断的电子故障音
  ;[880,660,440,220].forEach((f,i)=>tone(f,.08+i*.09,.075,.045,{type:'square',pan:R(-.3,.3),attack:.003}))
  noiseHit(.05,.5,.08,{type:'bandpass',f0:2600,f1:900,q:.8,attack:.02})
 }
}
function winSound(){
 const notes=[523.25,659.25,783.99,1046.5,1318.5]
 notes.forEach((f,i)=>tone(f,i*.11,1.1,.12,{type:'triangle',attack:.01}))
 tone(1568,.55,1.5,.05,{type:'sine',attack:.03})
 tone(2093,.68,1.3,.035,{type:'sine',pan:.3,attack:.03})
}
function failSound(){
 ;[392,329.63,261.63].forEach((f,i)=>tone(f,i*.17,.55,.12,{type:'triangle',attack:.012}))
 tone(98,.32,.4,.19,{type:'sine',freqEnd:52,attack:.01})
}
function warnBeep(){beep(1320,.08,.095,0,0);beep(1320,.08,.085,0,.15)}
// 交警警哨：带 28Hz 滚珠颤音的真实双音警哨
function whistle(urgent=false){
 if(!ok)return
 const t=ac.currentTime,dur=urgent?.58:.42
 const o1=ac.createOscillator(),o2=ac.createOscillator(),lfo=ac.createOscillator(),lfoG=gain(urgent?210:155),g=ac.createGain()
 o1.type='sine';o1.frequency.setValueAtTime(urgent?2980:2820,t)
 o2.type='triangle';o2.frequency.setValueAtTime(urgent?3220:3060,t)
 lfo.frequency.setValueAtTime(28,t);lfo.connect(lfoG);lfoG.connect(o1.frequency);lfoG.connect(o2.frequency)
 g.gain.setValueAtTime(.0001,t)
 g.gain.exponentialRampToValueAtTime(urgent?.13:.1,t+.025)
 g.gain.setValueAtTime(urgent?.12:.09,t+dur-.06)
 g.gain.exponentialRampToValueAtTime(.0001,t+dur)
 o1.connect(g);o2.connect(gain(.38)).connect(g);g.connect(sfx)
 o1.start(t);o2.start(t);lfo.start(t)
 o1.stop(t+dur+.04);o2.stop(t+dur+.04);lfo.stop(t+dur+.04)
 noiseHit(0,dur,.024,{type:'bandpass',f0:3100,q:4,attack:.02})
}
// 巡逻车短鸣笛（双频警报提示，克制不刺耳）
function siren(){
 if(!ok)return
 tone(720,0,.22,.075,{type:'triangle',freqEnd:980,attack:.015})
 tone(980,.23,.24,.07,{type:'triangle',freqEnd:690,attack:.015})
}
// 佩戴/摘下头盔卡扣声
function helmetClick(on=true){
 if(!ok)return
 noiseHit(0,.045,.09,{type:'bandpass',f0:on?2400:1800,q:2.2,attack:.003})
 tone(on?960:720,.01,.055,.06,{type:'triangle',freqEnd:on?1420:510,attack:.003})
 if(on)tone(1680,.06,.045,.045,{type:'sine',attack:.002})
}
// 校园卡刷卡/入账声
function cash(gainMoney=true){
 if(!ok)return
 if(gainMoney){
  beep(1046.5,.09,.07,0,0);beep(1318.5,.11,.075,0,.085);beep(1568,.16,.065,0,.17)
 }else{
  beep(880,.08,.07,0,0);beep(659.25,.14,.075,0,.09)
 }
}
// 罚单打印/警告提示音
function ticket(){
 if(!ok)return
 beep(620,.08,.08,0,0);beep(490,.12,.085,0,.1);noiseHit(.02,.18,.04,{type:'bandpass',f0:2200,q:2})
}
// 校内汽车双音喇叭
function horn(){
 if(!ok)return
 tone(415,0,.22,.08,{type:'sawtooth',attack:.01})
 tone(523,0,.22,.075,{type:'sawtooth',attack:.01})
 tone(415,.26,.16,.065,{type:'sawtooth',attack:.008})
 tone(523,.26,.16,.06,{type:'sawtooth',attack:.008})
}
// 自由漫游碰撞音效（区分轻微刮擦与较严重碰撞）
function impact(heavy=false){
 if(!ok)return
 tone(heavy?135:190,0,heavy?.28:.14,heavy?.32:.14,{type:'sine',freqEnd:heavy?38:76,attack:.004})
 noiseHit(0,heavy?.24:.10,heavy?.26:.11,{type:'lowpass',f0:heavy?1200:850,f1:200,q:.7,attack:.003})
 if(heavy)tone(520,.02,.22,.04,{type:'triangle',attack:.004})
}
// 倒计时“三、二、一”：音高逐秒升高，更醒目
function countTone(n){
 const f=n===3?783.99:n===2?987.77:1174.66
 tone(f,0,.26,.19,{type:'triangle',attack:.006})
 tone(f,0,.22,.095,{type:'sine',attack:.004})
 tone(f*2,0,.13,.045,{type:'sine',attack:.003})
}
function tickTock(vol=.05){tone(620,0,.05,vol,{type:'triangle',attack:.004});noiseHit(0,.018,vol*.3,{type:'bandpass',f0:1600,q:2})}
function gameSound(evt,d){
 if(!ok){if(evt==='loading')gs.loading=true;if(evt==='enter'||evt==='quit')gs.loading=false;return}
 if(evt==='loading'){gs.loading=true;return}
 if(evt==='enter'){
  gs.loading=false;gs.phase='red';gs.lastRed=-1;gs.lastLeft=-1;gs.warnT=0
  beep(523.25,.19,.085,0,0);beep(783.99,.25,.07,0,.14)
 }else if(evt==='green'){
  gs.phase='ride'
  ;[783.99,987.77,1318.51].forEach((f,i)=>beep(f,.16,.095,0,i*.09))
  tone(1568,.28,.55,.045,{type:'sine',attack:.01})
 }else if(evt==='crash'){crashSound(d&&d.kind)}
 else if(evt==='end'){gs.phase='over';if(d&&d.ok)winSound();else failSound()}
 else if(evt==='quit'){gs.loading=false;gs.phase='';gs.lastRed=-1;gs.lastLeft=-1;gs.warnT=0}
}

// ---------------- 骑行音乐：泡泡糖/QQ糖风格小调 ----------------
const mtof=m=>440*Math.pow(2,(m-69)/12)
// 每小节：[低音根音, 五度, 八度, 和弦音, 主旋律 [步, MIDI, 步长]]
const BARS=[
 [[48,55,60,[72,76,79],[[0,79,2],[2,76,2],[4,79,1],[5,84,2],[7,81,1],[8,79,2],[10,76,1],[11,74,1],[12,76,2],[14,79,2]]],
  [45,52,57,[69,72,76],[[0,81,2],[2,76,2],[4,72,1],[5,76,2],[7,81,1],[8,79,2],[10,76,2],[12,72,2],[14,76,2]]],
  [41,48,53,[65,69,72],[[0,77,2],[2,81,2],[4,84,2],[6,81,2],[8,79,1],[9,77,2],[11,81,1],[12,79,2],[14,77,2]]],
  [43,50,55,[67,71,74],[[0,79,2],[2,74,2],[4,79,1],[5,83,2],[7,86,1],[8,84,1],[9,83,1],[10,79,2],[12,74,2],[14,79,2]]]],
 [[48,55,60,[72,76,79],[[0,84,2],[2,79,2],[4,76,1],[5,79,2],[7,84,1],[8,81,2],[10,79,1],[11,76,1],[12,74,1],[13,76,1],[14,79,2]]],
  [45,52,57,[69,72,76],[[0,76,2],[2,72,2],[4,76,2],[6,81,2],[8,84,2],[10,81,1],[11,79,1],[12,76,2],[14,72,2]]],
  [50,57,62,[69,74,77],[[0,74,2],[2,77,2],[4,81,2],[6,86,2],[8,84,2],[10,81,2],[12,79,2],[14,77,2]]],
  [43,50,55,[67,71,74],[[0,79,2],[2,83,2],[4,86,2],[6,83,2],[8,84,1],[9,81,1],[10,79,2],[12,79,4]]]]
]
function mLead(freq,t,dur,vol,pan=0){
 if(!ok)return
 const pn=panner(pan),g=ac.createGain()
 g.gain.setValueAtTime(.0001,t)
 g.gain.exponentialRampToValueAtTime(vol,t+.014)
 g.gain.setValueAtTime(vol,t+Math.max(.02,dur*.5))
 g.gain.exponentialRampToValueAtTime(.0001,t+dur)
 const o=ac.createOscillator(),o2=ac.createOscillator(),g2=gain(.22)
 o.type='triangle';o.frequency.setValueAtTime(freq,t)
 o2.type='sine';o2.frequency.setValueAtTime(freq*2,t)
 o.connect(g);o2.connect(g2).connect(g);g.connect(pn).connect(mp.gain)
 o.start(t);o2.start(t);o.stop(t+dur+.03);o2.stop(t+dur+.03)
}
function mBass(freq,t,dur,vol){
 if(!ok)return
 const o=ac.createOscillator(),g=ac.createGain(),f=filt('lowpass',560,.7)
 o.type='square';o.frequency.setValueAtTime(freq,t)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.01)
 g.gain.exponentialRampToValueAtTime(.0001,t+dur)
 o.connect(f).connect(g).connect(mp.gain);o.start(t);o.stop(t+dur+.03)
}
function mStab(notes,t,dur,vol,pan=0){
 if(!ok)return
 const pn=panner(pan);pn.connect(mp.gain)
 for(const m of notes){
  const o=ac.createOscillator(),g=ac.createGain()
  o.type='triangle';o.frequency.setValueAtTime(mtof(m),t)
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.006)
  g.gain.exponentialRampToValueAtTime(.0001,t+dur)
  o.connect(g).connect(pn);o.start(t);o.stop(t+dur+.02)
 }
}
function mSpark(freq,t,vol){
 if(!ok)return
 const o=ac.createOscillator(),g=ac.createGain()
 o.type='triangle';o.frequency.setValueAtTime(freq,t)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.005)
 g.gain.exponentialRampToValueAtTime(.0001,t+.16)
 o.connect(g).connect(mp.gain);o.start(t);o.stop(t+.18)
}
function mKick(t,vol){
 if(!ok)return
 const o=ac.createOscillator(),g=ac.createGain()
 o.type='sine';o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(48,t+.11)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.006)
 g.gain.exponentialRampToValueAtTime(.0001,t+.16)
 o.connect(g).connect(mp.gain);o.start(t);o.stop(t+.2)
}
function mSnare(t,vol){
 if(!ok)return
 const s=ac.createBufferSource();s.buffer=layers.white;s.loop=true
 const f=filt('bandpass',1700,.8),g=ac.createGain()
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.004)
 g.gain.exponentialRampToValueAtTime(.0001,t+.11)
 s.connect(f).connect(g).connect(mp.gain);s.start(t,Math.random()*1.5);s.stop(t+.13)
}
function mHat(t,vol){
 if(!ok)return
 const s=ac.createBufferSource();s.buffer=layers.white;s.loop=true
 const f=filt('highpass',7600,.7),g=ac.createGain()
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.003)
 g.gain.exponentialRampToValueAtTime(.0001,t+.035)
 s.connect(f).connect(g).connect(mp.gain);s.start(t,Math.random()*1.5);s.stop(t+.05)
}
function mPop(t,vol){
 if(!ok)return
 const o=ac.createOscillator(),g=ac.createGain()
 o.type='sine';o.frequency.setValueAtTime(520,t);o.frequency.exponentialRampToValueAtTime(1650,t+.055)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008)
 g.gain.exponentialRampToValueAtTime(.0001,t+.07)
 o.connect(g).connect(mp.gain);o.start(t);o.stop(t+.09)
}
function scheduleMusic(step,t){
 const bar=Math.floor(step/16),s=step%16,bars=BARS[bar<4?0:1],B=bars[bar%4]
 const root=B[0],fifth=B[1],oct=B[2],chord=B[3],lead=B[4]
 const sd=60/mp.bpm/4
 for(const [st,m,len] of lead)if(st===s)mLead(mtof(m),t,len*sd*.92,.085,m>82?.22:-.12)
 if(s%2===0){
  const pat=[root,root,fifth,oct,fifth,root,oct,fifth]
  mBass(mtof(pat[s/2]),t,sd*1.45,.07)
 }
 if(s===2||s===6||s===10||s===14)mStab(chord,t,sd*.85,.021,s===10?.18:-.1)
 if(bar>=4&&s%2===1)mSpark(mtof(chord[(s>>1)%3]+12),t,.02)
 if(s===0||s===8)mKick(t,s===0?.12:.1)
 else if(s===6||s===14)mKick(t,.055)
 if(s===4||s===12)mSnare(t,.042)
 if(s%2===0)mHat(t,s%4===2?.012:.006)
 if(s===15&&(bar===3||bar===7))mHat(t,.018)
 if(s===14&&(bar===1||bar===5))mPop(t,.042)
}

// ---------------- 环境音引擎 ----------------
function build(){
 master=gain(.85)
 const comp=ac.createDynamicsCompressor()
 comp.threshold.value=-16;comp.knee.value=16;comp.ratio.value=3.2;comp.attack.value=.006;comp.release.value=.24
 master.connect(comp);comp.connect(ac.destination)
 amb=gain(.1);amb.connect(master)
 sfx=gain(1);sfx.connect(master)
 engine=gain(1);engine.connect(master)
 mp.gain=gain(0);mp.gain.connect(master)
 const white=noiseBuf('white'),pink=noiseBuf('pink'),brown=noiseBuf('brown')
 layers.white=white;layers.brown=brown

 // 风：柔和的低频风声 + 很低的中频空气感，避免尖锐白噪
 layers.windLow=gain(0);loop(brown).connect(filt('lowpass',180,.4)).connect(layers.windLow).connect(amb)
 layers.windHi=gain(0);loop(pink).connect(filt('lowpass',420,.4)).connect(layers.windHi).connect(amb)
 layers.leaf=gain(0);loop(pink).connect(filt('lowpass',900,.4)).connect(layers.leaf).connect(amb)

 // 湖水：柔和水声 + 细碎水花 + 低频拍岸
 layers.water=gain(0);loop(pink).connect(filt('bandpass',380,.7)).connect(layers.water).connect(amb)
 layers.trickle=gain(0);loop(pink).connect(filt('bandpass',1300,1.4)).connect(layers.trickle).connect(amb)
 layers.lap=gain(0);loop(pink).connect(filt('lowpass',380,.5)).connect(layers.lap).connect(amb)

 // 车流：低频轰鸣 + 柔和轮胎声
 layers.traf=gain(0);loop(brown).connect(filt('lowpass',160,.5)).connect(layers.traf).connect(amb)
 layers.trafMid=gain(0);loop(pink).connect(filt('bandpass',320,.7)).connect(layers.trafMid).connect(amb)

 // 人群：模糊的交谈底噪
 layers.crowd=gain(0);loop(pink).connect(filt('bandpass',420,.9)).connect(layers.crowd).connect(amb)
 layers.crowd2=gain(0);loop(pink).connect(filt('bandpass',900,1.2)).connect(layers.crowd2).connect(amb)

 // 游戏加载页：柔和的和弦铺底 + 空气感
 layers.load=gain(0);layers.load.connect(master)
 layers.pad=[]
 for(const [f,v] of [[130.81,.5],[196,.35],[329.63,.22],[392,.12]]){
  const o=ac.createOscillator();o.type='sine';o.frequency.value=f
  const g=gain(v);o.connect(g).connect(layers.load);o.start();layers.pad.push(o)
 }
 const lfo=ac.createOscillator();lfo.frequency.value=.12;lfo.connect(gain(5)).connect(layers.pad[1].frequency);lfo.start()
 loop(pink).connect(filt('bandpass',1800,.8)).connect(gain(.14)).connect(layers.load)

 // 电动车：低频电机 + 高频电流声 + 胎噪 + 迎面风
 layers.motOsc=ac.createOscillator();layers.motOsc.type='sawtooth';layers.motOsc.frequency.value=42
 layers.motF=filt('lowpass',170,1.1);layers.mot=gain(0)
 layers.motOsc.connect(layers.motF).connect(layers.mot).connect(engine);layers.motOsc.start()
 layers.whineOsc=ac.createOscillator();layers.whineOsc.type='sine';layers.whineOsc.frequency.value=190
 layers.whine=gain(0);layers.whineOsc.connect(layers.whine).connect(engine);layers.whineOsc.start()
 layers.whine2Osc=ac.createOscillator();layers.whine2Osc.type='triangle';layers.whine2Osc.frequency.value=287
 layers.whine2=gain(0);layers.whine2Osc.connect(layers.whine2).connect(engine);layers.whine2Osc.start()
 layers.road=gain(0);loop(pink).connect(filt('bandpass',320,.7)).connect(layers.road).connect(engine)
 layers.rideWind=gain(0);loop(pink).connect(filt('lowpass',700,.5)).connect(layers.rideWind).connect(engine)
 layers.brake=gain(0);loop(pink).connect(filt('bandpass',1100,1.2)).connect(layers.brake).connect(engine)
}
function start(){
 if(started||!AC)return
 started=true
 try{
  ac=new AC();build();ok=true
  if(ac.state==='suspended')ac.resume().catch(()=>{})
 }catch(e){ac=null;ok=false;started=false}
}
function unlock(){
 if(!AC)return
 if(!ac)start()
 if(ac&&ac.state==='suspended'){try{ac.resume()}catch(e){}}
}
for(const ev of ['pointerdown','touchstart','mousedown','keydown','click'])addEventListener(ev,unlock,{capture:true,passive:true})
document.addEventListener('visibilitychange',()=>{
 if(!ac||!ok)return
 try{
  if(document.hidden){if(ac.state==='running')ac.suspend()}
  else if(started&&ac.state==='suspended')ac.resume()
 }catch(e){}
})

// ---------------- 位置相关权重 ----------------
function segDist(px,pz,ax,az,bx,bz){
 const dx=bx-ax,dz=bz-az,L2=dx*dx+dz*dz
 const t=L2>0?clamp(((px-ax)*dx+(pz-az)*dz)/L2,0,1):0
 return Math.hypot(px-ax-t*dx,pz-az-t*dz)
}
function polyDist(px,pz,poly){
 let inside=false,d=1e18
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const a=poly[i],b=poly[j]
  if((a[1]>pz)!==(b[1]>pz)&&px<(b[0]-a[0])*(pz-a[1])/(b[1]-a[1])+a[0])inside=!inside
  const dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz
  const t=L2>0?clamp(((px-a[0])*dx+(pz-a[1])*dz)/L2,0,1):0
  const q=Math.hypot(px-a[0]-t*dx,pz-a[1]-t*dz)
  if(q<d)d=q
 }
 return inside?0:d
}
function computeProx(x,z){
 let wd=1e9
 for(const p of area.lake){const d=polyDist(x,z,p);if(d<wd)wd=d}
 const water=smooth(1-clamp(wd/52,0,1))
 let rd=1e9
 for(const [ax,az,bx,bz] of ROADS){const d=segDist(x,z,ax,az,bx,bz);if(d<rd)rd=d}
 const traffic=smooth(1-clamp((rd-10)/95,0,1))
 let cr=0
 for(const [hx,hz,r] of CROWD){
  const q=1-clamp(Math.hypot(x-hx,z-hz)/r,0,1)
  cr=Math.max(cr,smooth(q))
 }
 return {water,traffic,crowd:cr}
}

// ---------------- 每帧更新 ----------------
function tick(dt,info){
 if(info)Object.assign(env,info)
 if(!ok)return
 dt=Math.min(dt||0,.1);tt+=dt
 const p=performance.now()
 const lx=env.x||0,lz=env.z||0
 proxT-=dt
 if(proxT<=0){proxT=.22;pr=computeProx(lx,lz)}
 const alt=Math.max(0,env.y||0)
 const altK=clamp((alt-12)/150,0,1)
 const near=clamp(1-(alt-4)/110,.1,1)
 const loading=!!(env.game&&env.phase==='loading')
 const paused=!!env.paused
 const duck=paused?.25:loading?.32:env.game&&env.phase==='over'?.55:1
 const gust=clamp(.72+.28*Math.sin(tt*.37+1.2)+.17*Math.sin(tt*.83+4.2)+.1*Math.sin(tt*1.61+.4),.25,1.2)

 // 风
 set(layers.windLow,(.16+.34*altK)*gust*duck,.45)
 set(layers.windHi,(.24+.5*altK)*gust*duck,.45)
 set(layers.leaf,(.01+.02*altK)*gust*duck,.45)

 // 湖水
 const wp=pr.water*(.45+.55*near)
 const wave=.72+.28*Math.sin(tt*1.63+Math.sin(tt*.47)*1.8)
 set(layers.water,.5*wp*duck,.25)
 set(layers.lap,.34*wp*wave*duck,.25)
 set(layers.trickle,.09*wp*(.55+.45*Math.sin(tt*2.31+1))*(.6+.4*Math.sin(tt*.73))*duck,.15)

 // 车流（游戏过街时更明显）
 const roadBoost=env.game&&env.phase==='red'?1.8:env.game&&env.phase==='ride'?1.15:1
 const tp=pr.traffic*near
 set(layers.traf,(2.2*tp*roadBoost+.06*(1-near))*duck,.4)
 set(layers.trafMid,.9*tp*roadBoost*duck,.4)
 if(!paused&&!loading){
  tm.car-=dt
  if(tm.car<=0){
   if(tp>.15)carPass(.35+.65*tp,tp)
   tm.car=R(1.4,4.6)/Math.max(.35,tp)
  }
 }

 // 人群
 const cp=pr.crowd*near
 const bab=.6+.22*Math.sin(tt*5.1+.4)+.18*Math.sin(tt*3.3+2.1)+.1*Math.sin(tt*7.7)
 set(layers.crowd,.65*cp*bab*duck,.18)
 set(layers.crowd2,.3*cp*(.5+.5*Math.sin(tt*2.7+1.4))*duck,.25)

 // 游戏加载页铺底
 set(layers.load,loading?.07:0,loading?.8:.35)

 // 鸟鸣与黄昏虫鸣
 if(!paused&&!loading){
  const dusk=env.dusk?1:0
  tm.bird-=dt
  if(tm.bird<=0){
   const act=(1-.8*dusk)*(.45+.55*near)
   if(act>.12&&Math.random()<.35+.65*act)birdCall()
   tm.bird=R(.8,3.6)/Math.max(.35,act)
  }
  if(dusk>.5){
   tm.cricket-=dt
   if(tm.cricket<=0){cricketChirp();tm.cricket=R(.35,1.4)}
  }
 }

 // 电动车电机
 const stale=p-motor.t>450
 const v=stale?0:Math.abs(motor.v||0)
 const k=clamp(v/12.2,0,1),on=v>.06?1:0
 const ed=paused||loading||gs.phase==='crash'?0:1
 set(layers.mot,(on?(.025+.055*k):0)*ed,.09)
 set(layers.whine,(on?(.01+.03*k):0)*ed,.09)
 set(layers.whine2,(on?(.003+.01*k):0)*ed,.09)
 set(layers.road,(on?.1*k:0)*ed,.1)
 set(layers.rideWind,(on?.3*k*k:0)*ed,.12)
 set(layers.brake,motor.brake&&on?.018*k:0,.05)
 setP(layers.motOsc.frequency,42+v*15.5,.06)
 setP(layers.motF.frequency,170+v*58,.08)
 setP(layers.whineOsc.frequency,190+v*60,.06)
 setP(layers.whine2Osc.frequency,(190+v*60)*1.51,.06)

 // 骑行时的泡泡糖小调：红灯等待、暂停、撞车和结算时不放
 const musicWant=!!env.riding&&!paused&&!loading&&!(env.game&&(env.phase==='red'||env.phase==='crash'||env.phase==='over'))
 if(musicWant&&!mp.on){mp.on=true;mp.step=0;mp.next=ac.currentTime+.07}
 if(!musicWant)mp.on=false
 set(mp.gain,musicWant?.55:0,.16)
 if(mp.on){
  const sd=60/mp.bpm/4
  if(mp.next<ac.currentTime-.35)mp.next=ac.currentTime+.05
  let guard=0
  while(mp.next<ac.currentTime+.2&&guard++<16){
   scheduleMusic(mp.step,mp.next)
   mp.step=(mp.step+1)%128
   mp.next+=sd
  }
 }
}

// ---------------- 游戏实时状态 ----------------
function gameTick(dt,st){
 if(!ok||!st)return
 gs.off=!!st.off
 if(st.phase==='red'){
  const sec=Math.max(0,Math.ceil(st.red))
  if(sec!==gs.lastRed){
   if(gs.lastRed>=0&&sec>0){
    if(sec<=3)countTone(sec)
    else tickTock(.05)
   }
   gs.lastRed=sec
  }
  gs.lastLeft=-1
 }else if(st.phase==='ride'){
  gs.lastRed=-1
  const sec=Math.ceil(st.left)
  if(sec!==gs.lastLeft){
   if(gs.lastLeft>=0&&sec<=10&&sec>0){
    if(sec<=3)countTone(sec)
    else beep(880,.09,.085)
   }
   gs.lastLeft=sec
  }
  if(st.off){
   gs.warnT-=dt
   if(gs.warnT<=0){warnBeep();gs.warnT=.78}
  }else gs.warnT=0
 }else{gs.lastRed=-1;gs.lastLeft=-1;gs.warnT=0}
 // 过街车流
 if(env.game&&(st.phase==='red'||st.phase==='ride')){
  tm.gameCar-=dt
  if(tm.gameCar<=0){
   if(st.phase==='red')carPass(R(.55,.95),1)
   else if(Math.random()<.55)carPass(R(.3,.55),1)
   tm.gameCar=R(.8,2.4)*(st.phase==='red'?1:1.6)
  }
 }
}

// ---------------- 外部接口 ----------------
function motorSet(v,brake){motor.v=v||0;motor.brake=!!brake;motor.t=performance.now()}
function foot(meters,fast){
 if(!ok)return
 if(footM===null){footM=meters;return}
 const stride=fast?.98:.72
 if(meters-footM<stride)return
 let n=0
 if(meters-footM>stride*3){footM=meters-stride;n=0}
 while(meters-footM>=stride&&n<3){footM+=stride;n++;footSide=-footSide;stepSound(fast,footSide)}
}
function dusk(on){env.dusk=!!on}

export default {
 tick,
 motor:motorSet,foot,whoosh,bell,dusk,whistle,siren,helmetClick,cash,ticket,horn,impact,
 game:gameSound,gameTick,
 get ready(){return ok},
 get state(){return {ok,started,ctx:ac?ac.state:'none',prox:pr,env:{...env},motor:{...motor}}}
}
