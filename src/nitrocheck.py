"""Exercise the bundled app inputs at a fixed simulation step, including phone buttons."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1280,'height':720})
    errors=[]
    pg.on('pageerror',lambda e:errors.append(str(e)))
    pg.goto((Path.cwd()/'潇湘校区-V10漫游.html').as_uri()+'?debug',timeout=120000)
    pg.wait_for_selector('#loading',state='hidden',timeout=90000)
    assert pg.eval_on_selector('img.logo','img=>img.naturalWidth>100')
    pg.locator('#cast-back').click()
    pg.locator('#game').click()
    pg.wait_for_function("__game().phase==='red'")
    print(pg.evaluate("""()=>{
      const key=(code,down)=>window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code}))
      const finger=(id,down)=>document.querySelector('#gh-'+id).dispatchEvent(new PointerEvent(down?'pointerdown':'pointerup',{pointerId:33}))
      const run=n=>__advanceRace(n,1/60)
      const check=(ok,msg)=>{if(!ok)throw Error(msg+JSON.stringify([__bonus(),__game()]))}
      key('ControlLeft',1);key('ControlLeft',0)
      check(!__bonus().jet,'red')
      __gameCmd('green');run(200)
      key('KeyW',1);key('ShiftLeft',1);run(105)
      check(!__bonus().jet&&!__bonus().nitro,'straight')
      key('KeyD',1);run(15)
      check(__bonus().slip>.5&&__bonus().nitro>0,'slip')
      key('KeyD',0);key('ShiftLeft',0);run(1)
      check(__bonus().jetKind==='mini','mini')
      const saved=__bonus().nitro
      key('KeyP',1);run(50);key('KeyP',1)
      check(__bonus().nitro===saved&&__bonus().jetKind==='mini','pause')
      key('KeyS',1);run(1);key('KeyS',0)
      check(!__bonus().jet,'brake')
      key('KeyW',1);finger('drift',1)
      for(const [k,n] of [['KeyA',31],['KeyD',32],['KeyA',29]]){
        key(k,1);run(n);key(k,0)
      }
      finger('drift',0);run(1)
      check(__bonus().nitro===1&&__bonus().jetKind==='mini','full')
      key('ControlRight',1);key('ControlRight',0);run(1)
      check(__bonus().jetKind==='big'&&__bonus().nitro===0,'big')
      run(65);check(__bonus().jetKind==='big'&&__game().v>18,'duration')
      return [__game().v,__bonus().jetTime]
    }"""),flush=True)
    pg.screenshot(path='ref/nitro.jpg',quality=92)
    pg.evaluate("""()=>{
      __advanceRace(125,1/60)
      if(__bonus().jet||__game().phase!=='ride')throw Error(JSON.stringify(__game()))
    }""")
    assert not errors,errors
    b.close()
