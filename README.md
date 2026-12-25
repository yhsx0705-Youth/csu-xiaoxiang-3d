# 中南大学 3D 校园漫游 · 四校区 + 麓山南路 1:1 开放世界版

## 三校区写实版

[下载试玩协作包](https://github.com/saratkamberali13-lang/csu-xiaoxiang-3d/releases/download/csu-world-v1.0.0/csu-world-play.zip) · [六名角色 GLB 与校验值](https://github.com/saratkamberali13-lang/csu-xiaoxiang-3d/releases/tag/csu-world-v1.0.0) · [操作与开发说明](WORLD.md)

完整解压 `csu-world-play.zip` 后双击 `启动三校区GTA.cmd`，需要 Python 3.10 或更新版本。也可在解压目录运行 `python3 scripts/dev_server.py --world --port 18924 --open`。按 L 搜索室内外地点或接取摄影委托，按 N 寻访同学，按 G 看八景，按 M 切换校园和 GTA 模式。

本分支保留原版入口。仅克隆仓库时，先把试玩包中的 `campus-world` 目录复制到项目根目录，再按下文初始化，即可同时生成原版和三校区版。

![三校区写实版 · 半月湖](preview/world-pond.jpg)

基于开源项目 `ClearMathBrain/csu-xiaoxiang-3d`（V10）扩展开发的 **1:1 真实比例大中南开放校园**，覆盖 **潇湘校区、麓南校区（升华公寓/二食堂/七食堂/荷花池）、后湖片区（后湖国际艺术园/后湖小区/云裳桥/德智园）、岳麓山校本部（牌楼/和平楼/民主楼/本部图书馆/云麓山庄）与麓山南路全走廊**，沿用 V10 原生宣纸/玉绿/暖金美术风格，内置 **校园模式 / GTA 模式** 双玩法与 **12 章完整主线剧情**。

![校园鸟瞰](preview/campus.jpg)

## 核心特性

- **1:1 真实比例大地图（2.90 km × 3.40 km）**：基于 OSM / 高德真实路网与建筑轮廓还原 1,617 栋扩展建筑、7 处标准运动场与 6 片水系，拆除旧版清水路封路墙，**清水路、麓山南路、后湖国际艺术园、后湖小区与四大校区全线无路障自由通行**。
- **真实物理速度梯度**：
  - 步行 `~6.7 km/h` / `Shift` 疾跑 `~17.3 km/h`（符合人体物理，绝不超车）
  - 共享电单车：校园模式新国标 `25 km/h` · GTA / 任务模式最高 **`45 km/h`**
  - 闭环车流：校内汽车 `31–33 km/h` · 市政主干道汽车 `45–49 km/h` · 移动电单车 `22–25 km/h`（真实 IDM 跟车防追尾、主动刹车礼让与碰撞动量反馈）
- **双模式切换（快捷键 `M`）**：
  - **校园模式**：25 km/h 真实限速、文明骑行，碰撞后由校内保卫处保安现场处置（罚款 ¥20 或签保证书）。
  - **GTA 模式**：解禁电车 45 km/h、可按 `F` 征用路过电单车、1–3 星保卫处追击、视线外换装消星与极速测速挑战。
- **跨校市政红绿灯 & 交警查头盔**：校内不查头盔；出校门驶入靳江路 / 清水路 / 后湖路 / 麓山南路等市政主干道遇交警执勤日时需按 `T` 戴头盔并礼让红绿灯。
- **12 章完整主线剧情（快捷键 `K`）** & **宽松版「限时任务」**：限时任务 10 分钟宽松倒计时、全区无路障、支持随时按 `F` 下车自由步行与重新上车。
- **校园日常（快捷键 `J`）**：校园卡钱包、外卖跑腿、早八防迟到签到、13 家真实门店打卡（霸王茶姬/茶颜悦色/糖油粑粑/食堂等）。

## 快速开发与协作

本项目已配置完整的跨平台 Git 版本管理（详见 [CONTRIBUTING.md](CONTRIBUTING.md)）。新成员克隆后只需 3 条命令即可在自己电脑上开发与预览：

```bash
git clone https://github.com/yhsx0705-Youth/csu-xiaoxiang-3d.git
cd csu-xiaoxiang-3d
python scripts/setup_dev.py     # 自动拉取 campus.glb、安装依赖并打包 HTML
python scripts/dev_server.py    # 启动本地预览 http://127.0.0.1:18923/campus.html
```

日常修改 `src/` 代码后重新打包只需约 3 秒：

```bash
python src/package.py
```

## 常用快捷键

| 快捷键 | 功能 |
|---|---|
| `W` `A` `S` `D` / 方向键 | 步行 / 驾驶电单车 |
| `Shift` | 步行疾跑（17.3 km/h） / 骑行加速（校园 25 / GTA与任务 45 km/h） |
| `F` | 骑上 / 下车（含限时任务中自由下车步行） |
| `V` | 切换第一 / 第三人称视角 |
| `T` | 佩戴 / 摘下安全头盔 |
| `M` | 切换 校园模式 / GTA 模式 |
| `K` / `J` | 打开 12 章主线剧情 / 校园日常面板 |
| `E` | 门店消费 / 配合保安或交警处理 |
| `Esc` | 退出当前模式 |

## 许可与致谢

- 代码基于原项目 `ClearMathBrain/csu-xiaoxiang-3d`（MIT License）二次开发；
- 原创模型与美术资产请遵守 [LICENSE-ASSETS.md](LICENSE-ASSETS.md) 与 [NOTICE.md](NOTICE.md)。
