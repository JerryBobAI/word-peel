export function shuffle(list, rng = Math.random) {
  const array = [...list];
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export function buildReviewQueue(words, misses = {}, rng = Math.random) {
  return shuffle(words, rng)
    .map(word => ({ id: word.id, miss: misses[word.id] ?? 0 }))
    .sort((a, b) => b.miss - a.miss)
    .slice(0, 3)
    .map(item => item.id);
}

function nextQuestion(state, rng = Math.random) {
  const target = state.review.queue[state.review.index];
  const others = shuffle(
    state.words.filter(word => word.id !== target).map(word => word.id),
    rng,
  ).slice(0, 2);
  state.review.current = {
    target,
    choices: shuffle([target, ...others], rng),
  };
}

function startReview(state, rng = Math.random) {
  state.phase = 'review';
  state.review = {
    queue: buildReviewQueue(state.words, state.misses, rng),
    index: 0,
    correct: 0,
    current: null,
  };
  nextQuestion(state, rng);
}

export function createGame(words, saved = null) {
  const known = new Set(words.map(word => word.id));
  const collected = new Set((saved?.collected ?? []).filter(id => known.has(id)));
  const totalInstances = words.reduce((sum, word) => sum + (word.instances?.length ?? 1), 0);
  const savedPeels = saved?.peels;
  const peeledCount = savedPeels
    ? Object.values(savedPeels).reduce((sum, list) => sum + (Array.isArray(list) ? list.length : 0), 0)
    : (collected.size === words.length ? totalInstances : collected.size);
  const state = {
    words: words.map(word => ({ ...word })),
    collected,
    peeledCount: Math.min(peeledCount, totalInstances),
    totalInstances,
    misses: { ...(saved?.misses ?? {}) },
    attempts: saved?.attempts ?? 0,
    phase: 'explore',
    activeWordId: null,
    review: null,
  };
  if (collected.size === state.words.length && state.peeledCount === totalInstances) startReview(state);
  return state;
}

export function collectWord(state, wordId) {
  if (state.phase !== 'explore') return { ok: false, reason: 'phase' };
  if (!state.words.some(word => word.id === wordId)) return { ok: false, reason: 'unknown' };
  if (state.collected.has(wordId)) return { ok: false, reason: 'collected' };
  state.collected.add(wordId);
  state.phase = 'naming';
  state.activeWordId = wordId;
  state.attempts += 1;
  return { ok: true };
}

export function finishNaming(state, rng = Math.random) {
  if (state.phase !== 'naming') return { ok: false, reason: 'phase' };
  state.activeWordId = null;
  if (state.collected.size === state.words.length && state.peeledCount === state.totalInstances) {
    startReview(state, rng);
  } else {
    state.phase = 'explore';
  }
  return { ok: true, phase: state.phase };
}

export function registerPeel(state) {
  state.peeledCount = Math.min(state.totalInstances, state.peeledCount + 1);
  if (
    state.phase === 'explore'
    && state.collected.size === state.words.length
    && state.peeledCount === state.totalInstances
  ) {
    startReview(state);
    return { ok: true, reviewStarted: true };
  }
  return { ok: true, reviewStarted: false };
}

export function answerReview(state, choiceId) {
  if (state.phase !== 'review' || !state.review?.current) {
    return { ok: false, reason: 'phase' };
  }
  const { target } = state.review.current;
  if (choiceId !== target) {
    state.misses[target] = (state.misses[target] ?? 0) + 1;
    return { ok: true, correct: false, target };
  }
  state.review.correct += 1;
  state.review.index += 1;
  if (state.review.index >= state.review.queue.length) {
    state.phase = 'album';
    return { ok: true, correct: true, done: true, target };
  }
  nextQuestion(state);
  return { ok: true, correct: true, done: false, target: state.review.current.target };
}

export function resetGame(state) {
  state.collected.clear();
  state.peeledCount = 0;
  state.phase = 'explore';
  state.activeWordId = null;
  state.review = null;
  state.attempts = 0;
  return state;
}
