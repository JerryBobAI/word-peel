import {
  createGame,
  collectWord,
  finishNaming,
  answerReview,
  resetGame,
} from './state.js';
import { createUI } from './ui.js';
import { attachDrag } from './drag.js';
import { preload, playWord } from './audio.js';

const KEY = 'scene_words_v1';
const debug = new URLSearchParams(location.search).has('debug');
const data = await fetch('./data/scene-airport.json').then(response => response.json());
const game = createGame(data.words, loadSaved());
let reviewLock = false;

preload(data.words);

const ui = createUI(document.querySelector('#app'), data, game, {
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
      ui.shakeChoice(wordId);
      playWord(game.review.current.target);
      save();
      setTimeout(() => { reviewLock = false; }, 350);
      return;
    }
    setTimeout(() => {
      reviewLock = false;
      if (result.done) {
        ui.showAlbum(game);
        save();
      } else {
        ui.showReview(game);
      }
    }, 350);
  },
  onReset: () => {
    resetGame(game);
    localStorage.removeItem(KEY);
    ui.renderAll();
    save();
  },
});

attachDrag({
  ui,
  onCollect: wordId => {
    if (game.collected.has(wordId)) {
      playWord(wordId);
      return;
    }
    const result = collectWord(game, wordId);
    if (!result.ok) return;
    ui.markCollected(wordId);
    ui.showWordCard(wordId);
  },
  onWrong: () => {},
});

for (const wordId of game.collected) ui.markCollected(wordId);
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
    misses: game.misses,
    attempts: game.attempts,
    completedAt: game.phase === 'album' ? Date.now() : null,
  }));
}
