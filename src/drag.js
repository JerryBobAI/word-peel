export function attachDrag({ ui, game, onCollect, onWrong }) {
  let drag = null;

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
    ui.holeLayer.append(hole);

    const sticker = document.createElement('img');
    sticker.className = 'drag-sticker';
    sticker.src = hotspot.dataset.sticker;
    sticker.alt = '';
    sticker.draggable = false;
    ui.stickerLayer.append(sticker);

    drag = { wordId, hotspot, hole, sticker };
    hotspot.classList.add('picked');
    move(event.clientX, event.clientY);
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up, { once: true });
  });

  function move(x, y) {
    if (!drag) return;
    drag.sticker.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  }

  function up(event) {
    document.removeEventListener('pointermove', move);
    if (!drag) return;
    const { wordId, hotspot, hole, sticker } = drag;
    drag = null;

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

    sticker.remove();
    hole.remove();
    hotspot.classList.remove('picked');
    if (slot) {
      slot.classList.remove('shake');
      void slot.offsetWidth;
      slot.classList.add('shake');
      setTimeout(() => slot.classList.remove('shake'), 320);
    }
    onWrong(wordId, slot);
  }
}
