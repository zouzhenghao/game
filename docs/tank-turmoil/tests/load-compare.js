// 冷启动对照：有音频钩子 vs 无钩子，测量到菜单耗时（同实例、禁缓存）
var http = require('http');
var WS = global.WebSocket;
var PORT = Number(process.env.CDP_PORT || 9231);
var BASE = 'http://127.0.0.1:8002/';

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
  var id = 1, waiting = {}, audioTotal = 0;
  ws.onmessage = function (e) {
    var m = JSON.parse(e.data);
    if (m.method === 'Network.responseReceived' && /\.m4a/i.test(m.params.response.url)) {
      audioTotal += m.params.response.encodedDataLength || 0;
    }
    if (waiting[m.id]) { waiting[m.id](m); delete waiting[m.id]; }
  };
  function cmd(method, params) {
    return new Promise(function (resolve) { var i = id++; waiting[i] = resolve; ws.send(JSON.stringify({ id: i, method: method, params: params || {} })); });
  }
  async function ev(expr) {
    var r = await cmd('Runtime.evaluate', { expression: expr, returnByValue: true });
    return r.result && r.result.result ? r.result.result.value : null;
  }
  await cmd('Runtime.enable'); await cmd('Page.enable'); await cmd('Network.enable');
  await cmd('Network.setCacheDisabled', { cacheDisabled: true });

  async function measure(file) {
    audioTotal = 0;
    var t0 = Date.now();
    await cmd('Page.navigate', { url: BASE + file + '?v=' + Math.random() });
    var end = Date.now() + 90000;
    while (Date.now() < end) {
      var st = await ev('(function(){try{return Phaser.GAMES[0].state.current}catch(e){return null}})()');
      if (st === 'Menu') break;
      await wait(200);
    }
    return { ms: Date.now() - t0, audioMB: (audioTotal / 1048576).toFixed(2) };
  }

  var nohook = await measure('nohook.html');
  console.log('无音频钩子:', JSON.stringify(nohook));
  var hooked = await measure('index.html');
  console.log('有音频钩子:', JSON.stringify(hooked));
  console.log('提速:', (nohook.ms / hooked.ms).toFixed(2) + ' 倍，省流量:', (nohook.audioMB - hooked.audioMB).toFixed(2) + 'MB');
  ws.close();
})().catch(function (e) { console.error('COMPARE ERROR', e.message); process.exit(1); });
