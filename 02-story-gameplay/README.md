# 02 · 剧情与任务组（2 人）

**职责范围**：三校区主线剧情、NPC 对话演出、校园日常玩法与任务坐标体系。

- `roam-src/`：《湘行》主流程与玩法（`game.js`, `life.js`, `places.js`, **`places-3campus.js`**, `rush.js`, `rushSet.js`, `lap.js`, `trace.js`）。
- `gta-modules/`：我方 12 章主线剧情与校园日常源码（`story.js`, `campuslife.js`, `journeys.js`, `places.js`, `study.js`, `titles.json`, `parking.json`）。

> **唯一坐标基准**：策划新增任务/支线时，统一以 `roam-src/places-3campus.js` 中 `yuelu / lunan / xiaoxiang` 三校区坐标为准。
