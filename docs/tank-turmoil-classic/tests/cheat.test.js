/* 外挂系统浏览器测试: node tests/cheat.test.js */
'use strict';
var http = require('http');
var WebSocket = global.WebSocket;
function getJSON(path) {
  return new Promise(function (res, rej) {
    http.get({ host: '127.0.0.1', port: Number(process.env.CDP_PORT) || 9222, path: path }, function (r) {
      var d = ''; r.on('data', function (c) { d += c; }); r.on('end', function () { res(JSON.parse(d)); });
    }).on('error', rej);
  });
}
var pass = 0, fail = 0;
function ok(c, n, d) { if (c) { pass++; console.log('  PASS  ' + n); } else { fail++; console.log('  FAIL  ' + n + (d ? ' -> ' + d : '')); } }
(async function () {
  var ts = await getJSON('/json/list');
  var page = ts.find(function (t) { return t.type === 'page' && t.url.indexOf('index.html') >= 0; }) || ts.find(function (t) { return t.type === 'page'; });
  var ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(function (r) { ws.onopen = r; });
  var seq = 0, waiters = {};
  ws.onmessage = function (e) { var m = JSON.parse(e.data); if (m.id && waiters[m.id]) { waiters[m.id](m); delete waiters[m.id]; } };
  function cmd(method, params) { return new Promise(function (r) { var id = ++seq; waiters[id] = r; ws.send(JSON.stringify({ id: id, method: method, params: params || {} })); }); }
  async function ev(expr) { var r = await cmd('Runtime.evaluate', { expression: expr, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; }
  await cmd('Page.enable');
  await cmd('Page.reload', { ignoreCache: true });
  await new Promise(function (r) { setTimeout(r, 400); });

  console.log('\n[C1] 神秘口令激活（科乐美秘技）');
  var seqP1 = "['arrowup','arrowup','arrowdown','arrowdown','arrowleft','arrowright','arrowleft','arrowright','b','a']";
  await ev('window.__TANK__.pressKeys(' + seqP1 + ')');
  var c1 = JSON.parse(await ev('JSON.stringify(window.__TANK__.getState().cheat)'));
  ok(c1.p1 === true && c1.p2 === false, '↑↑↓↓←→←→BA 仅激活玩家1外挂', JSON.stringify(c1));
  var banner = await ev('document.getElementById("cheatBanner").textContent');
  ok(banner.indexOf('玩家1') >= 0, '显示玩家1激活横幅', banner);

  // 再输入一次 p2 口令
  var seqP2 = "['arrowup','arrowup','arrowdown','arrowdown','arrowleft','arrowright','arrowleft','arrowright','y','x']";
  await ev('window.__TANK__.pressKeys(' + seqP2 + ')');
  var c2 = JSON.parse(await ev('JSON.stringify(window.__TANK__.getState().cheat)'));
  ok(c2.p1 === true && c2.p2 === true, 'YX 口令激活玩家2，两者独立', JSON.stringify(c2));

  console.log('\n[C2] 口令关闭（再输入一次切换）');
  await ev('window.__TANK__.pressKeys(' + seqP1 + ')');
  var c3 = JSON.parse(await ev('JSON.stringify(window.__TANK__.getState().cheat)'));
  ok(c3.p1 === false && c3.p2 === true, '重复 p1 口令关闭玩家1、不影响玩家2', JSON.stringify(c3));

  console.log('\n[C3] 文字口令（隐藏终端）');
  await ev('document.getElementById("btnSecret").click()');
  var secretShown = await ev('!document.getElementById("secret").classList.contains("hidden")');
  ok(secretShown, '隐藏终端面板可打开');
  await ev('document.getElementById("secretInput").value = "超级牛逼"; document.getElementById("btnSecretGo").click()');
  var c4 = JSON.parse(await ev('JSON.stringify(window.__TANK__.getState().cheat)'));
  ok(c4.p1 === true && c4.p2 === true, '文字口令"超级牛逼"激活双玩家', JSON.stringify(c4));
  var msg = await ev('document.getElementById("secretMsg").textContent');
  ok(msg.indexOf('觉醒') >= 0, '显示觉醒提示', msg);

  console.log('\n[C4] 外挂自动游玩真实生效（双人模式）');
  await ev('document.getElementById("btnSecretBack").click()');
  await ev('window.__TANK__.start("duo","NORMAL",0)');
  await new Promise(function (r) { setTimeout(r, 100); });
  await ev('window.__TANK__.setCheat("p1", true); window.__TANK__.setCheat("p2", true)');
  // 放两台坦克在空走廊，观察 1 秒是否自主移动+开火
  await ev('window.__TANK__.setTank(1, 120, 40, Math.PI/2); window.__TANK__.setTank(2, 840, 40, -Math.PI/2)');
  var p0 = JSON.parse(await ev('JSON.stringify(window.__TANK__.getState().tanks)'));
  var fired = false, moved = false;
  for (var i = 0; i < 70; i++) {
    await ev('window.__TANK__.step(0.016)');
    var b = await ev('window.__TANK__.getBullets().length');
    if (b > 0) fired = true;
  }
  var p1 = JSON.parse(await ev('JSON.stringify(window.__TANK__.getState().tanks)'));
  var d1 = Math.hypot(p1[0].x - p0[0].x, p1[0].y - p0[0].y);
  var d2 = Math.hypot(p1[1].x - p0[1].x, p1[1].y - p0[1].y);
  ok(d1 > 5 && d2 > 5, '两位玩家在外挂下均自主移动', 'p1=' + d1.toFixed(1) + ' p2=' + d2.toFixed(1));
  ok(fired, '外挂自动开火（产生子弹）');

  console.log('\n[C5] AI 模式下玩家1外挂可用');
  await ev('window.__TANK__.start("solo","INSANE",0); window.__TANK__.setCheat("p1", true)');
  await new Promise(function (r) { setTimeout(r, 100); });
  await ev('window.__TANK__.setTank(1, 120, 40, Math.PI/2)');
  var a0 = JSON.parse(await ev('JSON.stringify(window.__TANK__.getState().tanks[0])'));
  for (var j = 0; j < 60; j++) await ev('window.__TANK__.step(0.016)');
  var a1 = JSON.parse(await ev('JSON.stringify(window.__TANK__.getState().tanks[0])'));
  var ad = Math.hypot(a1.x - a0.x, a1.y - a0.y);
  ok(ad > 5, '单人 AI 模式下玩家1外挂自动游玩', 'moved=' + ad.toFixed(1));
  var modeNow = await ev('window.__TANK__.getState().mode');
  ok(modeNow === 'solo', '仍处于 AI 模式', modeNow);

  console.log('\n外挂浏览器测试结果: ' + pass + ' 通过, ' + fail + ' 失败\n');
  ws.close(); process.exit(fail ? 1 : 0);
})().catch(function (e) { console.error('异常:', e.message); process.exit(1); });
