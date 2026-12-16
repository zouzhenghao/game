// 加载性能对比：原版 index.html vs 内联版 index-fast.html（CDP 慢网络模拟）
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
    var r = await cmd('Runtime.evaluate', { expression: expr, returnByValue: true });
    return r.result && r.result.result ? r.result.result.value : null;
  }
  await cmd('Runtime.enable'); await cmd('Page.enable'); await cmd('Network.enable');
  // 模拟线上慢网络：150ms RTT / 10Mbps
  await cmd('Network.emulateNetworkConditions', {
    offline: false, latency: 150,
    downloadThroughput: 10 * 1024 * 1024 / 8, uploadThroughput: 1024 * 1024 / 8
  });

  async function measure(name) {
    var t0 = Date.now();
    await cmd('Page.navigate', { url: 'http://127.0.0.1:8002/' + name + '?v=' + Math.random() });
    var end = Date.now() + 90000;
    while (Date.now() < end) {
      var ready = await ev('(function(){return document.readyState==="complete"&&typeof window.SuperAI!=="undefined"})()');
      if (ready) return Date.now() - t0;
      await wait(120);
    }
    return -1;
  }

  var normal = await measure('index.html');
  console.log('原版脚本就绪耗时:', normal, 'ms');
  var fast = await measure('index-fast.html');
  console.log('内联版脚本就绪耗时:', fast, 'ms');
  console.log('提速:', normal > 0 && fast > 0 ? (normal / fast).toFixed(2) + ' 倍' : '无法计算');
  ws.close();
})().catch(function (e) { console.error('LOAD ERROR', e.message); process.exit(1); });
