// 审计音频加载：拦截网络，统计 m4a 请求数/字节/唯一 URL，并测量进菜单耗时
var http = require('http');
var WS = global.WebSocket;
var PORT = Number(process.env.CDP_PORT || 9229);
var URL = process.env.TARGET_URL || 'http://127.0.0.1:8002/index.html';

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
  var id = 1, waiting = {}, audio = [], failed = [];
  ws.onmessage = function (e) {
    var m = JSON.parse(e.data);
    if (m.method === 'Network.responseReceived' && /\.m4a/i.test(m.params.response.url)) {
      audio.push({ url: m.params.response.url.split('/').pop(), size: m.params.response.encodedDataLength });
    }
    if (m.method === 'Network.loadingFailed') failed.push(m.params.errorText);
    if (waiting[m.id]) { waiting[m.id](m); delete waiting[m.id]; }
  };
  function cmd(method, params) {
    return new Promise(function (resolve) {
      var i = id++; waiting[i] = resolve;
      ws.send(JSON.stringify({ id: i, method: method, params: params || {} }));
    });
  }
  async function ev(expr) {
    var r = await cmd('Runtime.evaluate', { expression: expr, returnByValue: true });
    return r.result && r.result.result ? r.result.result.value : null;
  }
  await cmd('Runtime.enable'); await cmd('Page.enable'); await cmd('Network.enable');
  await cmd('Network.setCacheDisabled', { cacheDisabled: true });
  var t0 = Date.now();
  await cmd('Page.navigate', { url: URL + '?v=' + Math.random(), referer: 'cachebust-' + Math.random() });
  var end = Date.now() + 60000;
  while (Date.now() < end) {
    var st = await ev('(function(){try{return Phaser.GAMES[0].state.current}catch(e){return null}})()');
    if (st === 'Menu') break;
    await wait(250);
  }
  var elapsed = Date.now() - t0;
  var total = audio.reduce(function (s, a) { return s + a.size; }, 0);
  var uniq = {}; audio.forEach(function (a) { uniq[a.url] = 1; });
  console.log(JSON.stringify({
    elapsedMs: elapsed,
    audioRequests: audio.length,
    uniqueUrls: Object.keys(uniq),
    totalMB: (total / 1048576).toFixed(2),
    failed: failed.length,
    hookApplied: await ev('(function(){try{return String(Phaser.Loader.prototype.audio).indexOf("LIGHT")>=0}catch(e){return false}})()')
  }, null, 2));
  ws.close();
})().catch(function (e) { console.error('AUDIT ERROR', e.message); process.exit(1); });
