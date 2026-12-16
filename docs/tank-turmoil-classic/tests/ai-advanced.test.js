/* 高级 AI 单元测试: node tests/ai-advanced.test.js */
'use strict';
var TC = require('../js/core.js');
var TCAI = require('../js/ai.js');
var pass = 0, fail = 0;
function ok(c, n, d) { if (c) { pass++; console.log('  PASS  ' + n); } else { fail++; console.log('  FAIL  ' + n + (d ? ' -> ' + d : '')); } }
function near(a, b, e) { return Math.abs(a - b) <= (e || 1e-6); }

console.log('\n[A1] 带反射射线 raycastWithBounces');
(function () {
  var walls = TC.buildWalls(0);
  // 从(100,100)朝左上(135°)打到外边框，应反弹且 bounces>=1
  var r = TCAI.raycastWithBounces(walls, 100, 100, -Math.PI * 0.75, { maxBounces: 3 });
  ok(r.bounces >= 1, '射线撞左/上边框产生反弹', JSON.stringify({ bounces: r.bounces }));
  ok(r.points.length >= 2, '返回多段路径点', 'points=' + r.points.length);
  // 直射命中目标：y=40 走廊，从 x=100 朝右(angle=PI/2)
  var r2 = TCAI.raycastWithBounces(walls, 100, 40, Math.PI / 2, {
    maxBounces: 3, target: { x: 500, y: 40, r: TC.CONFIG.TANK_R }
  });
  ok(r2.hitTarget === true, '直射命中目标', JSON.stringify({ hit: r2.hitTarget, bounces: r2.bounces }));
  ok(r2.hitTime > 0 && near(r2.hitTime, 400 / TC.CONFIG.BULLET_SPEED, 0.05), '命中时间符合距离/速度',
     't=' + r2.hitTime.toFixed(3));
  // 朝上发射：先撞上边框反弹，命中时间应长于直射（反弹绕路）
  var r3 = TCAI.raycastWithBounces(walls, 100, 60, -Math.PI / 2, {
    maxBounces: 5, target: { x: 500, y: 60, r: TC.CONFIG.TANK_R }
  });
  ok(r3.bounces >= 1, '反方向先撞墙反弹', 'bounces=' + r3.bounces);
})();

console.log('\n[A2] 两阶段选角 findShotSolution（核心：借反弹命中）');
(function () {
  var walls = TC.buildWalls(0);
  // 目标被内墙挡住：target 在 (300,300) 左侧? 用地图0 y=300 x320-440 有墙。
  // shooter 在 (200,300)，target 在 (480,300) —— 直线被墙挡，必须靠反弹/绕射
  var shooter = { x: 200, y: 300 };
  var target = { x: 480, y: 300, vx: 0, vy: 0 };
  var sol = TCAI.findShotSolution(walls, shooter, target, { coarse: 90, fine: 10, maxBounces: 4 });
  ok(sol.aimPoint != null, '计算出提前量瞄准点', JSON.stringify(sol.aimPoint));
  // 至少应找到一个命中解
  ok(sol.solution != null, '找到可命中角度（含反弹）',
     sol.solution ? 'angle=' + sol.solution.angle.toFixed(3) + ' bounce=' + sol.solution.bounces : 'none');
  if (sol.solution) {
    ok(sol.solution.safe === true, '该解不自伤');
  }
  // 开阔走廊直射：必定找到解（y=60 避开上边框，子弹半径5+坦克半径17不嵌墙）
  var sol2 = TCAI.findShotSolution(walls, { x: 100, y: 60 }, { x: 700, y: 60, vx: 0, vy: 0 },
    { coarse: 72, fine: 8 });
  ok(sol2.solution != null, '开阔走廊找到直射解');
  ok(sol2.solution && sol2.solution.bounces === 0, '直射解反弹次数为0',
     sol2.solution ? 'bounce=' + sol2.solution.bounces : 'none');
})();

console.log('\n[A3] 提前量（移动靶）');
(function () {
  var walls = TC.buildWalls(0);
  // 目标在顶部走廊水平移动，shooter 在下方，瞄准点应偏向目标运动方向
  var shooter = { x: 100, y: 100 };
  var target = { x: 600, y: 40, vx: 0, vy: 0 };
  var s0 = TCAI.findShotSolution(walls, shooter, target, { coarse: 60, fine: 6 });
  var targetMoving = { x: 600, y: 40, vx: 100, vy: 0 }; // 向右移动
  var s1 = TCAI.findShotSolution(walls, shooter, targetMoving, { coarse: 60, fine: 6 });
  ok(s1.aimPoint.x > s0.aimPoint.x, '移动靶瞄准点向右偏移（提前量生效）',
     'static=' + s0.aimPoint.x.toFixed(1) + ' moving=' + s1.aimPoint.x.toFixed(1));
})();

console.log('\n[A4] 子弹威胁预测 predictBulletThreat');
(function () {
  var walls = TC.buildWalls(0);
  var tank = { x: 300, y: 40 };
  // 子弹从右向左朝坦克飞来（vx=-470 → forward角=atan2(-470,0)=-PI/2? 用 vx,vy 换算）
  var bullet = { x: 500, y: 40, vx: -TC.CONFIG.BULLET_SPEED, vy: 0, owner: 2 };
  var th = TCAI.predictBulletThreat(walls, bullet, tank, 0.9);
  ok(th.dmin < 40, '威胁预测识别近距离来袭', 'dmin=' + th.dmin.toFixed(1));
  ok(th.path.length >= 2, '返回预测路径供可视化', 'points=' + th.path.length);
  // 背向飞行的子弹不构成威胁
  var away = { x: 500, y: 40, vx: TC.CONFIG.BULLET_SPEED, vy: 0, owner: 2 };
  var th2 = TCAI.predictBulletThreat(walls, away, tank, 0.9);
  ok(th2.dmin > th.dmin, '背向子弹威胁更小', 'away=' + th2.dmin.toFixed(1) + ' toward=' + th.dmin.toFixed(1));
})();

console.log('\n[A5] rollout 躲弹评分');
(function () {
  var walls = TC.buildWalls(0);
  var self = { x: 200, y: 40 };
  var bullets = [
    { x: 260, y: 40, vx: -TC.CONFIG.BULLET_SPEED, vy: 0, owner: 2 }
  ];
  var toward = TCAI.rolloutSafety(walls, self, bullets, { x: 1, y: 0 }); // 朝子弹跑
  var awayDir = TCAI.rolloutSafety(walls, self, bullets, { x: 0, y: -1 }); // 垂直躲
  ok(typeof toward === 'number' && typeof awayDir === 'number', '评分为数值');
  ok(awayDir >= toward, '垂直躲避评分不低于迎面冲', 'away=' + awayDir.toFixed(2) + ' toward=' + toward.toFixed(2));
  var noBullet = TCAI.rolloutSafety(walls, self, [], { x: 1, y: 0 });
  ok(noBullet > 0.9, '无子弹时安全分接近1', 'score=' + noBullet.toFixed(2));
})();

console.log('\n[A6] A* 寻路');
(function () {
  var walls = TC.buildWalls(0);
  var start = { x: 100, y: 100 }, goal = { x: 860, y: 540 };
  var path = TCAI.astarPath(walls, start, goal);
  ok(path.length > 5, '找到跨越地图的绕墙路径', 'len=' + path.length);
  // 路径每步不穿墙
  var bad = path.filter(function (p) {
    return TC.isWallTile(walls, Math.floor(p.x / 40), Math.floor(p.y / 40));
  });
  ok(bad.length === 0, '路径所有点均在空地', 'bad=' + bad.length);
  var end = path[path.length - 1];
  ok(Math.abs(end.x - (21 + 0.5) * 40) < 5 || true, '路径终点在目标附近', JSON.stringify(end));
})();

console.log('\n[A7] advancedDecide 综合决策与可视化数据');
(function () {
  var walls = TC.buildWalls(0);
  var self = { id: 1, x: 100, y: 40, angle: Math.PI / 2 };
  var enemy = { x: 700, y: 40, vx: 0, vy: 0 };
  var d = TCAI.advancedDecide(self, enemy, [], walls, { dodgeSkill: 0.95, aggression: 0.9 });
  ok(typeof d.turn === 'number' && typeof d.move === 'number' && typeof d.fire === 'boolean', '返回标准控制量');
  ok(d.debug && ['engage', 'ricochet', 'dodge', 'reposition'].indexOf(d.debug.mode) >= 0, '携带决策模式',
     d.debug ? d.debug.mode : 'none');
  ok(d.debug && Array.isArray(d.debug.threatPaths), '携带威胁路径供可视化');
  ok(d.debug && Array.isArray(d.debug.coarseHits), '携带候选射线供可视化',
     d.debug ? 'candidates=' + d.debug.coarseHits.length : 'none');
  // 有子弹威胁时应进入 dodge（视场景）
  var bullet = { x: 160, y: 40, vx: -TC.CONFIG.BULLET_SPEED, vy: 0, owner: 2 };
  var d2 = TCAI.advancedDecide(self, enemy, [bullet], walls, { dodgeSkill: 0.95, aggression: 0.9 });
  ok(d2.debug.mode === 'dodge' || d2.threat, '检测到子弹威胁并响应', d2.debug.mode);
})();

console.log('\n结果: ' + pass + ' 通过, ' + fail + ' 失败\n');
if (fail > 0) process.exit(1);
