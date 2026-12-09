# 单词贴贴 Word Peel

> Peel. Stick. Remember. 撕下 · 贴上 · 记住

在场景里把物件撕成贴纸、贴回底部剪影框；放对后出现英文单词与读音，最后用 3 题听音找物收束。面向 7-8 岁孩子，家长旁看，桌面浏览器优先。

内置 **19 个 L1 场景**（教室、校园、家庭、身体、职业、动物园、水果店、厨房、中餐、西餐厅、家居、服装店、商店、公园、大自然、小镇街道、农场、天气、季节）。标题下方是横向滑动的场景栏，点击即切换；进度按场景分别保存在 `localStorage`。

## 运行

```bash
npm run serve          # 默认 8930，打印实际地址
npm run check          # 校验全部场景的数据与素材文件
npm run audio          # 批量生成中英读音（需本机 qwen-tts daemon）
npm test               # 状态机、Range、场景数据单测
node tests/render-smoke.mjs
node tests/drag-smoke.mjs
node tests/naming-smoke.mjs
node tests/flow-smoke.mjs
node tests/restore-smoke.mjs
node tests/audio-smoke.mjs
```

打开 `http://127.0.0.1:<port>/?debug=1` 可看到全部热点框，并把状态挂到 `window.__sceneWords` 供调试。`?scene=<id>` 可直接指定场景（例如 `?scene=campus`）；旧机场关卡仍可通过 `?scene=scene-airport` 访问。

## 素材

- 19 个 L1 场景由 `tools/scene-kit/` 的场景编译器生成：`node tools/scene-kit/build.mjs` 产出 `assets/scenes/*.svg`、`assets/stickers-l1/*.svg`、`data/scene-*.json` 与 `data/scenes.json`。
- 读音由本机 qwen-tts 生成：英文 `assets/audio-l1/<word>.mp3`、中文 `assets/audio-l1/<word>-zh.mp3`。
- 旧机场关卡仍使用 `tools/prepare_assets.py` 生成的位图场景与切图音频。

## 第一版边界

19 个场景各 6-8 个词、剪影配对、命名闭环、3 题听音找物、相册与按场景保存的本地进度。例句、例句场景图、语音识别、间隔重复仍不在第一版。
