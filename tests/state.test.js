import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createGame,
  collectWord,
  finishNaming,
  registerPeel,
  answerReview,
  resetGame,
  buildReviewQueue,
} from '../src/state.js';

const words = ['airplane', 'helicopter', 'suitcase', 'truck', 'bus', 'tower']
  .map(id => ({ id, en: id, zh: id }));

function readyReview(rng = () => 0.5) {
  const state = createGame(words);
  for (const word of words) {
    registerPeel(state);
    collectWord(state, word.id);
    finishNaming(state, rng);
  }
  return state;
}

test('初始进入 explore', () => {
  const state = createGame(words);
  assert.equal(state.phase, 'explore');
  assert.equal(state.collected.size, 0);
});

test('收集一个词进入 naming', () => {
  const state = createGame(words);
  assert.deepEqual(collectWord(state, 'airplane'), { ok: true });
  assert.equal(state.phase, 'naming');
  assert.equal(state.activeWordId, 'airplane');
  assert.ok(state.collected.has('airplane'));
});

test('重复收集被拒绝', () => {
  const state = createGame(words);
  collectWord(state, 'airplane');
  finishNaming(state);
  assert.deepEqual(collectWord(state, 'airplane'), { ok: false, reason: 'collected' });
});

test('未收满时命名结束回到 explore', () => {
  const state = createGame(words);
  collectWord(state, 'airplane');
  assert.deepEqual(finishNaming(state), { ok: true, phase: 'explore' });
});

test('收满后进入 review，队列 3 题', () => {
  const state = readyReview();
  assert.equal(state.phase, 'review');
  assert.equal(state.review.queue.length, 3);
  assert.ok(state.review.current.target);
  assert.equal(state.review.current.choices.length, 3);
});

test('答错记录 misses 且不前进', () => {
  const state = readyReview();
  const target = state.review.current.target;
  const wrong = state.review.current.choices.find(id => id !== target);
  const before = state.review.index;
  const result = answerReview(state, wrong);
  assert.equal(result.correct, false);
  assert.equal(state.review.index, before);
  assert.equal(state.misses[target], 1);
});

test('答对前进，三题后进入 album', () => {
  const state = readyReview();
  for (let i = 0; i < 3; i += 1) {
    const result = answerReview(state, state.review.current.target);
    assert.equal(result.correct, true);
  }
  assert.equal(state.phase, 'album');
});

test('重置清空收集但保留 misses', () => {
  const state = readyReview();
  state.misses.bus = 2;
  resetGame(state);
  assert.equal(state.phase, 'explore');
  assert.equal(state.collected.size, 0);
  assert.equal(state.misses.bus, 2);
});

test('review 队列优先错词', () => {
  const queue = buildReviewQueue(words, { tower: 5, bus: 2 }, () => 0.5);
  assert.equal(queue[0], 'tower');
  assert.equal(queue[1], 'bus');
  assert.equal(queue.length, 3);
});

test('已收满的存档恢复后进入 review', () => {
  const state = createGame(words, { collected: words.map(w => w.id), misses: {} });
  assert.equal(state.phase, 'review');
  assert.ok(state.review.current.target);
});

test('每种实例没剥完不算收集完成', () => {
  const scene = [
    { id: 'a', instances: [{}, {}] },
    { id: 'b', instances: [{}] },
  ];
  const state = createGame(scene);
  registerPeel(state);
  collectWord(state, 'a');
  finishNaming(state);
  assert.equal(state.phase, 'explore', 'a 只剥了一个实例不应完成');
  assert.equal(state.peeledCount, 1);
  assert.equal(state.totalInstances, 3);

  registerPeel(state);
  assert.equal(state.phase, 'explore', 'a 剥完但 b 还没剥，不应进入 review');

  registerPeel(state);
  collectWord(state, 'b');
  finishNaming(state);
  assert.equal(state.phase, 'review', '所有实例剥完才进入 review');
});

test('最后一处重复剥取也能触发 review', () => {
  const scene = [
    { id: 'a', instances: [{}, {}] },
    { id: 'b', instances: [{}] },
  ];
  const state = createGame(scene);
  registerPeel(state);
  collectWord(state, 'a');
  finishNaming(state);
  registerPeel(state);
  collectWord(state, 'b');
  finishNaming(state);
  assert.equal(state.phase, 'explore', 'a 的第二处还没剥');
  const result = registerPeel(state);
  assert.equal(result.reviewStarted, true);
  assert.equal(state.phase, 'review');
});
