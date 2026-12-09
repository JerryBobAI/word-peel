const cache = new Map();

export function preload(words) {
  for (const word of words) {
    const audio = new Audio(word.audio);
    audio.preload = 'auto';
    cache.set(word.id, audio);
  }
}

export function playWord(id) {
  const audio = cache.get(id);
  if (!audio) return;
  try {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  } catch {
    // 首次手势前或资源未就绪时静默失败
  }
}
