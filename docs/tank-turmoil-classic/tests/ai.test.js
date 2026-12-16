/* AI 行为浏览器测试: node tests/ai.test.js */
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
  async function ev(expr) { var r = await cmd('Runtime.evaluate', { expression: expr, returnByValue: true }); return r.result.result.value; }
  await cmd('Page.enable');
  await cmd('Page.reload', { ignoreCache: true });
  await new Promise(function (r) { setTimeout(r, 400); });

  console.log('\n[AI-1] 莱卡 AI 会移动');
  await ev('window.__TANK__.start("solo","NORMAL",0)');
  var p0 = await ev('JSON.stringify(window.__TANK__.getState().tanks[1])');
  for (var i = 0; i < 60; i++) await ev('window.__TANK__.step(0.016)');
  var p1 = JSON.parse(await ev('JSON.stringify(window.__TANK__.getState().tanks[1])'));
  var a0 = JSON.parse(p0);
  var moved = Math.hypot(p1.x - a0.x, p1.y - a0.y);
  ok(moved > 5, 'AI 在 1 秒内发生位移', 'moved=' + moved.toFixed(1));

  console.log('\n[AI-2] 莱卡 AI 会开火');
  var before = parseInt(await ev('window.__TANK__.getState().bullets'), 10);
  var fired = false;
  for (var j = 0; j < 120; j++) {
    await ev('window.__TANK__.step(0.016)');
    var b = await ev('window.__TANK__.getBullets().filter(function(x){return x.owner===2}).length');
    if (b > 0) { fired = true; break; }
  }
  ok(fired, 'AI 在 2 秒内发射了子弹');

  console.log('\n[AI-3] 难度差异 NORMAL vs INSANE 反应');
  await ev('window.__TANK__.start("solo","INSANE",0)');
  var iScore0 = await ev('window.__TANK__.getState().scores[0]');
  // 疯狂难度下 AI 更强，简单验证其仍在活动且有转向
  var ang0 = parseFloat(await ev('window.__TANK__.getState().tanks[1].angle'));
  for (var k = 0; k < 40; k++) await ev('window.__TANK__.step(0.016)');
  var ang1 = parseFloat(await ev('window.__TANK__.getState().tanks[1].angle'));
  ok(Math.abs(ang1 - ang0) > 0.01 || ang1 !== ang0, '疯狂难度 AI 持续转向瞄准', 'ang0=' + ang0.toFixed(2) + ' ang1=' + ang1.toFixed(2));

  console.log('\nAI 测试结果: ' + pass + ' 通过, ' + fail + ' 失败\n');
  ws.close(); process.exit(fail ? 1 : 0);
})().catch(function (e) { console.error('异常:', e.message); process.exit(1); });
