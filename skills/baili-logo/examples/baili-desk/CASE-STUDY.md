# 实战案例：百里工作台（Bailiwork / `baili-desk`）LOGO 重塑

本案例完整展示如何按 `/baili-logo` 五阶段流程，将一个「墨绿放大镜 + `</>`」旧版开发者图标，重塑为符合七大设计原则、可直接打包落地到 Wails 桌面端与 GitHub `README.md` 的品牌识别系统。

👉 **在线打开完整交互画廊（含一键 ZIP 打包下载）**：[在线交互画廊（GitHub Pages）](https://bailicode.github.io/baili-logo-skill/showcase/proposals/baili-desk-amber.html)

---

## 阶段 1 · 旧版诊断与仓库探查

通过只读扫描 `baili-desk` 仓库确认：
- **真实 UI 气质**：并非旧版墨绿，而是「精密现代工坊风」——炭黑 `#0C0D10` / 纸白 `#F7F7F8` + 克制琥珀金 `#F0A32A` / `#D97706`。
- **产品定位**：本地优先的全栈桌面工作台（9 大可插拔模块），而非单一「代码搜索器」。
- **旧版短板（`logo.svg`）**：
  - 独特性（1/5）：「放大镜 + `</>`」属于高频模板符号。
  - 辨识度（2/5）：缩小到 `16×16` 托盘 / Favicon 后，`</>` 细线坍缩成一团模糊灰影。
  - 延展性（2/5）：依赖 3 色 + 径向渐变，无法无损退化为 1-Bit 单色印制。
  - 普适性（2/5）：将涵盖投资、笔记、健康、音乐的个人工作台窄化为纯代码工具。

## 阶段 2 · 共识要点

- **核心约束**：对齐软件实际炭黑 + 琥珀金 UI 色板；跨中 / 英 / 日三语无理解门槛；在 `16×16` 系统托盘、`64px` 桌面快捷方式、`1024px` 打包母版与 GitHub `README.md` 顶部均清晰耐看。
- **对比策略**：本案例在需求共识达成后，选用了「建筑首字母 / 纯粹几何结构 / 韵律丝带」（分别对标麦当劳 / 奥迪 / 可口可乐气质）作为该项目的 3 个探索方向，拉开结构差异。

## 阶段 3 · 三套方案设计解析

| 方案 | 对标范式 | 为什么这样设计 | 均分 |
| :--- | :--- | :--- | :---: |
| **方案一 · 悬台之 B** | 麦当劳式 · 建筑首字母 | 单路径等粗 `18` 单位大写 `B`，中部横梁悬挑留出 `18` 单位垂直通道，把「左侧栏 + 双工作湾」UI 结构藏进负空间。 | `4.71` |
| **方案二 · 榫卯归心 ★** | 奥迪式 · 纯粹几何结构 | **首选推荐**。零字母跨语言通用；两只 `180°` 对称框臂（臂厚 `24`）环抱一枚琥珀圆核，兼具「里」、本地隐私守护与可插拔模块咬合意象。 | **`5.00`** |
| **方案三 · 一笔百里** | 可口可乐式 · 韵律丝带 | 前倾 `10°` 的连续雕塑丝带配合镜面对称 `~8.15` 单位编织断口，呼应每日诗词、修行与音乐心流的人文温度。 | `4.29` |

## 阶段 4 · 关键尺度与 README 交付

在 [在线交互画廊](https://bailicode.github.io/baili-logo-skill/showcase/proposals/baili-desk-amber.html) 中可直接验证：
1. **结构网格线**：切换叠加辅助圆心、切线与 `120×120` 安全区网格，验证每一笔均为精确数学构造。
2. **16→64px 像素格放大**：直观对比旧版 `</>` 糊团与新版三套方案的锐利剪影。
3. **GitHub Dark / Light 模拟**：预览 `128px` 居中大 LOGO 与 `1280×360` 顶部自适应横幅。
4. **一键打包下载**：点击任一提案的 **`打包下载可用包 (.zip)`**，浏览器离线生成 25 份即用文件（8 份 SVG + 14 份 16~1024/横幅 PNG + 2 份多分辨率 `.ico` + `README-SNIPPET.md`）。

## 阶段 5 · 在 `baili-desk` 中的推荐落地映射

- `svg/logo-app-icon.svg` → `manual/public/logo.svg`、`landing/assets/logo.svg`、`frontend/public/favicon.svg`
- `svg/logo-mark-dark.svg` / `logo-app-icon.svg` → `frontend/src/assets/images/bl-work-mark.svg`
- `png/icon-1024.png` → `build/appicon.png`
- `ico/appicon.ico` → `build/windows/icon.ico`、`internal/tray/assets/icon.ico`
- `ico/favicon.ico` → `frontend/public/favicon.ico`
- `png/readme-banner-dark.png` & `readme-banner-light.png` → `README.md` 顶部 `<picture>` 展示位
