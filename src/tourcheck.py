from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,time
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 t=b.new_page(viewport=dict(width=1560,height=900))
 t.on('console',lambda m:print(m.type,m.text[:1850],flush=True))
 t.on('pageerror',lambda e:print(e,flush=True))
 t.goto(next(Path.cwd().glob('*.html')).as_uri(),timeout=90000)
 t.wait_for_selector('#loading',state='hidden',timeout=65000);t.locator('#cast-back').click() if t.locator('#cast').is_visible() else None
 def snap(n,delay=1050):
  t.wait_for_timeout(delay)
  t.screenshot(path='ref/'+n+'.jpg',quality=92,timeout=35000)
  print(n,flush=True)
 assert t.locator('#spots button').count()==12
 assert all(k not in t.locator('#spots').inner_text() for k in ['麦当劳','罗森','休闲广场'])
 snap('campusPanel')
 for key in ['麦当劳','罗森','霸王茶姬','北门','清水路','校训','大树','数学院']:
  t.locator('#browse').click()
  t.locator('#search').fill(key)
  t.keyboard.press('Enter')
  t.wait_for_timeout(1700)
  assert t.locator('#card').is_visible()
  print(key,t.locator('#card h2').text_content(),flush=True)
  if key in ('麦当劳','罗森','霸王茶姬','北门','清水路'):
   assert t.locator('#card h2').text_content()=={'北门':'北一门','清水路':'北三门'}.get(key,key)
  if key=='麦当劳':
   snap('shopSearch')
   t.locator('#here').click()
   t.keyboard.down('w');t.wait_for_timeout(3300);t.keyboard.up('w')
   snap('shopWalk')
   t.keyboard.press('Escape')
 t.locator('#card .close').click()
 t.locator('[data-v="0"]').click()
 t.keyboard.down('w');t.wait_for_timeout(3800);t.keyboard.up('w')
 snap('libraryWalk')
 t.set_viewport_size(dict(width=390,height=844))
 t.locator('[data-v="11"]').click()
 snap('bridgeMobile')
 rail=t.locator('.rail').bounding_box()
 eye=t.locator('#hide').bounding_box()
 assert eye['x']+eye['width']<rail['x']
 assert rail['y']+rail['height']<844*.42
 b.close()
