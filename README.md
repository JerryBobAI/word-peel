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
node tests/restore-smoke.mjs
```

打开 `http://127.0.0.1:<port>/?debug=1` 可看到全部热点框，并把状态挂到 `window.__sceneWords` 供调试。

## 素材

- 场景与贴纸由 `tools/prepare_assets.py` 从 `assets/source/reference.jpg` 生成。
- 读音从同级 `word-beat` 仓库的音节片段索引切出并拼接。
- 参考图仅限私人演示；发布前必须重绘场景并重标 `tools/hotspots.json`。

## 第一版边界

只做 1 张机场图、6 个词、剪影配对、命名闭环、3 题听音找物、相册与本地进度。例句、例句场景图、多场景、语音识别、间隔重复均不在第一版。
