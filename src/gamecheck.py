# -*- coding: utf-8 -*-
"""V10 游戏模块回归：校园加载页 → 红灯违停与闯灯 → 绿灯同行骑行 → 限时/到达判定 → 结算 → 退出，
另含手机触摸摇杆与加速键，并确认既有漫游/航拍骑行功能未被污染。"""
from playwright.sync_api import sync_playwright
from pathlib import Path
import math
BASE=Path(__file__).resolve().parent.parent
OUT=BASE/'ref'/'game_test';OUT.mkdir(parents=True,exist_ok=True)
URL=(BASE/'潇湘校区-V10漫游.html').as_uri()+'?debug'
def g(pg):return pg.evaluate('window.__game&&window.__game()')
def v7(pg):return pg.evaluate('window.__v7&&window.__v7()')
def cmd(pg,c,v=None):return pg.evaluate('(a)=>window.__gameCmd(a[0],a[1])',[c,v])
def enter(pg,wait_skip=True):
    pg.locator('#game').click()
    if wait_skip:
        pg.wait_for_selector('#gs-skip.show',timeout=20000)
        pg.locator('#gs-skip').click()
    pg.wait_for_timeout(700)
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 # ================= 桌面 =================
 ctx=b.new_context(viewport=dict(width=1600,height=900));pg=ctx.new_page()
 errs=[]
 pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)[:400]))
 pg.on('console',lambda m:errs.append('CON '+m.text[:300]) if m.type=='error' else None)
 pg.goto(URL,timeout=120000);pg.wait_for_selector('#loading',state='hidden',timeout=120000);pg.locator('#cast-back').click() if pg.locator('#cast').is_visible() else None;pg.wait_for_timeout(700)
 assert g(pg)['phase']=='idle'
 # ---- 加载动画 ----
 pg.locator('#game').click();pg.wait_for_timeout(1100)
 s=g(pg);assert s['active'] and s['phase']=='loading' and s['splash'] and 'game' in s['cls'],s
 assert pg.locator('#gsplash').is_visible()
 assert '为了检测是否为校外间谍' in pg.locator('#gs-brief').inner_text()
 assert pg.locator('#gs-logo text').count()==2
 assert '还没起床的室友' in pg.locator('#gs-notice').inner_text()
 pct=int(pg.locator('#gs-pct').inner_text().replace('%',''));assert 5<pct<96,pct
 pg.screenshot(path=str(OUT/'game_loading.jpg'),quality=92)
 pg.wait_for_selector('#gs-skip.show',timeout=20000)
 pg.screenshot(path=str(OUT/'game_loading_full.jpg'),quality=92)
 pg.locator('#gs-skip').click();pg.wait_for_timeout(900)
 s=g(pg);assert s['phase']=='red' and s['hud'] and s['rig'] and s['signal'] and s['npc']==6,s
 assert s['stop']<-5 and s['s']<213,('起点不在斑马线前',s)
 assert pg.locator('#gh-light-txt').inner_text()=='红灯等待'
 assert v7(pg)['ride'] and v7(pg)['bike']=='game'
 pg.screenshot(path=str(OUT/'game_red.jpg'),quality=92)
 # ---- 闯红灯：判定违规并终止 ----
 pg.keyboard.down('w')
 for _ in range(18):
  pg.wait_for_timeout(200)
  if g(pg)['phase']=='over':break
 pg.keyboard.up('w')
 s=g(pg);assert s['phase']=='over' and s['reason']=='violation',s
 assert pg.locator('#gresult').is_visible()
 assert pg.locator('#gr-title').inner_text()=='任务终止'
 assert 'SECURITY' in pg.locator('#gr-tag').inner_text()
 pg.screenshot(path=str(OUT/'game_fail_red.jpg'),quality=92)
 print('red-light violation OK  elapsed=%.1fs travel=%.1fm'%(s['elapsed'],s['travel']),flush=True)
 # ---- 再来一次 → 绿灯同行 ----
 pg.locator('#gr-retry').click();pg.wait_for_timeout(800)
 s=g(pg);assert s['phase']=='red' and s['stop']<-5 and s['npc']==6,s
 cmd(pg,'green');pg.wait_for_timeout(500)
 s=g(pg);assert s['phase']=='ride' and s['green'] and pg.locator('#gh-arrow').count()==0,s
 assert pg.locator('#gh-light-txt').inner_text()=='绿灯通行'
 # 起点后移到清水路南侧（d≈172），比旧版多约 36 m；采样 2.4 s，直行太久会偏出弯道撞到 NPC
 pg.keyboard.down('w');pg.keyboard.down('Control');pg.wait_for_timeout(2400)
 s1=g(pg);pg.keyboard.up('Control');pg.keyboard.up('w')
 pg.screenshot(path=str(OUT/'game_ride.jpg'),quality=92)
 assert s1['s']>182 and s1['v']>10 and s1['maxKmh']>40 and s1['npc']>=4 and s1['reason']=='',s1
 assert pg.locator('#gh-dist').inner_text().startswith('距图书馆')
 print('green-light ride OK  s=%.1f max=%.1fkm/h npc=%d'%(s1['s'],s1['maxKmh'],s1['npc']),flush=True)
 # ---- 到达图书馆：任务完成 ----
 cmd(pg,'warp');pg.wait_for_timeout(500)
 s=g(pg);assert s['phase']=='over' and s['reason']=='win',s
 assert pg.locator('#gr-title').inner_text()=='任务完成'
 assert pg.locator('#gr-tag').inner_text()=='MISSION COMPLETE'
 pg.screenshot(path=str(OUT/'game_win.jpg'),quality=92)
 print('arrival OK  time=%s dist=%s max=%s'%(pg.locator('#gr-time').inner_text(),pg.locator('#gr-dist').inner_text(),pg.locator('#gr-max').inner_text()),flush=True)
 # ---- 返回漫游 ----
 pg.locator('#gr-exit').click();pg.wait_for_timeout(700)
 s=g(pg);assert s['phase']=='idle' and s['active']==False and 'game' not in s['cls'],s
 assert v7(pg)['walk']==False and pg.locator('#dock').is_visible()
 # ---- 超时失败 ----
 enter(pg);cmd(pg,'green');cmd(pg,'timeout');pg.wait_for_timeout(400)
 s=g(pg);assert s['phase']=='over' and s['reason']=='timeout',s
 assert pg.locator('#gr-title').inner_text()=='任务超时'
 assert '你有可能是间谍' in pg.locator('#gr-desc').inner_text()
 pg.screenshot(path=str(OUT/'game_fail_timeout.jpg'),quality=92)
 # ---- Esc 放弃并恢复常规功能 ----
 pg.keyboard.press('Escape');pg.wait_for_timeout(600)
 s=g(pg);assert s['phase']=='idle' and not s['result'],s
 pg.locator('#journeys').click();pg.wait_for_timeout(300)
 assert pg.locator('#paths').is_visible()
 pg.locator('#flights button').first.click();pg.wait_for_timeout(600)
 assert pg.locator('#playbar').is_visible()
 pg.keyboard.press('Escape');pg.wait_for_timeout(400)
 assert not pg.locator('#playbar').is_visible()
 print('desktop game OK',flush=True)
 assert not errs,errs[:5]
 ctx.close()
 # ================= 手机触摸 =================
 ctx=b.new_context(viewport=dict(width=844,height=390),device_scale_factor=2,is_mobile=True,has_touch=True,
  user_agent='Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36')
 pg=ctx.new_page();errs=[]
 pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)[:400]))
 pg.on('console',lambda m:errs.append('CON '+m.text[:300]) if m.type=='error' else None)
 pg.goto(URL,timeout=120000);pg.wait_for_selector('#loading',state='hidden',timeout=120000);pg.locator('#cast-back').click() if pg.locator('#cast').is_visible() else None;pg.wait_for_timeout(600)
 pg.locator('#ps-race').tap()
 pg.locator('#gs-skip.show').tap(timeout=25000)
 pg.wait_for_timeout(700)
 s=g(pg);assert s['phase']=='red' and 'touch' in pg.locator('#ghud').get_attribute('class'),s
 assert pg.locator('#gh-stick').is_visible() and pg.locator('#gh-boost').is_visible()
 pg.screenshot(path=str(OUT/'game_phone_red.jpg'),quality=90)
 cmd(pg,'green');pg.wait_for_timeout(250)
 box=pg.locator('#gh-stick').bounding_box();cx=box['x']+box['width']/2;cy=box['y']+box['height']/2;R=box['width']*.315*.92
 pg.mouse.move(cx,cy);pg.mouse.down();pg.mouse.move(cx,cy-R,steps=5);pg.wait_for_timeout(1300)
 s1=g(pg)
 pg.locator('#gh-boost').dispatch_event('pointerdown');pg.wait_for_timeout(1400)
 s2=g(pg);pg.mouse.up()
 pg.screenshot(path=str(OUT/'game_phone_ride.jpg'),quality=90)
 assert s1['s']>175 and s2['s']>185 and s2['maxKmh']>28 and pg.evaluate('window.__bonus().hold'),(s1,s2)
 pg.evaluate("window.__gameCmd('quit')");pg.wait_for_timeout(500)
 assert g(pg)['phase']=='idle'
 print('touch game OK  s=%.1f max=%.1fkm/h'%(s2['s'],s2['maxKmh']),flush=True)
 assert not errs,errs[:5]
 ctx.close();b.close()
print('done')

