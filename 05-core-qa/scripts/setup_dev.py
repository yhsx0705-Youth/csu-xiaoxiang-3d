#!/usr/bin/env python3
"""新成员一键初始化 CSU-OpenWorld（三校区核心版 + 5 大分组工程）：
1. 若 runtime/data/ 缺少三大核心校区数据包（xiaoxiang/lunan/yuelu.js），自动从本仓库 Release (assets-v2) 下载解压；
2. 安装 npm 依赖（three@0.179.1 + esbuild，支持 --mirror 切国内镜像）；
3. 执行跨分区源码直编译，生成 runtime/roam.js 与 runtime/ui.css。
"""
import argparse
import os
import shutil
import subprocess
import sys
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DATA_DIR = ROOT / "runtime" / "data"
REQUIRED = ("xiaoxiang.js", "lunan.js", "yuelu.js")
RELEASE_URL = "https://github.com/yhsx0705-Youth/csu-xiaoxiang-3d/releases/download/assets-v2/csu-3campus-data-v2.zip"


def ensure_data():
    missing = [f for f in REQUIRED if not (DATA_DIR / f).exists() or (DATA_DIR / f).stat().st_size < 1_000_000]
    if not missing:
        print("[OK] 已存在三大核心校区数据包（xiaoxiang / lunan / yuelu）")
        return
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    zip_tmp = ROOT / "_tmp_3campus_data.zip"
    print(f"[1/3] 缺少 {missing}，正在从本仓库 Release (assets-v2) 下载三校区数据包...\n      {RELEASE_URL}")
    try:
        req = urllib.request.Request(RELEASE_URL, headers={"User-Agent": "csu-openworld-setup"})
        with urllib.request.urlopen(req, timeout=300) as resp, open(zip_tmp, "wb") as out:
            shutil.copyfileobj(resp, out)
        with zipfile.ZipFile(zip_tmp, "r") as zf:
            for member in zf.namelist():
                name = Path(member).name
                if not name:
                    continue
                with zf.open(member) as src, open(DATA_DIR / name, "wb") as dst:
                    shutil.copyfileobj(src, dst)
        print(f"[OK] 已解压三校区数据包 -> {DATA_DIR}")
    except Exception as exc:
        print(f"[WARN] 自动下载失败：{exc}")
        print(f"       也可在浏览器手动下载并解压到 runtime/data/：\n       {RELEASE_URL}")
        sys.exit(1)
    finally:
        if zip_tmp.exists():
            zip_tmp.unlink()


def ensure_node_modules(use_mirror=False):
    if (ROOT / "node_modules" / "three").exists() and (ROOT / "node_modules" / "esbuild").exists():
        print("[OK] 已存在 node_modules 依赖（three + esbuild）")
        return
    print("[2/3] 正在执行 npm install ...")
    npm_cmd = "npm.cmd" if os.name == "nt" else "npm"
    cmd = [npm_cmd, "install", "--no-audit", "--no-fund"]
    if use_mirror:
        cmd.append("--registry=https://registry.npmmirror.com")
    try:
        subprocess.check_call(cmd, cwd=ROOT)
    except subprocess.CalledProcessError:
        if not use_mirror:
            print("[INFO] 官方 npm 源较慢，自动切换国内镜像 npmmirror 重试...")
            subprocess.check_call([npm_cmd, "install", "--no-audit", "--no-fund", "--registry=https://registry.npmmirror.com"], cwd=ROOT)
        else:
            raise


def build_runtime():
    print("[3/3] 正在跨分区编译 runtime/roam.js ...")
    npm_cmd = "npm.cmd" if os.name == "nt" else "npm"
    subprocess.check_call([npm_cmd, "run", "build"], cwd=ROOT)
    print("\n[DONE] 初始化完成！运行 `python 05-core-qa/scripts/dev_server.py` 打开 http://127.0.0.1:18923/")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="CSU-OpenWorld dev setup")
    parser.add_argument("--mirror", action="store_true", help="Use npmmirror registry directly")
    args = parser.parse_args()
    ensure_data()
    ensure_node_modules(args.mirror)
    build_runtime()
