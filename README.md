<div align="center">

<h1>baili-logo-skill</h1>

<p><strong>遵循经典七大设计原则的开源 LOGO 设计 Agent Skill</strong></p>
<p><strong>声明式 · 责任反转</strong>的评审式共识门禁 → 按需从 <strong>141 典范灵感库</strong> 定方向 → 数学化原创矢量 → 零依赖离线一键打包的 <code>logo-proposals.html</code></p>

<p>
  <strong>简体中文</strong> · <a href="./README.en.md">English</a> · <a href="https://bailicode.github.io/baili-logo-skill/">在线作品展馆</a> · <a href="https://bailicode.github.io/baili-logo-skill/inspiration/gallery.html">141 典范灵感画廊</a>
</p>

<p>
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-d97706?style=flat-square" /></a>
  <img alt="Skill Name" src="https://img.shields.io/badge/skill-baili--logo-111216?style=flat-square" />
  <img alt="Offline ZIP Export" src="https://img.shields.io/badge/export-SVG%20%7C%20PNG%2016~1024%20%7C%20ICO%20%7C%20README-2563eb?style=flat-square" />
  <img alt="Zero Dependencies" src="https://img.shields.io/badge/deps-zero%20external%20deps-15803d?style=flat-square" />
</p>

</div>

---

## 为什么做这个 Skill？

普通 AI 画 LOGO 常常直接甩一张花哨渐变 PNG：放到 `16×16` 托盘和 Favicon 里糊成灰团、没法退化成纯黑纯白单色、撞脸放大镜 / `</>` / 紫粉星芒模板，也没法直接拿到多分辨率 `.ico` 和 `README.md` 大图横幅。

`baili-logo` 把专业品牌工作室的方法论沉淀为**声明式、最小规约、责任反转**的协作契约：

1. **事实优先（只读自发现）**：先扫描仓库 `README`、UI 色板与旧图标，并按需统计行业俗套；能查到的事实绝不反问你。
2. **评审式共识门禁（责任反转）**：开工前只干一件事——把影响设计的隐性假设挖干净。AI 主动做评审式盘问并附 `(推荐)` 默认项，一次一题、按上游→下游依赖动态推导，**不照念固定问卷、不预设固定范式**，你只需确认、修正或否决。
3. **共识后按需选参考 & 数学化原创**：需求对齐后，再从内置 **141 份精选典范灵感库**（[在线画廊](https://bailicode.github.io/baili-logo-skill/inspiration/gallery.html) + Node.js CLI）按需确定 3 个结构差异化的「标志类型 × 构造技法」方向并排查撞脸，严格按 `160×160` 数学网格与 `1-Bit` 单色标准原创绘制。
4. **交付离线 `logo-proposals.html`**：双击本地浏览器即可打开，内置**为什么这样设计、16~64 关键尺度对比、16px 像素格放大、GitHub 暗/亮 `README.md` 大图与横幅预览、七大原则横向评分表、以及零依赖浏览器一键 ZIP 打包下载**。
5. **可选落盘门禁**：只有在你选定方案并明确确认后，才协助替换仓库里的 SVG / Favicon / AppIcon / 托盘图标与 README 展示位。

---

## 七大设计原则

| 原则 | 核心验证标准 |
| :--- | :--- |
| **1. 独特性** | 拒绝 `</>`、放大镜、齿轮、通用灯泡、常规渐变星芒等高频模板 |
| **2. 辨识度** | 缩小到 `16×16` 系统托盘 / Favicon 依然剪影清晰、不粘连 |
| **3. 延展性** | 暗底、亮底、1-Bit 纯黑、1-Bit 纯白、印刷/烫金全部成立 |
| **4. 记忆度** | 5 秒餐巾纸测试：看 5 秒后能大致默画出核心轮廓 |
| **5. 普适性** | 跨中 / 英 / 日语言与文化背景，不把多模块平台锁死在单一功能 |
| **6. 前瞻性** | 克制比例与瑞士网格，10 年后依然耐看不过时 |
| **7. 简洁性** | 零多余装饰笔触、零渐变依赖，拿掉任意一笔都损失识别 |

---

## 零填表开聊（责任反转 · 共识优先）

不需要先写一份完整设计需求书。直接唤起 Skill，由 Agent 先读仓库、再以评审者姿态逐个挖出隐性假设并给出推荐选项，你只需拍板或否决：

```text
/baili-logo 为当前项目设计 LOGO
```

若不在代码仓库内（空目录纯聊天），也可以一句话补充项目名和定位，其余同样交给 Agent 逐题盘问收敛。

---

## 一键安装

### 方式 1：通过 `npx skills` 安装

```bash
npx -y skills add bailicode/baili-logo-skill
```

### 方式 2：手动复制到通用 Skills 目录

```bash
git clone https://github.com/bailicode/baili-logo-skill.git
# 通用全局目录（兼容 Antigravity / Claude Code / Codex / Cursor 等）
cp -r baili-logo-skill/skills/baili-logo ~/.agents/skills/baili-logo
```

Windows PowerShell：

```powershell
git clone https://github.com/bailicode/baili-logo-skill.git
Copy-Item -Recurse -Force .\baili-logo-skill\skills\baili-logo "$HOME\.agents\skills\baili-logo"
```

---

## 浏览器一键打包下载清单（零依赖离线 ZIP）

打开生成的 `logo-proposals.html`，点击任意提案的 **「打包下载可用包 (.zip)」**，纯前端离线直接导出 **25 份可用资产**（无需 Node / Python / ImageMagick）：

```text
<slug>-<id>-logo-pack/
├── svg/
│   ├── logo-app-icon.svg          # 圆角深底 App 图标（160×160）
│   ├── logo-mark-dark.svg         # 透明底亮色标志（深底界面）
│   ├── logo-mark-light.svg        # 透明底深色标志（浅底界面）
│   ├── logo-mono-black.svg        # 1-Bit 纯黑单色标志
│   ├── logo-mono-white.svg        # 1-Bit 纯白反色标志
│   ├── logo-readme-hero.svg       # README 大图矢量（512×512）
│   ├── logo-wordmark-dark.svg     # 横向品牌组合深底版（640×160）
│   └── logo-wordmark-light.svg    # 横向品牌组合浅底版（640×160）
├── png/
│   ├── icon-16.png                # Favicon / 托盘超小尺寸
│   ├── icon-24.png                # 导航栏 / 工具栏图标
│   ├── icon-32.png                # 任务栏 / 浏览器标签
│   ├── icon-48.png                # 快捷方式 / 设置列表
│   ├── icon-64.png                # 桌面 / 关于页面图标
│   ├── icon-128.png               # 应用商店 / 文档预览
│   ├── icon-256.png               # 高分屏图标
│   ├── icon-512.png               # 高清头像 / 封面
│   ├── icon-1024.png              # 打包母版（Wails/Tauri/Electron）
│   ├── mark-64.png                # 透明无框标志 64×64
│   ├── mark-512.png               # 透明无框标志 512×512
│   ├── readme-logo-512.png        # README.md 居中大 LOGO 展示图
│   ├── readme-banner-dark.png     # GitHub Dark 顶部横幅（1280×360）
│   └── readme-banner-light.png    # GitHub Light 顶部横幅（1280×360）
├── ico/
│   ├── favicon.ico                # 多分辨率网页图标（16/24/32/48/64）
│   └── appicon.ico                # 多分辨率桌面图标（16/24/32/48/64/128/256）
└── README-SNIPPET.md              # GitHub 暗/亮自适应 <picture> 嵌入代码
```

---

## 内置 141 典范灵感库与检索工具

仓库内附带一份轻量（约 `0.5 MB`）精选典范灵感库，用于**在需求共识达成后**提供结构启发、行业俗套摸底与撞脸排查（所有标志仅作学习参考，严禁抄袭或描摹）：

- **在线双语画廊（托管于 `gh-pages` 分支）**：访问 [141 典范灵感画廊](https://bailicode.github.io/baili-logo-skill/inspiration/gallery.html)，支持按标志类型 / 构造技法 / 几何基底 / 行业 / 色系筛选、暗亮底板切换、`16px` 实寸角标，以及将心仪参考一键「复制参考方向给 AI」。
- **零依赖 Node.js 检索 CLI**：

```bash
# 查看全部分类维度、中文标签与数量
node skills/baili-logo/scripts/search-inspiration.mjs --list-values

# 摸底开发工具行业的视觉俗套（对比 1,432 样本全量基线）
node skills/baili-logo/scripts/search-inspiration.mjs --industry developer-tools --summary

# 按构造技法检索最凝练的典范参考
node skills/baili-logo/scripts/search-inspiration.mjs --technique negative-space --limit 8

# 可选：挂载本机更大规模的 schema 兼容全量库
node skills/baili-logo/scripts/search-inspiration.mjs --library /path/to/full-library --subject "rocket"
```

---

## 内置完整实战案例：百里工作台（`baili-desk`）

本仓库自带一份真实重构案例，可直接本地打开体验完整交互与一键打包下载：

- 案例复盘：[skills/baili-logo/examples/baili-desk/CASE-STUDY.md](./skills/baili-logo/examples/baili-desk/CASE-STUDY.md)
- 在线交互画廊：[百里工作台提案页（GitHub Pages）](https://bailicode.github.io/baili-logo-skill/showcase/proposals/baili-desk-amber.html) · [全部作品展馆](https://bailicode.github.io/baili-logo-skill/)

---

## 目录结构

```text
baili-logo-skill/
├── LICENSE
├── README.md
├── README.en.md
├── scripts/
│   └── validate.mjs                          # 零依赖校验脚本（前置检查、零 CDN、ZIP/ICO 实测）
└── skills/
    └── baili-logo/
        ├── SKILL.md                          # 主技能指令（< 100 行）
        ├── assets/
        │   └── inspiration/
        │       ├── svg/                      # 141 份精选典范参考 SVG（商标归原权利人）
        │       ├── catalog.json              # 结构化分类元数据
        │       ├── stats.json                # 1,432 样本全量行业分布基线
        │       └── NOTICE.md                 # 第三方商标参考免责声明
        ├── scripts/
        │   └── search-inspiration.mjs        # 零依赖 Node.js 灵感检索 CLI
        ├── references/
        │   ├── seven-principles.md           # 七大原则、开放选型矩阵与 SVG 数学规范
        │   ├── consensus-interview.md        # 声明式共识访谈规约（姿态、边界与假设空间）
        │   ├── inspiration-library.md        # 141 典范灵感库、反俗套洞察与技法索引
        │   └── delivery-and-rollout.md       # 数据契约、打包清单与项目落地指南
        ├── templates/
        │   └── logo-proposals.template.html  # 100% 离线自包含交互画廊与打包引擎模板
        └── examples/
            └── baili-desk/
                └── CASE-STUDY.md             # 百里工作台完整案例复盘
```

> 展示站点（`index.html`、`showcase/`、`inspiration/gallery.html` 及案例提案交互页）已独立维护于 [`gh-pages` 分支](https://github.com/bailicode/baili-logo-skill/tree/gh-pages)，并通过 GitHub Pages 在线发布；`main` 分支仅保留纯粹的 Skill 源码、模板与检索数据。

## 本地自检

```bash
node scripts/validate.mjs
```

要求 Node.js 18+，零第三方 npm 依赖。

## License

[MIT](./LICENSE) © 2026 BailiCode

> **第三方商标说明**：`skills/baili-logo/assets/inspiration/svg/` 中的 141 份 SVG 标志均属各自品牌权利人的商标，**不在 MIT 授权范围内**，仅限学习构造技法与反俗套研究之用；详见 [NOTICE.md](./skills/baili-logo/assets/inspiration/NOTICE.md)。
