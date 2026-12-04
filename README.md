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
title: Example Note
---

Write standard Markdown here (`##` headings, lists, blockquotes, fenced code blocks, links).
```

To provide separate English and Chinese versions in the same file, add an optional `title_zh` in frontmatter and split the body with a standalone `---zh---` line:

```markdown
---
slug: example-note
date: 2026.12
title: English Title
title_zh: 中文标题
---

English body...

---zh---

中文正文...
```

## Rebuilding the Pixel Webfont

`fonts/wwmogu-pixel.woff2` is compiled from BurnDot's MIT `kMedium` (`5×9`) pixel glyphs plus `11×10` pixel glyphs for `王东` and `中文`. To regenerate it:

```bash
python3 scripts/build_pixel_font.py
```

(Requires `fonttools` and `brotli`.)

## Connecting `wwmogu.com`

1. At your DNS provider, point `wwmogu.com` to GitHub Pages:
   - Apex `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Or `www` `CNAME` record: `wwmogu.github.io`
2. Once DNS resolves, create a `CNAME` file in the repo root containing `wwmogu.com` and enable **Enforce HTTPS** in **Settings → Pages**.