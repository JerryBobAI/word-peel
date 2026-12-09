// 批量生成 L1 场景的中英读音。
// 前提：本机 qwen-tts daemon 已启动（127.0.0.1:21173/health 正常）。
// 用法：node tools/gen_audio.mjs（已有文件自动跳过；LIMIT=n 可只跑前 n 条试水）
// QC：时长 0.3–2.6s（英）/ 2.4s（中）且峰值 > -40dB，不达标自动重掷，最多 8 次。
// daemon 单次请求带 max_new_tokens=96 上限，避免模型幻觉无限生成把服务卡死。
import { readFileSync, existsSync, mkdirSync, unlinkSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUT = `${ROOT}/assets/audio-l1`;
mkdirSync(OUT, { recursive: true });

const registry = JSON.parse(readFileSync(`${ROOT}/data/scenes.json`, 'utf8'));
const words = new Map();
for (const scene of registry.scenes) {
  const data = JSON.parse(readFileSync(`${ROOT}/data/scene-${scene.id}.json`, 'utf8'));
  for (const word of data.words) words.set(word.en, word.zh);
}
console.log(`unique words: ${words.size}`);

const SERVER = 'http://127.0.0.1:21173/generate';

function probe(file) {
  const out = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString().trim();
  return Number(out);
}

function peak(file) {
  // ffmpeg 的 volumedetect 报告走 stderr；execFileSync 只回 stdout（ignore 时为 null），用 spawnSync 取 stderr
  const result = spawnSync('ffmpeg', ['-i', file, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' });
  const match = `${result.stderr ?? ''}`.match(/max_volume:\s*(-?[\d.]+) dB/);
  return match ? Number(match[1]) : -99;
}

function convert(src, dest) {
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', src, '-ac', '1', '-ar', '44100', '-b:a', '96k', dest]);
}

async function synth(text, language, speaker, instruction) {
  const res = await fetch(SERVER, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, language, speaker, instruction, max_new_tokens: 96 }),
    signal: AbortSignal.timeout(180_000),
  });
  const body = await res.json();
  if (!body.ok || !body.path) throw new Error(body.error || 'generate failed');
  return body.path;
}

const jobs = [];
for (const [en, zh] of words) {
  jobs.push({ file: `${OUT}/${en}.mp3`, text: en, language: 'en', speaker: 'Aiden', instruction: 'Say the word clearly and cheerfully for a child learning English.' });
  jobs.push({ file: `${OUT}/${en}-zh.mp3`, text: zh, language: 'zh', speaker: 'Serena', instruction: '请朗读这个词。' });
}

const LIMIT = Number(process.env.LIMIT || jobs.length);
const CONCURRENCY = Math.max(1, Number(process.env.CONCURRENCY || 4));
const pendingJobs = jobs.filter(job => !existsSync(job.file)).slice(0, LIMIT);
const skipped = jobs.length - pendingJobs.length;

let cursor = 0;
let done = 0;
const bad = [];

async function runJob(job) {
  done += 1;
  const tag = `[${done}/${pendingJobs.length}] ${job.file.split('/').pop()}`;
  let ok = false;
  for (let attempt = 1; attempt <= 8 && !ok; attempt += 1) {
    let wav = null;
    try {
      wav = await synth(job.text, job.language, job.speaker, job.instruction);
      const dur = probe(wav);
      const pk = peak(wav);
      const limit = job.language === 'en' ? 2.6 : 2.4;
      if (dur >= 0.3 && dur <= limit && pk > -40) {
        convert(wav, job.file);
        unlinkSync(wav);
        wav = null;
        ok = true;
        console.log(`${new Date().toLocaleTimeString()} ${tag} ${dur.toFixed(2)}s peak ${pk}dB`);
      } else {
        console.log(`${new Date().toLocaleTimeString()} ${tag} RETRY attempt ${attempt}: dur=${dur.toFixed(2)} peak=${pk}dB`);
      }
    } catch (error) {
      console.log(`${tag} ERROR ${error.message}`);
    } finally {
      if (wav) {
        try { unlinkSync(wav); } catch {}
      }
    }
  }
  if (!ok) bad.push(job.file);
}

async function worker() {
  while (cursor < pendingJobs.length) {
    const job = pendingJobs[cursor];
    cursor += 1;
    await runJob(job);
  }
}

await Promise.all(
  Array.from({ length: Math.min(CONCURRENCY, pendingJobs.length) }, worker),
);
console.log(`done, skipped ${skipped}, failed ${bad.length}`);
if (bad.length) console.log('failed:', bad.join(', '));
