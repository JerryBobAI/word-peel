// 一个单词两条读音：先英文，再中文。词卡和单词册连读，复习只放英文。
const cache = new Map();
let token = 0;
let playing = false;
let pending = null;
const endListeners = new Set();

// 当前这一段读音全部播完（且没有排队词）时通知一次；用于拖动提示等附随动画
export function onPlaybackEnd(fn) {
  endListeners.add(fn);
  return () => endListeners.delete(fn);
}

function flushEnd() {
  if (!endListeners.size) return;
  const listeners = [...endListeners];
  endListeners.clear();
  for (const fn of listeners) {
    try {
      fn();
    } catch {
      // 忽略
    }
  }
}

function makeAudio(src) {
  const audio = new Audio(src);
  audio.preload = 'auto';
  return audio;
}

export function preload(words) {
  for (const word of words) {
    cache.set(word.id, {
      en: makeAudio(word.audio),
      zh: word.audioZh ? makeAudio(word.audioZh) : null,
    });
  }
}

function stopAll() {
  token += 1;
  playing = false;
  for (const entry of cache.values()) {
    for (const audio of [entry.en, entry.zh]) {
      if (!audio) continue;
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch {
        // 忽略
      }
    }
  }
}

function finish(runId) {
  if (runId !== token) return;
  playing = false;
  const next = pending;
  pending = null;
  if (next) {
    begin(next.id, next.zh);
    return;
  }
  flushEnd();
}

function begin(id, withZh) {
  const entry = cache.get(id);
  if (!entry?.en) return finish(token);
  const runId = ++token;
  playing = true;

  const afterEnglish = () => {
    if (runId !== token) return;
    if (!withZh || !entry.zh) return finish(runId);
    entry.zh.currentTime = 0;
    entry.zh.onended = () => finish(runId);
    entry.zh.onerror = () => finish(runId);
    entry.zh.play()?.catch(() => finish(runId));
  };

  entry.en.onended = afterEnglish;
  entry.en.onerror = afterEnglish;
  try {
    entry.en.currentTime = 0;
    entry.en.play()?.catch(() => finish(runId));
  } catch {
    finish(runId);
  }
}

// 立即播放：打断正在读的词（按钮重播、答错重听、点词卡）
export function playWord(id, { zh = true } = {}) {
  pending = null;
  stopAll();
  begin(id, zh);
}

// 接在当前读音之后播放：不打断，避免考察进场时和刚抠的词叠在一起念
export function playWordAfterCurrent(id, { zh = true } = {}) {
  if (playing) {
    pending = { id, zh };
    return;
  }
  begin(id, zh);
}
