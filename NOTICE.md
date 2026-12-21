# 第三方资料与署名

非校方项目。学校及店铺名称仅用于场景识别。本版以程序化材质替换校园照片和视频帧，使用自绘建筑图标与文字加载页。以下内容遵循其各自的许可。

## 1. 后视镜照片（Wikimedia Commons）

| 文件 | 内容 | 作者 / 许可 |
|---|---|---|
| `assets/mirror_left.jpg` | 吴彦祖 | Gage Skidmore，CC BY-SA 2.0，https://commons.wikimedia.org/wiki/File:SDCC_2015_-_Daniel_Wu_(19546544250).jpg |
| `assets/mirror_right.jpg` | 刘亦菲 | 刘亦菲吧官方，CC BY-SA 2.5，https://commons.wikimedia.org/wiki/File:Liu_Yifei_Portrait1.jpg |

两张照片仅用于后视镜圆形取景。许可链接见 [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) 和 [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/)。

## 2. 地图与地理数据

- 道路、湖岸与建筑轮廓 © OpenStreetMap 贡献者，**ODbL 1.0**：https://www.openstreetmap.org/copyright
- `ref/full.osm`、`ref/north.osm` 为过滤了节点标签、编辑者信息、联系方式等属性的 OSM 裁片；`src/area.json` 等由其衍生的地理数据按 ODbL 1.0 提供。
- 影像布局曾对照 Esri World Imagery 与中南大学基建处图纸定位，未随仓库分发。

## 3. 材质与天空（Poly Haven，CC0）

`assets/` 中的天空与地面/立面材质来自 https://polyhaven.com （CC0 1.0），
文件基名对应 `https://polyhaven.com/a/<基名>`：

`kloofendal_38d_partly_cloudy_puresky.hdr`、`qwantani_sunset_puresky.hdr`、
`asphalt_02.jpg/_n.jpg`、`leafy_grass.jpg/_n.jpg`、`concrete_pavement.jpg/_n.jpg`、
`brick_pavement_02.jpg`、`concrete_panels.jpg`、`granite_tile.jpg`、
`rectangular_facade_tiles.jpg`、`grey_roof_01.jpg`、
`bark_platanus.jpg`。

## 4. 代码库与字体

- Three.js 0.174，MIT 许可；许可文本随打包后的单文件 HTML 一并保留。
- 三维题字用系统字体（`simkai.ttf`、`msyhbd.ttc`、`arialbd.ttf`、`segoescb.ttf`）在构建时转为网格，
  仓库不包含字体文件；`src/titles.json` 为生成的题字数据。


建筑模型不包含照片或人像。使用地理数据请保留 © OpenStreetMap contributors 署名和 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 链接。模型未经测绘核验，请勿用作导航依据。
