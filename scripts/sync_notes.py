#!/usr/bin/env python3
"""Scan notes/*.md and generate notes/manifest.json for the single-page site."""

import json
import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
NOTES_DIR = REPO_ROOT / "notes"
MANIFEST_PATH = NOTES_DIR / "manifest.json"


def strip_quotes(value: str) -> str:
    value = value.strip()
    if len(value) >= 2 and value[0] == value[-1] and value[0] in ("'", '"'):
        return value[1:-1]
    return value


def parse_frontmatter(text: str) -> tuple[dict[str, str], str]:
    normalized = text.replace("\r\n", "\n")
    meta: dict[str, str] = {}
    body = normalized

    if normalized.startswith("---\n"):
        end_idx = normalized.find("\n---\n", 4)
        if end_idx != -1:
            raw_header = normalized[4:end_idx]
            body = normalized[end_idx + 5 :]
            for line in raw_header.splitlines():
                if not line.strip() or line.lstrip().startswith("#"):
                    continue
                if ":" in line:
                    key, val = line.split(":", 1)
                    meta[key.strip()] = strip_quotes(val)

    return meta, body


def derive_slug(stem: str) -> str:
    cleaned = re.sub(r"^\d{4}-\d{2}(?:-\d{2})?-", "", stem)
    cleaned = re.sub(r"[^a-zA-Z0-9_-]+", "-", cleaned).strip("-").lower()
    return cleaned or stem.lower()


def derive_date(stem: str) -> str:
    match = re.match(r"^(\d{4})-(\d{2})", stem)
    if match:
        return f"{match.group(1)}.{match.group(2)}"
    return ""


def derive_title(body: str, fallback: str) -> str:
    for line in body.splitlines():
        stripped = line.strip()
        if stripped.startswith("# "):
            return stripped[2:].strip()
    return fallback


def build_manifest() -> list[dict]:
    if not NOTES_DIR.exists():
        return []

    entries: list[dict] = []
    for path in sorted(NOTES_DIR.glob("*.md")):
        raw = path.read_text(encoding="utf-8")
        meta, body = parse_frontmatter(raw)

        slug = meta.get("slug") or derive_slug(path.stem)
        date = meta.get("date") or derive_date(path.stem)
        tag = (meta.get("tag") or "ai").strip().lower()
        title_en = meta.get("title") or derive_title(body, slug)
        title_zh = meta.get("title_zh") or title_en

        entries.append(
            {
                "id": slug,
                "date": date,
                "tag": tag,
                "file": path.name,
                "title": {
                    "en": title_en,
                    "zh": title_zh,
                },
            }
        )

    entries.sort(key=lambda item: (item["date"], item["file"]), reverse=True)
    return entries


def main() -> None:
    manifest = build_manifest()
    MANIFEST_PATH.write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    print(f"Synced {len(manifest)} note(s) to {MANIFEST_PATH}")


if __name__ == "__main__":
    main()
