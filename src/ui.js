import { playWord, playWordAfterCurrent } from './audio.js';
import { playTap } from './sfx.js';

const $ = (selector, root = document) => root.querySelector(selector);

// 界面语言：?lang=en 切英文（one-mac 英文档案页 Play now 带 ?lang=en 进来），默认中文。
// 词义小字 word.zh 是玩法内容（孩子的中文释义）不随界面语言切换。
const LANG = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'zh';
const I18N = {
  zh: {
    brand: '单词贴贴', tagline: '撕下 · 贴上 · 记住',
    album: '单词册', reset: '重来', scenes: '选择场景',
    peeled: (n) => `已撕下 ${n.peeled} / ${n.total} 个单词`,
    resetOk: '重来', albumFull: '单词册集齐啦！', albumTitle: '我的单词册', albumClose: '关闭单词册',
    resetTitle: '重新开始？', resetNote: '已经贴进框里的单词会清空', resetCancel: '再玩一会',
    replay: '再听一次', readDone: '我读好了', reviewTitle: '听一听，找一找', playAgain: '再玩一次',
  },
  en: {
    brand: 'Word Peel', tagline: 'Peel · Stick · Remember',
    album: 'Word book', reset: 'Restart', scenes: 'Pick a scene',
    peeled: (n) => `Peeled ${n.peeled} / ${n.total} words`,
    resetOk: 'Restart', albumFull: 'Word book complete!', albumTitle: 'My word book', albumClose: 'Close word book',
    resetTitle: 'Start over?', resetNote: 'Words already stuck will be cleared', resetCancel: 'Keep playing',
    replay: 'Play it again', readDone: "I've read it", reviewTitle: 'Listen and find', playAgain: 'Play again',
  },
};
const t = (k) => I18N[LANG][k];

export async function createUI(root, data, game, handlers, registry) {
  const wordById = new Map(data.words.map(word => [word.id, word]));

  root.innerHTML = `
    <section class="game">
      <div class="topbar">
        <p class="brand"><b>Word Peel</b> ${LANG === 'en' ? '' : '单词贴贴'} <span class="tagline">${t('tagline')}</span></p>
        <div class="stage-tools">
          <button class="tool album-open" type="button" aria-label="${t('album')}" title="${t('album')}" hidden>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
          </button>
          <button class="tool reset-tool" type="button" aria-label="${t('reset')}" title="${t('reset')}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="1 4 1 10 7 10"/>
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
            </svg>
          </button>
        </div>
      </div>
      <nav class="scene-bar" aria-label="${t('scenes')}"></nav>
      <div class="stage" style="--w:${data.imageSize[0]};--h:${data.imageSize[1]}">
        ${data.svgScene ? '' : `<img class="scene" src="${data.image}" alt="${data.title}" draggable="false">`}
        <div class="hotspots"></div>
        <div class="holes"></div>
        <div class="sticker-layer"></div>
      </div>
      <span class="counter sr-only" aria-live="polite"></span>
      <div class="slots"></div>
      <div class="drag-word" aria-live="polite">
        <img alt="" draggable="false">
        <b></b>
        <small></small>
      </div>
      <div class="overlay" hidden></div>
    </section>`;

  const stage = $('.stage', root);
  const hotspotLayer = $('.hotspots', root);
  const holeLayer = $('.holes', root);
  const stickerLayer = $('.sticker-layer', root);
  const slotsEl = $('.slots', root);
  const dragWord = $('.drag-word', root);
  const overlay = $('.overlay', root);
  const counter = $('.counter', root);
  const albumOpen = $('.album-open', root);
  const sceneBar = $('.scene-bar', root);

  // 标题下的横滑场景栏：点击换场景（整页重载，进度按场景存在 localStorage）；
  // 英文界面时 chip 用 en 场景名，且把 lang 参数带进链接——换场景不丢英文界面
  if (registry?.scenes?.length) {
    const shared = new URLSearchParams();
    if (LANG === 'en') shared.set('lang', 'en');
    if (new URLSearchParams(location.search).has('debug')) shared.set('debug', '1');
    for (const item of registry.scenes) {
      const query = new URLSearchParams(shared);
      query.set('scene', item.id);
      const chip = document.createElement('a');
      chip.className = item.id === data.id ? 'scene-chip active' : 'scene-chip';
      chip.href = `?${query}`;
      chip.textContent = `${item.emoji} ${LANG === 'en' && item.en ? item.en : item.title}`;
      if (item.id === data.id) chip.setAttribute('aria-current', 'page');
      sceneBar.append(chip);
    }
    const active = $('.scene-chip.active', root);
    if (active) {
      const barRect = sceneBar.getBoundingClientRect();
      const chipRect = active.getBoundingClientRect();
      sceneBar.scrollLeft += chipRect.left - barRect.left - (barRect.width - chipRect.width) / 2;
    }
  }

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

  // —— SVG 场景：物件级抠图（沿轮廓整只抠下 + 白描边） ——
  let sceneEl = null;
  const hiddenEls = new Set();
  const svgStickers = new Map();

  function hideSceneEl(el) {
    if (!el) return;
    el.style.visibility = 'hidden';
    hiddenEls.add(el);
  }

  function showSceneEl(el) {
    if (!el) return;
    el.style.visibility = '';
    hiddenEls.delete(el);
  }

  function copyCanvas(source) {
    const canvas = document.createElement('canvas');
    canvas.width = source.width;
    canvas.height = source.height;
    canvas.getContext('2d').drawImage(source, 0, 0);
    return canvas;
  }

  async function renderObjectCanvas(el, maxDim = 480) {
    if (!sceneEl) return null;
    const rootRect = sceneEl.getBoundingClientRect();
    const vb = sceneEl.viewBox.baseVal;
    if (!rootRect.width || !vb.width || !el) return null;
    const scale = rootRect.width / vb.width;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return null;
    const pad = 5;
    const x0 = vb.x + (r.left - rootRect.left) / scale - pad;
    const y0 = vb.y + (r.top - rootRect.top) / scale - pad;
    const w = r.width / scale + pad * 2;
    const h = r.height / scale + pad * 2;

    // 克隆整张 SVG，只保留目标元素及其祖先链与 defs，再裁到物件 bbox
    el.setAttribute('data-pick', '');
    const clone = sceneEl.cloneNode(true);
    el.removeAttribute('data-pick');
    const marked = clone.querySelector('[data-pick]');
    if (!marked) return null;
    marked.removeAttribute('data-pick');
    let node = marked;
    while (node && node !== clone) {
      const parent = node.parentNode;
      for (const sib of [...parent.children]) {
        if (sib === node) continue;
        const tag = sib.tagName.toLowerCase();
        if (tag === 'defs' || tag === 'title' || tag === 'desc') continue;
        sib.remove();
      }
      node = parent;
    }
    clone.setAttribute('viewBox', `${x0} ${y0} ${w} ${h}`);
    // 根节点的 width/height 会让栅格化后的 img 保持整图比例，再被 drawImage 拉进裁片画布 = 非等比拉伸
    clone.removeAttribute('width');
    clone.removeAttribute('height');

    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(clone));
    await img.decode();

    const px = Math.min(maxDim / w, maxDim / h, 6);
    const cw = Math.round(w * px);
    const ch = Math.round(h * px);
    const outline = Math.max(4, Math.round(Math.min(cw, ch) * 0.05));

    // 白描边：物件染白后向四周错位铺底，再盖上原物件
    const tint = document.createElement('canvas');
    tint.width = cw;
    tint.height = ch;
    const tctx = tint.getContext('2d');
    tctx.drawImage(img, 0, 0, cw, ch);
    tctx.globalCompositeOperation = 'source-in';
    tctx.fillStyle = '#fff';
    tctx.fillRect(0, 0, cw, ch);

    const canvas = document.createElement('canvas');
    canvas.width = cw + outline * 2;
    canvas.height = ch + outline * 2;
    const ctx = canvas.getContext('2d');
    for (let i = 0; i < 32; i++) {
      const angle = (i / 32) * Math.PI * 2;
      ctx.drawImage(tint, outline + Math.cos(angle) * outline, outline + Math.sin(angle) * outline);
    }
    ctx.drawImage(img, outline, outline, cw, ch);
    return canvas;
  }

  async function prepareSvgScene() {
    const holder = document.createElement('div');
    holder.className = 'scene-svg';
    holder.innerHTML = await fetch(data.image).then(response => response.text());
    stage.prepend(holder);
    sceneEl = holder.querySelector('svg');
    for (const word of data.words) {
      for (let index = 0; index < word.instances.length; index += 1) {
        const el = sceneEl.querySelector(word.instances[index].selector);
        const canvas = await renderObjectCanvas(el);
        if (canvas) svgStickers.set(`${word.id}:${index}`, canvas);
      }
    }
  }

  if (data.svgScene) await prepareSvgScene();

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
    slot.addEventListener('click', () => {
      playTap();
      if (!slot.classList.contains('filled')) return;
      popSlot(word.id);
      playWord(word.id);
    });
    slotsEl.append(slot);
    slots.push(slot);
    slotByWord.set(word.id, slot);
  }

  // 进度条与计数行已去掉：只在隐形的 aria-live 里保留进度文本，供读屏与测试读取
  function updateHud() {
    counter.textContent = t('peeled')({ peeled: game.peeledCount, total: game.totalInstances });
    albumOpen.hidden = game.phase !== 'album';
  }

  function markCollected(wordId) {
    slotByWord.get(wordId)?.classList.add('filled');
  }

  // 拖动时底部只显示当前词的一行提示：图标 + 英文 + 中文
  function showDragWord(wordId) {
    const word = wordById.get(wordId);
    if (!word) return;
    $('img', dragWord).src = word.sticker;
    $('b', dragWord).textContent = word.en;
    $('small', dragWord).textContent = word.zh;
    dragWord.classList.add('show');
    // 短视口下朗读行落在首屏之外：拎起贴纸时先把它滚进视野，
    // 改成 fixed 会盖住底框，滚动后玩家仍按可见的槽位放手
    const rect = dragWord.getBoundingClientRect();
    if (rect.bottom > window.innerHeight) {
      window.scrollBy({ top: rect.bottom - window.innerHeight + 12, behavior: 'auto' });
    }
  }

  function hideDragWord() {
    dragWord.classList.remove('show');
  }

  function popSlot(wordId) {
    const slot = slotByWord.get(wordId);
    if (!slot) return;
    slot.classList.remove('pop');
    void slot.offsetWidth;
    slot.classList.add('pop');
  }

  const STACK_ANGLES = [0, -6, 5, -9, 8, -4, 10, -7];
  const STACK_OFFSETS = [[0, 0], [2, -2], [-2, 2], [3, 2], [-3, -2], [1, 3], [-1, -3], [2, 1]];
  const CHIP_PAD = 3;

  function createHole(wordId, index) {
    const instance = wordById.get(wordId).instances[index];
    const chip = document.createElement('span');
    chip.className = 'chip hole';
    chip.style.left = `calc(${instance.x * 100}% - ${CHIP_PAD}px)`;
    chip.style.top = `calc(${instance.y * 100}% - ${CHIP_PAD}px)`;
    chip.style.width = `${instance.w * 100}%`;
    chip.style.height = `${instance.h * 100}%`;
    if (data.svgScene) {
      const el = sceneEl?.querySelector(instance.selector);
      hideSceneEl(el);
      chip.classList.add('hole-svg');
      chip.restore = () => showSceneEl(el);
    } else {
      const canvas = document.createElement('canvas');
      chip.append(canvas);
      paintCrop(canvas, instance);
    }
    holeLayer.append(chip);
    return chip;
  }

  function createDragChip(wordId, index) {
    const instance = wordById.get(wordId).instances[index];
    const source = svgStickers.get(`${wordId}:${index}`);
    if (data.svgScene && source) {
      const canvas = copyCanvas(source);
      canvas.className = 'drag-sticker object-sticker';
      canvas.style.width = `${instance.w * stage.clientWidth}px`;
      return canvas;
    }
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
    const source = svgStickers.get(`${wordId}:${index}`);
    let sticker;
    if (data.svgScene && source) {
      sticker = copyCanvas(source);
      sticker.className = 'slot-sticker object-sticker';
    } else {
      sticker = document.createElement('canvas');
      sticker.className = 'slot-sticker';
      paintCrop(sticker, instance);
    }
    const [dx, dy] = STACK_OFFSETS[count % STACK_OFFSETS.length];
    const angle = STACK_ANGLES[count % STACK_ANGLES.length];
    const scale = Math.max(0.86, 1 - count * 0.04);
    sticker.style.transform = `translate(${dx}%, ${dy}%) rotate(${angle}deg) scale(${scale})`;
    sticker.style.zIndex = String(count + 1);
    stack.append(sticker);
    slot.classList.add('has-stack');
    if (count + 1 >= word.instances.length) {
      slot.classList.add('filled', 'complete');
    }
    badge.textContent = String(count + 1);
    badge.hidden = false;
    return count + 1;
  }

  let wordCardKeys = null;
  let confirmKeys = null;

  function clearOverlay() {
    overlay.hidden = true;
    overlay.innerHTML = '';
    if (wordCardKeys) {
      window.removeEventListener('keydown', wordCardKeys);
      wordCardKeys = null;
    }
    if (confirmKeys) {
      window.removeEventListener('keydown', confirmKeys);
      confirmKeys = null;
    }
  }

  // 「重来」先弹确认框：误触不会清掉已贴好的进度
  function showResetConfirm() {
    overlay.hidden = false;
    overlay.innerHTML = `
      <div class="confirm" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
        <p class="confirm-title" id="confirm-title">${t('resetTitle')}</p>
        <p class="confirm-note">${t('resetNote')}</p>
        <div class="confirm-actions">
          <button class="cancel" type="button">${t('resetCancel')}</button>
          <button class="ok" type="button">${t('resetOk')}</button>
        </div>
      </div>`;
    $('.cancel', overlay).addEventListener('click', () => {
      playTap();
      clearOverlay();
    });
    $('.ok', overlay).addEventListener('click', () => {
      playTap();
      clearOverlay();
      handlers.onReset();
    });
    confirmKeys = event => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      clearOverlay();
    };
    window.addEventListener('keydown', confirmKeys);
  }

  function showWordCard(wordId) {
    const word = wordById.get(wordId);
    overlay.hidden = false;
    overlay.innerHTML = `
      <div class="word-card" role="dialog" aria-modal="true">
        <img src="${word.sticker}" alt="" draggable="false">
        <p class="word-en">${word.en}</p>
        <p class="word-zh">${word.zh}</p>
        <div class="word-actions">
          <button class="replay" type="button">${t('replay')}</button>
          <button class="done" type="button">${t('readDone')}</button>
        </div>
      </div>`;
    $('.replay', overlay).addEventListener('click', () => {
      playTap();
      playWord(wordId);
    });
    $('.done', overlay).addEventListener('click', () => {
      playTap();
      handlers.onDone(wordId);
    });
    // 空格等同学完：家长不必挪鼠标
    wordCardKeys = event => {
      if (event.code !== 'Space' && event.key !== ' ') return;
      event.preventDefault();
      clearOverlay();
      handlers.onDone(wordId);
    };
    window.addEventListener('keydown', wordCardKeys);
    playWord(wordId);
  }

  function showReview(state) {
    const { current, index, queue } = state.review;
    overlay.hidden = false;
    overlay.innerHTML = `
      <div class="review" role="dialog" aria-modal="true">
        <p class="review-title">${t('reviewTitle')}</p>
        <p class="review-progress">${index + 1} / ${queue.length}</p>
        <button class="replay" type="button">${t('replay')}</button>
        <div class="choices">
          ${current.choices.map(id => `
            <button class="choice" type="button" data-word="${id}">
              <img src="${wordById.get(id).sticker}" alt="" draggable="false">
            </button>`).join('')}
        </div>
      </div>`;
    $('.replay', overlay).addEventListener('click', () => {
      playTap();
      playWord(current.target, { zh: false });
    });
    for (const button of overlay.querySelectorAll('.choice')) {
      button.addEventListener('click', () => handlers.onChoice(button.dataset.word));
    }
    playWordAfterCurrent(current.target, { zh: false });
  }

  function shakeChoice(wordId) {
    const button = overlay.querySelector(`.choice[data-word="${wordId}"]`);
    if (!button) return;
    button.classList.remove('shake');
    void button.offsetWidth;
    button.classList.add('shake');
  }

  function flashChoice(wordId) {
    const button = overlay.querySelector(`.choice[data-word="${wordId}"]`);
    if (!button) return;
    button.classList.add('correct');
  }

  function showAlbum(state) {
    overlay.hidden = false;
    const colors = ['#ff7a59', '#f7c948', '#7cc47f', '#5f9fd6', '#f19a94', '#cfe7dd'];
    const confetti = Array.from({ length: 54 }, (_, index) => {
      const left = (index * 37 + 11) % 100;
      const delay = ((index * 53) % 900) / 1000;
      const duration = 2.2 + ((index * 29) % 120) / 100;
      const spin = 360 + ((index * 71) % 540);
      const color = colors[index % colors.length];
      return `<span style="left:${left}%;background:${color};--delay:${delay}s;--dur:${duration}s;--spin:${spin}deg"></span>`;
    }).join('');
    overlay.innerHTML = `
      <div class="confetti" aria-hidden="true">${confetti}</div>
      <div class="album" role="dialog" aria-modal="true">
        <button class="album-close" type="button" aria-label="${t('albumClose')}">×</button>
        <div class="cheer" aria-hidden="true">${t('albumFull')}</div>
        <h2>${t('albumTitle')}</h2>
        <div class="album-grid">
          ${state.words.map(word => `
            <button class="album-card" type="button" data-word="${word.id}">
              <img src="${word.sticker}" alt="" draggable="false">
              <span>${word.en}</span>
              <small>${word.zh}</small>
            </button>`).join('')}
        </div>
        <button class="again" type="button">${t('playAgain')}</button>
      </div>`;
    for (const button of overlay.querySelectorAll('.album-card')) {
      button.addEventListener('click', () => {
        playTap();
        button.classList.remove('press');
        void button.offsetWidth;
        button.classList.add('press');
        playWord(button.dataset.word);
      });
      button.addEventListener('animationend', () => button.classList.remove('press'));
    }
    $('.album-close', overlay).addEventListener('click', () => {
      playTap();
      clearOverlay();
      updateHud();
    });
    $('.again', overlay).addEventListener('click', () => {
      playTap();
      handlers.onReset();
    });
  }

  function renderAll() {
    clearOverlay();
    for (const slot of slots) {
      slot.classList.remove('filled', 'has-stack', 'complete', 'pop');
      slot.querySelector('.slot-stack').innerHTML = '';
      const badge = slot.querySelector('.slot-badge');
      badge.hidden = true;
      badge.textContent = '';
    }
    for (const hotspot of hotspots) {
      hotspot.disabled = false;
      hotspot.classList.remove('picked');
    }
    for (const el of hiddenEls) el.style.visibility = '';
    hiddenEls.clear();
    holeLayer.innerHTML = '';
    stickerLayer.innerHTML = '';
    updateHud();
  }

  albumOpen.addEventListener('click', () => {
    playTap();
    showAlbum(game);
  });

  $('.reset-tool', root).addEventListener('click', () => {
    playTap();
    showResetConfirm();
  });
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
    showDragWord,
    hideDragWord,
    popSlot,
    addPeel,
    createHole,
    createDragChip,
    showWordCard,
    clearOverlay,
    showReview,
    shakeChoice,
    flashChoice,
    showAlbum,
    renderAll,
  };
}
