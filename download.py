"""ينزل كتباً قديمة (منشورة قبل 1931) من أرشيف الإنترنت إلى books/ ويكتب books.json
التشغيل: python download.py   (يمكن إيقافه وتشغيله لاحقاً، يكمل من حيث توقف)"""
import json, os, urllib.parse, urllib.request

TOTAL = 210
MAX_MB = 4        # تخطي الملفات الأكبر
CATS = {
 'sports': ('sports', 'رياضة'), 'culture': ('culture', 'ثقافة'), 'history': ('history', 'تاريخ'),
 'religion': ('religion', 'اسلام'), 'politics': ('politics', 'سياسة'), 'fantasy': ('fantasy', 'خيال'),
 'science': ('science', 'علوم'), 'philosophy': ('philosophy', 'فلسفة'), 'fiction': ('fiction', 'رواية'),
 'poetry': ('poetry', 'شعر'), 'psychology': ('psychology', 'علم النفس'), 'children': ("children", 'اطفال'),
 'economics': ('economics', 'اقتصاد'), 'biography': ('biography', 'تراجم')}
LANGS = {'ara': '(ara OR Arabic)', 'eng': '(eng OR English)'}

def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'iREAD-downloader'})
    with urllib.request.urlopen(req, timeout=90) as r:
        return r.read()

def save(path, data):
    with open(path + '.part', 'wb') as f:
        f.write(data)
    os.replace(path + '.part', path)

def first(v):
    return v[0] if isinstance(v, list) else v or ''

os.makedirs('books/covers', exist_ok=True)
books = json.load(open('books.json', encoding='utf-8')) if os.path.exists('books.json') else []
seen = {b['id'] for b in books}

# جولات متتالية: لو قل تصنيف نعوض من غيره حتى نبلغ العدد
for PER_CAT, (cat, (en, ar)) in ((n, c) for n in (15, 20, 30, 45) for c in CATS.items()):
    for lang, term in (('ara', ar), ('eng', en)):   # العربية أولاً ثم نكمل بالإنجليزية
        count = sum(b['cat'] == cat for b in books)
        if count >= PER_CAT or len(books) >= TOTAL:
            break
        q = (f'mediatype:texts AND language:{LANGS[lang]} AND subject:("{term}") '
             'AND date:[1500-01-01 TO 1930-12-31] AND format:pdf AND NOT access-restricted-item:true')
        params = urllib.parse.urlencode({'q': q, 'fl[]': 'identifier', 'rows': 1500,
                                         'sort[]': 'downloads desc', 'output': 'json'})
        try:
            docs = json.loads(get('https://archive.org/advancedsearch.php?' + params))['response']['docs']
        except Exception as e:
            print('فشل البحث', cat, e); continue
        for d in docs:
            if count >= PER_CAT or len(books) >= TOTAL:
                break
            i = d['identifier']
            if i in seen:
                continue
            try:
                info = json.loads(get(f'https://archive.org/metadata/{i}'))
                pdfs = [f for f in info.get('files', []) if f['name'].lower().endswith('.pdf')
                        and f.get('private') != 'true' and 0 < int(f.get('size', 0)) <= MAX_MB * 2**20]
                if not pdfs:
                    continue
                pdf = min(pdfs, key=lambda f: int(f['size']))
                save(f'books/{i}.pdf', get(f'https://archive.org/download/{i}/' + urllib.parse.quote(pdf['name'])))
                cover = f'books/covers/{i}.jpg'
                try:
                    save(cover, get(f'https://archive.org/services/img/{i}'))
                except Exception:
                    cover = ''
                m = info['metadata']
                books.append({'id': i, 'title': first(m.get('title')) or i, 'author': first(m.get('creator')),
                              'cat': cat, 'lang': lang, 'file': f'books/{i}.pdf', 'cover': cover})
                seen.add(i); count += 1
                save('books.json', json.dumps(books, ensure_ascii=False).encode())
                print(f'[{len(books)}] {cat}: {books[-1]["title"][:60]}')
            except Exception as e:
                print('تخطي', i, e)
print('تم. عدد الكتب:', len(books))
if not books:
    raise SystemExit('لم يتم تنزيل أي كتاب، راجع رسائل الخطأ بالأعلى')
