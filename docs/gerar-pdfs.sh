#!/usr/bin/env bash
# Gera os PDFs da entrega: slides (marp) e retrospectiva (markdown -> HTML -> chromium).
# Uso: docs/gerar-pdfs.sh   (de qualquer pasta; precisa de marp, python3-markdown e chromium)
set -euo pipefail
cd "$(dirname "$0")"

# < /dev/null: sem terminal, o marp fica esperando markdown pela entrada padrão
marp entrega-prototipo/slides.md --html --pdf --allow-local-files -o entrega-prototipo/slides.pdf < /dev/null
marp entrega-prototipo/slides.md --html --allow-local-files -o entrega-prototipo/slides.html < /dev/null

html=$(mktemp --suffix=.html)
trap 'rm -f "$html"' EXIT
python3 - retrospectiva.md "$html" <<'PY'
import sys, markdown
corpo = markdown.markdown(open(sys.argv[1], encoding='utf-8').read(), extensions=['tables'])
css = """
@page { size: A4; margin: 18mm 20mm; }
body { font-family: 'IBM Plex Sans', 'Inter', sans-serif; font-size: 10.6pt; line-height: 1.45; color: #1b2333; }
h1 { font-size: 17pt; margin: 0 0 2px; } h1 + p { color: #6b7385; margin-top: 0; }
h2 { font-size: 12pt; color: #2343b0; margin: 10px 0 3px; border-bottom: 1px solid #e4e8ef; }
p, li { margin: 3px 0; } ul, ol { padding-left: 18px; margin: 3px 0; }
code { font-family: 'IBM Plex Mono', monospace; font-size: 0.9em; background: #f1f3f7; padding: 0 3px; }
table { border-collapse: collapse; width: 100%; margin: 5px 0; } th, td { border: 1px solid #d9dde5; padding: 3px 6px; text-align: center; }
th { font-weight: 500; } td { font-weight: 600; color: #2343b0; }
"""
open(sys.argv[2], 'w', encoding='utf-8').write(f'<!doctype html><meta charset="utf-8"><style>{css}</style>{corpo}')
PY
chromium --headless --disable-gpu --no-pdf-header-footer --print-to-pdf=retrospectiva.pdf "file://$html" 2>/dev/null
echo "retrospectiva.pdf: $(pdfinfo retrospectiva.pdf | awk '/Pages/{print $2}') página(s) (limite: 2)"
