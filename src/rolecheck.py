from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome",args=["--enable-unsafe-swiftshader"])
 for mobile in ([False,True] if len(sys.argv)==1 else [sys.argv[1]=='phone']):
  page=b.new_page(viewport=dict(width=844 if mobile else 1440,height=390 if mobile else 810),is_mobile=mobile,has_touch=mobile,user_agent="Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/131.0.0.0 Mobile Safari/537.36" if mobile else None)
  page.set_default_timeout(16000)
  errors=[]
  page.on('pageerror',lambda e:(errors.append(str(e)),print(str(e)[:250],flush=True)))
  def snap(n):
   page.wait_for_timeout(380)
   page.screenshot(path='ref/'+('m' if mobile else 'd')+n+'.jpg',quality=95)
   print(n,flush=True)
  def click(id): page.locator('#'+id).click()
  def state():return page.evaluate('window.__bonus()')
  page.goto(next(Path.cwd().glob('*.html')).as_uri()+'?debug',timeout=90000)
  page.wait_for_selector('#loading',state='hidden',timeout=60000)
  assert page.locator('#cast').is_visible()
  assert not state()['third']
  assert not page.locator('#eyes,#follow').count()
  page.locator('#portraits button').nth(1 if mobile else 0).click()
  snap('select')
  click('cast-ok')
  page.wait_for_function('window.__v7().walk')
  snap('menu')
  assert not state()['third'] and not state()['following']
  click('ph-view' if mobile else 'perspective')
  snap('walk')
  assert state()['following'],state()
  page.keyboard.down('w');page.wait_for_timeout(700);page.keyboard.up('w')
  if mobile:
   click('ph-game')
  else:
   page.keyboard.press('Escape');click('game')
  page.wait_for_function("window.__game().phase==='red'")
  snap('race')
  page.evaluate("window.__gameCmd('green')")
  if mobile:
   page.locator('#gh-boost').tap()
  else:page.keyboard.press('Control')
  page.wait_for_timeout(180)
  assert state()['jet'],state()
  snap('jet')
  if mobile:
   page.locator('#gh-boost').dispatch_event('pointerdown',dict(pointerId=99))
  else:page.keyboard.down('Control')
  page.wait_for_timeout(1300)
  assert state()['hold'] and not state()['jet'],state()
  click('gh-pause');click('gh-cast');page.locator('#portraits button').nth(2).click();click('cast-ok')
  click('gh-resume')
  assert state()['role']==2 and state()['third']
  click('gh-view')
  snap('first')
  assert not state()['following']
  click('gh-view')
  if mobile:page.locator('#gh-drift').dispatch_event('pointerdown',dict(pointerId=98))
  else:page.keyboard.down('Shift')
  page.keyboard.down('d')
  page.wait_for_timeout(280)
  assert abs(state()['slip'])>.08,state()
  page.screenshot(path='ref/'+('m' if mobile else 'd')+'drift.jpg',quality=96)
  page.keyboard.up('Shift');page.keyboard.up('d');page.keyboard.up('Control')
  if mobile:page.locator('#gh-drift').dispatch_event('pointerup',dict(pointerId=98))
  if mobile:page.locator('#gh-boost').dispatch_event('pointerup',dict(pointerId=99))
  assert not errors,errors
  page.close()
 b.close()
