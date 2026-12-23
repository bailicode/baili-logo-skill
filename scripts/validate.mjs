#!/usr/bin/env node
// Zero-dependency validator for baili-logo-skill.
// Verifies skill structure, SKILL.md frontmatter/line budget/links,
// zero-CDN self-contained HTML, SVG output validity, ICO header, and ZIP integrity.
import { readFileSync, existsSync, writeFileSync, unlinkSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const fail = (msg) => errors.push(msg);

const requiredFiles = [
  'LICENSE',
  'README.md',
  'README.en.md',
  'scripts/validate.mjs',
  'skills/baili-logo/SKILL.md',
  'skills/baili-logo/references/seven-principles.md',
  'skills/baili-logo/references/consensus-interview.md',
  'skills/baili-logo/references/inspiration-library.md',
  'skills/baili-logo/references/delivery-and-rollout.md',
  'skills/baili-logo/scripts/search-inspiration.mjs',
  'skills/baili-logo/assets/inspiration/NOTICE.md',
  'skills/baili-logo/assets/inspiration/catalog.json',
  'skills/baili-logo/assets/inspiration/stats.json',
  'skills/baili-logo/templates/logo-proposals.template.html',
  'skills/baili-logo/examples/baili-desk/CASE-STUDY.md',
];

for (const rel of requiredFiles) {
  if (!existsSync(join(ROOT, rel))) fail(`missing required file: ${rel}`);
}

// 1. Validate SKILL.md frontmatter, length, and local links
const skillPath = join(ROOT, 'skills/baili-logo/SKILL.md');
if (existsSync(skillPath)) {
  const raw = readFileSync(skillPath, 'utf8');
  const lines = raw.split(/\r?\n/);
  if (lines.length > 100) fail(`SKILL.md exceeds 100 lines (${lines.length})`);

  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) {
    fail('SKILL.md missing YAML frontmatter');
  } else {
    const body = fm[1];
    if (!/^name:\s*baili-logo\s*$/m.test(body)) fail('SKILL.md frontmatter name must be baili-logo');
    const descMatch = body.match(/description:\s*>?-?\s*\r?\n?([\s\S]*?)(?:\r?\n\w+:|$)/);
    const desc = descMatch ? descMatch[1].replace(/\r?\n\s*/g, ' ').trim() : '';
    if (!desc) fail('SKILL.md frontmatter missing description');
    if (desc.length > 1024) fail(`SKILL.md description exceeds 1024 chars (${desc.length})`);
    if (!/Use when/i.test(desc)) fail('SKILL.md description should include "Use when..." triggers');
  }

  for (const m of raw.matchAll(/\[[^\]]+\]\(([^)#]+)\)/g)) {
    const target = m[1];
    if (/^https?:\/\//.test(target)) continue;
    const resolved = resolve(dirname(skillPath), target);
    if (!existsSync(resolved)) fail(`SKILL.md broken link: ${target}`);
  }
}

// 2. Validate HTML files (zero external CDN, pure engine VM tests, ZIP/ICO binary verification)
const htmlTargets = [
  'skills/baili-logo/templates/logo-proposals.template.html',
];

function makeDomStub() {
  const noop = () => {};
  const stubEl = () => ({
    textContent: '',
    innerHTML: '',
    dataset: {},
    style: {},
    value: '',
    disabled: false,
    classList: { add: noop, remove: noop },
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

for (const rel of htmlTargets) {
  const full = join(ROOT, rel);
  if (!existsSync(full)) continue;
  const html = readFileSync(full, 'utf8');

  // Zero external CDN / HTTP(S) asset references
  for (const tagMatch of html.matchAll(/<(?:script|link|img)\b[^>]*\b(?:src|href)=["']([^"']+)["'][^>]*>/gi)) {
    const url = tagMatch[1];
    if (/^https?:\/\//i.test(url)) fail(`${rel}: external URL forbidden -> ${url}`);
  }
  if (/fonts\.googleapis\.com|tailwindcss\.min\.js|unpkg\.com|jsdelivr\.net/i.test(html)) {
    fail(`${rel}: contains forbidden external CDN reference`);
  }

  // Extract inline <script>
  const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  if (!scriptMatch) {
    fail(`${rel}: missing inline <script> block`);
    continue;
  }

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
    console,
  };
  sandbox.window = sandbox;

  try {
    vm.runInNewContext(scriptMatch[1], sandbox, { filename: rel });
  } catch (err) {
    fail(`${rel}: inline JS runtime error -> ${err.message}`);
    continue;
  }

  const engine = sandbox.window.__BAILI_LOGO_ENGINE__;
  if (!engine) {
    fail(`${rel}: missing window.__BAILI_LOGO_ENGINE__`);
    continue;
  }

  const data = engine.LOGO_STUDIO_DATA;
  if (!data || !Array.isArray(data.proposals) || data.proposals.length < 3) {
    fail(`${rel}: LOGO_STUDIO_DATA.proposals must contain >= 3 proposals`);
    continue;
  }
  if (!Array.isArray(data.principles) || data.principles.length !== 7) {
    fail(`${rel}: LOGO_STUDIO_DATA.principles must contain exactly 7 principles`);
  }

  for (const p of data.proposals) {
    if (!Array.isArray(p.scores) || p.scores.length !== 7 || p.scores.some((n) => !Number.isInteger(n) || n < 1 || n > 5)) {
      fail(`${rel}: proposal ${p.id} must have 7 integer scores in [1..5]`);
    }
    if (!Array.isArray(p.whyDesigned) || p.whyDesigned.length === 0) {
      fail(`${rel}: proposal ${p.id} missing whyDesigned rationale list`);
    }

    for (const mode of ['obsidian', 'paper', 'mono-dark', 'mono-light']) {
      const svg = engine.buildStandaloneSVG(p, mode, 160, false);
      if (!svg.startsWith('<svg') || !svg.includes('xmlns="http://www.w3.org/2000/svg"')) {
        fail(`${rel}: proposal ${p.id} (${mode}) invalid SVG wrapper`);
      }
      if (/\b(undefined|NaN)\b/.test(svg)) {
        fail(`${rel}: proposal ${p.id} (${mode}) SVG contains undefined/NaN`);
      }
      if (/<use\b/i.test(svg)) {
        fail(`${rel}: proposal ${p.id} (${mode}) exported SVG must not rely on <use>`);
      }
    }

    const wmDark = engine.buildWordmarkSVG(p, 'dark');
    const bnDark = engine.buildReadmeBannerSVG(p, 'dark');
    if (!wmDark.startsWith('<svg') || !bnDark.startsWith('<svg') || /\b(undefined|NaN)\b/.test(wmDark + bnDark)) {
      fail(`${rel}: proposal ${p.id} invalid wordmark or banner SVG`);
    }
  }

  // Test ICO container structure
  const fakePng16 = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3, 4]);
  const fakePng32 = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 5, 6, 7, 8, 9]);
  const ico = engine.createIco([
    { size: 16, bytes: fakePng16 },
    { size: 32, bytes: fakePng32 },
  ]);
  const icoView = new DataView(ico.buffer);
  if (icoView.getUint16(0, true) !== 0 || icoView.getUint16(2, true) !== 1 || icoView.getUint16(4, true) !== 2) {
    fail(`${rel}: createIco produced invalid ICO header`);
  }

  // Test ZIP binary structure (both Node signature check & Python zipfile testzip if present)
  const testEntries = [
    { name: 'svg/logo-app-icon.svg', data: engine.buildStandaloneSVG(data.proposals[0], 'obsidian', 160, false) },
    { name: 'README-SNIPPET.md', data: engine.buildReadmeSnippet(data.proposals[0]) },
    { name: 'ico/favicon.ico', data: ico },
  ];
  const zipBytes = engine.createZip(testEntries);
  const zipView = new DataView(zipBytes.buffer);
  if (zipView.getUint32(0, true) !== 0x04034b50) {
    fail(`${rel}: createZip missing local header signature`);
  }
  if (zipView.getUint32(zipBytes.length - 22, true) !== 0x06054b50) {
    fail(`${rel}: createZip missing EOCD signature`);
  }

  if (rel.includes('logo-proposals.template.html')) {
    const tmpZip = join(tmpdir(), `baili-logo-validate-${Date.now()}.zip`);
    writeFileSync(tmpZip, zipBytes);
    try {
      const py = spawnSync('python', ['-c', `import zipfile, sys; z = zipfile.ZipFile(sys.argv[1]); bad = z.testzip(); assert bad is None, bad; assert len(z.namelist()) == 3, z.namelist(); print('py-zip-ok')`, tmpZip], {
        encoding: 'utf8',
      });
      if (py.status === 0 && py.stdout.includes('py-zip-ok')) {
        // verified by Python zipfile CRC & central directory check
      } else if (py.error && py.error.code === 'ENOENT') {
        // Python not installed; Node checks already passed
      } else {
        fail(`${rel}: Python zipfile verification failed -> ${(py.stderr || py.stdout).trim()}`);
      }
    } finally {
      try { unlinkSync(tmpZip); } catch {}
    }
  }
}

// 3. Validate curated inspiration library (141 exemplary SVGs, catalog, stats, CLI)
const inspDir = join(ROOT, 'skills/baili-logo/assets/inspiration');
const catalogPath = join(inspDir, 'catalog.json');
const statsPath = join(inspDir, 'stats.json');
const inspGuidePath = join(ROOT, 'skills/baili-logo/references/inspiration-library.md');
const searchScriptPath = join(ROOT, 'skills/baili-logo/scripts/search-inspiration.mjs');

const catalogFileSet = new Set();
if (existsSync(catalogPath)) {
  try {
    const cat = JSON.parse(readFileSync(catalogPath, 'utf8'));
    if (!Array.isArray(cat) || cat.length !== 141) {
      fail(`inspiration catalog.json must contain 141 records (got ${Array.isArray(cat) ? cat.length : 'non-array'})`);
    } else {
      for (const rec of cat) {
        if (!rec.file || !rec.brand || !rec.mark_type) {
          fail(`inspiration catalog record missing file/brand/mark_type: ${JSON.stringify(rec)}`);
          continue;
        }
        catalogFileSet.add(rec.file);
        const svgPath = join(inspDir, 'svg', rec.file);
        if (!existsSync(svgPath)) {
          fail(`inspiration missing SVG file: ${rec.file}`);
        } else {
          const svgRaw = readFileSync(svgPath, 'utf8');
          if (!/<svg\b/i.test(svgRaw)) fail(`inspiration invalid SVG content: ${rec.file}`);
        }
      }
    }
  } catch (err) {
    fail(`inspiration catalog.json parse error -> ${err.message}`);
  }
}

if (existsSync(statsPath)) {
  try {
    const st = JSON.parse(readFileSync(statsPath, 'utf8'));
    if (!st || typeof st.count !== 'number' || st.count < 141) {
      fail('inspiration stats.json missing valid count');
    }
  } catch (err) {
    fail(`inspiration stats.json parse error -> ${err.message}`);
  }
}

// Check every *.svg cited in inspiration-library.md exists in assets/inspiration/svg/
if (existsSync(inspGuidePath) && catalogFileSet.size > 0) {
  const guide = readFileSync(inspGuidePath, 'utf8');
  for (const m of guide.matchAll(/`([a-z0-9_-]+\.svg)`/gi)) {
    const fname = m[1];
    if (!catalogFileSet.has(fname)) fail(`inspiration-library.md cites missing SVG: ${fname}`);
  }
}

// Validate search-inspiration.mjs CLI
if (existsSync(searchScriptPath)) {
  const cliChecks = [
    ['--list-values'],
    ['--technique', 'negative-space', '--format', 'json', '--limit', '5'],
    ['--industry', 'developer-tools', '--summary'],
  ];
  for (const args of cliChecks) {
    const res = spawnSync(process.execPath, [searchScriptPath, ...args], { encoding: 'utf8' });
    if (res.status !== 0) {
      fail(`search-inspiration.mjs ${args.join(' ')} failed (exit ${res.status}): ${(res.stderr || res.stdout).trim()}`);
      continue;
    }
    if (args.includes('json')) {
      try {
        const parsed = JSON.parse(res.stdout);
        if (!Array.isArray(parsed) || parsed.length === 0) fail('search-inspiration.mjs json output empty');
      } catch (err) {
        fail(`search-inspiration.mjs invalid JSON output -> ${err.message}`);
      }
    }
  }
}

if (errors.length) {
  console.error(`validate.mjs: ${errors.length} error(s)`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`validate.mjs: OK (${requiredFiles.length} files, ${htmlTargets.length} HTML engines, SVG/ICO/ZIP + 141 inspiration library checks passed)`);
