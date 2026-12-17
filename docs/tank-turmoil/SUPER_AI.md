# TankTrouble-Local + SuperAI 改造版

## 在线链接

- **改造版（官方源码 + SuperAI）**：https://zouzhenghao.github.io/game/tank-turmoil/
- **轻量复刻版（秒开，约 2.5 秒）**：https://zouzhenghao.github.io/game/tank-turmoil-lite/ — 若只想快速对战或嫌源码版加载慢，用这个
- **源码**：https://github.com/zouzhenghao/game/tree/main/docs/tank-turmoil

线上已端到端验证：SuperAI 接管 AI、反弹预判解命中、可视化面板渲染均正常。

### 关于"训练"与加载慢

游戏里的**训练面板 / 发射源 / Vantage 基准测试**全部是上游原作者自带的功能（`training_mode.js`、`vantage_training_bench.js`、`training_configs/`），非本工程新增；SuperAI 模块 `super_ai.js` 内不含任何训练代码。训练面板不影响正常对战。

源码版本体庞大（435 个脚本、27MB 素材），加载慢的根因经实测分解如下：

| 优化项 | 状态 | 效果 |
|---|---|---|
| 6 首背景音乐 21MB → 单曲复用 | 已上线 | 下载从 21MB 降到约 14KB（原文件保留在 `assets/audio/original/`） |
| 训练配置 API（/api/training-configs/*）静态托管 404 | 已上线（早期 fetch 兜底） | 消除启动时的慢速 404 |
| 外网 webfont.js（googleapis，国内超时） | 已上线（已删除，本地字体兜底） | 消除外网阻塞 |
| 本地 HTTP 服务冷启动 | — | 实测 3.3 秒进入菜单，代码本身健康 |

在受限网络/代理环境下，GitHub Pages 的数百个小资源仍可能排队导致首屏约 1–2 分钟；直连通常快得多。**如需秒开，请直接用轻量复刻版链接**。

## 来源与许可

本工程完整搬自 GitHub 开源项目 [L-Shy-P/TankTrouble-Local](https://github.com/L-Shy-P/TankTrouble-Local)（MIT License，版权归原作者 L-Shy-P，见根目录 `LICENSE`）。

上游是 Tank Trouble 官方网页游戏的本地可运行克隆（版本基准 `RELEASE-2026-05-11-01`），自带 Vantage 预测树躲弹 AI、原始可读源码参考、本地 AJAX 服务与调试工作台。本改造**新增**高级 AI 模块与可视化层，不删改上游游戏逻辑。

> 官方游戏素材与原始代码版权归各自所有者。本工程仅供学习与本地娱乐，不用于商业分发官方资源。

## 本次改造

### 1. 高级 AI（`game_core/js/super_ai.js`）

把"反弹弹道"当成可计算的搜索问题，而非简单地朝敌人开火：

| 能力 | 做法 |
|---|---|
| 反弹弹道预判 | 射线与墙多边形求交 + 镜面反射（最多 4 次），两阶段选角：72 条粗筛 + 4×11 条精筛 |
| 移动靶提前量 | 读取对手速度，按飞行时间迭代二次瞄准（朴素打法约 16% → 提前量选角约 67%） |
| 自伤规避 | 弹丸第一次撞墙后才对自己致命，路径穿过自身圆时降权/否决 |
| 威胁预测 | 对每颗敌弹做带反弹轨迹，求最近距离与到达时间 |
| 躲弹 rollout | 8 方向短程模拟，按威胁距离评分选最安全方向 |
| 绕墙寻位 | 射线被挡时侧向偏转，保持可命中距离 |
| 道具利用 | 读取 `getCollectibles()`，无威胁时顺路拾取 14 单位内的可见道具 |
| 威胁分级 | 按到达时间分紧急（<0.75s）/预警（<1.4s）/观察，分别触发躲弹、警戒走位、常规决策 |
| 交战距离 | 贴脸（<4.5 单位）时后撤保持射界，避免被近身 |

墙几何按 maze 对象缓存，同一地图只构建一次边表；实测 AI 单帧决策约 1ms，可视化开启时仍保持 60 FPS。

### 3. 加载加速

上游预加载 6 首背景音乐共约 18MB，是首屏加载缓慢的主因（CDP 屏蔽音频后进入菜单从约 2 分钟降到 3.6 秒，已实测确认）。

`index.html` 顶部注入早期钩子：在 `window.Phaser` 被赋值的第一时间包装 `Loader.prototype.audio`，把所有大音乐重定向到最小的一首（`BalalaikaBlowoutFiltered.m4a`，1.4MB），浏览器只下载一次；短音效全部保留原样，游戏声音体验不受影响。原音频文件完整保留在 `assets/audio/`，删除钩子即可恢复原版。钩子早于任何游戏脚本执行，确保拦截所有音频加载。

决策优先级：**紧急躲弹 > 反弹/直射命中 > 绕墙寻位**。

墙几何直接复用上游 `VantageSandbox.getFusedWallShapes()`，与游戏物理同源，不另画一套地图；输入通过上游契约 `InputState.withState()` 提交。

**接入方式**：在页面末尾加载 `super_ai.js`，覆盖 `AIManager / VantageAIManager / HybridAIManager / KillfieldAIManager` 的 `create`，因此菜单里任选 AI 都会跑高级决策。原实现保留为回退路径。

### 2. 可视化调试层

游戏中按键：

- **V** — 开关弹道/轨迹可视化
- **Shift+V** — 同时观察双 AI
- **Tab** — 切换观察对象（调试开启时）

画面上叠加：

- 金色最佳弹道（标出反弹点与预计命中点）
- 橙色候选射线扇区（按评分着色）
- 红色来袭子弹威胁轨迹（按紧急/预警分色）
- 绿色躲避方向
- **青色渐隐连线：AI 实际走过的移动轨迹**
- **青色点线：子弹实际飞行轨迹，可与金色预测弹道直接对照**
- 黄色十字：提前量瞄准点；白色圆圈：预计命中点；紫色方框：道具位置

左侧面板实时显示当前状态、反弹次数、预计命中时间、瞄准误差、距敌距离、威胁弹数、决策帧数，以及**决策原因**（例如"借墙 2 次反弹 · 距敌 29.0"或"预警弹 1 发，侧向规避中"）。

叠加层按逻辑单位 ×20（上游格子像素）再经 `gameGroup` 缩放 0.54 与偏移（146,15）换算，并从坦克显示对象动态定标，与游戏画面严格对齐。

## 验证

浏览器端到端脚本 `tests/super_ai.test.js`（需先启动 `python server.py`，再用带 `--remote-debugging-port=9226` 的 Chrome 打开页面）验证 9 项：

- 页面重载、进入大厅、进入对局
- SuperAI 接管 AI 管理器
- AI 每帧持续决策
- AI 进入真实决策状态（反弹预判 / 绕墙寻位）
- AI 实际控制坦克运动
- 可视化层开启
- 决策面板渲染

实测证据：AI 在 74 帧内持续决策，选中 3 次反弹的命中解（预计命中 3.45s）；坦克朝向变化 0.49 弧度。

## 运行

```bash
cd game_core
python server.py
# 浏览器打开 http://127.0.0.1:8000/
# 1 player → Local game → 选操作方式 → 开打后按 V
```

也可双击 `game_core/启动游戏.bat`。

## 文件

- `game_core/index.html` — 入口（末尾新增一行 script 引入 super_ai.js）
- `game_core/js/super_ai.js` — 本次新增：高级 AI + 可视化
- `game_core/index.html` — 原版入口（66 个外链脚本）
- `game_core/index-fast.html` — 内联加速版入口（0 外链脚本，由 `tools/build-fast.js` 生成）
- `game_core/tools/build-fast.js` — 内联构建脚本，改完 super_ai.js 后重跑即可
- `game_core/js/*` — 上游完整运行时（含 Vantage 模块）
- `game_core/original_js/` — 上游可读源码参考
- `game_core/assets/` — 上游游戏素材
- `tests/super_ai.test.js` — 端到端验证（支持 `CDP_PORT`、`SKIP_RELOAD` 环境变量）
- `tests/perf.test.js` — 帧率与决策耗时实测
- `tests/load-perf.test.js` — 原版/内联版加载耗时对比
- `LICENSE` / `README.md` — 上游许可与说明（原样保留）
