#!/usr/bin/env python3
"""新成员一键初始化开发环境：
1. 若根目录缺少 campus.glb（104 MB 底模），自动从本仓库 Release (assets-v1) 下载 18.25 MB 压缩包并解压；
2. 安装 npm 依赖（three + esbuild）；
3. 打包生成 潇湘校区-V10漫游.html。
"""
import gzip
import os
import shutil
import subprocess
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GLB_PATH = ROOT / "campus.glb"
RELEASE_URL = "https://github.com/yhsx0705-Youth/csu-xiaoxiang-3d/releases/download/assets-v1/campus.glb.gz"


def ensure_glb():
    if GLB_PATH.exists() and GLB_PATH.stat().st_size > 10_000_000:
        print(f"[OK] 已存在底模 {GLB_PATH.name} ({GLB_PATH.stat().st_size / 1e6:.1f} MB)")
        return
    gz_tmp = ROOT / "_tmp_campus.glb.gz"
    part_tmp = ROOT / "_tmp_campus.glb"
    print(f"[1/3] 正在从本仓库 Release 下载基础底模 campus.glb.gz（约 18.3 MB）...\n      {RELEASE_URL}")
    try:
        req = urllib.request.Request(RELEASE_URL, headers={"User-Agent": "csu-xiaoxiang-3d-setup"})
        with urllib.request.urlopen(req, timeout=120) as resp, open(gz_tmp, "wb") as out:
            shutil.copyfileobj(resp, out)
        with gzip.open(gz_tmp, "rb") as src, open(part_tmp, "wb") as dst:
            shutil.copyfileobj(src, dst)
        part_tmp.replace(GLB_PATH)
        print(f"[OK] 已解压基础底模 -> {GLB_PATH} ({GLB_PATH.stat().st_size / 1e6:.1f} MB)")
    except Exception as exc:
        print(f"[WARN] 自动下载失败：{exc}")
        print(f"       你也可以在浏览器手动下载并解压为根目录 campus.glb：\n       {RELEASE_URL}")
        print("       或安装 requirements.txt 后运行 `python src/build.py` 本地重建。")
        sys.exit(1)
    finally:
        for tmp in (gz_tmp, part_tmp):
            if tmp.exists():
                tmp.unlink()


def ensure_node_modules():
    if (ROOT / "node_modules" / "three").exists():
        print("[OK] 已存在 node_modules 依赖")
        return
    print("[2/3] 正在执行 npm install ...")
    npm_cmd = "npm.cmd" if os.name == "nt" else "npm"
    subprocess.check_call([npm_cmd, "install"], cwd=ROOT)


def build_html():
    print("[3/3] 正在打包 潇湘校区-V10漫游.html ...")
    env = os.environ.copy()
    env["PYTHONUTF8"] = "1"
    subprocess.check_call([sys.executable, "src/package.py"], cwd=ROOT, env=env)
    print("\n[DONE] 初始化完成！运行 `python scripts/dev_server.py` 即可在浏览器预览 http://127.0.0.1:18923/campus.html")


if __name__ == "__main__":
    ensure_glb()
    ensure_node_modules()
    build_html()
