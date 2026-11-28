#!/usr/bin/env python3
"""Dependency-free structural checks for the static GitHub Pages site."""
from __future__ import annotations
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
errors: list[str] = []
warnings: list[str] = []

class AuditParser(HTMLParser):
    def __init__(self, file: Path):
        super().__init__(convert_charrefs=True)
        self.file = file
        self.ids: set[str] = set()
        self.refs: list[tuple[str, str]] = []
        self.lang = False
        self.title = False
        self.in_title = False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html" and a.get("lang"):
            self.lang = True
        if tag == "title":
            self.title = True
            self.in_title = True
        ident = a.get("id")
        if ident:
            if ident in self.ids:
                errors.append(f"{self.file.relative_to(ROOT)}: duplicate id={ident}")
            self.ids.add(ident)
        for key in ("href", "src"):
            value = a.get(key)
            if value:
                self.refs.append((key, value))
    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

pages = sorted(ROOT.glob("*.html"))
all_parsers: dict[Path, AuditParser] = {}
for page in pages:
    parser = AuditParser(page)
    try:
        parser.feed(page.read_text(encoding="utf-8"))
        parser.close()
    except Exception as exc:
        errors.append(f"{page.name}: HTML parser error: {exc}")
    if not parser.lang:
        warnings.append(f"{page.name}: missing html lang attribute")
    if not parser.title:
        warnings.append(f"{page.name}: missing title element")
    all_parsers[page] = parser

for page, parser in all_parsers.items():
    for attr, raw in parser.refs:
        url = urlsplit(raw)
        if url.scheme or url.netloc or raw.startswith(("mailto:", "tel:", "data:", "javascript:")):
            continue
        target_rel = unquote(url.path)
        target = (page.parent / target_rel).resolve() if target_rel else page.resolve()
        if not target.exists():
            errors.append(f"{page.name}: missing {attr} target {raw}")
            continue
        if url.fragment and target.suffix.lower() == ".html":
            target_parser = all_parsers.get(target)
            if target_parser and unquote(url.fragment) not in target_parser.ids:
                errors.append(f"{page.name}: missing fragment #{url.fragment} in {target.name}")

for css in list(ROOT.glob("*.css")) + list((ROOT / "css").glob("*.css")):
    text = css.read_text(encoding="utf-8")
    if text.count("{") != text.count("}"):
        errors.append(f"{css.relative_to(ROOT)}: unbalanced CSS braces")

try:
    ET.parse(ROOT / "sitemap.xml")
except Exception as exc:
    errors.append(f"sitemap.xml: XML parse failure: {exc}")

print(f"Checked {len(pages)} HTML pages.")
for item in warnings:
    print("WARNING:", item)
for item in errors:
    print("ERROR:", item)
if errors:
    sys.exit(1)
print("Static structure, local references, CSS brace balance and sitemap XML checks passed.")
