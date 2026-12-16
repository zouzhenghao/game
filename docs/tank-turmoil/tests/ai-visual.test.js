/* 高级 AI + 可视化浏览器测试: node tests/ai-visual.test.js (CDP port 9224) */
'use strict';
var http = require('http');
var WebSocket = global.WebSocket;
var fs = require('fs');
function getJSON(path) {
  return new Promise(function (res, rej) {
    http.get({ host: '127.0.0.1', port: Number(process.env.CDP_PORT) || 9224, path: path }, function (r) {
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
  await new Promise(function (r) { setTimeout(r, 500); });

  console.log('\n[V1] 高级 AI 模块加载');
  ok(await ev('typeof window.TCAI === "object"'), 'TCAI 高级 AI 模块已加载');
  ok(await ev('typeof window.TCAI.advancedDecide === "function"'), 'advancedDecide 可用');

  console.log('\n[V2] 启动 AI 对战并跑决策');
  await ev('window.__TANK__.start("solo","INSANE",0)');
  await new Promise(function (r) { setTimeout(r, 120); });
  // 打开调试层，观察玩家2（莱卡）
  await ev('window.__TANK__.setDebug(true, 1)');
  // 摆在中部空走廊（y=280），避开顶部 HUD 遮挡，弹道可视化更清晰
  await ev('window.__TANK__.setTank(1, 160, 280, Math.PI/2); window.__TANK__.setTank(2, 800, 280, -Math.PI/2)');
  var modes = {}, anySolution = false, anyRicochet = false;
  for (var i = 0; i < 90; i++) {
    await ev('window.__TANK__.step(0.016)');
    var dbg = JSON.parse(await ev('JSON.stringify(window.__TANK__.getAIDebug().aiDebug[1])'));
    if (dbg) {
      modes[dbg.mode] = (modes[dbg.mode] || 0) + 1;
      if (dbg.solution) anySolution = true;
      if (dbg.solution && dbg.solution.bounces > 0) anyRicochet = true;
    }
  }
  console.log('    决策模式分布:', JSON.stringify(modes));
  ok(Object.keys(modes).length >= 1, 'AI 产生了决策模式', JSON.stringify(modes));
  ok(anySolution, 'AI 找到了射击解（弹道预判生效）');

  console.log('\n[V3] 可视化数据完整');
  var full = JSON.parse(await ev('JSON.stringify(window.__TANK__.getAIDebug())'));
  ok(full.aiDebug[1] != null, 'AI 调试快照存在');
  ok(Array.isArray(full.aiDebug[1].coarseHits), '候选射线数据可绘制', 'n=' + (full.aiDebug[1].coarseHits || []).length);
  ok(full.trailLens[1] > 0, 'AI 移动轨迹已记录', 'len=' + full.trailLens[1]);
  var panel = await ev('JSON.stringify(window.__TANK__.getPanelText())');
  console.log('    面板文本:', panel);
  ok(panel.indexOf('—') < panel.length - 2, '决策面板已填充内容', panel);

  console.log('\n[V4] 截图取证（调试层 + 画质）');
  await cmd('Page.captureScreenshot', { format: 'png' }).then(function (shot) {
    if (shot.result && shot.result.data) {
      fs.writeFileSync('shot-ai-debug.png', Buffer.from(shot.result.data, 'base64'));
      console.log('  INFO  截图已保存 shot-ai-debug.png');
    }
  });

  console.log('\n[V5] 命中率对比（高级 AI vs 静止靶）');
  // solo 模式：玩家1=静止靶，玩家2=莱卡AI(射手)。命中后得分记在 scores[1]。
  await ev('window.__TANK__.start("solo","INSANE",0)');
  await new Promise(function (r) { setTimeout(r, 100); });
  await ev('window.__TANK__.setTank(1, 120, 60, Math.PI/2); window.__TANK__.setTank(2, 820, 60, 0); window.__TANK__.setInvuln(1,0)');
  var score0 = await ev('window.__TANK__.getState().scores[1]');
  for (var j = 0; j < 240; j++) await ev('window.__TANK__.step(0.016)');
  var score1 = await ev('window.__TANK__.getState().scores[1]');
  ok(score1 > score0, '高级 AI(玩家2) 在 4 秒内命中静止靶', 'score ' + score0 + ' -> ' + score1);

  console.log('\n高级 AI 可视化测试结果: ' + pass + ' 通过, ' + fail + ' 失败\n');
  ws.close(); process.exit(fail ? 1 : 0);
})().catch(function (e) { console.error('异常:', e.message); process.exit(1); });
