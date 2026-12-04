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
    kaomojiDefault: '⸌ဗိူ⸍',
    kaomojiAwake: '⸊ဗိူ⸉',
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
      tag: '71 PRs · Vulkan / ARM64',
      desc: {
        en: 'Open-source native ARM64 recompilation engine for Switch games. Contributed 71 PRs across the Android Vulkan/NVN GPU backend, gyro & haptics mapping, and Apple Silicon compute pipelines.',
        zh: '开源 Switch 游戏原生重编译引擎（直接把游戏代码改写为 ARM64 原生运行，而非传统模拟器）。参与了安卓 Vulkan / NVN 图形后端、手机陀螺仪马达映射与 Apple Silicon 计算管线，累计合入 71 个 PR。'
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

  const UI = {
    en: {
      workTitle: '01 / AI SLOPS',
      workMeta: 'On the record',
      ai100Desc: 'Human to Ironman — The human decides. The suit builds. On the record.',
      openSlot: 'Open ↗',
      notesTitle: '02 / NOTES',
      notesEmpty: 'No notes yet.',
      notesError: 'Could not load notes/manifest.json.',
      loadingNote: 'Loading note…',
      loadNoteError: 'Failed to load this note.',
      colophonLeft: 'build for fun, live for joy',
      colophonRight: 'Jialidun Lab · wwmogu.com',
      copied: 'Copied',
      noPrev: '← First',
      noNext: 'Last →'
    },
    zh: {
      workTitle: '01 / AI SLOPS',
      workMeta: '2025 — 2026',
      ai100Desc: 'Human to Ironman —— 人做决断，战甲施工，全程留档。',
      openSlot: '打开 ↗',
      notesTitle: '02 / 笔记',
      notesEmpty: '暂无笔记。',
      notesError: '未能加载 notes/manifest.json。',
      loadingNote: '正在读取…',
      loadNoteError: '读取笔记内容失败。',
      colophonLeft: 'build for fun, live for joy',
      colophonRight: 'Jialidun Lab · wwmogu.com',
      copied: '已复制链接',
      noPrev: '← 已是首篇',
      noNext: '已是最末 →'
    }
  };

  const state = {
    lang: 'en',
    aliasPinned: false,
    selectedSlot: 8,
    notes: [],
    notesLoaded: false,
    notesError: false,
    activeNoteId: null
  };

  const noteCache = new Map();

  const pageRoot = document.getElementById('page-root');
  const sheetBackdrop = document.getElementById('sheet-backdrop');
  const sheetDate = document.getElementById('sheet-date');
  const sheetPermalinkBtn = document.getElementById('sheet-permalink-btn');
  const sheetCloseBtn = document.getElementById('sheet-close-btn');
  const sheetTitle = document.getElementById('sheet-title');
  const sheetProse = document.getElementById('sheet-prose');
  const sheetFooter = document.getElementById('sheet-footer');
  const sheetPrevBtn = document.getElementById('sheet-prev-btn');
  const sheetNextBtn = document.getElementById('sheet-next-btn');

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
      trimmed.startsWith('/') ||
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

  function renderNotesMarkup() {
    const l = state.lang;
    const t = UI[l];

    if (!state.notesLoaded) {
      return `<p class="notes-empty">${t.loadingNote}</p>`;
    }
    if (state.notesError) {
      return `<p class="notes-empty">${t.notesError}</p>`;
    }
    if (state.notes.length === 0) {
      return `<p class="notes-empty">${t.notesEmpty}</p>`;
    }

    return state.notes
      .map((n) => {
        const titleText = (n.title && (n.title[l] || n.title.en || n.title.zh)) || n.id;
        return `
          <button type="button" class="note-row-btn focus-item" data-note-id="${escapeHtml(n.id)}">
            <span class="note-row-title">${escapeHtml(titleText)}</span>
            <span class="note-row-leader" aria-hidden="true"></span>
            <span class="note-row-date">${escapeHtml(n.date || '')}</span>
          </button>
        `;
      })
      .join('');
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
        <div class="work-row focus-item">
          <div class="work-row-head">
            <div class="work-row-title-group">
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
    const kaomojiGlyph = state.aliasPinned ? PROFILE.kaomojiAwake : PROFILE.kaomojiDefault;
    const notesCount = String(state.notes.length).padStart(2, '0');

    pageRoot.innerHTML = `
      <header class="site-header">
        <div class="${identityCls}" id="identity-reveal">
          <h1 class="site-name">
            <button type="button" class="name-trigger" id="name-trigger" aria-expanded="${state.aliasPinned ? 'true' : 'false'}">
              <span class="name-label">
                <span>Wang Dong</span><span class="name-sep">/</span><span>王东</span>
              </span>
              <span class="kaomoji-inline" id="kaomoji-glyph">${kaomojiGlyph}</span>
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
        <button type="button" class="lang-switch" id="lang-switch" aria-label="Switch language">
          <span class="${enActive}">EN</span><span>/</span><span class="${zhActive}">中文</span>
        </button>
      </header>

      <p class="bio-copy">${escapeHtml(PROFILE.bio[l])}</p>

      <div class="meta-links-bar">
        <span class="coords-label">${escapeHtml(PROFILE.coords)}</span>
        <nav class="ext-links" aria-label="External links">
          ${PROFILE.links.map((lk) => `<a class="ext-link" href="${lk.url}" target="_blank" rel="noopener">${escapeHtml(lk.label)}</a>`).join('')}
        </nav>
      </div>

      <section class="section-block" aria-labelledby="work-heading">
        <div class="ledger-head">
          <h2 class="ledger-title" id="work-heading">${t.workTitle}</h2>
          <span class="ledger-meta">${t.workMeta}</span>
        </div>

        <div class="focus-list">
          <div class="specimen-card focus-item">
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

          ${worksMarkup}
        </div>
      </section>

      <section class="section-block" aria-labelledby="notes-heading">
        <div class="ledger-head">
          <h2 class="ledger-title" id="notes-heading">${t.notesTitle}</h2>
          <span class="ledger-meta">${notesCount}</span>
        </div>

        <div class="focus-list" id="notes-list">
          ${renderNotesMarkup()}
        </div>
      </section>

      <footer class="colophon-footer">
        <span>${t.colophonLeft}</span>
        <span>${t.colophonRight}</span>
      </footer>
    `;

    document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en';
    bindPageEvents();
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
    const kaomojiGlyph = document.getElementById('kaomoji-glyph');

    if (identityReveal && nameTrigger && kaomojiGlyph) {
      const setAwakeGlyph = () => {
        kaomojiGlyph.textContent = PROFILE.kaomojiAwake;
      };
      const syncGlyph = () => {
        kaomojiGlyph.textContent = state.aliasPinned ? PROFILE.kaomojiAwake : PROFILE.kaomojiDefault;
      };

      identityReveal.addEventListener('mouseenter', setAwakeGlyph);
      identityReveal.addEventListener('focusin', setAwakeGlyph);
      identityReveal.addEventListener('mouseleave', syncGlyph);
      identityReveal.addEventListener('focusout', syncGlyph);

      nameTrigger.addEventListener('click', () => {
        state.aliasPinned = !state.aliasPinned;
        identityReveal.classList.toggle('is-pinned', state.aliasPinned);
        nameTrigger.setAttribute('aria-expanded', state.aliasPinned ? 'true' : 'false');
        syncGlyph();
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

    pageRoot.querySelectorAll('[data-note-id]').forEach((btn) => {
      btn.addEventListener('click', () => openSheet(btn.dataset.noteId));
    });
  }

  async function ensureNoteLoaded(note) {
    if (noteCache.has(note.file)) {
      return noteCache.get(note.file);
    }
    const resp = await fetch(`notes/${note.file}`);
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status}`);
    }
    const raw = await resp.text();
    const parsed = parseNoteDocument(raw);
    noteCache.set(note.file, parsed);
    return parsed;
  }

  async function renderSheet() {
    if (!state.activeNoteId) {
      sheetBackdrop.classList.remove('is-open');
      sheetBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      return;
    }

    const idx = state.notes.findIndex((n) => n.id === state.activeNoteId);
    const note = state.notes[idx];
    if (!note) return;

    const l = state.lang;
    const t = UI[l];
    const getTitle = (item) => (item.title && (item.title[l] || item.title.en || item.title.zh)) || item.id;

    sheetBackdrop.classList.add('is-open');
    sheetBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    sheetDate.textContent = note.date || '';
    sheetPermalinkBtn.textContent = `wwmogu.com/#note/${note.id}`;
    sheetPermalinkBtn.dataset.hash = `#note/${note.id}`;
    sheetTitle.textContent = getTitle(note);

    if (state.notes.length <= 1) {
      sheetFooter.setAttribute('hidden', '');
    } else {
      sheetFooter.removeAttribute('hidden');
      const prevNote = idx > 0 ? state.notes[idx - 1] : null;
      const nextNote = idx < state.notes.length - 1 ? state.notes[idx + 1] : null;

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
      return;
    }

    sheetProse.innerHTML = `<p class="sheet-status-note">${escapeHtml(t.loadingNote)}</p>`;
    try {
      const parsed = await ensureNoteLoaded(note);
      if (state.activeNoteId === note.id) {
        const curLang = state.lang;
        sheetProse.innerHTML = curLang === 'zh' ? parsed.zhHtml : parsed.enHtml;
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
    renderSheet();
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
    const idx = state.notes.findIndex((n) => n.id === state.activeNoteId);
    const target = state.notes[idx + delta];
    if (target) openSheet(target.id);
  }

  sheetCloseBtn.addEventListener('click', closeSheet);
  sheetBackdrop.addEventListener('click', (e) => {
    if (e.target === sheetBackdrop) closeSheet();
  });

  sheetPermalinkBtn.addEventListener('click', () => {
    const url = `https://wwmogu.com/${sheetPermalinkBtn.dataset.hash}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    sheetPermalinkBtn.textContent = UI[state.lang].copied;
    setTimeout(() => {
      if (state.activeNoteId) {
        sheetPermalinkBtn.textContent = `wwmogu.com/#note/${state.activeNoteId}`;
      }
    }, 1200);
  });

  document.addEventListener('keydown', (e) => {
    if (!state.activeNoteId) return;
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
        renderSheet();
      }
    }
  }

  renderPage();
  loadManifest();
})();
