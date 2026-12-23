#!/usr/bin/env node
// Zero-dependency CLI to search the bundled 141 exemplary logo inspiration library
// (or any schema-compatible external library via --library or BAILI_LOGO_LIBRARY_DIR).
// All SVG marks are trademarks of their respective owners — study structure only, never copy.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const DEFAULT_LIB_DIR = resolve(SCRIPT_DIR, '../assets/inspiration');

const LABELS = {
  mark_type: {
    abstract: '抽象符号',
    pictorial: '具象简形',
    letterform: '首字母标志',
    wordmark: '纯文字标',
    combination: '图文组合',
    mascot: '极简吉祥物',
    emblem: '徽章印章',
    lettermark: '字母缩写',
  },
  techniques: {
    'negative-space': '负空间切割',
    'hidden-meaning': '双关隐喻',
    'geometric-construction': '几何构造',
    containment: '容器包框',
    'modular-repetition': '模块重复',
    'line-monoline': '等粗单线',
    'color-segments': '色块分段',
    'radial-symmetry': '径向对称',
    'letter-substitution': '字母替换',
    'mirror-symmetry': '镜像对称',
    gradient: '渐变过渡',
    'isometric-3d': '等距立体',
    'dimensional-shading': '平面明暗',
    'overlap-transparency': '叠层透明',
    'speech-bubble': '气泡语义',
    arrow: '箭头动势',
    'stacked-layers': '层叠结构',
    'infinity-loop': '无限循环',
    'motion-lines': '速度动线',
    ligature: '连字合体',
    pixel: '像素网格',
    'bracket-code': '代码括号',
    'impossible-figure': '不可能图形',
    'hand-drawn': '手绘肌理',
  },
  geometry: {
    circle: '圆形',
    organic: '有机曲线',
    triangle: '三角形',
    'grid-modular': '模块网格',
    square: '正方形',
    'rounded-square': '圆角方形',
    radial: '放射结构',
    freeform: '自由形态',
    hexagon: '六边形',
    diamond: '菱形',
    shield: '盾形',
    star: '星形',
  },
  industry: {
    'developer-tools': '开发工具',
    'framework-library': '框架与库',
    'os-platform': '操作系统与平台',
    'programming-language': '编程语言',
    'social-communication': '社交与协作通讯',
    'marketing-analytics': '营销与分析',
    'payments-fintech': '支付与金融科技',
    'cloud-infrastructure': '云与基础设施',
    'media-entertainment': '媒体与娱乐',
    'productivity-collaboration': '效率与协作',
    'hardware-devices': '硬件与设备',
    'design-creative': '设计与创意',
    'hosting-cdn': '托管与 CDN',
    'testing-monitoring': '测试与监控',
    'database-data': '数据库与数据',
    'security-identity': '安全与身份',
    'open-source-community': '开源社区',
    'ai-ml': 'AI 与机器学习',
    gaming: '游戏',
    'travel-transport': '出行与交通',
    education: '教育',
    'ecommerce-retail': '电商与零售',
    'finance-banking': '传统金融',
    health: '健康',
    other: '其他',
  },
  primary_family: {
    mono: '黑白单色',
    multi: '多色组合',
    blue: '蓝色系',
    red: '红色系',
    green: '绿色系',
    cyan: '青色系',
    orange: '橙色系',
    purple: '紫色系',
    yellow: '黄色系',
    pink: '粉色系',
    black: '黑色',
    white: '白色',
    gray: '灰色',
  },
  aspect_class: {
    square: '方形',
    wide: '宽幅',
    horizontal: '横向',
    'extra-wide': '超宽',
    tall: '竖向',
  },
};

function zhLabel(group, key) {
  return LABELS[group]?.[key] || key;
}

function fmtWithZh(group, key) {
  const zh = LABELS[group]?.[key];
  return zh ? `${zh} (${key})` : key;
}

function printHelp() {
  console.log(`baili-logo 灵感库检索工具（零依赖 Node.js 18+）

用法:
  node search-inspiration.mjs [筛选参数...]

常用参数:
  --library <dir>           指定参考库目录（默认内置 assets/inspiration，或环境变量 BAILI_LOGO_LIBRARY_DIR）
  --type <type>             标志类型: abstract|pictorial|letterform|wordmark|combination|mascot|emblem|lettermark
  --symbol-type <type>      图文组合中的符号类型
  --technique <t1,t2>       构造技法（逗号分隔为 AND），如 negative-space,hidden-meaning
  --geometry <g1,g2>        几何基底（逗号分隔为 AND），如 circle,square
  --industry <industry>     行业领域，如 developer-tools, payments-fintech
  --color <family>          包含的色系（匹配 color_families 或 primary_family）
  --primary-color <family>  主色系，如 mono, multi, blue, red, orange, green...
  --max-colors <n>          最多颜色数
  --min-colors <n>          最少颜色数
  --aspect <class>          画幅比例: square|wide|horizontal|extra-wide|tall
  --variant <main|icon>     变体类型: main|icon
  --mood <mood>             情绪关键词（如 technical, friendly, bold）
  --subject <text>          画面主体子串匹配（如 bird, shield, cube, letter a）
  --query <words>           多关键词 AND 匹配（匹配文件名、主体、备注、中英文技法/几何/行业）
  --no-gradient             仅看无渐变标志
  --exemplary               仅看 exemplary 典范标志（指向外部全量库时有用）
  --limit <n>               返回数量上限（默认 20）
  --format <fmt>            输出格式: table | paths | json（默认 table）
  --summary                 统计匹配集合的行业俗套与分布，并对比 stats.json 全量基线
  --list-values             列出所有可用的筛选维度、中文名与计数
  -h, --help                显示本帮助

示例:
  node search-inspiration.mjs --list-values
  node search-inspiration.mjs --technique negative-space --limit 8
  node search-inspiration.mjs --industry developer-tools --summary
  node search-inspiration.mjs --subject "rocket" --format json
`);
}

function parseArgs(argv) {
  const opts = {
    limit: 20,
    format: 'table',
    noGradient: false,
    exemplary: false,
    summary: false,
    listValues: false,
    help: false,
  };
  const valueFlags = new Set([
    '--library',
    '--type',
    '--symbol-type',
    '--technique',
    '--geometry',
    '--industry',
    '--color',
    '--primary-color',
    '--max-colors',
    '--min-colors',
    '--aspect',
    '--variant',
    '--mood',
    '--subject',
    '--query',
    '--limit',
    '--format',
  ]);
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') opts.help = true;
    else if (arg === '--no-gradient') opts.noGradient = true;
    else if (arg === '--exemplary') opts.exemplary = true;
    else if (arg === '--summary') opts.summary = true;
    else if (arg === '--list-values') opts.listValues = true;
    else if (valueFlags.has(arg)) {
      if (i + 1 >= argv.length) {
        console.error(`参数 ${arg} 缺少取值`);
        process.exit(1);
      }
      const key = arg.slice(2).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
      opts[key] = argv[++i];
    } else {
      console.error(`未知参数: ${arg}（使用 --help 查看用法）`);
      process.exit(1);
    }
  }
  opts.limit = Number.parseInt(String(opts.limit), 10);
  if (!Number.isFinite(opts.limit) || opts.limit <= 0) opts.limit = 20;
  if (opts.maxColors !== undefined) opts.maxColors = Number.parseInt(String(opts.maxColors), 10);
  if (opts.minColors !== undefined) opts.minColors = Number.parseInt(String(opts.minColors), 10);
  if (!['table', 'paths', 'json'].includes(opts.format)) {
    console.error(`不支持的 --format 取值: ${opts.format}（仅支持 table / paths / json）`);
    process.exit(1);
  }
  return opts;
}

function countBy(items) {
  const map = new Map();
  for (const item of items) {
    if (!item) continue;
    map.set(item, (map.get(item) || 0) + 1);
  }
  return [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

function resolveNearValue(flag, val, known) {
  if (!val) return val;
  if (known.includes(val)) return val;
  const low = val.toLowerCase();
  const close = known.filter((k) => k.toLowerCase().includes(low) || low.includes(k.toLowerCase()));
  if (close.length === 1) {
    console.error(`(${flag} '${val}' -> '${close[0]}')`);
    return close[0];
  }
  const hint = (close.length ? close : known).join(', ');
  console.error(`未知 ${flag} 取值 '${val}'。可选: ${hint}`);
  process.exit(1);
}

function resolveMultiValue(flag, raw, known) {
  if (!raw) return null;
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((part) => resolveNearValue(flag, part, known));
}

function loadJson(filePath) {
  return JSON.parse(readFileSync(filePath, 'utf8'));
}

function matches(r, o) {
  if (o.type && r.mark_type !== o.type) return false;
  if (o.symbolType && r.symbol_type !== o.symbolType) return false;
  if (o.techniqueList && !o.techniqueList.every((t) => (r.techniques || []).includes(t))) return false;
  if (o.geometryList && !o.geometryList.every((g) => (r.geometry || []).includes(g))) return false;
  if (o.industry && r.industry !== o.industry) return false;
  if (o.color) {
    const fams = [...(r.color_families || []), r.primary_family];
    if (!fams.includes(o.color)) return false;
  }
  if (o.primaryColor && r.primary_family !== o.primaryColor) return false;
  if (Number.isFinite(o.maxColors) && (r.n_colors ?? 99) > o.maxColors) return false;
  if (Number.isFinite(o.minColors) && (r.n_colors ?? 0) < o.minColors) return false;
  if (o.aspect && r.aspect_class !== o.aspect) return false;
  if (o.variant && r.variant !== o.variant) return false;
  if (o.mood && !(r.mood || []).some((m) => String(m).toLowerCase() === o.mood.toLowerCase())) return false;
  if (o.exemplary && !r.exemplary) return false;
  if (o.noGradient && r.gradients) return false;
  if (o.subject && !String(r.subject || '').toLowerCase().includes(o.subject.toLowerCase())) return false;
  if (o.query) {
    const techZh = (r.techniques || []).map((t) => `${t} ${zhLabel('techniques', t)}`).join(' ');
    const geoZh = (r.geometry || []).map((g) => `${g} ${zhLabel('geometry', g)}`).join(' ');
    const indZh = `${r.industry || ''} ${zhLabel('industry', r.industry)}`;
    const typeZh = `${r.mark_type || ''} ${zhLabel('mark_type', r.mark_type)}`;
    const hay = [r.file, r.brand, r.subject, r.note, (r.mood || []).join(' '), techZh, geoZh, indZh, typeZh]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    const words = o.query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.every((w) => hay.includes(w))) return false;
  }
  return true;
}

function printSummary(rows, total, stats) {
  const n = rows.length;
  console.log(`匹配 ${n} / ${total} 条参考标志\n`);
  if (!n) return;

  const printBlock = (title, entries, group, limit = 10) => {
    if (!entries.length) return;
    console.log(title);
    for (const [k, cnt] of entries.slice(0, limit)) {
      const pct = ((cnt / n) * 100).toFixed(1).padStart(5);
      console.log(`  ${fmtWithZh(group, k).padEnd(36)} ${String(cnt).padStart(4)}  ${pct}%`);
    }
    console.log('');
  };

  printBlock('标志类型 (mark_type):', countBy(rows.map((r) => r.mark_type)), 'mark_type');
  printBlock('主色系 (primary_family):', countBy(rows.map((r) => r.primary_family)), 'primary_family');
  printBlock('构造技法 (techniques):', countBy(rows.flatMap((r) => r.techniques || [])), 'techniques', 12);
  printBlock('几何基底 (geometry):', countBy(rows.flatMap((r) => r.geometry || [])), 'geometry');

  const fewColors = rows.filter((r) => (r.n_colors ?? 99) <= 2).length;
  const grads = rows.filter((r) => r.gradients).length;
  console.log(`色彩特征: ${Math.round((fewColors / n) * 100)}% 使用 1~2 色；渐变占比 ${Math.round((grads / n) * 100)}%。`);

  const anchors = rows
    .map((r) => r.anchors)
    .filter((v) => typeof v === 'number' && Number.isFinite(v))
    .sort((a, b) => a - b);
  if (anchors.length) {
    const med = anchors[Math.floor(anchors.length / 2)];
    console.log(`锚点复杂度: 匹配集中位数约 ${med}（越低越凝练）。`);
  }

  if (stats) {
    console.log(`\n全量基线参考（stats.json，样本数 ${stats.count}）:`);
    if (stats.anchors_square?.median != null) {
      console.log(`  方形图标锚点中位数: ${stats.anchors_square.median}（p25=${stats.anchors_square.p25}, p75=${stats.anchors_square.p75}）`);
    }
    if (stats.n_colors_all?.median != null) {
      console.log(`  配色数中位数: ${stats.n_colors_all.median}；渐变整体占比: ${Math.round((stats.gradient_share || 0) * 100)}%`);
    }
  }

  const ex = rows.filter((r) => r.exemplary).slice(0, 10).map((r) => r.file);
  if (ex.length) {
    console.log(`\n典范代表: ${ex.join(', ')}`);
  }
  console.log('\n解读提示: 高频出现的类型/色系/几何通常代表该行业视觉俗套；刻意避开它们更容易建立独特辨识度。');
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    return;
  }

  const libDir = resolve(opts.library || process.env.BAILI_LOGO_LIBRARY_DIR || DEFAULT_LIB_DIR);
  const catalogPath = join(libDir, 'catalog.json');
  const svgDir = join(libDir, 'svg');
  const statsPath = join(libDir, 'stats.json');

  if (!existsSync(catalogPath)) {
    console.error(`未找到 catalog.json: ${catalogPath}`);
    process.exit(1);
  }

  const catalog = loadJson(catalogPath);
  const stats = existsSync(statsPath) ? loadJson(statsPath) : null;

  if (opts.listValues) {
    console.log(`参考库目录: ${libDir}（共 ${catalog.length} 条记录）\n`);
    for (const [field, group] of [
      ['mark_type', 'mark_type'],
      ['industry', 'industry'],
      ['primary_family', 'primary_family'],
      ['aspect_class', 'aspect_class'],
    ]) {
      const entries = countBy(catalog.map((r) => r[field]));
      console.log(`${field}:`);
      console.log('  ' + entries.map(([k, c]) => `${fmtWithZh(group, k)}[${c}]`).join(', '));
      console.log('');
    }
    for (const [field, group] of [
      ['techniques', 'techniques'],
      ['geometry', 'geometry'],
    ]) {
      const entries = countBy(catalog.flatMap((r) => r[field] || []));
      console.log(`${field}:`);
      console.log('  ' + entries.map(([k, c]) => `${fmtWithZh(group, k)}[${c}]`).join(', '));
      console.log('');
    }
    const moods = countBy(catalog.flatMap((r) => (r.mood || []).map((m) => String(m).toLowerCase()))).slice(0, 24);
    console.log('mood (top 24):');
    console.log('  ' + moods.map(([k, c]) => `${k}[${c}]`).join(', '));
    return;
  }

  // Validate & forgive near-miss values
  if (opts.type) opts.type = resolveNearValue('--type', opts.type, [...new Set(catalog.map((r) => r.mark_type).filter(Boolean))]);
  if (opts.symbolType) {
    opts.symbolType = resolveNearValue('--symbol-type', opts.symbolType, [...new Set(catalog.map((r) => r.symbol_type).filter(Boolean))]);
  }
  if (opts.industry) opts.industry = resolveNearValue('--industry', opts.industry, [...new Set(catalog.map((r) => r.industry).filter(Boolean))]);
  if (opts.primaryColor) {
    opts.primaryColor = resolveNearValue('--primary-color', opts.primaryColor, [...new Set(catalog.map((r) => r.primary_family).filter(Boolean))]);
  }
  if (opts.aspect) {
    opts.aspect = resolveNearValue('--aspect', opts.aspect, [...new Set(catalog.map((r) => r.aspect_class).filter(Boolean))]);
  }
  if (opts.technique) {
    opts.techniqueList = resolveMultiValue('--technique', opts.technique, [...new Set(catalog.flatMap((r) => r.techniques || []))]);
  }
  if (opts.geometry) {
    opts.geometryList = resolveMultiValue('--geometry', opts.geometry, [...new Set(catalog.flatMap((r) => r.geometry || []))]);
  }

  const rows = catalog
    .filter((r) => matches(r, opts))
    .sort((a, b) => {
      const exDiff = (b.exemplary ? 1 : 0) - (a.exemplary ? 1 : 0);
      if (exDiff !== 0) return exDiff;
      const ancDiff = (a.anchors ?? 999999) - (b.anchors ?? 999999);
      if (ancDiff !== 0) return ancDiff;
      return a.file.localeCompare(b.file);
    });

  if (opts.summary) {
    printSummary(rows, catalog.length, stats);
    return;
  }

  const shown = rows.slice(0, opts.limit);
  if (opts.format === 'json') {
    console.log(JSON.stringify(shown, null, 2));
    return;
  }
  if (opts.format === 'paths') {
    for (const r of shown) console.log(join(svgDir, r.file));
    return;
  }

  console.log(`共匹配 ${rows.length} 条，展示前 ${shown.length} 条（★ = 典范；SVG 目录: ${svgDir}）`);
  console.log('声明: 仅用于学习结构与技法，所有标志均为原权利人商标，严禁抄袭或描摹。\n');
  for (const r of shown) {
    const star = r.exemplary ? '★' : ' ';
    const kind = zhLabel('mark_type', r.mark_type) + (r.symbol_type ? '/' + zhLabel('mark_type', r.symbol_type) : '');
    const techs = (r.techniques || []).map((t) => zhLabel('techniques', t)).join('、') || '-';
    const cols = `${r.n_colors ?? '?'}色`;
    const anc = `${r.anchors ?? '?'}锚点`;
    console.log(`${star} ${r.file.padEnd(28)} ${kind.padEnd(10)} ${cols.padEnd(4)} ${anc.padEnd(7)} ${r.subject || ''}`);
    console.log(`    技法: ${techs} | 行业: ${zhLabel('industry', r.industry)}`);
    if (r.note) console.log(`    要点: ${r.note}`);
  }
}

main();
