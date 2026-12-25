# 中南大学三校区 · 写实人物版

Windows 用户请完整解压协作包，双击「启动三校区GTA.cmd」。需要可用的 Python 3.10 或更新版本。试玩用不到 Node.js、Blender 或额外的 Python 包。预览仅监听本机。保留启动窗口，退出时按 Ctrl+C。若端口被占用，启动器会另选端口并显示新网址。相册、角色和任务进度按浏览器和端口分别存储。

正在使用开发目录时可以直接进入 [三校区游戏](http://127.0.0.1:18924/world.html)、[贝拉克选角](http://127.0.0.1:18924/world.html?role=6) 或 [半月湖黄昏](http://127.0.0.1:18924/world.html?view=1&light=sunset)。完整开发目录也保留了[团队原版](http://127.0.0.1:18924/campus.html)。试玩包只包含三校区版，不能直接双击 world.html 读取分块。

## 选角和游玩

- 选角页可以拖动旋转模型，滚轮缩放。特写、半身、全身、行走和骑行用的是游戏里的三维模型。贝拉克是第六位可玩人物，设定为爱摄影的黑人留学生，使用原创的虚构人物造型。
- 开局在潇湘图书馆前坪。按 N 打开寻访册，按 E 与同学交谈并收集邮戳。主角与本站向导相同时，由另一位同学接待。
- 按 L 浏览图鉴的 192 个原工程视点，其中 134 个可以落地步行，58 个用于观景。搜索“曲桥”“西连廊”“自习区”或“立功厅”可以进入对应场景。窄窗口也可从 N 进入图鉴。
- 在图鉴中选“拍摄委托”。选一条路线，向箭头指示的方向前进。抵达后调整角度，按 R 拍下当时的游戏画面。每项首次完成获得 20 元游戏内校园卡奖励。照片保存在“我的相册”，可另存为 JPEG。进入骑行或剧情会中断摄影委托。
- 按 G 查看八个景点。左右方向键切换，T 切换晴日与黄昏，Tab 隐藏控制条，回车或 Esc 返回游戏。
- 当前角色和相册在本机保存。倘若照片超出浏览器存储限额，请按提示另存。不会自动把照片送往外部服务。

| 按键 | 游玩时的作用 |
|---|---|
| M | 校园模式和 GTA 模式切换 |
| W A S D、Shift | 步行、驾驶与加速 |
| V、T | 第一或第三人称、戴上或摘下头盔 |
| F、E | 上下车、按当前提示交谈或与商铺互动 |
| J、K | 校园日常与主线剧情 |
| N、L、G、R | 寻访册、校园图鉴、八景浏览、委托拍照 |

首次进入或大幅换景后，请等周边景物加载完成再观察细节。流畅模式会降低分辨率、缩小高精度范围，并跳过一部分接触阴影。最远处的树木和行人用简化模型，近处再切换精细网格。模型范围、外观及室内布置以原有数据为基础，有估算部分，不能作为实地导航依据。

## 场景与人物

三校区底图来自原三维项目「山城光影版」的 CSU-World.glb 及 Geo13。保留原文件，按经纬度基点和地形高程接入游戏。分块包含场景实际使用的 1,942.9 万个三角面记录、36 种材质与 24 张贴图。86 份没有被原场景引用的旧网格没有入包。移入较远层级的屋顶保留檐线和屋面零件。全域版重建了 14,857 处原行道树及 31,930 处山林树冠的显示方式，并保留 2,134 处树木实例位。湖面根据 14 片水域的原始岸线和水位选择临近水面做动态反射。

晴日与黄昏采用独立的光照，增加玻璃反射、窗楣、窗台、涂料、铺装、草地和接触阴影。通过 [八景实机对照](三校区实机对照.html) 可查看第一版、晴日、黄昏和人物。对照图来自实机，行人和车流因抓取时点而异。第一版的像素误差测量只用于检查几何分块，不能评价本次新增材质或整体美术效果。

学生角色采用 [MakeHuman 官方 CC0 基础网格、形变和骨骼资源](https://github.com/makehumancommunity/makehuman/blob/master/LICENSE.md) 与 [MakeHuman System Assets CC0](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html)。本项目调整了六人的脸型、比例、头发、衣物、四肢绑定、眼部材质及游戏动作。近处使用带 16 个关节的网格，远处使用简化角色。相机、镜架、校园服印字和头盔在游戏运行时添加，独立 GLB 中以人物模型和动作骨骼为主。骑行手指尚未逐指绑定，个别角度下车把和手指可能轻微相交。

## 开发与复测

基线为 [yhsx0705-Youth/csu-xiaoxiang-3d](https://github.com/yhsx0705-Youth/csu-xiaoxiang-3d) 的 `3a2d01cc0386fa175405d5bc614207582b4bf115`，本地分支为 `feat/three-campus-world`。当前开发目录已经包含改动。团队成员在相同基线的干净工作区可用下面的命令。假设完整解压后的 CSU-World 与仓库目录同级。

```powershell
git switch -c feat/three-campus-world
git apply --check ../CSU-World/three-campus.patch
git apply ../CSU-World/three-campus.patch
Copy-Item -LiteralPath ../CSU-World/campus-world -Destination . -Recurse
npm.cmd ci --no-audit --no-fund
python scripts/setup_dev.py
python scripts/dev_server.py --world --port 18924 --open
```

- 开发时重新打包用 `python src/package.py`，刷新浏览器查看改动。打包后的 HTML、大型模型和分块资源目录由 Git 忽略。同事需要同步协作包的 campus-world 目录，单独的补丁不含大型资源。
- 运行 `node scripts/check_world.mjs` 检查 1,481 个校园分块、索引、角色和交互点。`--quick` 可跳过逐块解码。检查包括 142 个任务与互动坐标、134 个可步行地点，以及六条委托路线的 1,365 个采样点。坐标含不同任务共用的地点。检查覆盖水域、静态障碍和地面连续性，没有替代全剧情通关和所有房间的人工遍历。
- 三校区重建需要原版 Geo13、CSU-World.glb 和 NumPy。执行 `python scripts/pack_world.py "<CSU-World.glb 路径>" "<Geo13/unit_work/nav.json 路径>"`，会从同一个 Geo13 工程提取建筑通行模块、地面与视点。不要删除协作包里的 71000000.bin 至 71000005.bin，这六个文件是学生模型。
- 学生模型已随包提供，无需重新生成。如需从开放资源重做，`scripts/build_students.py` 接受一个 MakeHuman data 文件夹，含 3dobjs、rigs、targets 和命名为 system.zip 的官方 CC0 系统资产包。需要 NumPy、SciPy、Pillow。导出附带 Idle、Walk、Wave、Ride 动作的独立 GLB 用 `node scripts/export_cast.mjs`。
- 排查基础分块前后几何差异可执行 `python scripts/compare_world.py "<CSU-World.glb 路径>"`。这个工具以相同材质和 76 米远裁面比较静态原始几何与分块几何，不会把重新设计的植被、角色和光影纳入像素比较。

## 署名

基于 [ClearMathBrain/csu-xiaoxiang-3d](https://github.com/ClearMathBrain/csu-xiaoxiang-3d) 及 yhsx0705-Youth 扩展。原代码、原美术资产和第三方资料说明见 [LICENSE](LICENSE)、[LICENSE-ASSETS.md](LICENSE-ASSETS.md)、[NOTICE.md](NOTICE.md)。MakeHuman 资产按上列来源标注，三校区原模型和学校标识沿用各自来源的授权范围。

底图 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright) · [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)。Contains modified Copernicus Sentinel data 2026。PBR 贴图来自 [Poly Haven](https://polyhaven.com/)。非校方项目。
