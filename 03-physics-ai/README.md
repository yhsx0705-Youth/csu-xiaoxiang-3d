# 03 · 核心玩法与 AI 物理组

本组负责步行与骑行、行人、车流、保安、信号灯与查盔。新代码位于 `roam-src/`。原项目的独立模块仍在 `gta-modules/` 供参考。此版本基于三校区连续世界 `72abfd3`。

## 本地试玩与验证

按根目录 [README](../README.md) 准备 Git、Python 3.10+、Node.js、依赖及三份 `assets-v2` 地图。新克隆首次执行 `python 05-core-qa/scripts/setup_dev.py`。完整回归测试用到了 Node.js 的 `module.registerHooks`，推荐 Node.js 24。

在仓库根目录运行以下命令。

```sh
python 03-physics-ai/preview.py --test        # 测试运动、模型、车流、巡逻与真实地图
python 03-physics-ai/preview.py --build-only  # 在临时副本接入入口、编译并检查分区
python 03-physics-ai/preview.py               # 重新构建并启动 http://127.0.0.1:18937/
```

Windows 用户如通过离线补丁安装整个 03 组，建议使用 `git -c core.autocrlf=false apply 03-physics-ai.patch`，避免首次应用时改写内层补丁的换行符。预览脚本支持 LF 和 CRLF 两种换行。

可用 `--port 18939` 指定另一端口。预览输出在 `.csucache/physics-preview/runtime/`。脚本只在副本上应用入口补丁，不会写回 02 或仓库的 `runtime/`。

## 六名学生与选角

在完整预览中按 **6** 选角，或直接打开 [六人选角页](http://127.0.0.1:18937/#cast)。拖动模型查看侧脸和发型，左右方向键换人，上下方向键预览动作。确认后进入第三人称，Esc 取消。模型、材质、动画和离线重建说明见 [STUDENTS.md](STUDENTS.md)。

## 联调路线

1. 在岳麓山南校门按 **G** 叫车、**W** 加速、**A/D** 转向、**空格** 制动。按住 **S** 会先刹停再倒车。**Z** 在校园 25 km/h 与 GTA 45 km/h 间切换，GTA 模式下按住 **Shift** 可短时提速至约 51 km/h。
2. 按 **Y** 选择从潇湘北二门出发，按 **U** 戴盔，沿清水路前往麓南。校外未戴盔连续骑行有 3.5 秒补戴时间。走问渠长廊的校内路线免查。注意双向车流和红灯停车线。
3. **Tab** 调整天气和画质，**V** 切换人称。比较晴天和雨雪的刹停距离、车身侧倾、车灯、轮胎水雾与第一人称仪表。流畅档关闭轮胎粒子。
4. 行驶中打开 **Y / O / I**，车速、位置和执法计时会暂停。关闭后继续骑行。连续过校界保留车流和追击，使用菜单直达会重置追击。

## 与 02、05 组的接口

仅合入本目录后，普通 `npm run build` 会启用新车流、人群、保安和角色动画，玩家移动仍由当前 02 入口控制。选角入口、完整的骑行物理、玩家头盔显示、镜头联动和弹窗暂停需要 [game.patch](integration/game.patch)。联调脚本已自动完成这一步。

总控和 02 组确认接口后，可在集成分支根目录依次执行以下命令。若入口已有 `gta.motion.step`，无需重复应用。

```sh
git apply --check 03-physics-ai/integration/game.patch
git apply 03-physics-ai/integration/game.patch
npm run build
npm run verify
```

- `gta-mode.js` 暴露 `motion.step(dt, input)`、`motion.reset()`、`motion.sync()`、`motion.jump()` 与 `motion.steerBy(delta)`。输入使用秒、米、弧度。每帧先移动，再结算车辆、行人与执法，最后同步速度表并传入 `s.motion` 和 `s.helmet`。
- `traffic-routes.js` 按 [地标](../02-story-gameplay/roam-src/places-3campus.js) 锚定四条校内环路。两条市政双向线路使用 [道路模块](../01-world-modeling/roam-src/links.js) 的路径和门架，当前共 54 辆车。校内模型更新后需复跑 `tests/traffic-roads.mjs` 的路面采样。
- `crowd.js` 管理 18 名路人和 5 辆电动车。远景简化保留骨架和车轴，接管电动车会切回近景。新叫车时仅在地标默认视角下尝试避开正前方的固定障碍。
- `gta-law.js` 使用视线检测、局部寻路和最后目击位置处理巡逻、追击、搜索和拦停。失去视线 18 秒后解除追击。

碰撞与视线依赖现有地形高度数据。未写入高度场的装饰物可能出现穿插。自动测试验证地形、运动和模型数据，帧率与画面需在目标设备上单独复核。
