<p align="center">
  <img src="./assets/readme/hero-en.svg" width="100%" alt="baili-logo-skill — An open-source Agent Skill that designs timeless mathematical vector LOGO systems with a 1-click 25-file offline ZIP pack" />
</p>

<p align="center">
  <a href="./README.md">简体中文</a> ·
  <strong>English</strong> ·
  <a href="https://bailicode.github.io/baili-logo-skill/">Live Showcase</a> (<a href="https://logo.bailicode.com/">CF Mirror</a>) ·
  <a href="https://bailicode.github.io/baili-logo-skill/inspiration/gallery.html">141 Inspiration Gallery</a> ·
  <a href="https://bailicode.github.io/baili-logo-skill/showcase/proposals/baili-desk-amber.html">Bailiwork Case Study</a> ·
  <a href="./LICENSE">MIT License</a>
</p>

---

## Why not ask a generic AI for a logo?

Typical AI-generated logos are shiny raster PNGs that collapse into blurry smudges at `16×16`, break in 1-bit monochrome, recycle clichés (`</>`, magnifying glasses, purple AI sparkles), and leave you manually converting `.ico` files and `README` banners.

`baili-logo` turns a disciplined brand-studio workflow into a **zero-dependency, declarative, responsibility-inverted** contract: inspect the repo first, probe hidden assumptions one question at a time with recommended defaults, pick 3 distinct directions from a `141`-mark inspiration library, draft pure `160×160` mathematical vectors, and deliver an offline HTML studio with a one-click **25-file asset ZIP**.

## Real Redesign Proof

<p align="center">
  <a href="https://bailicode.github.io/baili-logo-skill/showcase/proposals/baili-desk-amber.html">
    <img src="./assets/readme/transformation-en.gif" width="100%" alt="Bailiwork logo transformation from a 14/35 legacy magnifier-code icon, through a 160×160 mathematical grid, to a 35/35 dark/light/1-bit and 16px ship-ready mark" />
  </a>
</p>

<p align="center">
  <sub>Click to open the <a href="https://bailicode.github.io/baili-logo-skill/showcase/proposals/baili-desk-amber.html">interactive Bailiwork (<code>baili-desk</code>) proposal page</a> · Read the <a href="./skills/baili-logo/examples/baili-desk/CASE-STUDY.md">case study</a> · <a href="./assets/readme/transformation-en.svg">View static SVG fallback</a></sub>
</p>

<p align="center">
  <a href="https://bailicode.github.io/baili-logo-skill/">
    <img src="./assets/readme/showcase-wall.svg" width="100%" alt="Real brand specimens built with baili-logo: Bailiwork (35/35), BailiCode (35/35), LanBeam Amber (35/35), and LanBeam Cyan (34/35)" />
  </a>
</p>

<p align="center">
  <sub>All four marks above were generated with this Skill and verified on dark obsidian, light paper, 1-bit monochrome, and <code>16px</code> scales · <a href="https://bailicode.github.io/baili-logo-skill/">Explore the full showcase ↗</a></sub>
</p>

---

## Install & First Run in 30 Seconds

### 1. Install

**Ask your AI Agent to install it** (copy and paste to any Skills-compatible agent):

```text
Please install the skill from this GitHub repository: https://github.com/bailicode/baili-logo-skill
```

**One-line CLI install**:

```bash
npx -y skills add bailicode/baili-logo-skill
```

<details>
<summary>Manual installation (macOS / Linux / Windows PowerShell)</summary>

```bash
# macOS / Linux (works with Antigravity, Claude Code, Codex, Cursor)
git clone https://github.com/bailicode/baili-logo-skill.git
cp -r baili-logo-skill/skills/baili-logo ~/.agents/skills/baili-logo
```

```powershell
# Windows PowerShell
git clone https://github.com/bailicode/baili-logo-skill.git
Copy-Item -Recurse -Force .\baili-logo-skill\skills\baili-logo "$HOME\.agents\skills\baili-logo"
```

</details>

### 2. Start designing

#### Option A: Zero-form kickoff

Invoke the skill inside any repository. The agent scans your README, UI palette, and legacy icon first, then probes only the decisions that matter one question at a time with `(recommended)` defaults:

```text
/baili-logo Design a LOGO for this project.
```

> Starting from an empty folder? Just add one sentence with your project name and positioning.

#### Option B: Pick reference styles in the Inspiration Picker first

Open [**Pick Reference LOGOs · Start 1-on-1 Co-Creation**](https://bailicode.github.io/baili-logo-skill/#inspiration-guide) ([CF Mirror](https://logo.bailicode.com/#inspiration-guide)) on the live showcase (or browse all 141 marks in the [**141 Inspiration Gallery**](https://bailicode.github.io/baili-logo-skill/inspiration/gallery.html)). Select 2–3 marks into the reference basket, click **Copy Reference & Interview Prompt**, and paste it straight into your AI chat.

Here are 3 real picking combinations you can start from:

| Project Type | Picked References (from the 141-mark library) | Structure & Techniques to Study |
| :--- | :--- | :--- |
| **Developer Tools / Security**<br>Minimal geometric negative space | `Auth0` (21 anchors) + `Framer` (12 anchors) + `CircleCI` (22 anchors) | Negative space + pure geometric construction; razor-sharp at `16px` and `1-Bit` |
| **Modern Product / Dual-Meaning**<br>Letterform fused with metaphor | `Airbnb` (monoline loop) + `Amplitude` (A × wave) + `Astro` (A × rocket) | Hidden meaning + monoline / letter substitution; initial and meaning in one gesture |
| **Collaboration / Multi-Module**<br>Modular geometric assembly | `Figma` (29 anchors) + `Dropbox` (25 anchors) + `Slack` (radial modules) | Modular repetition + isometric/radial symmetry; ideal for multi-module platforms |

<details>
<summary>Example prompt copied from the Inspiration Picker</summary>

```text
请使用技能 baili-logo 为我设计 LOGO。

以下是我在 baili-logo 典范灵感库中挑选的参考方向（仅借鉴标志类型、构造技法、几何比例与留白思维，严禁复制或描摹具体图形）：

1. **auth0**（`auth0-icon.svg`）— 抽象符号 · 1色 / 21锚点
   - 技法：负空间切割(negative-space)、镜像对称(mirror-symmetry) | 几何：盾形(shield)、星形(star)
   - 可借鉴要点：Star carved from shield via negative space, strong at any size
2. **framer**（`framer.svg`）— 抽象符号 · 1色 / 12锚点
   - 技法：几何构造(geometric-construction)、负空间切割(negative-space) | 几何：正方形(square)、三角形(triangle)、模块网格(grid-modular)
   - 可借鉴要点：Squares and triangles tessellate into an F; rigorous modular geometry.
3. **circleci**（`circleci.svg`）— 抽象符号 · 1色 / 22锚点
   - 技法：负空间切割(negative-space)、几何构造(geometric-construction) | 几何：圆形(circle)
   - 可借鉴要点：Pure circle geometry; one notch creates motion and identity.

开工前，请先就本 LOGO 设计的各方面对我进行犀利追问，沿设计树各分支按依赖顺序逐一敲定决策，直到达成共识——一次只问 1 题，每题请给出你的推荐答案。
达成共识后，再提炼上述参考的技法规律，为我原创设计 3 套结构差异化且符合七大设计原则的矢量方案。
```

</details>

---

## Workflow & the 7 Design Principles

<p align="center">
  <img src="./assets/readme/workflow-en.svg" width="100%" alt="baili-logo four-stage contract: 01 Repo Discovery, 02 Consensus Gate, 03 Original 160×160 Vectors from 141 marks, 04 Offline HTML & 25-file ZIP delivery" />
</p>

| Principle | Pass Standard |
| :--- | :--- |
| **1. Uniqueness** | Avoids `</>`, magnifying glasses, gears, bulbs, and generic sparkles |
| **2. Recognizability** | Crisp silhouette down to `16×16` system tray icons and favicons |
| **3. Scalability** | Holds up on dark, light, 1-bit black, 1-bit white, and print |
| **4. Memorability** | Passes the 5-second napkin sketch test |
| **5. Universality** | Cross-language, cross-culture, and not locked to one minor feature |
| **6. Timelessness** | Restrained proportions and grid built to last 10+ years |
| **7. Simplicity** | Zero decorative noise or gradient dependency |

**Built-in 141-mark inspiration library (consensus first, references second)**: Once aligned, browse the [online bilingual gallery](https://bailicode.github.io/baili-logo-skill/inspiration/gallery.html) to filter by mark type, technique, geometry, industry, or color family, check `16px` miniature badges, and copy selected reference directions straight into your chat.

> The skill never modifies your repository source unless you pick a proposal and explicitly ask to roll it out.

---

## Reference Details

<details>
<summary><strong>Included 25-file offline ZIP asset pack (SVG / PNG 16~1024 / ICO / README)</strong></summary>

Click **Download Asset Pack (.zip)** inside any generated `logo-proposals.html` to export all 25 ready-to-ship files purely in the browser (no Node / Python / ImageMagick required):

```text
<slug>-<id>-logo-pack/
├── svg/   logo-app-icon, logo-mark-{dark,light}, logo-mono-{black,white},
│          logo-readme-hero (512), logo-wordmark-{dark,light} (640×160)
├── png/   icon-{16,24,32,48,64,128,256,512,1024}.png,
│          mark-{64,512}.png, readme-logo-512.png, readme-banner-{dark,light}.png
├── ico/   favicon.ico (16~64), appicon.ico (16~256)
└── README-SNIPPET.md   # Adaptive GitHub <picture> dark/light embed code
```

</details>

<details>
<summary><strong>Inspiration search CLI & local validation (Node.js 18+, zero deps)</strong></summary>

```bash
node skills/baili-logo/scripts/search-inspiration.mjs --list-values
node skills/baili-logo/scripts/search-inspiration.mjs --industry developer-tools --summary
node skills/baili-logo/scripts/search-inspiration.mjs --technique negative-space --limit 8
node scripts/validate.mjs
```

</details>

---

## Acknowledgements

This project takes inspiration from and references:

- [kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill)

---

## License

[MIT](./LICENSE) © 2026 BailiCode

<sub><strong>Branches &amp; Trademark Notice</strong>: The live showcase and 141-mark gallery live on the independent <a href="https://github.com/bailicode/baili-logo-skill/tree/gh-pages"><code>gh-pages</code> branch</a> (also mirrored on Cloudflare Pages at <a href="https://logo.bailicode.com/">logo.bailicode.com</a>); <code>main</code> keeps only the pure Skill, template, and CLI data. The 141 third-party SVGs in <code>skills/baili-logo/assets/inspiration/svg/</code> belong to their respective owners, are <strong>excluded from the MIT License</strong>, and are provided strictly for structural study (see <a href="./skills/baili-logo/assets/inspiration/NOTICE.md">NOTICE.md</a>).</sub>

