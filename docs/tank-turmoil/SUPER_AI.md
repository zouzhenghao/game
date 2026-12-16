# TankTrouble-Local + SuperAI 改造版

## 在线链接

- **改造版（官方源码 + SuperAI）**：https://zouzhenghao.github.io/game/tank-turmoil/
- **旧版复刻备份**：https://zouzhenghao.github.io/game/tank-turmoil-classic/
- **源码**：https://github.com/zouzhenghao/game/tree/main/docs/tank-turmoil

线上已端到端验证：SuperAI 接管 AI、反弹预判解命中、可视化面板渲染均正常。上游游戏有 435 个脚本标签与 27MB 素材，GitHub Pages 首次加载约需 1–2 分钟，请耐心等待进入菜单。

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

决策优先级：**紧急躲弹 > 反弹/直射命中 > 绕墙寻位**。

墙几何直接复用上游 `VantageSandbox.getFusedWallShapes()`，与游戏物理同源，不另画一套地图；输入通过上游契约 `InputState.withState()` 提交。

**接入方式**：在页面末尾加载 `super_ai.js`，覆盖 `AIManager / VantageAIManager / HybridAIManager / KillfieldAIManager` 的 `create`，因此菜单里任选 AI 都会跑高级决策。原实现保留为回退路径。

### 2. 可视化调试层

游戏中按键：

- **V** — 开关弹道/轨迹可视化
- **Shift+V** — 同时观察双 AI
- **Tab** — 切换观察对象（调试开启时）

画面上叠加：金色最佳弹道（标出反弹点）、橙色候选射线扇区（按评分着色）、红色来袭子弹威胁轨迹、绿色躲避方向；左侧面板实时显示当前状态、反弹次数、预计命中时间、瞄准误差、威胁弹数与决策帧数。

叠加层使用 `gameGroup` 的缩放（0.54）与偏移（146,15）做世界坐标到屏幕坐标的换算，与游戏画面严格对齐。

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
- `game_core/js/*` — 上游完整运行时（含 Vantage 模块）
- `game_core/original_js/` — 上游可读源码参考
- `game_core/assets/` — 上游游戏素材
- `tests/super_ai.test.js` — 本次新增：端到端验证脚本
- `LICENSE` / `README.md` — 上游许可与说明（原样保留）
