from pathlib import Path
import sys,json
from playwright.sync_api import sync_playwright
old=False
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':1360,'height':830},has_touch=True)
 t.on('pageerror',lambda ex:print(str(ex),flush=True))
 t.goto(next(Path.cwd().glob('*.html')).as_uri(),timeout=90000)
 t.wait_for_selector('#loading',state='hidden',timeout=80000);t.locator('#cast-back').click() if t.locator('#cast').is_visible() else None
 t.wait_for_timeout(650)
 if t.locator("#phoneStart").is_visible():t.locator("#ps-skip").tap()
 def clickPin(i,touch=False):
  pin=t.locator('.pin').nth(i)
  obj=pin.bounding_box()
  x=obj['x']+obj['width']*.34
  y=obj['y']+obj['height']*.44
  if touch:t.touchscreen.tap(x,y)
  else:
   t.mouse.move(x,y);t.mouse.down()
   if old:print('offset on press',t.evaluate('el=>el.getBoundingClientRect().x',pin.element_handle())-obj['x'])
   t.mouse.up()
  ok=t.locator('#card').is_visible() and t.locator('#card h2').text_content()==pin.text_content()
  print(pin.text_content(),ok,flush=True)
  return ok
 i=t.evaluate("Array.from(document.querySelectorAll('.pin')).findIndex(p=>!p.hidden)")
 ok=clickPin(i)
 if not old:
  assert ok
  for i in (list(map(int,sys.argv[1:])) or range(t.locator('.pin').count())):
   t.locator('#browse').click()
   t.locator('#list button').nth(i).click()
   pin=t.locator('.pin').nth(i)
   t.wait_for_timeout(1580)
   t.locator('#card .close').click()
   t.wait_for_timeout(260)
   if not pin.is_visible():
    raise AssertionError(('missing',i))
   if not clickPin(i,i%2):
    print("fail",i,t.locator('#card h2').text_content(),pin.bounding_box(),flush=True)
    t.screenshot(path=f"ref/fail{i}.jpg")
    raise AssertionError(i)
 b.close()
