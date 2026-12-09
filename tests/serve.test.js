import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveRange } from '../serve.mjs';

test('完整区间', () => {
  assert.deepEqual(resolveRange('bytes=0-99', 1000), { start: 0, end: 99 });
});

test('开放结尾', () => {
  assert.deepEqual(resolveRange('bytes=100-', 1000), { start: 100, end: 999 });
});

test('后缀区间', () => {
  assert.deepEqual(resolveRange('bytes=-50', 1000), { start: 950, end: 999 });
});

test('无 Range 头', () => {
  assert.equal(resolveRange(undefined, 1000), null);
});

test('起点越界', () => {
  assert.deepEqual(resolveRange('bytes=1000-', 1000), { invalid: true });
});
