// Scoped to the player selection overlay. Match the existing ROAM keycaps and mint.
export const castStyle=`
body:has(#csu-cast[open]) :is(#roam-ui,#csu-gta-bar,#csu-gta-alert){visibility:hidden}
#roam-ui .r-hint #csu-cast-open{display:inline-flex;align-items:center;gap:6px}
#csu-cast{
 --mint:#87f4d9;--secondary:#c0d7d9;--line:#c8e8e233;
 --edge:clamp(30px,6.2vw,150px);
 --inset:clamp(24px,6.2vh,72px);
 width:100%;height:100%;max-width:100%;max-height:100%;inset:0;
 margin:0;border:0;padding:0;background:transparent;color:#f2faf8;
 font:500 15px/1.5 "Segoe UI","Microsoft YaHei UI","PingFang SC",sans-serif;
 font-variant-numeric:tabular-nums;overscroll-behavior:none;overflow:hidden;
 user-select:none;
}
#csu-cast::backdrop{background:transparent}
#csu-cast *{box-sizing:border-box}
#csu-cast button{
 display:inline-flex;align-items:center;justify-content:center;gap:.7em;background:none;
 font:inherit;letter-spacing:.02em;border:0;padding:0;margin:0;cursor:pointer;
 color:inherit;touch-action:manipulation;transition:color .15s,background .15s,border-color .15s;
}
#csu-cast button:focus-visible{outline:3px solid #fff7d3;outline-offset:4px}
#csu-cast button:hover{color:var(--mint)}
#csu-cast button:disabled{opacity:.58;cursor:wait}
#csu-cast button svg{width:21px;height:21px;flex-shrink:0}
#csu-cast header{
 display:flex;align-items:center;justify-content:space-between;
 position:absolute;top:var(--inset);left:var(--edge);right:var(--edge);height:44px;
 pointer-events:none
}
#csu-cast h2{
 display:flex;align-items:center;gap:.65em;font-size:clamp(19px,1.6vw,25px);
 letter-spacing:.08em;line-height:1;font-weight:600;margin:0;color:#ecf7f4;
}
#csu-cast h2 svg{width:28px;height:28px;color:var(--mint)}
#csu-cast .cast-exit{
 min-height:44px;padding:0 13px;gap:.48em;pointer-events:auto;
 background:#09212abf;border-radius:9px;color:#f1f8f7
}
#csu-cast .cast-exit:hover{background:#103c43}
#csu-cast .cast-board{
 position:absolute;left:var(--edge);top:51%;transform:translateY(-50%);
 width:clamp(373px,39vw,615px)
}
#csu-cast .cast-name{
 margin:0;font-family:"STSong","Songti SC","SimSun","Microsoft YaHei",serif;
 font-size:clamp(48px,min(5.7vw,10vh),88px);
 font-weight:700;letter-spacing:.095em;line-height:1.2;color:#fffcf2;
}
#csu-cast .cast-detail{
 margin:12px 0 0;color:var(--secondary);
 font-size:clamp(15px,1.25vw,20px);letter-spacing:.047em;
}
#csu-cast .cast-people{
 display:grid;grid-template-columns:repeat(6,minmax(0,1fr));
 margin:clamp(28px,6.2vh,75px) -4px clamp(26px,5.5vh,64px);gap:clamp(2px,.52vw,13px)
}
#csu-cast .cast-person{
 flex-direction:column;gap:9px;
 color:var(--secondary);min-width:0;font-size:clamp(13px,1.08vw,17px);white-space:nowrap;
}
#csu-cast .cast-person canvas{
 display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;
 border:2px solid transparent;padding:3px;border-radius:50%;transform:scaleY(-1);
 transition:filter .2s,border-color .2s;filter:saturate(.74) brightness(.88);
}
#csu-cast button.cast-person:focus-visible{outline:none}
#csu-cast .cast-person:focus-visible canvas{outline:1px solid #fff7d3;outline-offset:2px}
#csu-cast .cast-person[aria-pressed=true]{color:var(--mint)}
#csu-cast .cast-person:hover canvas,#csu-cast .cast-person[aria-pressed=true] canvas{filter:none}
#csu-cast .cast-person[aria-pressed=true] canvas{border-color:var(--mint)}
#csu-cast .cast-apply{
 gap:34px;justify-content:space-between;min-width:196px;padding:0 22px;
 min-height:54px;color:#092925;font-weight:700;background:var(--mint);border-radius:9px
}
#csu-cast .cast-apply:hover{color:#071f1d;background:#b4ffe9}
#csu-cast .cast-drag{
 position:absolute;inset:0 0 0 47%;cursor:grab;touch-action:none;
}
#csu-cast .cast-drag:active{cursor:grabbing}
#csu-cast .cast-views{
 position:absolute;bottom:var(--inset);left:69%;transform:translateX(-50%);
 border:1px solid var(--line);padding:4px;
 background:#081d27e8;border-radius:11px;display:flex;white-space:nowrap;
}
#csu-cast .cast-views button{min-width:clamp(60px,5.95vw,98px);height:40px;color:var(--secondary);border-radius:7px}
#csu-cast .cast-views button:hover{color:var(--mint)}
#csu-cast .cast-views button[aria-pressed=true]{background:#174945;color:var(--mint)}
#csu-cast .cast-tip{
 position:absolute;bottom:calc(var(--inset) + 10px);left:var(--edge);
 color:var(--secondary);display:flex;align-items:center;gap:10px;margin:0;
 font-size:14px;letter-spacing:.02em
}
#csu-cast .cast-tip svg{width:21px;height:21px}
#csu-cast .cast-message{color:#ffe3ac;margin:10px 0 0;font-size:14px}
#csu-cast .cast-message:empty{display:none}
#csu-cast[open] .cast-board{animation:cast-enter .31s cubic-bezier(.16,1,.3,1)}
@keyframes cast-enter{from{opacity:.55;translate:0 12px}to{opacity:1;translate:0 0}}
@media(max-height:620px) and (min-aspect-ratio:1/1){
 #csu-cast{--inset:13px;--edge:4vw}
 #csu-cast .cast-name{font-size:clamp(32px,8vh,47px)}
 #csu-cast .cast-board{width:clamp(273px,44vw,409px);top:54%}
 #csu-cast .cast-people{margin:4vh -4px;gap:2px}
 #csu-cast .cast-detail{margin-top:6px;font-size:14px}
 #csu-cast .cast-person{gap:4px;font-size:12px}
 #csu-cast .cast-apply{min-height:44px;min-width:174px}
 #csu-cast .cast-views{left:73%}
 #csu-cast .cast-tip{display:none}
}
@media(max-aspect-ratio:1/1),(max-width:620px) and (min-height:530px){
 #csu-cast{--edge:5.3vw;--inset:max(15px,env(safe-area-inset-top))}
 #csu-cast{background:linear-gradient(to bottom,#03131fa3,transparent 14%,transparent 46%,#041923f7 70%,#041923)}
 #csu-cast .cast-drag{inset:0 0 0 0}
 #csu-cast header{height:44px}
 #csu-cast .cast-tip{display:none}
 #csu-cast .cast-board{
  width:min(89.4vw,560px);top:auto;bottom:max(3.5vh,env(safe-area-inset-bottom));
  left:50%;transform:translateX(-50%)
 }
 #csu-cast .cast-heading{display:flex;align-items:center;gap:12px;justify-content:space-between}
 #csu-cast .cast-name{font-size:clamp(28px,4.4vh,49px);flex-shrink:0}
 #csu-cast .cast-detail{font-size:clamp(12px,3.4vw,16px);margin:0;letter-spacing:0}
 #csu-cast .cast-people{margin:2.1vh -4px 2.4vh;gap:0}
 #csu-cast .cast-person{gap:5px;font-size:clamp(12px,3.35vw,16px);min-height:48px}
 #csu-cast .cast-person canvas{padding:2px}
 #csu-cast .cast-apply{min-height:48px;width:100%;justify-content:center;gap:20px}
 #csu-cast .cast-views{left:50%;bottom:36.5%;max-width:90vw}
 #csu-cast .cast-views button{min-width:clamp(53px,16vw,80px);height:42px}
 #csu-cast[open] .cast-board{animation:none}
}
@media(prefers-reduced-motion:reduce){
 #csu-cast[open] .cast-board{animation:none}
 #csu-cast button,#csu-cast .cast-person canvas{transition:none}
}
`
