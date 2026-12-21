"""新校区体育馆综合体（主馆 + 游泳馆）与北侧人工湖。

依据 2021 鲁班奖航拍、孙一民工作室项目航拍、田超 2019 施工航拍、0016 立面拼图及
BIM 案例参数：主馆地上 4 层 / 29.15m，游泳馆地上 2 层 / 23.65m，钢桁架主跨 92.1m，
直立锁边铝镁锰折板屋面，游泳馆南北两侧斜柱，北侧人工湖。
航拍中两馆东西并排、由白色拱形连廊跨越入口广场，前坪为米黄铺装 + 条形草池 + 树阵。
"""
from architecture import *
from shapely.geometry import Polygon as P, Point, LineString as L, box as rect
import numpy as np

MAIN = rect(-149.6, -387.13, -55.4, -262.78)


def folded(g, n, ylow, yhigh, light='c8cfd2', shade='aebbc1', ribbon='415863'):
    """沿 z 把轮廓切成 n 条斜折板；相邻板镜像成 V 形，板间嵌细长采光带。"""
    x0, z0, x1, z1 = g.bounds
    step = (z1 - z0) / n
    for i in range(n):
        za = z0 + i * step
        zb = za + step
        piece = g.intersection(rect(x0 - 2, za, x1 + 2, zb))
        if piece.is_empty:
            continue
        flip = i % 2

        def h(z):
            f = max(0.0, min(1.0, (z - za) / step))
            return ylow + (yhigh - ylow) * (1 - f if flip else f)

        for t in s.constrained_delaunay_triangles(piece).geoms:
            a, b, d = list(t.exterior.coords)[:3]
            if (b[0] - a[0]) * (d[1] - a[1]) > (b[1] - a[1]) * (d[0] - a[0]):
                d, b = b, d
            tri((a[0], h(a[1]), a[1]), (b[0], h(b[1]), b[1]),
                (d[0], h(d[1]), d[1]), light if not flip else shade)
        # 板中部采光带（航拍里深浅相间的长条）
        zm = (za + zb) / 2
        band = g.intersection(rect(x0 - 2, zm - .48, x1 + 2, zm + .48))
        if not band.is_empty:
            for t in s.constrained_delaunay_triangles(band).geoms:
                tri(*[(x,h(z)+.055,z) for x,z in list(t.exterior.coords)[:3]],ribbon)
        # 分界脊线 + 压边
        edge = L([(x0 - 3, zb), (x1 + 3, zb)])
        seg = g.intersection(edge)
        hy = h(zb)
        for ln in ([seg] if seg.geom_type == 'LineString' else getattr(seg, 'geoms', [])):
            c = list(ln.coords)
            for p, q in zip(c, c[1:]):
                rod((p[0], hy + .06, p[1]), (q[0], hy + .06, q[1]), .16, 'e7ebec')
        # 折板端头封檐（西侧 x 最小处，形成 0016 中的锯齿轮廓）
        tip = g.intersection(L([(x0 - 3, za), (x1 + 3, za)]))
        for ln in ([tip] if tip.geom_type == 'LineString' else getattr(tip, 'geoms', [])):
            c = list(ln.coords)
            if len(c) > 1:
                rod((c[0][0], h(za) + .04, c[0][1]), (c[-1][0], h(za) + .04, c[-1][1]), .13, '9ba5aa')


def main_roof():
    """主馆折板金属屋面：替换原先的弧面网格屋顶。"""
    group('体育馆 · 折板金属屋面')
    folded(MAIN, 12, 24.95, 29.05)
    # 屋檐环梁与东端斜切封边
    x0, z0, x1, z1 = MAIN.bounds
    for z in (z0, z1):
        rod((x0, 24.9, z), (x1, 24.9, z), .42, 'd5d9d9')
    for x in (x0, x1):
        rod((x, 24.9, z0), (x, 24.9, z1), .42, 'd5d9d9')
    # 西侧锯齿端头下方的银灰压檐，遮住与旧主体之间的缝
    for i in range(12):
        za = z0 + (z1 - z0) * i / 12
        zb = za + (z1 - z0) / 12
        quad((x0 - .12, 24.55, za), (x0 - .12, 24.55, zb),
             (x0 - .12, 25.0 if i % 2 == 0 else 29.1, zb),
             (x0 - .12, 25.0 if i % 2 == 0 else 29.1, za), 'b7c0c4')


def pool_roof():
    """游泳馆完整体量：16m 混凝土主体之上罩 23.65m 折板屋盖，并封住背面。"""
    from siteplan import buildings
    poly = None
    for outline_poly, height, name in buildings:
        if name == '游泳馆':
            poly = P(outline_poly)
            break
    if poly is None:
        return
    group('游泳馆 · 折板屋盖')
    folded(poly, 8, 17.0, 23.6, light='cdd3d6', shade='b6c0c6', ribbon='4b626c')
    # 屋盖下的连续玻璃带与斜柱（BIM 资料：游泳馆南北两侧均为斜柱）
    x0, z0, x1, z1 = poly.bounds
    wall(poly.buffer(.42, join_style='mitre'), 16.6, 17.05, '9aa7ad')
    for (a, b) in edges(poly.simplify(.4)):
        d = hypot(b[0] - a[0], b[1] - a[1])
        cnt = max(2, int(d / 7.5))
        for k in range(cnt):
            f = (k + .5) / cnt
            x = a[0] + (b[0] - a[0]) * f
            z = a[1] + (b[1] - a[1]) * f
            rod((x, 16.5, z), (x + .85, 20.4, z + .42), .21, 'd8d5cb')
    group('游泳馆 · 环廊')
    for (a, b) in edges(poly.buffer(1.35, join_style='mitre').simplify(.5)):
        line(a, b, .62, .16, .38, 'd9d2c2')


def gym_north_end():
    """主馆北端（朝人工湖）：银灰竖褶板 + 玻璃基座，替换原先裸露的深色墙。"""
    group('体育馆 · 北端折板端墙')
    z = -387.25
    x0, x1 = -149.6, -55.4
    quad((x0, 7.7, z), (x1, 7.7, z), (x1, 12.6, z), (x0, 12.6, z), '2b4653')
    for i in range(19):
        x = x0 + (x1 - x0) * i / 18
        rod((x, 7.7, z - .06), (x, 12.6, z - .06), .13, '8c9aa0')
    rod((x0, 12.62, z - .08), (x1, 12.62, z - .08), .28, 'd7dbda')
    n = 12
    step = (x1 - x0) / n
    for i in range(n):
        a = x0 + i * step
        b = a + step
        quad((a, 12.85, z), (b, 12.85, z - .58), (b, 24.9, z - .58), (a, 24.9, z),
             'b9c2c6' if i % 2 == 0 else 'ccd2d4')
        rod((a, 12.85, z - .05), (a, 24.9, z - .05), .13, '8f9aa0')
    rod((x0, 24.95, z - .1), (x1, 24.95, z - .1), .32, 'e2e6e5')


def arch_canopy():
    """航拍里最显眼的白色拱形连廊：两道弧肋 + 格栅顶 + 玻璃栏板。"""
    group('体育馆 · 白色拱形连廊')
    A = (-191.5, -309.0)
    B = (-150.5, -287.5)

    def arc(t, side, lift=0.0):
        x = A[0] + (B[0] - A[0]) * t
        z = A[1] + (B[1] - A[1]) * t + side * 2.35
        y = .7 + 7.55 * sin(pi * t) ** 1.15 + lift
        return (x, y, z)

    for side in (-1, 1):
        for i in range(30):
            rod(arc(i / 30, side), arc((i + 1) / 30, side), .58, 'f2f0e8')
            rod(arc(i / 30, side, .62), arc((i + 1) / 30, side, .62), .16, 'dcdcd3')
        # 拱脚混凝土基座
        for t in (0.0, 1.0):
            p = arc(t, side)
            block(p[0], p[2], 2.5, 2.1, .12, 1.15, 'e5e0d3', cap='f2eee2')
    for i in range(30):
        t0, t1 = i / 30, (i + 1) / 30
        quad(arc(t0, -1, .58), arc(t1, -1, .58), arc(t1, 1, .58), arc(t0, 1, .58), 'f5f3eb')
    for i in range(31):
        t = i / 30
        rod(arc(t, -1, .1), arc(t, 1, .1), .12, 'e9e8df')
        if i % 3 == 1:
            rod(arc(t, -1, .7), arc(t, 1, .7), .09, 'cbd1cf')
    # 拱下玻璃栏板与侧向斜撑
    for side in (-1, 1):
        for i in range(12):
            t0, t1 = i / 12, (i + 1) / 12
            p, q = arc(t0, side), arc(t1, side)
            quad((p[0], p[1] + .72, p[2]), (q[0], q[1] + .72, q[2]),
                 (q[0], q[1] + 1.52, q[2]), (p[0], p[1] + 1.52, p[2]), '9db6bb')
    for t in (.16, .5, .84):
        for side in (-1, 1):
            p = arc(t, side)
            rod((p[0] - 1.4, .18, p[2] - .8), (p[0], p[1] - .5, p[2]), .13, 'ecebe3')


def forecourt():
    """两馆南侧入口前坪：米黄铺装、条形草池、树阵（对照鲁班奖航拍）。"""
    group('体育馆 · 入口前坪')
    p = rect(-196, -283, -84, -249)
    top(p, .228, 'e8dcc2')
    for x in np.arange(-194, -84, 3.4):
        top(rect(float(x) - .045, -282.6, float(x) + .045, -249.4), .231, 'd5c8ac')
    for z in np.arange(-281, -249, 3.4):
        top(rect(-195.6, float(z) - .045, -84.4, float(z) + .045), .231, 'd5c8ac')
    # 条形草池
    for x in (-178, -154, -130, -106):
        g = rect(x - 2.1, -277, x + 2.1, -255)
        top(g, .242, '8fae63')
        wall(g.buffer(.24), .19, .47, 'd6cbb2')
        for z in np.arange(-275, -256, 3.1):
            x0, z0 = x + ((-1) ** int((z + 275) / 3.1)) * .7, float(z)
            dots.append([round(x0, 2), round(z0, 2), 7.4 + .8 * sin(z0), 2.3, 0, 0])
    # 前坪灯具与长椅
    for x, z in [(-190, -252), (-160, -252), (-120, -252), (-90, -252)]:
        block(x, z, .18, .18, .23, 4.6, '475054')
        block(x, z, .52, .52, 4.6, 5.3, 'fff0cb')
    for x in (-186, -142, -98):
        block(x, -280, 4.2, .72, .24, .68, 'cdc4b2', cap='e0d7c4')
        block(x, -280.5, 4.2, .12, .68, 1.28, 'b98d60')


def north_lake():
    """北侧人工湖岸线：石砌驳岸、白栏、亲水石阶、垂柳（现有 banks 只覆盖东侧湖岸）。"""
    from siteplan import lake as lakegeom, land, ground
    target = None
    for q in parts(lakegeom):
        b = q.bounds
        if b[0] < -250 and b[1] < -500 and b[3] < -240:
            target = q
            break
    if target is None:
        return
    ring = target.exterior
    group('北侧人工湖 · 石砌驳岸')
    for u in np.arange(0, ring.length, 3.1):
        a = ring.interpolate(float(u))
        b = ring.interpolate(min(ring.length, float(u) + 3.1))
        pa, pb = (a.x, a.y), (b.x, b.y)
        line(pa, pb, 1.28, -.36, .38, 'b9b2a0')
        line(pa, pb, .38, .38, .53, 'ded7c5')
    group('北侧人工湖 · 临水白栏')
    for u in np.arange(0, ring.length, 2.45):
        a = ring.interpolate(float(u))
        b = ring.interpolate(min(ring.length, float(u) + 2.45))
        if not (a.x > -268 and a.y > -545 and a.y < -300):
            continue
        pa, pb = (a.x, a.y), (b.x, b.y)
        dx, dz = pb[0] - pa[0], pb[1] - pa[1]
        ln = hypot(dx, dz)
        if ln < .5:
            continue
        ox, oz = -dz / ln * 1.02, dx / ln * 1.02
        for p in (pa, pb):
            block(p[0] + ox, p[1] + oz, .19, .19, .48, 1.42, 'f1f0e8')
        for y in (.72, 1.22):
            rod((pa[0] + ox, y, pa[1] + oz), (pb[0] + ox, y, pb[1] + oz), .075, 'f4f3ec')
    group('北侧人工湖 · 亲水石阶')
    for k in range(6):
        block(-215 + k * 1.05, -505.5, 1.05, 5.4, .42 - k * .07, .55 - k * .07,
              'ded7c5', cap='e8e1d0')
    block(-212, -504.2, 10.6, 3.2, .53, .62, 'cfc7b3', cap='e7dfcb')
    # 湖岸垂柳与树丛（交给 landscape() 一并写入 area.json）
    for u in np.arange(0, ring.length, 11.5):
        a = ring.interpolate(float(u))
        for off in (7.4, 12.2):
            dx = cos(u * .07) * off
            dz = sin(u * .07) * off
            x, z = a.x + dx, a.y + dz
            if land.contains(Point(x, z)) and ground.contains(Point(x, z)):
                dots.append([round(x, 2), round(z, 2), 7.6 + 1.6 * sin(u * .31),
                             2.9, 2, 0])
    print('north lake ok, shore', round(ring.length, 1))


def gym_complex():
    gym_north_end()
    pool_roof()
    arch_canopy()
    forecourt()
    north_lake()
