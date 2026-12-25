# 团队协作与 12 人分工（TEAM）

一期工程目标：**把岳麓山、麓南、潇湘三大核心校区（及麓山南路、清水路衔接走廊）做精并融合《湘行》建模与 GTA 核心玩法**。

## 1. 五大分组与 12 人认领

| 分组目录 | 建议人数 | 角色分工 | 建议分支前缀 |
| :--- | :---: | :--- | :--- |
| **`01-world-modeling/`** | **4 人** | #1 潇湘精修 & 室内（`xxhall.js` / `interiors.js`）<br>#2 麓南 & 清水路衔接<br>#3 岳麓山 & 麓山南路衔接<br>#4 贴图/植被/材质与 Blender 工具 | `map/*` |
| **`02-story-gameplay/`** | **2 人** | #5 三校区主线剧情融合（`story.js` + `places-3campus.js`）<br>#6 校园日常/门店打卡/限时任务玩法 | `story/*` |
| **`03-physics-ai/`** | **2 人** | #7 步行/骑行手感 & 校园/GTA 双模式<br>#8 IDM 车流、行人碰撞、校内保安 & 校外红绿灯/查头盔 | `feat/physics-*` · `feat/ai-*` |
| **`04-ui-av/`** | **2 人** | #9 HUD、小地图、弹窗与手机端适配<br>#10 昼夜光影、天气特效、音频与第一人称仪表 | `ui/*` · `av/*` |
| **`05-core-qa/`** | **2 人** | #11 总控集成（`runtime/` 重编、审 PR、管 Release）<br>#12 QA 自动化验证、帧率/包体优化、Bug 跟进 | `chore/*` · `qa/*` |

## 2. 并行开发防冲突 4 条铁律

1. **各自改各自目录**：平时开发只提交自己所属 `01`~`05` 分区下的文件；跨组接口变更先对齐再改。
2. **`runtime/` 禁止多人手改**：`runtime/roam.js` 与 `runtime/data/` 由 **#11 总控** 在集成节点统一构建更新，其余成员不要直接改 `runtime/`。
3. **统一三校区坐标基准**：所有任务点、车流路点与保安/红绿灯位置必须以 `05-core-qa/campus-scope.json` 与 `02-story-gameplay/roam-src/places-3campus.js` 为准，禁止各写一套坐标。
4. **先走分支 + PR，周末集成发版**：每周末由 #11 合并各组 PR → #12 跑 `verify_partitions.py` 与自动化检查并实机试玩 → 发布新可玩压缩包。

## 3. 融合路线图（从底座到完整体）

1. **阶段 A（当前已完成）**：基于 `caaat18/CSU-Campus`（`04-Roam`）抽离三大核心校区可运行底座，完成 5 大目录分区。
2. **阶段 B（并行融合）**：
   - `01` 补齐三校区衔接细节与缺失地标（对比 `legacy-gta-ref/` 中的后湖/牌楼/红砖精修）；
   - `02` 将 `gta-modules/story.js`（12 章）与 `campuslife.js` 坐标迁移到三校区 `places-3campus.js`；
   - `03` 接入 `drive.js`（校园 25 / GTA 45 km/h）、`traffic.js`（闭环 IDM 车流）、`security.js` / `crossroads.js`；
   - `04` 统一宣纸/玉绿/暖金 UI 视觉并合并音频与第一人称仪表。
3. **阶段 C（联调验收）**：升级统一依赖至 `three@0.179.1`（对齐 `05-core-qa/roam-meta/package.json`），源码重编 `runtime/roam.js`，全量实机测试后发版。
4. **二期扩展**：三大核心校区稳定后，再从 `caaat18/CSU-Campus` 按需合入 `天心 / 开福 / 杏林` 三校区。
