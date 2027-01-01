"""Run from docs/math. Optionally supply a directory containing original PDFs."""
import hashlib
import json
import re
import sys
import unicodedata
from pathlib import Path
from fractions import Fraction
from jsonschema import Draft202012Validator as Validator


def read(name):
    return json.loads(Path(name + '.json').read_text())


def normalize(text):
    text = unicodedata.normalize('NFKC', text)
    return re.sub(r'/G21|[\s·~∼〜～]', '', text)


def verify_pdf(book, rows, directory):
    from pypdf import PdfReader
    path = directory / Path(book['file']).name
    data = path.read_bytes()
    assert hashlib.sha1(b'blob %d\0' % len(data) + data).hexdigest() == book['blob']
    pdf = PdfReader(path)
    assert len(pdf.pages) == book['pdfPages']
    pages = [normalize(p.extract_text()) for p in pdf.pages]
    verify_pages(book, rows, pages)


def verify_pages(book, rows, pages):
    toc = ''.join(pages[i - 1] for i in book['tocPDF'])
    for row in rows:
        title = normalize(row['title']['zh-CN'])
        if row['printedStart'] in (86, 101) and book['id'] == 'g6t2':
            title = title.removeprefix('总复习')
        # Some PDF leaders decode as repeated Chinese glyphs. Require ordered
        # title characters and the exact start number, consuming each match.
        match = re.search('.*?'.join(map(re.escape, title)) + r'\D*?' +
                          str(row['printedStart']) + r'(?=\d\.|[^0-9]|$)', toc)
        assert match, (book['id'], title, toc[:90])
        toc = toc[match.end():]
    for printed in range(rows[0]['printedStart'], len(pages) - book['offset']):
        assert pages[printed + book['offset'] - 1].endswith(str(printed)), (book['id'], printed)


def main():
    if not __debug__:
        raise RuntimeError('Run without -O to enable assertions')
    data = read('curriculum')
    for name in ['curriculum', 'challenge', 'progress']:
        schema = read(name + '.schema')
        Validator.check_schema(schema)
        Validator(schema).validate(data if name == 'curriculum' else read(name + '.example'))
    assert [(b['grade'], b['semester']) for b in data['books']] == [
        (g, t) for g in range(1, 7) for t in (1, 2)]
    seen = set()
    for b in data['books']:
        assert b['id'] == f"g{b['grade']}t{b['semester']}"
        rows = [s for s in data['skills'] if s['book'] == b['id']]
        last = 0
        for s in rows:
            assert s['id'].startswith(b['id']) and s['id'] not in seen
            assert set(s['prerequisites']) <= seen and s['format'] in data['formats']
            assert last < s['printedStart'] and s['pdfStart'] < b['pdfPages']
            assert s['printedStart'] + b['offset'] == s['pdfStart']
            assert (s['unit'] is None) == (s['kind'] == 'project')
            seen.add(s['id'])
            last = s['printedStart']
        assert {s['unit'] for s in rows if s['unit']} == set(range(1, max(s['unit'] or 0 for s in rows)+1))
        if len(sys.argv) > 1:
            verify_pdf(b, rows, Path(sys.argv[1]))
    assert len(seen) == len(data['skills'])
    challenge = read('challenge.example')
    progress = read('progress.example')
    assert challenge['skill'] == progress['skill'] and progress['skill'] in seen
    assert challenge['id'] == progress['challengeId'] and challenge['seed'] == progress['seed']
    values = [Fraction(challenge['answer'])] + [Fraction(x['value']) for x in challenge['distractors']]
    assert len(set(values)) == len(values)
    assert values[0] == 8 + 5  # Original make-ten fixture
    assert len(seen) == 137
    assert [sum(s['proposedLevels'] for s in data['skills'] if s['book'][1] == str(g))
            for g in range(1, 7)] == [50, 49, 56, 55, 56, 52]
    print('PASS | 3 schemas | 12 books |', len(seen), 'entries |',
          sum(s['proposedLevels'] for s in data['skills']), 'levels | PDFs:', len(sys.argv) > 1)


if __name__ == '__main__':
    main()
