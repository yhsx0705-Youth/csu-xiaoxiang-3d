# -*- coding: utf-8 -*-
"""V10 手机模式自动化测试（桌面模拟 + 手机横/竖屏）。"""
from playwright.sync_api import sync_playwright
from pathlib import Path
import json, time
BASE=Path(__file__).resolve().parent.parent
OUT=BASE/'ref'/'mobile_test'; OUT.mkdir(parents=True,exist_ok=True)
URL=(BASE/'潇湘校区-V10漫游.html').as_uri()+'?debug'
def state(pg): return pg.evaluate('window.__v7&&window.__v7()')
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome', headless=True, args=['--enable-unsafe-swiftshader'])
    # ---------- 桌面 ----------
    ctx=b.new_context(viewport=dict(width=1920,height=1080)); pg=ctx.new_page()
    logs=[]; pg.on('console',lambda m: logs.append(m.type+': '+m.text) if m.type in ('error','warning') else None)
    pg.goto(URL,timeout=120000); pg.wait_for_selector('#loading',state='hidden',timeout=120000);pg.locator('#cast-back').click() if pg.locator('#cast').is_visible() else None; pg.wait_for_timeout(800)
    print('desktop loaded', state(pg), 'phoneStart hidden', pg.evaluate("document.querySelector('#phoneStart').hidden"), flush=True)
    pg.screenshot(path=str(OUT/'desk_normal.jpg'),type='jpeg',quality=85)
    pg.locator('#phone').click(); pg.wait_for_timeout(900)
    s0=state(pg); print('after phone', s0, flush=True)
    pg.screenshot(path=str(OUT/'desk_phone.jpg'),type='jpeg',quality=85)
    bb=pg.locator('#stick').bounding_box(); cx=bb['x']+bb['width']/2; cy=bb['y']+bb['height']/2
    def push(ms):
        pg.mouse.move(cx,cy); pg.mouse.down(); pg.mouse.move(cx,cy-44,steps=6); pg.wait_for_timeout(ms)
        pg.mouse.up(); pg.wait_for_timeout(200)
    a=state(pg); push(1500); b1=state(pg)
    import math
    d1=math.hypot(b1['x']-a['x'],b1['z']-a['z']); print('walk 1.5s moved',round(d1,2),'m', b1['stick'], flush=True)
    pg.locator('#run').click(); pg.wait_for_timeout(200); print('run on', state(pg)['run'], flush=True)
    a=state(pg); push(1500); b2=state(pg); d2=math.hypot(b2['x']-a['x'],b2['z']-a['z']); print('run 1.5s moved',round(d2,2),'m', flush=True)
    pg.screenshot(path=str(OUT/'desk_phone_run.jpg'),type='jpeg',quality=85)
    pg.locator('#run').click(); pg.wait_for_timeout(150)
    # 陀螺仪
    pg.locator('#ph-gyro').click(); pg.wait_for_timeout(200)
    def fire(a,bt,g):
        pg.evaluate("([a,b,g])=>{const e=new Event('deviceorientation');Object.defineProperties(e,{alpha:{value:a},beta:{value:b},gamma:{value:g}});window.dispatchEvent(e)}",[a,bt,g])
    fire(0,90,0); pg.wait_for_timeout(80); g0=state(pg); print('gyro start', g0['gyro'], g0['yaw'], g0['pitch'], flush=True)
    marks=[]
    for deg in range(10,361,10):
        fire(deg,90,0); pg.wait_for_timeout(35)
        if deg in (90,180,270,360): marks.append((deg,state(pg)['yaw']))
    print('gyro yaw sweep', marks, flush=True)
    # 俯仰
    p0=state(pg)['pitch']; fire(0,60,0); pg.wait_for_timeout(80); print('gyro pitch tilt', p0, '->', state(pg)['pitch'], flush=True)
    pg.screenshot(path=str(OUT/'desk_phone_gyro.jpg'),type='jpeg',quality=85)
    pg.locator('#ph-exit').click(); pg.wait_for_timeout(700)
    print('after exit', state(pg), 'phoneClass', pg.evaluate("document.body.classList.contains('phone')"), 'loading hidden', pg.evaluate("document.querySelector('#loading').hidden"), flush=True)
    pg.screenshot(path=str(OUT/'desk_after_exit.jpg'),type='jpeg',quality=85)
    print('console errors:', logs[:6], flush=True)
    ctx.close()

    # ---------- 手机横屏 ----------
    ctx=b.new_context(viewport=dict(width=844,height=390),device_scale_factor=3,is_mobile=True,has_touch=True,
        user_agent='Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36')
    pg=ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto(URL,timeout=120000); pg.wait_for_selector('#loading',state='hidden',timeout=120000);pg.locator('#cast-back').click() if pg.locator('#cast').is_visible() else None; pg.wait_for_timeout(700)
    print('mobile landscape loaded', state(pg), 'startVisible', pg.evaluate("!document.querySelector('#phoneStart').hidden"), 'coarse', pg.evaluate("matchMedia('(pointer:coarse)').matches"), flush=True)
    pg.screenshot(path=str(OUT/'m_land_start.jpg'),type='jpeg',quality=85)
    pg.locator('#ps-go').tap(); pg.wait_for_timeout(1600)
    print('mobile landscape after go', state(pg), 'rotate hidden', pg.evaluate("document.querySelector('#ph-rotate').hidden"), flush=True)
    pg.screenshot(path=str(OUT/'m_land_phone.jpg'),type='jpeg',quality=85)
    # 摇杆（鼠标事件模拟拖动）
    bb=pg.locator('#stick').bounding_box(); cx=bb['x']+bb['width']/2; cy=bb['y']+bb['height']/2
    a=state(pg); pg.mouse.move(cx,cy); pg.mouse.down(); pg.mouse.move(cx,cy-38,steps=5); pg.wait_for_timeout(1200); pg.mouse.up(); pg.wait_for_timeout(200)
    b3=state(pg); print('mobile joystick moved', round(math.hypot(b3['x']-a['x'],b3['z']-a['z']),2),'m', flush=True)
    pg.screenshot(path=str(OUT/'m_land_after_walk.jpg'),type='jpeg',quality=85)
    ctx.close()

    # ---------- 手机竖屏 ----------
    ctx=b.new_context(viewport=dict(width=390,height=844),device_scale_factor=3,is_mobile=True,has_touch=True,
        user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1')
    pg=ctx.new_page(); pg.goto(URL,timeout=120000); pg.wait_for_selector('#loading',state='hidden',timeout=120000);pg.locator('#cast-back').click() if pg.locator('#cast').is_visible() else None; pg.wait_for_timeout(700)
    print('mobile portrait startVisible', pg.evaluate("!document.querySelector('#phoneStart').hidden"), flush=True)
    pg.screenshot(path=str(OUT/'m_port_start.jpg'),type='jpeg',quality=85)
    pg.locator('#ps-go').tap(); pg.wait_for_timeout(1500)
    print('portrait after go', state(pg), 'rotate hidden', pg.evaluate("document.querySelector('#ph-rotate').hidden"), flush=True)
    pg.screenshot(path=str(OUT/'m_port_rotate.jpg'),type='jpeg',quality=85)
    pg.locator('#ph-rot-ok').tap(); pg.wait_for_timeout(500)
    pg.screenshot(path=str(OUT/'m_port_phone.jpg'),type='jpeg',quality=85)
    print('errors', errs[:4], flush=True)
    ctx.close(); b.close()
print('done')
