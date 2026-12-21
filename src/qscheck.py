# -*- coding: utf-8 -*-
"""清水路起始区域专项回归：新起点、跨清水路、禁行边界、撞飞趣味效果、glb 资源。
用法: python src/qscheck.py
"""
from playwright.sync_api import sync_playwright
from pathlib import Path
import json,struct
BASE=Path(__file__).resolve().parent.parent
OUT=BASE/'ref'/'qingshui';OUT.mkdir(parents=True,exist_ok=True)
URL=(BASE/'潇湘校区-V10漫游.html').as_uri()+'?debug'
def g(pg):return pg.evaluate('window.__game()')
def cmd(pg,c,v=None):return pg.evaluate('(a)=>window.__gameCmd(a[0],a[1])',[c,v])

# ---- 静态检查：glb 里的清水路几何与天桥贴图 ----
data=(BASE/'campus.glb').read_bytes()
assert data[:4]==b'glTF'
off=12;chunks={}
while off<len(data):
    ln,typ=struct.unpack_from('<II',data,off);off+=8
    chunks[typ]=data[off:off+ln];off+=ln
doc=json.loads(chunks[0x4E4F534A].decode('utf8'))
nodes=[n.get('name','') for n in doc['nodes']]
imgs=[i.get('name','') for i in doc.get('images',[])]
assert any('清水路' in n for n in nodes),'缺清水路几何'
assert any('过街天桥立面' in n for n in nodes),'缺天桥立面'
assert 'qsbridge' in imgs,'缺天桥贴图'
print('glb OK  清水路节点 %d  天桥立面 %d  贴图 %s'%(
    sum('清水路' in n for n in nodes),sum('过街天桥立面' in n for n in nodes),imgs),flush=True)

with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 ctx=b.new_context(viewport=dict(width=1600,height=900));pg=ctx.new_page();errs=[]
 pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)[:400]))
 pg.on('console',lambda m:errs.append('CON '+m.text[:300]) if m.type=='error' else None)
 pg.goto(URL,timeout=120000);pg.wait_for_selector('#loading',state='hidden',timeout=120000);pg.locator('#cast-back').click() if pg.locator('#cast').is_visible() else None;pg.wait_for_timeout(600)
 pg.locator('#game').click();pg.wait_for_selector('#gs-skip.show',timeout=20000);pg.locator('#gs-skip').click()
 pg.wait_for_timeout(800)
 # ---- 起点：清水路南校区侧 ----
 s=g(pg);print('start',s['phase'],'s=',s['s'],'stop=',s['stop'],'npc=',s['npc'],flush=True)
 assert s['phase']=='red' and 170<s['s']<176 and -9<s['stop']<-5 and s['npc']==6,s
 pg.screenshot(path=str(OUT/'qs_check_red.jpg'),quality=92)
 # ---- 绿灯后跨过整条清水路 ----
 cmd(pg,'green');cmd(pg,'crossroad');pg.wait_for_timeout(360)
 s=g(pg);print('crossroad',s['phase'],'s=',s['s'],'off=',s['off'],flush=True)
 assert s['phase']=='ride' and s['s']>213 and s['reason']=='' and s['crashKind']=='',s
 pg.screenshot(path=str(OUT/'qs_check_crossroad.jpg'),quality=92)
 # ---- 与同行车辆相撞 → 撞飞 + 翻车结算 ----
 cmd(pg,'hitbike');pg.wait_for_timeout(300)
 s=g(pg);print('fly',s['phase'],s['crashKind'],'flying=',s['flying'],'stars=',s['stars'],s['toast'],flush=True)
 assert s['phase']=='crash' and s['crashKind']=='bike' and s['flying']>=1 and s['stars'],s
 assert '请不要攻击同学' in s['toast'],s
 pg.screenshot(path=str(OUT/'qs_check_fly.jpg'),quality=92)
 pg.wait_for_timeout(1600)
 s=g(pg);assert s['phase']=='over' and s['reason']=='crash' and s['crashKind']=='bike',s
 assert pg.locator('#gr-tag').inner_text()=='COLLISION · LINK LOST'
 print('fly crash OK',flush=True)
 # ---- 越界禁行 ----
 pg.locator('#gr-retry').click();pg.wait_for_timeout(650)
 cmd(pg,'green');pg.wait_for_timeout(220)
 cmd(pg,'nogo');pg.wait_for_timeout(420)
 s=g(pg);print('nogo',s['phase'],s['reason'],s['tag'],s['title'],flush=True)
 assert s['phase']=='over' and s['reason']=='nogo',s
 assert pg.locator('#gr-tag').inner_text()=='RESTRICTED AREA'
 assert pg.locator('#gr-title').inner_text()=='禁行区域 · 任务终止'
 pg.screenshot(path=str(OUT/'qs_check_nogo.jpg'),quality=92)
 print('nogo OK',flush=True)
 assert not errs,errs[:5]
 ctx.close();b.close()
print('done')
