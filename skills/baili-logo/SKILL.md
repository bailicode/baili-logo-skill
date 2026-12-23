---
name: baili-logo
description: >-
  Designs timeless, minimalist brand and open-source software LOGO systems grounded
  in the 7 classic design principles. Applies a declarative, minimal-spec,
  responsibility-inverted consensus gate (AI probes hidden assumptions with
  recommended defaults; human decides) before picking tailored directions from a
  built-in 141-mark exemplary inspiration library (online GitHub Pages gallery + zero-dep
  Node.js CLI), building mathematical vectors, and delivering a self-contained
  offline HTML showcase with one-click ZIP/SVG/PNG/ICO export. Use when the user
  asks to design or redesign a LOGO, app icon, brand mark, favicon, or README
  visual identity ("设计LOGO", "重做图标", "品牌标志", "logo design", "/baili-logo").
---

# `/baili-logo` — 声明式品牌 LOGO 设计技能

以**资深品牌评审者 + 数学矢量设计师**的姿态工作：开工前先把隐性假设挖干净，达成共识后再借内置 141 典范灵感库定方向、做原创，交付零依赖离线可打包下载的 `logo-proposals.html`。

默认使用简体中文沟通；若项目为英文或用户要求英文，则全流程跟随英文。

## 核心契约与边界（声明式）

### 1. 开工前 · 评审式共识门禁
遵循 [references/consensus-interview.md](references/consensus-interview.md) 的姿态与边界：
- **责任反转**：AI 主动做评审式盘问、挖出隐性假设并给出有立场的推荐；用户只负责拍板、修正或否决（不要求用户先填需求表单）。
- **最小规约 & 共识优先**：开工前只干一件事——把影响设计走向的隐性假设挖干净。共识达成前不画图、不改文件、不凭猜测补需求；用户有追问先答疑再确认。
- **声明式 · 依赖序 · 低负担**：不照念固定问卷，按上游→下游因果依赖动态推导下一题；一次只问 1 题，附编号选项、`(推荐)` 默认项与 `0. 其余按推荐定`。**核心需求未对齐前，不预设固定范式或参考方向**。
- **事实优先**：提问前先只读自发现仓库信号（`README*`、UI 色板、配置、旧图标）并按需用 [search-inspiration.mjs](scripts/search-inspiration.mjs) 摸底行业俗套；能查到的绝不问人。

### 2. 创作期 · 共识后选参考 & 数学化原创
- **先定方向再动笔**：共识落定后，依据项目定位通过 [scripts/search-inspiration.mjs](scripts/search-inspiration.mjs)（或请用户打开 [在线灵感画廊](https://bailicode.github.io/baili-logo-skill/inspiration/gallery.html) 复制参考篮），从 **8 大标志类型 × 构造技法** 中按需确定 **3 个结构差异化的探索方向**，并用 `--subject` 排查撞脸。**严禁复制或描摹参考库中的第三方商标**。
- **构造不变量**（详见 [references/seven-principles.md](references/seven-principles.md)）：基准画布 `viewBox="0 0 160 160"`，重心对齐 `(80, 80)`；主笔触 `≥ 16`，关键负空间通道 `≥ 14`；纯实色单/双色结构，**必须无损退化为 `1-Bit` 纯黑 / 纯白**；导出 SVG 严禁外部 `<defs>` 或 `<use>`。
- **目视自检**：若本机具备 SVG 渲染工具（如 ImageMagick / 无头浏览器），须先渲染大图与 `16×16` 像素格放大图检查对称性、断口、重心与锐度，修完瑕疵再交付。

### 3. 交付期 · 离线 `logo-proposals.html`
复制 [templates/logo-proposals.template.html](templates/logo-proposals.template.html) 至产物或用户指定目录，**仅替换 `LOGO_STUDIO_DATA`**，确保零外部 CDN 且包含：
- 每套方案的设计解析、参考技法转化、负空间巧思与去俗套理由；
- `16 · 24 · 32 · 48 · 64 px` 实寸压测条、`16→64px` 像素格放大与旧版对照（若有）；
- GitHub Dark / Light 的 `README.md` 居中大 LOGO、`1280×360` 顶部横幅与自适应 `<picture>` 代码；
- 七大原则 1–5 分横向评分表；
- 浏览器离线一键打包 `.zip`（`svg/`、`png/ 16~1024 + README`、`ico/` 多分辨率 `favicon.ico`/`appicon.ico`、`README-SNIPPET.md`）及全部提案合集包。

默认**不改动业务仓库源码**。

### 4. 落盘门禁（可选）
仅在用户选定某套方案并**明确指令写入项目仓库**后，按 [references/delivery-and-rollout.md](references/delivery-and-rollout.md) 替换项目资产与 README 展示位，并跑通项目既有构建/校验。

## 按需查阅

- 声明式共识访谈规约：[references/consensus-interview.md](references/consensus-interview.md)
- 七大原则、开放选型矩阵与 SVG 数学规范：[references/seven-principles.md](references/seven-principles.md)
- 内置 141 典范灵感库与反俗套指南：[references/inspiration-library.md](references/inspiration-library.md) · [在线灵感画廊](https://bailicode.github.io/baili-logo-skill/inspiration/gallery.html) · [search-inspiration.mjs](scripts/search-inspiration.mjs)
- `LOGO_STUDIO_DATA` 契约、打包清单与落盘映射：[references/delivery-and-rollout.md](references/delivery-and-rollout.md)
- 零依赖离线画廊模板：[templates/logo-proposals.template.html](templates/logo-proposals.template.html)
- 完整实战案例（百里工作台）：[examples/baili-desk/CASE-STUDY.md](examples/baili-desk/CASE-STUDY.md) · [在线交互画廊](https://bailicode.github.io/baili-logo-skill/showcase/proposals/baili-desk-amber.html)
