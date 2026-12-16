/*
 * ai.js — 高级 AI：反弹弹道预判 / 两阶段选角 / 自伤规避 / rollout 躲弹 / A* 寻路
 *
 * 设计依据（2026-12 检索）：
 *  - 原作 Laika = 多级光线反弹投射预判 + 高速避弹；AI 梯队 Dmitry/Boris/Laika
 *  - 移动靶命中率：朴素打法 16% → 提前量 + 对点选角 67%（tanktrouble-ai-kit 实测）
 *  - 弹丸在第一次撞墙前对自己无害，撞墙后 deadlyToOwner 翻转 → 自伤评估关键
 *  - 短程 rollout（H≈24 帧）用最小弹-车距离评分可显著提升生存
 *  - 暴力多角度射线 + 反射是简单且接近无敌的打法（Unity 讨论共识）
 *
 * 纯函数模块：浏览器挂 window.TCAI，Node 下 module.exports。不依赖 DOM。
 */
(function (root, factory) {
  'use strict';
  var api = factory(typeof window !== 'undefined' && window.TC ? window.TC : require('./core.js'));
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.TCAI = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function (C) {
  'use strict';

  var TILE = C.CONFIG.TILE;
  var TANK_R = C.CONFIG.TANK_R;
  var BULLET_R = C.CONFIG.BULLET_R;
  var SPEED = C.CONFIG.BULLET_SPEED;

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function len(x, y) { return Math.sqrt(x * x + y * y); }

  // ---------- 1. 带反射的射线投射 ----------
  // 从 (ox,oy) 沿 angle 发射，模拟子弹（含半径）撞墙反射，返回路径与命中信息。
  // opts: { maxBounces, maxDist, step, target:{x,y,r}, self:{x,y,r} }
  // 返回 { points:[{x,y,bounces}], hitTarget, hitSelf, hitTime, bounces, end:{x,y} }
  function raycastWithBounces(walls, ox, oy, angle, opts) {
    opts = opts || {};
    var maxBounces = opts.maxBounces != null ? opts.maxBounces : 5;
    var maxDist = opts.maxDist || 1600;
    var step = opts.step || (TILE / 6);
    var target = opts.target || null;
    var self = opts.self || null;
    var dx = Math.sin(angle), dy = -Math.cos(angle); // 与 forward 一致
    var x = ox, y = oy, bounces = 0;
    var traveled = 0;
    var points = [{ x: x, y: y, bounces: 0 }];
    var hitTarget = false, hitSelf = false, hitTime = -1;
    var guard = Math.ceil(maxDist / step) + 40;

    for (var i = 0; i < guard; i++) {
      x += dx * step; y += dy * step;
      traveled += step;
      // 出界当作墙（外边框本来就是墙，这里兜底）
      if (x < BULLET_R || y < BULLET_R || x > C.CONFIG.VIEW_W - BULLET_R || y > C.CONFIG.VIEW_H - BULLET_R) {
        x = clamp(x, BULLET_R, C.CONFIG.VIEW_W - BULLET_R);
        y = clamp(y, BULLET_R, C.CONFIG.VIEW_H - BULLET_R);
        bounces++;
        // 简单反向
        if (dx > 0 || x >= C.CONFIG.VIEW_W - BULLET_R) dx = -Math.abs(dx);
        else if (dx < 0 || x <= BULLET_R) dx = Math.abs(dx);
        if (dy > 0 || y >= C.CONFIG.VIEW_H - BULLET_R) dy = -Math.abs(dy);
        else if (dy < 0 || y <= BULLET_R) dy = Math.abs(dy);
        points.push({ x: x, y: y, bounces: bounces });
        if (bounces > maxBounces) break;
        continue;
      }
      // 目标命中（在撞墙判定之前，避免贴墙目标被漏）
      if (target && !hitTarget) {
        var tdx = x - target.x, tdy = y - target.y;
        if (tdx * tdx + tdy * tdy <= (target.r + BULLET_R) * (target.r + BULLET_R)) {
          hitTarget = true; hitTime = traveled / SPEED;
          points.push({ x: x, y: y, bounces: bounces, hit: 'target' });
          break;
        }
      }
      // 自伤：第一次撞墙（bounces>=1）之后自己的弹丸才致命
      if (self && bounces >= 1 && !hitSelf) {
        var sdx = x - self.x, sdy = y - self.y;
        if (sdx * sdx + sdy * sdy <= (self.r + BULLET_R) * (self.r + BULLET_R)) {
          hitSelf = true;
          points.push({ x: x, y: y, bounces: bounces, hit: 'self' });
          break;
        }
      }
      // 墙碰撞：检查邻近 tile
      var c = Math.floor(x / TILE), r = Math.floor(y / TILE);
      var hitWall = null;
      for (var cc = c - 1; cc <= c + 1 && !hitWall; cc++) {
        for (var rr = r - 1; rr <= r + 1; rr++) {
          if (!C.isWallTile(walls, cc, rr)) continue;
          var col = C.circleRect(x, y, BULLET_R + 0.5, cc * TILE, rr * TILE, TILE, TILE);
          if (col.hit) { hitWall = col; break; }
        }
      }
      if (hitWall) {
        // 推出墙外
        x += hitWall.nx * (hitWall.depth + 0.2);
        y += hitWall.ny * (hitWall.depth + 0.2);
        var rv = C.reflect(dx, dy, hitWall.nx, hitWall.ny);
        dx = rv.vx; dy = rv.vy;
        var l = len(dx, dy) || 1; dx /= l; dy /= l;
        bounces++;
        points.push({ x: x, y: y, bounces: bounces, reflect: { nx: hitWall.nx, ny: hitWall.ny } });
        if (bounces > maxBounces) break;
      }
      if (traveled > maxDist) break;
    }
    return { points: points, hitTarget: hitTarget, hitSelf: hitSelf,
             hitTime: hitTime, bounces: bounces, end: { x: x, y: y } };
  }

  // ---------- 2. 两阶段选角：扇区粗筛 + 精筛 ----------
  // 找到能命中目标（考虑提前量）且不自伤的最佳发射角。
  // params: { coarse:72, fine:9, maxBounces:3, safetyWeight, bouncePenalty, aimNoise }
  function findShotSolution(walls, shooter, target, params) {
    params = params || {};
    var coarse = params.coarse || 72;      // 粗筛 5°
    var fine = params.fine || 9;           // 每个候选两侧各精扫 fine 步
    var maxBounces = params.maxBounces != null ? params.maxBounces : 3;
    var bouncePenalty = params.bouncePenalty != null ? params.bouncePenalty : 0.045;
    var safetyWeight = params.safetyWeight != null ? params.safetyWeight : 6;
    var stepFine = (Math.PI * 2 / coarse) / fine;

    // 提前量：预测 target 在子弹飞行时间后的位置（迭代两次收敛）
    var dist0 = len(target.x - shooter.x, target.y - shooter.y);
    var flight = clamp(dist0 / SPEED, 0, 1.2);
    for (var it = 0; it < 2; it++) {
      var px = target.x + (target.vx || 0) * flight;
      var py = target.y + (target.vy || 0) * flight;
      flight = clamp(len(px - shooter.x, py - shooter.y) / SPEED, 0, 1.2);
    }
    var aimX = target.x + (target.vx || 0) * flight;
    var aimY = target.y + (target.vy || 0) * flight;
    var aimPoint = { x: aimX, y: aimY, r: TANK_R };
    var selfCircle = { x: shooter.x, y: shooter.y, r: TANK_R };

    var coarseHits = [];
    var c, res, score;
    for (var i = 0; i < coarse; i++) {
      var a = (i / coarse) * Math.PI * 2;
      c = { angle: a, hit: false, score: -Infinity };
      res = raycastWithBounces(walls, shooter.x, shooter.y, a, {
        maxBounces: maxBounces, target: aimPoint, self: selfCircle
      });
      if (res.hitTarget) {
        score = 1 - res.bounces * bouncePenalty - res.hitTime * 0.12;
        if (res.hitSelf) score -= safetyWeight;
        c.hit = true; c.score = score; c.res = res;
      }
      coarseHits.push(c);
    }

    // 精筛：对每个粗筛命中角，两侧细扫（粗筛没命中也扫直射方向附近）
    var seeds = coarseHits.filter(function (h) { return h.hit; })
      .sort(function (a, b) { return b.score - a.score; }).slice(0, 6);
    if (seeds.length === 0) {
      var direct = Math.atan2(aimX - shooter.x, -(aimY - shooter.y));
      seeds = [{ angle: direct, hit: false, score: 0 }];
    }
    var best = null;
    for (var s = 0; s < seeds.length; s++) {
      var base = seeds[s].angle;
      for (var f = -fine; f <= fine; f++) {
        var af = base + f * stepFine;
        var rr = raycastWithBounces(walls, shooter.x, shooter.y, af, {
          maxBounces: maxBounces, target: aimPoint, self: selfCircle, step: TILE / 8
        });
        if (!rr.hitTarget) continue;
        var sc = 1 - rr.bounces * bouncePenalty - rr.hitTime * 0.12;
        if (rr.hitSelf) sc -= safetyWeight;
        if (!best || sc > best.score) {
          best = { angle: af, score: sc, res: rr, hitTime: rr.hitTime, bounces: rr.bounces, safe: !rr.hitSelf };
        }
      }
    }
    return {
      solution: best,
      coarseHits: coarseHits,
      aimPoint: aimPoint,
      flight: flight
    };
  }

  // ---------- 3. 带反弹的子弹威胁预测（最近接近点 CPA） ----------
  function predictBulletThreat(walls, bullet, tank, horizon) {
    horizon = horizon || 0.9;
    var speed = len(bullet.vx, bullet.vy) || 1;
    var maxDist = speed * horizon;
    var a = Math.atan2(bullet.vy, bullet.vx) + Math.PI / 2; // forward→世界角转换
    // 直接用速度方向投射（raycastWithBounces 用 forward 约定，这里换算）
    var fwdAngle = Math.atan2(bullet.vx, -bullet.vy);
    var res = raycastWithBounces(walls, bullet.x, bullet.y, fwdAngle, {
      maxBounces: 3, maxDist: maxDist, step: TILE / 6,
      target: { x: tank.x + (tank.vx || 0) * 0.15, y: tank.y + (tank.vy || 0) * 0.15, r: TANK_R }
    });
    // 计算路径上离坦克最近距离
    var dmin = Infinity, tmin = 0, travelled = 0, prev = { x: bullet.x, y: bullet.y };
    for (var i = 1; i < res.points.length; i++) {
      var p = res.points[i];
      var segLen = len(p.x - prev.x, p.y - prev.y);
      var steps = Math.max(1, Math.ceil(segLen / 6));
      for (var k = 0; k <= steps; k++) {
        var f = k / steps;
        var x = prev.x + (p.x - prev.x) * f, y = prev.y + (p.y - prev.y) * f;
        var d = len(x - tank.x, y - tank.y);
        if (d < dmin) { dmin = d; tmin = (travelled + segLen * f) / SPEED; }
      }
      travelled += segLen; prev = p;
    }
    return { path: res.points, dmin: dmin, t: tmin,
             dangerous: dmin < TANK_R + BULLET_R + 16, willHit: res.hitTarget };
  }

  // ---------- 4. 短程 rollout 躲弹评分 ----------
  // 对候选移动方向模拟 H 帧，返回安全分（越高越安全）。
  function rolloutSafety(walls, self, bullets, moveVec, frames) {
    frames = frames || 24;
    var dt = 1 / 60;
    var x = self.x, y = self.y;
    var speed = C.CONFIG.TANK_SPEED * dt;
    var dmin = Infinity;
    var diedAt = -1;
    var bx = bullets.map(function (b) { return { x: b.x, y: b.y, vx: b.vx, vy: b.vy, owner: b.owner }; });
    for (var f = 0; f < frames; f++) {
      var nx = x + moveVec.x * speed, ny = y + moveVec.y * speed;
      var probe = { x: nx, y: ny };
      C.moveTank(probe, walls, 0, 0, 0); // 仅靠 moveTank 内部 clamp/推墙需要速度；下面手动推
      // 手动解墙
      var c = Math.floor(nx / TILE), r = Math.floor(ny / TILE);
      for (var cc = c - 1; cc <= c + 1; cc++) for (var rr = r - 1; rr <= r + 1; rr++) {
        if (!C.isWallTile(walls, cc, rr)) continue;
        var col = C.circleRect(nx, ny, TANK_R, cc * TILE, rr * TILE, TILE, TILE);
        if (col.hit) { nx += col.nx * col.depth; ny += col.ny * col.depth; }
      }
      nx = clamp(nx, TANK_R, C.CONFIG.VIEW_W - TANK_R);
      ny = clamp(ny, TANK_R, C.CONFIG.VIEW_H - TANK_R);
      x = nx; y = ny;
      for (var i = 0; i < bx.length; i++) {
        var b = bx[i];
        b.x += b.vx * dt; b.y += b.vy * dt;
        // 子弹撞墙简单反射
        var bc = Math.floor(b.x / TILE), br = Math.floor(b.y / TILE);
        for (var cc2 = bc - 1; cc2 <= bc + 1; cc2++) for (var rr2 = br - 1; rr2 <= br + 1; rr2++) {
          if (!C.isWallTile(walls, cc2, rr2)) continue;
          var col2 = C.circleRect(b.x, b.y, BULLET_R, cc2 * TILE, rr2 * TILE, TILE, TILE);
          if (col2.hit) {
            b.x += col2.nx * (col2.depth + 0.1); b.y += col2.ny * (col2.depth + 0.1);
            var rv = C.reflect(b.vx, b.vy, col2.nx, col2.ny);
            b.vx = rv.vx; b.vy = rv.vy;
          }
        }
        var d = len(b.x - x, b.y - y);
        if (d < dmin) dmin = d;
        if (d < TANK_R + BULLET_R && diedAt < 0) diedAt = f + 1;
      }
      if (diedAt >= 0) break;
    }
    if (diedAt >= 0) return -1 + 0.5 * (diedAt / frames);
    return Math.min(dmin / (TANK_R * 8), 1);
  }

  // ---------- 5. A* 网格寻路 ----------
  // 返回从 start 到 goal 的路径（像素点），找不到返回 []。
  function astarPath(walls, start, goal) {
    var cols = C.CONFIG.COLS, rows = C.CONFIG.ROWS;
    function key(c, r) { return r * cols + c; }
    var sc = clamp(Math.floor(start.x / TILE), 0, cols - 1), sr = clamp(Math.floor(start.y / TILE), 0, rows - 1);
    var gc = clamp(Math.floor(goal.x / TILE), 0, cols - 1), gr = clamp(Math.floor(goal.y / TILE), 0, rows - 1);
    if (C.isWallTile(walls, gc, gr)) return [];
    var open = [{ c: sc, r: sr, g: 0, f: 0, k: key(sc, sr) }];
    var came = Object.create(null), gScore = Object.create(null);
    gScore[key(sc, sr)] = 0;
    var closed = Object.create(null);
    var dirs = [[1,0],[-1,0],[0,1],[0,-1]];
    var guard = 0;
    while (open.length && guard++ < 2000) {
      var bi = 0;
      for (var i = 1; i < open.length; i++) if (open[i].f < open[bi].f) bi = i;
      var cur = open.splice(bi, 1)[0];
      if (cur.c === gc && cur.r === gr) {
        var path = [], k = cur.k;
        while (k != null) {
          var cc = k % cols, rr = Math.floor(k / cols);
          path.push({ x: (cc + 0.5) * TILE, y: (rr + 0.5) * TILE });
          k = came[k];
        }
        return path.reverse();
      }
      closed[cur.k] = true;
      for (var d = 0; d < dirs.length; d++) {
        var nc = cur.c + dirs[d][0], nr = cur.r + dirs[d][1];
        if (nc < 0 || nr < 0 || nc >= cols || nr >= rows) continue;
        if (C.isWallTile(walls, nc, nr)) continue;
        var nk = key(nc, nr);
        if (closed[nk]) continue;
        var ng = cur.g + 1;
        if (gScore[nk] == null || ng < gScore[nk]) {
          came[nk] = cur.k; gScore[nk] = ng;
          var h = Math.abs(nc - gc) + Math.abs(nr - gr);
          open.push({ c: nc, r: nr, g: ng, f: ng + h, k: nk });
        }
      }
    }
    return [];
  }

  // ---------- 6. 综合决策 ----------
  // 优先级：躲弹（rollout）> 反弹命中（两阶段选角）> 寻路到有利位
  // params 来自 DIFFICULTY，可加 { useVisual: true } 让返回携带 debug。
  function advancedDecide(self, enemy, bullets, walls, params) {
    params = params || {};
    var dodgeSkill = params.dodgeSkill != null ? params.dodgeSkill : 0.8;
    var aggression = params.aggression != null ? params.aggression : 0.6;
    var aimNoise = params.aimNoise != null ? params.aimNoise : 0.0;
    var coarse = params.coarse || (dodgeSkill > 0.9 ? 96 : 60);
    var fine = params.fine || (dodgeSkill > 0.9 ? 12 : 6);
    var maxBounces = params.maxBounces != null ? params.maxBounces : 4;

    var dist = len(enemy.x - self.x, enemy.y - self.y);
    var flight = clamp(dist / SPEED, 0, 1.1);
    var aimX = enemy.x + (enemy.vx || 0) * flight;
    var aimY = enemy.y + (enemy.vy || 0) * flight;

    // 威胁检测：带反弹预测
    var threats = [];
    for (var i = 0; i < bullets.length; i++) {
      var b = bullets[i];
      if (b.owner === self.id) continue;
      var th = predictBulletThreat(walls, b, self, 0.9);
      if (th.dangerous) threats.push(th);
    }
    threats.sort(function (a, b) { return a.t - b.t; });
    var imminent = threats[0] || null;

    // rollout 躲弹：8 个方向的短程安全评分
    var dirs = [];
    for (var m = 0; m < 8; m++) {
      var a = m * Math.PI / 4;
      var mv = { x: Math.sin(a), y: -Math.cos(a) };
      dirs.push({ a: a, vec: mv, score: rolloutSafety(walls, self, bullets, mv) });
    }
    dirs.sort(function (a, b) { return b.score - a.score; });
    var bestDodge = dirs[0];
    var inDanger = imminent && imminent.dmin < TANK_R + BULLET_R + 30 && dodgeSkill > 0.2;

    // 两阶段选角
    var shot = findShotSolution(walls, self, { x: aimX, y: aimY, vx: enemy.vx || 0, vy: enemy.vy || 0 }, {
      coarse: coarse, fine: fine, maxBounces: maxBounces
    });
    var sol = shot.solution;

    var desiredAngle, move = 0, mode = 'engage', fire = false;
    if (inDanger) {
      // 躲弹优先：朝 rollout 最安全方向机动（车头朝该方向，前进）
      desiredAngle = bestDodge.a;
      move = 1;
      mode = 'dodge';
      // 若能边躲边安全开火，也开
      if (sol && sol.safe && aggression > 0.5) fire = true;
    } else if (sol && sol.safe) {
      desiredAngle = sol.angle + (aimNoise ? (Math.random() - 0.5) * aimNoise : 0);
      mode = sol.bounces > 0 ? 'ricochet' : 'engage';
      fire = true;
      // 保持距离：太近侧移，太远前进
      if (dist < 140) move = -0.4;
      else if (dist > 300) move = 0.8;
      else move = 0.25;
    } else {
      // 没有安全射击解：A* 寻路到有直射视野的位置
      mode = 'reposition';
      var way = null;
      // 候选：以敌人周围几个偏移点为目标
      var offsets = [[0,0], [TILE*3,0], [-TILE*3,0], [0,TILE*3], [0,-TILE*3]];
      for (var oi = 0; oi < offsets.length; oi++) {
        var gp = { x: aimX + offsets[oi][0], y: aimY + offsets[oi][1] };
        var p = astarPath(walls, self, gp);
        if (p.length > 1) { way = p; break; }
      }
      if (way && way.length > 1) {
        // 走向路径上离自己最近的下一个格点
        var wp = way[1];
        desiredAngle = Math.atan2(wp.x - self.x, -(wp.y - self.y));
        move = 1;
      } else {
        desiredAngle = Math.atan2(aimY - self.y, -(aimX - self.x));
        move = dist > 200 ? 1 : -0.5;
      }
    }

    var diff = C.angleDiff(desiredAngle, self.angle);
    var turn = clamp(diff * 3.2, -1, 1);
    // 开火还需车头大致对准解（避免乱射自伤）
    if (fire && sol) {
      var fireDiff = Math.abs(C.angleDiff(sol.angle, self.angle));
      fire = fireDiff < (params.fireCone || 0.2);
    }

    return {
      turn: turn,
      move: move * (params.moveScale || 1),
      fire: fire,
      threat: !!inDanger,
      debug: {
        mode: mode,
        solution: sol ? { angle: sol.angle, path: sol.res.points, bounces: sol.bounces,
                          safe: sol.safe, hitTime: sol.hitTime } : null,
        coarseHits: shot.coarseHits.filter(function (h) { return h.hit; })
          .map(function (h) { return { angle: h.angle, score: h.score, path: h.res.points }; }),
        aimPoint: shot.aimPoint,
        threatPaths: threats.slice(0, 3).map(function (t) { return t.path; }),
        dodgeScores: dirs.map(function (d) { return { angle: d.a, score: d.score }; }),
        chosenDodge: bestDodge ? bestDodge.a : 0,
        dist: dist
      }
    };
  }

  return {
    raycastWithBounces: raycastWithBounces,
    findShotSolution: findShotSolution,
    predictBulletThreat: predictBulletThreat,
    rolloutSafety: rolloutSafety,
    astarPath: astarPath,
    advancedDecide: advancedDecide
  };
});
