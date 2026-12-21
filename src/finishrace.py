"""Run the full route using normal acceleration, steering, collision and timer ticks, no warps."""
from playwright.sync_api import sync_playwright
from pathlib import Path
base=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 pg=b.new_page(viewport={'width':1280,'height':720})
 errors=[]
 pg.on('pageerror',lambda e:errors.append(str(e)))
 pg.goto((base/'潇湘校区-V10漫游.html').as_uri()+'?debug',timeout=120000)
 pg.wait_for_selector('#loading',state='hidden',timeout=120000);pg.locator('#cast-back').click() if pg.locator('#cast').is_visible() else None
 for fps in (30,60,15):
  pg.locator('#game').click()
  pg.wait_for_function("window.__game().phase==='red'")
  pg.locator('#gh-pause').click()
  pg.locator('#gh-assist').click()
  assert pg.evaluate('window.__game().paused&&!window.__game().assist')
  pg.locator('#gh-assist').click()
  pg.locator('#gh-resume').click()
  pg.evaluate("window.__gameCmd('green')")
  pg.keyboard.down('w')
  pg.keyboard.down('Control')
  print(fps,flush=True)
  states=pg.evaluate("""fps=>{
    const a=[]
    for(let i=0;i<220;i++){
     const r=window.__advanceRace(fps,1/fps)
     a.push(r)
     if(r.phase!=='ride')break
    }
    return a
  }""",fps)
  print('max offset',max(abs(r['off']) for r in states),'last',states[-1],flush=True)
  pg.keyboard.up('Control')
  pg.keyboard.up('w')
  assert states[-1]['reason']=='win' and states[-1]['travel']>1600,states[-2:]
  pg.evaluate("window.__gameCmd('quit')")
 assert not errors,errors
 b.close()
