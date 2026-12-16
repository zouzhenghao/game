// 端到端验证：SuperAI 接管 + 决策数据 + 可视化（临时脚本）
var http = require('http');
var WS = global.WebSocket;
var fs = require('fs');
var PORT = Number(process.env.CDP_PORT || 9226);

function getJSON(path) {
  return new Promise(function (resolve, reject) {
    http.get({ host: '127.0.0.1', port: PORT, path: path }, function (r) {
      var d = ''; r.on('data', function (c) { d += c; }); r.on('end', function () {
        try { resolve(JSON.parse(d)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}
var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

(async function () {
  var targets = await getJSON('/json/list');
  var page = targets.find(function (t) { return t.type === 'page'; }) || targets[0];
  var ws = new WS(page.webSocketDebuggerUrl);
  await new Promise(function (r) { ws.onopen = r; });
  var id = 1, waiting = {};
  ws.onmessage = function (e) { var m = JSON.parse(e.data); if (waiting[m.id]) { waiting[m.id](m); delete waiting[m.id]; } };
  function cmd(method, params) {
    return new Promise(function (resolve) { var i = id++; waiting[i] = resolve; ws.send(JSON.stringify({ id: i, method: method, params: params || {} })); });
  }
  async function ev(expr) {
    var r = await cmd('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.result && r.result.exceptionDetails) return 'ERR:' + (r.result.exceptionDetails.text || '');
    return r.result && r.result.result ? r.result.result.value : null;
  }
  async function waitState(target, ms) {
    var end = Date.now() + (ms || 30000);
    while (Date.now() < end) {
      var s = await ev('(function(){try{return Phaser.GAMES[0].state.current}catch(e){return null}})()');
      if (s === target) return true;
      await wait(300);
    }
    return false;
  }
  async function realClick(stateName, field) {
    var info = JSON.parse(await ev('(function(){var s=Phaser.GAMES[0].state.states.' + stateName + ',b=s&&s.' + field +
      ',cv=document.querySelectorAll("canvas")[0],r=cv?cv.getBoundingClientRect():{x:0,y:0};return JSON.stringify(b?{x:r.x+b.x,y:r.y+b.y,h:b.height}:null)})()'));
    if (!info) return false;
    var x = Math.round(info.x), y = Math.round(info.y);
    await cmd('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x, y: y });
    await wait(90);
    await cmd('Input.dispatchMouseEvent', { type: 'mousePressed', x: x, y: y, button: 'left', clickCount: 1 });
    await wait(150);
    await cmd('Input.dispatchMouseEvent', { type: 'mouseReleased', x: x, y: y, button: 'left', clickCount: 1 });
    return true;
  }

  await cmd('Runtime.enable'); await cmd('Page.enable');
  if (!process.env.SKIP_RELOAD) await cmd('Page.reload', { ignoreCache: true });
  var pass = 0, fail = 0;
  function ok(cond, name, extra) {
    if (cond) { pass++; console.log('PASS', name, extra || ''); }
    else { fail++; console.log('FAIL', name, extra || ''); }
  }

  ok(await waitState('Menu'), '页面重载进入菜单');
  await wait(2200);
  console.log('模块:', await ev('JSON.stringify({SuperAI:typeof SuperAI,Manager:typeof SuperAIManager,Overlay:typeof SuperAIOverlay,patched:!!(window.AIManager&&AIManager.__superPatched)})'));

  await realClick('Menu', 'onePlayerButton');
  ok(await waitState('Lobby'), '进入大厅');
  await wait(700);
  // 大厅 Local game：先真实点击，失败则内部回调
  await realClick('Lobby', 'localGameButton');
  if (!(await waitState('Game', 4000))) {
    await ev('(function(){try{var s=Phaser.GAMES[0].state.states.Lobby,b=s.localGameButton;b.pressedFunction.call(b.context||s);return 1}catch(e){return "EX:"+e.message}})()');
    ok(await waitState('Game'), '进入对局(回退)');
  } else ok(true, '进入对局(点击)');
  await wait(1400);

  var info = JSON.parse(await ev('JSON.stringify((function(){var ms=AIs.aiManagers||[];return {count:ms.length,isSuper:ms.map(function(m){return !!(m.ai&&m.ai.debug)}),modes:ms.map(function(m){return m.ai&&m.ai.debug&&m.ai.debug.mode}),frames:ms.map(function(m){return m.ai&&m.ai.debug&&m.ai.debug.frame}),sols:ms.map(function(m){var d=m.ai&&m.ai.debug;return d&&d.solution?{b:d.solution.bounces,hit:d.solution.hit,t:d.solution.time}:null})}})())'));
  console.log('AI 信息:', JSON.stringify(info));
  ok(info.count > 0 && info.isSuper.some(Boolean), 'SuperAI 接管 AI 管理器');
  ok(info.frames.some(function (f) { return f > 5; }), 'AI 每帧持续决策', JSON.stringify(info.frames));
  ok(info.modes.some(function (m) { return m === '反弹预判' || m === '直射瞄准' || m === '绕墙寻位' || m === '紧急躲弹'; }), 'AI 进入真实决策状态', JSON.stringify(info.modes));

  // 观察 AI 是否真的控制坦克（位置/朝向变化）
  var p0 = await ev('JSON.stringify((function(){var m=AIs.aiManagers[0],t=m.gameController.getTank(m.getAIId());return t?[t.getX(),t.getY(),t.getRotation()]:null})())');
  await wait(1200);
  var p1 = await ev('JSON.stringify((function(){var m=AIs.aiManagers[0],t=m.gameController.getTank(m.getAIId());return t?[t.getX(),t.getY(),t.getRotation()]:null})())');
  var a = JSON.parse(p0), b = JSON.parse(p1);
  var moved = a && b ? Math.hypot(b[0] - a[0], b[1] - a[1]) : 0;
  var turned = a && b ? Math.abs(b[2] - a[2]) : 0;
  ok(moved > 0.3 || turned > 0.05, 'AI 实际控制坦克运动', 'Δpos=' + moved.toFixed(2) + ' Δrot=' + turned.toFixed(2));

  // 打开可视化
  await ev('SuperAIOverlay.toggle(true)');
  await wait(600);
  var vis = JSON.parse(await ev('JSON.stringify({debug:SuperAIConfig.debug,canvas:!!SuperAIOverlay.canvas,display:SuperAIOverlay.canvas&&SuperAIOverlay.canvas.style.display,panel:SuperAIOverlay.panel&&SuperAIOverlay.panel.style.display,panelText:(SuperAIOverlay.panel&&SuperAIOverlay.panel.innerText||"").slice(0,120)})'));
  console.log('可视化:', JSON.stringify(vis));
  ok(vis.debug && vis.display === 'block' && vis.panel === 'block', '可视化层开启');
  ok((vis.panelText || '').indexOf('SUPER AI') >= 0, '决策面板渲染');

  var s = await cmd('Page.captureScreenshot', { format: 'png' });
  if (s.result && s.result.data) fs.writeFileSync('verify-super-ai.png', Buffer.from(s.result.data, 'base64'));
  console.log('\n结果: ' + pass + ' 通过, ' + fail + ' 失败');
  ws.close();
  if (fail) process.exit(1);
})().catch(function (e) { console.error('VERIFY ERROR', e.message); process.exit(1); });
