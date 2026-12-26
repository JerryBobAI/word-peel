# 单词贴贴 Word Peel

> Peel. Stick. Remember. 撕下 · 贴上 · 记住

在场景里把物件撕成贴纸、贴回底部剪影框；放对后出现英文单词与读音，最后用 3 题听音找物收束。面向 7-8 岁孩子，家长旁看，电脑和手机都能玩。

在线玩：[onemac.fun/study/word-peel/](https://onemac.fun/study/word-peel/) ｜ 档案页：[onemac.fun/works/word-peel/](https://onemac.fun/works/word-peel/) ｜ 作者：[Jerry 的一人公司](https://jerrybob.com)

![单词贴贴首页，教室里的物品与下方的贴纸轮廓](docs/screenshots/home.jpg)

<details>
<summary>在水果店里贴单词</summary>

![单词贴贴 · 水果店场景：底栏是待撕的贴纸，词卡显示刚贴上的单词](docs/screenshot.jpg)

</details>

Word Peel is a free browser word game for 7–8 year olds. Peel everyday objects off an illustrated scene, stick them into the matching cut-out, and the English word plus its pronunciation appear. 41 scenes and 476 words covering classroom, home, food, animals and space; works with mouse or touch, no signup, progress saved locally.

内置 **41 个 L1 场景、476 个词条（455 个去重单词）**，覆盖校园、家庭、衣食住行、职业、自然动物、运动音乐、太空与城市场所（邮局、医院、机场、餐厅）。标题下方是横向滑动的场景栏，点击即切换；进度按场景分别保存在 `localStorage`。

## 运行

```bash
npm run serve          # 默认 8930，打印实际地址
npm run check          # 校验全部场景的数据与素材文件
npm run audio:say      # 本机 say 增量生成中英读音（ONLY_MISSING=1）
npm run audio          # 批量生成中英读音（需本机 qwen-tts daemon）
npm test               # 状态机、Range、场景数据单测
node tests/render-smoke.mjs
node tests/drag-smoke.mjs
node tests/naming-smoke.mjs
node tests/flow-smoke.mjs
node tests/restore-smoke.mjs
node tests/audio-smoke.mjs
```

打开 `http://127.0.0.1:<port>/?debug=1` 可看到全部热点框，并把状态挂到 `window.__sceneWords` 供调试。`?scene=<id>` 可直接指定场景（例如 `?scene=campus`、`?scene=airport`）。

## 素材

- 41 个 L1 场景由 `tools/scene-kit/` 的场景编译器生成：`node tools/scene-kit/build.mjs` 产出 `assets/scenes/*.svg`、`assets/stickers-l1/*.svg`、`data/scene-*.json` 与 `data/scenes.json`。符号按 `symbols-batchN.mjs` 分批维护。
- 读音位于 `assets/audio-l1/<word>.mp3`（英文）与 `assets/audio-l1/<word>-zh.mp3`（中文）。
- `data/scene-airport-svg.json`、`scene-airport-vector.json`、`scene-kitchen-vector.json` 是早期实验数据，不参与注册表。

## 部署（onemac.fun）

源仓库是权威，one-mac 的 `public/study/word-peel/` 由其 `scripts/sync-sites.sh word-peel` 目录直同步（排除 `tools/`、`tests/`、`docs/`、`artifacts/` 与旧实验素材）。`assets/audio-l1/` 6.6MB 读音不进 one-mac git，线上由 worker 按 `R2_ROUTES` 从桶 `onemac-audio/word-peel/assets/audio-l1/` 兜底；更新读音后需：

```bash
npx wrangler r2 object put onemac-audio/word-peel/assets/audio-l1/<file> --remote
```

GitHub 仓库：[JerryBobAI/word-peel](https://github.com/JerryBobAI/word-peel)。

## 第一版边界

41 个场景各 6-12 个词、剪影配对、命名闭环、3 题听音找物、相册与按场景保存的本地进度。例句、例句场景图、语音识别、间隔重复仍不在第一版。
