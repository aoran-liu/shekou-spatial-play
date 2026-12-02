# 蛇口造城记 · 工业厂房字标

- `shekou-factory-wordmark.png`：横版完整字标，黑色透明底。
- `shekou-factory-compact.png`：两行紧凑字标，黑色透明底。
- `shekou-factory-wordmark-white.png`：横版完整字标，白色透明底，2172 × 724。
- `shekou-factory-compact-white.png`：两行紧凑字标，白色透明底，1254 × 1254。

两个版本都以“蛇口造城记”字形为主。锯齿屋顶、厂房竖向构件与透视线融进笔画，不使用独立图标。黑白应用预览及下载见项目根目录 `brand-preview.html`。黑色原图由内置 imagegen 生成，提示词见 `factory-prompts.txt`。白色 PNG 从网页的 `brightness(0) invert(1)` 显示效果导出，保留原图尺寸及逐像素相同的透明度；仅可见颜色变为纯白。

之前的 `shekou-logo-black.png`、`shekou-symbol-black.png` 仍作为早期草稿保留，当前推荐使用工业厂房字标。

游戏页眉已通过 `assets/brand-header.css` 使用 `shekou-factory-compact.png`。原有左上角按钮保留点击说明和无障碍名称。图形在游戏内显示为白色，桌面尺寸 78 × 78，800px 以下视口为 64 × 64。
