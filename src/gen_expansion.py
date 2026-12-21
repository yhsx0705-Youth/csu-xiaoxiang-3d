"""
从本地实测 OSM/高德对齐数据（video2/data/csu_3d_scene.json + csu_osm.json）
与岳麓山北西补充矢量（src/yuelushan_osm.json）生成 1:1 真实比例扩展包：
- 完整覆盖：潇湘校区 + 麓南校区 + 后湖片区 + 岳麓山校区（校本部全境） + 麓山南路全段（左家垅—牌楼—阜埠河—天马/湖大南校）
- 严格对 campus.glb 已有建筑去重，零重影 Z-fighting；
- 为每栋建筑赋予真实建筑风貌分类 k：
    0 = 民国/苏式历史红砖坡屋顶（和平楼/民主楼/一二三办/本部图书馆/采矿楼/冶金馆/云麓山庄/后湖艺术馆）
    1 = 现代高校教学科研玻璃幕墙（科教楼/逸夫楼/国际报告厅/理学楼/化学楼/计算机楼/湖大院楼）
    2 = 学生宿舍阳台公寓（升华/德智/天马/本部学生1-15舍/研究生公寓/桃花公寓）
    3 = 麓山南路商业街与食堂骑楼（麓山南路沿街商铺/中南MALL/饮食文化城/各食堂）
    4 = 常规校园/社区建筑
- 同时导出实测运动场/田径场多边形（pitches）、岳麓山校区真边界（zones.yuelushan）与精确校门/地铁/地标点。
"""
import json, math, random
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
V2_PATH = Path(r"D:\Users\AI_Workspace\Video_Editing\video2\data\csu_3d_scene.json")
OSM_MAIN = Path(r"D:\Users\AI_Workspace\Video_Editing\video2\data\csu_osm.json")
OSM_YLS = ROOT / "src" / "yuelushan_osm.json"
AREA_PATH = ROOT / "src" / "area.json"
OUT_PATH = ROOT / "src" / "expansion_data.json"

COS_LAT = math.cos(math.radians(28.16015))

def v2_to_csu(x, z):
    lon = x / (111320.0 * COS_LAT) + 112.9365
    lat = 28.16015 - z / 111320.0
    return [round((lon - 112.932) * 98170.0, 1), round((28.155 - lat) * 110820.0, 1)]

def ll_to_csu(lon, lat):
    return [round((lon - 112.932) * 98170.0, 1), round((28.155 - lat) * 110820.0, 1)]

def point_in_poly(x, z, poly):
    inside = False
    n = len(poly)
    j = n - 1
    for i in range(n):
        a, b = poly[i]
        u, v = poly[j]
        if (b > z) != (v > z) and x < a + (u - a) * (z - b) / (v - b):
            inside = not inside
        j = i
    return inside

def poly_area(pts):
    a = 0.0
    n = len(pts)
    for i in range(n):
        x1, y1 = pts[i]
        x2, y2 = pts[(i + 1) % n]
        a += x1 * y2 - x2 * y1
    return abs(a) * 0.5

def poly_bbox(pts):
    xs = [p[0] for p in pts]
    zs = [p[1] for p in pts]
    return min(xs), max(xs), min(zs), max(zs)

def simplify_ring(pts, min_dist=1.0):
    if len(pts) < 3:
        return pts
    out = [pts[0]]
    for p in pts[1:]:
        if math.hypot(p[0] - out[-1][0], p[1] - out[-1][1]) >= min_dist:
            out.append(p)
    if len(out) > 2 and math.hypot(out[0][0] - out[-1][0], out[0][1] - out[-1][1]) < min_dist:
        out.pop()
    return out

def dist_to_poly_edges(x, z, poly):
    best = 1e9
    n = len(poly)
    for i in range(n):
        x1, z1 = poly[i]
        x2, z2 = poly[(i + 1) % n]
        dx, dz = x2 - x1, z2 - z1
        L2 = dx * dx + dz * dz
        t = max(0.0, min(1.0, ((x - x1) * dx + (z - z1) * dz) / L2)) if L2 > 1e-6 else 0.0
        d = math.hypot(x - x1 - t * dx, z - z1 - t * dz)
        if d < best:
            best = d
    return best

def seg_dist(px, pz, x1, z1, x2, z2):
    dx, dz = x2 - x1, z2 - z1
    L2 = dx * dx + dz * dz
    t = max(0.0, min(1.0, ((px - x1) * dx + (pz - z1) * dz) / L2)) if L2 > 1e-6 else 0.0
    return math.hypot(px - x1 - t * dx, pz - z1 - t * dz)

# 拓展后 1:1 大地图范围（2.90 km × 3.40 km）：潇湘 + 麓南 + 后湖 + 岳麓山校区全境 + 麓山南路走廊
X_MIN, X_MAX = -1380.0, 1520.0
Z_MIN, Z_MAX = -2680.0, 720.0

def classify_building(name, ztag, h, cx, cz, near_lushan, idx):
    """
    返回 (style_tint s: 0..5, arch_kind k: 0..4, roof_pitched: 0|1)
    k=0: 历史红砖/苏式经典楼（坡屋顶）
    k=1: 现代高校教学/科研玻璃楼
    k=2: 学生宿舍合院阳台楼
    k=3: 麓山南路商业骑楼/食堂
    k=4: 常规石材楼
    """
    nm = name or ""
    # 1) 标志性历史建筑与坡屋顶楼群
    heritage_keys = ("和平楼", "民主楼", "一办", "二办", "三办", "采矿", "冶金", "特冶", "力学", "本部图书馆",
                     "云麓山庄", "生物楼", "出版社", "甘棠", "和平村", "职工医院", "老年活动")
    if any(k in nm for k in heritage_keys):
        tint = 3 if any(k in nm for k in ("和平楼", "民主楼", "采矿", "冶金", "一办", "二办", "云麓", "力学")) else 0
        return tint, 0, 1

    # 2) 商业街、食堂、MALL 与麓山南路沿街商铺（二食堂/升华餐饮楼实拍为现代通透玻璃幕墙大楼，归入 k=1 现代风！）
    if "二食堂" in nm:
        return 4, 1, 0
    commercial_keys = ("食堂", "饮食", "商业街", "MALL", "超市", "酒店", "餐厅", "咖啡", "药房", "银行")
    if any(k in nm for k in commercial_keys) or (near_lushan and h <= 22.0 and ztag != "lunan"):
        tint = 3 if ("食堂" in nm or "商业" in nm or "饮食" in nm) else [0, 4, 3, 5][idx % 4]
        return tint, 3, (1 if h <= 12.0 else 0)

    # 3) 现代教学科研楼
    academic_keys = ("科教", "逸夫", "报告厅", "升华北", "升华南", "计算机", "理学", "化学", "物理",
                     "数学", "教学", "实验", "学院", "研究院", "图书馆", "管理", "机械", "机电", "办公")
    if any(k in nm for k in academic_keys):
        tint = [2, 1, 4, 0][idx % 4]
        return tint, 1, 0

    # 4) 学生公寓宿舍（合院阳台立面）
    dorm_keys = ("公寓", "舍", "升华", "德智", "天马", "栋", "桃花", "高坪", "高家坪", "建设新村", "胜利村", "静宜园")
    if any(k in nm for k in dorm_keys) or ztag == "lunan" or (nm.isdigit() and h >= 14):
        tint = [0, 4, 1, 5][idx % 4]
        return tint, 2, 0

    # 5) 后湖艺术园低层临湖红砖/象牙白艺术馆（配斜坡顶）
    if ztag == "houhu" and h <= 14.5:
        return (3 if idx % 2 == 0 else 4), 0, 1

    # 6) 岳麓山校区内部未命名教学/科研/生活楼
    if ztag == "yuelushan":
        if h <= 18.0 and idx % 3 == 0:
            return 3, 0, 1
        return [0, 1, 4, 2][idx % 4], (1 if h >= 22 else 2), 0

    return [1, 2, 4, 5][idx % 4], 4, 0


def main():
    v2 = json.loads(V2_PATH.read_text(encoding="utf8"))
    area = json.loads(AREA_PATH.read_text(encoding="utf8"))
    osm_main = json.loads(OSM_MAIN.read_text(encoding="utf8"))
    osm_yls = json.loads(OSM_YLS.read_text(encoding="utf8")) if OSM_YLS.exists() else {"elements": []}

    xx_site = area["site"]
    xx_bbox = poly_bbox(xx_site)
    az_poly = area["zone"]

    def in_xiaoxiang(x, z, margin=0.0):
        if x < xx_bbox[0] - margin or x > xx_bbox[1] + margin or z < xx_bbox[2] - margin or z > xx_bbox[3] + margin:
            return False
        ins = point_in_poly(x, z, xx_site)
        if margin == 0.0:
            return ins
        if margin > 0:
            return ins or dist_to_poly_edges(x, z, xx_site) < margin
        return ins and dist_to_poly_edges(x, z, xx_site) > abs(margin)

    # 0. 解析本地 csu_osm.json 中的岳麓山校区真边界 & 麓山南路中心线
    main_nodes = {e["id"]: (e["lon"], e["lat"]) for e in osm_main["elements"] if e["type"] == "node"}
    yls_zone = None
    hnu_zone = None
    lushan_segs = []
    pitches = []

    for e in osm_main["elements"]:
        if e["type"] != "way":
            continue
        tags = e.get("tags", {})
        nm = tags.get("name", "")
        pts = [ll_to_csu(*main_nodes[nid]) for nid in e.get("nodes", []) if nid in main_nodes]
        if len(pts) < 2:
            continue
        if nm == "中南大学（岳麓山校区）" and len(pts) > 20:
            yls_zone = simplify_ring(pts, 4.0)
        elif nm == "湖南大学(主校区)" and len(pts) > 20:
            hnu_zone = simplify_ring(pts, 8.0)
        if "highway" in tags and "麓山南" in nm:
            for i in range(len(pts) - 1):
                lushan_segs.append((pts[i][0], pts[i][1], pts[i+1][0], pts[i+1][1]))

    # 1. 区域轮廓（麓南、后湖、潇湘、岳麓山校区）
    zones = {}
    for k in ("lunan", "houhu", "xiaoxiang"):
        zones[k] = simplify_ring([v2_to_csu(x, z) for x, z in v2["zones"][k]], 2.5)
    if yls_zone:
        zones["yuelushan"] = yls_zone
    else:
        zones["yuelushan"] = [[-1360, -1380], [-280, -1380], [-280, -2640], [-1360, -2640]]

    yls_bbox = poly_bbox(zones["yuelushan"])
    def in_yuelushan(x, z):
        return yls_bbox[0] <= x <= yls_bbox[1] and yls_bbox[2] <= z <= yls_bbox[3] and point_in_poly(x, z, zones["yuelushan"])

    def near_lushan_road(x, z, thresh=48.0):
        for x1, z1, x2, z2 in lushan_segs:
            if x < min(x1, x2) - thresh or x > max(x1, x2) + thresh or z < min(z1, z2) - thresh or z > max(z1, z2) + thresh:
                continue
            if seg_dist(x, z, x1, z1, x2, z2) < thresh:
                return True
        return False

    # 已有 campus.glb 建筑网格加速（严格去重，绝不与 campus.glb 重影）
    v10_blocks = [b[0] for b in area.get("blocks", [])]
    v10_boxes = [poly_bbox(p) for p in v10_blocks]
    v10_grid = {}
    for bi, bb in enumerate(v10_boxes):
        for gx in range(int((bb[0] - 4) // 30), int((bb[1] + 4) // 30) + 1):
            for gz in range(int((bb[2] - 4) // 30), int((bb[3] + 4) // 30) + 1):
                v10_grid.setdefault((gx, gz), []).append(bi)

    def hits_v10_block(x, z, pad=2.5):
        for bi in v10_grid.get((int(x // 30), int(z // 30)), ()):
            bb = v10_boxes[bi]
            if bb[0] - pad <= x <= bb[1] + pad and bb[2] - pad <= z <= bb[3] + pad:
                if point_in_poly(x, z, v10_blocks[bi]) or dist_to_poly_edges(x, z, v10_blocks[bi]) < pad:
                    return True
        return False

    # 2. 水体（后湖、中南海、荷花池、观云池等，跳过潇湘内部玉带湖）
    waters = []
    for w in v2["waters"]:
        pts = simplify_ring([v2_to_csu(x, z) for x, z in w["pts"]], 1.8)
        if len(pts) < 4:
            continue
        cx = sum(p[0] for p in pts) / len(pts)
        cz = sum(p[1] for p in pts) / len(pts)
        if not (X_MIN - 40 <= cx <= X_MAX + 40 and Z_MIN - 40 <= cz <= Z_MAX + 40):
            continue
        if in_xiaoxiang(cx, cz, 8.0):
            continue
        if poly_area(pts) < 200:
            continue
        in_az = any(point_in_poly(px, pz, az_poly) for px, pz in pts)
        waters.append({"n": w.get("name") or "湖泊", "p": pts, "z": 1 if in_az else 0})

    water_bboxes = [poly_bbox(w["p"]) for w in waters]
    def in_exp_water(x, z):
        for w, bb in zip(waters, water_bboxes):
            if bb[0] <= x <= bb[1] and bb[2] <= z <= bb[3] and point_in_poly(x, z, w["p"]):
                return True
        return False

    # 3. 建筑合集：合并 v2（精确高度与中庭洞）+ yuelushan_osm.json（补全北西半个岳麓山校区与麓山南路北段！）
    buildings = []
    b_grid = {}
    b_boxes = []
    zone_code = {"lunan": "l", "houhu": "h", "yuelushan": "y", "other": "o"}

    def register_building_grid(bi, bb):
        for gx in range(int((bb[0] - 4) // 25), int((bb[1] + 4) // 25) + 1):
            for gz in range(int((bb[2] - 4) // 25), int((bb[3] + 4) // 25) + 1):
                b_grid.setdefault((gx, gz), []).append(bi)

    def hits_existing_building(x, z, pad=1.5):
        for bi in b_grid.get((int(x // 25), int(z // 25)), ()):
            bb = b_boxes[bi]
            if bb[0] - pad <= x <= bb[1] + pad and bb[2] - pad <= z <= bb[3] + pad:
                if point_in_poly(x, z, buildings[bi]["p"]) or dist_to_poly_edges(x, z, buildings[bi]["p"]) < pad:
                    return True
        return False

    # 3A. 来自 v2 的实测建筑（全部保留到新边界 Z_MIN=-2680, X_MIN=-1380）
    for idx, b in enumerate(v2["buildings"]):
        ztag = b["z"]
        if ztag == "xiaoxiang":
            continue
        pts = simplify_ring([v2_to_csu(x, z) for x, z in b["p"]], 1.0)
        if len(pts) < 3 or poly_area(pts) < 14:
            continue
        cx = sum(p[0] for p in pts) / len(pts)
        cz = sum(p[1] for p in pts) / len(pts)
        if not (X_MIN <= cx <= X_MAX and Z_MIN <= cz <= Z_MAX):
            continue
        if in_xiaoxiang(cx, cz, 4.0):
            continue
        if hits_v10_block(cx, cz, 1.5) or any(hits_v10_block(px, pz, 0.5) for px, pz in pts[::max(1, len(pts)//4)]):
            continue
        if -380 <= cx <= -250 and -520 <= cz <= -420:
            continue
        if in_exp_water(cx, cz):
            continue
        # 跳过中南大学牌楼（改由精细手工程序化牌坊地标呈现）
        name = b.get("n", "")
        if "牌楼" in name:
            continue
        if ztag == "other" and in_yuelushan(cx, cz):
            ztag = "yuelushan"

        holes = []
        for hring in b.get("holes", []):
            hp = simplify_ring([v2_to_csu(x, z) for x, z in hring], 1.0)
            if len(hp) >= 3 and poly_area(hp) >= 12:
                holes.append(hp)

        h = round(float(b["h"]), 1)
        # 修正部分过高估算的历史建筑高度使其更贴合真实视觉比例
        if any(k in name for k in ("和平楼", "民主楼", "一办", "二办", "三办", "云麓山庄")):
            h = min(h, 19.5)
        elif "本部图书馆" in name:
            h = min(h, 24.0)

        near_ls = near_lushan_road(cx, cz, 52.0)
        st, ak, pitched = classify_building(name, ztag, h, cx, cz, near_ls, idx)

        rec = {"z": zone_code.get(ztag, "o"), "h": h, "s": st, "k": ak, "p": pts}
        if pitched:
            rec["r"] = 1
        if name:
            rec["n"] = name
        if holes:
            rec["o"] = holes
        bi = len(buildings)
        buildings.append(rec)
        bb = poly_bbox(pts)
        b_boxes.append(bb)
        register_building_grid(bi, bb)

    # 3B. 补充来自 yuelushan_osm.json 的岳麓山校区中北段 & 麓山南路北段建筑（严格去重！）
    yls_nodes = {e["id"]: (e["lon"], e["lat"]) for e in osm_yls.get("elements", []) if e["type"] == "node"}
    added_yls_b = 0
    for idx, e in enumerate(osm_yls.get("elements", [])):
        if e["type"] != "way":
            continue
        tags = e.get("tags", {})
        pts = simplify_ring([ll_to_csu(*yls_nodes[nid]) for nid in e.get("nodes", []) if nid in yls_nodes], 1.0)
        if len(pts) < 3:
            continue
        cx = sum(p[0] for p in pts) / len(pts)
        cz = sum(p[1] for p in pts) / len(pts)
        if not (X_MIN <= cx <= X_MAX and Z_MIN <= cz <= Z_MAX):
            continue

        # 提取实测运动场/田径场
        if tags.get("leisure") in ("pitch", "track", "stadium") and poly_area(pts) >= 300:
            pitches.append({"n": tags.get("name", ""), "t": tags.get("leisure"), "p": pts})
            continue

        if "building" not in tags:
            continue
        if poly_area(pts) < 16 or in_xiaoxiang(cx, cz, 4.0) or in_exp_water(cx, cz):
            continue
        if hits_v10_block(cx, cz, 1.5) or hits_existing_building(cx, cz, 2.0):
            continue

        name = tags.get("name", "")
        if "牌楼" in name:
            continue
        # 从 OSM building:levels / height 推导精确建筑层高
        h = 16.5
        if "height" in tags:
            try:
                h = float(str(tags["height"]).replace("m", "").strip())
            except ValueError:
                pass
        elif "building:levels" in tags:
            try:
                h = max(6.0, float(tags["building:levels"]) * 3.4)
            except ValueError:
                pass
        else:
            area_m2 = poly_area(pts)
            if any(k in name for k in ("商业街", "食堂", "饮食", "MALL", "医院")):
                h = 12.5
            elif any(k in name for k in ("云麓", "三办", "和平村")):
                h = 15.5
            elif any(k in name for k in ("公寓", "舍", "研究生", "桃花")):
                h = 20.5 if area_m2 > 600 else 17.0
            else:
                h = 15.0 + (idx % 4) * 3.2
        h = round(min(36.0, max(6.5, h)), 1)

        ztag = "yuelushan" if in_yuelushan(cx, cz) else "other"
        near_ls = near_lushan_road(cx, cz, 52.0)
        st, ak, pitched = classify_building(name, ztag, h, cx, cz, near_ls, idx + 5000)

        rec = {"z": zone_code.get(ztag, "o"), "h": h, "s": st, "k": ak, "p": pts}
        if pitched:
            rec["r"] = 1
        if name:
            rec["n"] = name
        bi = len(buildings)
        buildings.append(rec)
        bb = poly_bbox(pts)
        b_boxes.append(bb)
        register_building_grid(bi, bb)
        added_yls_b += 1

    # 也从 osm_main 收集岳麓山/麓南的实测运动场
    for e in osm_main["elements"]:
        if e["type"] != "way":
            continue
        tags = e.get("tags", {})
        if tags.get("leisure") not in ("pitch", "track", "stadium"):
            continue
        pts = simplify_ring([ll_to_csu(*main_nodes[nid]) for nid in e.get("nodes", []) if nid in main_nodes], 1.5)
        if len(pts) < 4 or poly_area(pts) < 350:
            continue
        cx = sum(p[0] for p in pts) / len(pts)
        cz = sum(p[1] for p in pts) / len(pts)
        if not (X_MIN <= cx <= X_MAX and Z_MIN <= cz <= Z_MAX) or in_xiaoxiang(cx, cz, 5.0):
            continue
        if any(math.hypot(cx - sum(q[0] for q in p["p"])/len(p["p"]), cz - sum(q[1] for q in p["p"])/len(p["p"])) < 25 for p in pitches):
            continue
        pitches.append({"n": tags.get("name", ""), "t": tags.get("leisure"), "p": pts})

    # 4. 道路：合并 v2 道路 + yuelushan_osm.json 北西补充道路（含完整麓山南路北段与校本部内部路网）
    width_map = {"primary": 13.5, "secondary": 10.8, "tertiary": 8.8, "local": 6.6, "campus": 5.2}
    osm_hw_map = {
        "trunk": "primary", "primary": "primary", "secondary": "secondary",
        "tertiary": "tertiary", "unclassified": "local", "residential": "local",
        "service": "campus", "footway": "campus", "pedestrian": "campus", "path": "campus"
    }
    roads = []
    seen_rd = set()

    def push_road_poly(raw_pts, rtype):
        cur = []
        for pt in raw_pts:
            x, z = pt[0], pt[1]
            ok = (X_MIN - 40 <= x <= X_MAX + 40 and Z_MIN - 40 <= z <= Z_MAX + 40) and (not in_xiaoxiang(x, z, -10.0))
            if ok:
                if not cur or math.hypot(x - cur[-1][0], z - cur[-1][1]) >= 1.8:
                    cur.append(pt)
            else:
                if len(cur) >= 2:
                    key = (round(cur[0][0]/8), round(cur[0][1]/8), round(cur[-1][0]/8), round(cur[-1][1]/8))
                    if key not in seen_rd:
                        seen_rd.add(key)
                        roads.append({"t": rtype, "w": width_map.get(rtype, 6.2), "p": cur})
                cur = []
        if len(cur) >= 2:
            key = (round(cur[0][0]/8), round(cur[0][1]/8), round(cur[-1][0]/8), round(cur[-1][1]/8))
            if key not in seen_rd:
                seen_rd.add(key)
                roads.append({"t": rtype, "w": width_map.get(rtype, 6.2), "p": cur})

    for r in v2["roads"]:
        raw_pts = [v2_to_csu(x, z) for x, z in r["p"]]
        if len(raw_pts) >= 2:
            push_road_poly(raw_pts, r["t"])

    for e in osm_yls.get("elements", []):
        if e["type"] != "way":
            continue
        hw = e.get("tags", {}).get("highway")
        if hw not in osm_hw_map:
            continue
        raw_pts = [ll_to_csu(*yls_nodes[nid]) for nid in e.get("nodes", []) if nid in yls_nodes]
        if len(raw_pts) >= 2:
            push_road_poly(raw_pts, osm_hw_map[hw])

    # 也把 osm_main 里超出 v2 裁剪线的麓山南路主干道段补齐（直通天马/湖大南门！）
    for e in osm_main["elements"]:
        if e["type"] != "way":
            continue
        tags = e.get("tags", {})
        if tags.get("highway") in ("primary", "secondary", "tertiary") and ("麓山南" in tags.get("name", "") or "阜埠河" in tags.get("name", "")):
            raw_pts = [ll_to_csu(*main_nodes[nid]) for nid in e.get("nodes", []) if nid in main_nodes]
            if len(raw_pts) >= 2:
                push_road_poly(raw_pts, osm_hw_map.get(tags["highway"], "secondary"))

    # 5. 道路段网格加速（防树长在马路中间）
    r_grid = {}
    r_segs = []
    for rd in roads:
        hw = rd["w"] * 0.5 + 2.2
        pts = rd["p"]
        for i in range(len(pts) - 1):
            x1, z1 = pts[i]; x2, z2 = pts[i + 1]
            si = len(r_segs)
            r_segs.append((x1, z1, x2, z2, hw))
            for gx in range(int((min(x1, x2) - hw) // 30), int((max(x1, x2) + hw) // 30) + 1):
                for gz in range(int((min(z1, z2) - hw) // 30), int((max(z1, z2) + hw) // 30) + 1):
                    r_grid.setdefault((gx, gz), []).append(si)

    def hits_road(x, z):
        for si in r_grid.get((int(x // 30), int(z // 30)), ()):
            x1, z1, x2, z2, hw = r_segs[si]
            if x < min(x1, x2) - hw or x > max(x1, x2) + hw or z < min(z1, z2) - hw or z > max(z1, z2) + hw:
                continue
            if seg_dist(x, z, x1, z1, x2, z2) < hw:
                return True
        return False

    def hits_pitch(x, z):
        for p in pitches:
            bb = poly_bbox(p["p"])
            if bb[0] <= x <= bb[1] and bb[2] <= z <= bb[3] and point_in_poly(x, z, p["p"]):
                return True
        return False

    # 6. 行道树与岳麓山/后湖/麓南林木（上限 1850 棵，合批 InstancedMesh 零额外 Draw Call）
    rng = random.Random(202612)
    trees = []
    placed = set()
    def try_tree(x, z, street=False, yls_camphor=False):
        if len(trees) >= 1850:
            return
        if not (X_MIN + 20 <= x <= X_MAX - 20 and Z_MIN + 20 <= z <= Z_MAX - 20):
            return
        if in_xiaoxiang(x, z, 5.0):
            return
        key = (round(x / 10), round(z / 10))
        if key in placed:
            return
        if in_exp_water(x, z) or hits_road(x, z) or hits_existing_building(x, z, 3.0) or hits_v10_block(x, z, 3.0) or hits_pitch(x, z):
            return
        placed.add(key)
        tall = rng.random() < (.28 if yls_camphor else .22 if street else .14)
        h = rng.uniform(9.2, 13.8) if yls_camphor else (rng.uniform(7.5, 11.0) if street else rng.uniform(5.8, 12.2))
        if tall:
            h *= 1.2
        r = h * (rng.uniform(.22, .30) if tall else rng.uniform(.35, .48))
        # 岳麓山古樟偏深翠绿（k in 0,2,4）
        color_k = rng.choice([0, 2, 4, 0, 2, 1]) if yls_camphor else rng.randrange(6)
        trees.append([round(x, 1), round(z, 1), round(h, 1), round(r, 1), color_k, int(tall)])

    # 6A. 主干道两侧行道树（重点加密麓山南路梧桐林荫与靳江路/清水路）
    for rd in roads:
        if rd["t"] not in ("primary", "secondary", "tertiary"):
            continue
        off = rd["w"] * 0.5 + 3.4
        pts = rd["p"]
        for i in range(len(pts) - 1):
            x1, z1 = pts[i]; x2, z2 = pts[i + 1]
            d = math.hypot(x2 - x1, z2 - z1)
            if d < 12:
                continue
            nx, nz = -(z2 - z1) / d, (x2 - x1) / d
            steps = max(1, int(d // 15))
            for s_i in range(steps):
                t = (s_i + 0.5) / steps
                bx, bz = x1 + (x2 - x1) * t, z1 + (z2 - z1) * t
                for side in (-1, 1):
                    try_tree(bx + nx * off * side, bz + nz * off * side, True, in_yuelushan(bx, bz))

    # 6B. 后湖与观云池环湖树
    for w in waters:
        pts = w["p"]
        for i in range(len(pts)):
            x1, z1 = pts[i]; x2, z2 = pts[(i + 1) % len(pts)]
            d = math.hypot(x2 - x1, z2 - z1)
            if d < 6:
                continue
            nx, nz = -(z2 - z1) / d, (x2 - x1) / d
            cnt = max(1, int(d // 14))
            for k in range(cnt):
                t = (k + 0.5) / cnt
                bx, bz = x1 + (x2 - x1) * t, z1 + (z2 - z1) * t
                for side in (-1, 1):
                    tx, tz = bx + nx * 6.5 * side, bz + nz * 6.5 * side
                    if not in_exp_water(tx, tz):
                        try_tree(tx, tz, False, False)

    # 6C. 岳麓山校区古樟与麓南/后湖园景树
    for _ in range(5500):
        if len(trees) >= 1800:
            break
        x = rng.uniform(X_MIN + 40, X_MAX - 40)
        z = rng.uniform(Z_MIN + 40, -10)
        if in_yuelushan(x, z):
            try_tree(x, z, False, True)
        elif point_in_poly(x, z, zones["lunan"]) or point_in_poly(x, z, zones["houhu"]) or z < -1300:
            try_tree(x, z, False, False)

    # 7. 跨校区与岳麓山校区/麓山南路精确地标（按实测坐标校验清障！）
    def find_clear(x, z):
        for r in (0, 4, 8, 14, 22, 32):
            for k in range(1 if r == 0 else 16):
                a = k * math.pi / 8
                tx, tz = round(x + r * math.cos(a), 1), round(z + r * math.sin(a), 1)
                if not in_exp_water(tx, tz) and not hits_existing_building(tx, tz, 2.0) and not hits_v10_block(tx, tz, 2.0):
                    return tx, tz
        return round(x, 1), round(z, 1)

    raw_places = [
        # 原 12 处扩展地标（保持前 12 位索引不变，确保原有剧情/快捷按钮 100% 兼容！）
        ["麓南校区 · 升华学生公寓", -180, -720, 24, [-160, 120, 190], [-148, -640, -180, -720, .14], "麓南", "原南校区升华学生公寓群（1–32 栋），合院阳台布局，穿过清水路即可直达潇湘校区体育区与教学区。"],
        ["麓南 · 中南大学二食堂", -214, -824, 20, [-95, 65, 110], [-185, -780, -214, -824, .14], "麓南", "升华公寓核心人气食堂，楼体宽阔，早中晚干饭高峰期车流人流如织。"],
        ["麓南 · 中南大学七食堂", 21, -810, 20, [95, 65, 110], [48, -768, 21, -810, .14], "麓南", "升华公寓东侧主力食堂，紧邻七/八食堂生活区与中轴南向通往后湖路的通道。"],
        ["麓南 · 中南海", -295, -913, 2, [-75, 48, 85], [-260, -885, -295, -913, .06], "麓南", "麓南校区内的静谧校湖，被升华学生公寓与林荫道环绕，是饭后散步的好去处。"],
        ["麓南 · 荷花池", 18, -1149, 2, [95, 58, 95], [72, -1112, 18, -1149, .06], "麓南", "麓南校区北侧大水景荷花池，往北连接麓山南路与岳麓山校本部。"],
        ["后湖 · 主湖区与环湖步道", 603, -990, 2, [-260, 165, 290], [600, -540, 600, -920, .06], "后湖", "面积达 865 m × 845 m 的后湖国际艺术园主湖面，湖光开阔，南跨靳江路即达潇湘校区。"],
        ["后湖国际艺术园 · 南岸", 615, -555, 14, [-120, 72, 130], [615, -510, 615, -620, .08], "后湖", "后湖艺术园南侧文创街区与临湖步道，红砖画室、咖啡馆与艺术展馆沿湖展开。"],
        ["后湖 · 德智园与德智食堂", 258, -1285, 24, [-110, 75, 120], [185, -1255, 258, -1285, .14], "后湖", "后湖西侧高密度学生生活区，经后湖路向南骑行可直通潇湘校区。"],
        ["后湖 · 天马学生公寓与食堂", 818, -1553, 22, [130, 88, 140], [770, -1480, 818, -1553, .14], "后湖", "后湖北岸天马生活区与一/二食堂，紧邻阜埠河地铁 3/4 号线换乘枢纽。"],
        ["岳麓山校区 · 采矿楼与冶金馆", -745, -1780, 26, [150, 110, 180], [-650, -1690, -745, -1780, .16], "岳麓山", "中南大学岳麓山校区经典工科历史建筑群，红砖坡顶尽显矿冶名校底蕴。"],
        ["岳麓山校区 · 一办与二办", -635, -2042, 20, [110, 72, 130], [-564.5, -1972.8, -635, -2042, .14], "岳麓山", "校本部标志性红砖办公楼群，南望本部图书馆与观云池，北接和平楼与民主楼。"],
        ["跨校主干道 · 靳江路 × 后湖路", -12, 20, 6, [-105, 68, 120], [-20, 48, -12, -30, .06], "交通", "连接潇湘校区、麓南校区与后湖片区的核心十字咽喉，跨校骑行车流密集。"],
        # 新增 10 处岳麓山校区全境 + 麓山南路沿线精确真地图地标（indices 50..59）
        ["岳麓山校区 · 中南大学牌楼（正门）", -504, -1400, 14, [82, 46, 92], [-478, -1372, -504, -1400, .12], "岳麓山", "坐落于麓山南路 932 号的校本部标志性四柱三门中式牌坊，进门沿林荫大道直抵校碑与观云池。"],
        ["岳麓山校区 · 和平楼与民主楼", -602, -2128, 22, [135, 86, 155], [-560, -2082, -526, -2138, .12], "岳麓山", "梁思成、林徽因参与规划设计的全国重点文物保护建筑群，红砖青瓦坡屋顶掩映在百年古樟之间。"],
        ["岳麓山校区 · 本部图书馆", -579, -1976, 24, [118, 76, 135], [-530, -1928, -579, -1976, .14], "岳麓山", "校本部中轴核心老图书馆，紧邻中南大学出版社与高家坪林荫路。"],
        ["岳麓山校区 · 科教楼与国际报告厅", -878, -2140, 28, [148, 95, 165], [-812, -2110, -878, -2140, .15], "岳麓山", "科教北楼、科教南楼、逸夫楼与国际报告厅围合而成的现代化科研学术核心。"],
        ["岳麓山校区 · 云麓山庄", -593, -2300, 16, [95, 64, 110], [-556, -2255, -593, -2300, .12], "岳麓山", "背倚岳麓山青翠林海的园林式山庄，穿过和平楼与三办一路向山麓攀行可达。"],
        ["岳麓山校区 · 中南 MALL 与饮食文化城", -855, -2385, 16, [120, 74, 132], [-782, -2350, -855, -2385, .12], "岳麓山", "校本部学生生活圈核心，串联商业街、饮食文化城与西苑学生 1–15 舍。"],
        ["麓山南路 · 大学城商业街（左家垅—天马）", 120, -1705, 16, [155, 92, 165], [150, -1596, 265, -1636, .06], "麓山南路", "纵贯长沙河西大学城的黄金青春轴线，串联中南校本部、湖南师大南院与湖南大学，小吃与独立书店林立。"],
        ["麓山南路 · 阜埠河地铁站（3/4号线）", 1020, -1588, 12, [110, 66, 125], [990, -1560, 1020, -1595, .08], "交通", "长沙地铁 3 号线与 4 号线换乘大枢纽，出站即达天马学生公寓、后湖北岸与麓山南路美食街。"],
        ["地铁 3 号线 · 中南大学站", 29, -314, 10, [95, 58, 110], [56, -342, 29, -314, .08], "交通", "紧邻清水路、升华公寓东侧与潇湘北门的中南大学地铁站，跨校通勤与进城枢纽。"],
        ["麓山南路北段 · 荫马塘与湖大南校", 813, -2232, 18, [160, 105, 175], [730, -2195, 813, -2232, .12], "麓山南路", "沿麓山南路北行至阜埠河以北，毗邻荫马塘体育场、天马路与湖南大学南校区教学楼群。"]
    ]
    exp_places = []
    for pl in raw_places:
        vx, vz = find_clear(pl[5][0], pl[5][1])
        pl[5] = [vx, vz, pl[5][2], pl[5][3], pl[5][4]]
        exp_places.append(pl)

    # 8. 跨校区红绿灯路口坐标
    lights = []
    for tl in v2.get("traffic_lights", []):
        cx, cz = v2_to_csu(tl["x"], tl["z"])
        if X_MIN + 20 <= cx <= X_MAX - 20 and Z_MIN + 20 <= cz <= Z_MAX - 20 and not in_xiaoxiang(cx, cz, -12.0):
            lights.append({"n": tl["name"], "x": cx, "z": cz, "ph": round(float(tl.get("phase", 0)) * 30, 1)})

    out = {
        "bounds": [X_MIN, X_MAX, Z_MIN, Z_MAX],
        "zones": zones,
        "waters": waters,
        "pitches": pitches,
        "buildings": buildings,
        "roads": roads,
        "trees": trees,
        "places": exp_places,
        "lights": lights
    }
    text = json.dumps(out, ensure_ascii=False, separators=(",", ":"))
    OUT_PATH.write_text(text, encoding="utf8")
    print(f"Generated {OUT_PATH.name}: {len(text)/1024:.1f} KB")
    print(f"  buildings={len(buildings)} (from_v2={len(buildings)-added_yls_b}, added_yls_osm={added_yls_b})")
    print(f"  by_zone: lunan={sum(1 for b in buildings if b['z']=='l')}, houhu={sum(1 for b in buildings if b['z']=='h')}, yuelushan={sum(1 for b in buildings if b['z']=='y')}, other={sum(1 for b in buildings if b['z']=='o')}")
    print(f"  by_kind: heritage={sum(1 for b in buildings if b['k']==0)}, academic={sum(1 for b in buildings if b['k']==1)}, dorm={sum(1 for b in buildings if b['k']==2)}, street/canteen={sum(1 for b in buildings if b['k']==3)}, general={sum(1 for b in buildings if b['k']==4)}, pitched_roofs={sum(1 for b in buildings if b.get('r'))}")
    print(f"  waters={len(waters)}, pitches={len(pitches)}, roads={len(roads)}, trees={len(trees)}, places={len(exp_places)}")

if __name__ == "__main__":
    main()
