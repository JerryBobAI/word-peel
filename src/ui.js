import { playWord, playWordAfterCurrent } from './audio.js';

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
  const slotByWord = new Map();

  for (const word of data.words) {
    word.instances.forEach((instance, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'hotspot';
      button.dataset.word = word.id;
      button.dataset.index = String(index);
      button.dataset.sticker = word.sticker;
      button.setAttribute('aria-label', word.zh);
      button.style.left = `${instance.x * 100}%`;
      button.style.top = `${instance.y * 100}%`;
      button.style.width = `${instance.w * 100}%`;
      button.style.height = `${instance.h * 100}%`;
      if (instance.flip) button.dataset.flip = '1';
      if (instance.rot) {
        button.dataset.rot = String(instance.rot);
        button.style.transform = `rotate(${instance.rot}deg)`;
      }
      hotspotLayer.append(button);
      hotspots.push(button);
    });

    const slot = document.createElement('button');
    slot.type = 'button';
    slot.className = 'slot';
    slot.dataset.word = word.id;
    slot.setAttribute('aria-label', word.zh);
    slot.innerHTML = `
      <img class="slot-base" src="${word.sticker}" alt="" draggable="false">
      <span class="slot-stack"></span>
      <span class="slot-badge" hidden></span>`;
    slotsEl.append(slot);
    slots.push(slot);
    slotByWord.set(word.id, slot);
  }

  function updateHud() {
    counter.textContent = `${game.peeledCount} / ${game.totalInstances}`;
  }

  function markCollected(wordId) {
    slotByWord.get(wordId)?.classList.add('filled');
  }

  const STACK_ANGLES = [0, -6, 5, -9, 8, -4, 10, -7];
  const STACK_OFFSETS = [[0, 0], [2, -2], [-2, 2], [3, 2], [-3, -2], [1, 3], [-1, -3], [2, 1]];

  function createHole(wordId, index) {
    const word = wordById.get(wordId);
    const instance = word.instances[index];
    const hole = document.createElement('img');
    hole.className = 'hole';
    hole.src = word.sticker;
    hole.alt = '';
    hole.draggable = false;
    hole.style.left = `${instance.x * 100}%`;
    hole.style.top = `${instance.y * 100}%`;
    hole.style.width = `${instance.w * 100}%`;
    hole.style.height = `${instance.h * 100}%`;
    const parts = ['scale(1.12)'];
    if (instance.flip) parts.unshift('scaleX(-1)');
    if (instance.rot) parts.push(`rotate(${instance.rot}deg)`);
    hole.style.transform = parts.join(' ');
    holeLayer.append(hole);
    return hole;
  }

  function addPeel(wordId, index) {
    const word = wordById.get(wordId);
    const instance = word.instances[index];
    const slot = slotByWord.get(wordId);
    if (!instance || !slot) return 0;
    const stack = slot.querySelector('.slot-stack');
    const badge = slot.querySelector('.slot-badge');
    const count = stack.children.length;
    const sticker = document.createElement('img');
    sticker.className = 'slot-sticker';
    sticker.src = word.sticker;
    sticker.alt = '';
    sticker.draggable = false;
    const [dx, dy] = STACK_OFFSETS[count % STACK_OFFSETS.length];
    const angle = STACK_ANGLES[count % STACK_ANGLES.length];
    const scale = Math.max(0.86, 1 - count * 0.04);
    const flip = instance.flip ? ' scaleX(-1)' : '';
    const rot = instance.rot ? ` rotate(${instance.rot}deg)` : '';
    sticker.style.transform = `translate(${dx}%, ${dy}%) rotate(${angle}deg) scale(${scale})${flip}${rot}`;
    sticker.style.zIndex = String(count + 1);
    stack.append(sticker);
    slot.classList.add('has-stack');
    if (count + 1 >= word.instances.length) slot.classList.add('filled');
    badge.textContent = String(count + 1);
    badge.hidden = false;
    return count + 1;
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
    playWordAfterCurrent(current.target);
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
    for (const slot of slots) {
      slot.classList.remove('filled', 'has-stack');
      slot.querySelector('.slot-stack').innerHTML = '';
      const badge = slot.querySelector('.slot-badge');
      badge.hidden = true;
      badge.textContent = '';
    }
    for (const hotspot of hotspots) {
      hotspot.disabled = false;
      hotspot.classList.remove('picked');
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
    addPeel,
    createHole,
    showWordCard,
    clearOverlay,
    showReview,
    shakeChoice,
    showAlbum,
    renderAll,
  };
}
