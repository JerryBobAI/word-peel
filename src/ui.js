import { playWord } from './audio.js';

const $ = (selector, root = document) => root.querySelector(selector);

export function createUI(root, data, game, handlers) {
  const wordById = new Map(data.words.map(word => [word.id, word]));

  root.innerHTML = `
    <section class="game">
      <header class="hud">
        <span class="counter"></span>
        <button class="reset" type="button">重来</button>
      </header>
      <div class="stage" style="--w:${data.imageSize[0]};--h:${data.imageSize[1]}">
        <img class="scene" src="${data.image}" alt="${data.title}" draggable="false">
        <div class="hotspots"></div>
        <div class="holes"></div>
        <div class="sticker-layer"></div>
      </div>
      <div class="slots"></div>
      <div class="overlay" hidden></div>
    </section>`;

  const stage = $('.stage', root);
  const hotspotLayer = $('.hotspots', root);
  const holeLayer = $('.holes', root);
  const stickerLayer = $('.sticker-layer', root);
  const slotsEl = $('.slots', root);
  const overlay = $('.overlay', root);
  const counter = $('.counter', root);

  const hotspots = [];
  const slots = [];

  for (const word of data.words) {
    for (const instance of word.instances) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'hotspot';
      button.dataset.word = word.id;
      button.dataset.sticker = word.sticker;
      button.setAttribute('aria-label', word.zh);
      button.style.left = `${instance.x * 100}%`;
      button.style.top = `${instance.y * 100}%`;
      button.style.width = `${instance.w * 100}%`;
      button.style.height = `${instance.h * 100}%`;
      if (instance.rot) button.style.transform = `rotate(${instance.rot}deg)`;
      hotspotLayer.append(button);
      hotspots.push(button);
    }

    const slot = document.createElement('button');
    slot.type = 'button';
    slot.className = 'slot';
    slot.dataset.word = word.id;
    slot.setAttribute('aria-label', word.zh);
    slot.innerHTML = `<img src="${word.sticker}" alt="" draggable="false">`;
    slotsEl.append(slot);
    slots.push(slot);
  }

  function updateHud() {
    counter.textContent = `${game.collected.size} / ${game.words.length}`;
  }

  function markCollected(wordId) {
    slots.find(slot => slot.dataset.word === wordId)?.classList.add('filled');
    for (const hotspot of hotspots.filter(item => item.dataset.word === wordId)) {
      hotspot.disabled = true;
      if (!hotspot.classList.contains('picked')) hotspot.classList.add('spent');
    }
    updateHud();
  }

  function showWordCard(wordId) {
    const word = wordById.get(wordId);
    overlay.hidden = false;
    overlay.innerHTML = `
      <div class="word-card" role="dialog" aria-modal="true">
        <img src="${word.sticker}" alt="">
        <p class="word-en">${word.en}</p>
        <p class="word-zh">${word.zh}</p>
        <div class="word-actions">
          <button class="replay" type="button">再听一次</button>
          <button class="done" type="button">我读好了</button>
        </div>
      </div>`;
    $('.replay', overlay).addEventListener('click', () => playWord(wordId));
    $('.done', overlay).addEventListener('click', () => handlers.onDone(wordId));
    playWord(wordId);
  }

  function clearOverlay() {
    overlay.hidden = true;
    overlay.innerHTML = '';
  }

  function showReview(state) {
    const { current, index, queue } = state.review;
    overlay.hidden = false;
    overlay.innerHTML = `
      <div class="review" role="dialog" aria-modal="true">
        <p class="review-title">听一听，找一找</p>
        <p class="review-progress">${index + 1} / ${queue.length}</p>
        <button class="replay" type="button">再听一次</button>
        <div class="choices">
          ${current.choices.map(id => `
            <button class="choice" type="button" data-word="${id}">
              <img src="${wordById.get(id).sticker}" alt="" draggable="false">
            </button>`).join('')}
        </div>
      </div>`;
    $('.replay', overlay).addEventListener('click', () => playWord(current.target));
    for (const button of overlay.querySelectorAll('.choice')) {
      button.addEventListener('click', () => handlers.onChoice(button.dataset.word));
    }
    playWord(current.target);
  }

  function shakeChoice(wordId) {
    const button = overlay.querySelector(`.choice[data-word="${wordId}"]`);
    if (!button) return;
    button.classList.remove('shake');
    void button.offsetWidth;
    button.classList.add('shake');
  }

  function showAlbum(state) {
    overlay.hidden = false;
    overlay.innerHTML = `
      <div class="album" role="dialog" aria-modal="true">
        <h2>全部收集完成</h2>
        <div class="album-grid">
          ${state.words.map(word => `
            <button class="album-card" type="button" data-word="${word.id}">
              <img src="${word.sticker}" alt="">
              <span>${word.en}</span>
              <small>${word.zh}</small>
            </button>`).join('')}
        </div>
        <button class="again" type="button">再玩一次</button>
      </div>`;
    for (const button of overlay.querySelectorAll('.album-card')) {
      button.addEventListener('click', () => playWord(button.dataset.word));
    }
    $('.again', overlay).addEventListener('click', () => handlers.onReset());
  }

  function renderAll() {
    clearOverlay();
    for (const slot of slots) slot.classList.remove('filled');
    for (const hotspot of hotspots) {
      hotspot.disabled = false;
      hotspot.classList.remove('spent', 'picked');
    }
    holeLayer.innerHTML = '';
    stickerLayer.innerHTML = '';
    updateHud();
  }

  $('.reset', root).addEventListener('click', () => handlers.onReset());
  updateHud();

  return {
    stage,
    hotspotLayer,
    holeLayer,
    stickerLayer,
    overlay,
    hotspots,
    slots,
    updateHud,
    markCollected,
    showWordCard,
    clearOverlay,
    showReview,
    shakeChoice,
    showAlbum,
    renderAll,
  };
}
