// 🧪 プレイグラウンドの簡易実行を確認する
const assert = require('node:assert');
const fs = require('node:fs');
const { runPlayground } = require('../playground.js');

assert.ok(fs.readFileSync('index.html', 'utf8').includes('playground.html'));
assert.deepStrictEqual(runPlayground('say "こんにちは、オーロラ";'), ['こんにちは、オーロラ']);
assert.deepStrictEqual(runPlayground('add x = 2 + 3;\nsay x;'), ['5']);
console.log('playground tests passed');
