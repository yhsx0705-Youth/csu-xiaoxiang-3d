# 团队协作开发指南（CONTRIBUTING）

本项目采用 **单仓库源码协作 + 本地一键打包** 模式，支持 Windows / macOS / Linux 多人并行开发。

## 1. 首次克隆与环境初始化（3 步跑起来）

前置依赖：**Git**、**Python 3.10+**、**Node.js 20+**。

```bash
# 1) 克隆仓库
git clone https://github.com/yhsx0705-Youth/csu-xiaoxiang-3d.git
cd csu-xiaoxiang-3d

# 2) 一键拉取 104 MB 基础底模 campus.glb、安装 npm 依赖并首次打包
python scripts/setup_dev.py

# 3) 启动本地预览服务，浏览器访问 http://127.0.0.1:18923/campus.html
python scripts/dev_server.py
```

> **为什么 `campus.glb` 和 `潇湘校区-V10漫游.html` 不提交进 Git？**
> - `campus.glb` 为 104 MB 静态底模（超过 GitHub 单文件 100 MB 限制），且四校区扩展建模与玩法代码均在 `src/` 内实时构建，平时开发无需改动 `campus.glb`；
> - `潇湘校区-V10漫游.html` 是 43 MB 的打包产物，改完 `src/` 后执行 `python src/package.py`（约 3 秒）即可重新生成，避免多人合并冲突。

## 2. 日常开发流程（分支协作规范）

1. **同步最新主干**：
   ```bash
   git checkout main
   git pull origin main
   ```
2. **创建功能分支**（切勿直接在 `main` 上多人直接改同一模块）：
   ```bash
   git checkout -b feat/你的功能名   # 例：feat/yuelushan-landmark 或 fix/traffic-signal
   ```
3. **修改源码、打包并本地预览验收**：
   ```bash
   python src/package.py
   python scripts/dev_server.py
   ```
   浏览器打开 `http://127.0.0.1:18923/campus.html?debug=1`，确认控制台 **0 报错** 后再提交。
4. **提交并推送发起 PR / MR**：
   ```bash
   git status
   git add src/ ...
   git commit -m "feat: 简明描述本次改动"
   git push -u origin feat/你的功能名
   ```

## 3. 核心源码模块分工地图

| 文件 | 负责功能 | 协作注意 |
|---|---|---|
| `src/app.js` | 主循环、输入控制、步行/骑行物理、HUD 串联 | 公共入口，改动前先与队友对齐 |
| `src/page.html` | 页面结构、样式与所有弹窗 UI | 避免覆盖全局 CSS 优先级 |
| `src/expansion.js` | 麓南 / 后湖 / 岳麓山校本部 / 麓山南路 3D 程序化建筑、地形与地标 | 改建筑/路网数据先改 `src/gen_expansion.py` 再生成 `expansion_data.json` |
| `src/game.js` & `src/drive.js` | 「限时任务」状态机、自由上下车步行、45 km/h 限速与漂移加速 | 保持无路障、无校外禁行边界 |
| `src/story.js` | 12 章主线剧情任务配置与信标 | 新增章节注意坐标 0 碰撞校验 |
| `src/campuslife.js` | 校园卡钱包、外卖跑腿、早八签到、门店消费与违停锁车 | 坐标需落在地表可行走区域 |
| `src/traffic.js` & `src/walkers.js` | 闭环 IDM 物理车流、行人避让与碰撞反馈 | 严禁空刷或路中急掉头 |
| `src/security.js` & `src/crossroads.js` | 校内保卫处保安、跨校市政红绿灯与交警查头盔 | 保持“校内不查头盔、市政路查头盔”规则 |
| `src/students.js` & `src/cast.js` | 人物建模、换装、第一/第三人称视角 | 与 `security.js`/`crossroads.js` 共享角色工艺 |
| `src/loader.js` & `src/level.js` | GLB 底模加载过滤（如隐藏旧封路墙）与桥面/地形高程 | 扩展新桥面时在 `level.js` 注册 `ALL_SPANS` |

## 4. 首次关联远程仓库（仓库管理员执行一次）

在 GitHub / Gitee / GitLab 新建空仓库（不要勾选初始化 README），然后在本仓库根目录执行：

```bash
git remote add origin https://github.com/yhsx0705-Youth/csu-xiaoxiang-3d.git
git push -u origin main
```
