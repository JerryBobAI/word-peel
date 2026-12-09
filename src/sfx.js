// 极轻量的程序化音效：不依赖音频文件，首次手势后解锁 AudioContext
let ctx = null;
let master = null;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.42;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function unlock() {
  ensure();
}

function tone(freq, { type = 'sine', dur = 0.12, gain = 0.2, slideTo = null, delay = 0 } = {}) {
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function noise(dur = 0.1, { from = 1800, to = 400, gain = 0.15, q = 1.2 } = {}) {
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime;
  const len = Math.max(1, Math.floor(ac.sampleRate * dur));
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i += 1) data[i] = Math.random() * 2 - 1;
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = q;
  filter.frequency.setValueAtTime(from, t0);
  filter.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  const g = ac.createGain();
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter).connect(g).connect(master);
  src.start(t0);
  src.stop(t0 + dur);
}

// 撕下贴纸：短促的「嘶」+ 一点点弹起
export function playPeel() {
  noise(0.12, { from: 2600, to: 620, gain: 0.1, q: 2 });
  tone(520, { type: 'triangle', dur: 0.06, gain: 0.05, slideTo: 780 });
}

// 吸附入槽：「哒」
export function playTap() {
  tone(660, { type: 'triangle', dur: 0.05, gain: 0.07, slideTo: 880 });
}

export function playSnap() {
  tone(880, { type: 'triangle', dur: 0.06, gain: 0.16, slideTo: 1320 });
  tone(440, { type: 'sine', dur: 0.09, gain: 0.1, delay: 0.02 });
  noise(0.03, { from: 3200, to: 1200, gain: 0.05, q: 1 });
}

// 放错：轻轻往下坠
export function playError() {
  tone(220, { type: 'sine', dur: 0.16, gain: 0.12, slideTo: 150 });
  tone(165, { type: 'sine', dur: 0.2, gain: 0.08, delay: 0.09, slideTo: 110 });
}

// 一个单词集齐：上行三音
export function playWordDone() {
  [523.25, 659.25, 783.99].forEach((freq, index) => {
    tone(freq, { type: 'triangle', dur: 0.16, gain: 0.11, delay: index * 0.09 });
  });
}

// 复习答对：两音回应
export function playCorrect() {
  [659.25, 880].forEach((freq, index) => {
    tone(freq, { type: 'triangle', dur: 0.12, gain: 0.1, delay: index * 0.07 });
  });
}

// 单词册集齐：小琶音 + 一点闪光
export function playWin() {
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, index) => {
    tone(freq, { type: 'triangle', dur: 0.2, gain: 0.11, delay: index * 0.11 });
  });
  noise(0.5, { from: 6000, to: 1200, gain: 0.04, q: 0.8 });
}
