import {
  createGame,
  collectWord,
  finishNaming,
  registerPeel,
  answerReview,
  resetGame,
} from './state.js';
import { createUI } from './ui.js';
import { attachDrag } from './drag.js';
import { preload, playWord } from './audio.js';
import { playWordDone, playCorrect, playError, playWin } from './sfx.js';

const params = new URLSearchParams(location.search);
const debug = params.has('debug');
const sceneParam = params.get('scene');
const registry = await fetch('./data/scenes.json').then(response => response.json());
const sceneId = sceneParam || registry.default;
const dataFile = sceneId.startsWith('scene-') ? sceneId : `scene-${sceneId}`;
const data = await fetch(`./data/${dataFile}.json`).then(response => response.json());
const KEY = data.id === 'airport' ? 'word_peel_v1' : `word_peel_v1:${data.id}`;
// 界面语言跟随 ?lang=en（与 ui.js 同口径）；英文时标题用场景英文名，并把 <html lang> 切到 en
const LANG = params.get('lang') === 'en' ? 'en' : 'zh';
if (LANG === 'en') document.documentElement.lang = 'en';
document.title = LANG === 'en'
  ? `${data.en || data.title} · Word Peel`
  : `${data.title} · 单词贴贴`;
const saved = loadSaved();
const game = createGame(data.words, saved);
const peels = new Map();
let reviewLock = false;

preload(data.words);

const ui = await createUI(document.querySelector('#app'), data, game, {
  onDone: () => {
    const result = finishNaming(game);
    if (!result.ok) return;
    ui.clearOverlay();
    ui.updateHud();
    save();
    if (result.phase === 'review') ui.showReview(game);
  },
  onChoice: wordId => {
    if (reviewLock) return;
    reviewLock = true;
    const result = answerReview(game, wordId);
    if (!result.correct) {
      playError();
      ui.shakeChoice(wordId);
      playWord(game.review.current.target, { zh: false });
      save();
      setTimeout(() => { reviewLock = false; }, 350);
      return;
    }
    playCorrect();
    ui.flashChoice(wordId);
    setTimeout(() => {
      reviewLock = false;
      if (result.done) {
        ui.showAlbum(game);
        playWin();
        save();
      } else {
        ui.showReview(game);
      }
    }, 350);
  },
  onReset: () => {
    resetGame(game);
    peels.clear();
    localStorage.removeItem(KEY);
    ui.renderAll();
    save();
  },
}, registry);

attachDrag({
  ui,
  onCollect: (wordId, hotspot) => {
    const index = Number(hotspot.dataset.index);
    const list = peels.get(wordId) ?? [];
    list.push(index);
    peels.set(wordId, list);
    ui.addPeel(wordId, index);
    const peelResult = registerPeel(game);
    ui.updateHud();
    if (game.collected.has(wordId)) {
      playWord(wordId);
      save();
      if (peelResult.reviewStarted) ui.showReview(game);
      return;
    }
    const result = collectWord(game, wordId);
    if (!result.ok) return;
    // 等贴纸落到槽里再弹词卡，和「哒」一声对齐
    setTimeout(() => {
      playWordDone();
      ui.showWordCard(wordId);
    }, 160);
  },
  onWrong: () => {},
});

for (const [wordId, indices] of Object.entries(saved?.peels ?? {})) {
  for (const index of indices) {
    const hotspot = ui.hotspots.find(
      node => node.dataset.word === wordId && Number(node.dataset.index) === index,
    );
    if (!hotspot) continue;
    hotspot.disabled = true;
    ui.addPeel(wordId, index);
    ui.createHole(wordId, index);
    const list = peels.get(wordId) ?? [];
    list.push(index);
    peels.set(wordId, list);
  }
}
for (const wordId of game.collected) {
  if (!peels.has(wordId)) ui.markCollected(wordId);
}
ui.updateHud();
if (game.phase === 'review') ui.showReview(game);

document.body.classList.toggle('debug', debug);
if (debug) window.__sceneWords = { game, data };

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null');
  } catch {
    return null;
  }
}

function save() {
  localStorage.setItem(KEY, JSON.stringify({
    sceneId: data.id,
    collected: [...game.collected],
    peels: Object.fromEntries(peels),
    misses: game.misses,
    attempts: game.attempts,
    completedAt: game.phase === 'album' ? Date.now() : null,
  }));
}
