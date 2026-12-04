# wwmogu.github.io

Minimal 1-bit pixel single-page personal site (`#FCFCFB` / `#111111` / `#737373` light & `#121316` / `#F2F2EE` / `#8E9096` dark) with inline Markdown notes.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Adding or Editing Notes

Drop any `.md` file into `notes/` and regenerate `notes/manifest.json`:

```bash
python3 scripts/sync_notes.py
```

Example single-language note (`notes/2026-12-example.md`):

```markdown
---
slug: example-note
date: 2026.12
tag: ai
title: Example Note
---

Write standard Markdown here (`##` headings, lists, blockquotes, fenced code blocks, links).
```

To provide separate English and Chinese versions in the same file, add an optional `title_zh` (and optional `tag`: `ai`, `tools`, `video`, `audio`, `eda`, `cpp`, or `games`) in frontmatter and split the body with a standalone `---zh---` line:

```markdown
---
slug: example-note
date: 2026.12
tag: ai
title: English Title
title_zh: 中文标题
---

English body...

---zh---

中文正文...
```

## Rebuilding the Pixel Webfonts

The main page renders globally in 1-bit pixel typography and reveals normal sans-serif prose on hover, focus, bio decode click, or when opening a note reading sheet.

Built assets under `fonts/`:

- `fonts/wwmogu-pixel.woff2` (`WwmoguPixelCore`) — dynamic ASCII + active UI/CJK subset of [Fusion Pixel 12px Proportional](https://github.com/TakWolf/fusion-pixel-font) ([SIL OFL 1.1](fonts/OFL.txt))
- `fonts/wwmogu-pixel-cjk.woff2` (`WwmoguPixelCJK`) — GB2312 + CJK punctuation subset (`unicode-range` lazy-loaded for any newly added Chinese notes)
- `fonts/wwmogu-pixel-sym.woff2` (`WwmoguPixelSym`) — BurnDot MIT `kMedium` pixel symbol fallbacks (e.g. `‹`, `›`) aligned on the same `1200`-UPM grid

To regenerate all pixel webfonts (after passing or caching `fusion-pixel-12px-proportional-zh_hans.ttf.woff2`):

```bash
python3 scripts/build_pixel_font.py --upstream-font /path/to/fusion-pixel-12px-proportional-zh_hans.ttf.woff2
```

(Requires `fonttools` and `brotli`.)

## Connecting `wwmogu.com`

1. At your DNS provider, point `wwmogu.com` to GitHub Pages:
   - Apex `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Or `www` `CNAME` record: `wwmogu.github.io`
2. Once DNS resolves, create a `CNAME` file in the repo root containing `wwmogu.com` and enable **Enforce HTTPS** in **Settings → Pages**.