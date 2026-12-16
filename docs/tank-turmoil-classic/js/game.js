/*
 * game.js — 坦克动荡复刻：表现层（渲染 / 输入 / 状态机 / 音效）
 * 依赖 core.js 提供的 window.TC 纯逻辑层。
 */
(function () {
  'use strict';
  // 把 CONFIG 常量展开到 C 上，使 C.TANK_R / C.VIEW_W 等可直接访问
  var C = Object.assign({}, window.TC, window.TC.CONFIG);

  // ---------- DOM ----------
  var $ = function (id) { return document.getElementById(id); };
  var canvas = $('game');
  var ctx = canvas.getContext('2d');
  var stage = $('stage');
  var elMenu = $('menu'), elHelp = $('help'), elPause = $('pause'), elResult = $('result');
  var elHud = $('hud'), elToast = $('toast'), elTouchUI = $('touchUI');

  // ---------- 游戏状态 ----------
  var STATE = { MENU: 0, PLAYING: 1, PAUSED: 2, RESULT: 3, HELP: 4 };
  var state = STATE.MENU;
  var mode = 'solo';            // solo | duo
  var difficulty = 'NORMAL';
  var mapIndex = 0;
  var walls = null;
  var tanks = [];
  var bullets = [];
  var mines = [];
  var powerups = [];
  var particles = [];
  var shockwaves = [];
  var floaters = [];
  var scores = [0, 0];
  var timeLeft = 90;
  var powerTimer = 0;
  var shake = 0;
  var toastTimer = 0;
  var lastTime = 0;
  var rafId = 0;
  var rngSeed = 12345;

  // ---------- 超级外挂状态 ----------
  var cheat = {
    p1: false,          // 玩家1 自动游玩
    p2: false,          // 玩家2 自动游玩（AI 模式下为莱卡）
    keySeq: [],         // 最近按键序列（神秘口令检测）
    fx: 0,              // 激活特效衰减
    badgeTimer: 0
  };

  // ---------- AI 可视化调试状态 ----------
  var debug = {
    show: false,        // V 键切换：整体调试层
    showAllAI: false,   // 是否同时显示两辆 AI 的规划
    showRays: true,     // 候选射线扇区
    showThreat: true,   // 子弹威胁预测轨迹
    showDodge: true,    // 躲避方向评分
    trails: true        // AI 移动轨迹
  };
  var aiDebug = [null, null];       // 两辆坦克的最近一次决策快照
  var lastDebugTank = 1;            // 默认显示玩家2（莱卡/对手）
  var aiTrail = [[], []];           // 移动轨迹点队列
  var aiTrailTimer = 0;

  function rng() { rngSeed = (rngSeed * 1103515245 + 12345) & 0x7fffffff; return rngSeed / 0x7fffffff; }

  // ---------- 输入 ----------
  var keys = Object.create(null);
  var touch = [
    { active: false, mx: 0, my: 0, fire: false, id: null },
    { active: false, mx: 0, my: 0, fire: false, id: null }
  ];

  window.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    keys[k] = true;
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].indexOf(k) >= 0) e.preventDefault();
    if ((k === 'p' || k === 'escape')) {
      if (state === STATE.PLAYING) pauseGame();
      else if (state === STATE.PAUSED) resumeGame();
    }
    // AI 可视化调试层：V 开关，Shift+V 切换全部 AI，数字键切换面板细节
    if (k === 'v' && document.activeElement !== $('secretInput')) {
      if (e.shiftKey) debug.showAllAI = !debug.showAllAI;
      else debug.show = !debug.show;
      $('debugPanel').classList.toggle('hidden', !debug.show);
      $('debugHint').classList.toggle('hidden', debug.show);
    }
    if (k === '1' && debug.show) debug.showRays = !debug.showRays;
    if (k === '2' && debug.show) debug.showThreat = !debug.showThreat;
    if (k === '3' && debug.show) debug.showDodge = !debug.showDodge;
    if (k === '4' && debug.show) { debug.trails = !debug.trails; if (!debug.trails) { aiTrail[0] = []; aiTrail[1] = []; } }
    if (k === 'tab' && debug.show) { e.preventDefault(); lastDebugTank = lastDebugTank === 0 ? 1 : 0; }
    // 神秘口令检测（任何状态均可触发）
    checkSecretCode(k);
  });
  window.addEventListener('keyup', function (e) { keys[e.key.toLowerCase()] = false; });
  window.addEventListener('blur', function () { keys = Object.create(null); if (state === STATE.PLAYING) pauseGame(); });

  // ---------- 外挂核心逻辑 ----------
  function checkSecretCode(k) {
    cheat.keySeq.push(k);
    if (cheat.keySeq.length > 12) cheat.keySeq.shift();
    // 玩家1：↑↑↓↓←→←→BA
    if (C.matchCode(cheat.keySeq, C.CHEAT_CODES.p1)) {
      cheat.keySeq.length = 0;
      activateCheat(1);
    }
    // 玩家2：↑↑↓↓←→←→YX
    else if (C.matchCode(cheat.keySeq, C.CHEAT_CODES.p2)) {
      cheat.keySeq.length = 0;
      activateCheat(2);
    }
  }

  // 激活/关闭外挂。which: 1|2|'both'
  function activateCheat(which, forceOff) {
    Audio.init();
    var targets = which === 'both' ? [1, 2] : [which];
    var turnedOn = false;
    targets.forEach(function (n) {
      var key = n === 1 ? 'p1' : 'p2';
      cheat[key] = forceOff ? false : !cheat[key];
      if (cheat[key]) turnedOn = true;
    });
    if (turnedOn) {
      cheat.fx = 1;
      cheat.badgeTimer = 2.4;
      Audio.win();
      spawnParticles(C.VIEW_W / 2, C.VIEW_H / 2, 40, '#ffcf4a', 320, 0.8);
      showCheatBanner(which === 'both' ? '双 · 超级外挂已激活' : (which === 1 ? '玩家1 · 超级外挂已激活' : '玩家2 · 超级外挂已激活'));
    } else {
      showCheatBanner('外挂已关闭');
    }
    updateCheatHud();
  }

  function showCheatBanner(text) {
    var banner = $('cheatBanner');
    banner.textContent = text;
    banner.classList.remove('hidden');
    banner.style.animation = 'none'; void banner.offsetWidth; banner.style.animation = '';
    clearTimeout(cheat._bannerTimer);
    cheat._bannerTimer = setTimeout(function () { banner.classList.add('hidden'); }, 2200);
  }

  function updateCheatHud() {
    $('cheatBadge1').classList.toggle('hidden', !cheat.p1);
    $('cheatBadge2').classList.toggle('hidden', !cheat.p2);
  }

  function isTouchDevice() {
    return ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
  }

  // 摇杆绑定
  function bindStick(zoneId, knobId, idx) {
    var zone = $(zoneId), knob = $(knobId);
    var R = 45;
    function reset() { touch[idx].mx = 0; touch[idx].my = 0; touch[idx].active = false; knob.style.transform = 'translate(0px,0px)'; }
    zone.addEventListener('pointerdown', function (e) {
      if (e.target.classList.contains('fire-btn')) return;
      touch[idx].active = true; touch[idx].id = e.pointerId;
      zone.setPointerCapture(e.pointerId);
      move(e);
    });
    function move(e) {
      if (!touch[idx].active) return;
      var r = zone.getBoundingClientRect();
      // 摇杆底座位于 zone 左下角 130x130
      var bx = r.left, by = r.bottom - 130;
      var dx = e.clientX - (bx + 65), dy = e.clientY - (by + 65);
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d > R) { dx = dx / d * R; dy = dy / d * R; d = R; }
      knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      touch[idx].mx = dx / R; touch[idx].my = dy / R;
    }
    zone.addEventListener('pointermove', move);
    function up(e) { if (touch[idx].id === e.pointerId) reset(); }
    zone.addEventListener('pointerup', up);
    zone.addEventListener('pointercancel', up);
  }
  bindStick('stickZone1', 'knob1', 0);
  bindStick('stickZone2', 'knob2', 1);
  function bindFire(id, idx) {
    var btn = $(id);
    btn.addEventListener('pointerdown', function (e) { e.preventDefault(); touch[idx].fire = true; btn.style.filter = 'brightness(1.4)'; });
    function off() { touch[idx].fire = false; btn.style.filter = ''; }
    btn.addEventListener('pointerup', off);
    btn.addEventListener('pointercancel', off);
    btn.addEventListener('pointerleave', off);
  }
  bindFire('fire1', 0);
  bindFire('fire2', 1);

  // ---------- 音效（WebAudio 合成，无外部资源） ----------
  var Audio = {
    ctx: null, master: null, enabled: true,
    init: function () {
      if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) { this.enabled = false; return; }
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.22;
        this.master.connect(this.ctx.destination);
      } catch (e) { this.enabled = false; }
    },
    tone: function (f0, f1, dur, type, vol, delay) {
      if (!this.enabled || !this.ctx) return;
      var t = this.ctx.currentTime + (delay || 0);
      var o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = type || 'square';
      o.frequency.setValueAtTime(f0, t);
      if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.3, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + dur + 0.02);
    },
    noise: function (dur, vol) {
      if (!this.enabled || !this.ctx) return;
      var n = Math.floor(this.ctx.sampleRate * dur);
      var buf = this.ctx.createBuffer(1, n, this.ctx.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / n);
      var src = this.ctx.createBufferSource(), g = this.ctx.createGain(), f = this.ctx.createBiquadFilter();
      f.type = 'lowpass'; f.frequency.value = 1200;
      g.gain.value = vol || 0.4;
      src.buffer = buf; src.connect(f); f.connect(g); g.connect(this.master); src.start();
    },
    shoot: function () { this.tone(520, 180, 0.12, 'square', 0.22); },
    bounce: function () { this.tone(880, 620, 0.06, 'triangle', 0.12); },
    explode: function () { this.noise(0.45, 0.55); this.tone(160, 40, 0.4, 'sawtooth', 0.3); },
    pickup: function () { this.tone(660, 990, 0.1, 'sine', 0.28); this.tone(990, 1320, 0.12, 'sine', 0.22, 0.08); },
    loseLife: function () { this.tone(300, 80, 0.5, 'sawtooth', 0.35); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { Audio.tone(f, f, 0.18, 'triangle', 0.3, i * 0.13); }); },
    tick: function () { this.tone(720, 720, 0.05, 'sine', 0.18); }
  };

  // ---------- 坦克工厂 ----------
  function makeTank(id, x, y, angle, isAI) {
    return {
      id: id, x: x, y: y, angle: angle, vx: 0, vy: 0,
      lives: C.LIVES, isAI: !!isAI,
      fireCd: 0, respawn: 0, invuln: C.SPAWN_INVULN,
      buffs: { shield: 0, triple: 0, rapid: 0, speed: 0, homing: 0, laser: 0, mine: 0, invisible: 0 },
      dodgeTarget: 0, dead: false, muzzle: 0, aiFireCd: 0
    };
  }

  function resetRound(showToast) {
    var sp = C.spawnPoints(mapIndex);
    tanks[0].x = sp[0].x; tanks[0].y = sp[0].y; tanks[0].angle = sp[0].angle;
    tanks[1].x = sp[1].x; tanks[1].y = sp[1].y; tanks[1].angle = sp[1].angle;
    tanks.forEach(function (t) {
      t.lives = C.LIVES; t.dead = false; t.respawn = 0; t.invuln = C.SPAWN_INVULN;
      t.vx = 0; t.vy = 0; t.fireCd = 0; t.aiFireCd = 0;
      Object.keys(t.buffs).forEach(function (k) { t.buffs[k] = 0; });
    });
    bullets.length = 0; mines.length = 0; powerups.length = 0;
    particles.length = 0; shockwaves.length = 0; floaters.length = 0;
    powerTimer = 2.5;
    if (showToast) showToast('开 火！', 0.9);
  }

  function startGame() {
    Audio.init();
    rngSeed = (Date.now() & 0x7fffffff) || 12345;
    walls = C.buildWalls(mapIndex);
    var sp = C.spawnPoints(mapIndex);
    tanks = [
      makeTank(1, sp[0].x, sp[0].y, sp[0].angle, false),
      makeTank(2, sp[1].x, sp[1].y, sp[1].angle, mode === 'solo')
    ];
    scores = [0, 0]; timeLeft = 90; shake = 0;
    bullets.length = 0; mines.length = 0; powerups.length = 0;
    particles.length = 0; shockwaves.length = 0; floaters.length = 0;
    powerTimer = 2.5;
    updateHudStatic();
    elMenu.classList.add('hidden'); elHelp.classList.add('hidden');
    elResult.classList.add('hidden'); elPause.classList.add('hidden');
    elHud.classList.remove('hidden');
    $('debugHint').classList.toggle('hidden', debug.show);
    $('debugPanel').classList.toggle('hidden', !debug.show);
    $('touchUI').classList.toggle('hidden', !(isTouchDevice() || window.innerWidth < 820));
    $('stickZone2').style.display = (mode === 'duo') ? 'block' : 'none';
    state = STATE.PLAYING;
    showToast('准 备…', 0.7);
    setTimeout(function () { if (state === STATE.PLAYING) showToast('开 火！', 0.8); }, 720);
  }

  function pauseGame() { if (state !== STATE.PLAYING) return; state = STATE.PAUSED; elPause.classList.remove('hidden'); }
  function resumeGame() { if (state !== STATE.PAUSED) return; state = STATE.PLAYING; elPause.classList.add('hidden'); lastTime = performance.now(); }
  function quitToMenu() {
    state = STATE.MENU;
    elPause.classList.add('hidden'); elResult.classList.add('hidden'); elHelp.classList.add('hidden');
    elHud.classList.add('hidden'); elTouchUI.classList.add('hidden'); elToast.classList.add('hidden');
    $('debugPanel').classList.add('hidden'); $('debugHint').classList.add('hidden');
    elMenu.classList.remove('hidden');
  }
  function endGame(winner) {
    state = STATE.RESULT;
    var title = $('resultTitle');
    if (mode === 'solo') {
      title.textContent = winner === 0 ? '胜利！' : '败北…';
      title.style.color = winner === 0 ? 'var(--gold)' : 'var(--p2)';
    } else {
      title.textContent = (winner === 0 ? '玩家 1' : '玩家 2') + ' 获胜！';
      title.style.color = winner === 0 ? 'var(--p1)' : 'var(--p2)';
    }
    $('resultScore').textContent = scores[0] + ' : ' + scores[1];
    $('resultDetail').textContent = winner === 0 ? '你击退了莱卡，战场归你' : '莱卡的奸笑还在回荡…';
    elResult.classList.remove('hidden');
    elHud.classList.add('hidden');
    elTouchUI.classList.add('hidden');
    if (winner === 0) Audio.win(); else Audio.loseLife();
  }

  function showToast(text, dur) {
    elToast.textContent = text;
    elToast.classList.remove('hidden');
    toastTimer = dur || 1;
    // 重触发动画
    elToast.style.animation = 'none'; void elToast.offsetWidth; elToast.style.animation = '';
  }

  // ---------- 开火 ----------
  function fire(tank) {
    if (tank.dead || tank.fireCd > 0 || state !== STATE.PLAYING) return;
    var btime = tank.buffs.rapid > 0 ? 0.24 : C.FIRE_CD;
    tank.fireCd = btime;
    tank.muzzle = 1;
    var f = C.forward(tank.angle);
    var ox = tank.x + f.x * (C.TANK_R + 10), oy = tank.y + f.y * (C.TANK_R + 10);
    var count = tank.buffs.triple > 0 ? 3 : 1;
    var spread = tank.buffs.triple > 0 ? 0.19 : 0;
    for (var i = 0; i < count; i++) {
      var a = tank.angle + (i - (count - 1) / 2) * spread;
      var d = C.forward(a);
      var spd = C.BULLET_SPEED * (tank.buffs.laser > 0 ? 1.5 : 1);
      bullets.push({
        x: ox, y: oy, vx: d.x * spd, vy: d.y * spd, owner: tank.id,
        bounces: 0, life: 6.5, r: tank.buffs.laser > 0 ? 7 : C.BULLET_R,
        homing: tank.buffs.homing > 0, laser: tank.buffs.laser > 0,
        trail: [], hitSet: Object.create(null), dead: false
      });
    }
    Audio.shoot();
    spawnParticles(ox, oy, 6, '#ffd27a', 90, 0.25);
    shake = Math.max(shake, 2);
  }

  // ---------- 特效 ----------
  function spawnParticles(x, y, n, color, speed, life) {
    for (var i = 0; i < n; i++) {
      var a = rng() * Math.PI * 2, s = speed * (0.4 + rng() * 0.8);
      particles.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
        life: life * (0.6 + rng() * 0.6), maxLife: life, color: color, size: 2 + rng() * 3 });
    }
  }
  function explode(x, y, color) {
    Audio.explode();
    spawnParticles(x, y, 26, color, 260, 0.6);
    spawnParticles(x, y, 14, '#ffffff', 180, 0.35);
    shockwaves.push({ x: x, y: y, r: 6, max: 60, life: 0.4, color: color });
    shake = Math.max(shake, 11);
  }
  function addFloater(x, y, text, color) { floaters.push({ x: x, y: y, text: text, color: color, life: 1.1 }); }

  // ---------- 更新 ----------
  function update(dt) {
    // 计时
    timeLeft -= dt;
    if (timeLeft <= 0) {
      timeLeft = 0;
      endGame(scores[0] === scores[1] ? (tanks[0].lives >= tanks[1].lives ? 0 : 1) : (scores[0] > scores[1] ? 0 : 1));
      return;
    }
    if (toastTimer > 0) { toastTimer -= dt; if (toastTimer <= 0) elToast.classList.add('hidden'); }
    if (shake > 0) shake = Math.max(0, shake - dt * 30);
    if (cheat.fx > 0) cheat.fx = Math.max(0, cheat.fx - dt * 0.8);
    if (cheat.badgeTimer > 0) cheat.badgeTimer = Math.max(0, cheat.badgeTimer - dt);

    var params = C.DIFFICULTY[difficulty];

    // 坦克
    for (var ti = 0; ti < tanks.length; ti++) {
      var t = tanks[ti];
      // buff 计时
      Object.keys(t.buffs).forEach(function (k) { if (t.buffs[k] > 0) t.buffs[k] = Math.max(0, t.buffs[k] - dt); });
      if (t.invuln > 0) t.invuln = Math.max(0, t.invuln - dt);
      if (t.muzzle > 0) t.muzzle = Math.max(0, t.muzzle - dt * 6);
      if (t.fireCd > 0) t.fireCd = Math.max(0, t.fireCd - dt);
      if (t.dead) {
        t.respawn -= dt;
        if (t.respawn <= 0) {
          var sp = C.spawnPoints(mapIndex)[ti];
          t.x = sp.x; t.y = sp.y; t.angle = sp.angle;
          t.dead = false; t.lives = C.LIVES; t.invuln = C.SPAWN_INVULN;
        }
        continue;
      }

      var turn = 0, move = 0, wantFire = false;
      var cheated = ti === 0 ? cheat.p1 : cheat.p2;
      if (cheated || t.isAI) {
        // 高级 AI：反弹弹道预判 + 提前量 + 自伤规避 + rollout 躲弹 + A* 寻路
        if (t.aiFireCd > 0) t.aiFireCd -= dt;
        var enemy = tanks[1 - ti];
        var aiParams;
        if (cheated) {
          // 外挂：最高精度、最激进、最高射速
          aiParams = { dodgeSkill: 1, aggression: 1, coarse: 108, fine: 14, maxBounces: 5,
                       bouncePenalty: 0.03, safetyWeight: 8, aimNoise: 0, fireCone: 0.12, moveScale: 1.08 };
        } else {
          // 莱卡：按难度分级（三档 AI 梯队 Dmitry / Boris / Laika）
          aiParams = {
            dodgeSkill: params.dodgeSkill, aggression: params.aggression,
            coarse: difficulty === 'INSANE' ? 100 : (difficulty === 'EASY' ? 48 : 72),
            fine: difficulty === 'INSANE' ? 12 : 6,
            maxBounces: difficulty === 'EASY' ? 2 : 4,
            aimNoise: difficulty === 'EASY' ? 0.16 : (difficulty === 'NORMAL' ? 0.05 : 0.01),
            fireCone: params.fireCone, moveScale: params.moveScale
          };
        }
        var adv = window.TCAI.advancedDecide(t, enemy, bullets, walls, aiParams);
        turn = adv.turn; move = adv.move;
        wantFire = adv.fire && t.aiFireCd <= 0;
        if (wantFire) {
          t.aiFireCd = (cheated ? C.FIRE_CD * 0.42 : C.FIRE_CD / params.fireRate) * (0.9 + rng() * 0.2);
        }
        // 保存调试快照（供可视化层）
        if (ti === lastDebugTank || debug.showAllAI) {
          aiDebug[ti] = adv.debug;
          aiDebug[ti].ownerId = t.id;
        }
      } else if (ti === 0) {
        // 玩家1: WASD + 空格
        if (keys['w']) move += 1; if (keys['s']) move -= 1;
        if (keys['d']) turn += 1; if (keys['a']) turn -= 1;
        if (keys[' ']) wantFire = true;
        if (touch[0].active) { move += -touch[0].my; turn += touch[0].mx; }
        if (touch[0].fire) wantFire = true;
      } else {
        // 玩家2: 方向键 + 回车
        if (keys['arrowup']) move += 1; if (keys['arrowdown']) move -= 1;
        if (keys['arrowright']) turn += 1; if (keys['arrowleft']) turn -= 1;
        if (keys['enter']) wantFire = true;
        if (touch[1].active) { move += -touch[1].my; turn += touch[1].mx; }
        if (touch[1].fire) wantFire = true;
      }

      t.angle = C.normAngle(t.angle + C.clamp(turn, -1, 1) * C.TANK_TURN * dt);
      var speedMul = t.buffs.speed > 0 ? 1.55 : 1;
      var f = C.forward(t.angle);
      var mv = C.clamp(move, -1, 1) * C.TANK_SPEED * speedMul;
      var oldX = t.x, oldY = t.y;
      C.moveTank(t, walls, f.x * mv, f.y * mv, dt);
      t.vx = (t.x - oldX) / (dt || 1); t.vy = (t.y - oldY) / (dt || 1);
      if (wantFire) fire(t);
    }

    // 子弹
    for (var bi = bullets.length - 1; bi >= 0; bi--) {
      var b = bullets[bi];
      if (b.homing) {
        var target = tanks.find(function (tk) { return tk.id !== b.owner && !tk.dead; });
        if (target) {
          var desired = Math.atan2(target.y - b.y, target.x - b.x);
          var cur = Math.atan2(b.vy, b.vx);
          var na = cur + C.clamp(C.angleDiff(desired, cur), -2.6 * dt, 2.6 * dt);
          var sp = C.len(b.vx, b.vy);
          b.vx = Math.cos(na) * sp; b.vy = Math.sin(na) * sp;
        }
      }
      var nb = C.stepBullet(b, walls, dt);
      if (nb > 0) {
        b.bounces += nb;
        Audio.bounce();
        spawnParticles(b.x, b.y, 4, '#ffe9a8', 70, 0.2);
      }
      b.life -= dt;
      b.trail.push({ x: b.x, y: b.y });
      if (b.trail.length > 7) b.trail.shift();
      // 命中判定
      for (var ki = 0; ki < tanks.length; ki++) {
        var tk = tanks[ki];
        if (tk.id === b.owner || tk.dead || tk.invuln > 0) continue;
        if (b.hitSet[tk.id]) continue;
        var dx = tk.x - b.x, dy = tk.y - b.y;
        if (dx * dx + dy * dy <= (C.TANK_R + b.r) * (C.TANK_R + b.r)) {
          b.hitSet[tk.id] = true;
          if (tk.buffs.shield > 0) {
            tk.buffs.shield = 0;
            spawnParticles(tk.x, tk.y, 12, '#4fc3f7', 150, 0.4);
            shockwaves.push({ x: tk.x, y: tk.y, r: 10, max: 45, life: 0.35, color: '#4fc3f7' });
            addFloater(tk.x, tk.y - 26, '护盾抵消', '#4fc3f7');
            Audio.bounce();
          } else {
            killTank(tk, tanks[b.owner - 1]);
          }
          if (!b.laser) b.dead = true;
        }
      }
      if (b.dead || b.life <= 0 || b.bounces > C.MAX_BOUNCES) bullets.splice(bi, 1);
    }

    // 地雷
    for (var mi = mines.length - 1; mi >= 0; mi--) {
      var m = mines[mi];
      m.arm -= dt;
      var trig = null;
      for (var tj = 0; tj < tanks.length; tj++) {
        var mt = tanks[tj];
        if (mt.id === m.owner || mt.dead) continue;
        if (C.len(mt.x - m.x, mt.y - m.y) < C.TANK_R + 14) { trig = mt; break; }
      }
      if (m.arm <= 0 && trig) {
        explode(m.x, m.y, '#ff8a3d');
        // 范围伤害
        tanks.forEach(function (tt) {
          if (tt.id !== m.owner && !tt.dead && tt.invuln <= 0 && C.len(tt.x - m.x, tt.y - m.y) < 70) {
            if (tt.buffs.shield > 0) { tt.buffs.shield = 0; }
            else killTank(tt, tanks[m.owner - 1]);
          }
        });
        mines.splice(mi, 1);
      }
    }

    // 道具生成
    powerTimer -= dt;
    if (powerTimer <= 0) {
      if (powerups.length < C.POWER_MAX) {
        var p = C.randomPowerPos(walls, rng);
        if (p) powerups.push({ x: p.x, y: p.y, type: p.type, life: C.POWER_LIFE, spin: rng() * 6 });
      }
      powerTimer = C.POWER_INTERVAL[0] + rng() * (C.POWER_INTERVAL[1] - C.POWER_INTERVAL[0]);
    }
    for (var pi = powerups.length - 1; pi >= 0; pi--) {
      var pw = powerups[pi];
      pw.life -= dt; pw.spin += dt * 2;
      var taken = false;
      for (var ui = 0; ui < tanks.length; ui++) {
        var ut = tanks[ui];
        if (ut.dead) continue;
        if (C.len(ut.x - pw.x, ut.y - pw.y) < C.TANK_R + 14) {
          applyPower(ut, pw.type);
          Audio.pickup();
          addFloater(ut.x, ut.y - 30, C.POWER_LABEL[pw.type], C.POWER_COLOR[pw.type]);
          spawnParticles(pw.x, pw.y, 16, C.POWER_COLOR[pw.type], 160, 0.5);
          taken = true; break;
        }
      }
      if (taken || pw.life <= 0) powerups.splice(pi, 1);
    }

    // AI 移动轨迹采样（可视化调试）
    if (debug.show && debug.trails) {
      aiTrailTimer += dt;
      if (aiTrailTimer > 0.05) {
        aiTrailTimer = 0;
        tanks.forEach(function (t, idx) {
          if ((idx === 0 ? cheat.p1 : cheat.p2) || t.isAI) {
            aiTrail[idx].push({ x: t.x, y: t.y });
            if (aiTrail[idx].length > 90) aiTrail[idx].shift();
          }
        });
      }
    }

    // 粒子/冲击波/飘字
    for (var i = particles.length - 1; i >= 0; i--) {
      var pa = particles[i];
      pa.x += pa.vx * dt; pa.y += pa.vy * dt; pa.vx *= 0.94; pa.vy *= 0.94;
      pa.life -= dt;
      if (pa.life <= 0) particles.splice(i, 1);
    }
    for (var si = shockwaves.length - 1; si >= 0; si--) {
      var sw = shockwaves[si];
      sw.life -= dt; sw.r += (sw.max - sw.r) * Math.min(1, dt * 8);
      if (sw.life <= 0) shockwaves.splice(si, 1);
    }
    for (var fi = floaters.length - 1; fi >= 0; fi--) {
      var fl = floaters[fi]; fl.y -= 26 * dt; fl.life -= dt;
      if (fl.life <= 0) floaters.splice(fi, 1);
    }

    updateHudDynamic();
  }

  function killTank(victim, killer) {
    victim.dead = true; victim.respawn = C.RESPAWN_DELAY; victim.lives--;
    explode(victim.x, victim.y, victim.id === 1 ? '#4db5ff' : '#ff5b5b');
    Audio.loseLife();
    if (killer) {
      scores[killer.id - 1]++;
      if (scores[killer.id - 1] >= C.WIN_SCORE) { updateHudDynamic(); endGame(killer.id - 1); return; }
    }
    showToast(victim.id === 1 ? '玩家1 被击毁' : (victim.id === 2 && mode === 'solo' ? '命中莱卡！' : '玩家2 被击毁'), 0.85);
    updateHudDynamic();
  }

  function applyPower(t, type) {
    if (type === 'mine') {
      mines.push({ x: t.x, y: t.y, owner: t.id, arm: 0.55 });
    } else if (type === 'shield') {
      t.buffs.shield = 1;
    } else {
      t.buffs[type] = C.BUFF_TIME;
    }
  }

  // ---------- HUD ----------
  function updateHudStatic() {
    $('name1').textContent = '玩家 1';
    $('name2').textContent = mode === 'solo' ? ('莱卡 AI · ' + ({ EASY: '简单', NORMAL: '普通', INSANE: '疯狂' }[difficulty])) : '玩家 2';
    $('hudMap').textContent = C.MAPS[mapIndex].name;
    elHud.querySelector('.hud-left').style.borderLeftColor = '#4db5ff';
    elHud.querySelector('.hud-right').style.borderRightColor = mode === 'solo' ? '#ff5b5b' : '#ff5b5b';
  }
  var lastTimerSec = -1;
  function updateHudDynamic() {
    $('score1').textContent = scores[0];
    $('score2').textContent = scores[1];
    var sec = Math.ceil(timeLeft);
    if (sec !== lastTimerSec) {
      lastTimerSec = sec;
      var m = Math.floor(sec / 60), s = sec % 60;
      $('timer').textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
      if (sec <= 10 && sec > 0) Audio.tick();
    }
    renderLives('lives1', tanks[0]);
    renderLives('lives2', tanks[1]);
    renderBuffs('buffs1', tanks[0]);
    renderBuffs('buffs2', tanks[1]);
    if (debug.show) updateDebugPanel();
  }

  var MODE_LABEL = { engage: '直射瞄准', ricochet: '反弹预判', dodge: '紧急躲弹', reposition: '绕墙寻位' };
  function updateDebugPanel() {
    var d = aiDebug[lastDebugTank];
    $('debugOwner').textContent = lastDebugTank === 0 ? '玩家1' : (tanks[1] && tanks[1].isAI ? '莱卡 AI' : '玩家2');
    if (!d) {
      $('dbgMode').textContent = '待机';
      return;
    }
    $('dbgMode').textContent = MODE_LABEL[d.mode] || d.mode;
    $('dbgMode').style.color = d.mode === 'dodge' ? '#ff7043' : (d.mode === 'ricochet' ? '#ffcf4a' : '#7fd4ff');
    if (d.solution) {
      $('dbgSolution').textContent = d.solution.safe ? '✓ 安全' : '✗ 自伤风险';
      $('dbgSolution').style.color = d.solution.safe ? '#66bb6a' : '#ff5252';
      $('dbgBounce').textContent = d.solution.bounces + ' 次';
      $('dbgTime').textContent = (d.solution.hitTime * 1000).toFixed(0) + ' ms';
    } else {
      $('dbgSolution').textContent = '无解'; $('dbgSolution').style.color = '#8b9bb4';
      $('dbgBounce').textContent = '—'; $('dbgTime').textContent = '—';
    }
    $('dbgCands').textContent = d.coarseHits ? d.coarseHits.length + ' 个' : '0';
    $('dbgThreats').textContent = d.threatPaths ? d.threatPaths.length + ' 条' : '0';
    $('dbgDist').textContent = d.dist ? d.dist.toFixed(0) + ' px' : '—';
  }

  function renderLives(id, t) {
    var el = $(id), html = '';
    for (var i = 0; i < C.LIVES; i++) html += '<div class="life-pip' + (i < t.lives ? '' : ' empty') + '"></div>';
    if (el.dataset.cache !== html) { el.innerHTML = html; el.dataset.cache = html; }
  }
  function renderBuffs(id, t) {
    var el = $(id), html = '';
    Object.keys(t.buffs).forEach(function (k) {
      if (t.buffs[k] > 0) html += '<span class="buff-chip" style="background:' + C.POWER_COLOR[k] + '">' + C.POWER_LABEL[k] + '</span>';
    });
    if (el.dataset.cache !== html) { el.innerHTML = html; el.dataset.cache = html; }
  }

  // ---------- 渲染 ----------
  function render() {
    ctx.clearRect(0, 0, C.VIEW_W, C.VIEW_H);
    ctx.save();
    if (shake > 0) ctx.translate((rng() - 0.5) * shake, (rng() - 0.5) * shake);

    drawFloor();
    drawWalls();
    drawMines();
    drawPowerups();
    tanks.forEach(function (t) { if (!t.dead) drawTank(t); });
    bullets.forEach(drawBullet);
    drawParticles();
    drawShockwaves();
    drawFloaters();
    if (debug.show) drawDebugLayer();
    ctx.restore();
    // 外挂激活全屏光晕（不随镜头震动）
    if (cheat.fx > 0) {
      ctx.save();
      ctx.globalAlpha = cheat.fx * 0.32;
      var gg = ctx.createRadialGradient(C.VIEW_W / 2, C.VIEW_H / 2, 40, C.VIEW_W / 2, C.VIEW_H / 2, C.VIEW_W * 0.7);
      gg.addColorStop(0, 'rgba(255,207,74,.9)');
      gg.addColorStop(1, 'rgba(255,207,74,0)');
      ctx.fillStyle = gg;
      ctx.fillRect(0, 0, C.VIEW_W, C.VIEW_H);
      ctx.restore();
    }
  }

  // ---------- AI 可视化调试层 ----------
  function drawDebugLayer() {
    var owners = debug.showAllAI ? [0, 1] : [lastDebugTank];
    owners.forEach(function (idx) {
      var d = aiDebug[idx];
      if (!d) return;
      var t = tanks[idx];
      if (!t) return;
      var isP1 = idx === 0;
      var hue = isP1 ? '77,181,255' : '255,91,91';

      // 1) AI 移动轨迹（残影点）
      if (debug.trails && aiTrail[idx] && aiTrail[idx].length > 1) {
        ctx.save();
        for (var p = 1; p < aiTrail[idx].length; p++) {
          var a = aiTrail[idx][p - 1], b = aiTrail[idx][p];
          ctx.strokeStyle = 'rgba(' + hue + ',' + (0.06 + 0.34 * p / aiTrail[idx].length) + ')';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
        ctx.restore();
      }

      // 2) 候选射线扇区（粗筛命中角，颜色按评分）
      if (debug.showRays && d.coarseHits && d.coarseHits.length) {
        ctx.save();
        d.coarseHits.forEach(function (h) {
          var score = Math.max(0, Math.min(1, h.score));
          var g = Math.floor(80 + score * 175);
          ctx.strokeStyle = 'rgba(' + g + ',' + Math.floor(220 - score * 120) + ',90,' + (0.12 + score * 0.4) + ')';
          ctx.lineWidth = 1 + score * 1.6;
          drawPolyline(h.path, t.x, t.y);
        });
        ctx.restore();
      }

      // 3) 最佳弹道（高亮金色/白色 + 反弹点标记）
      if (d.solution && d.solution.path) {
        ctx.save();
        ctx.setLineDash([8, 5]);
        ctx.strokeStyle = d.solution.safe ? 'rgba(255,215,90,.95)' : 'rgba(255,70,70,.95)';
        ctx.lineWidth = 2.6;
        ctx.shadowColor = 'rgba(255,215,90,.8)'; ctx.shadowBlur = 8;
        drawPolyline(d.solution.path, t.x, t.y);
        ctx.setLineDash([]);
        // 反弹点
        d.solution.path.forEach(function (pt) {
          if (pt.reflect) {
            ctx.fillStyle = '#ffe08a'; ctx.shadowBlur = 10;
            ctx.beginPath(); ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(255,224,138,.5)'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.arc(pt.x, pt.y, 9, 0, Math.PI * 2); ctx.stroke();
          }
        });
        ctx.restore();
        // 瞄准点
        if (d.aimPoint) {
          ctx.save();
          ctx.strokeStyle = 'rgba(255,215,90,.9)'; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(d.aimPoint.x, d.aimPoint.y, 12, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(d.aimPoint.x - 16, d.aimPoint.y); ctx.lineTo(d.aimPoint.x + 16, d.aimPoint.y);
          ctx.moveTo(d.aimPoint.x, d.aimPoint.y - 16); ctx.lineTo(d.aimPoint.x, d.aimPoint.y + 16); ctx.stroke();
          ctx.restore();
        }
      }

      // 4) 子弹威胁预测轨迹（红色虚线）
      if (debug.showThreat && d.threatPaths && d.threatPaths.length) {
        ctx.save();
        ctx.setLineDash([3, 6]);
        ctx.strokeStyle = 'rgba(255,70,70,.7)'; ctx.lineWidth = 1.6;
        d.threatPaths.forEach(function (path) { drawPolyline(path, 0, 0); });
        ctx.setLineDash([]);
        ctx.restore();
      }

      // 5) 躲避方向评分（8方向小箭头）
      if (debug.showDodge && d.dodgeScores && d.dodgeScores.length) {
        ctx.save();
        d.dodgeScores.forEach(function (o) {
          if (o.score < 0) return;
          var f = C.forward(o.angle);
          var sx = t.x + f.x * 28, sy = t.y + f.y * 28;
          var ex = t.x + f.x * (28 + o.score * 26), ey = t.y + f.y * (28 + o.score * 26);
          ctx.strokeStyle = 'rgba(' + Math.floor(255 - o.score * 180) + ',' + Math.floor(80 + o.score * 175) + ',120,.8)';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
        });
        ctx.restore();
      }
    });
  }

  function drawPolyline(points, fallbackX, fallbackY) {
    if (!points || !points.length) return;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (var i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
    ctx.stroke();
  }

  function drawFloor() {
    var W = C.VIEW_W, H = C.VIEW_H;
    // 底色：中心稍亮的径向氛围光
    var base = ctx.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * 0.75);
    base.addColorStop(0, '#172235');
    base.addColorStop(0.6, '#111a28');
    base.addColorStop(1, '#0b1119');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, W, H);

    // 地面细网格
    ctx.strokeStyle = 'rgba(120,160,210,.06)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (var x = 0; x <= W; x += C.TILE) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
    for (var y = 0; y <= H; y += C.TILE) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
    ctx.stroke();

    // 地面磨损纹理（确定性伪随机点，无需每帧随机）
    ctx.fillStyle = 'rgba(120,160,210,.035)';
    for (var i = 0; i < 90; i++) {
      var px = ((i * 137.5) % W), py = ((i * 311.7) % H);
      var s = 1 + (i % 3);
      ctx.fillRect(px, py, s, s);
    }

    // 中心圆形装饰（双环 + 十字准星）
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.strokeStyle = 'rgba(120,170,220,.07)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 150, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(120,170,220,.045)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, 0, 128, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(120,170,220,.05)';
    ctx.beginPath();
    ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.moveTo(0, -18); ctx.lineTo(0, 18); ctx.stroke();
    ctx.restore();

    // 四角微光
    [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]].forEach(function (p) {
      var g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 70);
      g.addColorStop(0, 'rgba(90,150,210,.06)'); g.addColorStop(1, 'rgba(90,150,210,0)');
      ctx.fillStyle = g; ctx.fillRect(p[0] - 70, p[1] - 70, 140, 140);
    });

    // 暗角
    var vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.68);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,.32)');
    ctx.fillStyle = vig; ctx.fillRect(0, 0, W, H);
  }

  function drawWalls() {
    var T = C.TILE;
    for (var r = 0; r < C.ROWS; r++) {
      for (var c = 0; c < C.COLS; c++) {
        if (!C.isWallTile(walls, c, r)) continue;
        var x = c * T, y = r * T;
        // 落地投影（向右下偏移的柔和阴影，仅当右下是空地时）
        if (!C.isWallTile(walls, c + 1, r) || !C.isWallTile(walls, c, r + 1)) {
          ctx.fillStyle = 'rgba(0,0,0,.22)';
          ctx.fillRect(x + 3, y + 4, T, T);
        }
        // 主体渐变（金属质感）
        var grad = ctx.createLinearGradient(x, y, x + T, y + T);
        grad.addColorStop(0, '#3c546f'); grad.addColorStop(0.5, '#2a3b51'); grad.addColorStop(1, '#1a2534');
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, T, T);
        // 顶部/左侧高光（模拟斜面受光）
        ctx.fillStyle = 'rgba(170,205,240,.28)';
        ctx.fillRect(x, y, T, 3); ctx.fillRect(x, y, 3, T);
        ctx.fillStyle = 'rgba(170,205,240,.12)';
        ctx.beginPath(); ctx.moveTo(x + 3, y + 3); ctx.lineTo(x + 10, y + 3); ctx.lineTo(x + 3, y + 10); ctx.fill();
        // 底部/右侧暗边
        ctx.fillStyle = 'rgba(0,0,0,.32)';
        ctx.fillRect(x, y + T - 3, T, 3); ctx.fillRect(x + T - 3, y, 3, T);
        // 内嵌面板 + 内阴影
        ctx.fillStyle = 'rgba(0,0,0,.14)';
        ctx.fillRect(x + 6, y + 6, T - 12, T - 12);
        var inner = ctx.createLinearGradient(x + 7, y + 7, x + T - 7, y + T - 7);
        inner.addColorStop(0, 'rgba(90,125,165,.28)'); inner.addColorStop(1, 'rgba(30,45,65,.2)');
        ctx.fillStyle = inner;
        ctx.fillRect(x + 7, y + 7, T - 14, T - 14);
        // 四角铆钉
        ctx.fillStyle = 'rgba(190,215,240,.35)';
        [[x + 5, y + 5], [x + T - 7, y + 5], [x + 5, y + T - 7], [x + T - 7, y + T - 7]].forEach(function (p) {
          ctx.beginPath(); ctx.arc(p[0], p[1], 1.6, 0, Math.PI * 2); ctx.fill();
        });
        // 中央细十字纹理
        ctx.strokeStyle = 'rgba(160,195,230,.08)'; ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + T / 2, y + 12); ctx.lineTo(x + T / 2, y + T - 12);
        ctx.moveTo(x + 12, y + T / 2); ctx.lineTo(x + T - 12, y + T / 2);
        ctx.stroke();
      }
    }
  }

  function drawTank(t) {
    var blink = t.invuln > 0 && Math.floor(t.invuln * 12) % 2 === 0;
    // 地面投影（世界坐标，不随车身旋转）
    ctx.save();
    ctx.globalAlpha = blink ? 0.18 : 0.4;
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(t.x + 3, t.y + 5, C.TANK_R + 4, C.TANK_R + 1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(t.x, t.y);
    ctx.rotate(t.angle);
    ctx.globalAlpha = blink ? 0.4 : 1;
    if (t.buffs.invisible > 0) ctx.globalAlpha *= 0.42;
    var bodyColor = t.id === 1 ? '#2f8fd0' : '#d84444';
    var bodyDark = t.id === 1 ? '#1b5d8c' : '#922a2a';
    var trackColor = '#0c121b';
    // 履带
    ctx.fillStyle = trackColor;
    roundRect(ctx, -C.TANK_R - 3, -C.TANK_R + 2, 9, (C.TANK_R - 2) * 2, 3, true);
    roundRect(ctx, C.TANK_R - 6, -C.TANK_R + 2, 9, (C.TANK_R - 2) * 2, 3, true);
    ctx.fillStyle = 'rgba(255,255,255,.12)';
    for (var i = -1; i <= 1; i++) {
      ctx.fillRect(-C.TANK_R - 2, i * 8 - 1, 6, 2);
      ctx.fillRect(C.TANK_R - 5, i * 8 - 1, 6, 2);
    }
    // 车身
    var g = ctx.createLinearGradient(0, -C.TANK_R, 0, C.TANK_R);
    g.addColorStop(0, bodyColor); g.addColorStop(1, bodyDark);
    ctx.fillStyle = g;
    roundRect(ctx, -C.TANK_R + 3, -C.TANK_R + 3, (C.TANK_R - 3) * 2, (C.TANK_R - 3) * 2, 6, true);
    ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 1.5; ctx.stroke();
    // 炮塔
    ctx.fillStyle = t.id === 1 ? '#5cc4ff' : '#ff7676';
    ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.stroke();
    // 炮管（指向 -Y，即 angle 0 的前方）
    var barrelLen = 20 + t.muzzle * 7;
    ctx.fillStyle = '#cfd8e3';
    ctx.fillRect(-3.5, -barrelLen, 7, barrelLen - 4);
    ctx.fillStyle = t.id === 1 ? '#8fdcff' : '#ffaaaa';
    ctx.fillRect(-2, -barrelLen, 4, barrelLen - 4);
    if (t.muzzle > 0) {
      ctx.fillStyle = 'rgba(255,220,120,' + (t.muzzle * 0.9) + ')';
      ctx.beginPath(); ctx.arc(0, -barrelLen - 2, 9 * t.muzzle, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    // 护盾光环
    if (t.buffs.shield > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(79,195,247,' + (0.55 + 0.25 * Math.sin(performance.now() / 120)) + ')';
      ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(t.x, t.y, C.TANK_R + 7, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    // 外挂光环：金色旋转虚线 + "CHEAT" 标识
    var isCheat = t.id === 1 ? cheat.p1 : cheat.p2;
    if (isCheat) {
      ctx.save();
      ctx.translate(t.x, t.y);
      ctx.rotate(performance.now() / 400);
      ctx.strokeStyle = 'rgba(255,207,74,.9)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.arc(0, 0, C.TANK_R + 12, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.fillStyle = '#ffcf4a'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('CHEAT', t.x, t.y - C.TANK_R - 18);
      ctx.restore();
    }
  }

  function drawBullet(b) {
    // 拖尾
    if (b.trail.length > 1) {
      ctx.beginPath();
      ctx.moveTo(b.trail[0].x, b.trail[0].y);
      for (var i = 1; i < b.trail.length; i++) ctx.lineTo(b.trail[i].x, b.trail[i].y);
      ctx.strokeStyle = b.homing ? 'rgba(171,71,188,.5)' : (b.laser ? 'rgba(255,80,80,.55)' : 'rgba(255,220,140,.45)');
      ctx.lineWidth = b.r * 1.2; ctx.lineCap = 'round'; ctx.stroke();
    }
    var color = b.homing ? '#d16bdd' : (b.laser ? '#ff5252' : '#ffe08a');
    ctx.save();
    // 外层柔光晕
    ctx.globalAlpha = 0.35;
    ctx.shadowColor = color; ctx.shadowBlur = 22;
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 1.7, 0, Math.PI * 2); ctx.fill();
    // 主体
    ctx.globalAlpha = 1; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
    // 亮核
    ctx.fillStyle = '#fff'; ctx.shadowBlur = 4;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 0.42, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawPowerups() {
    for (var i = 0; i < powerups.length; i++) {
      var p = powerups[i];
      var color = C.POWER_COLOR[p.type];
      var fade = p.life < 3 ? (Math.floor(p.life * 8) % 2 ? 0.4 : 1) : 1;
      ctx.save();
      ctx.translate(p.x, p.y); ctx.globalAlpha = fade;
      ctx.rotate(p.spin);
      ctx.shadowColor = color; ctx.shadowBlur = 16;
      ctx.fillStyle = color;
      roundRect(ctx, -13, -13, 26, 26, 6, true);
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(0,0,0,.55)';
      roundRect(ctx, -9, -9, 18, 18, 4, true);
      ctx.restore();
      // 图标文字（不随旋转）
      ctx.save();
      ctx.fillStyle = color; ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = fade;
      ctx.fillText(powerIcon(p.type), p.x, p.y + 1);
      ctx.restore();
    }
  }
  function powerIcon(type) {
    return ({ shield: '盾', triple: 'Ⅲ', rapid: '⚡', speed: '»', homing: '◎', laser: '激', mine: '雷', invisible: '隐' })[type] || '?';
  }
  function drawMines() {
    for (var i = 0; i < mines.length; i++) {
      var m = mines[i];
      ctx.save(); ctx.translate(m.x, m.y);
      ctx.fillStyle = m.arm > 0 ? '#7a828c' : '#ff7043';
      ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2a2f36'; ctx.lineWidth = 2;
      for (var a = 0; a < 4; a++) {
        ctx.beginPath();
        ctx.moveTo(Math.cos(a * Math.PI / 2) * 7, Math.sin(a * Math.PI / 2) * 7);
        ctx.lineTo(Math.cos(a * Math.PI / 2) * 11, Math.sin(a * Math.PI / 2) * 11);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
  function drawParticles() {
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    }
    ctx.globalAlpha = 1;
  }
  function drawShockwaves() {
    for (var i = 0; i < shockwaves.length; i++) {
      var s = shockwaves[i];
      ctx.globalAlpha = Math.max(0, s.life / 0.4) * 0.7;
      ctx.strokeStyle = s.color; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  function drawFloaters() {
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 15px sans-serif';
    for (var i = 0; i < floaters.length; i++) {
      var f = floaters[i];
      ctx.globalAlpha = Math.min(1, f.life * 1.5);
      ctx.fillStyle = f.color;
      ctx.shadowColor = '#000'; ctx.shadowBlur = 6;
      ctx.fillText(f.text, f.x, f.y);
      ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1;
  }

  function roundRect(c, x, y, w, h, r, fill) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
    if (fill) c.fill();
  }

  // ---------- 主循环 ----------
  function loop(now) {
    var dt = Math.min(0.033, (now - lastTime) / 1000 || 0);
    lastTime = now;
    if (state === STATE.PLAYING) update(dt);
    if (state === STATE.PLAYING || state === STATE.PAUSED || state === STATE.RESULT) render();
    else if (state === STATE.MENU) { /* 菜单下画布保留最后一帧或清空 */ }
    rafId = requestAnimationFrame(loop);
  }

  // ---------- 菜单交互 ----------
  function buildMapCards() {
    var grid = $('mapGrid');
    grid.innerHTML = '';
    C.MAPS.forEach(function (m, i) {
      var card = document.createElement('div');
      card.className = 'map-card' + (i === mapIndex ? ' active' : '');
      var mc = document.createElement('canvas');
      mc.width = 96; mc.height = 64;
      drawMapThumb(mc.getContext('2d'), i);
      var label = document.createElement('span'); label.textContent = m.name;
      card.appendChild(mc); card.appendChild(label);
      card.addEventListener('click', function () {
        mapIndex = i;
        Array.prototype.forEach.call(grid.children, function (ch) { ch.classList.remove('active'); });
        card.classList.add('active');
        $('mapDesc').textContent = m.desc;
      });
      grid.appendChild(card);
    });
    $('mapDesc').textContent = C.MAPS[mapIndex].desc;
  }
  function drawMapThumb(c, idx) {
    c.fillStyle = '#0d1420'; c.fillRect(0, 0, 96, 64);
    var wallsSet = C.buildWalls(idx);
    for (var r = 0; r < C.ROWS; r++) for (var col = 0; col < C.COLS; col++) {
      if (C.isWallTile(wallsSet, col, r)) { c.fillStyle = '#4c6585'; c.fillRect(col * 4, r * 4, 4, 4); }
    }
    var sp = C.spawnPoints(idx);
    c.fillStyle = '#4db5ff'; c.fillRect(sp[0].x * 4 - 2, sp[0].y * 4 - 2, 4, 4);
    c.fillStyle = '#ff5b5b'; c.fillRect(sp[1].x * 4 - 2, sp[1].y * 4 - 2, 4, 4);
  }

  function bindSeg(segId, attr, onChange) {
    var seg = $(segId);
    seg.addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      Array.prototype.forEach.call(seg.children, function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      onChange(btn.getAttribute(attr));
    });
  }
  bindSeg('modeSeg', 'data-mode', function (v) {
    mode = v;
    $('diffGroup').classList.toggle('hidden', v !== 'solo');
  });
  bindSeg('diffSeg', 'data-diff', function (v) { difficulty = v; });

  $('btnStart').addEventListener('click', startGame);
  $('btnHelp').addEventListener('click', function () { state = STATE.HELP; elMenu.classList.add('hidden'); elHelp.classList.remove('hidden'); });
  $('btnHelpBack').addEventListener('click', function () { state = STATE.MENU; elHelp.classList.add('hidden'); elMenu.classList.remove('hidden'); });
  $('btnPause').addEventListener('click', pauseGame);
  $('btnResume').addEventListener('click', resumeGame);
  $('btnRestart').addEventListener('click', function () { elPause.classList.add('hidden'); startGame(); });
  $('btnQuit').addEventListener('click', quitToMenu);
  $('btnAgain').addEventListener('click', startGame);
  $('btnResultQuit').addEventListener('click', quitToMenu);

  // ---------- 神秘口令面板 ----------
  var elSecret = $('secret');
  $('btnSecret').addEventListener('click', function () {
    elMenu.classList.add('hidden');
    elSecret.classList.remove('hidden');
    $('secretMsg').textContent = '';
    $('secretInput').value = '';
    setTimeout(function () { $('secretInput').focus(); }, 50);
  });
  $('btnSecretBack').addEventListener('click', function () {
    elSecret.classList.add('hidden'); elMenu.classList.remove('hidden');
  });
  function trySecretWord() {
    var word = $('secretInput').value.trim().toLowerCase();
    var msg = $('secretMsg');
    if (C.CHEAT_WORDS.indexOf(word) >= 0) {
      // 文字口令：双玩家全部开启
      if (!cheat.p1 || !cheat.p2) { cheat.p1 = true; cheat.p2 = true; }
      else { cheat.p1 = false; cheat.p2 = false; }
      updateCheatHud();
      Audio.init();
      cheat.fx = 1;
      Audio.win();
      msg.textContent = cheat.p1 ? '★ 力量已觉醒：双玩家外挂开启 ★' : '力量已沉寂';
      msg.style.color = cheat.p1 ? '#ffcf4a' : '#8b9bb4';
      showCheatBanner(cheat.p1 ? '双 · 超级外挂已激活' : '外挂已关闭');
    } else if (word === 'off') {
      cheat.p1 = false; cheat.p2 = false; updateCheatHud();
      msg.textContent = '外挂已全部关闭'; msg.style.color = '#8b9bb4';
      showCheatBanner('外挂已关闭');
    } else if (word.length > 0) {
      msg.textContent = '口令无效…再想想？'; msg.style.color = '#ff7043';
      Audio.loseLife();
    }
  }
  $('btnSecretGo').addEventListener('click', trySecretWord);
  $('secretInput').addEventListener('keydown', function (e) {
    e.stopPropagation(); // 防止 Secret 输入触发游戏按键/口令
    if (e.key === 'Enter') trySecretWord();
  });

  // ---------- 自适应缩放 ----------
  function resize() {
    var scale = Math.min(window.innerWidth / C.VIEW_W, window.innerHeight / C.VIEW_H);
    stage.style.transform = 'scale(' + scale + ')';
    if (state === STATE.PLAYING || state === STATE.PAUSED) {
      var showTouch = isTouchDevice() || window.innerWidth < 820;
      $('touchUI').classList.toggle('hidden', !showTouch);
    }
  }
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', function () { setTimeout(resize, 120); });

  // ---------- 启动 ----------
  buildMapCards();
  resize();
  ctx.clearRect(0, 0, C.VIEW_W, C.VIEW_H);
  drawIdleScene();
  lastTime = performance.now();
  rafId = requestAnimationFrame(loop);

  // 菜单待机画面：画一张地图做背景
  function drawIdleScene() {
    walls = C.buildWalls(mapIndex);
    drawFloor(); drawWalls();
  }

  // 暴露少量调试接口（供自动化验证使用）
  window.__TANK__ = {
    getState: function () { return { state: state, scores: scores.slice(), tanks: tanks.map(function (t) {
      return { id: t.id, x: t.x, y: t.y, angle: t.angle, lives: t.lives, dead: t.dead }; }),
      bullets: bullets.length, timeLeft: timeLeft, mapIndex: mapIndex, mode: mode,
      cheat: { p1: cheat.p1, p2: cheat.p2 } }; },
    start: function (m, d, map) { mode = m || 'solo'; difficulty = d || 'NORMAL'; mapIndex = map || 0; startGame(); },
    step: function (dt) { if (state === STATE.PLAYING) update(dt || 0.016); render(); },
    fire: function (id) { if (tanks[id - 1]) { tanks[id - 1].fireCd = 0; fire(tanks[id - 1]); } },
    setKey: function (k, v) { keys[k] = v; },
    setTank: function (id, x, y, angle) { var t = tanks[id - 1]; if (t) { t.x = x; t.y = y; if (angle != null) t.angle = angle; t.invuln = 0; t.dead = false; } },
    setInvuln: function (id, v) { if (tanks[id - 1]) tanks[id - 1].invuln = v; },
    getBullets: function () { return bullets.map(function (b) { return { x: b.x, y: b.y, bounces: b.bounces, owner: b.owner }; }); },
    spawnPower: function (type, x, y) { powerups.push({ x: x, y: y, type: type, life: 10, spin: 0 }); },
    // 外挂调试接口
    setCheat: function (which, on) {
      if (which === 'p1' || which === 1) cheat.p1 = !!on;
      else if (which === 'p2' || which === 2) cheat.p2 = !!on;
      else if (which === 'both') { cheat.p1 = !!on; cheat.p2 = !!on; }
      updateCheatHud();
    },
    activateCheat: activateCheat,
    pressKeys: function (arr) { arr.forEach(function (k) { checkSecretCode(k); }); },
    // AI 调试接口
    setDebug: function (on, which) {
      debug.show = !!on;
      if (which != null) lastDebugTank = which;
      $('debugPanel').classList.toggle('hidden', !debug.show);
      $('debugHint').classList.toggle('hidden', debug.show);
      aiTrail[0] = []; aiTrail[1] = [];
    },
    getAIDebug: function () { return JSON.parse(JSON.stringify({ debug: debug, aiDebug: aiDebug, trailLens: [aiTrail[0].length, aiTrail[1].length] })); },
    getPanelText: function () { return ['dbgMode','dbgSolution','dbgBounce','dbgTime','dbgCands','dbgThreats','dbgDist'].map(function (id) { return $(id).textContent; }); },
    pause: pauseGame, resume: resumeGame,
    endGame: endGame
  };
})();
