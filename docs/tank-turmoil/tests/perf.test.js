// 性能诊断：帧率 + SuperAI 决策耗时 + 墙几何/可视化开销（临时可复用）
var http = require('http');
var WS = global.WebSocket;
var PORT = Number(process.env.CDP_PORT || 9229);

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
  async function waitState(t, ms) {
    var end = Date.now() + (ms || 30000);
    while (Date.now() < end) {
      var s = await ev('(function(){try{return Phaser.GAMES[0].state.current}catch(e){return null}})()');
      if (s === t) return true;
      await wait(250);
    }
    return false;
  }
  async function clickBtn(state, field) {
    var i = JSON.parse(await ev('(function(){var s=Phaser.GAMES[0].state.states.' + state + ',b=s&&s.' + field +
      ',c=document.querySelectorAll("canvas")[0],r=c?c.getBoundingClientRect():{x:0,y:0};return JSON.stringify(b?{x:r.x+b.x,y:r.y+b.y}:null)})()'));
    if (!i) return;
    var x = Math.round(i.x), y = Math.round(i.y);
    await cmd('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x, y: y }); await wait(70);
    await cmd('Input.dispatchMouseEvent', { type: 'mousePressed', x: x, y: y, button: 'left', clickCount: 1 }); await wait(130);
    await cmd('Input.dispatchMouseEvent', { type: 'mouseReleased', x: x, y: y, button: 'left', clickCount: 1 });
  }

  await cmd('Runtime.enable'); await cmd('Page.enable');
  await waitState('Menu'); await wait(1500);
  await clickBtn('Menu', 'onePlayerButton');
  await waitState('Lobby'); await wait(500);
  await clickBtn('Lobby', 'localGameButton');
  if (!(await waitState('Game', 4000))) {
    await ev('(function(){var s=Phaser.GAMES[0].state.states.Lobby,b=s.localGameButton;b.pressedFunction.call(b.context||s);return 1})()');
    await waitState('Game');
  }
  await wait(800);

  // 注入计时包装：直接包 AI 管理器的 update（每帧真实调用点）
  await ev('(function(){window.__PERF__={decideMs:[],overlayMs:[],frames:[]};' +
    'var m=AIs.aiManagers[0],ou=m.update;m.update=function(){var t=performance.now();ou.apply(this,arguments);window.__PERF__.decideMs.push(performance.now()-t)};' +
    'var od=SuperAIOverlay.draw.bind(SuperAIOverlay);SuperAIOverlay.draw=function(){var t=performance.now();od();window.__PERF__.overlayMs.push(performance.now()-t)};' +
    'var ld=window.requestAnimationFrame;var last=performance.now();' +
    '(function tick(){var n=performance.now();window.__PERF__.frames.push(n-last);last=n;ld(tick)})();' +
    'return 1})()');

  async function report(label) {
    var s = await ev('JSON.stringify((function(){var p=window.__PERF__;' +
      'function st(a){a=a.slice().sort(function(x,y){return x-y});return {n:a.length,avg:a.reduce(function(s,x){return s+x},0)/(a.length||1),p50:a.length?a[Math.floor(a.length*.5)]:0,p95:a.length?a[Math.floor(a.length*.95)]:0,max:a.length?a[a.length-1]:0}}' +
      'var fr=p.frames.reduce(function(s,x){return s+x},0)/(p.frames.length||1);' +
      'return {decide:st(p.decideMs),overlay:st(p.overlayMs),frame:st(p.frames),fps:1000/(fr||1)}})())');
    console.log(label, s);
  }
  await wait(3500);
  await report('可视化关闭:');
  await ev('window.__PERF__.decideMs=[];window.__PERF__.overlayMs=[];window.__PERF__.frames=[];SuperAIOverlay.toggle(true)');
  await wait(3500);
  await report('可视化开启:');
  ws.close();
})().catch(function (e) { console.error('PERF ERROR', e.message); process.exit(1); });
