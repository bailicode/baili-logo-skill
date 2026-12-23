# 内置 141 典范灵感库与反俗套指南

本灵感库为 `baili-logo` 提供**结构与技法学习、行业俗套摸底以及主题撞脸排查**能力，帮助在 **需求共识落定后** 选择最贴合项目本质的差异化方向。

> **核心顺序原则（先共识，后参考）**
> 严禁在需求共识完全达成之前，先入为主地把方案框死在某几个经典品牌或固定范式上。**先聊透品牌定位、受众、气质、色板与载体，再按共识去检索和选定参考方向。**

---

## 一、目录结构与商标红线

```text
skills/baili-logo/
├── assets/inspiration/
│   ├── svg/           # 141 份精选典范 SVG（约 0.33 MB）
│   ├── catalog.json   # 141 条结构化元数据（类型、技法、几何、行业、色板、锚点、要点）
│   ├── stats.json     # 基于 1,432 份真实科技/开源标志的聚合分布基线
│   └── NOTICE.md      # 第三方商标免责声明（不在 MIT 授权范围内）
└── scripts/
    └── search-inspiration.mjs  # 零依赖 Node.js 18+ CLI 检索工具
```

> 交互式网页画廊独立托管于 `gh-pages` 分支：[在线灵感画廊](https://bailicode.github.io/baili-logo-skill/inspiration/gallery.html)。

- **红线**：`assets/inspiration/svg/` 中的所有标志均为其原权利人商标，**仅用于学习构造技法与比例思维**。严禁在任何设计交付中复制、描摹或微调复用。

---

## 二、CLI 检索速查（`search-inspiration.mjs`）

在仓库根目录或任意目录运行（默认读取内置 141 典范库）：

```bash
# 查看全部可用筛选维度、中文名与计数
node skills/baili-logo/scripts/search-inspiration.mjs --list-values

# 摸底目标行业的常见视觉俗套（分布统计 + 全量基线）
node skills/baili-logo/scripts/search-inspiration.mjs --industry developer-tools --summary

# 按构造技法拉取最简洁的典范样本（按锚点数升序）
node skills/baili-logo/scripts/search-inspiration.mjs --technique negative-space --limit 8

# 组合筛选：方形 + 负空间 + 双关隐喻 + 最多 2 色
node skills/baili-logo/scripts/search-inspiration.mjs --aspect square --technique negative-space,hidden-meaning --max-colors 2

# 排查某主题是否已有高频构型（避免撞脸）
node skills/baili-logo/scripts/search-inspiration.mjs --subject "rocket"

# 输出 SVG 绝对路径，便于 Agent 读取源码研究几何构造
node skills/baili-logo/scripts/search-inspiration.mjs --type letterform --limit 5 --format paths
```

> **挂载外部全量库（可选）**：若本机另存有 schema 兼容的更大图库（含更多行业样本或竞品货架），可通过 `--library <目录>` 或环境变量 `BAILI_LOGO_LIBRARY_DIR=<目录>` 无缝切换，并搭配 `--exemplary` 只筛典范条目。

---

## 三、全量 1,432 样本的反俗套数据洞察

以下数据来自 `stats.json`（1,432 份科技/开源生态真实标志，偏开发者与软件领域，供判断“哪些太常见、哪些更容易出挑”）：

| 维度 | 统计分布（1,432 样本） | 设计启示 |
| :--- | :--- | :--- |
| **标志类型** | `abstract` 23.5% · `combination` 20.6% · `pictorial` 20.2% · `letterform` 15.2% · `wordmark` 9.9% · `emblem` 3.8% · `mascot` 3.8% · `lettermark` 3.0% | 不要默认三选一；可按项目定位灵活切入纯文字标、徽章、吉祥物或图文组合 |
| **主色系** | `multi` 27.7% · `blue` 22.3% · `mono` 12.9% · `red` 12.6% · `green` 6.5% · `orange` 6.4%；**配色中位数 = 2 色**；渐变占比 19% | 科技领域蓝色高度拥挤；使用克制的暖色（琥珀/朱砂/赭石）或高对比单色更容易在列表里跳出 |
| **几何基底** | `circle` 25.6% · `organic` 13.8% · `square` 13.7% · `freeform` 12.5% · `triangle` 8.1% · `hexagon` 8.0% · `rounded-square` 6.9% | 圆形与容器包框（`containment` 31.6%）是安全默认但辨识度平庸；开发/云领域尤其慎用六边形套壳 |
| **复杂度** | 方形图标锚点数：**p25 = 31，中位数 = 53，p75 = 95.5** | 典范标志普遍落在低锚点区间：节点越少、意图越准，16×16 越锐利 |
| **典范加分技法** | 在 141 典范集中：`negative-space` **38.3%**（54/141）、`hidden-meaning` **34.0%**（48/141）、`geometric-construction` **27.7%**（39/141） | 与全量样本相比（`hidden-meaning` 仅 7.2%），**负空间与双关隐喻**是把“普通图标”拉开差距的核心杠杆 |

---

## 四、按技法精选的典范学习索引

所有文件均位于 `skills/baili-logo/assets/inspiration/svg/`，可直接阅读源码学习路径与留白处理（**切勿抄袭图形**）：

### 1. 负空间切割 (`negative-space`)
- `auth0-icon.svg` — 盾形内切出负空间星形，任意尺寸剪影锐利
- `apache-camel.svg` — 圆形内以利落负空间刻出骆驼轮廓
- `codesandbox.svg` — 单纯依靠负空间切槽构建实心立方体
- `circleci.svg` — 纯圆一处缺口即产生旋转动能与辨识度
- `clojure.svg` — 两半色块夹出负空间 Lambda 符号
- `houndci.svg` — 正方形内纯负空间形成犬只侧脸

### 2. 双关隐喻 (`hidden-meaning`)
- `airbnb.svg` — 一笔单线融合定位针、爱心与字母 A
- `amplitude-icon.svg` — 字母 A 同时读作声波曲线
- `astro.svg` — 字母 A 加一团火焰转化为火箭
- `arduino.svg` — 无限循环符号内嵌加减号表达开源电子语义
- `basecamp.svg` — 山丘轮廓同时构成微笑表情
- `gnome-icon.svg` — 脚印同时构成字母 G

### 3. 首字母与字母缩写 (`letterform` / `lettermark`)
- `kotlin-icon.svg` — 一次三角形切割即交代 K 的结构
- `patreon.svg` — 一条竖柱加一个圆极限还原 P
- `pagekit.svg` — 方框切出一道缺口即读作 P
- `npm-icon.svg` — 实心方块负空间挖出 n
- `zendesk-icon.svg` — 两个三角形与两个半圆拼出 Z
- `ibm.svg` — 水平等距条纹统一厚重衬线大写缩写

### 4. 纯粹几何构造 (`geometric-construction`)
- `apple.svg` — 极简单一轮廓配合缺口形成尺度与记忆点
- `elm.svg` — 七巧板模块严密拼合为正方形
- `figma.svg` — 模块化圆与半圆单元各司其色
- `buck.svg` — 严格几何等粗单线绘制鹿首

### 5. 模块重复与径向对称 (`modular-repetition` / `radial-symmetry`)
- `dropbox.svg` — 五枚菱形组成敞口盒体
- `buffer.svg` — 三层平行堆叠，极端直白且易记
- `google-photos.svg` — 四个相同半圆旋转构成风车
- `openai-icon.svg` — 单一圆角模块旋转 6 次形成互锁结
- `centos-icon.svg` — 旋转模块与箭头构成严格径向对称

### 6. 等距平面立体与叠层 (`isometric-3d` / `overlap-transparency`)
- `ethereum.svg` — 平涂明暗面构建对称八面体
- `laravel.svg` — 等粗单线等距构成立体字母 L
- `tensorflow.svg` — 同一等距形体双角度分别读作 T 和 F
- `mastercard.svg` — 两圆叠加，色彩驱动极端可缩减性
- `dreamhost.svg` — 双圆交叠切出新月
- `flutter.svg` — 少量斜条层叠兼具 F 语义与动势

### 7. 具象简形、极简吉祥物、徽章与文字标
- **具象简形**：`ello.svg`（圆内一条笑弧）、`snowpack.svg`（单三角+一刀雪冠）、`supabase-icon.svg`（错位双半闪电）、`youtube-icon.svg`（圆角屏框内的播放三角）
- **极简吉祥物**：`android-icon.svg`（基础圆角几何搭出角色）、`discord-icon.svg`（手柄轮廓双关笑脸）、`esdoc.svg`（圆盘内纯负空间猫头鹰面孔）、`github-icon.svg`（圆形内强剪影识别）
- **徽章印章**：`markdown.svg`（框内 M + 向下箭头）、`lua.svg`（轨道与新月缺口呼应月亮词义）、`jupyter.svg`（轨道与卫星框住名称）
- **纯文字标 / 字母替换**：`100tb.svg`（双零化为无限循环）、`hubspot.svg`（节点齿轮替换字母 o）、`fastly.svg`（秒表嵌入字母表达速度）、`adyen.svg`（完全定制圆角方形字形）、`go.svg`（斜体定制字母配速度线）

---

## 五、使用边界（何时查、何时不查）

- **事实摸底（共识前可用）**：若项目行业明确，可用 `--industry <行业> --summary` 记录高频拥挤要素（仅作事实基线，**不在此刻预设或推荐具体造型**）。
- **共识未定（不选参考）**：隐性假设未收敛前，不打开图库推销某几个品牌模板或固定范式。
- **共识达成（按需选向 & 防撞脸）**：用 `search-inspiration.mjs` 或 [在线灵感画廊](https://bailicode.github.io/baili-logo-skill/inspiration/gallery.html)（「复制参考方向给 AI」）敲定 3 个结构差异化的探索方向，并在动笔前用 `--subject` 排查撞脸。
