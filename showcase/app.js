/* ============================================================================
   BAILI LOGO ATELIER — Interactive Showcase & Fluid Luminous Silk Engine
   Zero external dependencies. Works identically on file:// and HTTP/Pages.
   ============================================================================ */
(() => {
  'use strict';

  const RAW = window.__BAILI_SHOWCASE_DATA__ || {
    generatedAt: '',
    stats: { suiteCount: 0, proposalCount: 0, recommendedCount: 0, standaloneCount: 0, inspirationCount: 141 },
    suites: [],
    standaloneAssets: [],
    inspirationHighlights: [],
  };

  const INSP_LABELS = {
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
  };

  // Clone mutable runtime state so user drag-and-drop can append live
  const STATE = {
    suites: RAW.suites.slice(),
    standaloneAssets: (RAW.standaloneAssets || []).slice(),
    inspirationHighlights: (RAW.inspirationHighlights || []).slice(),
    pickedInsp: new Set(),
    inlineGalleryOpen: false,
    filterSuite: 'all',
    onlyRec: false,
    surfaceMode: 'obsidian', // 'obsidian' | 'paper' | 'mono-dark' | 'mono-light'
    xray: false,
    heroIdx: 0,
    heroXray: false,
    modalItemKey: null,
    modalSurface: 'obsidian',
    modalXray: false,
    pageTheme: 'dark',
    droppedCount: 0,
  };

  let uidSeq = 0;
  let heroTimer = null;

  // =========================================================================
  // Helpers: Escaping, UTF-8 Base64, Color Math
  // =========================================================================
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function hexToRgb(hex) {
    if (typeof hex !== 'string') return { r: 240, g: 163, b: 42 };
    const clean = hex.trim().replace(/^#/, '');
    if (!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(clean)) return { r: 240, g: 163, b: 42 };
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
    return {
      r: parseInt(full.slice(0, 2), 16),
      g: parseInt(full.slice(2, 4), 16),
      b: parseInt(full.slice(4, 6), 16),
    };
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function getAllItems() {
    const list = [];
    for (const s of STATE.suites) {
      for (const p of s.proposals) {
        list.push({
          key: `${s.suiteId}::${p.id}`,
          kind: 'proposal',
          suite: s,
          proposal: p,
        });
      }
    }
    return list;
  }

  function findItemByKey(key) {
    return getAllItems().find((it) => it.key === key) || null;
  }

  function toast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('is-show'), 2200);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      toast(label || '已复制到剪贴板');
    } catch {
      toast('复制失败，请手动选中复制');
    }
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
  }

  // =========================================================================
  // SVG Builders (unique gradient ID per render, zero <use> references)
  // =========================================================================
  function buildStandaloneSVG(suite, proposal, mode = 'obsidian', size = 160, includeGrid = false, extraClass = '') {
    const gradId = `sc-bg-${++uidSeq}`;
    const pal = suite.palette;
    const title = esc(`${suite.displayZh} · ${proposal.title}`);
    const cls = extraClass ? ` class="${extraClass}"` : '';

    let glyph = proposal.glyphs.obsidian;
    if (mode === 'paper') glyph = proposal.glyphs.paper || proposal.glyphs.obsidian;
    else if (mode === 'mono-dark') glyph = proposal.glyphs.monoDark || proposal.glyphs.obsidian;
    else if (mode === 'mono-light') glyph = proposal.glyphs.monoLight || proposal.glyphs.obsidian;
    else if (mode === 'mark-dark') glyph = proposal.glyphs.obsidian;

    const gridRaw = (mode === 'paper' || mode === 'mono-dark')
      ? (proposal.grids.light || '')
      : (proposal.grids.dark || '');
    const gridLayer = includeGrid && gridRaw ? `<g opacity="0.95">${gridRaw}</g>` : '';

    if (mode === 'obsidian') {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="${size}" height="${size}" role="img"${cls}><title>${title}</title><defs><linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${pal.darkBgTop}"/><stop offset="100%" stop-color="${pal.darkBgBottom}"/></linearGradient></defs><rect x="0" y="0" width="160" height="160" rx="36" fill="url(#${gradId})"/><rect x="1" y="1" width="158" height="158" rx="35" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="1.5"/><g transform="translate(80 80) scale(0.78) translate(-80 -80)">${glyph}${gridLayer}</g></svg>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="${size}" height="${size}" role="img"${cls}><title>${title}</title>${glyph}${gridLayer}</svg>`;
  }

  function buildWordmarkSVG(suite, proposal, theme = 'dark') {
    const isDark = theme === 'dark';
    const gradId = `sc-wm-${++uidSeq}`;
    const pal = suite.palette;
    const bg = isDark ? '#0D1117' : '#FFFFFF';
    const ink = isDark ? '#F5F6F8' : '#111216';
    const sub = isDark ? '#8B93A5' : '#5A6375';
    const glyph = isDark ? proposal.glyphs.obsidian : (proposal.glyphs.paper || proposal.glyphs.obsidian);
    const iconBlock = isDark
      ? `<defs><linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${pal.darkBgTop}"/><stop offset="100%" stop-color="${pal.darkBgBottom}"/></linearGradient></defs><g transform="translate(36 28) scale(0.65)"><rect x="0" y="0" width="160" height="160" rx="36" fill="url(#${gradId})"/><rect x="1" y="1" width="158" height="158" rx="35" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/><g transform="translate(80 80) scale(0.78) translate(-80 -80)">${glyph}</g></g>`
      : `<g transform="translate(36 28) scale(0.65)">${glyph}</g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 160" width="640" height="160" role="img"><title>${esc(suite.displayZh)} ${esc(suite.displayEn)}</title><rect x="0" y="0" width="640" height="160" rx="18" fill="${bg}"/>${iconBlock}<text x="166" y="84" fill="${ink}" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, PingFang SC, Microsoft YaHei, sans-serif" font-size="42" font-weight="700" letter-spacing="-0.5">${esc(suite.displayZh)}</text><text x="168" y="116" fill="${sub}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="17" font-weight="600" letter-spacing="4">${esc(suite.displayEn.toUpperCase())}</text></svg>`;
  }

  function svgToCanvasImage(svgString) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = (e) => reject(e);
      img.src = 'data:image/svg+xml;base64,' + utf8ToBase64(svgString);
    });
  }

  // =========================================================================
  // Fluid Luminous Silk Canvas Engine
  // =========================================================================
  const silk = {
    canvas: null,
    ctx: null,
    w: 0,
    h: 0,
    dpr: 1,
    t: 0,
    mx: 0.65,
    my: 0.32,
    tmx: 0.65,
    tmy: 0.32,
    c1: { r: 240, g: 163, b: 42 },
    tc1: { r: 240, g: 163, b: 42 },
    c2: { r: 34, g: 211, b: 238 },
    tc2: { r: 34, g: 211, b: 238 },
    raf: null,
  };

  function setAuraTarget(primaryHex, secondaryHex, textHex) {
    const p = hexToRgb(primaryHex || '#F0A32A');
    const s = hexToRgb(secondaryHex || '#22D3EE');
    silk.tc1 = p;
    silk.tc2 = s;
    const root = document.documentElement;
    root.style.setProperty('--aura-primary', primaryHex || '#F0A32A');
    root.style.setProperty('--aura-text', textHex || primaryHex || '#F0A32A');
    root.style.setProperty('--aura-secondary', secondaryHex || '#22D3EE');
    root.style.setProperty('--aura-rgb', `${p.r}, ${p.g}, ${p.b}`);
    root.style.setProperty('--aura-sec-rgb', `${s.r}, ${s.g}, ${s.b}`);
  }

  function resizeSilk() {
    if (!silk.canvas) return;
    silk.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    silk.w = window.innerWidth;
    silk.h = window.innerHeight;
    silk.canvas.width = Math.floor(silk.w * silk.dpr);
    silk.canvas.height = Math.floor(silk.h * silk.dpr);
    silk.ctx.setTransform(silk.dpr, 0, 0, silk.dpr, 0, 0);
  }

  function drawSilkFrame() {
    const { ctx, w, h } = silk;
    if (!ctx || w === 0 || h === 0) return;

    // Smooth color & pointer lerp
    silk.mx += (silk.tmx - silk.mx) * 0.035;
    silk.my += (silk.tmy - silk.my) * 0.035;
    for (const k of ['r', 'g', 'b']) {
      silk.c1[k] += (silk.tc1[k] - silk.c1[k]) * 0.04;
      silk.c2[k] += (silk.tc2[k] - silk.c2[k]) * 0.04;
    }

    const r1 = Math.round(silk.c1.r);
    const g1 = Math.round(silk.c1.g);
    const b1 = Math.round(silk.c1.b);
    const r2 = Math.round(silk.c2.r);
    const g2 = Math.round(silk.c2.g);
    const b2 = Math.round(silk.c2.b);
    const isLight = STATE.pageTheme === 'light';

    ctx.clearRect(0, 0, w, h);

    // 1. Soft drifting ambient blooms following pointer inertia
    const bx1 = w * (0.68 + (silk.mx - 0.5) * 0.14) + Math.sin(silk.t * 0.35) * 42;
    const by1 = h * (0.28 + (silk.my - 0.5) * 0.12) + Math.cos(silk.t * 0.28) * 32;
    const rad1 = ctx.createRadialGradient(bx1, by1, 10, bx1, by1, Math.max(w, h) * 0.44);
    rad1.addColorStop(0, `rgba(${r1}, ${g1}, ${b1}, ${isLight ? 0.14 : 0.17})`);
    rad1.addColorStop(0.55, `rgba(${r1}, ${g1}, ${b1}, ${isLight ? 0.04 : 0.05})`);
    rad1.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rad1;
    ctx.fillRect(0, 0, w, h);

    const bx2 = w * (0.22 - (silk.mx - 0.5) * 0.10) + Math.cos(silk.t * 0.24) * 56;
    const by2 = h * (0.72 - (silk.my - 0.5) * 0.08) + Math.sin(silk.t * 0.31) * 36;
    const rad2 = ctx.createRadialGradient(bx2, by2, 10, bx2, by2, Math.max(w, h) * 0.40);
    rad2.addColorStop(0, `rgba(${r2}, ${g2}, ${b2}, ${isLight ? 0.11 : 0.13})`);
    rad2.addColorStop(0.6, `rgba(${r2}, ${g2}, ${b2}, ${isLight ? 0.03 : 0.03})`);
    rad2.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rad2;
    ctx.fillRect(0, 0, w, h);

    // 2. Layered luminous flowing silk waves
    const waveConfigs = [
      { y: 0.30, amp: 56, freq: 0.0020, speed: 0.46, alpha: isLight ? 0.11 : 0.14, lw: 1.5, c: [r1, g1, b1] },
      { y: 0.36, amp: 72, freq: 0.0017, speed: -0.34, alpha: isLight ? 0.08 : 0.10, lw: 1.1, c: [r2, g2, b2] },
      { y: 0.52, amp: 48, freq: 0.0023, speed: 0.28, alpha: isLight ? 0.06 : 0.09, lw: 1.2, c: [r1, g1, b1] },
      { y: 0.68, amp: 64, freq: 0.0019, speed: -0.40, alpha: isLight ? 0.07 : 0.10, lw: 1.0, c: [r2, g2, b2] },
    ];

    for (let i = 0; i < waveConfigs.length; i++) {
      const cfg = waveConfigs[i];
      ctx.beginPath();
      const baseY = h * cfg.y + (silk.my - 0.5) * (24 + i * 10);
      const step = 18;
      for (let x = -20; x <= w + 20; x += step) {
        const phase = x * cfg.freq + silk.t * cfg.speed + i * 1.4;
        const y = baseY + Math.sin(phase) * cfg.amp + Math.cos(phase * 0.55 - silk.t * 0.22) * (cfg.amp * 0.38);
        if (x === -20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, `rgba(${cfg.c[0]}, ${cfg.c[1]}, ${cfg.c[2]}, 0)`);
      grad.addColorStop(0.28, `rgba(${cfg.c[0]}, ${cfg.c[1]}, ${cfg.c[2]}, ${cfg.alpha})`);
      grad.addColorStop(0.72, `rgba(${cfg.c[0]}, ${cfg.c[1]}, ${cfg.c[2]}, ${cfg.alpha * 0.85})`);
      grad.addColorStop(1, `rgba(${cfg.c[0]}, ${cfg.c[1]}, ${cfg.c[2]}, 0)`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = cfg.lw;
      ctx.stroke();
    }

    silk.t += 0.012;
  }

  function startSilkLoop() {
    silk.canvas = document.getElementById('silk-canvas');
    if (!silk.canvas) return;
    silk.ctx = silk.canvas.getContext('2d');
    if (!silk.ctx) return;
    resizeSilk();
    drawSilkFrame();

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    function tick() {
      if (!document.hidden) drawSilkFrame();
      silk.raf = requestAnimationFrame(tick);
    }
    silk.raf = requestAnimationFrame(tick);

    window.addEventListener('resize', resizeSilk, { passive: true });
    window.addEventListener('pointermove', (e) => {
      silk.tmx = e.clientX / Math.max(window.innerWidth, 1);
      silk.tmy = e.clientY / Math.max(window.innerHeight, 1);
    }, { passive: true });
  }

  // =========================================================================
  // Act I: Hero Telemetry & Orbital Spotlight Pedestal
  // =========================================================================
  function getFeaturedHeroItems() {
    const all = getAllItems();
    const recs = all.filter((it) => it.proposal.recommended);
    return recs.length ? recs.concat(all.filter((it) => !it.proposal.recommended).slice(0, 3)) : all.slice(0, 6);
  }

  function renderTelemetry() {
    const all = getAllItems();
    const elSuites = document.getElementById('stat-suites');
    const elLogos = document.getElementById('stat-logos');
    const elInsp = document.getElementById('stat-insp');
    if (elSuites) elSuites.textContent = String(STATE.suites.length).padStart(2, '0');
    if (elLogos) elLogos.textContent = String(all.length + STATE.standaloneAssets.length).padStart(2, '0');
    if (elInsp) elInsp.textContent = String(RAW.stats?.inspirationCount || 141);
  }

  function renderHeroSpotlight(animate = true) {
    const featured = getFeaturedHeroItems();
    if (!featured.length) return;
    STATE.heroIdx = ((STATE.heroIdx % featured.length) + featured.length) % featured.length;
    const item = featured[STATE.heroIdx];
    const { suite, proposal } = item;

    const card = document.getElementById('pedestal-card');
    const wrap = document.getElementById('spotlight-glyph');
    const brandEl = document.getElementById('pedestal-brand');
    const nameEl = document.getElementById('pedestal-name');
    const scoreEl = document.getElementById('pedestal-score');
    const coordEl = document.getElementById('pedestal-coord');
    const dotsEl = document.getElementById('orbital-dots');
    const xrayBtn = document.getElementById('hero-xray-btn');

    const pal = suite.palette;
    const secondary = pal.accentDark.toLowerCase() === '#22d3ee' ? '#F0A32A' : '#22D3EE';
    const textAccent = STATE.pageTheme === 'light' ? (pal.accentLight || '#0E7490') : pal.accentDark;
    setAuraTarget(pal.accentDark, secondary, textAccent);

    if (card) card.classList.toggle('is-xray', STATE.heroXray);
    if (xrayBtn) xrayBtn.dataset.active = String(STATE.heroXray);

    const applyContent = () => {
      if (wrap) {
        const mode = STATE.heroXray ? 'mark-dark' : (STATE.pageTheme === 'light' ? 'paper' : 'obsidian');
        wrap.innerHTML = buildStandaloneSVG(suite, proposal, mode, 176, STATE.heroXray);
        wrap.dataset.key = item.key;
      }
      if (brandEl) brandEl.textContent = `${suite.displayZh} · ${suite.editionLabel}`;
      if (nameEl) nameEl.textContent = proposal.title;
      if (scoreEl) scoreEl.textContent = `${proposal.totalScore} / 35`;
      if (coordEl) coordEl.textContent = `VIEWBOX 160×160 · ${String(STATE.heroIdx + 1).padStart(2, '0')}/${String(featured.length).padStart(2, '0')}`;
    };

    if (animate && wrap) {
      wrap.classList.add('is-swapping');
      setTimeout(() => {
        applyContent();
        wrap.classList.remove('is-swapping');
      }, 170);
    } else {
      applyContent();
    }

    if (dotsEl) {
      dotsEl.innerHTML = featured.map((f, i) => `
        <button type="button" class="orbital-dot${i === STATE.heroIdx ? ' is-active' : ''}" data-hero-dot="${i}" aria-label="切换至 ${esc(f.proposal.title)}" title="${esc(f.suite.displayZh + ' · ' + f.proposal.title)}"></button>
      `).join('');
    }
  }

  function resetHeroAutoCycle() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => {
      if (document.hidden || STATE.modalItemKey) return;
      STATE.heroIdx += 1;
      renderHeroSpotlight(true);
    }, 5200);
  }

  // =========================================================================
  // Act II: Full-Bleed Dual-Track Counter-Flowing Kinetic Stream
  // =========================================================================
  function renderMarquee() {
    const items = getAllItems();
    const rowTop = document.getElementById('marquee-top');
    const rowBottom = document.getElementById('marquee-bottom');
    if (!rowTop || !rowBottom || !items.length) return;

    // Ensure enough items for seamless wide-screen loop
    let pool = items.slice();
    while (pool.length < 9) pool = pool.concat(items);

    const buildTopTile = (it) => `
      <button type="button" class="stream-tile" data-open-key="${esc(it.key)}">
        <span class="stream-tile-icon">${buildStandaloneSVG(it.suite, it.proposal, 'obsidian', 64, false)}</span>
        <span class="stream-tile-body">
          <span class="stream-tile-meta">${esc(it.suite.displayZh)} · ${esc(it.suite.editionLabel)}</span>
          <span class="stream-tile-title">${esc(it.proposal.title)}</span>
          <span class="stream-tile-foot">
            <span class="stream-badge">${it.proposal.recommended ? '★ 首选推荐' : esc(it.proposal.tag)}</span>
            <span class="stream-score">${it.proposal.totalScore}/35</span>
          </span>
        </span>
      </button>
    `;

    const buildBottomTile = (it, idx) => {
      const isBlueprint = idx % 2 === 0;
      const svg = isBlueprint
        ? buildStandaloneSVG(it.suite, it.proposal, STATE.pageTheme === 'light' ? 'paper' : 'mark-dark', 64, true)
        : buildStandaloneSVG(it.suite, it.proposal, 'paper', 64, false);
      const cls = isBlueprint ? 'is-blueprint' : 'is-paper';
      const badge = isBlueprint ? 'X-RAY 构造线' : 'PAPER 纸感';
      return `
        <button type="button" class="stream-tile ${cls}" data-open-key="${esc(it.key)}">
          <span class="stream-tile-icon">${svg}</span>
          <span class="stream-tile-body">
            <span class="stream-tile-meta">${esc(it.suite.displayEn)} · ${esc(it.proposal.enTitle || it.proposal.tag)}</span>
            <span class="stream-tile-title">${esc(it.proposal.title)}</span>
            <span class="stream-tile-foot">
              <span class="stream-badge">${badge}</span>
              <span class="stream-score">${it.proposal.avgScore.toFixed(2)}</span>
            </span>
          </span>
        </button>
      `;
    };

    const topHtml = pool.map(buildTopTile).join('');
    rowTop.innerHTML = `<div class="marquee-track">${topHtml}</div><div class="marquee-track" aria-hidden="true">${topHtml}</div>`;

    const bottomPool = pool.slice().reverse();
    const botHtml = bottomPool.map(buildBottomTile).join('');
    rowBottom.innerHTML = `<div class="marquee-track">${botHtml}</div><div class="marquee-track" aria-hidden="true">${botHtml}</div>`;
  }

  // Subtle scroll-velocity skew response for kinetic marquee feel
  function bindScrollVelocity() {
    const vp = document.querySelector('.marquee-viewport');
    if (!vp) return;
    let lastY = window.scrollY;
    let settleTimer = null;
    window.addEventListener('scroll', () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      const tilt = Math.max(-2.6, Math.min(2.6, dy * -0.055));
      vp.style.setProperty('--marquee-tilt', `${tilt.toFixed(2)}deg`);
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        vp.style.setProperty('--marquee-tilt', '0deg');
      }, 140);
    }, { passive: true });
  }

  // =========================================================================
  // Act III: Filter Bar & Curated Brand Archive
  // =========================================================================
  function renderFilters() {
    const host = document.getElementById('suite-filters');
    if (!host) return;
    const total = getAllItems().length;
    const pills = [
      `<button type="button" class="filter-pill" data-suite-filter="all" data-active="${STATE.filterSuite === 'all'}">全部作品 <span class="count">${total}</span></button>`,
      ...STATE.suites.map((s) => `
        <button type="button" class="filter-pill" data-suite-filter="${esc(s.suiteId)}" data-active="${STATE.filterSuite === s.suiteId}">
          <span class="suite-swatch" style="background:${esc(s.palette.accentDark)}"></span>
          ${esc(s.displayZh)}<span class="hide-xs"> · ${esc(s.editionLabel)}</span>
          <span class="count">${s.proposals.length}</span>
        </button>
      `),
      `<button type="button" class="filter-pill rec-pill" data-rec-toggle="1" data-active="${STATE.onlyRec}">★ 首选推荐</button>`,
    ];
    host.innerHTML = pills.join('');
  }

  function renderArchive() {
    const container = document.getElementById('suites-container');
    if (!container) return;

    const visibleSuites = STATE.suites
      .filter((s) => STATE.filterSuite === 'all' || s.suiteId === STATE.filterSuite)
      .map((s) => ({
        suite: s,
        proposals: STATE.onlyRec ? s.proposals.filter((p) => p.recommended) : s.proposals,
      }))
      .filter((entry) => entry.proposals.length > 0);

    if (!visibleSuites.length && !(STATE.filterSuite === 'all' && !STATE.onlyRec && STATE.standaloneAssets.length)) {
      container.innerHTML = `<div class="empty-state">当前筛选条件下暂无匹配的 LOGO 提案，点击「全部作品」查看完整档案。</div>`;
      return;
    }

    const mode = STATE.surfaceMode;
    const xray = STATE.xray;

    const html = visibleSuites.map((entry, idx) => {
      const { suite, proposals } = entry;
      const accentRgb = hexToRgb(suite.palette.accentDark);
      const sourceLabel = suite.source === 'dropped'
        ? '本地拖入预览'
        : (suite.source === 'builtin' ? '内置实战案例' : '已归档提案');

      const openLink = suite.href
        ? `<a class="suite-open-link" href="${esc(suite.href)}" target="_blank" rel="noopener">打开原版提案页 (25文件 ZIP) ↗</a>`
        : `<span class="suite-open-link" style="opacity:0.72">内存即时预览</span>`;

      const cards = proposals.map((p) => {
        const key = `${suite.suiteId}::${p.id}`;
        const stageSvg = buildStandaloneSVG(suite, p, mode, 132, xray, 'stage-glyph');
        const m16 = buildStandaloneSVG(suite, p, mode, 16, false);
        const m24 = buildStandaloneSVG(suite, p, mode, 24, false);
        const m32 = buildStandaloneSVG(suite, p, mode, 32, false);
        const pips = p.scores.map((sc) => `<span class="score-pip" title="${sc}/5"><i style="width:${sc * 20}%"></i></span>`).join('');
        return `
          <article class="logo-card${p.recommended ? ' is-rec' : ''}" style="--card-accent:${esc(suite.palette.accentDark)};--card-accent-rgb:${accentRgb.r}, ${accentRgb.g}, ${accentRgb.b};">
            <div class="logo-card-top">
              <div class="card-tag-group">
                <span class="card-tag">${esc(p.tag)}</span>
                ${p.recommended ? '<span class="rec-badge">★ 首选推荐</span>' : ''}
              </div>
              <span class="card-score-chip">${p.totalScore} / 35</span>
            </div>

            <div class="card-stage${xray ? ' is-xray' : ''}" data-surface="${esc(mode)}" data-open-key="${esc(key)}" role="button" tabindex="0" aria-label="深度检视 ${esc(p.title)}">
              ${stageSvg}
              <div class="micro-strip">
                <span>16 · 24 · 32 PX</span>
                <span class="micro-strip-icons">${m16}${m24}${m32}</span>
              </div>
            </div>

            <div class="card-body">
              <div class="card-archetype">${esc(p.archetype)}</div>
              <div class="card-title-row">
                <h3 class="card-title">${esc(p.title)}</h3>
                ${p.enTitle ? `<span class="card-en">${esc(p.enTitle)}</span>` : ''}
              </div>
              <p class="card-summary">${esc(p.summary)}</p>
              <div class="trait-row">
                ${p.traits.slice(0, 3).map((t) => `<span class="trait-chip">${esc(t)}</span>`).join('')}
              </div>
              <div class="score-mini-bars" aria-label="七大原则评分">${pips}</div>
            </div>

            <div class="card-actions">
              <button type="button" class="card-btn card-btn-primary" data-open-key="${esc(key)}">深度检视</button>
              <button type="button" class="card-btn" data-copy-svg="${esc(key)}">复制 SVG</button>
              <button type="button" class="card-btn" data-dl-svg="${esc(key)}">下载</button>
            </div>
          </article>
        `;
      }).join('');

      return `
        <section class="suite-block" id="suite-${esc(suite.suiteId)}">
          <div class="suite-header">
            <div class="suite-header-left">
              <div class="suite-meta-row">
                <span class="suite-index">${String(idx + 1).padStart(2, '0')}</span>
                <span class="suite-edition-chip">
                  <span class="suite-swatch" style="background:${esc(suite.palette.accentDark)}"></span>
                  <span class="suite-swatch" style="background:${esc(suite.palette.inkDark)};border:1px solid rgba(128,128,128,0.35)"></span>
                  ${esc(suite.editionLabel)}
                </span>
                <span class="suite-edition-chip">${esc(sourceLabel)}</span>
              </div>
              <h2 class="suite-title">
                <span>${esc(suite.displayZh)}</span>
                <span class="en">${esc(suite.displayEn)}</span>
              </h2>
              <p class="suite-tagline">${esc(suite.tagline)}</p>
            </div>
            <div class="suite-header-right">
              <div class="suite-specs">
                ${suite.repoLabel ? `<span>${esc(suite.repoLabel)}</span>` : ''}
                ${suite.date ? `<span>${esc(suite.date)}</span>` : ''}
                ${suite.legacy?.enabled ? '<span class="legacy-chip">含旧版对照</span>' : ''}
              </div>
              ${openLink}
            </div>
          </div>
          <div class="logo-grid">${cards}</div>
        </section>
      `;
    }).join('');

    // Optional standalone assets (SVG / PNG / WebP imported into showcase/assets/ or dropped)
    let standaloneHtml = '';
    if (STATE.filterSuite === 'all' && !STATE.onlyRec && STATE.standaloneAssets.length > 0) {
      standaloneHtml = `
        <section class="suite-block">
          <div class="suite-header">
            <div class="suite-header-left">
              <div class="suite-meta-row">
                <span class="suite-index">★</span>
                <span class="suite-edition-chip">独立标志资产</span>
              </div>
              <h2 class="suite-title"><span>独立 SVG / 图像</span><span class="en">Standalone Marks</span></h2>
            </div>
          </div>
          <div class="logo-grid">
            ${STATE.standaloneAssets.map((a) => `
              <article class="logo-card">
                <div class="logo-card-top">
                  <span class="card-tag">${esc(a.ext.toUpperCase())}</span>
                </div>
                <div class="card-stage" data-surface="${esc(mode)}">
                  ${a.svgRaw
                    ? `<div style="width:128px;height:128px;display:flex;align-items:center;justify-content:center">${a.svgRaw}</div>`
                    : `<img src="${esc(a.href)}" alt="${esc(a.title)}" style="max-width:132px;max-height:132px;object-fit:contain" />`}
                </div>
                <div class="card-body">
                  <h3 class="card-title">${esc(a.title)}</h3>
                  <p class="card-summary">${esc(a.name)}</p>
                </div>
              </article>
            `).join('')}
          </div>
        </section>
      `;
    }

    container.innerHTML = html + standaloneHtml;
    bindCardTilt();
  }

  function bindCardTilt() {
    const cards = document.querySelectorAll('.logo-card');
    const canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
    if (!canHover) return;
    cards.forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        const rx = (0.5 - y) * 5;
        const ry = (x - 0.5) * 5;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // =========================================================================
  // Act IV: Interactive Deep Inspector Modal
  // =========================================================================
  function openModal(key) {
    const item = findItemByKey(key);
    if (!item) return;
    STATE.modalItemKey = key;
    STATE.modalSurface = STATE.surfaceMode;
    STATE.modalXray = STATE.xray;
    renderModal();
    const backdrop = document.getElementById('inspector-modal');
    if (backdrop) {
      backdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal() {
    STATE.modalItemKey = null;
    const backdrop = document.getElementById('inspector-modal');
    if (backdrop) backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function stepModal(delta) {
    const all = getAllItems();
    if (!all.length || !STATE.modalItemKey) return;
    const idx = all.findIndex((x) => x.key === STATE.modalItemKey);
    const next = all[(idx + delta + all.length) % all.length];
    STATE.modalItemKey = next.key;
    renderModal();
  }

  async function renderPixelMagnifier(svgStr) {
    const canvas = document.getElementById('modal-pixel-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, 16, 16);
    ctx.imageSmoothingEnabled = true;
    try {
      const img = await svgToCanvasImage(svgStr);
      ctx.drawImage(img, 0, 0, 16, 16);
    } catch {
      // ignore if canvas blocked
    }
  }

  function renderModal() {
    const item = findItemByKey(STATE.modalItemKey);
    if (!item) return;
    const { suite, proposal } = item;
    const pal = suite.palette;
    const surf = STATE.modalSurface;
    const xray = STATE.modalXray;

    const preview = document.getElementById('modal-preview-box');
    if (preview) {
      preview.dataset.surface = surf;
      preview.classList.toggle('is-xray', xray);
      const slot = document.getElementById('modal-glyph-slot');
      if (slot) slot.innerHTML = buildStandaloneSVG(suite, proposal, surf, 176, xray);
    }

    document.querySelectorAll('[data-modal-surface]').forEach((b) => {
      b.dataset.active = String(b.dataset.modalSurface === surf);
    });
    const mxBtn = document.getElementById('modal-xray-btn');
    if (mxBtn) mxBtn.dataset.active = String(xray);

    // 16..64 stress strip
    const scaleRow = document.getElementById('modal-scale-row');
    if (scaleRow) {
      scaleRow.innerHTML = [16, 24, 32, 48, 64].map((sz) => `
        <div class="scale-item">
          ${buildStandaloneSVG(suite, proposal, surf, sz, false)}
          <span>${sz}</span>
        </div>
      `).join('');
    }

    // Real 16x16 pixelated raster magnifier
    const rasterSvg = buildStandaloneSVG(suite, proposal, surf === 'mark-dark' ? 'obsidian' : surf, 64, false);
    renderPixelMagnifier(rasterSvg);

    // Dark/Light horizontal Wordmark previews
    const wmDark = document.getElementById('modal-wm-dark');
    const wmLight = document.getElementById('modal-wm-light');
    if (wmDark) wmDark.innerHTML = buildWordmarkSVG(suite, proposal, 'dark');
    if (wmLight) wmLight.innerHTML = buildWordmarkSVG(suite, proposal, 'light');

    // Legacy before->after block
    const legWrap = document.getElementById('modal-legacy-wrap');
    if (legWrap) {
      if (suite.legacy && suite.legacy.enabled && suite.legacy.svgInner) {
        const legSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="48" height="48">${suite.legacy.svgInner}</svg>`;
        const legSum = (suite.legacy.scores || []).reduce((a, b) => a + b, 0);
        legWrap.style.display = 'flex';
        legWrap.innerHTML = `
          <div class="sub-panel-title"><span>旧版 → 新版对比</span><span>${legSum}/35 → ${proposal.totalScore}/35</span></div>
          <div class="legacy-compare">
            <div class="legacy-box">${legSvg}<div style="font-size:11.5px;color:var(--muted)"><strong style="display:block;color:var(--ink)">${esc(suite.legacy.label)}</strong>${esc(suite.legacy.note || '')}</div></div>
            <span style="font-family:var(--font-mono);color:var(--accent)">→</span>
            <div class="legacy-box">${buildStandaloneSVG(suite, proposal, 'obsidian', 48, false)}<div style="font-size:11.5px;color:var(--muted)"><strong style="display:block;color:var(--ink)">${esc(proposal.title)}</strong>${esc(proposal.enTitle)}</div></div>
          </div>
        `;
      } else {
        legWrap.style.display = 'none';
      }
    }

    // Right info column
    const elEyebrow = document.getElementById('modal-eyebrow');
    const elTitle = document.getElementById('modal-title');
    const elEn = document.getElementById('modal-en');
    const elSum = document.getElementById('modal-summary');
    const elSwatches = document.getElementById('modal-swatches');
    const elWhy = document.getElementById('modal-why-list');
    const elBars = document.getElementById('modal-score-bars');
    const elScoreTotal = document.getElementById('modal-score-total');
    const elOpenPage = document.getElementById('modal-open-proposal');

    if (elEyebrow) elEyebrow.textContent = `${suite.displayZh} · ${suite.editionLabel} · ${proposal.archetype}`;
    if (elTitle) elTitle.textContent = proposal.title;
    if (elEn) elEn.textContent = proposal.enTitle;
    if (elSum) elSum.textContent = proposal.summary;

    if (elSwatches) {
      const chips = [
        { label: '强调', hex: pal.accentDark },
        { label: '浅强调', hex: pal.accentLight },
        { label: '深底', hex: pal.darkBgTop },
        { label: '亮墨', hex: pal.inkDark },
      ];
      elSwatches.innerHTML = chips.map((c) => `
        <button type="button" class="hex-chip" data-copy-hex="${esc(c.hex)}" title="点击复制 ${esc(c.hex)}">
          <i style="background:${esc(c.hex)}"></i>${esc(c.hex)}
        </button>
      `).join('');
    }

    if (elWhy) {
      elWhy.innerHTML = proposal.whyDesigned.length
        ? proposal.whyDesigned.map((w) => `<li>${esc(w)}</li>`).join('')
        : '<li>符合 160×160 数学网格与 1-Bit 单色退化标准。</li>';
    }

    if (elScoreTotal) elScoreTotal.textContent = `${proposal.totalScore} / 35 · 均分 ${proposal.avgScore.toFixed(2)}`;
    if (elBars) {
      elBars.innerHTML = suite.principles.map((pr, idx) => {
        const sc = proposal.scores[idx] || 0;
        return `
          <div class="score-bar-row">
            <span class="score-bar-label">${esc(pr.name)}</span>
            <span class="score-bar-track"><i class="score-bar-fill" style="display:block;width:${sc * 20}%"></i></span>
            <span class="score-bar-num">${sc}/5</span>
          </div>
        `;
      }).join('');
    }

    if (elOpenPage) {
      if (suite.href) {
        elOpenPage.href = suite.href;
        elOpenPage.style.display = 'inline-flex';
      } else {
        elOpenPage.style.display = 'none';
      }
    }
  }

  async function downloadPng512(suite, proposal, mode = 'obsidian') {
    const svg = buildStandaloneSVG(suite, proposal, mode === 'mark-dark' ? 'obsidian' : mode, 512, false);
    try {
      const img = await svgToCanvasImage(svg);
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, 512, 512);
      canvas.toBlob((blob) => {
        if (!blob) return toast('PNG 生成失败');
        triggerDownload(blob, `${suite.slug}-${proposal.id}-${mode}-512.png`);
        toast('已下载 512px PNG');
      }, 'image/png');
    } catch {
      toast('当前浏览器阻止了 SVG 栅格化，请下载 SVG');
    }
  }

  // =========================================================================
  // Guided Reference LOGO Picker (141 Inspiration Highlights + Lazy Iframe)
  // =========================================================================
  function inspLabel(group, key) {
    return (INSP_LABELS[group] && INSP_LABELS[group][key]) || key;
  }

  function buildInspirationPrompt(items) {
    const lines = [
      '请使用技能 baili-logo 为我设计 LOGO。',
      '',
      '以下是我在 baili-logo 典范灵感库中挑选的参考方向（仅借鉴标志类型、构造技法、几何比例与留白思维，严禁复制或描摹具体图形）：',
      '',
    ];
    items.forEach((d, idx) => {
      const techs = (d.techniques || []).map((t) => `${inspLabel('techniques', t)}(${t})`).join('、') || '无';
      const geos = (d.geometry || []).map((g) => `${inspLabel('geometry', g)}(${g})`).join('、') || '无';
      lines.push(`${idx + 1}. **${d.brand}**（\`${d.file}\`）— ${inspLabel('mark_type', d.mark_type)} · ${d.n_colors}色 / ${d.anchors}锚点`);
      lines.push(`   - 技法：${techs} | 几何：${geos}`);
      if (d.note) lines.push(`   - 可借鉴要点：${d.note}`);
    });
    lines.push('');
    lines.push('开工前，请先就本 LOGO 设计的各方面对我进行犀利追问，沿设计树各分支按依赖顺序逐一敲定决策，直到达成共识——一次只问 1 题，每题请给出你的推荐答案。');
    lines.push('达成共识后，再提炼上述参考的技法规律，为我原创设计 3 套结构差异化且符合七大设计原则的矢量方案。');
    return lines.join('\n');
  }

  function renderInspirationPreview() {
    const grid = document.getElementById('insp-preview-grid');
    if (!grid) return;
    const list = STATE.inspirationHighlights;
    if (!list.length) {
      grid.innerHTML = '';
      return;
    }
    grid.innerHTML = list.map((d) => {
      const picked = STATE.pickedInsp.has(d.file);
      const firstTech = d.techniques && d.techniques.length ? inspLabel('techniques', d.techniques[0]) : inspLabel('mark_type', d.mark_type);
      return `
        <button type="button" class="insp-card${picked ? ' is-picked' : ''}" data-pick-insp="${esc(d.file)}" aria-pressed="${picked}">
          <span class="insp-thumb-well">
            <img src="${esc(d.svgHref)}" alt="${esc(d.brand)}" loading="lazy" />
            <span class="insp-check-pill">${picked ? '✓' : '+'}</span>
          </span>
          <span class="insp-card-meta">
            <span class="insp-card-brand">${esc(d.brand)}</span>
            <span class="insp-card-sub">${esc(inspLabel('mark_type', d.mark_type))} · ${esc(firstTech)}</span>
          </span>
        </button>
      `;
    }).join('');
    updateInspQuickBar();
  }

  function updateInspQuickBar() {
    const bar = document.getElementById('insp-quick-bar');
    if (!bar) return;
    const picked = STATE.inspirationHighlights.filter((d) => STATE.pickedInsp.has(d.file));
    if (!picked.length) {
      bar.hidden = true;
      return;
    }
    bar.hidden = false;
    const countEl = document.getElementById('insp-quick-count');
    const namesEl = document.getElementById('insp-quick-names');
    if (countEl) countEl.textContent = String(picked.length);
    if (namesEl) namesEl.textContent = picked.map((d) => d.brand).join(' · ');
  }

  function toggleInlineGallery() {
    const panel = document.getElementById('inline-gallery-panel');
    const btn = document.getElementById('toggle-inline-gallery');
    const label = document.getElementById('toggle-inline-gallery-label');
    const icon = document.getElementById('toggle-inline-gallery-icon');
    if (!panel || !btn) return;
    STATE.inlineGalleryOpen = !STATE.inlineGalleryOpen;
    if (STATE.inlineGalleryOpen) {
      if (!panel.querySelector('iframe')) {
        panel.innerHTML = '<iframe src="./inspiration/gallery.html" title="141 典范灵感画廊" class="inline-gallery-frame" loading="lazy"></iframe>';
      }
      panel.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      if (label) label.textContent = '收起完整 141 画廊';
      if (icon) icon.textContent = '▴';
    } else {
      panel.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      if (label) label.textContent = '在当前页展开完整 141 画廊';
      if (icon) icon.textContent = '▾';
    }
  }

  // =========================================================================
  // Act V: Seven Principles Strip
  // =========================================================================
  function renderPrinciples() {
    const grid = document.getElementById('principles-grid');
    if (!grid) return;
    const base = STATE.suites[0]?.principles || [
      { name: '1. 独特性', desc: '摆脱高频模板符号' },
      { name: '2. 辨识度', desc: '16px / 远距瞬间可辨' },
      { name: '3. 延展性', desc: '暗/亮/单色/印制通吃' },
      { name: '4. 记忆度', desc: '5 秒餐巾纸默画测试' },
      { name: '5. 普适性', desc: '超越单一功能、跨语言' },
      { name: '6. 前瞻性', desc: '10 年后依然不过时' },
      { name: '7. 简洁性', desc: '无多余修饰与渐变依赖' },
    ];
    grid.innerHTML = base.map((p, i) => {
      const cleanName = p.name.replace(/^\d+\.\s*/, '');
      return `
        <div class="principle-card">
          <div class="principle-num">0${i + 1}</div>
          <div class="principle-name">${esc(cleanName)}</div>
          <div class="principle-desc">${esc(p.desc)}</div>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // Act VI: In-Browser Drag & Drop Instant Preview (HTML Proposals & SVGs)
  // =========================================================================
  function extractObjectLiteral(text, startIdx) {
    let depth = 0;
    let inStr = null;
    let escaped = false;
    for (let i = startIdx; i < text.length; i++) {
      const ch = text[i];
      if (inStr) {
        if (escaped) escaped = false;
        else if (ch === '\\') escaped = true;
        else if (ch === inStr) inStr = null;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === '`') {
        inStr = ch;
        continue;
      }
      if (ch === '{') depth += 1;
      else if (ch === '}') {
        depth -= 1;
        if (depth === 0) return text.slice(startIdx, i + 1);
      }
    }
    return null;
  }

  function hasCjk(str) {
    return /[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(String(str || ''));
  }

  function parseDroppedProposalHtml(html, fileName) {
    const marker = html.match(/const\s+LOGO_STUDIO_DATA\s*=\s*\{/);
    if (!marker) return null;
    const objStart = marker.index + marker[0].length - 1;
    const objCode = extractObjectLiteral(html, objStart);
    if (!objCode) return null;
    // eslint-disable-next-line no-new-func
    const data = Function(`"use strict"; return (${objCode});`)();
    if (!data || !Array.isArray(data.proposals) || !data.brand) return null;

    const b = data.brand;
    const pal = {
      darkBgTop: b.palette?.darkBgTop || '#1A1D24',
      darkBgBottom: b.palette?.darkBgBottom || '#0C0D10',
      lightBg: b.palette?.lightBg || '#F7F7F8',
      accentDark: b.palette?.accentDark || '#F0A32A',
      accentLight: b.palette?.accentLight || '#D97706',
      inkDark: b.palette?.inkDark || '#F5F6F8',
      inkLight: b.palette?.inkLight || '#111216',
    };
    const rawZh = String(b.nameZh || '').trim();
    const rawEn = String(b.nameEn || '').trim();
    const displayZh = (!hasCjk(rawZh) && hasCjk(rawEn)) ? rawEn : (rawZh || rawEn);
    const displayEn = (!hasCjk(rawZh) && hasCjk(rawEn)) ? rawZh : (rawEn || rawZh);
    const oc = { main: pal.accentDark, arm: pal.inkDark, core: pal.accentDark };
    const pc = { main: pal.inkLight, arm: pal.inkLight, core: pal.accentLight };
    const md = { main: '#111216', arm: '#111216', core: '#111216' };
    const ml = { main: '#FFFFFF', arm: '#FFFFFF', core: '#FFFFFF' };
    const gd = { stroke: 'rgba(240,163,42,0.58)', axis: 'rgba(125,211,252,0.52)' };
    const gl = { stroke: 'rgba(217,119,6,0.60)', axis: 'rgba(3,105,161,0.48)' };

    STATE.droppedCount += 1;
    return {
      suiteId: `dropped-${STATE.droppedCount}`,
      source: 'dropped',
      sourceFile: fileName,
      href: '',
      slug: (b.slug || 'dropped').toLowerCase(),
      displayZh: displayZh || fileName.replace(/\.html$/i, ''),
      displayEn: displayEn || 'Preview',
      editionTag: 'dropped',
      editionLabel: '即时预览版',
      tagline: String(b.tagline || '通过拖拽临时载入的 LOGO 提案预览'),
      repoLabel: String(b.repoLabel || fileName),
      date: String(b.date || new Date().toISOString().slice(0, 10)),
      palette: pal,
      principles: Array.isArray(data.principles) && data.principles.length === 7
        ? data.principles
        : STATE.suites[0]?.principles || [],
      legacy: data.legacy?.enabled ? data.legacy : { enabled: false },
      proposals: data.proposals.map((pr, i) => {
        const scores = Array.isArray(pr.scores) && pr.scores.length === 7 ? pr.scores.map(Number) : [4, 4, 4, 4, 4, 4, 4];
        const sum = scores.reduce((a, c) => a + c, 0);
        return {
          id: String(pr.id || String.fromCharCode(97 + i)),
          tag: String(pr.tag || `方案 ${i + 1}`),
          archetype: String(pr.archetype || ''),
          recommended: Boolean(pr.recommended),
          title: String(pr.title || `提案 ${i + 1}`),
          enTitle: String(pr.enTitle || ''),
          summary: String(pr.summary || ''),
          whyDesigned: Array.isArray(pr.whyDesigned) ? pr.whyDesigned.map(String) : [],
          traits: Array.isArray(pr.traits) ? pr.traits.map(String) : [],
          paletteNote: String(pr.paletteNote || ''),
          scores,
          totalScore: sum,
          avgScore: Number((sum / 7).toFixed(2)),
          glyphs: {
            obsidian: typeof pr.renderGlyph === 'function' ? String(pr.renderGlyph(oc)) : '',
            paper: typeof pr.renderGlyph === 'function' ? String(pr.renderGlyph(pc)) : '',
            monoDark: typeof pr.renderGlyph === 'function' ? String(pr.renderGlyph(md)) : '',
            monoLight: typeof pr.renderGlyph === 'function' ? String(pr.renderGlyph(ml)) : '',
          },
          grids: {
            dark: typeof pr.renderGrid === 'function' ? String(pr.renderGrid(gd)) : '',
            light: typeof pr.renderGrid === 'function' ? String(pr.renderGrid(gl)) : '',
          },
        };
      }),
    };
  }

  async function handleDroppedFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    let addedSuites = 0;
    let addedSvgs = 0;

    for (const file of files) {
      const lower = file.name.toLowerCase();
      if (lower.endsWith('.html')) {
        try {
          const text = await file.text();
          const suite = parseDroppedProposalHtml(text, file.name);
          if (suite) {
            STATE.suites.unshift(suite);
            addedSuites += 1;
          }
        } catch {
          toast(`无法解析 ${file.name}`);
        }
      } else if (lower.endsWith('.svg')) {
        const text = await file.text();
        if (/<svg\b/i.test(text)) {
          STATE.standaloneAssets.unshift({
            id: `drop-svg-${Date.now()}-${addedSvgs}`,
            name: file.name,
            title: file.name.replace(/\.svg$/i, ''),
            ext: 'svg',
            href: '',
            svgRaw: text,
          });
          addedSvgs += 1;
        }
      }
    }

    if (addedSuites || addedSvgs) {
      STATE.filterSuite = 'all';
      renderTelemetry();
      renderFilters();
      renderMarquee();
      renderArchive();
      renderHeroSpotlight(false);
      toast(`已载入预览：${addedSuites ? `${addedSuites} 套提案集 ` : ''}${addedSvgs ? `${addedSvgs} 个 SVG` : ''}`);
      document.getElementById('archive')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      toast('未识别到 LOGO 提案 HTML 或 SVG 文件');
    }
  }

  function bindDropZone() {
    const dz = document.getElementById('dropzone-card');
    const input = document.getElementById('drop-file-input');
    const overlay = document.getElementById('global-drop-overlay');
    const triggerBtn = document.getElementById('topbar-drop-btn');

    if (triggerBtn && input) {
      triggerBtn.addEventListener('click', () => input.click());
    }
    if (dz && input) {
      dz.addEventListener('click', () => input.click());
      input.addEventListener('change', (e) => {
        handleDroppedFiles(e.target.files);
        input.value = '';
      });
    }

    let dragDepth = 0;
    window.addEventListener('dragenter', (e) => {
      if (!e.dataTransfer?.types?.includes('Files')) return;
      e.preventDefault();
      dragDepth += 1;
      overlay?.classList.add('is-visible');
      dz?.classList.add('is-dragover');
    });
    window.addEventListener('dragover', (e) => {
      if (e.dataTransfer?.types?.includes('Files')) e.preventDefault();
    });
    window.addEventListener('dragleave', (e) => {
      if (!e.dataTransfer?.types?.includes('Files')) return;
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) {
        overlay?.classList.remove('is-visible');
        dz?.classList.remove('is-dragover');
      }
    });
    window.addEventListener('drop', (e) => {
      e.preventDefault();
      dragDepth = 0;
      overlay?.classList.remove('is-visible');
      dz?.classList.remove('is-dragover');
      if (e.dataTransfer?.files?.length) handleDroppedFiles(e.dataTransfer.files);
    });
  }

  // =========================================================================
  // Theme, Event Delegation & Scroll Reveal
  // =========================================================================
  function togglePageTheme() {
    STATE.pageTheme = STATE.pageTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', STATE.pageTheme);
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) btn.textContent = STATE.pageTheme === 'dark' ? '纸感' : '曜黑';
    try { localStorage.setItem('baili-showcase-theme', STATE.pageTheme); } catch {}
    renderHeroSpotlight(false);
    renderMarquee();
  }

  function toggleGlobalXray() {
    STATE.xray = !STATE.xray;
    document.querySelectorAll('[data-xray-toggle]').forEach((b) => {
      b.dataset.active = String(STATE.xray);
    });
    renderArchive();
  }

  function bindEvents() {
    // Theme toggle
    document.getElementById('theme-toggle-btn')?.addEventListener('click', togglePageTheme);

    // X-Ray global toggles (topbar + toolbar)
    document.querySelectorAll('[data-xray-toggle]').forEach((btn) => {
      btn.addEventListener('click', toggleGlobalXray);
    });

    // Hero pedestal controls
    document.getElementById('hero-xray-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      STATE.heroXray = !STATE.heroXray;
      renderHeroSpotlight(false);
    });
    document.getElementById('hero-prev')?.addEventListener('click', () => {
      STATE.heroIdx -= 1;
      renderHeroSpotlight(true);
      resetHeroAutoCycle();
    });
    document.getElementById('hero-next')?.addEventListener('click', () => {
      STATE.heroIdx += 1;
      renderHeroSpotlight(true);
      resetHeroAutoCycle();
    });
    document.getElementById('orbital-viewport')?.addEventListener('click', () => {
      const wrap = document.getElementById('spotlight-glyph');
      if (wrap?.dataset?.key) openModal(wrap.dataset.key);
    });
    document.getElementById('orbital-dots')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hero-dot]');
      if (!btn) return;
      STATE.heroIdx = Number(btn.dataset.heroDot) || 0;
      renderHeroSpotlight(true);
      resetHeroAutoCycle();
    });

    // Copy command buttons
    document.querySelectorAll('[data-copy-text]').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.dataset.copyText, btn.dataset.copyLabel || '已复制命令'));
    });

    // Surface mode segmented bar
    document.querySelectorAll('[data-surface-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        STATE.surfaceMode = btn.dataset.surfaceBtn;
        document.querySelectorAll('[data-surface-btn]').forEach((b) => {
          b.dataset.active = String(b.dataset.surfaceBtn === STATE.surfaceMode);
        });
        renderArchive();
      });
    });

    // Global delegated clicks (filters, open modal, copy/download SVG, modal controls)
    document.addEventListener('click', (e) => {
      const sf = e.target.closest('[data-suite-filter]');
      if (sf) {
        STATE.filterSuite = sf.dataset.suiteFilter;
        renderFilters();
        renderArchive();
        return;
      }

      const rt = e.target.closest('[data-rec-toggle]');
      if (rt) {
        STATE.onlyRec = !STATE.onlyRec;
        renderFilters();
        renderArchive();
        return;
      }

      const openEl = e.target.closest('[data-open-key]');
      if (openEl) {
        openModal(openEl.dataset.openKey);
        return;
      }

      const cpBtn = e.target.closest('[data-copy-svg]');
      if (cpBtn) {
        const it = findItemByKey(cpBtn.dataset.copySvg);
        if (it) copyText(buildStandaloneSVG(it.suite, it.proposal, STATE.surfaceMode, 160, false), `已复制「${it.proposal.title}」SVG`);
        return;
      }

      const dlBtn = e.target.closest('[data-dl-svg]');
      if (dlBtn) {
        const it = findItemByKey(dlBtn.dataset.dlSvg);
        if (it) {
          const svg = buildStandaloneSVG(it.suite, it.proposal, STATE.surfaceMode, 512, false);
          triggerDownload(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), `${it.suite.slug}-${it.proposal.id}-${STATE.surfaceMode}.svg`);
          toast(`已下载「${it.proposal.title}」SVG`);
        }
        return;
      }

      const hexBtn = e.target.closest('[data-copy-hex]');
      if (hexBtn) {
        copyText(hexBtn.dataset.copyHex, `已复制色值 ${hexBtn.dataset.copyHex}`);
        return;
      }

      const ms = e.target.closest('[data-modal-surface]');
      if (ms) {
        STATE.modalSurface = ms.dataset.modalSurface;
        renderModal();
        return;
      }
    });

    // Keyboard open for .card-stage
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.classList?.contains('card-stage') && e.target.dataset.openKey) {
        openModal(e.target.dataset.openKey);
      }
      if (!STATE.modalItemKey) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft') stepModal(-1);
      else if (e.key === 'ArrowRight') stepModal(1);
    });

    // Modal controls
    document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
    document.getElementById('modal-prev-btn')?.addEventListener('click', () => stepModal(-1));
    document.getElementById('modal-next-btn')?.addEventListener('click', () => stepModal(1));

    // Guided inspiration picker controls
    document.getElementById('toggle-inline-gallery')?.addEventListener('click', toggleInlineGallery);
    document.getElementById('insp-preview-grid')?.addEventListener('click', (e) => {
      const card = e.target.closest('[data-pick-insp]');
      if (!card) return;
      const file = card.dataset.pickInsp;
      if (STATE.pickedInsp.has(file)) STATE.pickedInsp.delete(file);
      else STATE.pickedInsp.add(file);
      renderInspirationPreview();
    });
    document.getElementById('insp-quick-clear')?.addEventListener('click', () => {
      STATE.pickedInsp.clear();
      renderInspirationPreview();
    });
    document.getElementById('insp-quick-copy')?.addEventListener('click', () => {
      const picked = STATE.inspirationHighlights.filter((d) => STATE.pickedInsp.has(d.file));
      if (!picked.length) return;
      copyText(buildInspirationPrompt(picked), `已复制 ${picked.length} 个参考方向与深度访谈 Prompt`);
    });
    document.getElementById('inspector-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'inspector-modal') closeModal();
    });
    document.getElementById('modal-xray-btn')?.addEventListener('click', () => {
      STATE.modalXray = !STATE.modalXray;
      renderModal();
    });
    document.getElementById('modal-copy-svg')?.addEventListener('click', () => {
      const it = findItemByKey(STATE.modalItemKey);
      if (it) copyText(buildStandaloneSVG(it.suite, it.proposal, STATE.modalSurface, 160, false), '已复制当前模式 SVG');
    });
    document.getElementById('modal-dl-svg')?.addEventListener('click', () => {
      const it = findItemByKey(STATE.modalItemKey);
      if (it) {
        const svg = buildStandaloneSVG(it.suite, it.proposal, STATE.modalSurface, 512, false);
        triggerDownload(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), `${it.suite.slug}-${it.proposal.id}-${STATE.modalSurface}.svg`);
        toast('已下载 SVG 文件');
      }
    });
    document.getElementById('modal-dl-png')?.addEventListener('click', () => {
      const it = findItemByKey(STATE.modalItemKey);
      if (it) downloadPng512(it.suite, it.proposal, STATE.modalSurface);
    });
  }

  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal-on-scroll');
    if (!els.length || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.1 });
    els.forEach((el) => io.observe(el));
  }

  // =========================================================================
  // Boot
  // =========================================================================
  function init() {
    try {
      const saved = localStorage.getItem('baili-showcase-theme');
      if (saved === 'light' || saved === 'dark') {
        STATE.pageTheme = saved;
        document.documentElement.setAttribute('data-theme', saved);
        const btn = document.getElementById('theme-toggle-btn');
        if (btn) btn.textContent = saved === 'dark' ? '纸感' : '曜黑';
      }
    } catch {}

    startSilkLoop();
    renderTelemetry();
    renderHeroSpotlight(false);
    resetHeroAutoCycle();
    renderMarquee();
    renderFilters();
    renderArchive();
    renderInspirationPreview();
    renderPrinciples();
    bindScrollVelocity();
    bindDropZone();
    bindEvents();
    initScrollReveal();

    // Update footer timestamp
    const genEl = document.getElementById('footer-updated');
    if (genEl && RAW.generatedAt) genEl.textContent = `索引更新：${RAW.generatedAt}`;

    window.__BAILI_SHOWCASE_APP__ = { STATE, buildStandaloneSVG, buildInspirationPrompt, openModal, closeModal };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
