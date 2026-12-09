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

  // 贴纸直接从场景图裁这一格像素，位置天然与场景对齐。
  const [SCENE_W, SCENE_H] = data.imageSize;
  const sceneSource = new Image();
  sceneSource.src = data.image;
  let sceneLoaded = sceneSource.complete && sceneSource.naturalWidth > 0;
  const paintQueue = new Set();
  sceneSource.addEventListener('load', () => {
    sceneLoaded = true;
    for (const job of paintQueue) job();
    paintQueue.clear();
  });

  function cropRect(instance) {
    return {
      sx: Math.round(instance.x * SCENE_W),
      sy: Math.round(instance.y * SCENE_H),
      sw: Math.max(1, Math.round(instance.w * SCENE_W)),
      sh: Math.max(1, Math.round(instance.h * SCENE_H)),
    };
  }

  function createChip(className) {
    const chip = document.createElement('span');
    chip.className = `chip ${className}`;
    const canvas = document.createElement('canvas');
    chip.append(canvas);
    return { chip, canvas };
  }

  function paintCrop(canvas, instance) {
    const { sx, sy, sw, sh } = cropRect(instance);
    const job = () => {
      canvas.width = sw;
      canvas.height = sh;
      canvas.getContext('2d').drawImage(sceneSource, sx, sy, sw, sh, 0, 0, sw, sh);
    };
    if (sceneLoaded) job();
    else paintQueue.add(job);
  }

  function paintSquare(canvas, instance, size = 168) {
    const { sx, sy, sw, sh } = cropRect(instance);
    const job = () => {
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, size, size);
      const scale = Math.min(size / sw, size / sh);
      const dw = Math.max(1, Math.round(sw * scale));
      const dh = Math.max(1, Math.round(sh * scale));
      ctx.drawImage(sceneSource, sx, sy, sw, sh, Math.floor((size - dw) / 2), Math.floor((size - dh) / 2), dw, dh);
    };
    if (sceneLoaded) job();
    else paintQueue.add(job);
  }

  for (const word of data.words) {
    word.instances.forEach((instance, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'hotspot';
      button.dataset.word = word.id;
      button.dataset.index = String(index);
      button.setAttribute('aria-label', word.zh);
      button.style.left = `${instance.x * 100}%`;
      button.style.top = `${instance.y * 100}%`;
      button.style.width = `${instance.w * 100}%`;
      button.style.height = `${instance.h * 100}%`;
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
  const CHIP_PAD = 3;

  function createHole(wordId, index) {
    const instance = wordById.get(wordId).instances[index];
    const { chip, canvas } = createChip('hole');
    paintCrop(canvas, instance);
    chip.style.left = `calc(${instance.x * 100}% - ${CHIP_PAD}px)`;
    chip.style.top = `calc(${instance.y * 100}% - ${CHIP_PAD}px)`;
    chip.style.width = `${instance.w * 100}%`;
    chip.style.height = `${instance.h * 100}%`;
    holeLayer.append(chip);
    return chip;
  }

  function createDragChip(wordId, index) {
    const instance = wordById.get(wordId).instances[index];
    const { chip, canvas } = createChip('drag-sticker');
    paintCrop(canvas, instance);
    chip.style.width = `${instance.w * stage.clientWidth}px`;
    chip.style.height = `${instance.h * stage.clientHeight}px`;
    return chip;
  }

  function addPeel(wordId, index) {
    const word = wordById.get(wordId);
    const instance = word.instances[index];
    const slot = slotByWord.get(wordId);
    if (!instance || !slot) return 0;
    const stack = slot.querySelector('.slot-stack');
    const badge = slot.querySelector('.slot-badge');
    const count = stack.children.length;
    const { chip } = createChip('slot-sticker');
    paintSquare(chip.querySelector('canvas'), instance);
    const [dx, dy] = STACK_OFFSETS[count % STACK_OFFSETS.length];
    const angle = STACK_ANGLES[count % STACK_ANGLES.length];
    const scale = Math.max(0.86, 1 - count * 0.04);
    chip.style.transform = `translate(${dx}%, ${dy}%) rotate(${angle}deg) scale(${scale})`;
    chip.style.zIndex = String(count + 1);
    stack.append(chip);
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
    createDragChip,
    showWordCard,
    clearOverlay,
    showReview,
    shakeChoice,
    showAlbum,
    renderAll,
  };
}
