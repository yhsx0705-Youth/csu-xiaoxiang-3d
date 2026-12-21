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
import socketserver
import subprocess
import sys
import urllib.parse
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
    args = parser.parse_args()

    if args.build or not TARGET.exists():
        print("正在打包 潇湘校区-V10漫游.html ...")
        build()

    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("127.0.0.1", args.port), NoCacheHandler) as httpd:
        print(f"预览地址: http://127.0.0.1:{args.port}/campus.html  (按 Ctrl+C 停止)", flush=True)
        httpd.serve_forever()


if __name__ == "__main__":
    main()
