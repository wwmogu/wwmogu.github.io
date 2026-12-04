#!/usr/bin/env python3
"""Build global 1-bit pixel webfonts for wwmogu.github.io.

Outputs in fonts/:
  - wwmogu-pixel.woff2     (WwmoguPixelCore: dynamic ASCII + active UI/CJK subset of Fusion Pixel 12px Proportional, OFL-1.1)
  - wwmogu-pixel-cjk.woff2 (WwmoguPixelCJK: full GB2312 + CJK punctuation subset of Fusion Pixel 12px Proportional, OFL-1.1)
  - wwmogu-pixel-sym.woff2 (WwmoguPixelSym: MIT BurnDot 5x9 symbol/glyph fallbacks such as ‹ › on the 1200-UPM grid)
"""

from __future__ import annotations

import argparse
import io
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont

REPO_ROOT = Path(__file__).resolve().parent.parent
FONTS_DIR = REPO_ROOT / "fonts"
CORE_OUT = FONTS_DIR / "wwmogu-pixel.woff2"
CJK_OUT = FONTS_DIR / "wwmogu-pixel-cjk.woff2"
SYM_OUT = FONTS_DIR / "wwmogu-pixel-sym.woff2"

CELL = 100
UPM = 1200
ASCENT = 1300
DESCENT = -300

EXTRA_UI_CHARS = "°′·—–…‘’“”‹›←→↗×▸■□「」『』（）【】《》，。：；！？、"

# BurnDot MIT kMedium (5x9) glyph bitmaps & symbol extensions aligned to UPM 1200 (1 cell = 100 units)
SYM_GLYPHS: dict[str, list[str]] = {
    " ": ["..."],
    "0": [".###.", "#...#", "#...#", "#..##", "#.#.#", "##..#", "#...#", "#...#", ".###."],
    "1": ["..#..", ".##..", "#.#..", "..#..", "..#..", "..#..", "..#..", "..#..", "#####"],
    "2": [".###.", "#...#", "....#", "....#", "...#.", "..#..", ".#...", "#....", "#####"],
    "3": [".###.", "#...#", "....#", "....#", "..##.", "....#", "....#", "#...#", ".###."],
    "4": ["...#.", "..##.", ".#.#.", "#..#.", "#..#.", "#####", "...#.", "...#.", "...#."],
    "5": ["#####", "#....", "#....", "####.", "....#", "....#", "....#", "#...#", ".###."],
    "6": ["..##.", ".#...", "#....", "#....", "####.", "#...#", "#...#", "#...#", ".###."],
    "7": ["#####", "....#", "....#", "...#.", "...#.", "..#..", "..#..", "..#..", "..#.."],
    "8": [".###.", "#...#", "#...#", "#...#", ".###.", "#...#", "#...#", "#...#", ".###."],
    "9": [".###.", "#...#", "#...#", "#...#", ".####", "....#", "....#", "...#.", ".##.."],
    ".": [".", ".", ".", ".", ".", ".", ".", ".", "#"],
    ",": ["..", "..", "..", "..", "..", "..", "..", ".#", ".#", "#."],
    ":": [".", ".", ".", ".", "#", ".", ".", ".", "#"],
    ";": ["..", "..", "..", "..", ".#", "..", "..", "..", ".#", "#."],
    "-": ["....", "....", "....", "....", "....", "####"],
    "/": ["....#", "....#", "...#.", "...#.", "..#..", ".#...", ".#...", "#....", "#...."],
    "→": [".......", ".......", ".......", "....#..", ".....#.", "#######", ".....#.", "....#.."],
    "←": [".......", ".......", ".......", "..#....", ".#.....", "#######", ".#.....", "..#...."],
    "↗": [".....", ".....", "..###", "...##", "..#.#", ".#...", "#...."],
    "‹": ["...", "...", "...", "..#", ".#.", "#..", ".#.", "..#"],
    "›": ["...", "...", "...", "#..", ".#.", "..#", ".#.", "#.."],
    "·": [".", ".", ".", ".", ".", "#"],
    "…": [".....", ".....", ".....", ".....", ".....", ".....", ".....", ".....", "#.#.#"],
    "–": [".....", ".....", ".....", ".....", ".....", "#####"],
    "—": ["........", "........", "........", "........", "........", "########"],
    "×": [".....", ".....", ".....", ".....", "#...#", ".#.#.", "..#..", ".#.#.", "#...#"],
    "°": [".#.", "#.#", ".#."],
    "′": [".#", ".#", "#."],
    "▸": ["....", "....", ".#..", ".##.", ".###", ".##.", ".#.."],
    "■": [".....", ".....", "#####", "#####", "#####", "#####", "#####"],
    "□": [".....", ".....", "#####", "#...#", "#...#", "#...#", "#####"],
}


def draw_bitmap_glyph(rows: list[str]):
    pen = TTGlyphPen(None)
    lsb = None

    for y, row in enumerate(rows):
        y0 = (8 - y) * CELL
        y1 = (9 - y) * CELL
        x = 0
        width = len(row)
        while x < width:
            if row[x] != "#":
                x += 1
                continue
            end = x
            while end < width and row[end] == "#":
                end += 1
            x0 = x * CELL
            x1 = end * CELL
            if lsb is None or x0 < lsb:
                lsb = x0
            pen.moveTo((x0, y0))
            pen.lineTo((x0, y1))
            pen.lineTo((x1, y1))
            pen.lineTo((x1, y0))
            pen.closePath()
            x = end

    glyph = pen.glyph()
    width_cells = len(rows[0]) if rows else 3
    advance = (width_cells + 1) * CELL
    return glyph, advance, (0 if lsb is None else lsb)


def build_symbol_font() -> set[int]:
    glyph_order = [".notdef"]
    glyph_map = {}
    metrics = {}
    cmap: dict[int, str] = {}

    notdef_pen = TTGlyphPen(None)
    glyph_map[".notdef"] = notdef_pen.glyph()
    metrics[".notdef"] = (600, 0)

    for ch, rows in SYM_GLYPHS.items():
        cp = ord(ch)
        name = "space" if ch == " " else f"uni{cp:04X}"
        glyph, advance, lsb = draw_bitmap_glyph(rows)
        glyph_order.append(name)
        glyph_map[name] = glyph
        metrics[name] = (advance, lsb)
        cmap[cp] = name

    fb = FontBuilder(UPM, isTTF=True)
    fb.setupGlyphOrder(glyph_order)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyph_map)
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=ASCENT, descent=DESCENT)
    fb.setupNameTable({"familyName": "WwmoguPixelSym", "styleName": "Regular"})
    fb.setupOS2(
        sTypoAscender=ASCENT,
        sTypoDescender=DESCENT,
        sTypoLineGap=0,
        usWinAscent=ASCENT,
        usWinDescent=abs(DESCENT),
        sxHeight=600,
        sCapHeight=900,
    )
    fb.setupPost()

    FONTS_DIR.mkdir(parents=True, exist_ok=True)
    fb.font.flavor = "woff2"
    fb.save(str(SYM_OUT))
    print(f"Built {SYM_OUT} ({SYM_OUT.stat().st_size} bytes, {len(cmap)} glyphs)")
    return set(cmap.keys())


def collect_active_unicodes() -> set[int]:
    texts: list[str] = [EXTRA_UI_CHARS]
    for rel in ("index.html", "scripts/main.js", "notes/manifest.json"):
        path = REPO_ROOT / rel
        if path.exists():
            texts.append(path.read_text(encoding="utf-8"))
    notes_dir = REPO_ROOT / "notes"
    if notes_dir.exists():
        for md in sorted(notes_dir.glob("*.md")):
            texts.append(md.read_text(encoding="utf-8"))

    cps = {ord(ch) for ch in "".join(texts) if ch not in "\r\n\t"}
    cps.update(range(0x0020, 0x007F))
    return cps


def collect_gb2312_unicodes() -> set[int]:
    cps: set[int] = set()
    for b1 in range(0xA1, 0xFF):
        for b2 in range(0xA1, 0xFF):
            try:
                ch = bytes([b1, b2]).decode("gb2312")
            except UnicodeDecodeError:
                continue
            if len(ch) == 1:
                cps.add(ord(ch))
    cps.update(range(0x3000, 0x3040))
    cps.update(range(0xFF01, 0xFF61))
    return cps


def subset_woff2(upstream_bytes: bytes, unicodes: set[int], family_name: str, out_path: Path) -> set[int]:
    font = TTFont(io.BytesIO(upstream_bytes))
    options = Options(
        flavor="woff2",
        layout_features=["*"],
        name_IDs=["*"],
        drop_tables=["vhea", "vmtx"],
        recalc_bounds=True,
        recalc_timestamp=False,
    )
    subsetter = Subsetter(options=options)
    subsetter.populate(unicodes=sorted(unicodes))
    subsetter.subset(font)

    name_table = font["name"]
    for rec in name_table.names:
        if rec.nameID in (1, 4, 16):
            rec.string = family_name
        elif rec.nameID == 6:
            rec.string = f"{family_name}-Regular"

    out_path.parent.mkdir(parents=True, exist_ok=True)
    font.flavor = "woff2"
    font.save(str(out_path))
    covered = set(font.getBestCmap().keys())
    print(f"Built {out_path} ({out_path.stat().st_size} bytes, {len(covered)} glyphs)")
    return covered


def locate_upstream_font(explicit: str | None) -> Path | None:
    candidates = []
    if explicit:
        candidates.append(Path(explicit))
    candidates.extend([
        Path("/tmp/fontbuild/fusion-pixel-12px-proportional-zh_hans.ttf.woff2"),
        REPO_ROOT / "build" / "fusion-pixel-12px-proportional-zh_hans.ttf.woff2",
    ])
    for cand in candidates:
        if cand.is_file():
            return cand
    return None


def main() -> None:
    parser = argparse.ArgumentParser(description="Build 1-bit pixel webfonts.")
    parser.add_argument(
        "--upstream-font",
        default=None,
        help="Path to fusion-pixel-12px-proportional-zh_hans.ttf.woff2",
    )
    args = parser.parse_args()

    sym_cps = build_symbol_font()
    upstream_path = locate_upstream_font(args.upstream_font)
    if not upstream_path:
        raise FileNotFoundError(
            "Upstream fusion-pixel-12px-proportional-zh_hans.ttf.woff2 not found. "
            "Pass --upstream-font /path/to/fusion-pixel-12px-proportional-zh_hans.ttf.woff2."
        )

    upstream_bytes = upstream_path.read_bytes()
    active_cps = collect_active_unicodes()
    core_covered = subset_woff2(upstream_bytes, active_cps, "WwmoguPixelCore", CORE_OUT)

    gb_cps = collect_gb2312_unicodes()
    cjk_covered = subset_woff2(upstream_bytes, gb_cps, "WwmoguPixelCJK", CJK_OUT)

    combined = core_covered | cjk_covered | sym_cps
    missing = sorted((cp, chr(cp)) for cp in active_cps if cp not in combined)
    if missing:
        raise RuntimeError(f"Missing glyphs from built fonts: {missing}")
    print(f"Verified 100% coverage of all {len(active_cps)} active UI/note characters.")


if __name__ == "__main__":
    main()
