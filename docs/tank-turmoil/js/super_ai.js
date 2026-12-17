/**
 * SuperAI · 高级坦克 AI（接入 TankTrouble-Local 上游）
 * ---------------------------------------------------------------------------
 * 基于已验证的"反弹弹道即搜索问题"配方：
 *   1) 两阶段射线投射（扇区粗筛 + 精筛）寻找可命中角度
 *   2) 移动靶提前量迭代（朴素打法 16% → 提前量选角 67%）
 *   3) 自伤规避（弹丸第一次撞墙后才对自己致命）
 *   4) 带反弹的子弹威胁预测 + 8 方向短程 rollout 躲弹
 *   5) 墙体绕行评分（保持可命中距离）
 *
 * 与上游的接缝只有三处：
 *   · 墙几何：VantageSandbox.getFusedWallShapes(gc, aiId)（与游戏物理同源）
 *   · 输入契约：gc.setInputState(InputState.withState(aiId, f, b, l, r, fire))
 *   · AI 注册：覆盖 AIManager / VantageAIManager / HybridAIManager 的 create
 *
 * 版权：本文件为新增代码，MIT；上游工程版权归原作者，见根目录 LICENSE。
 * 调试：游戏中按 V 切换弹道/轨迹/决策可视化；Shift+V 双 AI。
 */
(function (global) {
  'use strict';

  var CFG = {
    bulletSpeed: 18,       // 世界单位/秒（与上游弹速一致）
    bulletR: 0.22,
    tankR: 0.78,
    maxBounces: 4,
    maxDist: 90,
    coarseRays: 72,
    fineRays: 11,
    fireCone: 0.085,
    threatHorizon: 1.5,
    rolloutFrames: 22,
    debug: false,
    debugBoth: false
  };

  // ---------------------------------------------------------------- 工具
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function len(x, y) { return Math.sqrt(x * x + y * y); }
  function norm(x, y) { var l = len(x, y) || 1; return { x: x / l, y: y / l }; }
  function wrapAngle(a) { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; }
  function angleDiff(a, b) { return wrapAngle(a - b); }

  function num(v, d) { return (typeof v === 'number' && isFinite(v)) ? v : d; }
  function readTank(t) {
    if (!t) return null;
    var x = 0, y = 0, rot = 0, vx = 0, vy = 0;
    try { x = num(t.getX(), 0); } catch (e1) {}
    try { y = num(t.getY(), 0); } catch (e2) {}
    try { rot = num(t.getRotation(), 0); } catch (e3) {}
    try {
      var b = t.getB2DBody && t.getB2DBody();
      var v = b && b.GetLinearVelocity && b.GetLinearVelocity();
      if (v) { vx = num(v.x, 0); vy = num(v.y, 0); }
    } catch (e4) {}
    return { x: x, y: y, rot: rot, vx: vx, vy: vy };
  }
  function readBullet(b, id) {
    if (!b) return null;
    var x = 0, y = 0, vx = 0, vy = 0, owner = null, type = 0;
    try { x = num(b.getX(), 0); } catch (e1) {}
    try { y = num(b.getY(), 0); } catch (e2) {}
    try { vx = num(b.getSpeedX(), 0); } catch (e3) {}
    try { vy = num(b.getSpeedY(), 0); } catch (e4) {}
    try { owner = b.getPlayerId && b.getPlayerId(); } catch (e5) {}
    try { type = num(b.getType && b.getType(), 0); } catch (e6) {}
    return { id: id, x: x, y: y, vx: vx, vy: vy, owner: owner, type: type };
  }
  // 墙几何按 maze 对象缓存：同一地图只构建一次边表，换图自动失效
  var wallCache = { maze: null, data: null };
  function readWalls(gc, aiId) {
    var maze = gc.getMaze ? gc.getMaze() : null;
    if (wallCache.maze && maze === wallCache.maze && wallCache.data) return wallCache.data;
    var shapes = null;
    try {
      if (global.VantageSandbox && global.VantageSandbox.getFusedWallShapes) {
        shapes = global.VantageSandbox.getFusedWallShapes(gc, aiId);
      }
    } catch (e) { shapes = null; }
    if (!shapes || !shapes.length || !shapes[0].verts) return wallCache.data;
    // 预计算边
    var edges = [];
    for (var i = 0; i < shapes.length; i++) {
      var v = shapes[i].verts;
      for (var j = 0; j < v.length; j++) {
        var a = v[j], b = v[(j + 1) % v.length];
        if (!a || !b) continue;
        edges.push({ ax: a.x, ay: a.y, ex: b.x - a.x, ey: b.y - a.y });
      }
    }
    var data = { edges: edges, shapes: shapes };
    wallCache.maze = maze; wallCache.data = data;
    return data;
  }

  function readCollectibles(gc) {
    var out = [];
    try {
      var cs = gc.getCollectibles ? gc.getCollectibles() : null;
      if (!cs) return out;
      for (var id in cs) {
        if (!Object.prototype.hasOwnProperty.call(cs, id)) continue;
        var c = cs[id];
        try { out.push({ id: id, type: num(c.getType && c.getType(), 0), x: num(c.getX(), 0), y: num(c.getY(), 0) }); } catch (e) {}
      }
    } catch (eAll) {}
    return out;
  }

  // ---------------------------------------------------------------- 射线 / 反射
  // 射线与线段求交，返回沿射线距离 t 与交点、法线
  function hitEdge(ox, oy, dx, dy, e) {
    var den = dx * e.ey - dy * e.ex;
    if (Math.abs(den) < 1e-9) return null;
    var qx = e.ax - ox, qy = e.ay - oy;
    var t = (qx * e.ey - qy * e.ex) / den;
    var u = (qx * dy - qy * dx) / den;
    if (t <= 1e-3 || u < 0 || u > 1) return null;
    var nx = -e.ey, ny = e.ex;
    var nl = len(nx, ny) || 1; nx /= nl; ny /= nl;
    if (nx * dx + ny * dy > 0) { nx = -nx; ny = -ny; }
    return { t: t, x: ox + dx * t, y: oy + dy * t, nx: nx, ny: ny };
  }

  function nearestWall(walls, ox, oy, dx, dy, maxT) {
    var best = null;
    var edges = walls.edges;
    for (var i = 0; i < edges.length; i++) {
      var h = hitEdge(ox, oy, dx, dy, edges[i]);
      if (h && h.t < maxT && (!best || h.t < best.t)) best = h;
    }
    return best;
  }

  // 圆与射线段的最近距离（用于命中判定）
  function circleOnSegment(ox, oy, dx, dy, segLen, cx, cy, r) {
    var px = cx - ox, py = cy - oy;
    var t = px * dx + py * dy;
    if (t < 0 || t > segLen) return false;
    var cx2 = ox + dx * t, cy2 = oy + dy * t;
    return len(cx - cx2, cy - cy2) <= r;
  }

  /**
   * 带镜面反射的射线投射。
   * opts: { target:{x,y,r}, self:{x,y,r}, maxBounces, maxDist, ignoreSelfFirst }
   */
  function raycast(walls, ox, oy, angle, opts) {
    opts = opts || {};
    var dx = Math.sin(angle), dy = -Math.cos(angle);
    var x = ox, y = oy, total = 0;
    var points = [{ x: x, y: y }];
    var hitTarget = false, hitSelf = false, hitTime = 0;
    var maxB = opts.maxBounces === undefined ? CFG.maxBounces : opts.maxBounces;
    var maxD = opts.maxDist || CFG.maxDist;

    for (var bounce = 0; bounce <= maxB; bounce++) {
      var w = nearestWall(walls, x, y, dx, dy, maxD - total);
      var segLen = w ? w.t : (maxD - total);
      if (segLen <= 0) break;

      // 目标命中（优先于自伤，避免同段争议）
      if (opts.target && circleOnSegment(x, y, dx, dy, segLen, opts.target.x, opts.target.y, opts.target.r)) {
        hitTarget = true;
        hitTime = (total + segLen) / CFG.bulletSpeed;
        points.push({ x: x + dx * segLen, y: y + dy * segLen });
        break;
      }
      // 自伤：第一次反弹之后才开始危险
      if (opts.self && bounce > 0 && circleOnSegment(x, y, dx, dy, segLen, opts.self.x, opts.self.y, opts.self.r)) {
        hitSelf = true;
        hitTime = (total + segLen) / CFG.bulletSpeed;
        points.push({ x: x + dx * segLen, y: y + dy * segLen });
        break;
      }

      x += dx * segLen; y += dy * segLen; total += segLen;
      points.push({ x: x, y: y });
      if (!w || total >= maxD) break;

      // 镜面反射
      var dot = dx * w.nx + dy * w.ny;
      dx -= 2 * dot * w.nx; dy -= 2 * dot * w.ny;
      var nl = len(dx, dy) || 1; dx /= nl; dy /= nl;
      // 轻微推离墙面，避免下一段立刻再次命中同一面墙
      x += w.nx * 0.02; y += w.ny * 0.02;
    }
    return { points: points, hitTarget: hitTarget, hitSelf: hitSelf, bounces: points.length - 2,
      dist: total, time: total / CFG.bulletSpeed, hitTime: hitTime, dir: { x: dx, y: dy } };
  }

  /** 两阶段选角 + 提前量：找到最优射击角 */
  function findShot(walls, self, enemy, opts) {
    opts = opts || {};
    var coarse = opts.coarse || CFG.coarseRays;
    var fine = opts.fine || CFG.fineRays;
    var lead = opts.lead === undefined ? 1 : opts.lead;
    var best = null, candidates = [];
    var tx = enemy.x + enemy.vx * 0.35 * lead;
    var ty = enemy.y + enemy.vy * 0.35 * lead;

    function evaluate(angle, record) {
      var res = raycast(walls, self.x, self.y, angle, {
        target: { x: tx, y: ty, r: CFG.tankR + CFG.bulletR },
        self: { x: self.x, y: self.y, r: CFG.tankR + CFG.bulletR },
        maxBounces: opts.maxBounces === undefined ? CFG.maxBounces : opts.maxBounces
      });
      var turn = Math.abs(angleDiff(angle, self.rot));
      var score;
      if (res.hitTarget && !res.hitSelf) {
        score = 100000 - res.bounces * 1400 - res.dist * 12 - turn * 900;
      } else if (res.hitTarget && res.hitSelf) {
        score = 10000 - res.bounces * 800 - res.dist * 8;
      } else {
        // 没命中也要接近：用路径末端与目标的近似距离奖励
        var last = res.points[res.points.length - 1];
        var d = len(last.x - tx, last.y - ty);
        score = 500 - d * 20 - turn * 60 - res.bounces * 40;
      }
      var item = { angle: angle, res: res, score: score };
      if (record) candidates.push(item);
      if (!best || score > best.score) best = item;
      return item;
    }

    // 阶段一：全向粗筛
    for (var i = 0; i < coarse; i++) {
      evaluate(-Math.PI + (i + 0.5) * Math.PI * 2 / coarse, true);
    }
    // 阶段二：围绕粗筛高分角度精筛
    var seeds = candidates.slice().sort(function (a, b) { return b.score - a.score; }).slice(0, 4);
    for (var s = 0; s < seeds.length; s++) {
      var base = seeds[s].angle;
      for (var j = 0; j < fine; j++) {
        var off = (j - (fine - 1) / 2) * (Math.PI * 2 / coarse) / fine;
        evaluate(base + off, true);
      }
    }

    // 提前量二次迭代：命中解用飞行时间重新瞄准
    if (best && best.res.hitTarget && !best.res.hitSelf && lead > 0) {
      var flight = best.res.hitTime || best.res.time;
      tx = enemy.x + enemy.vx * flight * lead;
      ty = enemy.y + enemy.vy * flight * lead;
      var refined = null;
      for (var k = 0; k < fine; k++) {
        var a = best.angle + (k - (fine - 1) / 2) * 0.035;
        var r2 = raycast(walls, self.x, self.y, a, {
          target: { x: tx, y: ty, r: CFG.tankR + CFG.bulletR },
          self: { x: self.x, y: self.y, r: CFG.tankR + CFG.bulletR }
        });
        if (r2.hitTarget && !r2.hitSelf) {
          var sc = 100000 - r2.bounces * 1400 - r2.dist * 12 - Math.abs(angleDiff(a, self.rot)) * 900;
          if (!refined || sc > refined.score) refined = { angle: a, res: r2, score: sc };
        }
      }
      if (refined) best = refined;
    }

    candidates.sort(function (a, b) { return b.score - a.score; });
    return { solution: best, candidates: candidates.slice(0, 18) };
  }

  /** 子弹威胁：沿其速度做带反弹路径，求离自己最近距离 */
  function predictThreat(walls, bullet, tank, horizon) {
    if (!bullet || !len(bullet.vx, bullet.vy)) return null;
    var sp = len(bullet.vx, bullet.vy);
    var dx = bullet.vx / sp, dy = bullet.vy / sp;
    var ox = bullet.x, oy = bullet.y;
    var x = ox, y = oy, total = 0;
    var limit = (horizon || CFG.threatHorizon) * sp;
    var path = [{ x: x, y: y }];
    var dmin = Infinity, tmin = 0;
    for (var b = 0; b <= 2 && total < limit; b++) {
      var w = nearestWall(walls, x, y, dx, dy, Math.min(limit - total, CFG.maxDist));
      var seg = w ? w.t : (limit - total);
      if (seg <= 0) break;
      // 最近点（投影）
      var proj = clamp((tank.x - x) * dx + (tank.y - y) * dy, 0, seg);
      var qx = x + dx * proj, qy = y + dy * proj;
      var d = len(qx - tank.x, qy - tank.y);
      if (d < dmin) { dmin = d; tmin = (total + proj) / sp; }
      x += dx * seg; y += dy * seg; total += seg;
      path.push({ x: x, y: y });
      if (!w) break;
      var dot = dx * w.nx + dy * w.ny;
      dx -= 2 * dot * w.nx; dy -= 2 * dot * w.ny;
      var nl = len(dx, dy) || 1; dx /= nl; dy /= nl;
      x += w.nx * 0.02; y += w.ny * 0.02;
    }
    var danger = dmin < CFG.tankR + 2.2;
    return { path: path, dmin: dmin, time: tmin, danger: danger, owner: bullet.owner };
  }

  /** 8 方向短程 rollout：挑最安全移动方向 */
  function rollout(walls, self, threats) {
    var dirs = [];
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      var mx = Math.sin(a), my = -Math.cos(a);
      var x = self.x + mx * CFG.tankR * 0.8;
      var y = self.y + my * CFG.tankR * 0.8;
      var w = nearestWall(walls, self.x, self.y, mx, my, CFG.tankR * 2.2);
      if (w && w.t < CFG.tankR * 1.8) { x = self.x; y = self.y; }
      var danger = 0;
      for (var k = 0; k < threats.length; k++) {
        var th = threats[k];
        if (!th) continue;
        var d = len(x - th.path[0].x, y - th.path[0].y);
        if (th.danger) danger += Math.max(0, 12 - d) * 2;
        // 沿威胁路径的最小距离
        for (var p = 1; p < th.path.length; p++) {
          var q = closestOnSegment(x, y, th.path[p - 1], th.path[p]);
          danger += Math.max(0, 4 - q) * 3;
        }
      }
      dirs.push({ angle: a, x: x, y: y, score: -danger });
    }
    dirs.sort(function (a, b) { return b.score - a.score; });
    return dirs;
  }

  function closestOnSegment(px, py, a, b) {
    var vx = b.x - a.x, vy = b.y - a.y;
    var l2 = vx * vx + vy * vy;
    if (l2 < 1e-9) return len(px - a.x, py - a.y);
    var t = clamp(((px - a.x) * vx + (py - a.y) * vy) / l2, 0, 1);
    return len(px - (a.x + vx * t), py - (a.y + vy * t));
  }

  /** 绕墙寻位：朝敌人推进同时惩罚墙体阻挡 */
  function approach(walls, self, enemy) {
    var desired = Math.atan2(enemy.x - self.x, -(enemy.y - self.y));
    var probe = nearestWall(walls, self.x, self.y, Math.sin(desired), -Math.cos(desired), 6);
    var block = probe ? clamp(1 - probe.t / 6, 0, 1) : 0;
    // 被挡时向侧方偏转（按 id 奇偶选边，避免两辆 AI 同向）
    var side = ((Math.floor(self.x + self.y) % 2) ? 1 : -1);
    var angle = desired + side * block * 1.05;
    return { angle: angle, blocked: block > 0.25 };
  }

  // ---------------------------------------------------------------- 决策
  function decide(gc, aiId, debugOut) {
    var walls = readWalls(gc, aiId);
    if (!walls) return { forward: false, back: false, left: false, right: false, fire: false, mode: 'wait', reason: '无墙几何' };
    var tank = gc.getTank(aiId);
    var me = readTank(tank);
    if (!me) return { forward: false, back: false, left: false, right: false, fire: false, mode: 'wait', reason: '无坦克' };

    var enemy = null, enemyId = null;
    var tanks = gc.getTanks ? gc.getTanks() : {};
    for (var pid in tanks) {
      if (!Object.prototype.hasOwnProperty.call(tanks, pid)) continue;
      if (String(pid) === String(aiId)) continue;
      var e = readTank(tanks[pid]);
      if (e) { enemy = e; enemyId = pid; break; }
    }
    if (!enemy) return { forward: false, back: false, left: false, right: false, fire: false, mode: 'wait', reason: '无敌人' };

    var bullets = [];
    var ps = gc.getProjectiles ? gc.getProjectiles() : {};
    for (var bid in ps) {
      if (!Object.prototype.hasOwnProperty.call(ps, bid)) continue;
      var b = readBullet(ps[bid], bid);
      if (b && String(b.owner) !== String(aiId)) bullets.push(b);
    }
    var threats = bullets.map(function (b) { return predictThreat(walls, b, me, CFG.threatHorizon); }).filter(Boolean);
    var urgent = threats.filter(function (t) { return t.danger && t.time < 0.75; });
    var warn = threats.filter(function (t) { return t.danger && t.time >= 0.75 && t.time < 1.4; });
    var distToEnemy = len(enemy.x - me.x, enemy.y - me.y);
    var collectibles = readCollectibles(gc);
    var pickup = null;
    for (var ci = 0; ci < collectibles.length; ci++) {
      var c = collectibles[ci];
      var cd = len(c.x - me.x, c.y - me.y);
      var clear = !nearestWall(walls, me.x, me.y, (c.x - me.x) / (cd || 1), (c.y - me.y) / (cd || 1), cd);
      if (cd < 14 && cd > 1.2 && clear && (!pickup || cd < pickup.dist)) {
        pickup = { x: c.x, y: c.y, type: c.type, dist: cd };
      }
    }
    var reason = '';

    var shot = findShot(walls, me, enemy, {});
    var aim = shot.solution ? shot.solution.angle : Math.atan2(enemy.x - me.x, -(enemy.y - me.y));
    var diff = angleDiff(aim, me.rot);
    var canFire = true;
    try { if (tank.canFire && !tank.canFire()) canFire = false; } catch (eF) {}

    var mode, desired, fire = false, forward = false, back = false, left = false, right = false;

    if (urgent.length) {
      mode = '紧急躲弹';
      var dirs = rollout(walls, me, urgent);
      desired = dirs[0] ? dirs[0].angle : aim;
      // 躲弹时优先横向脱离，仍尽量保持炮口朝敌
      left = angleDiff(desired, me.rot) > 0.12;
      right = angleDiff(desired, me.rot) < -0.12;
      forward = Math.abs(angleDiff(desired, me.rot)) < 0.6;
      back = !forward && Math.abs(angleDiff(desired, me.rot)) > 2.2;
      fire = canFire && shot.solution && shot.solution.res.hitTarget && !shot.solution.res.hitSelf && Math.abs(diff) < CFG.fireCone * 1.6;
      reason = '来袭弹 ' + urgent.length + ' 发，最近 ' + Math.round(urgent[0].time * 1000) + 'ms';
    } else if (shot.solution && shot.solution.res.hitTarget && !shot.solution.res.hitSelf) {
      mode = shot.solution.res.bounces > 0 ? '反弹预判' : '直射瞄准';
      desired = aim;
      left = diff > 0.045;
      right = diff < -0.045;
      forward = Math.abs(diff) < 0.45;
      back = Math.abs(diff) > 2.5;
      // 贴脸时后撤保持射界，避免被近身糊脸
      if (distToEnemy < 4.5) { back = true; forward = false; }
      fire = canFire && Math.abs(diff) < CFG.fireCone;
      reason = (shot.solution.res.bounces > 0 ? '借墙 ' + shot.solution.res.bounces + ' 次反弹' : '直线瞄准') +
        ' · 距敌 ' + distToEnemy.toFixed(1) + (distToEnemy < 4.5 ? '（后撤）' : '');
    } else if (pickup && !warn.length) {
      mode = '拾取道具';
      desired = Math.atan2(pickup.x - me.x, -(pickup.y - me.y));
      var pd = angleDiff(desired, me.rot);
      left = pd > 0.06; right = pd < -0.06;
      forward = Math.abs(pd) < 1.0; back = Math.abs(pd) > 2.6;
      fire = canFire && Math.abs(diff) < CFG.fireCone && shot.solution && shot.solution.res.hitTarget;
      reason = '道具#' + pickup.type + ' 距离 ' + pickup.dist.toFixed(1) + '，顺路拾取';
    } else {
      mode = warn.length ? '警戒走位' : '绕墙寻位';
      var ap = approach(walls, me, enemy);
      desired = ap.angle;
      var ad = angleDiff(desired, me.rot);
      left = ad > 0.06;
      right = ad < -0.06;
      forward = Math.abs(ad) < 0.9;
      back = Math.abs(ad) > 2.6;
      fire = canFire && Math.abs(diff) < CFG.fireCone && shot.solution && shot.solution.res.hitTarget;
      reason = warn.length ? '预警弹 ' + warn.length + ' 发，侧向规避中' : '无直射解，绕墙找反弹角度';
    }

    if (debugOut) {
      debugOut.mode = mode;
      debugOut.aim = aim;
      debugOut.diff = diff;
      debugOut.rot = me.rot;
      debugOut.pos = { x: me.x, y: me.y };
      debugOut.enemy = { x: enemy.x, y: enemy.y };
      debugOut.solution = shot.solution ? {
        angle: shot.solution.angle, bounces: shot.solution.res.bounces,
        time: shot.solution.res.hitTime || shot.solution.res.time,
        hit: shot.solution.res.hitTarget, self: shot.solution.res.hitSelf,
        path: shot.solution.res.points
      } : null;
      debugOut.candidates = shot.candidates.map(function (c) {
        return { angle: c.angle, score: c.score, path: c.res.points, hit: c.res.hitTarget };
      });
      debugOut.threats = threats.map(function (t) {
        return { path: t.path, danger: t.danger, time: t.time, level: t.time < 0.75 ? '紧急' : (t.time < 1.4 ? '预警' : '观察') };
      });
      debugOut.dirs = rollout(walls, me, threats);
      debugOut.reason = reason;
      debugOut.dist = distToEnemy;
      debugOut.bullets = bullets;
      debugOut.collectibles = collectibles;
      debugOut.pickup = pickup;
      var leadT = shot.solution ? (shot.solution.res.hitTime || shot.solution.res.time || 0.35) : 0.35;
      debugOut.leadTarget = { x: enemy.x + enemy.vx * leadT * 0.85, y: enemy.y + enemy.vy * leadT * 0.85 };
      debugOut.frame = (debugOut.frame || 0) + 1;
    }

    return { forward: forward, back: back, left: left, right: right, fire: fire, mode: mode, reason: reason };
  }

  // ---------------------------------------------------------------- 契约实现
  var SuperAI = {
    create: function (aiId, config, gc) {
      var a = Object.create(SuperAI.proto);
      a.aiId = aiId; a.config = config || {}; a.gc = gc;
      a.debug = { aiId: aiId, frame: 0 };
      a.input = { forward: false, back: false, left: false, right: false, fire: false };
      a.fireCooldown = 0;
      a.tick = 0;
      a.trail = [];
      a.bulletTrail = {};
      return a;
    },
    proto: {
      update: function (dt) {
        var d = clamp(num(dt, 0.016), 0, 0.1);
        if (this.fireCooldown > 0) this.fireCooldown -= d;
        var out = decide(this.gc, this.aiId, this.debug);
        var fire = !!out.fire && this.fireCooldown <= 0;
        if (fire) this.fireCooldown = 0.12;
        this.input = out;
        this.submit(out.forward, out.back, out.left, out.right, fire);

        // 轨迹采样（每 3 帧一次，限制长度，开销可忽略）
        this.tick++;
        if (this.tick % 3 === 0) {
          if (this.debug.pos) {
            this.trail.push({ x: this.debug.pos.x, y: this.debug.pos.y });
            if (this.trail.length > 45) this.trail.shift();
          }
          var seen = {};
          (this.debug.bullets || []).forEach(function (b) {
            seen[b.id] = 1;
            var arr = this.bulletTrail[b.id] || (this.bulletTrail[b.id] = []);
            arr.push({ x: b.x, y: b.y, owner: b.owner });
            if (arr.length > 24) arr.shift();
          }, this);
          for (var k in this.bulletTrail) if (!seen[k]) delete this.bulletTrail[k];
        }
        this.debug.trail = this.trail;
        this.debug.bulletTrail = this.bulletTrail;
      },
      submit: function (f, b, l, r, fire) {
        try {
          if (global.InputState && global.InputState.withState) {
            this.gc.setInputState(global.InputState.withState(this.aiId, !!f, !!b, !!l, !!r, !!fire));
          }
        } catch (e) { /* 回合切换期间忽略 */ }
      },
      getInputState: function () { return this.input; },
      reset: function () { this.fireCooldown = 0; },
      shutdown: function () { this.submit(false, false, false, false, false); }
    }
  };

  var SuperAIManager = {
    create: function (aiId, config, gc) {
      var m = Object.create(SuperAIManager.proto);
      m.aiId = aiId; m.gameController = gc;
      m.ai = SuperAI.create(aiId, config, gc);
      return m;
    },
    proto: {
      getAIId: function () { return this.aiId; },
      getGameId: function () { return this.gameController.getId(); },
      update: function (dt) {
        try {
          this.ai.update(dt);
          if (CFG.debug && (CFG.debugBoth || String(this.aiId) === String(CFG.focusId))) {
            global.SuperAIOverlay.set(this.ai.debug);
          }
        } catch (e) {
          console.warn('[SuperAI] update 异常', e);
          this.ai.submit(false, false, false, false, false);
        }
      },
      reset: function () { this.ai.reset(); },
      shutdown: function () { this.ai.shutdown(); }
    }
  };

  // ---------------------------------------------------------------- 可视化层
  var Overlay = {
    canvas: null, ctx: null, data: null, panel: null, hint: null, raf: 0,
    init: function () {
      if (this.canvas) return;
      var host = document.querySelectorAll('canvas')[0];
      if (!host) return;
      var c = document.createElement('canvas');
      c.width = host.width; c.height = host.height;
      c.style.cssText = 'position:absolute;left:' + host.getBoundingClientRect().left + 'px;top:' +
        host.getBoundingClientRect().top + 'px;width:' + host.getBoundingClientRect().width +
        'px;height:' + host.getBoundingClientRect().height + 'px;pointer-events:none;z-index:5;';
      document.body.appendChild(c);
      this.canvas = c; this.ctx = c.getContext('2d');

      var p = document.createElement('div');
      p.style.cssText = 'position:absolute;left:16px;top:100px;z-index:6;width:220px;padding:10px 12px;' +
        'background:rgba(8,12,18,.88);border:1px solid rgba(127,212,255,.35);border-radius:9px;' +
        'color:#dbe6f4;font:11px/1.7 monospace;pointer-events:none;display:none;box-shadow:0 8px 28px rgba(0,0,0,.5)';
      document.body.appendChild(p); this.panel = p;

      var h = document.createElement('div');
      h.textContent = '[V] 弹道可视化  [Shift+V] 双AI  [Tab] 切换观察';
      h.style.cssText = 'position:absolute;right:16px;bottom:12px;z-index:6;color:rgba(200,215,235,.7);' +
        'background:rgba(8,12,18,.6);padding:4px 9px;border-radius:6px;font:11px monospace;pointer-events:none;display:none';
      document.body.appendChild(h); this.hint = h;
      this.loop();
    },
    set: function (d) { this.data = d; },
    toggle: function (both) {
      this.init(); if (!this.canvas) return;
      CFG.debug = !CFG.debug;
      if (both !== undefined) { CFG.debugBoth = both; CFG.focusId = undefined; }
      this.canvas.style.display = CFG.debug ? 'block' : 'none';
      this.panel.style.display = CFG.debug ? 'block' : 'none';
      this.hint.style.display = CFG.debug ? 'block' : 'none';
    },
    focusNext: function () {
      var ids = (global.AIs && global.AIs.aiManagers || []).map(function (m) { return m.getAIId && m.getAIId(); });
      if (!ids.length) return;
      var i = ids.indexOf(String(CFG.focusId));
      CFG.focusId = ids[(i + 1) % ids.length];
    },
    loop: function () {
      var self = this;
      function frame() {
        self.draw();
        self.raf = requestAnimationFrame(frame);
      }
      this.raf = requestAnimationFrame(frame);
    },
    draw: function () {
      if (!CFG.debug || !this.ctx || !this.data) return;
      var g = this.ctx, d = this.data;
      g.clearRect(0, 0, this.canvas.width, this.canvas.height);
      // 世界坐标 -> Phaser 屏幕坐标：逻辑单位 ×20（上游格子像素），再经 gameGroup 缩放与偏移。
      // 动态从坦克显示对象定标，避免上游改比例后可视化错位。
      var st = global.Phaser && Phaser.GAMES && Phaser.GAMES[0].state.states.Game;
      var gg = st && st.gameGroup;
      var base = 20;
      var sprite = st && st.tankGroup && st.tankGroup.children && st.tankGroup.children[0];
      if (sprite && d.pos && d.pos.x) {
        var ratio = sprite.x / d.pos.x;
        if (ratio > 0.1 && ratio < 1000) base = ratio;
      }
      var sc = (gg ? gg.scale.x : 1) * base;
      var ox = gg ? gg.x : 0, oy = gg ? gg.y : 0;
      function P(p) { return { x: ox + p.x * sc, y: oy + p.y * sc }; }
      function strokePath(p) {
        if (!p || p.length < 2) return;
        var q = P(p[0]); g.beginPath(); g.moveTo(q.x, q.y);
        for (var i = 1; i < p.length; i++) { q = P(p[i]); g.lineTo(q.x, q.y); }
        g.stroke();
      }
      // 候选射线扇区（暗橙）
      (d.candidates || []).forEach(function (c) {
        g.strokeStyle = c.hit ? 'rgba(255,190,80,.32)' : 'rgba(255,140,70,.13)';
        g.lineWidth = 1; strokePath(c.path);
      });
      // 威胁轨迹（红）
      (d.threats || []).forEach(function (t) {
        g.strokeStyle = t.danger ? 'rgba(255,70,90,.9)' : 'rgba(255,110,120,.4)';
        g.setLineDash([5, 4]); g.lineWidth = t.danger ? 2 : 1;
        strokePath(t.path); g.setLineDash([]);
      });
      // 最佳弹道（金）
      if (d.solution && d.solution.path) {
        g.strokeStyle = 'rgba(255,215,110,.95)'; g.lineWidth = 2;
        strokePath(d.solution.path);
        for (var j = 1; j < d.solution.path.length - 1; j++) {
          var q2 = P(d.solution.path[j]);
          g.fillStyle = '#ffd76e'; g.beginPath(); g.arc(q2.x, q2.y, 3, 0, Math.PI * 2); g.fill();
        }
      }
      // AI 移动轨迹（青色渐隐连线）—— 直观看到 AI 走过哪里
      var trail = d.trail || [];
      for (var ti = 1; ti < trail.length; ti++) {
        g.strokeStyle = 'rgba(90,220,240,' + (0.06 + 0.5 * ti / trail.length).toFixed(3) + ')';
        g.lineWidth = 1.2;
        var ta = P(trail[ti - 1]), tb = P(trail[ti]);
        g.beginPath(); g.moveTo(ta.x, ta.y); g.lineTo(tb.x, tb.y); g.stroke();
      }
      // 子弹实际轨迹（青色点），与预测弹道对照
      var bt = d.bulletTrail || {};
      for (var bk in bt) {
        var arr = bt[bk];
        for (var bi = 0; bi < arr.length; bi++) {
          var bp = P(arr[bi]);
          g.fillStyle = 'rgba(120,230,255,' + (0.12 + 0.6 * bi / arr.length).toFixed(3) + ')';
          g.beginPath(); g.arc(bp.x, bp.y, 1.4, 0, Math.PI * 2); g.fill();
        }
      }
      // 提前量目标（黄色十字）
      if (d.leadTarget) {
        var lp = P(d.leadTarget);
        g.strokeStyle = 'rgba(255,225,120,.9)'; g.lineWidth = 1.5;
        g.beginPath(); g.moveTo(lp.x - 5, lp.y); g.lineTo(lp.x + 5, lp.y);
        g.moveTo(lp.x, lp.y - 5); g.lineTo(lp.x, lp.y + 5); g.stroke();
      }
      // 预计命中点（白色圆圈）
      if (d.solution && d.solution.path && d.solution.path.length) {
        var ip = P(d.solution.path[d.solution.path.length - 1]);
        g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.5;
        g.beginPath(); g.arc(ip.x, ip.y, 5, 0, Math.PI * 2); g.stroke();
      }
      // 道具位置（紫色方框）
      (d.collectibles || []).forEach(function (c) {
        var cp = P(c);
        g.strokeStyle = 'rgba(210,140,255,.75)'; g.lineWidth = 1.2;
        g.strokeRect(cp.x - 3, cp.y - 3, 6, 6);
      });
      // 躲避方向（绿）
      (d.dirs || []).slice(0, 3).forEach(function (q) {
        if (!d.pos) return;
        var a = P(d.pos), b = P({ x: d.pos.x + Math.sin(q.angle) * 2.4, y: d.pos.y - Math.cos(q.angle) * 2.4 });
        g.strokeStyle = 'rgba(120,240,160,.8)'; g.lineWidth = 1.5;
        g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
      });
      // 面板
      if (this.panel && d.mode) {
        var s = d.solution || {};
        this.panel.innerHTML = '<div style="color:#7fd4ff;font-weight:700;margin-bottom:6px">SUPER AI 决策分析</div>' +
          '<div>AI ID <b style="float:right">' + d.aiId + '</b></div>' +
          '<div>状态 <b style="float:right;color:#ffd76e">' + d.mode + '</b></div>' +
          '<div>反弹次数 <b style="float:right">' + (s.bounces === undefined ? '-' : s.bounces) + '</b></div>' +
          '<div>预计命中 <b style="float:right">' + (s.time ? s.time.toFixed(2) + 's' : '-') + '</b></div>' +
          '<div>瞄准误差 <b style="float:right">' + (d.diff === undefined ? '-' : d.diff.toFixed(2)) + '</b></div>' +
          '<div>距敌 <b style="float:right">' + (d.dist === undefined ? '-' : d.dist.toFixed(1)) + '</b></div>' +
          '<div>威胁弹数 <b style="float:right">' + (d.threats || []).filter(function (t) { return t.danger; }).length + '</b></div>' +
          '<div>决策帧 <b style="float:right">' + d.frame + '</b></div>' +
          '<div style="margin-top:6px;padding:6px;background:rgba(127,212,255,.08);border-radius:5px;color:#d6e8ff;font-size:10px;line-height:1.5">' +
          (d.reason || '分析中') + '</div>' +
          '<div style="margin-top:6px;color:#8fa0b8;font-size:10px;line-height:1.5">' +
          '金=弹道 橙=候选 红=威胁 绿=躲避<br>青=实际轨迹 黄十字=提前量<br>白圈=命中点 紫框=道具</div>';
      }
    }
  };

  // ---------------------------------------------------------------- 注册与热键
  // 注：音频精简钩子已在 index.html 顶部早期注入（早于 Phaser 库加载），此处不再重复包装。
  function install() {
    if (!global.InputState) return false;
    // 所有 AI 管理器统一走 SuperAI：菜单里任意 AI 都会启用高级决策
    ['AIManager', 'VantageAIManager', 'HybridAIManager', 'KillfieldAIManager'].forEach(function (name) {
      var mgr = global[name];
      if (mgr && mgr.create && !mgr.__superPatched) {
        var orig = mgr.create;
        mgr.create = function (aiId, config, gc) {
          try { return SuperAIManager.create(aiId, config, gc); }
          catch (e) { console.warn('[SuperAI] 接管失败，回退原 AI', name, e); return orig.apply(mgr, arguments); }
        };
        mgr.__superPatched = true;
      }
    });
    window.addEventListener('keydown', function (e) {
      var k = (e.key || '').toLowerCase();
      var tag = (e.target && e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if (k === 'v') { Overlay.toggle(e.shiftKey); e.preventDefault(); }
      else if (k === 'tab' && CFG.debug) { Overlay.focusNext(); e.preventDefault(); }
    });
    console.log('[SuperAI] 高级 AI 已接入：反弹弹道预判 + 提前量 + 自伤规避 + 躲弹 rollout；按 V 查看轨迹');
    return true;
  }

  global.SuperAI = SuperAI;
  global.SuperAIManager = SuperAIManager;
  global.SuperAIOverlay = Overlay;
  global.SuperAIDecide = decide;
  global.SuperAIRaycast = raycast;
  global.SuperAIFindShot = findShot;
  global.SuperAIConfig = CFG;
  // 页面脚本按顺序加载：本文件在 local_patch / vantage_* 之后，直接安装
  install();
})(typeof window !== 'undefined' ? window : this);
