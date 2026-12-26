# 中南大学三校区开放世界 · 分区协作工程（v2.0 合体版）

> **一期聚焦三大核心校区**：**岳麓山校区 ↔ 麓山南路 ↔ 麓南校区 ↔ 清水路 ↔ 潇湘校区**（含室内空间、天气昼夜、空中沙盒与真实物理玩法）。
> `天心 / 开福 / 杏林` 三校区留作二期扩展。

本仓库已融合：
- **三校区高精建模底座**（来自队友 `caaat18/CSU-Campus` `04-Roam` 《湘行》v1.0.0）：岳麓山/麓南/潇湘全建模、图书馆/教室/咖啡馆/靶场室内、动态天气与昼夜、空中沙盒飞行；
- **校园 / GTA 双模式与核心玩法**：
  - **`Z`** 切换 **校园模式（电车限速 25 km/h）⇄ GTA 模式（解禁 45 km/h · Shift 氮气加速 · 1–3★ 保卫处追击）**
  - **真实人体速度与物理碰撞**：步行 `6.8 km/h` / 疾跑 `17.3 km/h`，三校区闭环 IDM 车流 + 车/人碰撞动量
  - **`U`** 安全头盔（校内不查头盔；出校门进入 **麓山南路 / 清水路** 市政主干道遇红绿灯与交警查头盔，视野内 3.5 秒可紧急戴盔）
  - **`O`** **12 章三校区完整主线剧情**（直连原生 3D 导航信标、跨校直达、自动推进与钱包奖励）
  - **`I`** **校园日常与钱包**（校园卡余额、外卖跑腿接单、早八签到、茶颜悦色/霸王茶姬/糖油粑粑/食堂消费加速）
- **5 大分组源码直编译架构**：12 名开发者各自在 `01`~`05` 分区目录下开发，运行 `npm run build` 即可直接从 4 个源码分区重新打包 `runtime/roam.js`（耗时 <1 秒）。

## 队友拉取与启动（4 行跑起来）

前置依赖：**Git**、**Python 3.10+**、**Node.js 20+**。

```bash
git clone https://github.com/yhsx0705-Youth/csu-xiaoxiang-3d.git
cd csu-xiaoxiang-3d
python 05-core-qa/scripts/setup_dev.py     # 自动拉取三校区数据包、安装依赖并编译
python 05-core-qa/scripts/dev_server.py    # 启动预览 http://127.0.0.1:18923/
```

日常修改各自模块源码后重新打包：

```bash
npm run build        # <1 秒重编 runtime/roam.js 与 runtime/ui.css
npm run verify       # 分区完整性与三校区纯净度自检
```

## 五大分组目录分区（仅保留唯一 `main` 主干）

| 目录 | 对应分组 | 建议人数 | 主要内容 |
| :--- | :--- | :---: | :--- |
| [`01-world-modeling/`](01-world-modeling/README.md) | 地图与建模组 | 4 人 | 三校区室内/场馆/公园/连路源码、`geodata/`、`docs/`、Blender 工具 + 原 GTA 精修参考 |
| [`02-story-gameplay/`](02-story-gameplay/README.md) | 剧情与任务组 | 2 人 | `game.js`、`places-3campus.js`、`gta-story.js`（12 章主线）、`gta-campuslife.js`（日常/外卖） |
| [`03-physics-ai/`](03-physics-ai/README.md) | 核心玩法与 AI 物理组 | 2 人 | `gta-mode.js`（双模式）、`gta-traffic.js`（闭环 IDM 车流）、`gta-law.js`（保安/红绿灯/查头盔）、`actors.js`、`crowd.js` |
| [`04-ui-av/`](04-ui-av/README.md) | 界面、交互与视听组 | 2 人 | `gta-hud.js`（顶部战术条与弹窗）、`ui.js`、`ui.css`、音频、昼夜天气、空中沙盒与贴图资产 |
| [`05-core-qa/`](05-core-qa/README.md) | 总控架构与测试发布组 | 2 人 | `scripts/build.cjs`、`setup_dev.py`、`dev_server.py`、`verify_partitions.py`、`campus-scope.json` 与自动化工具 |
| `runtime/` | 运行产物目录 | — | `index.html`、`roam.js`、`ui.css`、三校区 `geodata/`（大体积 `data/*.js` 由 `setup_dev.py` 自动从 Release 拉取） |

## 常用快捷键

| 快捷键 | 功能 | 快捷键 | 功能 |
| :--- | :--- | :--- | :--- |
| `W A S D` | 步行 / 骑行 | `Z` | 切换 **校园 25 ⇄ GTA 45** |
| `Shift` | 疾跑 / GTA 加速 | `U` | 戴上 / 摘下安全头盔 |
| `G` | 叫共享电单车 | `Y` | 打开 **跨校路线（校内 / 校外双线）** |
| `E` / `X` | 互动、进出室内 | `O` / `I` | **12 章主线剧情** / **校园日常与钱包** |
| `M` | 三校区校园地图与传送 | `L` | 空中沙盒飞行 |
| `V` / `Tab` | 切换视角 / 天气画质 | `K` / `H` | 无界面截图 / 操作说明 |

详细 12 人分工见 [TEAM.md](TEAM.md)，开源与素材署名见 [NOTICE.md](NOTICE.md)。
