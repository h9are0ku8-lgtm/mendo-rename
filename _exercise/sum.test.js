const assert = require('assert');
const { sum } = require('./sum');

// 正の整数同士の加算
assert.strictEqual(sum(1, 2), 3, '1 + 2 は 3 になるべき');

// 負の数を含む加算
assert.strictEqual(sum(-1, 5), 4, '-1 + 5 は 4 になるべき');

// 両方ゼロ
assert.strictEqual(sum(0, 0), 0, '0 + 0 は 0 になるべき');

// 小数点を含む加算
assert.strictEqual(sum(0.1, 0.2), 0.30000000000000004, '浮動小数点の加算結果を確認');

console.log('すべてのテストが通りました');
