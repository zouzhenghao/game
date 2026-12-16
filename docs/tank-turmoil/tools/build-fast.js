/**
 * 生成 index-fast.html：把入口页的 66 个本地 <script src> 内联，
 * 保留 PageSpeed 的 eval 调用顺序，消除线上 66 次串行网络往返。
 * 用法：node tools/build-fast.js
 * 原版 index.html 不改动，可随时回退。
 */
var fs = require('fs');
var path = require('path');
var file = path.join(__dirname, '..', 'index.html');
var html = fs.readFileSync(file, 'utf8');
var count = 0, missing = [];

var out = html.replace(/<script\s+src=["'](js\/[^"']+)["']([^>]*)><\/script>/gi, function (full, src, attrs) {
  var clean = src.split('?')[0];
  var p = path.join(__dirname, '..', clean);
  if (!fs.existsSync(p)) { missing.push(src); return full; }
  var code = fs.readFileSync(p, 'utf8').replace(/<\/script/gi, '<\\/script');
  count++;
  return '<script data-inline="' + src + '">\n' + code + '\n</script>';
});

var target = path.join(__dirname, '..', 'index-fast.html');
fs.writeFileSync(target, out);
console.log('内联脚本:', count, '缺失:', missing.length, missing.slice(0, 5));
console.log('输出:', target, fs.statSync(target).size, 'bytes');
