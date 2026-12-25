#!/usr/bin/env python3
"""本地无缓存开发预览服务器（支持改完源码直接刷新预览）。
用法：
  python scripts/dev_server.py          # 直接启动预览 http://127.0.0.1:18923/campus.html
  python scripts/dev_server.py --build  # 先重新打包再启动
  python scripts/dev_server.py --port 8080
"""
import argparse
import http.server
import os
import re
import shutil
import subprocess
import sys
import urllib.parse
import threading
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TARGET = ROOT / "潇湘校区-V10漫游.html"


def build():
    env = os.environ.copy()
    env["PYTHONUTF8"] = "1"
    subprocess.check_call([sys.executable, "src/package.py"], cwd=ROOT, env=env)


class NoCacheHandler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        path = urllib.parse.urlparse(self.path).path
        if path == "/world.html" or re.fullmatch(r"/campus-world/[0-9]{1,8}\.(?:bin|jpg)",path):
            file = ROOT / path[1:]
            if not file.is_file() or not file.resolve().is_relative_to(ROOT):
                self.send_error(404)
                return
            kind = {".bin":"application/octet-stream",".jpg":"image/jpeg",".html":"text/html; charset=utf-8"}
            self.send_response(200)
            self.send_header("Content-Type",kind[file.suffix])
            self.send_header("Cache-Control","no-cache" if file.suffix==".html" else "private, max-age=0, must-revalidate")
            self.send_header("Content-Length",str(file.stat().st_size))
            self.end_headers()
            try:
                with file.open("rb") as source:
                    shutil.copyfileobj(source,self.wfile,256*1024)
            except (ConnectionResetError, BrokenPipeError, ConnectionAbortedError):
                pass
            return
        if path in ("/", "/campus.html", "/index.html"):
            if not TARGET.exists():
                self.send_response(503)
                self.end_headers()
                self.wfile.write(b"Build missing: run `python src/package.py` first.")
                return
            data = TARGET.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(data)
        else:
            self.send_response(404)
            self.end_headers()

    def log_message(self, fmt, *args):
        pass


def main():
    parser = argparse.ArgumentParser(description="CSU 3D Campus local preview server")
    parser.add_argument("--port", type=int, default=18923, help="Listening port (default: 18923)")
    parser.add_argument("--build", action="store_true", help="Rebuild HTML before serving")
    parser.add_argument("--world", action="store_true", help="Serve the prebuilt three-campus edition")
    parser.add_argument("--open", action="store_true", help="Open the selected edition in your default browser")
    args = parser.parse_args()

    if args.world and not (ROOT/"campus-world"/"index.json").is_file():
        parser.error("三校区资源不完整，请完整解压协作包。")
    edition = ROOT/"world.html" if args.world else TARGET
    if args.build or not edition.exists():
        print("正在打包 潇湘校区-V10漫游.html ...")
        build()

    try:
        server = http.server.ThreadingHTTPServer(("127.0.0.1", args.port), NoCacheHandler)
    except OSError as exc:
        if args.port == 0 or getattr(exc, "winerror", None) != 10048:
            raise
        server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), NoCacheHandler)
    with server as httpd:
        args.port = httpd.server_address[1]
        if TARGET.is_file():
            print(f"原版 http://127.0.0.1:{args.port}/campus.html", flush=True)
        if (ROOT/"world.html").is_file():
            print(f"三校区全域版 http://127.0.0.1:{args.port}/world.html",flush=True)
        if args.open:
            url = f"http://127.0.0.1:{args.port}/" + ("world.html" if args.world else "campus.html")
            threading.Timer(.3,webbrowser.open,args=(url,)).start()
        print("预览期间请保留此窗口。按 Ctrl+C 停止。",flush=True)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
