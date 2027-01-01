// 🧪 プレイグラウンドの簡易実行と主要アセット参照を確認する
const assert = require('node:assert');
const fs = require('node:fs');
const { runPlayground } = require('../playground.js');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const playgroundHtml = fs.readFileSync('playground.html', 'utf8');

// 💡 トップ・プレイグラウンドから共通ファイルと相互リンクが参照されている
assert.ok(indexHtml.includes('playground.html'));
assert.ok(indexHtml.includes('styles.css'));
assert.ok(indexHtml.includes('site.js'));
assert.ok(playgroundHtml.includes('styles.css'));
assert.ok(playgroundHtml.includes('site.js'));
assert.ok(playgroundHtml.includes('playground.js'));

// 💡 一覧でのサンプル選択とリセットはコード・出力を同期する
assert.match(
  playgroundHtml,
  /sampleSelect\.addEventListener\("change",[\s\S]*?loadSample\(event\.target\.value\);\s*executeCode\(\);/,
);
assert.match(
  playgroundHtml,
  /getElementById\("reset"\)\.addEventListener\("click", \(\) => \{\s*loadSample\(currentSample\);\s*executeCode\(\);/,
);

// 💡 基本出力・変数・制御構文・関数・集合・例外処理
assert.deepStrictEqual(runPlayground('say "こんにちは、オーロラ";'), ['こんにちは、オーロラ']);
assert.deepStrictEqual(runPlayground('add x = 2 + 3;\nsay x;'), ['5']);
assert.deepStrictEqual(
  runPlayground('add n = 1;\nwhile n <= 3 {\n  say n;\n  n = n + 1;\n}'),
  ['1', '2', '3'],
);
assert.deepStrictEqual(
  runPlayground('recipe mix(a, b) {\n  serve a + b * 2;\n}\nsay mix(3, 4);'),
  ['11'],
);
assert.deepStrictEqual(
  runPlayground('add list = ["卵", "牛乳"];\npush(list, "小麦粉");\nsay count(list);'),
  ['3'],
);
assert.deepStrictEqual(
  runPlayground('try {\n  say 10 / 0;\n} rescue e {\n  say "ok";\n}'),
  ['ok'],
);
assert.deepStrictEqual(
  runPlayground('add name = ask "お名前は？";\nsay "hi " + name;', ['オーロラ']),
  ['hi オーロラ'],
);

console.log('playground tests passed');
