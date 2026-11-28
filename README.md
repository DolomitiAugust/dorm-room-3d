# 房间建模笔记

**公开访问网址**　[https://dolomitiaugust.github.io/dorm-room-3d/](https://dolomitiaugust.github.io/dorm-room-3d/)

[下载 GLB 模型](https://dolomitiaugust.github.io/dorm-room-3d/dorm-room.glb)

[查看黑帘床尾](https://dolomitiaugust.github.io/dorm-room-3d/#bed-end) · [查看左侧书桌](https://dolomitiaugust.github.io/dorm-room-3d/#left) · [查看右侧书桌](https://dolomitiaugust.github.io/dorm-room-3d/#right) · [查看阳台洗漱区](https://dolomitiaugust.github.io/dorm-room-3d/#balcony) · [从走廊看入口](https://dolomitiaugust.github.io/dorm-room-3d/#entrance)

![寝室、阳台和卫生间的三维剖视图](https://dolomitiaugust.github.io/dorm-room-3d/preview.webp)

模型根据 19 张照片确定布局，再用 Three.js 生成几何和材质。两侧带床帘的床沿过道摆放，靠灰门一端是书桌和挂衣架。左书架背靠灰门所在墙面，开口朝床和阳台。右书架沿长墙摆在蓝帘床尾。另一端的玻璃门通向阳台，面向栏杆时，左边是洗手台，右边是带淋浴和蹲厕的卫生间。所有尺寸均按照片估算。围帘内部和室外楼景缺少完整依据，已简化。发布的纹理由程序绘制，原始照片保存在本机。

黑帘床尾有灰色拉链网纱，行李箱上搭着两件外套。左桌的柜门敞开，柜内放着金属层架和书，台灯照向显示器后方。右桌紧挨蓝色床帘，桌上放着合起的笔记本和独立支起的平板，上方搁板摆着一大一小两台风扇。

从走廊看，灰门退在门洞里，外侧把手靠门扇右边。门右的黑框横窗、窗下的 606 门牌与深灰色门槛取自门外照片。门洞深度和窗高按照片比例估算，走廊只建了门前拍到的一段。

## 阅读图页

从空间总览中的 A 至 E 标记或下方五张局部图版，可直接进入左右书桌、黑帘床尾、阳台洗漱区及走廊入口的近景。平面索引中的红色箭头随观察位置变化，图页旁的笔记说明当前视角对应的照片细节。

- 选择观察位置可切换总览、俯视、室内和走廊机位。拖动旋转视角，滚轮或双指缩放。
- 选择“自由走动”进入第一人称。拖动环视，用 WASD、方向键或屏幕方向按钮行走。选择“退出走动”或按 Esc 返回。
- 玻璃门和卫生间门在模型中半开，可以从寝室过道走到阳台，再转向卫生间。卫生间门靠近外栏杆，向卫生间内开启。

## 本地运行

安装 Node.js 和 npm 后，在仓库根目录运行：

```sh
npm ci
npm run build
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

浏览器打开 `http://127.0.0.1:8000/`。网页运行时所需的脚本均随站点提供。

## 更新模型

| 文件 | 内容 |
| --- | --- |
| `src/room.js` | 主体墙面、两扇门、空调、风扇和灯具 |
| `src/entrance.js` | 入口外立面、门洞、门槛、横窗和门牌 |
| `src/beds.js` | 床架、程序生成的图案和褶皱床帘 |
| `src/bed-end-detail.js` | 黑帘床尾网纱、行李箱、衣物和纸袋 |
| `src/left-desk-detail.js`、`src/right-desk-detail.js` | 两张书桌各自的设备、收纳和椅子 |
| `src/furniture-finishes.js` | 家具木纹与织物纹理 |
| `src/furniture.js` | 书桌柜、椅子、行李和双层挂衣架 |
| `src/balcony.js` | 阳台、洗手台、实时镜面、晾衣物和栏杆 |
| `src/bathroom.js` | 卫生间、淋浴、蹲厕和排气扇 |
| `src/notebook-plan.js` | 平面索引图、门扇开启方向和观察点 |
| `src/viewer.js`、`src/walk.js` | 视角、墙体剖切、空间示意图与走动范围 |

改动后运行 `npm run build` 更新网页。如需同步可下载模型，在本地打开 `http://127.0.0.1:8000/?export`，于浏览器开发者控制台运行 `await window.exportDormModel()`，用下载的文件更新 `docs/dorm-room.glb`。导出包含完整墙面和顶面。镜面在网页里实时反射，在 GLB 中使用可移植的金属材质。每次推送到 main，GitHub Actions 会重新构建网页，在 Chromium 中检查十个视角和走动操作，生成模型、总览图和五张局部图版，并将验证通过的版本部署到 GitHub Pages。
