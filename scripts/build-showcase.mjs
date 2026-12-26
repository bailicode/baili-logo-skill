#!/usr/bin/env node
// Zero-dependency sync & data builder for the baili-logo-skill showcase homepage.
// Usage:
//   node scripts/build-showcase.mjs --from "D:\图片\LOGO"
//   node scripts/build-showcase.mjs                  (rebuilds showcase/data.js idempotently)
import {
  readFileSync,
  writeFileSync,
  readdirSync,
  existsSync,
  mkdirSync,
  copyFileSync,
  statSync,
} from 'node:fs';
import { join, dirname, resolve, extname, basename, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import vm from 'node:vm';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SHOWCASE_DIR = join(ROOT, 'showcase');
const PROPOSALS_DIR = join(SHOWCASE_DIR, 'proposals');
const ASSETS_DIR = join(SHOWCASE_DIR, 'assets');
const DATA_JS_PATH = join(SHOWCASE_DIR, 'data.js');
const INSPIRATION_CATALOG_PATH = join(ROOT, 'inspiration/catalog.json');

const CURATED_HIGHLIGHT_FILES = [
  'airbnb.svg',
  'amplitude-icon.svg',
  'apple.svg',
  'astro.svg',
  'auth0-icon.svg',
  'dreamhost.svg',
  'framer.svg',
  'circleci.svg',
  'figma.svg',
  'vercel-icon.svg',
  'svelte-icon.svg',
  'slack-icon.svg',
];

const BUILTIN_PROPOSAL_FILES = new Set(['baili-desk-amber.html']);

const STANDALONE_EXTS = new Set(['.svg', '.png', '.webp']);

function parseArgs(argv) {
  const fromDirs = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--from' && argv[i + 1]) {
      fromDirs.push(resolve(argv[++i]));
    } else if (arg.startsWith('--from=')) {
      fromDirs.push(resolve(arg.slice('--from='.length)));
    }
  }
  return { fromDirs };
}

function sha256Buffer(buf) {
  return createHash('sha256').update(buf).digest('hex');
}

function toPosixRelative(absPath) {
  return './' + relative(ROOT, absPath).replace(/\\/g, '/');
}

function ensureDir(dir) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

function hexToRgb(hex) {
  if (typeof hex !== 'string') return null;
  const clean = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(clean)) return null;
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

function hexToRgba(hex, alpha) {
  const rgb = hexToRgb(hex);
  if (!rgb) return `rgba(240, 163, 42, ${alpha})`;
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
}

function hexToHsl(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return { h: 38, s: 0.86, l: 0.55 };
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h *= 60;
  }
  return { h, s, l };
}

function colorFamilyFromHex(hex) {
  const { h, s } = hexToHsl(hex);
  if (s < 0.14) return { tag: 'mono', label: '单色曜灰版' };
  if (h < 18 || h >= 342) return { tag: 'crimson', label: '绯红版' };
  if (h < 28) return { tag: 'vermilion', label: '朱橙曜黑版' };
  if (h < 52) return { tag: 'amber', label: '琥珀曜黑版' };
  if (h < 78) return { tag: 'gold', label: '鎏金版' };
  if (h < 162) return { tag: 'emerald', label: '翠玉版' };
  if (h < 208) return { tag: 'cyan', label: '极光青版' };
  if (h < 252) return { tag: 'cobalt', label: '钴蓝版' };
  if (h < 292) return { tag: 'violet', label: '紫晶版' };
  return { tag: 'rose', label: '玫红版' };
}

function hasCjk(str) {
  return /[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(String(str || ''));
}

function normalizeDisplayNames(brand) {
  const rawZh = String(brand.nameZh || '').trim();
  const rawEn = String(brand.nameEn || '').trim();
  const zhIsCjk = hasCjk(rawZh);
  const enIsCjk = hasCjk(rawEn);
  if (!zhIsCjk && enIsCjk) {
    return { displayZh: rawEn, displayEn: rawZh };
  }
  return {
    displayZh: rawZh || rawEn || brand.slug || '未命名品牌',
    displayEn: rawEn || rawZh || brand.slug || 'Brand',
  };
}

function sanitizeSlug(raw) {
  return String(raw || 'logo')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'logo';
}

function makeDomStub() {
  const noop = () => {};
  const stubEl = () => ({
    textContent: '',
    innerHTML: '',
    dataset: {},
    style: {},
    value: '',
    disabled: false,
    classList: { add: noop, remove: noop, toggle: noop },
    addEventListener: noop,
    setAttribute: noop,
    getAttribute: () => 'dark',
    querySelectorAll: () => [],
    querySelector: () => null,
    getContext: () => ({ clearRect: noop, drawImage: noop }),
    appendChild: noop,
    remove: noop,
    click: noop,
    select: noop,
    closest: () => null,
  });
  return {
    documentElement: { getAttribute: () => 'dark', setAttribute: noop },
    body: { dataset: { mode: 'obsidian', grid: 'off' }, appendChild: noop },
    getElementById: stubEl,
    querySelectorAll: () => [],
    querySelector: () => null,
    createElement: stubEl,
    execCommand: () => true,
  };
}

function extractLogoStudioData(html, filename = 'proposal.html') {
  const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  for (const scriptBody of scripts) {
    if (!/LOGO_STUDIO_DATA|__BAILI_LOGO_ENGINE__/.test(scriptBody)) continue;
    const sandbox = {
      window: {},
      document: makeDomStub(),
      navigator: { clipboard: { writeText: async () => {} } },
      Image: class { set src(_) {} },
      Blob: class {},
      URL: { createObjectURL: () => 'blob:x', revokeObjectURL: () => {} },
      TextEncoder,
      Uint8Array,
      DataView,
      ArrayBuffer,
      Math,
      String,
      Number,
      Object,
      Array,
      Promise,
      Error,
      setTimeout: () => 0,
      clearTimeout: () => {},
      btoa: (s) => Buffer.from(s, 'latin1').toString('base64'),
      console: { log: () => {}, warn: () => {}, error: () => {} },
    };
    sandbox.window = sandbox;
    try {
      vm.runInNewContext(scriptBody, sandbox, { filename, timeout: 1500 });
      const engine = sandbox.window.__BAILI_LOGO_ENGINE__;
      if (engine && engine.LOGO_STUDIO_DATA && Array.isArray(engine.LOGO_STUDIO_DATA.proposals)) {
        return engine.LOGO_STUDIO_DATA;
      }
      if (sandbox.window.LOGO_STUDIO_DATA && Array.isArray(sandbox.window.LOGO_STUDIO_DATA.proposals)) {
        return sandbox.window.LOGO_STUDIO_DATA;
      }
    } catch {
      // fall through to regex fallback
    }
    // Regex fallback for older files that declare const LOGO_STUDIO_DATA without exposing it
    const m = scriptBody.match(/const\s+LOGO_STUDIO_DATA\s*=\s*(\{[\s\S]*?\n\s*\});/);
    if (m) {
      try {
        const data = vm.runInNewContext(`(${m[1]})`, { Math, Object, Array, String, Number }, { filename, timeout: 1000 });
        if (data && Array.isArray(data.proposals)) return data;
      } catch {
        // continue
      }
    }
  }
  return null;
}

function collectHashes(dir, exts) {
  const map = new Map();
  if (!existsSync(dir)) return map;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isFile()) continue;
    if (exts && !exts.has(extname(name).toLowerCase())) continue;
    const hash = sha256Buffer(readFileSync(full));
    map.set(hash, full);
  }
  return map;
}

function importFromDirectories(fromDirs) {
  ensureDir(PROPOSALS_DIR);
  ensureDir(ASSETS_DIR);

  const existingProposalHashes = collectHashes(PROPOSALS_DIR, new Set(['.html']));
  const existingAssetHashes = collectHashes(ASSETS_DIR, STANDALONE_EXTS);
  const imported = [];
  const skipped = [];

  for (const dir of fromDirs) {
    if (!existsSync(dir)) {
      console.warn(`[warn] Source directory not found: ${dir}`);
      continue;
    }
    const entries = readdirSync(dir).sort();
    for (const name of entries) {
      const full = join(dir, name);
      let st;
      try {
        st = statSync(full);
      } catch {
        continue;
      }
      if (!st.isFile()) continue;
      const ext = extname(name).toLowerCase();

      if (ext === '.html') {
        const buf = readFileSync(full);
        const hash = sha256Buffer(buf);
        if (existingProposalHashes.has(hash)) {
          skipped.push({ file: full, reason: `duplicate SHA-256 of ${basename(existingProposalHashes.get(hash))}` });
          continue;
        }
        const html = buf.toString('utf8');
        const data = extractLogoStudioData(html, name);
        if (!data || !data.brand) {
          skipped.push({ file: full, reason: 'no LOGO_STUDIO_DATA found' });
          continue;
        }
        const slug = sanitizeSlug(data.brand.slug || data.brand.nameEn || basename(name, ext));
        const color = colorFamilyFromHex(data.brand.palette?.accentDark);
        let destName = `${slug}-${color.tag}.html`;
        let destPath = join(PROPOSALS_DIR, destName);
        if (existsSync(destPath)) {
          destName = `${slug}-${color.tag}-${hash.slice(0, 6)}.html`;
          destPath = join(PROPOSALS_DIR, destName);
        }
        copyFileSync(full, destPath);
        existingProposalHashes.set(hash, destPath);
        imported.push({ from: full, to: toPosixRelative(destPath), hash: hash.slice(0, 12) });
      } else if (STANDALONE_EXTS.has(ext)) {
        const buf = readFileSync(full);
        const hash = sha256Buffer(buf);
        if (existingAssetHashes.has(hash)) {
          skipped.push({ file: full, reason: `duplicate SHA-256 of ${basename(existingAssetHashes.get(hash))}` });
          continue;
        }
        const base = sanitizeSlug(basename(name, ext));
        let destName = `${base}${ext}`;
        let destPath = join(ASSETS_DIR, destName);
        if (existsSync(destPath)) {
          destName = `${base}-${hash.slice(0, 6)}${ext}`;
          destPath = join(ASSETS_DIR, destName);
        }
        copyFileSync(full, destPath);
        existingAssetHashes.set(hash, destPath);
        imported.push({ from: full, to: toPosixRelative(destPath), hash: hash.slice(0, 12) });
      }
    }
  }

  for (const item of imported) {
    console.log(`[import] ${item.from} -> ${item.to} (${item.hash})`);
  }
  for (const item of skipped) {
    console.log(`[skip]   ${item.file} (${item.reason})`);
  }
}

function normalizeSuite(rawData, meta) {
  const b = rawData.brand || {};
  const pal = {
    darkBgTop: b.palette?.darkBgTop || '#1A1D24',
    darkBgBottom: b.palette?.darkBgBottom || '#0C0D10',
    lightBg: b.palette?.lightBg || '#F7F7F8',
    accentDark: b.palette?.accentDark || '#F0A32A',
    accentLight: b.palette?.accentLight || '#D97706',
    inkDark: b.palette?.inkDark || '#F5F6F8',
    inkLight: b.palette?.inkLight || '#111216',
  };
  const { displayZh, displayEn } = normalizeDisplayNames(b);
  const slug = sanitizeSlug(b.slug || displayEn || meta.fallbackSlug);
  const color = colorFamilyFromHex(pal.accentDark);
  const principles = Array.isArray(rawData.principles) && rawData.principles.length === 7
    ? rawData.principles.map((p) => ({ name: String(p.name || ''), desc: String(p.desc || '') }))
    : [
        { name: '1. 独特性', desc: '是否摆脱高频模板符号' },
        { name: '2. 辨识度', desc: '16px / 远距瞬间可辨' },
        { name: '3. 延展性', desc: '暗/亮/单色/印制通吃' },
        { name: '4. 记忆度', desc: '5 秒餐巾纸默画测试' },
        { name: '5. 普适性', desc: '超越单一功能、跨语言' },
        { name: '6. 前瞻性', desc: '10 年后依然不过时' },
        { name: '7. 简洁性', desc: '无多余修饰与渐变依赖' },
      ];

  const obsidianColors = { main: pal.accentDark, arm: pal.inkDark, core: pal.accentDark };
  const paperColors = { main: pal.inkLight, arm: pal.inkLight, core: pal.accentLight };
  const monoDarkColors = { main: '#111216', arm: '#111216', core: '#111216' };
  const monoLightColors = { main: '#FFFFFF', arm: '#FFFFFF', core: '#FFFFFF' };

  const gridThemeDark = { stroke: hexToRgba(pal.accentDark, 0.62), axis: 'rgba(125,211,252,0.52)' };
  const gridThemeLight = { stroke: hexToRgba(pal.accentLight, 0.64), axis: 'rgba(3,105,161,0.48)' };

  const proposals = (rawData.proposals || []).map((pr, idx) => {
    const safeRender = (fn, arg) => {
      if (typeof fn !== 'function') return '';
      try {
        return String(fn(arg) || '').trim();
      } catch {
        return '';
      }
    };
    const scores = Array.isArray(pr.scores) && pr.scores.length === 7
      ? pr.scores.map((n) => Number(n) || 0)
      : [4, 4, 4, 4, 4, 4, 4];
    const totalScore = scores.reduce((a, c) => a + c, 0);
    return {
      id: String(pr.id || String.fromCharCode(97 + idx)),
      tag: String(pr.tag || `方案 ${idx + 1}`),
      archetype: String(pr.archetype || ''),
      recommended: Boolean(pr.recommended),
      title: String(pr.title || `提案 ${idx + 1}`),
      enTitle: String(pr.enTitle || ''),
      summary: String(pr.summary || ''),
      whyDesigned: Array.isArray(pr.whyDesigned) ? pr.whyDesigned.map(String) : [],
      traits: Array.isArray(pr.traits) ? pr.traits.map(String) : [],
      paletteNote: String(pr.paletteNote || ''),
      scores,
      totalScore,
      avgScore: Number((totalScore / 7).toFixed(2)),
      glyphs: {
        obsidian: safeRender(pr.renderGlyph, obsidianColors),
        paper: safeRender(pr.renderGlyph, paperColors),
        monoDark: safeRender(pr.renderGlyph, monoDarkColors),
        monoLight: safeRender(pr.renderGlyph, monoLightColors),
      },
      grids: {
        dark: safeRender(pr.renderGrid, gridThemeDark),
        light: safeRender(pr.renderGrid, gridThemeLight),
      },
    };
  });

  const legacy = rawData.legacy && rawData.legacy.enabled
    ? {
        enabled: true,
        label: String(rawData.legacy.label || '旧版 LOGO'),
        note: String(rawData.legacy.note || ''),
        scores: Array.isArray(rawData.legacy.scores) ? rawData.legacy.scores.map(Number) : [],
        svgInner: String(rawData.legacy.svgInner || '').trim(),
      }
    : { enabled: false };

  return {
    suiteId: meta.suiteId,
    source: meta.source,
    sourceFile: meta.sourceFile,
    href: meta.href,
    hashShort: meta.hashShort,
    slug,
    displayZh,
    displayEn,
    editionTag: color.tag,
    editionLabel: color.label,
    tagline: String(b.tagline || ''),
    repoLabel: String(b.repoLabel || ''),
    date: String(b.date || ''),
    palette: pal,
    principles,
    legacy,
    proposals,
  };
}

function buildData() {
  ensureDir(PROPOSALS_DIR);
  ensureDir(ASSETS_DIR);

  const suites = [];
  const seenHashes = new Set();

  // 1. User-imported suites from showcase/proposals/ first
  const proposalFiles = readdirSync(PROPOSALS_DIR)
    .filter((f) => f.toLowerCase().endsWith('.html'))
    .sort((a, b) => a.localeCompare(b, 'en'));

  for (const name of proposalFiles) {
    const full = join(PROPOSALS_DIR, name);
    if (!statSync(full).isFile()) continue;
    const buf = readFileSync(full);
    const hash = sha256Buffer(buf);
    if (seenHashes.has(hash)) continue;
    const data = extractLogoStudioData(buf.toString('utf8'), name);
    if (!data) {
      console.warn(`[warn] Skipping unrecognized HTML in showcase/proposals: ${name}`);
      continue;
    }
    seenHashes.add(hash);
    const baseId = sanitizeSlug(basename(name, '.html'));
    suites.push(normalizeSuite(data, {
      suiteId: baseId,
      source: BUILTIN_PROPOSAL_FILES.has(name) ? 'builtin' : 'imported',
      sourceFile: name,
      href: toPosixRelative(full),
      hashShort: hash.slice(0, 10),
      fallbackSlug: baseId,
    }));
  }

  // Assign clean disambiguated suiteIds if duplicates ever occur
  const idCounts = new Map();
  for (const s of suites) {
    const count = idCounts.get(s.suiteId) || 0;
    idCounts.set(s.suiteId, count + 1);
    if (count > 0) s.suiteId = `${s.suiteId}-${s.hashShort.slice(0, 6)}`;
  }

  // 3. Standalone assets in showcase/assets/
  const standaloneAssets = readdirSync(ASSETS_DIR)
    .filter((f) => STANDALONE_EXTS.has(extname(f).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, 'en'))
    .map((name) => {
      const full = join(ASSETS_DIR, name);
      const ext = extname(name).toLowerCase().slice(1);
      return {
        id: `asset-${sanitizeSlug(basename(name, extname(name)))}`,
        name,
        title: basename(name, extname(name)),
        ext,
        href: toPosixRelative(full),
        svgRaw: ext === 'svg' ? readFileSync(full, 'utf8') : null,
      };
    });

  const inspirationHighlights = loadInspirationHighlights();

  const totalProposals = suites.reduce((sum, s) => sum + s.proposals.length, 0);
  const recommendedCount = suites.reduce(
    (sum, s) => sum + s.proposals.filter((p) => p.recommended).length,
    0,
  );
  const payload = {
    generatedAt: new Date().toISOString().slice(0, 10),
    stats: {
      suiteCount: suites.length,
      proposalCount: totalProposals,
      recommendedCount,
      standaloneCount: standaloneAssets.length,
      inspirationCount: 141,
    },
    suites,
    standaloneAssets,
    inspirationHighlights,
  };

  const out = [
    '// Auto-generated by scripts/build-showcase.mjs — do not edit manually.',
    '// Classic global assignment so index.html works seamlessly via file:// and HTTP.',
    `window.__BAILI_SHOWCASE_DATA__ = ${JSON.stringify(payload, null, 2)};`,
    '',
  ].join('\n');

  writeFileSync(DATA_JS_PATH, out, 'utf8');
  console.log(
    `[done] Wrote ${toPosixRelative(DATA_JS_PATH)} — ${suites.length} suite(s), ${totalProposals} proposal(s), ${standaloneAssets.length} standalone asset(s).`,
  );
}

function loadInspirationHighlights() {
  if (!existsSync(INSPIRATION_CATALOG_PATH)) return [];
  try {
    const catalog = JSON.parse(readFileSync(INSPIRATION_CATALOG_PATH, 'utf8'));
    if (!Array.isArray(catalog)) return [];
    const byFile = new Map(catalog.map((rec) => [rec.file, rec]));
    const out = [];
    for (const file of CURATED_HIGHLIGHT_FILES) {
      const rec = byFile.get(file);
      if (!rec) continue;
      out.push({
        file: rec.file,
        brand: rec.brand,
        mark_type: rec.mark_type,
        techniques: Array.isArray(rec.techniques) ? rec.techniques : [],
        geometry: Array.isArray(rec.geometry) ? rec.geometry : [],
        n_colors: rec.n_colors ?? 1,
        anchors: rec.anchors ?? 0,
        note: String(rec.note || ''),
        svgHref: `./inspiration/svg/${rec.file}`,
      });
    }
    return out;
  } catch {
    return [];
  }
}

const { fromDirs } = parseArgs(process.argv.slice(2));
if (fromDirs.length > 0) {
  importFromDirectories(fromDirs);
}
buildData();
