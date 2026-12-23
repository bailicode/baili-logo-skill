<div align="center">

<h1>baili-logo-skill</h1>

<p><strong>An open-source Agent Skill for timeless LOGO design grounded in the 7 classic principles</strong></p>
<p><strong>Declarative, responsibility-inverted</strong> consensus gate → post-consensus direction picking from a <strong>141-mark exemplary inspiration library</strong> → original mathematical vectors → offline self-contained <code>logo-proposals.html</code> with one-click ZIP export</p>

<p>
  <a href="./README.md">简体中文</a> · <strong>English</strong> · <a href="https://bailicode.github.io/baili-logo-skill/">Live Showcase</a> · <a href="https://bailicode.github.io/baili-logo-skill/inspiration/gallery.html">141 Inspiration Gallery</a>
</p>

<p>
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-d97706?style=flat-square" /></a>
  <img alt="Skill Name" src="https://img.shields.io/badge/skill-baili--logo-111216?style=flat-square" />
  <img alt="Offline ZIP Export" src="https://img.shields.io/badge/export-SVG%20%7C%20PNG%2016~1024%20%7C%20ICO%20%7C%20README-2563eb?style=flat-square" />
  <img alt="Zero Dependencies" src="https://img.shields.io/badge/deps-zero%20external%20deps-15803d?style=flat-square" />
</p>

</div>

---

## Why `baili-logo`?

Typical AI-generated logos are shiny raster PNGs that collapse into blurry smudges at `16×16`, fail in 1-bit monochrome, repeat tired clichés (`</>`, magnifying glasses, purple AI sparkles), and leave you manually converting `.ico` files and `README.md` banners.

`baili-logo` turns a disciplined brand-studio methodology into a **declarative, minimal-spec, responsibility-inverted** contract:

1. **Facts First (Read-Only Discovery)**: Scans existing `README`, UI color tokens, and legacy icons — and optionally summarizes category clichés — never asking facts already in the repo.
2. **Review-Style Consensus Gate (Responsibility Inversion)**: One job before drawing: surface every hidden assumption that changes direction. The AI probes dynamically one question at a time (upstream → downstream) with `(recommended)` defaults — **no canned intake form, no preset brand archetypes** — and you simply confirm, adjust, or veto.
3. **Post-Consensus Reference Picking & Original Vectors**: Once aligned, selects 3 structurally distinct `mark type × technique` directions using the built-in **141-mark exemplary inspiration library** ([online gallery](https://bailicode.github.io/baili-logo-skill/inspiration/gallery.html) + Node.js CLI) and builds original geometry on a strict `160×160` grid.
4. **Offline `logo-proposals.html` Delivery**: Zero-CDN single-file HTML showcase featuring design rationale, `16~64px` stress tests, `16→64px` pixel-zoom inspection, GitHub dark/light `README.md` hero & banner previews, a 7-principle evaluation matrix, and **one-click pure-JS ZIP packaging**.
5. **Optional Repo Rollout Gate**: Only modifies target repository assets when you choose a proposal and explicitly ask to apply it.

---

## The 7 Design Principles

1. **Uniqueness** — Distinctive silhouette free from cliché stock metaphors.
2. **Recognizability** — Crisp and legible down to `16×16` tray icons and favicons.
3. **Scalability & Flexibility** — Works on dark, light, 1-bit black, 1-bit white, and print.
4. **Memorability** — Passes the 5-second napkin sketch test.
5. **Universality** — Cross-language, cross-culture, and not locked to one minor feature.
6. **Timelessness** — Balanced proportions and restrained palettes built to last 10+ years.
7. **Simplicity** — Zero decorative noise or gradient dependency.

---

## Zero-Form Kickoff (Responsibility Inversion)

No upfront design brief required. Trigger the skill and let the agent inspect your repo, surface hidden assumptions one question at a time, and propose opinionated defaults for you to approve or override:

```text
/baili-logo Design a LOGO for this project.
```

---

## Installation

```bash
# Via npx skills
npx -y skills add bailicode/baili-logo-skill

# Or clone into ~/.agents/skills/
git clone https://github.com/bailicode/baili-logo-skill.git
cp -r baili-logo-skill/skills/baili-logo ~/.agents/skills/baili-logo
```

---

## Included Asset Pack (Zero-Dependency Browser ZIP)

Each downloaded `<slug>-<id>-logo-pack.zip` includes **25 ready-to-use files**:

- `svg/`: App icon, dark/light transparent marks, 1-bit black & white, `512×512` README hero, dark & light wordmarks (`640×160`).
- `png/`: `icon-16` through `icon-1024`, transparent `mark-64` & `mark-512`, `readme-logo-512.png`, and `1280×360` `readme-banner-dark.png` / `readme-banner-light.png`.
- `ico/`: multi-resolution `favicon.ico` (`16/24/32/48/64`) and `appicon.ico` (`16/24/32/48/64/128/256`).
- `README-SNIPPET.md`: copy-paste GitHub `<picture>` dark/light adaptive embed snippets.

---

## Built-in 141-Mark Exemplary Inspiration Library

A lightweight (`~0.5 MB`) study library ships inside `skills/baili-logo/` for **post-consensus** direction selection, category cliché analysis, and collision checks (study only — never copy or trace):

- **Online Bilingual Gallery (hosted on `gh-pages`)**: visit the [141-mark Inspiration Gallery](https://bailicode.github.io/baili-logo-skill/inspiration/gallery.html) to filter by mark type, technique, geometry, industry, or color family, toggle light/dark preview tiles and `16px` miniature badges, and copy selected reference directions back to your AI.
- **Zero-Dependency Node.js CLI**:

```bash
node skills/baili-logo/scripts/search-inspiration.mjs --list-values
node skills/baili-logo/scripts/search-inspiration.mjs --industry developer-tools --summary
node skills/baili-logo/scripts/search-inspiration.mjs --technique negative-space --limit 8
# Optional: query a larger schema-compatible local library
node skills/baili-logo/scripts/search-inspiration.mjs --library /path/to/full-library --subject "rocket"
```

---

## Built-in Case Study: Bailiwork (`baili-desk`)

- Write-up: [skills/baili-logo/examples/baili-desk/CASE-STUDY.md](./skills/baili-logo/examples/baili-desk/CASE-STUDY.md)
- Online Interactive Gallery: [Bailiwork Proposals (GitHub Pages)](https://bailicode.github.io/baili-logo-skill/showcase/proposals/baili-desk-amber.html) · [Full Showcase](https://bailicode.github.io/baili-logo-skill/)

> Note: The web showcase (`index.html`, `showcase/`, `inspiration/gallery.html`, and interactive proposal pages) lives on the independent [`gh-pages` branch](https://github.com/bailicode/baili-logo-skill/tree/gh-pages) and is published via GitHub Pages. `main` contains only the pure Skill, template, and CLI data.

## Validation

```bash
node scripts/validate.mjs
```

Requires Node.js 18+ with zero external dependencies.

## License

[MIT](./LICENSE) © 2026 BailiCode

> **Trademark Notice**: The 141 third-party SVG marks in `skills/baili-logo/assets/inspiration/svg/` belong to their respective owners, are **excluded from the MIT License**, and are included strictly for educational structural study; see [NOTICE.md](./skills/baili-logo/assets/inspiration/NOTICE.md).
