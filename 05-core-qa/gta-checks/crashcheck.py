# -*- coding: utf-8 -*-
"""V10 游戏碰撞回归：与同行车辆相撞 / 撞击护栏建筑 / 偏离路线掉线，
检查翻车动画、警告、差异化结算与重来；另含手机横屏模式下的碰撞与恢复。"""
from playwright.sync_api import sync_playwright
from pathlib import Path
BASE=Path(__file__).resolve().parent.parent
OUT=BASE/'ref'/'game_test';OUT.mkdir(parents=True,exist_ok=True)
URL=(BASE/'潇湘校区-V10漫游.html').as_uri()+'?debug'
def g(pg):return pg.evaluate('window.__game()')
def v7(pg):return pg.evaluate('window.__v7()')
def cmd(pg,c,v=None):return pg.evaluate('(a)=>window.__gameCmd(a[0],a[1])',[c,v])
def enter(pg):
    pg.locator('#game').click()
    pg.wait_for_selector('#gs-skip.show',timeout=20000);pg.locator('#gs-skip').click()
    pg.wait_for_timeout(700)
def retry(pg,kind):
    pg.locator('#gr-retry').click();pg.wait_for_timeout(650)
    s=g(pg);assert s['phase']=='red' and s['crashKind']=='',(kind,s)
    cmd(pg,'green');pg.wait_for_timeout(220)
    return cmd(pg,kind)
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 # ================= 桌面：三条失败路径 =================
 ctx=b.new_context(viewport=dict(width=1600,height=900));pg=ctx.new_page();errs=[]
 pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)[:400]))
 pg.on('console',lambda m:errs.append('CON '+m.text[:300]) if m.type=='error' else None)
 pg.goto(URL,timeout=120000);pg.wait_for_selector('#loading',state='hidden',timeout=120000);pg.locator('#cast-back').click() if pg.locator('#cast').is_visible() else None;pg.wait_for_timeout(600)
 enter(pg);cmd(pg,'green');pg.wait_for_timeout(220)
 # ---- 与其他车相撞 → 翻车 ----
 s=cmd(pg,'hitbike');pg.wait_for_timeout(260)
 a=g(pg);print('crash anim',a['phase'],a['crashKind'],a['cls'],flush=True)
 assert a['phase']=='crash' and a['crashKind']=='bike' and 'crashing' in a['cls'],a
 assert pg.locator('#gh-crash').is_visible()
 pg.screenshot(path=str(OUT/'game_crash_anim.jpg'),quality=92)
 pg.wait_for_timeout(1400)
 s=g(pg);assert s['phase']=='over' and s['reason']=='crash' and s['crashKind']=='bike',s
 assert pg.locator('#gr-tag').inner_text()=='COLLISION · LINK LOST'
 assert pg.locator('#gr-title').inner_text()=='请不要攻击同学'
 assert 'crashing' not in s['cls'] and not pg.locator('#gh-crash').is_visible()
 pg.screenshot(path=str(OUT/'game_crash_bike.jpg'),quality=92)
 print('bike collision OK',flush=True)
 # ---- 撞击护栏 / 建筑 ----
 first=retry(pg,'hitwall')
 assert first['phase']=='ride' and first['warnings']==1
 assert cmd(pg,'hitwall')['warnings']==1
 pg.wait_for_function('window.__game().wallLock===0')
 second=cmd(pg,'hitwall')
 assert second['warnings']==2 and second['phase']=='ride' and second['toast'][8:]!=first['toast'][8:]
 pg.wait_for_function('window.__game().wallLock===0')
 cmd(pg,'hitwall');pg.wait_for_timeout(260)
 assert g(pg)['phase']=='crash' and g(pg)['crashKind']=='wall'
 pg.wait_for_timeout(1400)
 s=g(pg);assert s['phase']=='over' and s['reason']=='crash',s
 assert pg.locator('#gr-tag').inner_text()=='IMPACT · LINK LOST'
 assert pg.locator('#gr-title').inner_text()=='护栏不收学分'
 pg.screenshot(path=str(OUT/'game_crash_wall.jpg'),quality=92)
 print('wall impact OK',flush=True)
 # ---- 偏离路线 → 掉线 ----
 s=retry(pg,'offroad');assert s['off']>13,s
 pg.wait_for_timeout(420)
 assert 'show' in pg.locator('#gh-warn').get_attribute('class')
 assert g(pg)['phase']=='ride',g(pg)
 pg.screenshot(path=str(OUT/'game_warn.jpg'),quality=92)
 pg.wait_for_timeout(3400)
 s=g(pg);assert s['phase']=='over' and s['crashKind']=='offline',s
 assert pg.locator('#gr-tag').inner_text()=='SIGNAL LOST'
 assert pg.locator('#gr-title').inner_text()=='同学，你走错片场了'
 pg.screenshot(path=str(OUT/'game_crash_offline.jpg'),quality=92)
 print('offline OK',flush=True)
 # ---- 放弃后常规漫游仍可用 ----
 pg.evaluate("window.__gameCmd('quit')");pg.wait_for_timeout(600)
 assert g(pg)['phase']=='idle' and pg.locator('#dock').is_visible()
 pg.locator('#walk').click();pg.wait_for_timeout(500)
 assert v7(pg)['walk']
 pg.keyboard.press('Escape');pg.wait_for_timeout(400)
 print('desktop crash OK',flush=True)
 assert not errs,errs[:5]
 ctx.close()
 # ================= 手机横屏模式 =================
 ctx=b.new_context(viewport=dict(width=844,height=390),device_scale_factor=2,is_mobile=True,has_touch=True,
  user_agent='Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36')
 pg=ctx.new_page();errs=[]
 pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)[:400]))
 pg.on('console',lambda m:errs.append('CON '+m.text[:300]) if m.type=='error' else None)
 pg.goto(URL,timeout=120000);pg.wait_for_selector('#loading',state='hidden',timeout=120000);pg.locator('#cast-back').click() if pg.locator('#cast').is_visible() else None;pg.wait_for_timeout(600)
 pg.locator('#ps-go').click();pg.wait_for_timeout(650)
 assert v7(pg)['phone']
 pg.locator('#ph-game').click();pg.wait_for_selector('#gs-skip.show',timeout=20000);pg.locator('#gs-skip').click()
 pg.wait_for_timeout(650)
 assert g(pg)['phase']=='red' and 'touch' in pg.locator('#ghud').get_attribute('class')
 cmd(pg,'green');cmd(pg,'hitbike');pg.wait_for_timeout(260)
 assert g(pg)['phase']=='crash' and g(pg)['crashKind']=='bike'
 pg.screenshot(path=str(OUT/'game_phone_crash.jpg'),quality=90)
 pg.wait_for_timeout(1400)
 assert g(pg)['phase']=='over' and pg.locator('#gresult').is_visible()
 pg.screenshot(path=str(OUT/'game_phone_crash_result.jpg'),quality=90)
 pg.locator('#gr-exit').click();pg.wait_for_timeout(650)
 assert v7(pg)['phone'] and v7(pg)['walk'] and pg.locator('#phoneui').is_visible()
 print('phone crash OK',flush=True)
 assert not errs,errs[:5]
 ctx.close();b.close()
print('done')
