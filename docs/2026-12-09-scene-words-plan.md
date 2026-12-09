# 场景摘词 Scene Words 第一版实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 做出一个零构建单页 demo：在机场场景里摘取物件贴纸、放回底部剪影框，放对后显示单词与读音，最后用 3 题听音找物收束并进入词卡相册。

**Architecture:** 独立新项目，纯 HTML/CSS/ESM。纯状态机 `src/state.js` 用 Node 内置测试覆盖；拖拽与渲染用 Pointer Events 和原生 DOM；素材由 `tools/prepare_assets.py` 一次性生成；`serve.mjs` 提供带 Range 的静态服务。UI 用 Playwright（借用 `cat-chores/node_modules`）做端到端冒烟。

**Tech Stack:** Node.js >= 18（`node:test`、`node:http`）、Python 3.10+（Pillow、numpy）、ffmpeg/ffprobe、Playwright（已有安装）、原生 HTML/CSS/JS。

**Spec:** `docs/2026-12-09-scene-words-design.md`

## Global Constraints

- 零构建、无框架、无运行时 npm 依赖；`package.json` 只用于 `"type": "module"` 和脚本。
- 桌面浏览器优先，拖拽用 Pointer Events，触屏可用但不专门优化。
- 第一版固定 1 张机场场景、6 个词：`airplane` / `helicopter` / `suitcase` / `truck` / `bus` / `tower`。
- 参考图仅限私人演示，不公开部署；发布前必须重绘并重标坐标。
- 无网络请求、无账号、无上传；进度只存 `localStorage`，key 为 `scene_words_v1`。
- 所有热点坐标最终以 0-1 归一化写入 `data/scene-airport.json`。
- 所有提交信息用中文；提交尾行写 `Co-Authored-By: Claude Code <deepseek-flash>`。
- 测试基线：`npm test` 全绿、`npm run check` 全绿、四个 Playwright 冒烟脚本全绿。

## 文件结构

```text
scene-words/
  index.html                      页面壳
  package.json                    type=module + 脚本
  serve.mjs                       静态服务，支持 Range（导出 resolveRange）
  src/
    state.js                      纯状态机
    audio.js                      音频预加载与播放
    ui.js                         DOM 渲染与覆盖层
    drag.js                       指针拖拽控制器
    main.js                       启动与事件接线
    styles.css                    全部样式
  data/scene-airport.json         构建产物：场景 + 词表 + 归一化热点
  tools/
    hotspots.json                 人工标注：裁切框、图标框、热点像素坐标
    prepare_assets.py             裁图、去白底、切音频、生成 data
    validate.mjs                  纯校验函数
    check_assets.mjs              校验 CLI
  tests/
    serve.test.js                 Range 解析单测
    state.test.js                 状态机单测
    check_assets.test.js          数据校验单测
    harness.mjs                   Playwright 启动/拖拽辅助
    render-smoke.mjs              渲染冒烟
    drag-smoke.mjs                拖放冒烟
    naming-smoke.mjs              命名闭环冒烟
    flow-smoke.mjs                完整通关冒烟
  assets/
    source/reference.jpg          参考原图（私用）
    scenes/airport.jpg            裁切后的场景
    stickers/*.png                6 张去白底贴纸
    audio/*.mp3                   6 条整词读音
  docs/
    2026-12-09-scene-words-design.md
    2026-12-09-scene-words-plan.md
    kid-test-template.md
  artifacts/                      冒烟截图，git 忽略
```

---

## Task 1: 项目骨架、静态服务与 Range 支持

**Files:**
- Create: `package.json`
- Create: `.gitignore`
- Create: `serve.mjs`
- Create: `index.html`
- Create: `src/main.js`
- Create: `src/styles.css`
- Test: `tests/serve.test.js`

**Interfaces:**
- Produces: `resolveRange(header: string | undefined, size: number): { start:number, end:number } | { invalid:true } | null`
- Produces: `createStaticServer(root?: string): http.Server`
- CLI: `node serve.mjs [port]`，打印 `ready http://127.0.0.1:<实际端口>`；端口传 `0` 时由系统分配。

- [ ] **Step 1: 创建 `package.json` 与 `.gitignore`**

```json
{
  "name": "scene-words",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "serve": "node serve.mjs",
    "test": "node --test tests/*.test.js",
    "check": "node tools/check_assets.mjs",
    "smoke": "node tests/flow-smoke.mjs"
  }
}
```

```gitignore
artifacts/
__pycache__/
*.pyc
.DS_Store
```

- [ ] **Step 2: 写失败的 Range 解析测试**

`tests/serve.test.js`：

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveRange } from '../serve.mjs';

test('完整区间', () => {
  assert.deepEqual(resolveRange('bytes=0-99', 1000), { start: 0, end: 99 });
});

test('开放结尾', () => {
  assert.deepEqual(resolveRange('bytes=100-', 1000), { start: 100, end: 999 });
});

test('后缀区间', () => {
  assert.deepEqual(resolveRange('bytes=-50', 1000), { start: 950, end: 999 });
});

test('无 Range 头', () => {
  assert.equal(resolveRange(undefined, 1000), null);
});

test('起点越界', () => {
  assert.deepEqual(resolveRange('bytes=1000-', 1000), { invalid: true });
});
```

- [ ] **Step 3: 运行测试，确认失败**

Run: `node --test tests/serve.test.js`
Expected: FAIL，`Cannot find module '../serve.mjs'`。

- [ ] **Step 4: 实现 `serve.mjs`**

```js
import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = fileURLToPath(new URL('.', import.meta.url));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
};

export function resolveRange(header, size) {
  if (!header) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match) return null;
  const [, rawStart, rawEnd] = match;
  if (rawStart === '' && rawEnd === '') return null;

  let start;
  let end;
  if (rawStart === '') {
    const suffix = Number(rawEnd);
    if (!Number.isFinite(suffix) || suffix <= 0) return { invalid: true };
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(rawStart);
    end = rawEnd === '' ? size - 1 : Number(rawEnd);
    if (!Number.isFinite(start) || !Number.isFinite(end)) return { invalid: true };
    end = Math.min(end, size - 1);
  }
  if (start >= size || start > end) return { invalid: true };
  return { start, end };
}

export function createStaticServer(root = ROOT) {
  const base = resolve(root);
  return createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.endsWith('/')) pathname += 'index.html';
    const file = resolve(join(base, normalize(pathname)));
    if (file !== base && !file.startsWith(base + sep)) {
      res.writeHead(403).end('forbidden');
      return;
    }

    let stat;
    try {
      stat = statSync(file);
    } catch {
      res.writeHead(404).end('not found');
      return;
    }
    if (stat.isDirectory()) {
      res.writeHead(302, { Location: `${pathname}/` }).end();
      return;
    }

    const type = MIME[extname(file).toLowerCase()] ?? 'application/octet-stream';
    const range = resolveRange(req.headers.range, stat.size);
    if (range?.invalid) {
      res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` }).end();
      return;
    }
    if (range) {
      res.writeHead(206, {
        'Content-Type': type,
        'Content-Length': range.end - range.start + 1,
        'Content-Range': `bytes ${range.start}-${range.end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      createReadStream(file, { start: range.start, end: range.end }).pipe(res);
      return;
    }
    res.writeHead(200, {
      'Content-Type': type,
      'Content-Length': stat.size,
      'Accept-Ranges': 'bytes',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    createReadStream(file).pipe(res);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? process.argv[2] ?? 8930);
  const server = createStaticServer().listen(port, '127.0.0.1', () => {
    console.log(`ready http://127.0.0.1:${server.address().port}`);
  });
}
```

- [ ] **Step 5: 运行测试，确认通过**

Run: `node --test tests/serve.test.js`
Expected: PASS 5 项。

- [ ] **Step 6: 创建页面壳与占位模块**

`index.html`：

```html
<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>场景摘词</title>
  <link rel="stylesheet" href="src/styles.css">
</head>
<body>
  <main id="app"></main>
  <script type="module" src="src/main.js"></script>
</body>
</html>
```

`src/main.js` 暂为占位：

```js
document.querySelector('#app').textContent = '场景摘词';
```

`src/styles.css` 先留空文件。

启动服务并检查：

Run: `node serve.mjs 0`
Expected: 输出 `ready http://127.0.0.1:<port>`；对首页发请求返回 200，`Content-Type: text/html; charset=utf-8`。

- [ ] **Step 7: 提交**

```bash
git add package.json .gitignore serve.mjs index.html src/main.js src/styles.css tests/serve.test.js
git commit -m "feat: 项目骨架与支持 Range 的静态服务" -m "Co-Authored-By: Claude Code <deepseek-flash>"
```

---

## Task 2: 素材构建管线

**Files:**
- Create: `assets/source/reference.jpg`
- Create: `tools/hotspots.json`
- Create: `tools/prepare_assets.py`
- Create: `assets/scenes/airport.jpg`
- Create: `assets/stickers/*.png`
- Create: `assets/audio/*.mp3`
- Create: `data/scene-airport.json`

**Interfaces:**
- Produces: `data/scene-airport.json`，结构见设计规格第 7 节；`imageSize` 为裁切后实际像素。
- Produces: 6 张贴纸 `assets/stickers/<id>.png`，透明背景。
- Produces: 6 条音频 `assets/audio/<id>.mp3`，时长 > 0.3s。

- [ ] **Step 1: 复制参考原图到项目内**

```bash
mkdir -p assets/source
cp /Users/baoxiehao/Downloads/640.jpeg assets/source/reference.jpg
```

- [ ] **Step 2: 写人工标注 `tools/hotspots.json`**

坐标均为参考原图的绝对像素；`prepare_assets.py` 会减去裁切原点再归一化。初始值已用网格核对，后续可用 `?debug=1` 微调。

```json
{
  "crop": [65, 305, 1015, 1085],
  "icons": {
    "airplane": [78, 1098, 218, 1168],
    "helicopter": [242, 1096, 372, 1165],
    "suitcase": [412, 1090, 505, 1175],
    "truck": [528, 1098, 698, 1170],
    "bus": [700, 1100, 882, 1168],
    "tower": [884, 1085, 978, 1182]
  },
  "instances": {
    "airplane": [[300, 365, 160, 55], [595, 375, 125, 55], [805, 315, 140, 55], [385, 595, 140, 55], [495, 615, 195, 75], [675, 645, 210, 85]],
    "helicopter": [[125, 325, 95, 55], [490, 320, 90, 55], [760, 395, 95, 55]],
    "suitcase": [[403, 673, 35, 45], [408, 735, 35, 45], [328, 853, 38, 45], [588, 843, 35, 45], [798, 718, 35, 45], [913, 748, 35, 45]],
    "truck": [[452, 722, 85, 48], [722, 762, 90, 48]],
    "bus": [[532, 828, 185, 105], [818, 792, 145, 65]],
    "tower": [[862, 420, 80, 175]]
  }
}
```

- [ ] **Step 3: 写 `tools/prepare_assets.py`**

```python
#!/usr/bin/env python3
from __future__ import annotations

import json
import subprocess
import tempfile
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'assets/source/reference.jpg'
HOTSPOTS = ROOT / 'tools/hotspots.json'
OUT_SCENE = ROOT / 'assets/scenes/airport.jpg'
OUT_STICKER = ROOT / 'assets/stickers'
OUT_AUDIO = ROOT / 'assets/audio'
OUT_DATA = ROOT / 'data/scene-airport.json'
WORD_BEAT = ROOT.parent / 'word-beat'

WORDS = [
    {'id': 'airplane', 'en': 'airplane', 'zh': '飞机', 'syllables': ['air', 'plane']},
    {'id': 'helicopter', 'en': 'helicopter', 'zh': '直升机', 'syllables': ['hel', 'i', 'co', 'pter']},
    {'id': 'suitcase', 'en': 'suitcase', 'zh': '行李箱', 'syllables': ['suit', 'case']},
    {'id': 'truck', 'en': 'truck', 'zh': '卡车', 'syllables': ['truck']},
    {'id': 'bus', 'en': 'bus', 'zh': '巴士', 'syllables': ['bus']},
    {'id': 'tower', 'en': 'tower', 'zh': '塔', 'syllables': ['tow', 'er']},
]


def read_json(path: Path):
    return json.loads(path.read_text(encoding='utf-8'))


def crop_scene() -> tuple[int, int, int, int]:
    crop = tuple(read_json(HOTSPOTS)['crop'])
    image = Image.open(SRC).convert('RGB')
    OUT_SCENE.parent.mkdir(parents=True, exist_ok=True)
    image.crop(crop).save(OUT_SCENE, quality=92)
    return crop


def remove_white(image: Image.Image, tolerance: int = 26) -> Image.Image:
    """从四角洪泛去掉与边缘连通的近白背景，保留被描边包围的内部白色。"""
    rgba = image.convert('RGBA')
    pixels = np.array(rgba)
    height, width = pixels.shape[:2]
    rgb = pixels[:, :, :3].astype(np.int16)
    near_white = (
        (rgb.min(axis=2) >= 255 - tolerance)
        & ((rgb.max(axis=2) - rgb.min(axis=2)) <= 20)
    )
    background = np.zeros((height, width), dtype=bool)
    queue: deque[tuple[int, int]] = deque()

    def push(y: int, x: int) -> None:
        if 0 <= y < height and 0 <= x < width and near_white[y, x] and not background[y, x]:
            background[y, x] = True
            queue.append((y, x))

    for x in range(width):
        push(0, x)
        push(height - 1, x)
    for y in range(height):
        push(y, 0)
        push(y, width - 1)

    while queue:
        y, x = queue.popleft()
        push(y - 1, x)
        push(y + 1, x)
        push(y, x - 1)
        push(y, x + 1)

    pixels[:, :, 3] = np.where(background, 0, pixels[:, :, 3])
    result = Image.fromarray(pixels)
    bbox = result.getbbox()
    if bbox:
        pad = 6
        left = max(0, bbox[0] - pad)
        top = max(0, bbox[1] - pad)
        right = min(width, bbox[2] + pad)
        bottom = min(height, bbox[3] + pad)
        result = result.crop((left, top, right, bottom))
    return result


def build_stickers() -> None:
    icons = read_json(HOTSPOTS)['icons']
    source = Image.open(SRC).convert('RGB')
    OUT_STICKER.mkdir(parents=True, exist_ok=True)
    for word_id, box in icons.items():
        sticker = remove_white(source.crop(tuple(box)))
        sticker.save(OUT_STICKER / f'{word_id}.png')
        print(f'sticker {word_id}: {sticker.size[0]}x{sticker.size[1]}')


def ffprobe_duration(path: Path) -> float:
    output = subprocess.check_output(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', str(path)],
        text=True,
    )
    return float(output.strip())


def build_audio() -> None:
    if not (WORD_BEAT / 'voice/index.json').exists():
        raise SystemExit(f'找不到 {WORD_BEAT}/voice/index.json；需要同级的 word-beat 仓库')
    clips = read_json(WORD_BEAT / 'voice/index.json')['clips']
    OUT_AUDIO.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmp:
        tmpdir = Path(tmp)
        for word in WORDS:
            parts: list[Path] = []
            for index, syllable in enumerate(word['syllables']):
                clip = clips[syllable]
                part = tmpdir / f'{word["id"]}-{index}.wav'
                subprocess.run(
                    [
                        'ffmpeg', '-y', '-loglevel', 'error',
                        '-i', str(WORD_BEAT / 'voice' / clip['f']),
                        '-ss', str(clip['at']), '-t', str(clip['d']),
                        '-vn', '-ar', '44100', '-ac', '1', str(part),
                    ],
                    check=True,
                )
                parts.append(part)

            gap = tmpdir / f'{word["id"]}-gap.wav'
            subprocess.run(
                ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', '0.04', str(gap)],
                check=True,
            )

            concat = tmpdir / f'{word["id"]}.txt'
            lines: list[str] = []
            for index, part in enumerate(parts):
                lines.append(f"file '{part}'")
                if index < len(parts) - 1:
                    lines.append(f"file '{gap}'")
            concat.write_text('\n'.join(lines), encoding='utf-8')

            full = tmpdir / f'{word["id"]}-full.wav'
            subprocess.run(
                ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', str(concat), '-c', 'copy', str(full)],
                check=True,
            )
            output = OUT_AUDIO / f'{word["id"]}.mp3'
            subprocess.run(
                ['ffmpeg', '-y', '-loglevel', 'error', '-i', str(full), '-codec:a', 'libmp3lame', '-q:a', '4', str(output)],
                check=True,
            )
            duration = ffprobe_duration(output)
            if duration <= 0.3:
                raise SystemExit(f'{word["id"]} 音频过短: {duration:.2f}s')
            print(f'audio {word["id"]}: {duration:.2f}s')


def build_data(crop: tuple[int, int, int, int]) -> None:
    hotspots = read_json(HOTSPOTS)
    x0, y0, x1, y1 = crop
    width, height = x1 - x0, y1 - y0
    source_words = {entry['word'].lower(): entry for entry in read_json(WORD_BEAT / 'words.json')}

    words = []
    for word in WORDS:
        source = source_words.get(word['id'], {})
        sentence = (source.get('sents') or [{}])[0]
        instances = []
        for x, y, w, h in hotspots['instances'][word['id']]:
            instances.append({
                'x': round((x - x0) / width, 4),
                'y': round((y - y0) / height, 4),
                'w': round(w / width, 4),
                'h': round(h / height, 4),
                'rot': 0,
            })
        words.append({
            'id': word['id'],
            'en': word['en'],
            'zh': word['zh'],
            'syllables': word['syllables'],
            'sticker': f'assets/stickers/{word["id"]}.png',
            'audio': f'assets/audio/{word["id"]}.mp3',
            'sentence': sentence.get('t', ''),
            'sentenceZh': sentence.get('zh', ''),
            'instances': instances,
        })

    data = {
        'id': 'airport',
        'title': '机场出发',
        'image': 'assets/scenes/airport.jpg',
        'imageSize': [width, height],
        'words': words,
    }
    OUT_DATA.parent.mkdir(parents=True, exist_ok=True)
    OUT_DATA.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
    print(f'data: {len(words)} words, {sum(len(w["instances"]) for w in words)} instances, {width}x{height}')


def main() -> None:
    crop = crop_scene()
    build_stickers()
    build_audio()
    build_data(crop)


if __name__ == '__main__':
    main()
```

- [ ] **Step 4: 运行素材构建**

Run: `python3 tools/prepare_assets.py`
Expected: 打印 6 张贴纸尺寸、6 条音频时长（均 > 0.3s）、`data: 6 words, 20 instances, 950x780`；生成 `data/scene-airport.json` 与全部素材。

- [ ] **Step 5: 目检贴纸与音频**

生成贴纸拼图检查白底是否去除干净、内部白色是否保留：

Run:
```bash
python3 - <<'PY'
from PIL import Image
from pathlib import Path
ids = ['airplane','helicopter','suitcase','truck','bus','tower']
imgs = [Image.open(Path('assets/stickers') / f'{i}.png').convert('RGBA') for i in ids]
h = 160
scaled = [im.resize((int(im.width * h / im.height), h)) for im in imgs]
w = sum(im.width for im in scaled)
sheet = Image.new('RGBA', (w, h), (235, 245, 230, 255))
x = 0
for im in scaled:
    sheet.alpha_composite(im, (x, 0)); x += im.width
sheet.save('/tmp/stickers-check.png')
print('/tmp/stickers-check.png')
PY
```

用 Read 工具打开 `/tmp/stickers-check.png` 目检：6 个图标应只剩物件本身，白底透明，飞机舷窗、巴士车窗等内部白色保留。若有残留白边，把 `remove_white(..., tolerance=26)` 调到 30-34 后重跑。

音频检查：

Run: `for f in assets/audio/*.mp3; do echo "$f $(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$f")"; done`
Expected: 6 条均 > 0.3s。亲耳抽听 `helicopter.mp3`，四音节拼接应连贯；若发涩，用 qwen-tts 单独重做这一条。

- [ ] **Step 6: 提交**

```bash
git add assets/source/reference.jpg assets/scenes/airport.jpg assets/stickers assets/audio data/scene-airport.json tools/hotspots.json tools/prepare_assets.py
git commit -m "feat: 机场场景素材与音频构建管线" -m "Co-Authored-By: Claude Code <deepseek-flash>"
```

---

## Task 3: 素材与数据校验

**Files:**
- Create: `tools/validate.mjs`
- Create: `tools/check_assets.mjs`
- Test: `tests/check_assets.test.js`

**Interfaces:**
- Produces: `validateSceneData(data): string[]`，返回错误列表，空数组表示通过。
- CLI: `node tools/check_assets.mjs`，有错时退出码 1，全绿时打印词数与实例数。

- [ ] **Step 1: 写失败的校验测试**

`tests/check_assets.test.js`：

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { validateSceneData } from '../tools/validate.mjs';

const valid = {
  id: 'airport',
  image: 'assets/scenes/airport.jpg',
  imageSize: [950, 780],
  words: [{
    id: 'airplane',
    en: 'airplane',
    zh: '飞机',
    sticker: 'assets/stickers/airplane.png',
    audio: 'assets/audio/airplane.mp3',
    instances: [{ x: 0.1, y: 0.1, w: 0.2, h: 0.1 }],
  }],
};

test('合法数据无错误', () => {
  assert.deepEqual(validateSceneData(valid), []);
});

test('缺贴纸字段', () => {
  const data = structuredClone(valid);
  delete data.words[0].sticker;
  assert.match(validateSceneData(data).join('\n'), /airplane 缺少 sticker/);
});

test('热点越界', () => {
  const data = structuredClone(valid);
  data.words[0].instances[0].x = 0.95;
  data.words[0].instances[0].w = 0.2;
  assert.match(validateSceneData(data).join('\n'), /坐标越界/);
});

test('重复 id', () => {
  const data = structuredClone(valid);
  data.words.push(structuredClone(data.words[0]));
  assert.match(validateSceneData(data).join('\n'), /重复 id: airplane/);
});
```

- [ ] **Step 2: 运行测试，确认失败**

Run: `node --test tests/check_assets.test.js`
Expected: FAIL，`Cannot find module '../tools/validate.mjs'`。

- [ ] **Step 3: 实现 `tools/validate.mjs`**

```js
export function validateSceneData(data) {
  const errors = [];
  if (!data || !Array.isArray(data.words) || data.words.length === 0) {
    return ['words 为空'];
  }
  const ids = new Set();
  for (const word of data.words) {
    if (!word.id) errors.push('词缺少 id');
    if (ids.has(word.id)) errors.push(`重复 id: ${word.id}`);
    ids.add(word.id);
    for (const key of ['en', 'zh', 'sticker', 'audio']) {
      if (!word[key]) errors.push(`${word.id} 缺少 ${key}`);
    }
    if (!Array.isArray(word.instances) || word.instances.length === 0) {
      errors.push(`${word.id} 缺少实例`);
      continue;
    }
    for (const [index, inst] of word.instances.entries()) {
      for (const key of ['x', 'y', 'w', 'h']) {
        if (typeof inst[key] !== 'number' || !Number.isFinite(inst[key])) {
          errors.push(`${word.id}[${index}] 的 ${key} 不是数字`);
        }
      }
      if (inst.x < 0 || inst.y < 0 || inst.w <= 0 || inst.h <= 0
        || inst.x + inst.w > 1.001 || inst.y + inst.h > 1.001) {
        errors.push(`${word.id}[${index}] 坐标越界`);
      }
    }
  }
  return errors;
}
```

- [ ] **Step 4: 实现 `tools/check_assets.mjs`**

```js
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { validateSceneData } from './validate.mjs';

const dataPath = new URL('../data/scene-airport.json', import.meta.url);
const data = JSON.parse(readFileSync(dataPath, 'utf8'));
const errors = validateSceneData(data);

for (const word of data.words) {
  for (const relative of [word.sticker, word.audio]) {
    if (!existsSync(new URL(`../${relative}`, import.meta.url))) {
      errors.push(`缺文件: ${relative}`);
    }
  }
}
if (!existsSync(new URL(`../${data.image}`, import.meta.url))) {
  errors.push(`缺文件: ${data.image}`);
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}
const instanceCount = data.words.reduce((sum, word) => sum + word.instances.length, 0);
console.log(`OK ${data.words.length} words / ${instanceCount} instances`);
```

- [ ] **Step 5: 运行测试与 CLI**

Run: `node --test tests/check_assets.test.js`
Expected: PASS 4 项。

Run: `node tools/check_assets.mjs`
Expected: `OK 6 words / 20 instances`。

- [ ] **Step 6: 提交**

```bash
git add tools/validate.mjs tools/check_assets.mjs tests/check_assets.test.js
git commit -m "feat: 素材与场景数据校验" -m "Co-Authored-By: Claude Code <deepseek-flash>"
```

---

## Task 4: 纯状态机

**Files:**
- Create: `src/state.js`
- Test: `tests/state.test.js`

**Interfaces:**
- Produces: `createGame(words, saved?)`
- Produces: `collectWord(state, wordId): { ok:boolean, reason?:string }`
- Produces: `finishNaming(state, rng?): { ok:boolean, phase?:string }`
- Produces: `answerReview(state, choiceId): { ok:boolean, correct?:boolean, done?:boolean, target?:string }`
- Produces: `resetGame(state): state`
- Produces: `buildReviewQueue(words, misses?, rng?): string[]`，固定 3 个 id，错词优先。
- State 形状：`{ words, collected:Set, misses, attempts, phase:'explore'|'naming'|'review'|'album', activeWordId, review }`
- `review` 形状：`{ queue:string[], index:number, correct:number, current:{ target:string, choices:string[] } }`

- [ ] **Step 1: 写失败的状态机测试**

`tests/state.test.js`：

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createGame,
  collectWord,
  finishNaming,
  answerReview,
  resetGame,
  buildReviewQueue,
} from '../src/state.js';

const words = ['airplane', 'helicopter', 'suitcase', 'truck', 'bus', 'tower']
  .map(id => ({ id, en: id, zh: id }));

function readyReview(rng = () => 0.5) {
  const state = createGame(words);
  for (const word of words) {
    collectWord(state, word.id);
    finishNaming(state, rng);
  }
  return state;
}

test('初始进入 explore', () => {
  const state = createGame(words);
  assert.equal(state.phase, 'explore');
  assert.equal(state.collected.size, 0);
});

test('收集一个词进入 naming', () => {
  const state = createGame(words);
  assert.deepEqual(collectWord(state, 'airplane'), { ok: true });
  assert.equal(state.phase, 'naming');
  assert.equal(state.activeWordId, 'airplane');
  assert.ok(state.collected.has('airplane'));
});

test('重复收集被拒绝', () => {
  const state = createGame(words);
  collectWord(state, 'airplane');
  finishNaming(state);
  assert.deepEqual(collectWord(state, 'airplane'), { ok: false, reason: 'collected' });
});

test('未收满时命名结束回到 explore', () => {
  const state = createGame(words);
  collectWord(state, 'airplane');
  assert.deepEqual(finishNaming(state), { ok: true, phase: 'explore' });
});

test('收满后进入 review，队列 3 题', () => {
  const state = readyReview();
  assert.equal(state.phase, 'review');
  assert.equal(state.review.queue.length, 3);
  assert.ok(state.review.current.target);
  assert.equal(state.review.current.choices.length, 3);
});

test('答错记录 misses 且不前进', () => {
  const state = readyReview();
  const target = state.review.current.target;
  const wrong = state.review.current.choices.find(id => id !== target);
  const before = state.review.index;
  const result = answerReview(state, wrong);
  assert.equal(result.correct, false);
  assert.equal(state.review.index, before);
  assert.equal(state.misses[target], 1);
});

test('答对前进，三题后进入 album', () => {
  const state = readyReview();
  for (let i = 0; i < 3; i += 1) {
    const result = answerReview(state, state.review.current.target);
    assert.equal(result.correct, true);
  }
  assert.equal(state.phase, 'album');
});

test('重置清空收集但保留 misses', () => {
  const state = readyReview();
  state.misses.bus = 2;
  resetGame(state);
  assert.equal(state.phase, 'explore');
  assert.equal(state.collected.size, 0);
  assert.equal(state.misses.bus, 2);
});

test('review 队列优先错词', () => {
  const queue = buildReviewQueue(words, { tower: 5, bus: 2 }, () => 0.5);
  assert.equal(queue[0], 'tower');
  assert.equal(queue[1], 'bus');
  assert.equal(queue.length, 3);
});

test('已收满的存档恢复后进入 review', () => {
  const state = createGame(words, { collected: words.map(w => w.id), misses: {} });
  assert.equal(state.phase, 'review');
  assert.ok(state.review.current.target);
});
```

- [ ] **Step 2: 运行测试，确认失败**

Run: `node --test tests/state.test.js`
Expected: FAIL，`Cannot find module '../src/state.js'`。

- [ ] **Step 3: 实现 `src/state.js`**

```js
export function shuffle(list, rng = Math.random) {
  const array = [...list];
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export function buildReviewQueue(words, misses = {}, rng = Math.random) {
  return shuffle(words, rng)
    .map(word => ({ id: word.id, miss: misses[word.id] ?? 0 }))
    .sort((a, b) => b.miss - a.miss)
    .slice(0, 3)
    .map(item => item.id);
}

function nextQuestion(state, rng = Math.random) {
  const target = state.review.queue[state.review.index];
  const others = shuffle(
    state.words.filter(word => word.id !== target).map(word => word.id),
    rng,
  ).slice(0, 2);
  state.review.current = {
    target,
    choices: shuffle([target, ...others], rng),
  };
}

function startReview(state, rng = Math.random) {
  state.phase = 'review';
  state.review = {
    queue: buildReviewQueue(state.words, state.misses, rng),
    index: 0,
    correct: 0,
    current: null,
  };
  nextQuestion(state, rng);
}

export function createGame(words, saved = null) {
  const known = new Set(words.map(word => word.id));
  const collected = new Set((saved?.collected ?? []).filter(id => known.has(id)));
  const state = {
    words: words.map(word => ({ ...word })),
    collected,
    misses: { ...(saved?.misses ?? {}) },
    attempts: saved?.attempts ?? 0,
    phase: 'explore',
    activeWordId: null,
    review: null,
  };
  if (collected.size === state.words.length) startReview(state);
  return state;
}

export function collectWord(state, wordId) {
  if (state.phase !== 'explore') return { ok: false, reason: 'phase' };
  if (!state.words.some(word => word.id === wordId)) return { ok: false, reason: 'unknown' };
  if (state.collected.has(wordId)) return { ok: false, reason: 'collected' };
  state.collected.add(wordId);
  state.phase = 'naming';
  state.activeWordId = wordId;
  state.attempts += 1;
  return { ok: true };
}

export function finishNaming(state, rng = Math.random) {
  if (state.phase !== 'naming') return { ok: false, reason: 'phase' };
  state.activeWordId = null;
  if (state.collected.size === state.words.length) {
    startReview(state, rng);
  } else {
    state.phase = 'explore';
  }
  return { ok: true, phase: state.phase };
}

export function answerReview(state, choiceId) {
  if (state.phase !== 'review' || !state.review?.current) {
    return { ok: false, reason: 'phase' };
  }
  const { target } = state.review.current;
  if (choiceId !== target) {
    state.misses[target] = (state.misses[target] ?? 0) + 1;
    return { ok: true, correct: false, target };
  }
  state.review.correct += 1;
  state.review.index += 1;
  if (state.review.index >= state.review.queue.length) {
    state.phase = 'album';
    return { ok: true, correct: true, done: true, target };
  }
  nextQuestion(state);
  return { ok: true, correct: true, done: false, target: state.review.current.target };
}

export function resetGame(state) {
  state.collected.clear();
  state.phase = 'explore';
  state.activeWordId = null;
  state.review = null;
  state.attempts = 0;
  return state;
}
```

- [ ] **Step 4: 运行测试，确认通过**

Run: `node --test tests/state.test.js`
Expected: PASS 10 项。

- [ ] **Step 5: 提交**

```bash
git add src/state.js tests/state.test.js
git commit -m "feat: 摘词流程纯状态机" -m "Co-Authored-By: Claude Code <deepseek-flash>"
```

---

## Task 5: 场景、底框与覆盖层渲染

**Files:**
- Create: `src/ui.js`
- Create: `src/audio.js`（占位）
- Create: `src/drag.js`（占位）
- Modify: `src/main.js`
- Modify: `src/styles.css`
- Create: `tests/harness.mjs`
- Create: `tests/render-smoke.mjs`

**Interfaces:**
- Produces: `createUI(root, data, game, handlers)` 返回 `{ stage, hotspotLayer, holeLayer, stickerLayer, overlay, hotspots, slots, updateHud, markCollected, showWordCard, clearOverlay, showReview, shakeChoice, showAlbum, renderAll }`
- Produces: `withApp(fn)`，启动临时服务与 headless Chromium，把页面交给 `fn(page)`。
- 占位 `audio.js` 导出 `preload(words)` 与 `playWord(id)`，均为空函数。
- 占位 `drag.js` 导出 `attachDrag(options)`，为空函数。

- [ ] **Step 1: 写渲染冒烟测试与 harness**

`tests/harness.mjs`：

```js
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from '/Users/baoxiehao/Workspace/Creation/cat-chores/node_modules/playwright/index.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

function waitForServer(server) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('server timeout')), 8000);
    server.stdout.on('data', chunk => {
      const match = String(chunk).match(/ready (http:\/\/\S+)/);
      if (match) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    });
    server.stderr.on('data', chunk => process.stderr.write(chunk));
    server.on('exit', code => {
      if (code !== 0) {
        clearTimeout(timer);
        reject(new Error(`server exited ${code}`));
      }
    });
  });
}

export async function withApp(fn) {
  const server = spawn(process.execPath, ['serve.mjs', '0'], { cwd: ROOT });
  const url = await waitForServer(server);
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-proxy-server', '--autoplay-policy=no-user-gesture-required'],
  });
  const page = await browser.newPage({ viewport: { width: 900, height: 1200 } });
  try {
    await page.goto(`${url}/?debug=1`);
    await page.waitForSelector('.stage');
    await fn(page, url);
  } finally {
    await browser.close();
    server.kill('SIGTERM');
  }
}

export async function drag(page, wordId, slotWordId) {
  const hotspot = page.locator(`.hotspot[data-word="${wordId}"]`).first();
  const slot = page.locator(`.slot[data-word="${slotWordId}"]`).first();
  const from = await hotspot.boundingBox();
  const to = await slot.boundingBox();
  if (!from || !to) throw new Error(`missing drag target ${wordId} -> ${slotWordId}`);
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 8 });
  await page.mouse.up();
}
```

`tests/render-smoke.mjs`：

```js
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { withApp } from './harness.mjs';

mkdirSync('artifacts', { recursive: true });

await withApp(async page => {
  assert.equal(await page.locator('.slot').count(), 6, '应有 6 个底框');
  const hotspots = await page.locator('.hotspot').count();
  assert.ok(hotspots >= 18, `热点数量应 >= 18，实际 ${hotspots}`);
  const loaded = await page.locator('.scene').evaluate(img => img.complete && img.naturalWidth > 0);
  assert.ok(loaded, '场景图应加载成功');
  assert.match(await page.locator('.counter').textContent(), /0\s*\/\s*6/);
  await page.screenshot({ path: 'artifacts/render.png', fullPage: true });
  console.log(`render-smoke OK ${hotspots} hotspots`);
});
```

- [ ] **Step 2: 运行测试，确认失败**

Run: `node tests/render-smoke.mjs`
Expected: FAIL，页面没有 `.stage`。

- [ ] **Step 3: 实现 `src/ui.js`**

```js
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
```

占位 `src/audio.js`：

```js
export function preload() {}
export function playWord() {}
```

占位 `src/drag.js`：

```js
export function attachDrag() {}
```

- [ ] **Step 4: 实现 `src/styles.css`**

```css
:root {
  --paper: #fbf6ea;
  --ink: #2f2a24;
  --line: #d9cfbc;
  --accent: #ff7a59;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  background: #cfe9c8;
  color: var(--ink);
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Arial Rounded MT Bold", sans-serif;
}

.game {
  width: min(96vw, 760px);
  margin: 16px auto 40px;
}

.hud {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 4px;
  font-weight: 700;
}

.reset {
  border: 0;
  border-radius: 999px;
  padding: 8px 16px;
  background: #fff;
  color: var(--ink);
  font: inherit;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.stage {
  position: relative;
  width: 100%;
  aspect-ratio: var(--w) / var(--h);
  overflow: hidden;
  border-radius: 24px;
  background: #fff;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  touch-action: none;
}

.scene {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
  -webkit-user-drag: none;
}

.hotspots,
.holes,
.sticker-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.hotspot {
  position: absolute;
  padding: 0;
  border: 0;
  border-radius: 12px;
  background: transparent;
  pointer-events: auto;
  cursor: grab;
  touch-action: none;
}

.hotspot:disabled { pointer-events: none; }
.hotspot.spent { opacity: 0.25; }

.debug .hotspot {
  outline: 2px dashed #ff2d55;
  background: rgba(255, 45, 85, 0.08);
}

.hole {
  position: absolute;
  object-fit: contain;
  filter: brightness(0) opacity(0.22);
  pointer-events: none;
}

.drag-sticker {
  position: fixed;
  left: 0;
  top: 0;
  width: clamp(64px, 12vw, 120px);
  z-index: 50;
  pointer-events: none;
  transform-origin: center;
  filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.28));
  will-change: transform;
}

.slots {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
  margin-top: 12px;
}

.slot {
  position: relative;
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  border: 2px dashed var(--line);
  border-radius: 16px;
  background: var(--paper);
  cursor: pointer;
}

.slot img {
  width: 78%;
  height: 78%;
  object-fit: contain;
  filter: brightness(0) opacity(0.32);
  transition: filter 180ms ease;
}

.slot.filled {
  border-style: solid;
  border-color: #9fbf8f;
}

.slot.filled img { filter: none; }

.shake { animation: shake 300ms ease; }

@keyframes shake {
  25% { transform: translateX(-4px); }
  75% { transform: translateX(4px); }
}

.overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(30, 25, 20, 0.35);
}

.overlay[hidden] { display: none; }

.word-card,
.review,
.album {
  width: min(92vw, 440px);
  padding: 24px;
  border-radius: 28px;
  background: var(--paper);
  text-align: center;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
}

.word-card img {
  width: 120px;
  height: 120px;
  object-fit: contain;
}

.word-en {
  margin: 8px 0 0;
  font-size: clamp(32px, 7vw, 52px);
  font-weight: 800;
}

.word-zh {
  margin: 4px 0 18px;
  font-size: 20px;
  opacity: 0.7;
}

.word-actions,
.choices {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.word-actions button,
.review .replay,
.again {
  border: 0;
  border-radius: 999px;
  padding: 12px 22px;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.word-actions .replay,
.review .replay {
  background: #efe5d2;
  color: var(--ink);
}

.word-actions .done,
.again {
  background: var(--accent);
  color: #fff;
}

.review-title {
  margin: 0 0 4px;
  font-size: 24px;
  font-weight: 800;
}

.review-progress {
  margin: 0 0 12px;
  opacity: 0.6;
}

.review .choices { margin-top: 18px; }

.choice {
  width: 96px;
  height: 96px;
  display: grid;
  place-items: center;
  border: 2px solid var(--line);
  border-radius: 18px;
  background: #fff;
  cursor: pointer;
}

.choice img {
  width: 76%;
  height: 76%;
  object-fit: contain;
}

.album-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin: 18px 0;
}

.album-card {
  display: grid;
  gap: 4px;
  justify-items: center;
  padding: 10px 6px;
  border: 2px solid var(--line);
  border-radius: 18px;
  background: #fff;
  font: inherit;
  cursor: pointer;
}

.album-card img {
  width: 64px;
  height: 64px;
  object-fit: contain;
}

.album-card span { font-weight: 800; }
.album-card small { opacity: 0.6; }

@media (max-width: 560px) {
  .slots { gap: 5px; }
  .choice { width: 76px; height: 76px; }
}
```

- [ ] **Step 5: 实现启动接线 `src/main.js`**

```js
import { createGame } from './state.js';
import { createUI } from './ui.js';
import { attachDrag } from './drag.js';
import { preload } from './audio.js';

const debug = new URLSearchParams(location.search).has('debug');
const data = await fetch('./data/scene-airport.json').then(response => response.json());
const game = createGame(data.words);

preload(data.words);

const ui = createUI(document.querySelector('#app'), data, game, {
  onDone: () => {},
  onChoice: () => {},
  onReset: () => {},
});

attachDrag({ ui, game, onCollect: () => {}, onWrong: () => {} });

document.body.classList.toggle('debug', debug);
if (debug) window.__sceneWords = { game, data };
```

- [ ] **Step 6: 运行渲染冒烟**

Run: `node tests/render-smoke.mjs`
Expected: `render-smoke OK 20 hotspots`，并生成 `artifacts/render.png`。用 Read 工具目检截图：场景完整、底部 6 个剪影框、调试模式下热点框位置正确。

- [ ] **Step 7: 提交**

```bash
git add src/ui.js src/audio.js src/drag.js src/main.js src/styles.css tests/harness.mjs tests/render-smoke.mjs
git commit -m "feat: 场景与底框渲染" -m "Co-Authored-By: Claude Code <deepseek-flash>"
```

---

## Task 6: 摘取与拖放

**Files:**
- Modify: `src/drag.js`
- Modify: `src/main.js`
- Create: `tests/drag-smoke.mjs`

**Interfaces:**
- Produces: `attachDrag({ ui, game, onCollect(wordId, hotspot), onWrong(wordId, slot|null) })`
- 行为：按下热点生成跟手贴纸与原位空洞；松手命中正确底框调用 `onCollect` 并保留空洞；命中错误底框或空白调用 `onWrong`，贴纸与空洞移除，错误框轻晃。

- [ ] **Step 1: 写拖放冒烟测试**

`tests/drag-smoke.mjs`：

```js
import assert from 'node:assert/strict';
import { withApp, drag } from './harness.mjs';

await withApp(async page => {
  await drag(page, 'airplane', 'helicopter');
  assert.equal(await page.locator('.slot.filled').count(), 0, '放错不应填充');
  assert.equal(await page.locator('.hole').count(), 0, '放错应移除空洞');

  await drag(page, 'airplane', 'airplane');
  assert.equal(await page.locator('.slot.filled[data-word="airplane"]').count(), 1, '放对应填充');
  assert.equal(await page.locator('.hole').count(), 1, '放对应保留空洞');
  const remaining = await page.locator('.hotspot[data-word="airplane"]:not(:disabled)').count();
  assert.equal(remaining, 0, '同类热点应全部禁用');
  console.log('drag-smoke OK');
});
```

- [ ] **Step 2: 运行测试，确认失败**

Run: `node tests/drag-smoke.mjs`
Expected: FAIL，放对后底框没有 `.filled`。

- [ ] **Step 3: 实现 `src/drag.js`**

```js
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
```

- [ ] **Step 4: 接线 `src/main.js`**

把 `import { createGame }` 改为同时引入 `collectWord`：

```js
import { createGame, collectWord } from './state.js';
```

把 `attachDrag` 调用替换为：

```js
attachDrag({
  ui,
  game,
  onCollect: wordId => {
    const result = collectWord(game, wordId);
    if (!result.ok) return;
    ui.markCollected(wordId);
  },
  onWrong: () => {},
});
```

- [ ] **Step 5: 运行拖放冒烟**

Run: `node tests/drag-smoke.mjs`
Expected: `drag-smoke OK`。

- [ ] **Step 6: 提交**

```bash
git add src/drag.js src/main.js tests/drag-smoke.mjs
git commit -m "feat: 物件摘取与拖放判定" -m "Co-Authored-By: Claude Code <deepseek-flash>"
```

---

## Task 7: 命名闭环与音频

**Files:**
- Modify: `src/audio.js`
- Modify: `src/main.js`
- Create: `tests/naming-smoke.mjs`

**Interfaces:**
- Produces: `preload(words: Array<{id,audio}>)`
- Produces: `playWord(id: string)`
- 行为：放对后显示词卡（贴纸 + 英文 + 中文），自动朗读一次；「再听一次」重播；「我读好了」关闭词卡；收满 6 词后进入 review。

- [ ] **Step 1: 写命名闭环冒烟测试**

`tests/naming-smoke.mjs`：

```js
import assert from 'node:assert/strict';
import { withApp, drag } from './harness.mjs';

await withApp(async page => {
  await drag(page, 'airplane', 'airplane');
  const card = page.locator('.word-card');
  await card.waitFor();
  assert.match(await card.locator('.word-en').textContent(), /airplane/);
  assert.match(await card.locator('.word-zh').textContent(), /飞机/);

  await card.locator('.replay').click();
  await card.locator('.done').click();
  assert.equal(await page.locator('.word-card').count(), 0, '词卡应关闭');
  assert.match(await page.locator('.counter').textContent(), /1\s*\/\s*6/);
  console.log('naming-smoke OK');
});
```

- [ ] **Step 2: 运行测试，确认失败**

Run: `node tests/naming-smoke.mjs`
Expected: FAIL，`.word-card` 不出现。

- [ ] **Step 3: 实现 `src/audio.js`**

```js
const cache = new Map();

export function preload(words) {
  for (const word of words) {
    const audio = new Audio(word.audio);
    audio.preload = 'auto';
    cache.set(word.id, audio);
  }
}

export function playWord(id) {
  const audio = cache.get(id);
  if (!audio) return;
  try {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  } catch {
    // 首次手势前或资源未就绪时静默失败
  }
}
```

- [ ] **Step 4: 接线 `src/main.js`**

补上 `finishNaming` 引入：

```js
import { createGame, collectWord, finishNaming } from './state.js';
```

把 `onDone` 从空函数替换为：

```js
onDone: () => {
  const result = finishNaming(game);
  ui.clearOverlay();
  ui.updateHud();
  if (result.phase === 'review') ui.showReview(game);
},
```

把 `onCollect` 替换为：

```js
onCollect: wordId => {
  const result = collectWord(game, wordId);
  if (!result.ok) return;
  ui.markCollected(wordId);
  ui.showWordCard(wordId);
},
```

- [ ] **Step 5: 运行命名冒烟**

Run: `node tests/naming-smoke.mjs`
Expected: `naming-smoke OK`。

- [ ] **Step 6: 提交**

```bash
git add src/audio.js src/main.js tests/naming-smoke.mjs
git commit -m "feat: 词卡命名闭环与读音" -m "Co-Authored-By: Claude Code <deepseek-flash>"
```

---

## Task 8: 听音找物、词卡相册与进度持久化

**Files:**
- Modify: `src/main.js`
- Create: `tests/flow-smoke.mjs`

**Interfaces:**
- 行为：6 词收满后进入 3 题听音找物；答错轻晃并重播，答对进入下一题；三题完成进入相册；相册词卡可点读；「再玩一次」清空收集但保留错词统计。
- localStorage key：`scene_words_v1`，写入 `{ sceneId, collected, misses, attempts, completedAt }`。

- [ ] **Step 1: 写完整通关冒烟测试**

`tests/flow-smoke.mjs`：

```js
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { withApp, drag } from './harness.mjs';

mkdirSync('artifacts', { recursive: true });

const words = ['airplane', 'helicopter', 'suitcase', 'truck', 'bus', 'tower'];

await withApp(async page => {
  for (const word of words) {
    await drag(page, word, word);
    await page.locator('.word-card .done').click();
    await page.locator('.word-card').waitFor({ state: 'detached' });
  }

  await page.locator('.review').waitFor();
  for (let i = 0; i < 3; i += 1) {
    const target = await page.evaluate(() => window.__sceneWords.game.review.current.target);
    await page.locator(`.choice[data-word="${target}"]`).click();
    await page.waitForTimeout(420);
  }

  await page.locator('.album').waitFor();
  assert.equal(await page.locator('.album-card').count(), 6);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('scene_words_v1')));
  assert.equal(saved.collected.length, 6);
  assert.ok(saved.completedAt);
  await page.screenshot({ path: 'artifacts/album.png', fullPage: true });

  await page.locator('.again').click();
  assert.equal(await page.locator('.counter').textContent(), '0 / 6');
  console.log('flow-smoke OK');
});
```

- [ ] **Step 2: 运行测试，确认失败**

Run: `node tests/flow-smoke.mjs`
Expected: FAIL，review 或 album 不出现。

- [ ] **Step 3: 实现持久化与 review 接线**

把 `src/main.js` 整体替换为：

```js
import {
  createGame,
  collectWord,
  finishNaming,
  answerReview,
  resetGame,
} from './state.js';
import { createUI } from './ui.js';
import { attachDrag } from './drag.js';
import { preload, playWord } from './audio.js';

const KEY = 'scene_words_v1';
const debug = new URLSearchParams(location.search).has('debug');
const data = await fetch('./data/scene-airport.json').then(response => response.json());
const game = createGame(data.words, loadSaved());
let reviewLock = false;

preload(data.words);

const ui = createUI(document.querySelector('#app'), data, game, {
  onDone: () => {
    const result = finishNaming(game);
    ui.clearOverlay();
    ui.updateHud();
    save();
    if (result.phase === 'review') ui.showReview(game);
  },
  onChoice: wordId => {
    if (reviewLock) return;
    reviewLock = true;
    const result = answerReview(game, wordId);
    if (!result.correct) {
      ui.shakeChoice(wordId);
      playWord(game.review.current.target);
      setTimeout(() => { reviewLock = false; }, 350);
      return;
    }
    setTimeout(() => {
      reviewLock = false;
      if (result.done) {
        ui.showAlbum(game);
        save();
      } else {
        ui.showReview(game);
      }
    }, 350);
  },
  onReset: () => {
    resetGame(game);
    localStorage.removeItem(KEY);
    ui.renderAll();
    save();
  },
});

attachDrag({
  ui,
  game,
  onCollect: wordId => {
    const result = collectWord(game, wordId);
    if (!result.ok) return;
    ui.markCollected(wordId);
    ui.showWordCard(wordId);
    save();
  },
  onWrong: () => {},
});

if (game.phase === 'review') ui.showReview(game);

document.body.classList.toggle('debug', debug);
if (debug) window.__sceneWords = { game, data };

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null');
  } catch {
    return null;
  }
}

function save() {
  localStorage.setItem(KEY, JSON.stringify({
    sceneId: data.id,
    collected: [...game.collected],
    misses: game.misses,
    attempts: game.attempts,
    completedAt: game.phase === 'album' ? Date.now() : null,
  }));
}
```

- [ ] **Step 4: 运行完整通关冒烟**

Run: `node tests/flow-smoke.mjs`
Expected: `flow-smoke OK`，生成 `artifacts/album.png`。用 Read 工具目检相册截图：6 张词卡完整、英文与中文对应正确。

- [ ] **Step 5: 提交**

```bash
git add src/main.js tests/flow-smoke.mjs
git commit -m "feat: 听音找物、词卡相册与本地进度" -m "Co-Authored-By: Claude Code <deepseek-flash>"
```

---

## Task 9: 验收、README 与试玩记录模板

**Files:**
- Create: `README.md`
- Create: `docs/kid-test-template.md`

**Interfaces:**
- 无新代码接口；产出可执行的验收清单与试玩记录模板。

- [ ] **Step 1: 写 `README.md`**

````markdown
# 场景摘词 Scene Words

在机场场景里把物件摘成贴纸、放回底部剪影框；放对后出现英文单词与读音，最后用 3 题听音找物收束。面向 7-8 岁孩子，家长旁看，桌面浏览器优先。

## 运行

```bash
npm run serve          # 默认 8930，打印实际地址
npm run check          # 校验素材与场景数据
npm test               # 状态机、Range、数据校验单测
node tests/render-smoke.mjs
node tests/drag-smoke.mjs
node tests/naming-smoke.mjs
node tests/flow-smoke.mjs
```

打开 `http://127.0.0.1:<port>/?debug=1` 可看到全部热点框，并把状态挂到 `window.__sceneWords` 供调试。

## 素材

- 场景与贴纸由 `tools/prepare_assets.py` 从 `assets/source/reference.jpg` 生成。
- 读音从同级 `word-beat` 仓库的音节片段索引切出并拼接。
- 参考图仅限私人演示；发布前必须重绘场景并重标 `tools/hotspots.json`。

## 第一版边界

只做 1 张机场图、6 个词、剪影配对、命名闭环、3 题听音找物、相册与本地进度。例句、例句场景图、多场景、语音识别、间隔重复均不在第一版。
````

- [ ] **Step 2: 写试玩记录模板**

`docs/kid-test-template.md`：

```markdown
# 场景摘词试玩记录

- 日期：
- 孩子年龄：
- 设备与浏览器：
- 是否首次接触：

## 观察

| 指标 | 记录 |
|---|---|
| 首次完成时间 | |
| 家长提示次数 | |
| 放错框次数 | |
| 找不到物件次数 | |
| 跳过词卡次数 | |
| 结束后主动说出的词 | |
| 是否主动再玩 | |

## 错误与卡点

- 

## 结论

- 三条成功判定（3 分钟独立完成 / 说出 ≥3 个词 / 主动再玩）：
- 下一步：进入 C（例句） / 先改机制 / 停止
```

- [ ] **Step 3: 跑完整验收**

Run:
```bash
node tools/check_assets.mjs
npm test
node tests/render-smoke.mjs
node tests/drag-smoke.mjs
node tests/naming-smoke.mjs
node tests/flow-smoke.mjs
```
Expected: 全部通过；`artifacts/render.png` 与 `artifacts/album.png` 存在。

- [ ] **Step 4: 手动验收清单**

在浏览器打开 `?debug=1`，逐条确认：

- 6 个底框剪影与场景物件一一对应。
- 每个词至少有一个热点可拖；同类其余热点在收集后变灰。
- 放错只回弹与轻晃，无红叉、无扣分。
- 放对后词卡出现并自动朗读；「再听一次」可重播。
- 6 词收满后进入 3 题听音找物；答错可重试。
- 相册 6 张词卡可点读；「再玩一次」回到 0/6。
- 刷新页面后进度恢复；收满的存档直接进入 review。

- [ ] **Step 5: 提交**

```bash
git add README.md docs/kid-test-template.md
git commit -m "docs: 运行说明与试玩记录模板" -m "Co-Authored-By: Claude Code <deepseek-flash>"
```

---

## 自检记录

- **规格覆盖**：状态机、拖放、命名闭环、review、album、本地进度、素材管线、Range 服务、Playwright 冒烟、试玩模板均有对应任务。
- **非目标**：例句、例句图、多场景、语音识别、间隔重复未进入任务。
- **类型一致性**：`createUI` 返回的 `showReview(game)` / `showAlbum(game)` 接收完整 state；`answerReview` 返回 `{ ok, correct, done, target }`；`finishNaming` 返回 `{ ok, phase }`。
- **已知风险**：贴纸去白底可能在个别图标上残留白边，Task 2 有目检与容差调整步骤；`helicopter` 拼接听感需人工抽听。
