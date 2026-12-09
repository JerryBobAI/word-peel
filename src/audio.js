const cache = new Map();
let currentId = null;
let pendingId = null;

export function preload(words) {
  for (const word of words) {
    const audio = new Audio(word.audio);
    audio.preload = 'auto';
    audio.addEventListener('ended', () => {
      if (currentId !== word.id) return;
      currentId = null;
      if (!pendingId) return;
      const next = pendingId;
      pendingId = null;
      begin(next);
    });
    cache.set(word.id, audio);
  }
}

function begin(id) {
  const audio = cache.get(id);
  if (!audio) return;
  currentId = id;
  try {
    audio.currentTime = 0;
    const played = audio.play();
    if (played?.catch) {
      played.catch(() => {
        // 自动播放被拦截：清掉待播，避免卡死
        if (currentId === id) {
          currentId = null;
          pendingId = null;
        }
      });
    }
  } catch {
    currentId = null;
    pendingId = null;
  }
}

function stopCurrent() {
  if (!currentId) return;
  const audio = cache.get(currentId);
  currentId = null;
  if (!audio) return;
  try {
    audio.pause();
    audio.currentTime = 0;
  } catch {
    // 忽略
  }
}

// 立即播放：打断正在读的词（按钮重播、答错重听、点词卡）
export function playWord(id) {
  pendingId = null;
  stopCurrent();
  begin(id);
}

// 接在当前读音之后播放：不打断，避免考察进场时和刚抠的词叠在一起念
export function playWordAfterCurrent(id) {
  if (currentId) {
    pendingId = id;
    return;
  }
  begin(id);
}
