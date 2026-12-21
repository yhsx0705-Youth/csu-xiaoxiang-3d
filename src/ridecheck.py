# -*- coding: utf-8 -*-
"""V10 共享电单车自动化测试：桌面端步行→F 上车→骑行/环顾/黄昏→下车；手机横屏 摇杆→骑行→加速→下车。"""
from playwright.sync_api import sync_playwright
from pathlib import Path
import math
BASE=Path(__file__).resolve().parent.parent
OUT=BASE/'ref'/'ride_test'; OUT.mkdir(parents=True,exist_ok=True)
URL=(BASE/'潇湘校区-V10漫游.html').as_uri()+'?debug'
def state(pg): return pg.evaluate('window.__v7&&window.__v7()')
def look(pg,cx,cy,tx,tz,pt=None,k=.005):
    s=state(pg); dx=tx-s['x']; dz=tz-s['z']
    ty=math.atan2(-dx,-dz); d=(ty-s['yaw']+math.pi)%(2*math.pi)-math.pi
    px=-d/k; py=0 if pt is None else (s['pitch']-pt)/.004
    pg.mouse.move(cx,cy); pg.mouse.down()
    n=max(1,int(max(abs(px),abs(py))/12))
    for i in range(n): pg.mouse.move(cx+px*(i+1)/n,cy+py*(i+1)/n,steps=1); pg.wait_for_timeout(10)
    pg.mouse.up(); pg.wait_for_timeout(180)
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
    # ================= 桌面端 =================
    ctx=b.new_context(viewport=dict(width=1600,height=900)); pg=ctx.new_page()
    errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)[:300]))
    pg.on('console',lambda m: errs.append(m.text[:200]) if m.type=='error' else None)
    pg.goto(URL,timeout=120000); pg.wait_for_selector('#loading',state='hidden',timeout=120000);pg.locator('#cast-back').click() if pg.locator('#cast').is_visible() else None; pg.wait_for_timeout(800)
    s0=state(pg); assert s0['bikes']=='000000', s0
    pg.locator('#walk').click(); pg.wait_for_timeout(1700)
    bx,bz=610,211
    for k in range(24):
        s=state(pg)
        if s['near']>=0: break
        look(pg,800,450,bx,bz)
        pg.keyboard.down('w'); pg.wait_for_timeout(130); pg.keyboard.up('w'); pg.wait_for_timeout(70)
    s=state(pg); assert s['near']==0, s
    assert pg.locator('#ride').is_visible() and pg.locator('#ride-txt').text_content()=='骑上电动车'
    pg.screenshot(path=str(OUT/'desk_near.jpg'),quality=90)
    pg.keyboard.press('f'); pg.wait_for_timeout(500)
    s=state(pg); assert s['ride'] and s['bike']==0 and s['bikes']=='100000' and pg.locator('#ridehud').is_visible(), s
    pg.wait_for_timeout(500)
    pg.screenshot(path=str(OUT/'desk_ride_idle.jpg'),quality=90)
    pg.keyboard.down('w'); pg.wait_for_timeout(1700)
    s1=state(pg); pg.screenshot(path=str(OUT/'desk_ride.jpg'),quality=90)
    d=math.hypot(s1['x']-s['x'],s1['z']-s['z'])
    assert s1['rv']>4.5 and d>4.0 and s1['kmh']>=15, (s1,d)
    # 拖动环顾，再松手回正
    pg.mouse.move(800,450); pg.mouse.down()
    for i in range(14): pg.mouse.move(800+i*12,450,steps=1); pg.wait_for_timeout(16)
    pg.mouse.up(); pg.wait_for_timeout(150)
    sl=state(pg); assert abs(sl['look'])>0.3, sl
    pg.wait_for_timeout(1600)
    sr=state(pg); assert abs(sr['look'])<abs(sl['look']), (sl['look'],sr['look'])
    # 转向（A 左转）
    h0=sr['heading']; pg.keyboard.down('a'); pg.wait_for_timeout(500); pg.keyboard.up('a')
    s2=state(pg); assert ((s2['heading']-h0+math.pi)%(2*math.pi)-math.pi)>0.25, (h0,s2['heading'])
    pg.keyboard.up('w'); pg.wait_for_timeout(200)
    # 黄昏骑行
    pg.locator('#weather').click(); pg.wait_for_timeout(700)
    pg.keyboard.down('w'); pg.wait_for_timeout(1400)
    sd=state(pg); pg.screenshot(path=str(OUT/'desk_dusk_ride.jpg'),quality=90)
    pg.keyboard.up('w'); pg.wait_for_timeout(200)
    assert sd['pool'].startswith('1'), sd
    # 下车
    pg.locator('#ride').click(); pg.wait_for_timeout(600)
    se=state(pg); assert se['ride']==False and se['walk']==True and se['near']==0 and not pg.locator('#ridehud').is_visible(), se
    assert pg.locator('#ride-txt').text_content()=='骑上电动车'
    pg.screenshot(path=str(OUT/'desk_after_dismount.jpg'),quality=90)
    pg.keyboard.press('Escape'); pg.wait_for_timeout(500)
    assert state(pg)['walk']==False
    print('desktop ride OK  rv=%.2f dist=%.1f look=%.2f->%.2f'%(s1['rv'],d,sl['look'],sr['look']),flush=True)
    assert not errs, errs[:3]
    ctx.close()

    # ================= 手机横屏 =================
    ctx=b.new_context(viewport=dict(width=844,height=390),device_scale_factor=2,is_mobile=True,has_touch=True,
        user_agent='Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36')
    pg=ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)[:300]))
    pg.goto(URL,timeout=120000); pg.wait_for_selector('#loading',state='hidden',timeout=120000);pg.locator('#cast-back').click() if pg.locator('#cast').is_visible() else None; pg.wait_for_timeout(700)
    pg.locator('#ps-go').tap(); pg.wait_for_timeout(1700)
    s=state(pg); assert s['phone'] and s['walk']
    bx,bz=610,211
    ty=math.atan2(-(bx-s['x']),-(bz-s['z'])); dd=(ty-s['yaw']+math.pi)%(2*math.pi)-math.pi; px=-dd/.0062
    pg.mouse.move(630,185); pg.mouse.down(); n=max(1,int(abs(px)/8))
    for i in range(n): pg.mouse.move(630+px*(i+1)/n,185,steps=1); pg.wait_for_timeout(12)
    pg.mouse.up(); pg.wait_for_timeout(250)
    bb=pg.locator('#stick').bounding_box(); cx=bb['x']+bb['width']/2; cy=bb['y']+bb['height']/2; R=bb['width']*.315*.9
    def push(dx,dy,ms):
        pg.mouse.move(cx,cy); pg.mouse.down(); pg.mouse.move(cx+dx,cy+dy,steps=5); pg.wait_for_timeout(ms)
    for k in range(5):
        s=state(pg)
        if s['near']>=0: break
        find=math.atan2(-(bx-s['x']),-(bz-s['z'])); df=(find-s['yaw']+math.pi)%(2*math.pi)-math.pi
        if abs(df)>.12:
            px=-df/.0062; pg.mouse.move(630,185); pg.mouse.down(); nn=max(1,int(abs(px)/8))
            for i in range(nn): pg.mouse.move(630+px*(i+1)/nn,185,steps=1); pg.wait_for_timeout(10)
            pg.mouse.up(); pg.wait_for_timeout(160)
        push(0,-R,260); pg.mouse.up(); pg.wait_for_timeout(120)
    s=state(pg); assert s['near']==0, s
    rb=pg.locator('#ride').bounding_box(); assert rb and rb['x']>600 and rb['y']<390 and pg.locator('#ride').is_visible()
    pg.locator('#ride').tap(); pg.wait_for_timeout(500)
    s=state(pg); assert s['ride'] and s['phone'] and pg.locator('#ridehud').is_visible(), s
    push(0,-R,1500); s1=state(pg)
    pg.evaluate("document.querySelector('#run').click()"); pg.wait_for_timeout(1500)
    s2=state(pg); pg.screenshot(path=str(OUT/'phone_boost.jpg'),quality=90)
    pg.evaluate("document.querySelector('#run').click()"); pg.wait_for_timeout(80)
    push(-R*.75,-R*.55,650); s3=state(pg); pg.mouse.up(); pg.wait_for_timeout(250)
    assert s1['rv']>4.0 and s2['rv']>8.0 and s2['run'] and abs(s3['heading']-s2['heading'])>.15, (s1,s2,s3)
    pg.locator('#ride').tap(); pg.wait_for_timeout(600)
    s=state(pg); assert s['ride']==False and s['walk'] and s['near']==0 and pg.locator('#ride').is_visible(), s
    assert pg.locator('#ride-txt').text_content()=='骑上电动车'
    print('phone ride OK  rv=%.2f boost=%.2f heading=%.2f->%.2f'%(s1['rv'],s2['rv'],s2['heading'],s3['heading']),flush=True)
    assert not errs, errs[:3]
    ctx.close(); b.close()
print('done')
