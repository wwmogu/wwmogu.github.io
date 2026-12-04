(function () {
  const AI100_SLOTS = [
    { id: 0, code: '#000', status: 'live', zh: '本站', en: 'This Hub', url: 'https://ainative100.pages.dev/' },
    { id: 1, code: '#001', status: 'live', zh: '3D 看房', en: '3D House Tour', url: 'https://townhousedemo.pages.dev/' },
    { id: 2, code: '#002', status: 'progress', zh: '故事视频工作台', en: 'Story Video Workbench', url: 'https://ainative100.pages.dev/' },
    { id: 3, code: '#003', status: 'live', zh: 'wTube', en: 'wTube', url: 'https://wtube.pages.dev/' },
    { id: 4, code: '#004', status: 'live', zh: 'wMusic', en: 'wMusic', url: 'https://wmusic-aq7.pages.dev/' },
    { id: 5, code: '#005', status: 'live', zh: 'wGame', en: 'wGame', url: 'https://wgame-7ol.pages.dev/' },
    { id: 6, code: '#006', status: 'live', zh: 'wArt', en: 'wArt', url: 'https://wart-ie4.pages.dev/' },
    { id: 7, code: '#007', status: 'demo', zh: '裂谷防线', en: 'Riftwatch', url: 'https://riftwatch-ah4.pages.dev/' },
    { id: 8, code: '#008', status: 'live', zh: 'BurnDot', en: 'BurnDot', url: 'https://wwmogu.github.io/BurnDot/' },
    { id: 9, code: '#009', status: 'live', zh: 'BurnDot 极速版', en: 'BurnDot Jisu', url: 'https://wwmogu.github.io/BurnDot-Jisu/' }
  ];

  const STATUS_TEXT = {
    live: { zh: '已上线', en: 'Live' },
    progress: { zh: '进行中', en: 'In progress' },
    demo: { zh: 'Demo', en: 'Demo' },
    empty: { zh: '待立项', en: 'Open slot' }
  };

  const PROFILE = {
    bio: {
      en: 'Ex-Cadence (VLAB Works) software engineer, UofA BCompSc. Now an unpaid retiree, making AI slop for fun.',
      zh: '前 Cadence（VLAB Works）软件工程师，UofA BCompSc。现在躺平在家整点 AI Slop。'
    },
    coords: '37°50′S 140°46′E · offline',
    links: [
      { label: 'LinkedIn ↗', url: 'https://www.linkedin.com/in/dong-wang-dw' }
    ]
  };

  const WORKS = [
    {
      id: 'burndot',
      title: 'BurnDot',
      url: 'https://wwmogu.github.io/BurnDot/',
      secondary: {
        zh: '极速版 ↗',
        en: 'Jisu ↗',
        url: 'https://wwmogu.github.io/BurnDot-Jisu/'
      },
      tag: 'C++ · Windows / CLI',
      desc: {
        en: 'Offline Windows floating ball & CLI that reads local agent logs for token and cost stats with zero telemetry—plus a satirical Jisu edition with offline fake ads and free fried rice.',
        zh: '本机离线统计 AI 编程 Token 和预估费用的 Windows 悬浮球 + CLI，不联网无遥测；另外还派生了一个自带离线假广告和「0 元虾仁蛋炒饭」的极速版。'
      }
    },
    {
      id: 's2arm',
      title: 'S2Arm',
      url: 'https://github.com/jhaizhou-ops/S2Arm',
      tag: 'Co-dev · 71+ PRs · Vulkan / Video',
      desc: {
        en: 'Co-developer on S2Arm (71 public + 66 pre-release PRs via AI agent workflows). Built Android NVN/Vulkan compatibility, 6-tier deviceless GPU CI simulation, touch/gyro/haptics input, Apple Silicon & Windows packaging fixes—plus launch trailers, MV, and tutorials.',
        zh: 'S2Arm 联合开发者（通过多 AI 代理协作合入公开仓 71 个、早期仓 66 个 PR）。参与安卓 NVN/Vulkan 兼容、无真机六档 GPU 模拟测试、触屏与陀螺仪马达交互、Apple Silicon 与 Windows 出包优化，并制作版本宣传片、MV 与上手教程。'
      }
    },
    {
      id: 'breakout',
      title: 'Contribution Breakout',
      url: 'https://wwmogu.github.io/wwmogu/',
      tag: 'SVG · Interactive',
      desc: {
        en: 'GitHub contribution graph turned into a playable brick-breaker handheld above a 61-key mechanical keyboard SVG spelling “build for fun, live for joy”.',
        zh: '把 GitHub 贡献日历改造成可玩的打砖块掌机，下方配一把拼出 “build for fun, live for joy” 的 61 键机械键盘 SVG。'
      }
    }
  ];

  const NOTES_PAGE_SIZE = 5;

  const NOTE_FILTERS = [
    { id: 'all', en: 'ALL', zh: '全部' },
    { id: 'ai', en: 'AI SLOP', zh: 'AI SLOP' },
    { id: 'tools', en: 'TOOLS', zh: '工具' },
    { id: 'video', en: 'VIDEO', zh: '视频' },
    { id: 'audio', en: 'AUDIO', zh: '声音' },
    { id: 'eda', en: 'EDA / MCU', zh: '硬件 / EDA' },
    { id: 'cpp', en: 'C++', zh: 'C++' },
    { id: 'games', en: 'GAMES', zh: '游戏' }
  ];

  const UI = {
    en: {
      workTitle: 'AI SLOPS',
      ai100Desc: 'Human to Ironman — The human decides. The suit builds. On the record.',
      openSlot: 'Open ↗',
      notesTitle: 'NOTES',
      notesEmpty: 'No notes yet.',
      notesError: 'Could not load notes/manifest.json.',
      loadingNote: 'Loading note…',
      loadNoteError: 'Failed to load this note.',
      colophonLeft: 'build for fun, live for joy',
      colophonRight: 'Jialidun Lab',
      copied: 'Copied',
      noPrev: '← First',
      noNext: 'Last →',
      toDark: 'Switch to dark mode',
      toLight: 'Switch to light mode',
      moreCategories: 'MORE',
      prevPage: '‹ PREV',
      nextPage: 'NEXT ›'
    },
    zh: {
      workTitle: 'AI SLOPS',
      ai100Desc: 'Human to Ironman —— 人做决断，战甲施工，全程留档。',
      openSlot: '打开 ↗',
      notesTitle: '笔记',
      notesEmpty: '暂无笔记。',
      notesError: '未能加载 notes/manifest.json。',
      loadingNote: '正在读取…',
      loadNoteError: '读取笔记内容失败。',
      colophonLeft: 'build for fun, live for joy',
      colophonRight: 'Jialidun Lab',
      copied: '已复制链接',
      noPrev: '← 已是首篇',
      noNext: '已是最末 →',
      toDark: '切换深色模式',
      toLight: '切换浅色模式',
      moreCategories: '更多分类',
      prevPage: '‹ 上一页',
      nextPage: '下一页 ›'
    }
  };

  // Crisp 1-Bit Pixel SVGs (crispEdges)
  const SVG_MASCOT_IDLE =
    '<svg width="22" height="16" viewBox="0 0 11 8" shape-rendering="crispEdges" aria-hidden="true">' +
    '<path fill="currentColor" d="M3 1h5v1H3zM2 2h1v1H2zM8 2h1v1H8zM2 3h1v1H2zM4 3h1v1H4zM6 3h1v1H6zM8 3h1v1H8zM2 4h1v1H2zM5 4h1v1H5zM8 4h1v1H8zM1 5h1v1H1zM3 5h5v1H3zM9 5h1v1H9zM0 6h1v1H0zM10 6h1v1h-1z"/>' +
    '</svg>';

  const SVG_MASCOT_AWAKE =
    '<svg width="22" height="16" viewBox="0 0 11 8" shape-rendering="crispEdges" aria-hidden="true">' +
    '<path fill="currentColor" d="M0 0h1v1H0zM10 0h1v1h-1zM1 1h1v1H1zM3 1h5v1H3zM9 1h1v1H9zM2 2h1v1H2zM8 2h1v1H8zM2 3h1v1H2zM4 3h1v1H4zM6 3h1v1H6zM8 3h1v1H8zM2 4h1v1H2zM5 4h1v1H5zM8 4h1v1H8zM3 5h5v1H3z"/>' +
    '</svg>';

  const SVG_MOON =
    '<svg width="18" height="18" viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true">' +
    '<path fill="currentColor" d="M3 0h4v1H3zM2 1h4v1H2zM1 2h3v1H1zM1 3h2v3H1zM1 6h3v1H1zM7 6h1v1H7zM2 7h6v1H2zM3 8h4v1H3z"/>' +
    '</svg>';

  const SVG_SUN =
    '<svg width="18" height="18" viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true">' +
    '<path fill="currentColor" d="M4 0h1v1H4zM1 1h1v1H1zM7 1h1v1H7zM3 2h3v1H3zM2 3h5v1H2zM0 4h1v1H0zM2 4h5v1H2zM8 4h1v1H8zM2 5h5v1H2zM3 6h3v1H3zM1 7h1v1H1zM7 7h1v1H7zM4 8h1v1H4z"/>' +
    '</svg>';

  // BurnDot kClose7 7x7 pixel cross
  const SVG_CLOSE_7 =
    '<svg width="14" height="14" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true">' +
    '<path fill="currentColor" d="M0 0h1v1H0zM6 0h1v1H6zM1 1h1v1H1zM5 1h1v1H5zM2 2h1v1H2zM4 2h1v1H4zM3 3h1v1H3zM2 4h1v1H2zM4 4h1v1H4zM1 5h1v1H1zM5 5h1v1H5zM0 6h1v1H0zM6 6h1v1H6z"/>' +
    '</svg>';

  const SVG_CARET_DOWN =
    '<svg width="7" height="4" viewBox="0 0 7 4" shape-rendering="crispEdges" aria-hidden="true">' +
    '<path fill="currentColor" d="M0 0h7v1H0zM1 1h5v1H1zM2 2h3v1H2zM3 3h1v1H3z"/>' +
    '</svg>';

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem('wwmogu-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {
      /* ignore unavailable storage */
    }
    return null;
  }

  function resolveInitialTheme() {
    const saved = getSavedTheme();
    if (saved) return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  const state = {
    lang: 'en',
    theme: resolveInitialTheme(),
    aliasPinned: false,
    bioDecoded: false,
    noteFilter: 'all',
    notePage: 0,
    moreFiltersOpen: false,
    selectedSlot: 8,
    notes: [],
    notesLoaded: false,
    notesError: false,
    activeNoteId: null
  };

  const noteCache = new Map();

  const pageRoot = document.getElementById('page-root');
  const sheetBackdrop = document.getElementById('sheet-backdrop');
  const sheetBody = document.querySelector('#sheet-card .sheet-body') || document.querySelector('.sheet-body');
  const sheetDate = document.getElementById('sheet-date');
  const sheetPermalinkBtn = document.getElementById('sheet-permalink-btn');
  const sheetCloseBtn = document.getElementById('sheet-close-btn');
  const sheetTitle = document.getElementById('sheet-title');
  const sheetProse = document.getElementById('sheet-prose');
  const sheetFooter = document.getElementById('sheet-footer');
  const sheetPrevBtn = document.getElementById('sheet-prev-btn');
  const sheetNextBtn = document.getElementById('sheet-next-btn');

  function getSiteHostLabel() {
    const host = (window.location && window.location.host) || '';
    if (
      host &&
      (window.location.protocol === 'https:' || window.location.protocol === 'http:') &&
      /^[A-Za-z0-9.:-]+$/.test(host)
    ) {
      return host.replace(/^www\./i, '');
    }
    return 'wwmogu.github.io';
  }

  function buildNotePermalink(hash) {
    if (window.location && (window.location.protocol === 'https:' || window.location.protocol === 'http:')) {
      const cleanPath = window.location.pathname.replace(/\/index\.html$/i, '/');
      return `${window.location.origin}${cleanPath}${hash}`;
    }
    return `https://wwmogu.github.io/${hash}`;
  }

  function resetSheetScroll() {
    if (sheetBody) sheetBody.scrollTop = 0;
  }

  function getSheetNotes() {
    const filtered = getFilteredNotes();
    return filtered.some((n) => n.id === state.activeNoteId) ? filtered : state.notes;
  }

  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = state.theme;
    if (document.body) {
      document.body.dataset.theme = state.theme;
    }
    const meta = document.getElementById('meta-theme-color');
    if (meta) {
      meta.setAttribute('content', state.theme === 'dark' ? '#121316' : '#FCFCFB');
    }
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.innerHTML = state.theme === 'dark' ? SVG_SUN : SVG_MOON;
      btn.setAttribute('aria-label', state.theme === 'dark' ? UI[state.lang].toLight : UI[state.lang].toDark);
      btn.title = state.theme === 'dark' ? UI[state.lang].toLight : UI[state.lang].toDark;
    }
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isSafeHref(url) {
    const trimmed = url.trim();
    return (
      trimmed.startsWith('https://') ||
      trimmed.startsWith('http://') ||
      trimmed.startsWith('mailto:') ||
      (trimmed.startsWith('/') && !trimmed.startsWith('//')) ||
      trimmed.startsWith('#')
    );
  }

  function formatInline(raw) {
    const codeTokens = [];
    const tokenized = raw.replace(/`([^`]+)`/g, (_, code) => {
      const idx = codeTokens.length;
      codeTokens.push(`<code>${escapeHtml(code)}</code>`);
      return `\uE000${idx}\uE001`;
    });

    let safe = escapeHtml(tokenized);

    safe = safe.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (full, label, href) => {
      const cleanHref = href.replace(/&amp;/g, '&');
      if (!isSafeHref(cleanHref)) {
        return label;
      }
      const external = cleanHref.startsWith('http://') || cleanHref.startsWith('https://');
      const relAttr = external ? ' target="_blank" rel="noopener"' : '';
      return `<a href="${escapeHtml(cleanHref)}"${relAttr}>${label}</a>`;
    });

    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    safe = safe.replace(/__([^_]+)__/g, '<strong>$1</strong>');
    safe = safe.replace(/(^|[^\*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');

    return safe.replace(/\uE000(\d+)\uE001/g, (_, i) => codeTokens[Number(i)]);
  }

  function renderMarkdown(markdownText) {
    const lines = markdownText.replace(/\r\n/g, '\n').split('\n');
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i += 1;
        continue;
      }

      if (trimmed.startsWith('```')) {
        const codeLines = [];
        i += 1;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          codeLines.push(lines[i]);
          i += 1;
        }
        i += 1;
        out.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
        continue;
      }

      if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
        out.push('<hr />');
        i += 1;
        continue;
      }

      const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (headingMatch) {
        const level = headingMatch[1].length <= 2 ? 'h3' : 'h4';
        out.push(`<${level}>${formatInline(headingMatch[2])}</${level}>`);
        i += 1;
        continue;
      }

      if (trimmed.startsWith('>')) {
        const quoteLines = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i += 1;
        }
        const innerHtml = renderMarkdown(quoteLines.join('\n'));
        out.push(`<blockquote>${innerHtml}</blockquote>`);
        continue;
      }

      if (/^[-*]\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
          items.push(`<li>${formatInline(lines[i].trim().replace(/^[-*]\s+/, ''))}</li>`);
          i += 1;
        }
        out.push(`<ul>${items.join('')}</ul>`);
        continue;
      }

      if (/^\d+\.\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          items.push(`<li>${formatInline(lines[i].trim().replace(/^\d+\.\s+/, ''))}</li>`);
          i += 1;
        }
        out.push(`<ol>${items.join('')}</ol>`);
        continue;
      }

      const paraLines = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (
          !cur ||
          cur.startsWith('```') ||
          cur.startsWith('>') ||
          /^(#{1,4})\s+/.test(cur) ||
          /^[-*]\s+/.test(cur) ||
          /^\d+\.\s+/.test(cur) ||
          /^(-{3,}|\*{3,}|_{3,})$/.test(cur)
        ) {
          break;
        }
        paraLines.push(cur);
        i += 1;
      }
      out.push(`<p>${formatInline(paraLines.join(' '))}</p>`);
    }

    return out.join('\n');
  }

  function parseNoteDocument(rawText) {
    const normalized = rawText.replace(/\r\n/g, '\n');
    let body = normalized;

    if (normalized.startsWith('---\n')) {
      const endIdx = normalized.indexOf('\n---\n', 4);
      if (endIdx !== -1) {
        body = normalized.slice(endIdx + 5);
      }
    }

    const splitToken = '\n---zh---\n';
    const splitIdx = body.indexOf(splitToken);
    if (splitIdx !== -1) {
      const enMd = body.slice(0, splitIdx).trim();
      const zhMd = body.slice(splitIdx + splitToken.length).trim();
      return {
        enHtml: renderMarkdown(enMd || zhMd),
        zhHtml: renderMarkdown(zhMd || enMd)
      };
    }

    const singleHtml = renderMarkdown(body.trim());
    return { enHtml: singleHtml, zhHtml: singleHtml };
  }

  function formatSlotText(idx) {
    const l = state.lang;
    const slot = AI100_SLOTS[idx];
    if (slot) {
      return `${slot.code} · ${slot[l]} · ${STATUS_TEXT[slot.status][l]}`;
    }
    return `#${String(idx).padStart(3, '0')} · ${STATUS_TEXT.empty[l]}`;
  }

  function getSlotUrl(idx) {
    const slot = AI100_SLOTS[idx];
    return (slot && slot.url) || 'https://ainative100.pages.dev/';
  }

  function getFilteredNotes() {
    if (state.noteFilter === 'all') return state.notes;
    return state.notes.filter((n) => (n.tag || 'ai') === state.noteFilter);
  }

  function renderNotesMarkup(notesList) {
    const l = state.lang;
    const t = UI[l];

    if (!state.notesLoaded) {
      return `<p class="notes-empty">${t.loadingNote}</p>`;
    }
    if (state.notesError) {
      return `<p class="notes-empty">${t.notesError}</p>`;
    }
    if (notesList.length === 0) {
      return `<p class="notes-empty">${t.notesEmpty}</p>`;
    }

    return notesList
      .map((n) => {
        const titleText = (n.title && (n.title[l] || n.title.en || n.title.zh)) || n.id;
        return `
          <button type="button" class="note-row-btn focus-item morph-lock" data-note-id="${escapeHtml(n.id)}">
            <span class="note-row-main">
              <span class="px-cursor" aria-hidden="true">▸</span>
              <span class="note-row-title">${escapeHtml(titleText)}</span>
            </span>
            <span class="note-row-leader" aria-hidden="true"></span>
            <span class="note-row-date">${escapeHtml(n.date || '')}</span>
          </button>
        `;
      })
      .join('');
  }

  function lockMorphHeights() {
    if (!pageRoot || !pageRoot.querySelectorAll) return;
    const targets = Array.from(pageRoot.querySelectorAll('.morph-lock'));
    if (!targets.length) return;
    targets.forEach((el) => {
      el.style.minHeight = '';
    });
    const pxHeights = targets.map((el) => (el.getBoundingClientRect ? el.getBoundingClientRect().height : 0));
    pageRoot.classList.add('is-measuring-sans');
    const sansHeights = targets.map((el) => (el.getBoundingClientRect ? el.getBoundingClientRect().height : 0));
    pageRoot.classList.remove('is-measuring-sans');
    targets.forEach((el, idx) => {
      const h = Math.ceil(Math.max(pxHeights[idx] || 0, sansHeights[idx] || 0));
      if (h > 0) el.style.minHeight = `${h}px`;
    });
  }

  function syncFilterOverflow() {
    if (!pageRoot) return;
    const bar = pageRoot.querySelector('.notes-filter-bar');
    const wrap = document.getElementById('notes-more-wrap');
    const moreBtn = document.getElementById('notes-more-btn');
    const moreLabel = document.getElementById('notes-more-label');
    const menu = document.getElementById('notes-more-menu');
    if (!bar || !wrap || !moreBtn || !moreLabel || !menu) return;

    const rowBtns = Array.from(bar.children).filter((el) => el.hasAttribute('data-note-filter'));
    const menuItems = Array.from(menu.querySelectorAll('[data-overflow-for]'));
    if (!rowBtns.length) return;

    const availWidth = bar.clientWidth;
    if (!availWidth) return;

    const l = state.lang;
    const baseLabel = UI[l].moreCategories;
    const cs = window.getComputedStyle(bar);
    const gap = parseFloat(cs.columnGap || cs.gap || '8') || 8;

    rowBtns.forEach((btn) => { btn.hidden = false; });
    wrap.hidden = true;

    const rowWidths = rowBtns.map((btn) => Math.ceil(btn.getBoundingClientRect().width));
    const totalAllWidth = rowWidths.reduce((acc, w, idx) => acc + w + (idx > 0 ? gap : 0), 0);

    if (totalAllWidth <= availWidth) {
      menuItems.forEach((item) => { item.hidden = true; });
      state.moreFiltersOpen = false;
      wrap.hidden = true;
      menu.hidden = true;
      menu.classList.remove('align-left');
      moreBtn.classList.remove('is-active');
      moreBtn.setAttribute('aria-expanded', 'false');
      moreLabel.textContent = baseLabel;
      return;
    }

    wrap.hidden = false;
    menu.hidden = true;
    moreLabel.textContent = baseLabel;
    moreBtn.classList.remove('is-active');
    const wBase = Math.ceil(moreBtn.getBoundingClientRect().width);

    const activeMeta = NOTE_FILTERS.find((f) => f.id === state.noteFilter) || NOTE_FILTERS[0];
    let wActive = wBase;
    if (activeMeta.id !== 'all') {
      moreLabel.textContent = `${baseLabel} · ${activeMeta[l]}`;
      moreBtn.classList.add('is-active');
      wActive = Math.ceil(moreBtn.getBoundingClientRect().width);
    }

    const countFit = (moreWidth) => {
      let used = 0;
      let fit = 0;
      const reserve = moreWidth + gap;
      for (let i = 0; i < rowBtns.length; i += 1) {
        const step = (fit > 0 ? gap : 0) + rowWidths[i];
        if (used + step + reserve <= availWidth - 1 || fit === 0) {
          used += step;
          fit += 1;
        } else {
          break;
        }
      }
      return Math.min(fit, rowBtns.length - 1);
    };

    let fitCount = countFit(wBase);
    const activeIdx = rowBtns.findIndex((btn) => btn.dataset.noteFilter === state.noteFilter);
    const isActiveOverflowed = activeIdx >= fitCount;
    if (isActiveOverflowed && wActive !== wBase) {
      fitCount = countFit(wActive);
    }

    rowBtns.forEach((btn, idx) => {
      btn.hidden = idx >= fitCount;
    });
    menuItems.forEach((item, idx) => {
      item.hidden = idx < fitCount;
    });

    wrap.hidden = false;
    moreLabel.textContent = isActiveOverflowed ? `${baseLabel} · ${activeMeta[l]}` : baseLabel;
    moreBtn.classList.toggle('is-active', isActiveOverflowed);
    moreBtn.setAttribute('aria-expanded', state.moreFiltersOpen ? 'true' : 'false');
    menu.hidden = !state.moreFiltersOpen;
    menu.classList.remove('align-left');

    if (state.moreFiltersOpen) {
      const barRect = bar.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      if (menuRect.left < barRect.left - 1 || menuRect.left < 8) {
        menu.classList.add('align-left');
      }
    }
  }

  function renderPage() {
    const l = state.lang;
    const t = UI[l];

    const barsMarkup = Array.from({ length: 100 }, (_, i) => {
      const slot = AI100_SLOTS[i];
      const classes = ['vernier-bar-btn'];
      if (i % 10 === 0) classes.push('is-decade');
      if (slot) {
        if (slot.status === 'live') classes.push('is-live');
        else if (slot.status === 'progress') classes.push('is-progress');
        else if (slot.status === 'demo') classes.push('is-demo');
      } else {
        classes.push('is-empty');
      }
      if (i === state.selectedSlot) classes.push('is-selected');
      return `<button type="button" class="${classes.join(' ')}" data-slot="${i}" aria-label="${escapeHtml(formatSlotText(i))}"><span class="vernier-bar"></span></button>`;
    }).join('');

    const worksMarkup = WORKS.map((w) => {
      const secondaryHtml = w.secondary
        ? `<a class="work-secondary-pill" href="${w.secondary.url}" target="_blank" rel="noopener">${escapeHtml(w.secondary[l])}</a>`
        : '';
      return `
        <div class="work-row focus-item morph-lock">
          <div class="work-row-head">
            <div class="work-row-title-group">
              <span class="px-cursor" aria-hidden="true">▸</span>
              <a class="work-primary-link" href="${w.url}" target="_blank" rel="noopener">${escapeHtml(w.title)} ↗</a>
              ${secondaryHtml}
            </div>
            <span class="work-row-tag">${escapeHtml(w.tag)}</span>
          </div>
          <p class="work-row-desc">${escapeHtml(w.desc[l])}</p>
        </div>
      `;
    }).join('');

    const enActive = l === 'en' ? 'is-current' : '';
    const zhActive = l === 'zh' ? 'is-current' : '';
    const identityCls = state.aliasPinned ? 'identity-reveal is-pinned' : 'identity-reveal';
    const bioBoxCls = state.bioDecoded ? 'bio-box morph-lock is-decoded' : 'bio-box morph-lock';
    const mascotSvg = state.aliasPinned ? SVG_MASCOT_AWAKE : SVG_MASCOT_IDLE;
    const themeIcon = state.theme === 'dark' ? SVG_SUN : SVG_MOON;
    const themeLabel = state.theme === 'dark' ? t.toLight : t.toDark;
    const worksCount = String(1 + WORKS.length).padStart(2, '0');
    const filteredNotes = getFilteredNotes();
    const notesCount = String(filteredNotes.length).padStart(2, '0');
    const totalNotes = filteredNotes.length;
    const totalPages = Math.max(1, Math.ceil(totalNotes / NOTES_PAGE_SIZE));
    if (state.notePage >= totalPages) state.notePage = totalPages - 1;
    if (state.notePage < 0) state.notePage = 0;
    const pageStart = state.notePage * NOTES_PAGE_SIZE;
    const pagedNotes = filteredNotes.slice(pageStart, pageStart + NOTES_PAGE_SIZE);
    const pageEnd = pageStart + pagedNotes.length;
    const hasPrevPage = state.notePage > 0;
    const hasNextPage = state.notePage + 1 < totalPages;
    const pageReadout = l === 'zh'
      ? `第 ${state.notePage + 1}/${totalPages} 页 · ${pageStart + 1}–${pageEnd}`
      : `PAGE ${state.notePage + 1}/${totalPages} · ${pageStart + 1}–${pageEnd}`;
    const pagerMarkup = state.notesLoaded && !state.notesError && totalPages > 1
      ? `
            <nav class="notes-pager" id="notes-pager" aria-label="${l === 'zh' ? '笔记分页' : 'Notes pagination'}">
              <span class="notes-pager-info" id="notes-pager-info">${escapeHtml(pageReadout)}</span>
              <div class="notes-pager-controls">
                <button type="button" class="note-filter-btn note-page-btn" id="notes-page-prev"${hasPrevPage ? '' : ' disabled'}>${escapeHtml(t.prevPage)}</button>
                <button type="button" class="note-filter-btn note-page-btn" id="notes-page-next"${hasNextPage ? '' : ' disabled'}>${escapeHtml(t.nextPage)}</button>
              </div>
            </nav>`
      : '';

    const filterItems = NOTE_FILTERS.map((f) => {
      const count = f.id === 'all'
        ? state.notes.length
        : state.notes.filter((n) => (n.tag || 'ai') === f.id).length;
      return {
        id: f.id,
        label: f[l],
        countStr: String(count).padStart(2, '0'),
        isActive: state.noteFilter === f.id
      };
    });

    const filterRowButtons = filterItems.map((item) => (
      `<button type="button" class="note-filter-btn${item.isActive ? ' is-active' : ''}" data-note-filter="${item.id}" aria-pressed="${item.isActive ? 'true' : 'false'}">${escapeHtml(item.label)} · ${item.countStr}</button>`
    )).join('');

    const filterOverflowItems = filterItems.map((item) => (
      `<button type="button" class="note-more-item${item.isActive ? ' is-active' : ''}" data-note-filter="${item.id}" data-overflow-for="${item.id}" role="menuitemradio" aria-checked="${item.isActive ? 'true' : 'false'}"><span>${escapeHtml(item.label)}</span><span>${item.countStr}</span></button>`
    )).join('');

    const filterMarkup = `
      ${filterRowButtons}
      <div class="notes-more-wrap" id="notes-more-wrap" hidden>
        <button type="button" class="note-filter-btn note-more-btn" id="notes-more-btn" aria-haspopup="true" aria-expanded="${state.moreFiltersOpen ? 'true' : 'false'}" aria-controls="notes-more-menu">
          <span id="notes-more-label">${escapeHtml(t.moreCategories)}</span>
          <span class="more-caret" aria-hidden="true">${SVG_CARET_DOWN}</span>
        </button>
        <div class="notes-more-menu" id="notes-more-menu" role="menu"${state.moreFiltersOpen ? '' : ' hidden'}>
          ${filterOverflowItems}
        </div>
      </div>
    `;

    pageRoot.innerHTML = `
      <div class="workspace-grid">
        <aside class="profile-rail" aria-label="Profile">
          <div class="profile-card">
            <div class="profile-topbar">
              <span class="px-winbox" aria-hidden="true"></span>
              <span class="sheet-pinstripe" aria-hidden="true"></span>
              <div class="header-controls">
                <button type="button" class="theme-toggle" id="theme-toggle" aria-label="${escapeHtml(themeLabel)}" title="${escapeHtml(themeLabel)}">${themeIcon}</button>
                <button type="button" class="lang-switch" id="lang-switch" aria-label="Switch language">
                  <span class="${enActive}">EN</span><span>/</span><span class="${zhActive}">中文</span>
                </button>
              </div>
            </div>

            <div class="profile-body">
              <div class="${identityCls}" id="identity-reveal">
                <h1 class="site-name">
                  <button type="button" class="name-trigger" id="name-trigger" aria-expanded="${state.aliasPinned ? 'true' : 'false'}">
                    <span class="name-label">
                      <span>Wang Dong</span><span class="name-sep">/</span><span>王东</span>
                    </span>
                    <span class="mascot-slot" id="mascot-slot">${mascotSvg}</span>
                  </button>
                </h1>
                <div class="alias-drawer" id="alias-drawer">
                  <div class="alias-drawer-inner">
                    <p class="alias-copy">
                      Also known as <a href="https://github.com/wwmogu" target="_blank" rel="noopener" class="alias-link">wwmogu</a> on GitHub and <a href="https://x.com/0xDo0wee" target="_blank" rel="noopener" class="alias-link">0xDo0wee</a> on X.
                    </p>
                  </div>
                </div>
              </div>

              <div class="${bioBoxCls}" id="bio-box">
                <p class="bio-copy">${escapeHtml(PROFILE.bio[l])}</p>
                <div class="meta-links-bar">
                  <span class="coords-label"><span class="px-led" aria-hidden="true"></span>${escapeHtml(PROFILE.coords)}</span>
                  <nav class="ext-links" aria-label="External links">
                    ${PROFILE.links.map((lk) => `<a class="ext-link" href="${lk.url}" target="_blank" rel="noopener">${escapeHtml(lk.label)}</a>`).join('')}
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div class="content-stream">
          <section class="section-block" aria-labelledby="work-heading">
            <div class="ledger-head">
              <h2 class="ledger-title" id="work-heading">${t.workTitle}</h2>
              <span class="ledger-dither" aria-hidden="true"></span>
              <span class="ledger-meta">${worksCount}</span>
            </div>

            <div class="focus-list">
              <div class="specimen-wrap focus-item morph-lock">
                <div class="specimen-card px-chip">
                  <div class="specimen-top">
                    <a class="specimen-title" href="https://ainative100.pages.dev/" target="_blank" rel="noopener">AI Native 100 ↗</a>
                    <span class="specimen-counter">10 / 100</span>
                  </div>
                  <p class="specimen-desc">${escapeHtml(t.ai100Desc)}</p>
                  <div class="vernier-bars" id="ai100-bars" role="group" aria-label="AI Native 100 progress bar scale">
                    ${barsMarkup}
                  </div>
                  <div class="slot-bar">
                    <span class="slot-readout" id="slot-readout">${escapeHtml(formatSlotText(state.selectedSlot))}</span>
                    <span class="slot-controls">
                      <button type="button" class="slot-step-btn" id="slot-prev-btn" aria-label="Previous confirmed slot">‹</button>
                      <button type="button" class="slot-step-btn" id="slot-next-btn" aria-label="Next confirmed slot">›</button>
                      <a class="slot-open-link" id="slot-open-link" href="${getSlotUrl(state.selectedSlot)}" target="_blank" rel="noopener">${escapeHtml(t.openSlot)}</a>
                    </span>
                  </div>
                </div>
              </div>

              ${worksMarkup}
            </div>
          </section>

          <section class="section-block" aria-labelledby="notes-heading">
            <div class="ledger-head">
              <h2 class="ledger-title" id="notes-heading">${t.notesTitle}</h2>
              <span class="ledger-dither" aria-hidden="true"></span>
              <span class="ledger-meta">${notesCount}</span>
            </div>

            <div class="notes-filter-bar" role="group" aria-label="${l === 'zh' ? '笔记分类筛选' : 'Filter notes'}">
              ${filterMarkup}
            </div>

            <div class="focus-list notes-ledger" id="notes-list">
              ${renderNotesMarkup(pagedNotes)}
            </div>
            ${pagerMarkup}
          </section>

          <footer class="colophon-footer morph-lock">
            <span>${t.colophonLeft}</span>
            <span>${escapeHtml(`${t.colophonRight} · ${getSiteHostLabel()}`)}</span>
          </footer>
        </div>
      </div>
    `;

    document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en';
    bindPageEvents();
    syncFilterOverflow();
    lockMorphHeights();
  }

  function updateSlotDisplay(idx) {
    state.selectedSlot = idx;
    const readout = document.getElementById('slot-readout');
    const link = document.getElementById('slot-open-link');
    if (readout) readout.textContent = formatSlotText(idx);
    if (link) link.href = getSlotUrl(idx);
    pageRoot.querySelectorAll('[data-slot]').forEach((el) => {
      el.classList.toggle('is-selected', Number(el.dataset.slot) === idx);
    });
  }

  function bindPageEvents() {
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
        try {
          localStorage.setItem('wwmogu-theme', nextTheme);
        } catch (e) {
          /* ignore unavailable storage */
        }
        applyTheme(nextTheme);
      });
    }

    const langBtn = document.getElementById('lang-switch');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        state.lang = state.lang === 'en' ? 'zh' : 'en';
        renderPage();
        if (state.activeNoteId) renderSheet();
      });
    }

    const identityReveal = document.getElementById('identity-reveal');
    const nameTrigger = document.getElementById('name-trigger');
    const mascotSlot = document.getElementById('mascot-slot');

    if (identityReveal && nameTrigger && mascotSlot) {
      const setAwakeMascot = () => {
        mascotSlot.innerHTML = SVG_MASCOT_AWAKE;
      };
      const syncMascot = () => {
        mascotSlot.innerHTML = state.aliasPinned ? SVG_MASCOT_AWAKE : SVG_MASCOT_IDLE;
      };

      identityReveal.addEventListener('mouseenter', setAwakeMascot);
      identityReveal.addEventListener('focusin', setAwakeMascot);
      identityReveal.addEventListener('mouseleave', syncMascot);
      identityReveal.addEventListener('focusout', syncMascot);

      nameTrigger.addEventListener('click', () => {
        state.aliasPinned = !state.aliasPinned;
        identityReveal.classList.toggle('is-pinned', state.aliasPinned);
        nameTrigger.setAttribute('aria-expanded', state.aliasPinned ? 'true' : 'false');
        syncMascot();
      });
    }

    const bioBox = document.getElementById('bio-box');
    if (bioBox) {
      bioBox.addEventListener('click', (e) => {
        if (e.target && e.target.closest && e.target.closest('a, button')) return;
        state.bioDecoded = !state.bioDecoded;
        bioBox.classList.toggle('is-decoded', state.bioDecoded);
      });
    }

    pageRoot.querySelectorAll('[data-slot]').forEach((barBtn) => {
      const idx = Number(barBtn.dataset.slot);
      barBtn.addEventListener('mouseenter', () => updateSlotDisplay(idx));
      barBtn.addEventListener('focus', () => updateSlotDisplay(idx));
      barBtn.addEventListener('click', () => updateSlotDisplay(idx));
    });

    const prevSlotBtn = document.getElementById('slot-prev-btn');
    const nextSlotBtn = document.getElementById('slot-next-btn');
    if (prevSlotBtn) {
      prevSlotBtn.addEventListener('click', () => {
        const cur = state.selectedSlot < AI100_SLOTS.length ? state.selectedSlot : 0;
        const prev = (cur + AI100_SLOTS.length - 1) % AI100_SLOTS.length;
        updateSlotDisplay(prev);
      });
    }
    if (nextSlotBtn) {
      nextSlotBtn.addEventListener('click', () => {
        const cur = state.selectedSlot < AI100_SLOTS.length ? state.selectedSlot : -1;
        const next = (cur + 1) % AI100_SLOTS.length;
        updateSlotDisplay(next);
      });
    }

    pageRoot.querySelectorAll('[data-note-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.noteFilter = btn.dataset.noteFilter || 'all';
        state.notePage = 0;
        state.moreFiltersOpen = false;
        renderPage();
      });
    });

    const prevPageBtn = document.getElementById('notes-page-prev');
    if (prevPageBtn) {
      prevPageBtn.addEventListener('click', () => {
        if (state.notePage > 0) {
          state.notePage -= 1;
          renderPage();
          const notesHead = document.getElementById('notes-heading');
          if (notesHead && notesHead.getBoundingClientRect().top < 0) {
            notesHead.scrollIntoView({ block: 'start' });
          }
        }
      });
    }

    const nextPageBtn = document.getElementById('notes-page-next');
    if (nextPageBtn) {
      nextPageBtn.addEventListener('click', () => {
        const totalPages = Math.ceil(getFilteredNotes().length / NOTES_PAGE_SIZE);
        if (state.notePage + 1 < totalPages) {
          state.notePage += 1;
          renderPage();
          const notesHead = document.getElementById('notes-heading');
          if (notesHead && notesHead.getBoundingClientRect().top < 0) {
            notesHead.scrollIntoView({ block: 'start' });
          }
        }
      });
    }

    const moreBtn = document.getElementById('notes-more-btn');
    if (moreBtn) {
      moreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.moreFiltersOpen = !state.moreFiltersOpen;
        syncFilterOverflow();
      });
    }

    pageRoot.querySelectorAll('[data-note-id]').forEach((btn) => {
      btn.addEventListener('click', () => openSheet(btn.dataset.noteId));
    });
  }

  async function ensureNoteLoaded(note) {
    if (!note || typeof note.file !== 'string' || !/^[A-Za-z0-9._-]+\.md$/.test(note.file) || note.file.includes('..')) {
      throw new Error('Invalid note path');
    }
    if (noteCache.has(note.file)) {
      return noteCache.get(note.file);
    }
    const resp = await fetch(`notes/${encodeURIComponent(note.file)}`);
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status}`);
    }
    const raw = await resp.text();
    const parsed = parseNoteDocument(raw);
    noteCache.set(note.file, parsed);
    return parsed;
  }

  async function renderSheet(resetScroll) {
    if (!state.activeNoteId) {
      sheetBackdrop.classList.remove('is-open');
      sheetBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      return;
    }

    const sheetNotes = getSheetNotes();
    const idx = sheetNotes.findIndex((n) => n.id === state.activeNoteId);
    const note = sheetNotes[idx];
    if (!note) return;

    const l = state.lang;
    const t = UI[l];
    const getTitle = (item) => (item.title && (item.title[l] || item.title.en || item.title.zh)) || item.id;

    sheetBackdrop.classList.add('is-open');
    sheetBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    sheetDate.textContent = note.date || '';
    sheetPermalinkBtn.textContent = `${getSiteHostLabel()}/#note/${note.id}`;
    sheetPermalinkBtn.dataset.hash = `#note/${note.id}`;
    sheetTitle.textContent = getTitle(note);

    if (sheetNotes.length <= 1) {
      sheetFooter.setAttribute('hidden', '');
    } else {
      sheetFooter.removeAttribute('hidden');
      const prevNote = idx > 0 ? sheetNotes[idx - 1] : null;
      const nextNote = idx < sheetNotes.length - 1 ? sheetNotes[idx + 1] : null;

      sheetPrevBtn.disabled = !prevNote;
      sheetPrevBtn.textContent = prevNote ? `← ${getTitle(prevNote)}` : t.noPrev;
      sheetPrevBtn.onclick = prevNote ? () => openSheet(prevNote.id) : null;

      sheetNextBtn.disabled = !nextNote;
      sheetNextBtn.textContent = nextNote ? `${getTitle(nextNote)} →` : t.noNext;
      sheetNextBtn.onclick = nextNote ? () => openSheet(nextNote.id) : null;
    }

    if (noteCache.has(note.file)) {
      const cached = noteCache.get(note.file);
      sheetProse.innerHTML = l === 'zh' ? cached.zhHtml : cached.enHtml;
      if (resetScroll) resetSheetScroll();
      return;
    }

    sheetProse.innerHTML = `<p class="sheet-status-note">${escapeHtml(t.loadingNote)}</p>`;
    if (resetScroll) resetSheetScroll();
    try {
      const parsed = await ensureNoteLoaded(note);
      if (state.activeNoteId === note.id) {
        const curLang = state.lang;
        sheetProse.innerHTML = curLang === 'zh' ? parsed.zhHtml : parsed.enHtml;
        if (resetScroll) resetSheetScroll();
      }
    } catch (err) {
      if (state.activeNoteId === note.id) {
        sheetProse.innerHTML = `<p class="sheet-status-note">${escapeHtml(UI[state.lang].loadNoteError)}</p>`;
      }
    }
  }

  function openSheet(noteId) {
    state.activeNoteId = noteId;
    try {
      history.replaceState(null, '', `#note/${noteId}`);
    } catch (e) {
      /* ignore restricted history contexts */
    }
    renderSheet(true);
  }

  function closeSheet() {
    state.activeNoteId = null;
    try {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch (e) {
      /* ignore restricted history contexts */
    }
    renderSheet();
  }

  function stepSheet(delta) {
    if (!state.activeNoteId) return;
    const sheetNotes = getSheetNotes();
    const idx = sheetNotes.findIndex((n) => n.id === state.activeNoteId);
    const target = sheetNotes[idx + delta];
    if (target) openSheet(target.id);
  }

  if (sheetCloseBtn) {
    sheetCloseBtn.innerHTML = `<span>ESC</span>${SVG_CLOSE_7}`;
    sheetCloseBtn.addEventListener('click', closeSheet);
  }

  sheetBackdrop.addEventListener('click', (e) => {
    if (e.target === sheetBackdrop) closeSheet();
  });

  sheetPermalinkBtn.addEventListener('click', () => {
    const hash = sheetPermalinkBtn.dataset.hash || (state.activeNoteId ? `#note/${state.activeNoteId}` : '');
    const url = buildNotePermalink(hash);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    sheetPermalinkBtn.textContent = UI[state.lang].copied;
    setTimeout(() => {
      if (state.activeNoteId) {
        sheetPermalinkBtn.textContent = `${getSiteHostLabel()}/#note/${state.activeNoteId}`;
      }
    }, 1200);
  });

  document.addEventListener('click', (e) => {
    if (!state.moreFiltersOpen) return;
    const wrap = document.getElementById('notes-more-wrap');
    if (wrap && !wrap.contains(e.target)) {
      state.moreFiltersOpen = false;
      syncFilterOverflow();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!state.activeNoteId) {
      if (e.key === 'Escape' && state.moreFiltersOpen) {
        const menu = document.getElementById('notes-more-menu');
        const moreBtn = document.getElementById('notes-more-btn');
        const wasInsideMenu = !!(menu && menu.contains(document.activeElement));
        state.moreFiltersOpen = false;
        syncFilterOverflow();
        if (wasInsideMenu && moreBtn && moreBtn.focus) moreBtn.focus();
      }
      return;
    }
    if (e.key === 'Escape') {
      closeSheet();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepSheet(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepSheet(1);
    }
  });

  if (window.matchMedia) {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (e) => {
      if (!getSavedTheme()) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    };
    if (media.addEventListener) {
      media.addEventListener('change', handleSystemChange);
    }
  }

  async function loadManifest() {
    try {
      const resp = await fetch('notes/manifest.json');
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      state.notes = Array.isArray(data) ? data : [];
      state.notesLoaded = true;
      state.notesError = false;
    } catch (err) {
      state.notes = [];
      state.notesLoaded = true;
      state.notesError = true;
    }

    renderPage();

    if (window.location.hash && window.location.hash.startsWith('#note/')) {
      const slug = window.location.hash.slice(6);
      if (state.notes.some((n) => n.id === slug)) {
        state.activeNoteId = slug;
        renderSheet(true);
      }
    }
  }

  let resizeRaf = null;
  if (window.addEventListener) {
    window.addEventListener('resize', () => {
      if (typeof requestAnimationFrame === 'function') {
        if (resizeRaf) cancelAnimationFrame(resizeRaf);
        resizeRaf = requestAnimationFrame(() => {
          resizeRaf = null;
          syncFilterOverflow();
          lockMorphHeights();
        });
      } else {
        syncFilterOverflow();
        lockMorphHeights();
      }
    });

    window.addEventListener('hashchange', () => {
      if (window.location.hash && window.location.hash.startsWith('#note/')) {
        const slug = window.location.hash.slice(6);
        if (state.notes.some((n) => n.id === slug) && state.activeNoteId !== slug) {
          state.activeNoteId = slug;
          renderSheet(true);
        }
      } else if (state.activeNoteId) {
        state.activeNoteId = null;
        renderSheet();
      }
    });
  }

  if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
    document.fonts.ready.then(() => {
      syncFilterOverflow();
      lockMorphHeights();
    }).catch(() => {});
  }

  applyTheme(state.theme);
  renderPage();
  loadManifest();
})();
