/*
 * browser.test.js — 通过 Chrome DevTools Protocol 驱动真实浏览器验证游戏
 * 运行: node tests/browser.test.js
 * 需要先启动带 --remote-debugging-port 的 Chrome（脚本会自动探测 9222）
 */
'use strict';
var http = require('http');
var WebSocket = global.WebSocket; // Node 22 内置
var fs = require('fs');

function getJSON(path) {
  return new Promise(function (resolve, reject) {
    http.get({ host: '127.0.0.1', port: Number(process.env.CDP_PORT) || 9222, path: path }, function (res) {
      var d = ''; res.on('data', function (c) { d += c; });
      res.on('end', function () { try { resolve(JSON.parse(d)); } catch (e) { reject(e); } });
    }).on('error', reject);
  });
}

var pass = 0, fail = 0;
function ok(cond, name, detail) {
  if (cond) { pass++; console.log('  PASS  ' + name); }
  else { fail++; console.log('  FAIL  ' + name + (detail ? '  -> ' + detail : '')); }
}

(async function () {
  var targets = await getJSON('/json/list');
  var page = targets.find(function (t) { return t.type === 'page' && t.url.indexOf('index.html') >= 0; })
          || targets.find(function (t) { return t.type === 'page'; });
  if (!page) { console.error('找不到页面 target'); process.exit(1); }

  var ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(function (r) { ws.onopen = r; });
  var seq = 0, waiting = Object.create(null);
  ws.onmessage = function (e) {
    var msg = JSON.parse(e.data);
    if (msg.id && waiting[msg.id]) { waiting[msg.id](msg); delete waiting[msg.id]; }
  };
  function cmd(method, params) {
    return new Promise(function (resolve) {
      var id = ++seq;
      waiting[id] = resolve;
      ws.send(JSON.stringify({ id: id, method: method, params: params || {} }));
    });
  }
  async function evaluate(expr) {
    var r = await cmd('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.result && r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
    return r.result.result.value;
  }
  async function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  await cmd('Runtime.enable');
  await cmd('Page.enable');
  await cmd('Page.reload', { ignoreCache: true });
  await wait(500);

  console.log('\n[B1] 页面加载与调试接口');
  var hasApi = await evaluate('typeof window.__TANK__ === "object"');
  ok(hasApi === true, 'game.js 已加载并暴露调试接口');
  var init = await evaluate('JSON.stringify(window.__TANK__.getState())');
  var s0 = JSON.parse(init);
  ok(s0.state === 0, '初始状态为主菜单', 'state=' + s0.state);

  console.log('\n[B2] 开始游戏 / 双模式');
  await evaluate('window.__TANK__.start("solo","NORMAL",0)');
  await wait(150);
  var s1 = JSON.parse(await evaluate('JSON.stringify(window.__TANK__.getState())'));
  ok(s1.state === 1, '进入对战状态', 'state=' + s1.state);
  ok(s1.tanks.length === 2 && s1.tanks[0].lives === 3 && s1.tanks[1].lives === 3, '两辆坦克各 3 条命');
  ok(s1.scores[0] === 0 && s1.scores[1] === 0, '比分归零');

  console.log('\n[B3] 开火 / 子弹与反弹');
  await evaluate('window.__TANK__.setTank(1, 60, 320, Math.PI/2); window.__TANK__.setTank(2, 900, 600, 0)');
  await evaluate('window.__TANK__.fire(1)');
  var bl = await evaluate('window.__TANK__.getBullets().length');
  ok(bl >= 1, '开火产生子弹', 'bullets=' + bl);
  // 朝左外框开火，推进 0.6s 应反弹（vx 变正）
  await evaluate('window.__TANK__.setTank(1, 70, 320, -Math.PI/2)'); // angle=-PI/2 朝左
  await evaluate('window.__TANK__.fire(1)');
  for (var i = 0; i < 40; i++) await evaluate('window.__TANK__.step(0.016)');
  var bounced = await evaluate('window.__TANK__.getBullets().filter(function(b){return b.bounces>0}).length');
  ok(bounced >= 1, '子弹撞墙产生反弹记录', 'bouncedBullets=' + bounced);

  console.log('\n[B4] 击杀 / 计分');
  // 双人模式（坦克2静止）+ 空走廊 y=520，避免内墙挡弹与 AI 移动
  await evaluate('window.__TANK__.start("duo","NORMAL",0)');
  await wait(100);
  await evaluate('window.__TANK__.setTank(1, 300, 520, Math.PI/2); window.__TANK__.setTank(2, 440, 520, 0)');
  await evaluate('window.__TANK__.fire(1)');
  for (var j = 0; j < 30; j++) await evaluate('window.__TANK__.step(0.016)');
  var s2 = JSON.parse(await evaluate('JSON.stringify(window.__TANK__.getState())'));
  ok(s2.scores[0] >= 1, '命中敌人得分', 'scores=' + JSON.stringify(s2.scores));
  ok(s2.tanks[1].lives < 3 || s2.tanks[1].dead, '被击中坦克损失生命或进入死亡', JSON.stringify(s2.tanks[1]));

  console.log('\n[B5] 道具拾取');
  await evaluate('window.__TANK__.setTank(1, 300, 300, 0); window.__TANK__.spawnPower("shield", 300, 300)');
  await evaluate('window.__TANK__.step(0.016)');
  var buffs = await evaluate('JSON.stringify(window.__TANK__.getState().tanks[0])');
  var gotBuff = await evaluate('document.getElementById("buffs1").textContent');
  ok(gotBuff.indexOf('护盾') >= 0, '拾取护盾后 HUD 显示 buff', 'buffs=' + gotBuff);

  console.log('\n[B6] 暂停 / 结算');
  await evaluate('window.__TANK__.pause()');
  var paused = JSON.parse(await evaluate('JSON.stringify(window.__TANK__.getState())'));
  ok(paused.state === 2, '暂停状态生效', 'state=' + paused.state);
  await evaluate('window.__TANK__.resume()');
  var resumed = JSON.parse(await evaluate('JSON.stringify(window.__TANK__.getState())'));
  ok(resumed.state === 1, '恢复对战', 'state=' + resumed.state);

  // 截图取证：对战画面
  await evaluate('window.__TANK__.start("solo","INSANE",2)');
  await evaluate('window.__TANK__.setTank(1, 200, 300, Math.PI/2); window.__TANK__.setTank(2, 760, 300, -Math.PI/2)');
  await evaluate('window.__TANK__.fire(1); window.__TANK__.fire(2)');
  for (var k = 0; k < 12; k++) await evaluate('window.__TANK__.step(0.016)');
  await wait(100);
  var shot = await cmd('Page.captureScreenshot', { format: 'png' });
  if (shot.result && shot.result.data) {
    fs.writeFileSync('shot-battle.png', Buffer.from(shot.result.data, 'base64'));
    console.log('  INFO  对战截图已保存 shot-battle.png');
  }

  console.log('\n浏览器测试结果: ' + pass + ' 通过, ' + fail + ' 失败\n');
  ws.close();
  process.exit(fail > 0 ? 1 : 0);
})().catch(function (e) {
  console.error('测试异常:', e.message);
  process.exit(1);
});
