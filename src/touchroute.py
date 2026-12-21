"""Test the phone start menu, automatic tunnel approach, manual takeover and parking."""
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 pg=b.new_page(viewport=dict(width=844,height=390),device_scale_factor=2,is_mobile=True,has_touch=True,
  user_agent="Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36")
 errors=[]
 pg.on('pageerror',lambda e:errors.append(str(e)))
 pg.goto((Path.cwd()/'潇湘校区-V10漫游.html').as_uri()+'?debug',timeout=120000)
 pg.wait_for_selector('#loading',state='hidden',timeout=120000);pg.locator('#cast-back').click() if pg.locator('#cast').is_visible() else None
 def snap(label):
  pg.wait_for_timeout(420)
  pg.screenshot(path='ref/phone_'+label+'.jpg',quality=94)
 def tap(name):pg.locator('#'+name).tap()
 snap('entry')
 tap('ps-paths')
 pg.locator('#rides button').nth(2).tap()
 tap('pauseTrack')
 bar=pg.locator('#playbar')
 assert bar.bounding_box()['y']<40
 snap('route')
 tap('hide')
 assert not bar.is_visible()
 tap('hide')
 tap('take')
 pg.wait_for_function('()=>window.__v7().phone&&window.__v7().ride')
 assert not bar.is_visible() and pg.locator('#ridehud').is_visible()
 initial=pg.evaluate('window.__v7()')
 pad=pg.locator('#stick').bounding_box()
 x=pad['x']+pad['width']/2
 y=pad['y']+pad['height']/2
 cd=pg.context.new_cdp_session(pg)
 def drag(evt,dy):
  cd.send('Input.dispatchTouchEvent',dict(type=evt,touchPoints=[] if evt=='touchEnd' else [dict(x=x,y=y+dy)]))
 drag('touchStart',0)
 drag('touchMove',-pad['width']*.34)
 pg.wait_for_function('(s)=>Math.hypot(window.__v7().x-s.x,window.__v7().z-s.z)>14',arg=initial,timeout=18000)
 snap('tunnel')
 now=pg.evaluate('window.__v7()')
 drag('touchEnd',0)
 assert now['rv']>4.5,now
 tap('ride')
 pg.wait_for_function('()=>!window.__v7().ride&&window.__v7().walk')
 print(initial,now,errors)
 assert not errors
 b.close()
