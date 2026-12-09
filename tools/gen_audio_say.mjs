// 用 macOS `say` 生成 L1 场景的中英读音，与 word-beat 同一套配方：
//   say（Samantha 149wpm / Tingting 184wpm）→ 音高 1.15（asetrate + atempo）→ 22050Hz 单声道 64kbps mp3。
// 用法：node tools/gen_audio_say.mjs（全部重生成；现有文件不跳过）
import { readFileSync, existsSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUT = `${ROOT}/assets/audio-l1`;
const TMP = '/tmp/word-peel-say';
mkdirSync(OUT, { recursive: true });
rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });

const SR = 22050;
const PITCH = 1.15;
const RATE = { en: 149, zh: 184 };
const VOICE = { en: 'Samantha', zh: 'Tingting' };

const registry = JSON.parse(readFileSync(`${ROOT}/data/scenes.json`, 'utf8'));
const words = new Map();
for (const scene of registry.scenes) {
  const data = JSON.parse(readFileSync(`${ROOT}/data/scene-${scene.id}.json`, 'utf8'));
  for (const word of data.words) words.set(word.en, word.zh);
}
console.log(`unique words: ${words.size}`);

const allJobs = [];
for (const [en, zh] of words) {
  allJobs.push({ file: `${OUT}/${en}.mp3`, text: en, language: 'en' });
  allJobs.push({ file: `${OUT}/${en}-zh.mp3`, text: zh, language: 'zh' });
}
// ONLY_MISSING=1 只补缺的读音（新增单词时用），避免整包重生成
const ONLY_MISSING = process.env.ONLY_MISSING === '1';
const jobs = ONLY_MISSING ? allJobs.filter(job => !existsSync(job.file)) : allJobs;
console.log(`jobs: ${jobs.length}${ONLY_MISSING ? ' (only missing)' : ''}`);

function probe(file) {
  const out = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString().trim();
  return Number(out);
}

const failed = [];
let cursor = 0;
let done = 0;

async function run(job) {
  done += 1;
  const tag = `[${done}/${jobs.length}] ${job.file.split('/').pop()}`;
  const base = `${TMP}/${done}`;
  const aiff = `${base}.aiff`;
  try {
    execFileSync('say', ['-v', VOICE[job.language], '--rate', String(RATE[job.language]), '-o', aiff, job.text]);
    execFileSync('ffmpeg', [
      '-y', '-v', 'error', '-i', aiff,
      '-af', `asetrate=${Math.round(SR * PITCH)},atempo=${(1 / PITCH).toFixed(5)},aresample=${SR}`,
      '-ac', '1', '-ar', String(SR), '-b:a', '64k', job.file,
    ]);
    if (!existsSync(job.file) || statSync(job.file).size < 1000) throw new Error('output missing/small');
    console.log(`${tag} ${probe(job.file).toFixed(2)}s`);
  } catch (error) {
    failed.push(job.file);
    console.log(`${tag} FAILED ${error.message}`);
  } finally {
    rmSync(aiff, { force: true });
  }
}

async function worker() {
  while (cursor < jobs.length) {
    const job = jobs[cursor];
    cursor += 1;
    await run(job);
  }
}

const CONCURRENCY = Math.max(1, Number(process.env.CONCURRENCY || 4));
await Promise.all(Array.from({ length: CONCURRENCY }, worker));
rmSync(TMP, { recursive: true, force: true });
console.log(`done, failed ${failed.length}`);
if (failed.length) console.log('failed:', failed.join(', '));
process.exit(failed.length ? 1 : 0);
