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
