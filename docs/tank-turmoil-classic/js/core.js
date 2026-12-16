/*
 * core.js — Tank Trouble 复刻：纯逻辑层（无 DOM 依赖）
 * 可在浏览器挂到 window.TC，也可在 Node 里 require 做单元测试。
 * 坐标单位：像素。逻辑画布 960x640，网格 24x16，每格 40px。
 */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.TC = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function () {
  'use strict';

  var CONFIG = {
    VIEW_W: 960,
    VIEW_H: 640,
    TILE: 40,
    COLS: 24,
    ROWS: 16,
    TANK_R: 17,
    BULLET_R: 5,
    TANK_SPEED: 148,          // px/s 前进后退
    TANK_TURN: 3.5,           // rad/s 转向
    BULLET_SPEED: 470,        // px/s
    FIRE_CD: 0.52,            // s 普通射速
    RESPAWN_DELAY: 1.15,      // s
    SPAWN_INVULN: 2.0,        // s
    LIVES: 3,
    WIN_SCORE: 10,
    POWER_INTERVAL: [8, 12],  // s 随机区间
    POWER_MAX: 2,
    POWER_LIFE: 14,           // s 场上道具存在时间
    BUFF_TIME: 9,             // s 拾取增益持续时间
    MAX_BOUNCES: 12
  };

  // ---------- 数学工具 ----------
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function len(x, y) { return Math.sqrt(x * x + y * y); }
  function normAngle(a) {
    var TAU = Math.PI * 2;
    a = a % TAU;
    if (a < 0) a += TAU;
    return a;
  }
  function angleDiff(a, b) { // (-PI, PI]
    var d = normAngle(a - b);
    if (d > Math.PI) d -= Math.PI * 2;
    return d;
  }
  // 前向向量：angle=0 指向屏幕上方，顺时针增大
  function forward(angle) { return { x: Math.sin(angle), y: -Math.cos(angle) }; }

  // ---------- 地图 ----------
  // 墙体用 tile 矩形 [col,row,w,h] 表示；外边框自动补齐。
  var MAPS = [
    {
      name: '经典竞技场',
      desc: '对称四角，最贴近原作手感',
      blocks: [[4, 3, 3, 2], [17, 3, 3, 2], [8, 6, 2, 2], [14, 6, 2, 2],
               [8, 10, 2, 2], [14, 10, 2, 2], [4, 11, 3, 2], [17, 11, 3, 2]],
      spawns: [{ x: 2.5, y: 2.5, angle: Math.PI * 0.25 }, { x: 21.5, y: 13.5, angle: Math.PI * 1.25 }]
    },
    {
      name: '十字回廊',
      desc: '中央十字，四角迂回,反弹路线丰富',
      blocks: [[10, 2, 4, 3], [10, 11, 4, 3], [2, 7, 3, 2], [19, 7, 3, 2],
               [7, 5, 2, 2], [15, 9, 2, 2]],
      spawns: [{ x: 2.5, y: 2.5, angle: Math.PI * 0.25 }, { x: 21.5, y: 13.5, angle: Math.PI * 1.25 }]
    },
    {
      name: '弹射工厂',
      desc: '密集立柱，考验反弹预判',
      blocks: [[5, 4, 2, 1], [10, 3, 1, 2], [17, 4, 2, 1], [4, 9, 2, 1],
               [11, 10, 1, 2], [18, 9, 2, 1], [7, 7, 1, 1], [16, 7, 1, 1],
               [11, 6, 1, 1], [12, 6, 1, 1]],
      spawns: [{ x: 2.5, y: 2.5, angle: Math.PI * 0.25 }, { x: 21.5, y: 13.5, angle: Math.PI * 1.25 }]
    },
    {
      name: '双环迷宫',
      desc: '环形墙体，包抄与反包抄',
      blocks: [[7, 3, 10, 1], [7, 12, 10, 1], [7, 3, 1, 10], [16, 3, 1, 10],
               [10, 6, 4, 4]],
      spawns: [{ x: 3.5, y: 8, angle: 0 }, { x: 20.5, y: 8, angle: Math.PI }]
    },
    {
      name: '回音长廊',
      desc: '纵向长廊，反弹弹道极长，预判党的主场',
      blocks: [[6, 2, 1, 5], [6, 9, 1, 5], [17, 2, 1, 5], [17, 9, 1, 5],
               [10, 4, 4, 1], [10, 11, 4, 1], [11, 7, 2, 2]],
      spawns: [{ x: 3.5, y: 8, angle: 0 }, { x: 20.5, y: 8, angle: Math.PI }]
    },
    {
      name: '四角要塞',
      desc: '四角掩体，绕行与伏击并存',
      blocks: [[3, 3, 4, 1], [3, 3, 1, 4], [17, 3, 4, 1], [20, 3, 1, 4],
               [3, 12, 4, 1], [3, 9, 1, 4], [17, 12, 4, 1], [20, 9, 1, 4],
               [10, 7, 4, 2]],
      spawns: [{ x: 8.5, y: 2.5, angle: Math.PI * 0.25 }, { x: 15.5, y: 13.5, angle: Math.PI * 1.25 }]
    }
  ];

  // 生成墙体 tile 集合（键 "col,row"）
  function buildWalls(mapIndex) {
    var map = MAPS[mapIndex] || MAPS[0];
    var set = Object.create(null);
    function add(c, r) { if (c >= 0 && c < CONFIG.COLS && r >= 0 && r < CONFIG.ROWS) set[c + ',' + r] = true; }
    var c, r;
    for (c = 0; c < CONFIG.COLS; c++) { add(c, 0); add(c, CONFIG.ROWS - 1); }
    for (r = 0; r < CONFIG.ROWS; r++) { add(0, r); add(CONFIG.COLS - 1, r); }
    map.blocks.forEach(function (b) {
      for (c = b[0]; c < b[0] + b[2]; c++) for (r = b[1]; r < b[1] + b[3]; r++) add(c, r);
    });
    return set;
  }
  function wallRect(c, r) { return { x: c * CONFIG.TILE, y: r * CONFIG.TILE, w: CONFIG.TILE, h: CONFIG.TILE }; }
  function isWallTile(walls, c, r) { return !!walls[c + ',' + r]; }

  // 出生点（像素坐标）
  function spawnPoints(mapIndex) {
    var map = MAPS[mapIndex] || MAPS[0];
    return map.spawns.map(function (s) {
      return { x: s.x * CONFIG.TILE, y: s.y * CONFIG.TILE, angle: s.angle };
    });
  }

  // ---------- 碰撞 ----------
  // 圆 vs 轴对齐矩形。返回 {hit,nx,ny,depth}，法线由矩形指向圆心。
  function circleRect(cx, cy, r, rx, ry, rw, rh) {
    var closestX = clamp(cx, rx, rx + rw);
    var closestY = clamp(cy, ry, ry + rh);
    var dx = cx - closestX, dy = cy - closestY;
    var d2 = dx * dx + dy * dy;
    if (d2 > r * r) return { hit: false, nx: 0, ny: 0, depth: 0 };
    if (d2 > 1e-9) {
      var d = Math.sqrt(d2);
      return { hit: true, nx: dx / d, ny: dy / d, depth: r - d };
    }
    // 圆心落在矩形内：选最小穿透轴推出
    var dl = cx - rx, dr = rx + rw - cx, dt = cy - ry, db = ry + rh - cy;
    var m = Math.min(dl, dr, dt, db);
    if (m === dl) return { hit: true, nx: -1, ny: 0, depth: r + dl };
    if (m === dr) return { hit: true, nx: 1, ny: 0, depth: r + dr };
    if (m === dt) return { hit: true, nx: 0, ny: -1, depth: r + dt };
    return { hit: true, nx: 0, ny: 1, depth: r + db };
  }

  function nearTiles(x, y, r) {
    var t = CONFIG.TILE;
    var c0 = Math.floor((x - r) / t), c1 = Math.floor((x + r) / t);
    var r0 = Math.floor((y - r) / t), r1 = Math.floor((y + r) / t);
    var out = [];
    for (var c = c0; c <= c1; c++) for (var r = r0; r <= r1; r++) out.push([c, r]);
    return out;
  }

  // 反射速度向量（镜面反射）；仅当速度朝向墙内时反射
  function reflect(vx, vy, nx, ny) {
    var dot = vx * nx + vy * ny;
    if (dot < 0) return { vx: vx - 2 * dot * nx, vy: vy - 2 * dot * ny };
    return { vx: vx, vy: vy };
  }

  // 子弹推进：分步 + 撞墙镜面反弹，返回反弹次数
  function stepBullet(b, walls, dt) {
    var speed = len(b.vx, b.vy);
    if (speed < 1e-6) return 0;
    var maxStep = Math.max(1, Math.ceil(speed * dt / (CONFIG.BULLET_R * 0.9)));
    var sub = dt / maxStep;
    var bounces = 0;
    for (var i = 0; i < maxStep; i++) {
      b.x += b.vx * sub;
      b.y += b.vy * sub;
      var tiles = nearTiles(b.x, b.y, CONFIG.BULLET_R);
      for (var j = 0; j < tiles.length; j++) {
        var c = tiles[j][0], r = tiles[j][1];
        if (!isWallTile(walls, c, r)) continue;
        var rc = wallRect(c, r);
        var col = circleRect(b.x, b.y, CONFIG.BULLET_R, rc.x, rc.y, rc.w, rc.h);
        if (!col.hit) continue;
        b.x += col.nx * (col.depth + 0.01);
        b.y += col.ny * (col.depth + 0.01);
        var rv = reflect(b.vx, b.vy, col.nx, col.ny);
        b.vx = rv.vx; b.vy = rv.vy;
        bounces++;
        break; // 每个子步最多处理一次反弹，避免抖动
      }
      if (bounces > 0 && b.bounces + bounces > CONFIG.MAX_BOUNCES) break;
    }
    return bounces;
  }

  // 坦克移动：分步 + 碰撞推出（滑动），不反弹
  function moveTank(t, walls, vx, vy, dt) {
    var speed = len(vx, vy);
    var steps = Math.max(1, Math.ceil(speed * dt / (CONFIG.TANK_R * 0.5)));
    var sub = dt / steps;
    for (var i = 0; i < steps; i++) {
      t.x += vx * sub;
      t.y += vy * sub;
      var tiles = nearTiles(t.x, t.y, CONFIG.TANK_R);
      for (var j = 0; j < tiles.length; j++) {
        var c = tiles[j][0], r = tiles[j][1];
        if (!isWallTile(walls, c, r)) continue;
        var rc = wallRect(c, r);
        var col = circleRect(t.x, t.y, CONFIG.TANK_R, rc.x, rc.y, rc.w, rc.h);
        if (!col.hit) continue;
        t.x += col.nx * col.depth;
        t.y += col.ny * col.depth;
      }
    }
    t.x = clamp(t.x, CONFIG.TANK_R, CONFIG.VIEW_W - CONFIG.TANK_R);
    t.y = clamp(t.y, CONFIG.TANK_R, CONFIG.VIEW_H - CONFIG.TANK_R);
    return t;
  }

  // 直线视线：从 (x1,y1) 到 (x2,y2) 是否无墙遮挡（用于 AI 瞄准与激光）
  function lineOfSight(walls, x1, y1, x2, y2) {
    var d = len(x2 - x1, y2 - y1);
    if (d < 1) return true;
    var steps = Math.ceil(d / (CONFIG.TILE * 0.4));
    for (var i = 1; i < steps; i++) {
      var f = i / steps;
      var x = x1 + (x2 - x1) * f, y = y1 + (y2 - y1) * f;
      if (isWallTile(walls, Math.floor(x / CONFIG.TILE), Math.floor(y / CONFIG.TILE))) return false;
    }
    return true;
  }

  // 判断子弹是否威胁到某坦克（沿速度方向且距离近）
  function bulletThreat(b, tank, horizon) {
    var dx = tank.x - b.x, dy = tank.y - b.y;
    var dist = len(dx, dy);
    if (dist > horizon || dist < 1e-6) return false;
    var speed = len(b.vx, b.vy);
    if (speed < 1e-6) return false;
    var dot = (dx * b.vx + dy * b.vy) / (dist * speed);
    return dot > 0.86; // 大致朝向坦克
  }

  // ---------- AI 决策（莱卡 Laika） ----------
  // 返回 { turn: -1..1, move: -1..1, fire: bool }
  // 纯函数：给定状态与难度参数，结果确定，便于测试。
  function aiDecide(self, enemy, bullets, walls, params) {
    params = params || {};
    var aimError = params.aimError != null ? params.aimError : 0.06;
    var dodgeSkill = params.dodgeSkill != null ? params.dodgeSkill : 0.8;
    var aggression = params.aggression != null ? params.aggression : 0.6;
    var preferDist = params.preferDist || 240;

    // 预测敌人位置（按子弹飞行时间的 lead）
    var dist = len(enemy.x - self.x, enemy.y - self.y);
    var flight = Math.min(0.7, dist / CONFIG.BULLET_SPEED);
    var ev = { x: enemy.vx || 0, y: enemy.vy || 0 };
    var px = enemy.x + ev.x * flight * 0.6;
    var py = enemy.y + ev.y * flight * 0.6;
    var desired = Math.atan2(px - self.x, -(py - self.y)) + aimError;

    // 威胁躲避：找最近威胁子弹，取侧向躲避
    var threat = null, best = Infinity;
    for (var i = 0; i < bullets.length; i++) {
      var b = bullets[i];
      if (b.owner === self.id) continue;
      if (!bulletThreat(b, self, 260)) continue;
      var d = len(b.x - self.x, b.y - self.y);
      if (d < best) { best = d; threat = b; }
    }
    var move = 0;
    if (threat && dodgeSkill > 0.2) {
      // 侧向：子弹速度法线方向，选择离墙更开的一侧
      var bs = len(threat.vx, threat.vy) || 1;
      var nx = -threat.vy / bs, ny = threat.vx / bs;
      var side = ((self.x - threat.x) * nx + (self.y - threat.y) * ny) >= 0 ? 1 : -1;
      var probeX = self.x + nx * side * 70, probeY = self.y + ny * side * 70;
      if (isWallTile(walls, Math.floor(probeX / CONFIG.TILE), Math.floor(probeY / CONFIG.TILE))) side = -side;
      // 躲避优先：转向并侧移
      desired = Math.atan2(nx * side, -(ny * side));
      move = 1;
      dodgeSkill = Math.max(0, dodgeSkill - 0.3);
    } else {
      // 保持理想距离：太近后退，太远前进，中间小幅绕行
      if (dist > preferDist + 60) move = 1;
      else if (dist < preferDist - 60) move = -1;
      else move = (Math.floor(self.id === 1 ? 0 : 1) % 2 === 0) ? 0.3 : 0.3;
    }

    var diff = angleDiff(desired, self.angle);
    var turn = clamp(diff * 2.2, -1, 1);

    // 开火：子弹会撞墙反弹，直视线不是开火前提——朝向对准目标即可开火，
    // 借反弹命中正是原作（莱卡）的核心打法。fireCone 越小代表难度越高、瞄准越苛刻。
    var aimAligned = Math.abs(diff) < (params.fireCone || 0.22);
    var fire = aimAligned;

    return { turn: turn, move: move * (params.moveScale || 1), fire: fire, threat: !!threat };
  }

  var DIFFICULTY = {
    EASY:   { aimError: 0.22, dodgeSkill: 0.35, aggression: 0.45, moveScale: 0.82, fireRate: 0.85, fireCone: 0.28 },
    NORMAL: { aimError: 0.09, dodgeSkill: 0.68, aggression: 0.65, moveScale: 1.0,  fireRate: 1.0,  fireCone: 0.22 },
    INSANE: { aimError: 0.025, dodgeSkill: 0.95, aggression: 0.95, moveScale: 1.12, fireRate: 1.22, fireCone: 0.16 }
  };

  // ---------- 超级外挂决策（自动游玩） ----------
  // 比普通 AI 更强：精准预判、主动躲弹、绕墙找角度、高频开火。
  // 纯函数，给定状态结果确定，便于测试。
  function cheatDecide(self, enemy, bullets, walls) {
    var dist = len(enemy.x - self.x, enemy.y - self.y);
    var flight = Math.min(0.8, dist / CONFIG.BULLET_SPEED);
    var px = enemy.x + (enemy.vx || 0) * flight * 0.85;
    var py = enemy.y + (enemy.vy || 0) * flight * 0.85;
    var desired = Math.atan2(px - self.x, -(py - self.y));

    // 强躲弹：找最近威胁子弹，侧向闪避
    var threat = null, best = Infinity;
    for (var i = 0; i < bullets.length; i++) {
      var b = bullets[i];
      if (b.owner === self.id) continue;
      if (!bulletThreat(b, self, 300)) continue;
      var d = len(b.x - self.x, b.y - self.y);
      if (d < best) { best = d; threat = b; }
    }
    var move = 0;
    if (threat) {
      var bs = len(threat.vx, threat.vy) || 1;
      var nx = -threat.vy / bs, ny = threat.vx / bs;
      var side = ((self.x - threat.x) * nx + (self.y - threat.y) * ny) >= 0 ? 1 : -1;
      var probeX = self.x + nx * side * 90, probeY = self.y + ny * side * 90;
      if (isWallTile(walls, Math.floor(probeX / CONFIG.TILE), Math.floor(probeY / CONFIG.TILE))) side = -side;
      desired = Math.atan2(nx * side, -(ny * side));
      move = 1;
    } else {
      var los = lineOfSight(walls, self.x, self.y, px, py);
      if (!los) {
        // 无直视线：借墙壁反弹，侧向绕行找角度
        desired += (self.id % 2 === 0 ? 0.55 : -0.55);
        move = 1;
      } else if (dist > 210) move = 1;
      else if (dist < 110) move = -0.5;
      else move = 0.35;
    }
    var diff = angleDiff(desired, self.angle);
    return { turn: clamp(diff * 3, -1, 1), move: move, fire: Math.abs(diff) < 0.3, threat: !!threat };
  }

  // 神秘口令：科乐美秘技与隐藏变体
  var CHEAT_CODES = {
    p1: ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'],
    p2: ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'y', 'x']
  };
  var CHEAT_WORDS = ['supercheat', '超级牛逼', 'godmode', 'wallhack', 'aimbot'];

  // 判断按键序列末尾是否匹配某个口令
  function matchCode(seq, code) {
    if (seq.length < code.length) return false;
    var tail = seq.slice(seq.length - code.length);
    for (var i = 0; i < code.length; i++) if (tail[i] !== code[i]) return false;
    return true;
  }

  var POWER_TYPES = ['shield', 'triple', 'rapid', 'speed', 'homing', 'laser', 'mine', 'invisible'];
  var POWER_LABEL = {
    shield: '护盾', triple: '三向弹', rapid: '速射', speed: '加速',
    homing: '追踪弹', laser: '激光', mine: '地雷', invisible: '隐身'
  };
  var POWER_COLOR = {
    shield: '#4fc3f7', triple: '#ffca28', rapid: '#ff7043', speed: '#66bb6a',
    homing: '#ab47bc', laser: '#ef5350', mine: '#8d6e63', invisible: '#b0bec5'
  };

  // 在空位随机生成道具坐标（tile 中心），纯函数给定 rng
  function randomPowerPos(walls, rng) {
    for (var tries = 0; tries < 80; tries++) {
      var c = 1 + Math.floor(rng() * (CONFIG.COLS - 2));
      var r = 1 + Math.floor(rng() * (CONFIG.ROWS - 2));
      if (isWallTile(walls, c, r)) continue;
      return { x: (c + 0.5) * CONFIG.TILE, y: (r + 0.5) * CONFIG.TILE,
               type: POWER_TYPES[Math.floor(rng() * POWER_TYPES.length)] };
    }
    return null;
  }

  return {
    CONFIG: CONFIG, MAPS: MAPS, DIFFICULTY: DIFFICULTY,
    POWER_TYPES: POWER_TYPES, POWER_LABEL: POWER_LABEL, POWER_COLOR: POWER_COLOR,
    clamp: clamp, len: len, normAngle: normAngle, angleDiff: angleDiff, forward: forward,
    buildWalls: buildWalls, wallRect: wallRect, isWallTile: isWallTile, spawnPoints: spawnPoints,
    circleRect: circleRect, reflect: reflect, stepBullet: stepBullet, moveTank: moveTank,
    lineOfSight: lineOfSight, bulletThreat: bulletThreat, aiDecide: aiDecide,
    randomPowerPos: randomPowerPos,
    cheatDecide: cheatDecide, CHEAT_CODES: CHEAT_CODES, CHEAT_WORDS: CHEAT_WORDS, matchCode: matchCode
  };
});
