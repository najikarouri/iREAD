/* ===== CSS ===== */
const CSS = `
:root{--bg:#eef2fb;--card:#fff;--text:#131a33;--muted:#59628a;--line:#d6ddf0;--lamp:#c77400;--teal:#0e8f83}
:root[data-theme=dark]{--bg:#0c1230;--card:#151d45;--text:#eef1ff;--muted:#a3acd6;--line:#2a356b;--lamp:#ffbc55;--teal:#45dcc8;color-scheme:dark}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Arabic","IBM Plex Sans Arabic",sans-serif;background:var(--bg);color:var(--text);line-height:1.7;min-height:100vh;transition:background .4s,color .4s}
.orb{position:fixed;width:340px;height:340px;border-radius:50%;filter:blur(90px);opacity:.28;z-index:-1;pointer-events:none;animation:float 14s ease-in-out infinite alternate}
@keyframes float{to{transform:translate(60px,80px) scale(1.2)}}
header{position:sticky;top:0;z-index:5;display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:12px 5%;background:color-mix(in srgb,var(--bg) 75%,transparent);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
header a{color:var(--text);text-decoration:none}
.logo{font-size:1.6rem;font-weight:700;margin-inline-end:auto;direction:ltr;text-shadow:0 0 18px var(--lamp)}
.drop{position:relative}
.menu{position:absolute;top:110%;inset-inline-end:0;width:230px;display:none;grid-template-columns:1fr 1fr;gap:4px;padding:8px;background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:0 12px 40px #0005}
.drop.open .menu{display:grid}
.menu a{padding:6px 10px;border-radius:8px}.menu a:hover{background:var(--line)}
button,input,select,textarea{font:inherit;color:inherit}
input,select,textarea{width:100%;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 14px}
select{width:auto}
:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
.btn{background:var(--lamp);color:#14110a;border:0;border-radius:12px;padding:10px 20px;cursor:pointer;font-weight:700;white-space:nowrap;transition:box-shadow .25s}
.btn:hover{box-shadow:0 0 22px var(--lamp)}
.ghost{background:transparent;color:var(--text);border:1px solid var(--line)}
.icon{width:42px;height:42px;padding:8px}
main{width:min(1100px,92%);margin:auto;padding:30px 0}
.hero{text-align:center;padding:30px 0}
.hero h1{font-size:clamp(2rem,7vw,3.8rem)}.hero p{color:var(--muted)}
.row{display:flex;gap:8px}.hero .row{max-width:520px;margin:20px auto}
.shelf{display:flex;justify-content:center;align-items:flex-end;gap:6px;height:170px;border-bottom:8px solid var(--line);border-radius:4px}
.spine{width:clamp(28px,7vw,48px);border:0;border-radius:6px 6px 0 0;cursor:pointer;writing-mode:vertical-rl;color:#fff;font-weight:700;background:hsl(var(--h) 55% 38%);transition:transform .25s,box-shadow .25s}
.spine:hover,.spine.on{transform:translateY(-12px);box-shadow:0 0 26px hsl(var(--h) 90% 60%)}
.bar{display:flex;justify-content:space-between;align-items:center;margin:20px 0}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:22px}
.book{color:inherit;text-decoration:none}
.cover{aspect-ratio:2/3;border-radius:6px 12px 12px 6px;background:var(--card) center/cover;border:1px solid var(--line);display:grid;place-items:center;text-align:center;padding:10px;transition:.3s}
.book:hover .cover{transform:translateY(-8px);box-shadow:0 0 28px var(--teal)}
.book h3{font-size:.95rem;margin-top:8px}.book small{color:var(--muted)}
#more{display:block;margin:28px auto}
.card{max-width:440px;margin:30px auto;background:var(--card);border:1px solid var(--line);border-radius:22px;padding:28px;display:grid;gap:14px;box-shadow:0 0 50px color-mix(in srgb,var(--teal) 25%,transparent)}
.toast{position:fixed;bottom:20px;inset-inline:5%;margin:auto;width:fit-content;max-width:90%;background:var(--card);border:1px solid var(--teal);border-radius:12px;padding:10px 18px;box-shadow:0 0 24px var(--teal)}
#view{overflow:auto;direction:ltr;border:1px solid var(--line);border-radius:14px;box-shadow:0 0 36px color-mix(in srgb,var(--teal) 30%,transparent)}#canvas{display:block;margin:auto}
#num{width:90px}#tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}#tools[hidden]{display:none}
.rbar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:14px}.rbar h1{font-size:1.2rem;flex:1;min-width:180px}
.rbar a{color:var(--text);text-decoration:none}
.tabs{display:flex;gap:8px}.tabs button{flex:1}.tabs .on{border-color:var(--lamp);box-shadow:0 0 16px var(--lamp)}.card [hidden]{display:none}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;
document.head.insertAdjacentHTML('beforeend', `<style>${CSS}</style>`);

/* ===== JavaScript ===== */
const store = {
  get: k => { try { return localStorage.getItem(k) } catch { return null } },
  set: (k, v) => { try { localStorage.setItem(k, v) } catch {} },
  del: k => { try { localStorage.removeItem(k) } catch {} }
};
const root = document.documentElement;
root.dataset.theme = store.get('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

const CATS = [['sports','رياضية'],['culture','ثقافية'],['history','تاريخية'],['religion','دينية'],['politics','سياسية'],['fantasy','فانتازيا'],['science','علمية'],['philosophy','فلسفة'],['fiction','روايات'],['poetry','شعر'],['psychology','علم النفس'],['children','أطفال'],['economics','اقتصاد'],['biography','سير ذاتية']];
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${d}</svg>`;
const MOON = svg('<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z"/>');
const SUN = svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.500 17.500 5 19"/>');
const $ = s => document.querySelector(s);
const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls || ''; if (text) e.textContent = text; return e };
const toast = msg => { const t = el('div', 'toast', msg); document.body.append(t); setTimeout(() => t.remove(), 3500) };

document.addEventListener('DOMContentLoaded', () => {
  ['#ffb547,8%,5%', '#3fd6c4,55%,70%', '#7b6cff,25%,40%'].forEach(o => {
    const [c, top, left] = o.split(','), d = el('div', 'orb');
    Object.assign(d.style, { background: c, top, left }); document.body.append(d);
  });
  document.body.insertAdjacentHTML('afterbegin', `<header>
    <a class="logo" href="index.html">iREAD</a>
    <a href="index.html">الرئيسية</a>
    <div class="drop"><button class="btn ghost" id="catBtn" aria-expanded="false">التصنيفات ▾</button>
    <div class="menu">${CATS.map(c => `<a href="index.html#${c[0]}">${c[1]}</a>`).join('')}</div></div>
    <a href="contact.html">تواصل معنا</a><a href="login.html" id="user">دخول</a>
    <button class="btn ghost icon" id="theme" aria-label="تبديل الوضع"></button></header>`);

  const themeBtn = $('#theme');
  const paint = () => themeBtn.innerHTML = root.dataset.theme === 'dark' ? SUN : MOON;
  themeBtn.onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; store.set('theme', root.dataset.theme); paint() };
  paint();

  const drop = $('.drop');
  const setMenu = open => { drop.classList.toggle('open', open); $('#catBtn').setAttribute('aria-expanded', open) };
  document.addEventListener('click', e => setMenu(!!e.target.closest('#catBtn') && !drop.classList.contains('open')));
  document.addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

  const name = store.get('user');
  if (name) {
    const u = $('#user'); u.textContent = `خروج (${name})`;
    u.onclick = e => { e.preventDefault(); store.del('user'); location.reload() };
  }
  ({ home, login, contact, reader })[document.body.dataset.page]();
});

function home() {
  let books = [], shown = 0, list = [], term = '';
  const PAGE = 24;
  const cat = () => CATS.find(c => c[0] === location.hash.slice(1));

  CATS.slice(0, 9).forEach(([id, label], i) => {
    const b = el('button', 'spine', label);
    b.dataset.id = id; b.style.setProperty('--h', i * 40); b.style.height = 115 + (i * 37) % 50 + 'px';
    b.onclick = () => location.hash = id;
    $('#shelf').append(b);
  });

  function show(reset) {
    if (reset) {
      const c = cat(), lang = $('#lang').value;
      list = books.filter(b => (!c || term || b.cat === c[0]) && (lang === 'all' || b.lang === lang) &&
        (!term || `${b.title} ${b.author}`.toLowerCase().includes(term)));
      shown = 0; $('#books').replaceChildren();
      $('#heading').textContent = `${term ? 'نتائج البحث' : c ? 'كتب ' + c[1] : 'كل الكتب'} (${list.length})`;
      document.querySelectorAll('.spine').forEach(x => x.classList.toggle('on', !term && x.dataset.id === c?.[0]));
      $('#status').textContent = list.length ? '' : 'لا توجد كتب هنا بعد.';
    }
    list.slice(shown, shown += PAGE).forEach(addBook);
    $('#more').hidden = shown >= list.length;
  }
  function addBook(b) {
    const a = el('a', 'book'), cover = el('div', 'cover', b.cover ? '' : b.title);
    a.href = `reader.html?id=${encodeURIComponent(b.id)}`;
    if (b.cover) cover.style.backgroundImage = `url("${BOOKS_URL}${b.cover}")`;
    a.append(cover, el('h3', '', b.title), el('small', '', b.author || 'مؤلف غير معروف'));
    $('#books').append(a);
  }
  $('#search').onsubmit = e => { e.preventDefault(); term = $('#q').value.trim().toLowerCase(); show(true) };
  $('#lang').onchange = () => show(true);
  $('#more').onclick = () => show();
  addEventListener('hashchange', () => { term = ''; $('#q').value = ''; show(true) });
  loadCatalog().then(data => { books = data; show(true) })
    .catch(() => $('#status').textContent = 'لم أجد الكتب. شغّل download.py ثم serve: python -m http.server');
}

const BOOKS_URL = ''; // رابط مخزن الكتب وينتهي بـ / (اتركه فارغاً للتجربة المحلية)
const loadCatalog = () => fetch(BOOKS_URL + 'books.json', { cache: 'no-store' }).then(r => { if (!r.ok) throw r.status; return r.json() });

function login() {
  const f = $('#login'), field = n => f.elements.namedItem(n);
  let creating = false;
  const setMode = on => {
    creating = on;
    document.querySelectorAll('[data-new]').forEach(x => { x.hidden = !on; x.querySelector('input').disabled = !on });
    $('#tabIn').classList.toggle('on', !on); $('#tabNew').classList.toggle('on', on);
    $('#formTitle').textContent = $('#go').textContent = on ? 'إنشاء حساب' : 'تسجيل الدخول';
  };
  $('#tabIn').onclick = () => setMode(false);
  $('#tabNew').onclick = () => setMode(true);
  setMode(location.hash === '#new');
  $('#eye').onclick = () => {
    const show = field('pass').type === 'password';
    field('pass').type = field('confirm').type = show ? 'text' : 'password';
    $('#eye').textContent = show ? 'إخفاء' : 'إظهار';
  };
  // الحسابات محفوظة في هذا المتصفح فقط، وكلمة المرور تُحفظ كبصمة SHA-256 مع ملح
  const hash = async text => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))].map(x => x.toString(16).padStart(2, '0')).join('');
  f.onsubmit = async e => {
    e.preventDefault();
    const email = field('email').value.trim().toLowerCase(), pass = field('pass').value;
    let users; try { users = JSON.parse(store.get('users')) || {} } catch { users = {} }
    let user = users[email];
    if (creating) {
      if (user) return toast('هذا البريد مسجل، اختر تسجيل الدخول');
      if (pass !== field('confirm').value) return toast('كلمتا المرور غير متطابقتين');
      const salt = crypto.getRandomValues(new Uint32Array(2)).join('-');
      user = users[email] = { name: field('name').value.trim(), salt, hash: await hash(salt + pass) };
      store.set('users', JSON.stringify(users));
    } else if (!user || user.hash !== await hash(user.salt + pass)) {
      return toast('البريد أو كلمة المرور غير صحيحة');
    }
    store.set('user', user.name);
    toast(creating ? 'تم إنشاء الحساب' : 'تم تسجيل الدخول');
    setTimeout(() => location.href = 'index.html', 900);
  };
}

function contact() {
  const f = $('#contact'), TO = 'your-email@example.com'; // ضع بريدك هنا
  f.msg.oninput = () => $('#count').textContent = `${f.msg.value.length} / 500`;
  f.onsubmit = e => {
    e.preventDefault();
    const body = `${f.msg.value}\n\n${f.elements.name.value}`;
    location.href = `mailto:${TO}?subject=${encodeURIComponent(f.subject.value)}&body=${encodeURIComponent(body)}`;
    toast('افتح تطبيق البريد لإكمال الإرسال');
  };
}

async function reader() {
  const id = new URLSearchParams(location.search).get('id');
  try {
    const book = (await loadCatalog()).find(b => b.id === id);
    $('#title').textContent = book.title;
    document.title = `iREAD | ${book.title}`;
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const pdf = await pdfjsLib.getDocument({ url: BOOKS_URL + book.file, isEvalSupported: false }).promise;
    const key = 'page:' + id, canvas = $('#canvas'), input = $('#num');
    let num = Math.min(+store.get(key) || 1, pdf.numPages), zoom = 1, task;
    async function draw() {
      task?.cancel();
      const page = await pdf.getPage(num);
      const width = $('#view').clientWidth * zoom;
      const scale = width / page.getViewport({ scale: 1 }).width;
      const vp = page.getViewport({ scale: scale * devicePixelRatio });
      canvas.width = vp.width; canvas.height = vp.height; canvas.style.width = width + 'px';
      task = page.render({ canvasContext: canvas.getContext('2d'), viewport: vp });
      await task.promise.catch(() => {});
      input.value = num; store.set(key, num);
      $('#status').textContent = '';
    }
    const go = n => { num = Math.max(1, Math.min(pdf.numPages, n || 1)); draw() };
    $('#total').textContent = '/ ' + pdf.numPages;
    $('#next').onclick = () => go(num + 1);
    $('#prev').onclick = () => go(num - 1);
    input.onchange = () => go(+input.value);
    $('#zin').onclick = () => { zoom = Math.min(3, zoom + .25); draw() };
    $('#zout').onclick = () => { zoom = Math.max(.5, zoom - .25); draw() };
    addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(num + 1); if (e.key === 'ArrowRight') go(num - 1) });
    $('#tools').hidden = false;
    draw();
  } catch {
    $('#status').textContent = 'تعذر فتح الكتاب. تأكد أنك شغلت الموقع عبر الخادم المحلي وأن ملفه موجود.';
  }
}
