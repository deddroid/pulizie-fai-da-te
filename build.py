#!/usr/bin/env python3
"""Costruisce index.html (italiano) e en/index.html (inglese) da src/: un file unico per lingua, senza dipendenze."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
OUT = {"it": ROOT / "index.html", "en": ROOT / "en" / "index.html"}


def build(lang: str) -> None:
    shell = (SRC / f"shell.{lang}.html").read_text()
    parts = {
        "<!--CSS-->": (SRC / "style.css").read_text(),
        "<!--DATA-->": (SRC / f"data.{lang}.js").read_text(),
        "<!--APP-->": (SRC / "app.js").read_text(),
    }
    for mark, text in parts.items():
        if shell.count(mark) != 1:
            raise SystemExit(f"shell.{lang}.html: segnaposto {mark} mancante o ripetuto")
        shell = shell.replace(mark, text)
    OUT[lang].parent.mkdir(exist_ok=True)
    OUT[lang].write_text(shell)
    print(f"{OUT[lang].relative_to(ROOT)}: {len(shell) // 1024} KB")


if __name__ == "__main__":
    for lang in OUT:
        build(lang)
