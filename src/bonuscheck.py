from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 for mobile in (True,False):
  page=b.new_page(viewport=dict(width=844 if mobile else 1400,height=390 if mobile else 820),has_touch=mobile,is_mobile=mobile,user_agent="Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/131.0.0.0 Mobile Safari/537.36" if mobile else None)
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('console',lambda m:errors.append(m.text[:250]) if m.type=='error' else None)
  page.goto(next(Path.cwd().glob('*.html')).as_uri()+'?debug',timeout=120000)
  page.wait_for_selector('#loading',state='hidden',timeout=90000);page.locator('#cast-back').click() if page.locator('#cast').is_visible() else None
  def snap(n):
   page.wait_for_timeout(600)
   page.screenshot(path='ref/'+n+'.jpg',quality=95)
  def st():return page.evaluate('window.__v7()')
  if mobile:
   page.locator('#ps-go').tap(timeout=6000)
   page.wait_for_timeout(950)
  snap('before'+str(mobile))
  def redeem(text):
   page.locator('#ph-redeem' if mobile else '#redeem').click(timeout=5500)
   page.locator('#voucher').fill(text);page.keyboard.press('Enter');page.wait_for_timeout(250)
  def bonus():return page.evaluate('window.__bonus()')
  redeem('ak47')
  snap('book'+str(mobile))
  assert bonus()['book']
  redeem('LoveCSU')
  assert bonus()['blink']
  before=st()
  page.mouse.click(422 if mobile else 700,302 if mobile else 628)
  snap('jump'+str(mobile))
  print('teleport',before['x'],st()['x'],page.locator('#hint').inner_text(),flush=True)
  assert abs(st()['x']-before['x'])>1
  redeem('lovecsu')
  assert not bonus()['blink']
  redeem('AK47')
  assert not bonus()['book']
  page.locator('#ph-redeem' if mobile else '#redeem').click(timeout=5500)
  page.locator('#voucher').fill('no')
  page.keyboard.press('Enter')
  assert page.locator('#code-note').inner_text()
  page.locator('#voucher').fill('PaNzEr')
  page.keyboard.press('Enter')
  snap('spawn'+str(mobile))
  print(st(),errors,flush=True)
  assert st()['near']==6
  page.locator('#ride').click()
  snap('hands'+str(mobile))
  assert st()['bike']==6
  if mobile:
   assert bonus()['live'] and bonus()['side']==0
   for i,name in enumerate(['left','right']):
    x,y=bonus()['mirrors'][i]
    page.touchscreen.tap(x,y)
    snap(name)
    assert bonus()['side']==i*2-1,bonus()
    page.touchscreen.tap(x,y)
    assert bonus()['side']==0
  page.locator('#ride').click()
  assert not st()['ride']
  if not mobile:
   page.locator('#redeem').click()
   page.locator('#voucher').fill('panzer')
   page.keyboard.press('Enter')
   page.wait_for_timeout(350)
   assert len(st()['bikes'])==7 and st()['near']==6
   assert page.evaluate('window.__shoreTest()')
   page.keyboard.down('w')
   page.wait_for_function("document.querySelector('#hint').textContent.includes('同学，请不要随地洗澡')",timeout=5500)
   page.keyboard.up('w')
   snap('shore')
  assert not errors,errors
  page.close()
 b.close()
