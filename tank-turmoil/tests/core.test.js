/* core.js 单元测试：node tests/core.test.js */
'use strict';
var TC = require('../js/core.js');
var pass = 0, fail = 0;
function ok(cond, name, detail) {
  if (cond) { pass++; console.log('  PASS  ' + name); }
  else { fail++; console.log('  FAIL  ' + name + (detail ? '  -> ' + detail : '')); }
}
function near(a, b, eps) { return Math.abs(a - b) <= (eps || 1e-6); }

console.log('\n[1] circleRect 碰撞与法线');
(function () {
  var c = TC.circleRect(93, 105, 5, 95, 100, 10, 10); // 圆心在矩形左外侧
  ok(c.hit && near(c.nx, -1) && near(c.ny, 0), '左侧碰撞法线指向 -X', JSON.stringify(c));
  var c2 = TC.circleRect(100, 90, 5, 95, 95, 10, 10); // 从上接近
  ok(c2.hit && near(c2.ny, -1), '上方碰撞法线指向 -Y', JSON.stringify(c2));
  var miss = TC.circleRect(200, 200, 5, 95, 95, 10, 10);
  ok(!miss.hit, '远处不相交');
})();

console.log('\n[2] reflect 镜面反射');
(function () {
  var a = TC.reflect(1, 0, -1, 0); // 向右撞左法线墙 -> 反向
  ok(near(a.vx, -1) && near(a.vy, 0), '水平撞墙反向', JSON.stringify(a));
  var b = TC.reflect(1, 1, 0, -1); // 向右下撞上墙(Y法线-1) -> Y反向
  ok(near(b.vx, 1) && near(b.vy, -1), '撞水平墙仅 Y 反向', JSON.stringify(b));
  var c = TC.reflect(-1, 0, -1, 0); // 已经离开墙不反射
  ok(near(c.vx, -1), '背离墙时不重复反射', JSON.stringify(c));
})();

console.log('\n[3] stepBullet 撞墙反弹');
(function () {
  var walls = TC.buildWalls(0); // 经典竞技场，外边框在 col0/23,row0/15
  var b = { x: 60, y: 100, vx: -400, vy: 0, bounces: 0 }; // 从 x=60 向左撞 x=40 的内墙? col1 空, col0 是墙(x0-40)
  var n = TC.stepBullet(b, walls, 0.2);
  ok(b.vx > 0, '向左撞左外边框后向右反弹', 'vx=' + b.vx.toFixed(1));
  ok(n >= 1, '记录到反弹次数', 'n=' + n);
  ok(b.x >= 40, '子弹未穿出墙体', 'x=' + b.x.toFixed(1));

  // 斜向撞水平墙
  var b2 = { x: 200, y: 60, vx: 200, vy: -300, bounces: 0 };
  TC.stepBullet(b2, walls, 0.2);
  ok(b2.vy > 0, '斜向撞上边框后 Y 反向', 'vy=' + b2.vy.toFixed(1));
  ok(b2.vx > 0, '斜向撞墙保留 X 分量', 'vx=' + b2.vx.toFixed(1));
})();

console.log('\n[4] moveTank 不穿墙 + 滑动');
(function () {
  var walls = TC.buildWalls(0);
  var t = { x: 60, y: 100 };
  TC.moveTank(t, walls, -300, 0, 0.5); // 向左冲
  ok(t.x >= TC.CONFIG.TANK_R - 0.5, '坦克被左边框挡住未穿出', 'x=' + t.x.toFixed(1));
  var t2 = { x: 100, y: 100 };
  TC.moveTank(t2, walls, -200, -200, 0.5);
  ok(t2.x >= TC.CONFIG.TANK_R - 0.5 && t2.y >= TC.CONFIG.TANK_R - 0.5, '斜向冲角落不穿墙',
     'x=' + t2.x.toFixed(1) + ',y=' + t2.y.toFixed(1));
})();

console.log('\n[5] aiDecide 确定性与行为');
(function () {
  var walls = TC.buildWalls(0);
  var self = { id: 1, x: 200, y: 300, angle: 0 };
  var enemy = { x: 700, y: 300, vx: 0, vy: 0 };
  var d1 = TC.aiDecide(self, enemy, [], walls, TC.DIFFICULTY.NORMAL);
  var d2 = TC.aiDecide(self, enemy, [], walls, TC.DIFFICULTY.NORMAL);
  ok(JSON.stringify(d1) === JSON.stringify(d2), '相同输入结果确定', JSON.stringify(d1));
  ok(d1.turn > 0, '敌人在右方时向右转', 'turn=' + d1.turn.toFixed(2));
  ok(typeof d1.fire === 'boolean', 'fire 为布尔值');

  // 有威胁子弹时倾向于躲避（产生 move）
  var threat = { owner: 2, x: 430, y: 300, vx: -400, vy: 0 }; // 从右朝坦克飞来
  var d3 = TC.aiDecide(self, enemy, [threat], walls, TC.DIFFICULTY.INSANE);
  ok(d3.threat === true && d3.move !== 0, '检测到威胁并采取移动', JSON.stringify(d3));
})();

console.log('\n[6] 地图与道具');
(function () {
  var sp = TC.spawnPoints(0);
  ok(sp.length === 2 && sp[0].x < sp[1].x, '两个出生点分布正确', JSON.stringify(sp));
  var walls = TC.buildWalls(1);
  ok(TC.isWallTile(walls, 0, 0) && TC.isWallTile(walls, 23, 15), '外边框封闭');
  var seed = 1;
  function rng() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
  var pos = TC.randomPowerPos(walls, rng);
  ok(pos && !TC.isWallTile(walls, Math.floor(pos.x / 40), Math.floor(pos.y / 40)), '道具生成在空地',
     JSON.stringify(pos));
  ok(TC.POWER_LABEL[pos.type] && TC.POWER_COLOR[pos.type], '道具类型有标签与配色');
})();

console.log('\n[7] 超级外挂：口令匹配');
(function () {
  var code = TC.CHEAT_CODES.p1;
  ok(TC.matchCode(code, code), '完整 p1 口令匹配');
  ok(TC.matchCode(['x'].concat(code), code), '带前缀的口令仍匹配（取末尾）');
  ok(!TC.matchCode(code.slice(0, 9), code), '不完整口令不匹配');
  ok(!TC.matchCode(code, TC.CHEAT_CODES.p2), 'p1 口令不等于 p2 口令');
  ok(TC.CHEAT_WORDS.indexOf('超级牛逼') >= 0 && TC.CHEAT_WORDS.indexOf('godmode') >= 0, '文字口令包含预期值');
})();

console.log('\n[8] 超级外挂：cheatDecide 自动游玩决策');
(function () {
  var walls = TC.buildWalls(0);
  var self = { id: 1, x: 200, y: 300, angle: 0 };
  var enemy = { x: 700, y: 300, vx: 0, vy: 0 };
  var d1 = TC.cheatDecide(self, enemy, [], walls);
  var d2 = TC.cheatDecide(self, enemy, [], walls);
  ok(JSON.stringify(d1) === JSON.stringify(d2), '外挂决策确定性', JSON.stringify(d1));
  ok(d1.turn > 0, '敌人偏右时向右转', 'turn=' + d1.turn.toFixed(2));
  ok(d1.move > 0, '距离远时主动前进', 'move=' + d1.move);
  // 朝向已对准且视线通畅时应开火（选顶部走廊 y=40，x100→800 无内墙）
  var corridorEnemy = { x: 800, y: 40, vx: 0, vy: 0 };
  var aimed = { id: 1, x: 100, y: 40, angle: Math.PI / 2 }; // 朝右
  var dAim = TC.cheatDecide(aimed, corridorEnemy, [], walls);
  ok(dAim.fire === true, '瞄准敌人后自动开火', JSON.stringify(dAim));
  // 有威胁子弹时躲避
  var threat = { owner: 2, x: 430, y: 300, vx: -400, vy: 0 };
  var dThreat = TC.cheatDecide(self, enemy, [threat], walls);
  ok(dThreat.threat === true && dThreat.move > 0, '检测威胁并闪避', JSON.stringify(dThreat));
})();

console.log('\n结果: ' + pass + ' 通过, ' + fail + ' 失败\n');
if (fail > 0) process.exit(1);
