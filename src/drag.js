import { unlock, playPeel, playSnap, playError } from './sfx.js';
import { unlockAudio } from './audio.js';
import { onPlaybackEnd } from './audio.js';

export function attachDrag({ ui, onCollect, onWrong }) {
  let drag = null;
  let nearSlot = null;
  let hintOff = null;
  let hintTimer = 0;

  function clearHintWait() {
    hintOff?.();
    hintOff = null;
    clearTimeout(hintTimer);
  }

  // 放对后提示留着，等这一遍英文+中文读完再淡出；8s 兜底防止音频异常时卡住
  function hideHintAfterSpeech() {
    clearHintWait();
    hintTimer = setTimeout(() => { hintOff?.(); hintOff = null; ui.hideDragWord(); }, 8000);
    hintOff = onPlaybackEnd(() => {
      clearTimeout(hintTimer);
      hintOff = null;
      ui.hideDragWord();
    });
  }

  function hideHintNow() {
    clearHintWait();
    ui.hideDragWord();
  }

  function setNear(slot) {
    if (nearSlot === slot) return;
    if (nearSlot) nearSlot.classList.remove('near');
    nearSlot = slot && !slot.classList.contains('filled') ? slot : null;
    if (nearSlot) nearSlot.classList.add('near');
  }

  // 触屏手指比小物件粗：没点中任何热点时，就近吸附到 24px 内的热点。
  // 场景里 30px 的杯子在手机上只有约 10px 宽，不吸附要试好几次才抠得下来。
  const TOUCH_SLOP = 24;
  function nearestHotspot(x, y) {
    let best = null;
    let bestDist = TOUCH_SLOP;
    for (const node of ui.hotspots) {
      if (node.disabled) continue;
      const rect = node.getBoundingClientRect();
      const dx = Math.max(rect.left - x, 0, x - rect.right);
      const dy = Math.max(rect.top - y, 0, y - rect.bottom);
      const dist = Math.hypot(dx, dy);
      if (dist < bestDist) {
        bestDist = dist;
        best = node;
      }
    }
    return best;
  }

  ui.stage.addEventListener('pointerdown', event => {
    if (drag) return;
    const direct = event.target.closest('.hotspot');
    // 手指点偏时按最近距离吸附，而不是按 DOM 顺序抢占（相邻小物件不会互相挡）
    const hotspot = direct || (event.pointerType === 'touch' ? nearestHotspot(event.clientX, event.clientY) : null);
    if (!hotspot || hotspot.disabled) return;
    const wordId = hotspot.dataset.word;
    const index = Number(hotspot.dataset.index);
    event.preventDefault();
    unlock();
    unlockAudio();
    playPeel();

    const grabRect = hotspot.getBoundingClientRect();
    const hole = ui.createHole(wordId, index);
    const sticker = ui.createDragChip(wordId, index);
    ui.stickerLayer.append(sticker);

    // 按住的点贴在贴纸原位，避免贴纸中心瞬移到指尖（物件越大越像「弹走」）
    const grabX = clamp01((event.clientX - grabRect.left) / Math.max(1, grabRect.width));
    const grabY = clamp01((event.clientY - grabRect.top) / Math.max(1, grabRect.height));
    const naturalW = sticker.offsetWidth || grabRect.width;
    const naturalH = sticker.offsetHeight || grabRect.height;

    // 小物件（厨房里的苹果、杯子）在场景里只有 30px，拎起来至少要有词槽框那么大
    const slot = ui.slots.find(node => node.dataset.word === wordId);
    const slotSize = slot ? slot.getBoundingClientRect().width : 0;
    const minSide = Math.max(84, slotSize * 0.92);
    const grow = Math.min(4, Math.max(1, minSide / Math.max(naturalW, naturalH)));
    if (grow > 1.01) {
      if (sticker.tagName === 'CANVAS') {
        sticker.style.width = `${naturalW * grow}px`;
      } else {
        sticker.style.width = `${naturalW * grow}px`;
        sticker.style.height = `${naturalH * grow}px`;
      }
    }

    document.body.classList.add('is-dragging');
    clearHintWait();
    ui.showDragWord(wordId);
    drag = {
      wordId, hotspot, hole, sticker,
      pointerId: event.pointerId,
      tilt: 0, lastX: event.clientX,
      grabX, grabY,
      naturalW, naturalH,
      width: naturalW * grow,
      height: naturalH * grow,
    };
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
    // 横向速度带一点倾斜，贴纸像被拎着走
    const dx = x - drag.lastX;
    drag.lastX = x;
    drag.tilt = drag.tilt * 0.72 + Math.max(-1, Math.min(1, dx / 18)) * 4;
    // 贴纸中心补偿按住的偏移，手指下的那一点始终不动
    const cx = x + (0.5 - drag.grabX) * drag.width;
    const cy = y + (0.5 - drag.grabY) * drag.height;
    drag.sticker.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%) rotate(${drag.tilt.toFixed(2)}deg)`;
  }

  function clamp01(value) {
    return Math.max(0, Math.min(1, value));
  }

  function onMove(event) {
    if (!drag || event.pointerId !== drag.pointerId) return;
    move(event.clientX, event.clientY);
    setNear(document.elementFromPoint(event.clientX, event.clientY)?.closest('.slot') ?? null);
  }

  function cleanup() {
    document.body.classList.remove('is-dragging');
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
    const { wordId, hotspot, hole, sticker, naturalW } = drag;
    drag = null;
    release(event.pointerId);
    setNear(null);

    const slot = document.elementFromPoint(event.clientX, event.clientY)?.closest('.slot');
    if (slot && slot.dataset.word === wordId) {
      const rect = slot.getBoundingClientRect();
      const endScale = Math.max(0.2, Math.min(1, (rect.width * 0.78) / sticker.offsetWidth));
      sticker.style.transition = 'transform 260ms cubic-bezier(.2, .9, .3, 1), opacity 120ms ease 170ms';
      sticker.style.transform = `translate(${rect.left + rect.width / 2}px, ${rect.top + rect.height / 2}px) translate(-50%, -50%) rotate(0deg) scale(${endScale})`;
      sticker.style.opacity = '0';
      hotspot.classList.remove('picked');
      hotspot.disabled = true;
      hideHintAfterSpeech();
      onCollect(wordId, hotspot);
      // 落子瞬间才响「哒」、槽位才弹一下
      setTimeout(() => {
        playSnap();
        ui.popSlot?.(wordId);
      }, 160);
      setTimeout(() => sticker.remove(), 340);
      return;
    }

    playError();
    hideHintNow();
    const rect = hole.getBoundingClientRect();
    const restoreScale = Math.max(0.2, Math.min(1, naturalW / sticker.offsetWidth));
    sticker.style.transition = 'transform 220ms ease, opacity 220ms ease';
    sticker.style.transform = `translate(${rect.left + rect.width / 2}px, ${rect.top + rect.height / 2}px) translate(-50%, -50%) scale(${restoreScale})`;
    sticker.style.opacity = '0';
    setTimeout(() => {
      sticker.remove();
      hole.remove();
      hole.restore?.();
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
    hideHintNow();
    sticker.remove();
    hole.remove();
    hole.restore?.();
    hotspot.classList.remove('picked');
  }
}
