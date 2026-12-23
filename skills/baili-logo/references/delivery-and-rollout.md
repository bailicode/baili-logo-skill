# `logo-proposals.html` 数据契约、打包清单与项目落地指南

---

## 一、`LOGO_STUDIO_DATA` 数据契约

使用 [../templates/logo-proposals.template.html](../templates/logo-proposals.template.html) 时，**只需替换 `<script>` 顶部的 `const LOGO_STUDIO_DATA = { ... }`**，不要改动下方的渲染器、ZIP/ICO 打包引擎与样式系统。

### 字段说明

```js
const LOGO_STUDIO_DATA = {
  brand: {
    nameZh: '项目中文名',
    nameEn: 'BrandName',          // 用于 wordmark 大写展示及 README 标题
    slug: 'brand-slug',           // 仅限小写字母/数字/连字符，用于 ZIP 文件名
    tagline: '一句话开源项目定位描述',
    repoLabel: 'owner/repo',      // 用于页眉与 README 模拟区展示
    date: '2026-12-22',
    palette: {
      darkBgTop: '#1A1D24',       // App 图标渐变顶色
      darkBgBottom: '#0C0D10',    // App 图标渐变底色
      lightBg: '#F7F7F8',         // 浅色纸感画布背景
      accentDark: '#F0A32A',      // 深底主强调色
      accentLight: '#D97706',     // 浅底主强调色（确保对比度）
      inkDark: '#F5F6F8',         // 深底主图形亮色
      inkLight: '#111216',        // 浅底主图形深色
    },
  },
  legacy: {
    enabled: true,                // 新立项无旧版时设为 false，自动隐藏旧版对照列
    label: '旧版 · 名称简述',
    note: '16px 下的主要问题简述',
    scores: [1, 2, 2, 3, 2, 2, 2], // 对应 7 大原则，整数 1~5
    svgInner: '...',               // 160x160 自包含 SVG 内部元素（禁止外部 url(#) / <use>）
  },
  principles: [
    { name: '1. 独特性', desc: '是否摆脱高频模板符号' },
    // ... 共 7 项
  ],
  proposals: [
    {
      id: 'a',                     // 唯一小写标识（a / b / c ...）
      tag: '方案一',
      archetype: '首字母标志 · 负空间结构',
      recommended: false,          // 建议仅 1 套标记 true（首选推荐）
      title: '中文方案名',
      enTitle: 'English Name',
      summary: '一句话概括造型与品牌隐喻。',
      whyDesigned: [               // 「为什么这样设计」要点列表（建议 2~4 条）
        '语义与结构来源……',
        '几何与负空间巧思……',
        '小尺寸 / 单色耐久性保障……',
      ],
      traits: ['标签1', '标签2', '标签3'],
      paletteNote: '配色与单色落地说明。',
      scores: [4, 5, 5, 5, 4, 5, 5], // 7 个 1~5 整数，对应 principles 顺序
      // 传入 { main, arm, core } 显式十六进制色值，返回 160x160 内部 SVG 标记
      renderGlyph(c) {
        return `<path fill="${c.main}" d="..." />`;
      },
      // 传入 { stroke, axis } 颜色，返回结构网格参考线 SVG 标记
      renderGrid(g) {
        return `<circle cx="80" cy="80" r="40" fill="none" stroke="${g.stroke}" stroke-width="0.8"/>`;
      },
    },
  ],
};
```

### 兼容性铁律
- **零外部 CDN**：禁止引入 Tailwind CDN、Google Fonts 或任何 `http(s)://` 资源，确保双击本地 `file://` 离线秒开。
- **UTF-8 安全**：所有 SVG 字符串中如含中文标题，内置 `utf8ToBase64()` 经 `TextEncoder` 编码后再送入 `<img>` / `<canvas>`，绝不直接调用原生 `btoa(str)`。
- **自包含渐变 ID**：导出独立 SVG 时，`<defs>` 内的 `linearGradient` ID 使用唯一命名，防止多 SVG 同页渲染时串色。

---

## 二、浏览器一键 ZIP 打包下载清单

### 单套提案包：`<slug>-<id>-logo-pack.zip`

```text
<slug>-<id>-logo-pack/
├── svg/
│   ├── logo-app-icon.svg          # 带圆角深底框的 App 图标（160x160）
│   ├── logo-mark-dark.svg         # 透明底亮色标志（用于深色界面）
│   ├── logo-mark-light.svg        # 透明底深色标志（用于浅色界面）
│   ├── logo-mono-black.svg        # 1-Bit 纯黑单色标志（印刷/文档）
│   ├── logo-mono-white.svg        # 1-Bit 纯白反色标志（深底叠加）
│   ├── logo-readme-hero.svg       # README 展示大图矢量（512x512）
│   ├── logo-wordmark-dark.svg     # 横向品牌组合深底版（640x160）
│   └── logo-wordmark-light.svg    # 横向品牌组合浅底版（640x160）
├── png/
│   ├── icon-16.png                # Favicon / 系统托盘超小尺寸
│   ├── icon-24.png                # 导航栏 / 工具栏小图标
│   ├── icon-32.png                # Windows 任务栏 / 浏览器标签
│   ├── icon-48.png                # 系统快捷方式 / 设置列表
│   ├── icon-64.png                # 桌面 / 关于页面常用尺寸
│   ├── icon-128.png               # 应用商店 / 文档预览
│   ├── icon-256.png               # macOS / Windows 高分屏图标
│   ├── icon-512.png               # 高清社媒头像 / 卡片封面
│   ├── icon-1024.png              # 打包母版（Wails/Tauri/Electron/iOS）
│   ├── mark-64.png                # 透明无框标志 64x64
│   ├── mark-512.png               # 透明无框标志 512x512
│   ├── readme-logo-512.png        # README.md 居中大 LOGO 展示图
│   ├── readme-banner-dark.png     # GitHub Dark 顶部横幅（1280x360）
│   └── readme-banner-light.png    # GitHub Light 顶部横幅（1280x360）
├── ico/
│   ├── favicon.ico                # 多分辨率网页图标（16/24/32/48/64）
│   └── appicon.ico                # 多分辨率桌面图标（16/24/32/48/64/128/256）
└── README-SNIPPET.md              # 即拷即用的 GitHub 暗/亮自适应 <picture> 代码
```

### 全部提案合集包：`<slug>-all-logo-proposals.zip`
按 `proposal-<id>/` 分目录打包每套提案的全部 SVG、核心 PNG（`16/32/64/512`）、`favicon.ico` 与 `README-SNIPPET.md`，便于团队评审与存档。

---

## 三、可选落盘：项目仓库资产映射清单

**前置条件**：仅在用户明确选定某套方案并指令“帮我替换到项目里”时执行。

| 项目类型 | 推荐替换路径 | 对应下载包资产 |
| :--- | :--- | :--- |
| **Web（Vite / Next / Astro）** | `public/favicon.svg`、`public/favicon.ico`、`src/assets/logo.svg` | `logo-app-icon.svg` / `logo-mark-*.svg`、`favicon.ico` |
| **Wails v2 桌面端** | `build/appicon.png`、`build/windows/icon.ico`、`internal/tray/assets/icon.ico` | `icon-1024.png`、`appicon.ico` |
| **Electron / Tauri** | `build/icon.png` / `src-tauri/icons/` | `icon-1024.png`、`icon-128/256/512.png`、`appicon.ico` |
| **VitePress / 文档站** | `docs/public/logo.svg`、`landing/assets/logo.svg` | `logo-app-icon.svg` 或 `logo-mark-*.svg` |
| **GitHub `README.md`** | `.github/assets/`（或 `assets/`） | `readme-logo-512.png`、`readme-banner-dark/light.png` + `README-SNIPPET.md` |

落地后同步检查：
1. 若原项目 `landing/index.html` 或文档站仍沿用旧版品牌色，**先询问用户**是否一并迁移主色变量，不擅自大改无关 CSS。
2. 执行项目自带校验脚本 / 测试 / 构建命令，确保资源引用路径与嵌入（如 Go `//go:embed`）全部通过。
3. 提醒用户核对仓库内的 `THIRD_PARTY_NOTICES.md` 或品牌规范说明（如有）。
