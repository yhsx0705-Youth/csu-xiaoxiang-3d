#!/usr/bin/env python3
"""CSU-OpenWorld 分区完整性与三校区纯净度自检脚本。"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
REQUIRED_DIRS = [
    "01-world-modeling",
    "02-story-gameplay",
    "03-physics-ai",
    "04-ui-av",
    "05-core-qa",
    "runtime",
]
ACTIVE_DATA = ["xiaoxiang.js", "xiaoxiang.png", "lunan.js", "lunan.png", "yuelu.js", "yuelu.png"]
DEFERRED_TOKENS = ("tianxin", "kaifu", "xinglin")


def main():
    errors = []
    for d in REQUIRED_DIRS:
        if not (ROOT / d).is_dir():
            errors.append(f"Missing partition directory: {d}")

    data_dir = ROOT / "runtime" / "data"
    for name in ACTIVE_DATA:
        f = data_dir / name
        if not f.is_file() or f.stat().st_size == 0:
            errors.append(f"Missing or empty runtime data: runtime/data/{name}")

    for f in data_dir.glob("*"):
        if any(tok in f.name.lower() for tok in DEFERRED_TOKENS):
            errors.append(f"Deferred campus leaked into runtime/data: {f.name}")

    roam_js = (ROOT / "runtime" / "roam.js").read_text(encoding="utf-8")
    for tok in ('id:"tianxin"', 'id:"xinglin"', 'id:"kaifu"'):
        if tok in roam_js:
            errors.append(f"Deferred campus still active in runtime/roam.js: {tok}")

    scope = json.loads((ROOT / "05-core-qa" / "campus-scope.json").read_text(encoding="utf-8"))
    print(f"Scope: {scope['phase']} | active={scope['activeCampuses']}")
    for d in REQUIRED_DIRS:
        p = ROOT / d
        files = [f for f in p.rglob("*") if f.is_file()]
        mb = sum(f.stat().st_size for f in files) / 1e6
        print(f"  [OK] {d:<20} {len(files):>3} files  {mb:>6.2f} MB")

    if errors:
        print("\n[FAIL]")
        for e in errors:
            print("  -", e)
        sys.exit(1)
    print("\n[PASS] 所有分区完整，三大核心校区纯净无泄漏。")


if __name__ == "__main__":
    main()
