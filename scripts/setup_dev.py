#!/usr/bin/env python3
"""新成员一键初始化开发环境：
1. 若根目录缺少 campus.glb（104 MB 底模），自动从上游 Release v10.0.0 下载解压；
2. 安装 npm 依赖（three + esbuild）；
3. 打包生成 潇湘校区-V10漫游.html。
"""
import os
import shutil
import subprocess
import sys
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GLB_PATH = ROOT / "campus.glb"
RELEASE_URL = "https://github.com/ClearMathBrain/csu-xiaoxiang-3d/releases/download/v10.0.0/CSU-V10-glTF.zip"


def ensure_glb():
    if GLB_PATH.exists() and GLB_PATH.stat().st_size > 10_000_000:
        print(f"[OK] 已存在底模 {GLB_PATH.name} ({GLB_PATH.stat().st_size / 1e6:.1f} MB)")
        return
    zip_tmp = ROOT / "_tmp_gltf.zip"
    print(f"[1/3] 正在下载基础底模 CSU-V10-glTF.zip（约 50 MB）...\n      {RELEASE_URL}")
    try:
        urllib.request.urlretrieve(RELEASE_URL, zip_tmp)
        with zipfile.ZipFile(zip_tmp, "r") as zf:
            glb_members = [n for n in zf.namelist() if n.lower().endswith(".glb")]
            if not glb_members:
                raise RuntimeError("压缩包中未找到 .glb 文件")
            with zf.open(glb_members[0]) as src, open(GLB_PATH, "wb") as dst:
                shutil.copyfileobj(src, dst)
        print(f"[OK] 已解压基础底模 -> {GLB_PATH}")
    except Exception as exc:
        print(f"[WARN] 自动下载失败：{exc}")
        print("       你也可以手动下载 CSU-V10-glTF.zip 解压为根目录 campus.glb，")
        print("       或安装 requirements.txt 后运行 `python src/build.py` 本地重建。")
        sys.exit(1)
    finally:
        if zip_tmp.exists():
            zip_tmp.unlink()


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
    print("\n[DONE] 初始化完成！运行 `npm run dev` 或 `python scripts/dev_server.py` 即可在浏览器预览。")


if __name__ == "__main__":
    ensure_glb()
    ensure_node_modules()
    build_html()
