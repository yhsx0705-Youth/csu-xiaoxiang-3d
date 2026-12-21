from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 page=b.new_page(viewport=dict(width=1440,height=828))
 errors=[]
 page.on('pageerror',lambda e: (print(str(e),flush=True),errors.append(str(e))))
 page.on('console',lambda e: errors.append(e.text[:600]) if e.type=='error' else None)
 page.goto(next(Path.cwd().glob('*.html')).as_uri()+'?debug',timeout=120000)
 page.wait_for_selector('#loading',state='hidden',timeout=100000);page.locator('#cast-back').click() if page.locator('#cast').is_visible() else None
 def snap(name):
  page.wait_for_timeout(510)
  page.screenshot(path='ref/'+name+'.jpg',quality=93,timeout=50000)
  print(name,errors,flush=True)
 def seek(n):
  page.locator('#playhead').evaluate('(el,n)=>{el.value=n;el.dispatchEvent(new Event("input"))}',n)
 def begin(section,i):
  page.locator('#journeys').click()
  page.locator(section+' button').nth(i).click()
  page.locator('#pauseTrack').click()
  assert page.locator('#pauseTrack').inner_text()=='继续'
 def exitClip():page.keyboard.press('Escape')
 snap('home')
 begin('#flights',0)
 page.keyboard.press('Tab')
 for j in range(4):
  if j:page.locator('#nextTrack').dispatch_event('click');page.locator('#pauseTrack').dispatch_event('click');page.evaluate("document.body.classList.add('clean')")
  seek(410);snap('air'+str(j))
 exitClip()
 begin('#rides',2)
 snap('track')
 page.keyboard.press('Tab')
 for i in ([104,230,350,364,383,389,437,588,721,851,910,971,996] if len(sys.argv)==1 else map(int,sys.argv[1:])):
  seek(i);snap('road'+str(i))
 page.keyboard.press('Tab')
 seek(850)
 page.locator('#take').click()
 assert page.evaluate('window.__v7().ride')
 page.keyboard.down('w');page.wait_for_timeout(1800);page.keyboard.up('w')
 print(page.evaluate('window.__v7()'))
 snap('manual')
 page.keyboard.press('f');page.keyboard.press('Escape')
 page.set_viewport_size(dict(width=844,height=390))
 page.locator('#journeys').click();snap('paths')
 page.locator('#rides button').nth(0).click()
 page.locator('#pauseTrack').click();seek(365)
 snap('mobileRoute')
 assert not errors,errors
 b.close()
