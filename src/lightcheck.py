from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 page=b.new_page(viewport=dict(width=1440,height=810))
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(next(Path.cwd().glob('*.html')).as_uri()+'?debug',timeout=120000)
 page.wait_for_selector('#loading',state='hidden',timeout=90000);page.locator('#cast-back').click() if page.locator('#cast').is_visible() else None
 page.evaluate('''()=>{
  window.sec=[]
  new MutationObserver(()=>{
   const s=document.querySelector('#gh-light-sec').textContent
   if(window.sec.at(-1)?.[0]!==s)window.sec.push([s,performance.now()])
  }).observe(document.querySelector('#gh-light-sec'),{childList:true})
 }''')
 page.locator('#game').click()
 page.wait_for_function("window.__game().phase==='red'")
 page.screenshot(path='预览/任务起点.jpg',quality=96)
 page.wait_for_function("window.__game().phase==='ride'")
 a=page.evaluate('window.sec')
 print(a,flush=True)
 assert [e[0] for e in a if e[0]!='0']==['5','4','3','2','1','GO']
 assert abs(a[-1][1]-a[0][1]-5000)<650
 assert page.evaluate("window.__audioState().ctx==='running'")
 page.keyboard.down('w')
 page.wait_for_function("window.__game().s>=186")
 page.screenshot(path='预览/清水路过街.jpg',quality=96)
 page.keyboard.up('w')
 page.evaluate("window.__gameCmd('hitbike')")
 page.wait_for_function("window.__game().phase==='over'")
 assert page.locator('#gr-title').inner_text()=='请不要攻击同学'
 page.screenshot(path='预览/同行碰撞.jpg',quality=95)
 assert not errors,errors
 b.close()
