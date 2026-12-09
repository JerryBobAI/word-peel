export function attachDrag({ ui, game, onCollect, onWrong }) {
  let drag = null;
  let nearSlot = null;

  function setNear(slot) {
    if (nearSlot === slot) return;
    if (nearSlot) nearSlot.classList.remove('near');
    nearSlot = slot && !slot.classList.contains('filled') ? slot : null;
    if (nearSlot) nearSlot.classList.add('near');
  }

  ui.stage.addEventListener('pointerdown', event => {
    if (drag) return;
    const hotspot = event.target.closest('.hotspot');
    if (!hotspot || hotspot.disabled) return;
    const wordId = hotspot.dataset.word;
    if (game.collected.has(wordId)) return;
    event.preventDefault();

    const hole = document.createElement('img');
    hole.className = 'hole';
    hole.src = hotspot.dataset.sticker;
    hole.alt = '';
    hole.style.left = hotspot.style.left;
    hole.style.top = hotspot.style.top;
    hole.style.width = hotspot.style.width;
    hole.style.height = hotspot.style.height;
    if (hotspot.style.transform) hole.style.transform = hotspot.style.transform;
    ui.holeLayer.append(hole);

    const sticker = document.createElement('img');
    sticker.className = 'drag-sticker';
    sticker.src = hotspot.dataset.sticker;
    sticker.alt = '';
    sticker.draggable = false;
    ui.stickerLayer.append(sticker);

    drag = { wordId, hotspot, hole, sticker, pointerId: event.pointerId };
    hotspot.classList.add('picked');
    move(event.clientX, event.clientY);

    try {
      ui.stage.setPointerCapture(event.pointerId);
    } catch {
      // 某些合成指针不支持捕获，退化为 document 监听
    }

    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
    document.addEventListener('pointercancel', onCancel);
  });

  function move(x, y) {
    if (!drag) return;
    drag.sticker.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  }

  function onMove(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;
    move(event.clientX, event.clientY);
    setNear(document.elementFromPoint(event.clientX, event.clientY)?.closest('.slot') ?? null);
  }

  function cleanup() {
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerup', onUp);
    document.removeEventListener('pointercancel', onCancel);
  }

  function release(pointerId) {
    try {
      if (ui.stage.hasPointerCapture(pointerId)) ui.stage.releasePointerCapture(pointerId);
    } catch {
      // 忽略：指针已结束时浏览器会自动释放
    }
  }

  function onUp(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;
    cleanup();
    const { wordId, hotspot, hole, sticker } = drag;
    drag = null;
    release(event.pointerId);
    setNear(null);

    const slot = document.elementFromPoint(event.clientX, event.clientY)?.closest('.slot');
    if (slot && slot.dataset.word === wordId) {
      const rect = slot.getBoundingClientRect();
      sticker.style.transition = 'transform 220ms ease, opacity 220ms ease';
      sticker.style.transform = `translate(${rect.left + rect.width / 2}px, ${rect.top + rect.height / 2}px) translate(-50%, -50%) scale(0.6)`;
      sticker.style.opacity = '0';
      setTimeout(() => sticker.remove(), 240);
      hotspot.classList.remove('picked');
      onCollect(wordId, hotspot);
      return;
    }

    const rect = hole.getBoundingClientRect();
    sticker.style.transition = 'transform 200ms ease, opacity 200ms ease';
    sticker.style.transform = `translate(${rect.left + rect.width / 2}px, ${rect.top + rect.height / 2}px) translate(-50%, -50%) scale(0.85)`;
    sticker.style.opacity = '0';
    setTimeout(() => {
      sticker.remove();
      hole.remove();
    }, 220);
    hotspot.classList.remove('picked');
    if (slot) {
      slot.classList.remove('shake');
      void slot.offsetWidth;
      slot.classList.add('shake');
      setTimeout(() => slot.classList.remove('shake'), 320);
    }
    onWrong(wordId, slot);
  }

  function onCancel(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;
    cleanup();
    const { hotspot, hole, sticker } = drag;
    drag = null;
    release(event.pointerId);
    setNear(null);
    sticker.remove();
    hole.remove();
    hotspot.classList.remove('picked');
  }
}
