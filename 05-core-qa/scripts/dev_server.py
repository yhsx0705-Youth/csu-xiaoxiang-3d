#!/usr/bin/env python3
"""CSU-OpenWorld 三校区核心版 · 本地无缓存预览服务器。
用法：
  python 05-core-qa/scripts/dev_server.py
  python 05-core-qa/scripts/dev_server.py --port 18924
"""
import argparse
import functools
import http.server
import socketserver
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
RUNTIME_DIR = ROOT / "runtime"


class QuietNoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, fmt, *args):
        pass


def main():
    parser = argparse.ArgumentParser(description="CSU-OpenWorld 3-campus preview server")
    parser.add_argument("--port", type=int, default=18923, help="Port (default: 18923)")
    args = parser.parse_args()

    if not (RUNTIME_DIR / "index.html").exists():
        raise SystemExit(f"Missing runtime/index.html under {RUNTIME_DIR}")

    handler = functools.partial(QuietNoCacheHandler, directory=str(RUNTIME_DIR))
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("127.0.0.1", args.port), handler) as httpd:
        print(f"CSU-OpenWorld 三校区预览地址: http://127.0.0.1:{args.port}/  (按 Ctrl+C 停止)", flush=True)
        httpd.serve_forever()


if __name__ == "__main__":
    main()
