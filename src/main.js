import { createGame, collectWord, finishNaming } from './state.js';
import { createUI } from './ui.js';
import { attachDrag } from './drag.js';
import { preload } from './audio.js';

const debug = new URLSearchParams(location.search).has('debug');
const data = await fetch('./data/scene-airport.json').then(response => response.json());
const game = createGame(data.words);

preload(data.words);

const ui = createUI(document.querySelector('#app'), data, game, {
  onDone: () => {
    const result = finishNaming(game);
    ui.clearOverlay();
    ui.updateHud();
    if (result.phase === 'review') ui.showReview(game);
  },
  onChoice: () => {},
  onReset: () => {},
});

attachDrag({
  ui,
  game,
  onCollect: wordId => {
    const result = collectWord(game, wordId);
    if (!result.ok) return;
    ui.markCollected(wordId);
    ui.showWordCard(wordId);
  },
  onWrong: () => {},
});

document.body.classList.toggle('debug', debug);
if (debug) window.__sceneWords = { game, data };
