// 验证假设：屏蔽背景音乐后，进入菜单耗时是否显著下降
var http = require('http');
var WS = global.WebSocket;
var PORT = Number(process.env.CDP_PORT || 9230);
var URL = process.env.TARGET_URL || 'https://zouzhenghao.github.io/game/tank-turmoil/';
var BLOCK = process.env.BLOCK_AUDIO !== '0';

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
  await cmd('Network.setBlockedURLs', { urls: BLOCK ? ['*.m4a*', '*.mp3*', '*.ogg*'] : [] });
  var t0 = Date.now();
  await cmd('Page.navigate', { url: URL + '?v=' + Math.random() });
  var end = Date.now() + 150000;
  while (Date.now() < end) {
    var st = await ev('(function(){try{return Phaser.GAMES[0].state.current}catch(e){return null}})()');
    if (st === 'Menu') { console.log((BLOCK ? '屏蔽音频' : '正常加载') + ' 到菜单:', Date.now() - t0, 'ms'); break; }
    await wait(300);
  }
  if (Date.now() >= end) console.log((BLOCK ? '屏蔽音频' : '正常加载') + ': 150s 超时');
  await cmd('Network.setBlockedURLs', { urls: [] });
  ws.close();
})().catch(function (e) { console.error('AUDIO ERROR', e.message); process.exit(1); });
