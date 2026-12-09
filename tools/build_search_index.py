#!/usr/bin/env python3
"""Write data/rvr1909/search.txt from data/rvr1909.json.

One line per verse: book, chapter, verse, text, separated by tabs.
The page fetches this only after someone opens search and types words.
Reference lookups such as "Juan 3:16" do not need the file.

    python3 tools/build_search_index.py
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
source = json.loads((ROOT / 'data' / 'rvr1909.json').read_text(encoding='utf-8'))
lines = []
for book in source['books']:
    for chapter in book['chapters']:
        for verse in chapter['verses']:
            text = (verse.get('text') or '').replace('\t', ' ').replace('\n', ' ')
            lines.append('%d\t%d\t%d\t%s' % (book['number'], chapter['number'], verse['number'], text))
out = ROOT / 'data' / 'rvr1909' / 'search.txt'
out.write_text('\n'.join(lines) + '\n', encoding='utf-8')
print('verses', len(lines), 'bytes', out.stat().st_size)
