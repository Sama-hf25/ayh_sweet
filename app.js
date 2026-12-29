/* آيه سويت — ورا كل كوكي سر
   بدون مكتبات. كل مشهد في قسم مستقل تحت. */
(() => {
'use strict';

/* ================= أدوات ================= */
const $ = id => document.getElementById(id);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const DPR = () => Math.min(devicePixelRatio || 1, 2);
const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
const body = document.body;

/** يحرك قيمة من a إلى b، ويرجع دالة إيقاف */
function tween(a, b, ms, fn, done, ease = smooth) {
  if (RM.matches) ms = 1;
  let raf, t0;
  const step = t => {
    t0 = t0 ?? t;
    const k = clamp((t - t0) / ms);
    fn(lerp(a, b, ease(k)));
    if (k < 1) raf = requestAnimationFrame(step); else done && done();
  };
  raf = requestAnimationFrame(step);
  return () => cancelAnimationFrame(raf);
}

/* ================= المحتوى (عدلي هنا) ================= */
const PHONE = '96894916663';
/* رابط جدول قوقل (ينتهي بـ /exec). للمرحلة الثانية. فارغ = واتساب فقط. */
const SHEET_URL = '';
/* الحشوات: c اللون، h اللمعة، d الظل. two = صوص ثاني داخل نفس الحبة */
const FILLS = {
  nutella: { n: 'نوتيلا', c: '#6b3520', h: '#b87a5c', d: '#43200f' },
  belgian: { n: 'شوكولاتة بلجيكية', c: '#9a5a3c', h: '#dba184', d: '#663521' },
  kinderChoc: { n: 'شوكولاتة كندر', c: '#8f5740', h: '#cf9c84', d: '#5e3322' },
  kinder: { n: 'شوكولاتة كندر وصوص كندر', c: '#f0dcb8', h: '#fffaf0', d: '#cfae7c', two: 'kinderChoc' },
  pistachio: { n: 'بستاشيو', c: '#97a536', h: '#d3dd83', d: '#687520', nuts: true },
  dubai: { n: 'ترند دبي', c: '#8f9f2e', h: '#d6e07c', d: '#616d1c', bits: '#d8b765', nuts: true },
  marsh: { n: 'مارشميلو', c: '#fff7ec', h: '#ffffff', d: '#e2cfba' },
};
/* المتجر: الأسماء زي المعروض في الحساب. كل نوع له حشوته هو بس (fills).
   الترتيب هو مكان الحبة على الصينية، والشعار في النص. */
const SHOP = [
  { id: 'nutella', n: 'كوكيز نوتيلا', line: 'محشوة بالنوتيلا', tint: '#f7dda2', crumb: '#dba858', fills: ['nutella'], learn: 'classic' },
  { id: 'belgian', n: 'كوكيز الشوكولاتة البلجيكية', line: 'محشوة بالشوكولاتة البلجيكية', tint: '#eccfa4', crumb: '#c98f4f', fills: ['belgian'], learn: 'classic' },
  { id: 'kinder', n: 'كوكيز الكندر', line: 'شوكولاتة كندر مع صوص كندر', tint: '#f3dcc0', crumb: '#d09a55', fills: ['kinder'], learn: 'classic' },
  { id: 'smores', n: 'سموزي كوكيز', line: 'محشوة بالمارشميلو', tint: '#f6e3c8', crumb: '#cd9450', fills: ['marsh'], whole: true },
  { id: 'double', n: 'كوكيز دبل شوكولاتة', line: 'متوفرة بحشوتين، اختاري واحدة', tint: '#dfb39c', crumb: '#6d3220', fills: ['belgian', 'dubai'], learn: 'double' },
  { id: 'brownie', n: 'البراونيز', line: 'غني بقطع الشوكولاتة الذائبة', tint: '#d9b09a', crumb: '#32130b', fills: [], whole: true, learn: 'brookies' },
  { id: 'dubai', n: 'كوكيز ترند دبي', line: 'بحشوة ترند دبي', tint: '#dcdca0', crumb: '#c98f4f', fills: ['dubai'], learn: 'classic' },
  { id: 'pistachio', n: 'كوكيز البستاشيو', line: 'محشوة بالبستاشيو', tint: '#d6dfa0', crumb: '#d09a55', fills: ['pistachio'], learn: 'pistachio' },
];
const byId = Object.fromEntries(SHOP.map(c => [c.id, c]));
const label = (id, f) => byId[id].n + (byId[id].fills.length > 1 ? `، حشوة ${FILLS[f].n}` : '');
/* الأكاديمية: الأنواع الثمانية في الدورة، بأسمائها في الستوري */
const TYPES = [['classic', 'كلاسيك'], ['nyc', 'نيويورك'], ['bites', 'بايتس وميني'], ['red', 'ريد فيلفيت'], ['double', 'دبل شوكولاتة'], ['lotus', 'لوتس'], ['blue', 'بلو كوكيز'], ['pistachio', 'بستاشيو']].map(([id, n]) => ({ id, n }));
/* كل ما تنخبز رسمة ينكشف محور من محاور الدورة */
const REVEALS = ['اختيار المواد الخام', 'شرح العجينة وطريقة التحضير خطوة بخطوة', 'طريقة التبريد والحفظ', 'الخبز وضبط درجة الحرارة', 'تغيير الحشوات', 'التغليف المناسب للبيع والتوريد', 'جميع التفاصيل والأسرار لنتيجة احترافية', 'متابعة فردية لمدة 30 يومًا'];
const STEPS = [
  { s: 'المواد الخام', t: 'اختيار المواد الخام', p: 'الزبدة والسكر والطحين والشوكولاتة: ماذا تختارين ولماذا.' },
  { s: 'العجينة', t: 'العجينة خطوة بخطوة', p: 'شرح العجينة وطريقة التحضير من أول خلطة حتى التشكيل.' },
  { s: 'التبريد والحفظ', t: 'التبريد والحفظ', p: 'متى تبرّدينها، وكيف تحفظينها وتجهّزين طلباتك مبكرًا.' },
  { s: 'الخبز والحرارة', t: 'الخبز وضبط الحرارة', p: 'تتعرفين على فرنك وعلى اللحظة المناسبة لإخراجها.' },
  { s: 'الحشوات', t: 'تغيير الحشوات', p: 'عجينة واحدة وحشوات متعددة، ولكل حشوة طريقتها.' },
  { s: 'التغليف والبيع', t: 'التغليف للبيع والتوريد', p: 'التغليف المناسب للبيع والتوريد، وأسرار النتيجة الاحترافية.' },
];
/* الدورات من ستوري الحساب. now = سعر العرض، was = السعر قبل العرض.
   عند انتهاء العروض اجعلي OFFERS = false فتعود الأسعار الأساسية وتختفي الباقة. */
const OFFERS = true;
const COURSES = [
  { id: 'eight', n: 'كوكيز 8 أنواع', now: 20, d: 30, line: 'للمبتدئات والمشاريع والتوريد', pts: ['كلاسيك، نيويورك، بايتس وميني، ريد فيلفيت', 'دبل شوكولاتة، لوتس، بلو كوكيز، بستاشيو', 'العجينة والتبريد وضبط الحرارة', 'الحشوات والتغليف للبيع والتوريد'] },
  { id: 'classic', n: 'الكوكيز الكلاسيك', now: 9.5, was: 13, d: 15, line: 'من اختيار المواد حتى التغليف', pts: ['اختيار المواد المناسبة', 'تجهيز العجينة والخبز', 'مضاعفة الكمية', 'التجميد والتغليف'] },
  { id: 'cup', n: 'كب كوكيز', now: 9, was: 11, d: 15, line: '6 نكهات في دورة واحدة', pts: ['كلاسيك ودبل شوكولاتة', 'ريد فيلفيت وبستاشيو', 'لوتس وبلو كب'] },
  { id: 'cake', n: 'كيك الكوكيز وكوكي ستافا براونيز', now: 9.5, was: 12, d: 15, line: 'كيك بثلاثة مقاسات مع الستافا', pts: ['كيك كوكيز مقاس 4 و6 و8 إنش', 'كوكي ستافا براونيز', 'من اختيار المواد إلى الخبز'] },
  { id: 'double', n: 'كوكيز دبل شوكولاتة', now: 7.5, d: 15, line: 'الأكثر رواجًا الآن', pts: ['من اختيار المواد إلى الخبز', 'السعر بالريال السعودي: 75', 'السعر بالدولار: 19.5'] },
  { id: 'brookies', n: 'مجموعة البروكيز', now: 18, was: 23, line: 'براونيز وبروكيز في مجموعة واحدة', pts: ['الكلاسيك والتشيز والبروكيز', 'إضافة: براونيز بنت بيتر', 'زبدة فول سوداني وطحينية'] },
  { id: 'flavors', n: 'براونيز الفليفرز', now: 13, was: 21, line: 'نكهات وحشوات تزيد قائمة منتجاتك', pts: ['الاقتصادي', 'اللوتس', 'البستاشيو'] },
];
const BUNDLE = { need: ['classic', 'cup', 'cake'], gift: 'double', off: .2 };
const crs = Object.fromEntries(COURSES.map(c => [c.id, c]));
const src = id => `assets/${id}.webp`;
const IMG = {};
const psrc = id => src('p-' + id), PIMG = {}, PAD = 1.1; // p- = صورة الحبة مشقوقة وحشوتها تبان
SHOP.forEach(c => { const i = new Image(), p = new Image(); i.src = src('base-' + c.id); p.src = psrc(c.id); IMG[c.id] = i; PIMG[c.id] = p; });

/* ================= الصوت (مطفي من البداية) ================= */
let AC = null, soundOn = false;
function noise(dur, freq, vol, q = 1) {
  if (!soundOn || !AC) return;
  const b = AC.createBuffer(1, AC.sampleRate * dur, AC.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3 * (Math.random() < .35 ? 1 : .25);
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; g.gain.value = vol;
  s.connect(f).connect(g).connect(AC.destination); s.start();
}
function tone(freq, dur, vol, type = 'sine', to = freq) {
  if (!soundOn || !AC) return;
  const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime;
  o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g).connect(AC.destination); o.start(); o.stop(t + dur);
}
const SFX = {
  crack: () => { noise(.22, 1900, .9); noise(.1, 700, .8); },
  tick: () => tone(2100, .03, .05, 'square'),
  drop: () => tone(320, .13, .25, 'sine', 130),
  paper: () => noise(.45, 3400, .22, .6),
  ding: () => { tone(1318, 1.1, .16); tone(1975, .8, .07); },
};
$('snd').onclick = e => {
  soundOn = !soundOn;
  AC = AC || new (window.AudioContext || window.webkitAudioContext)();
  AC.resume();
  e.currentTarget.setAttribute('aria-pressed', soundOn);
  if (soundOn) SFX.ding();
};

/* ================= كلام الدب ================= */
let toastT;
function say(msg, ms = 2600) {
  const t = $('toast');
  t.lastElementChild.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms);
}
const BEAR = ['أتذوق قبل الجميع، هذه وظيفتي', 'هل جرّبتِ سحب طرف الورقة؟', 'الكوكيز الدافئ لا ينتظر', 'تحية لك من صلالة'];
let bearI = 0;
$('barLogo').onclick = () => { say(BEAR[bearI++ % BEAR.length]); SFX.drop(); };

/* تحية حسب وقت صلالة */
(() => {
  const h = +new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hour12: false, timeZone: 'Asia/Muscat' }).format(new Date());
  $('greet').textContent = h >= 4 && h < 12 ? 'صباح الخير من صلالة' : h >= 12 && h < 17 ? 'نهارك سعيد من صلالة' : 'مساء الخير من صلالة';
})();

/* ================= الشبكتين ================= */
const logoCell = document.createElement('button');
logoCell.type = 'button'; logoCell.className = 'cell cell-logo'; logoCell.setAttribute('aria-label', 'دب آيه سويت');
logoCell.innerHTML = '<span class="pic"><img src="assets/logo.png" alt="" draggable="false"></span><span class="lbl"></span>';
logoCell.onclick = () => $('barLogo').click();
SHOP.forEach((c, i) => {
  if (i === 4) $('shopGrid').append(logoCell);
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'cell'; b.dataset.id = c.id; b.setAttribute('aria-label', `${c.n}، ${c.line}`);
  b.innerHTML = `<span class="pic"><i class="ring"></i><img class="ck" src="${psrc(c.id)}" alt="" draggable="false"></span><span class="lbl">${c.n}</span>`;
  $('shopGrid').append(b);
});
TYPES.forEach((c, i) => {
  if (i === 4) {
    const s = document.createElement('button');
    s.type = 'button'; s.className = 'cell'; s.id = 'stampBtn';
    s.innerHTML = '<span class="stamp"><b>20</b><span>ريال عُماني<br>8 أنواع</span></span><span class="lbl">متابعة 30 يومًا</span>';
    s.onclick = () => openTicket('course', 'eight');
    $('academyGrid').append(s);
  }
  const a = document.createElement('button');
  a.type = 'button'; a.className = 'cell'; a.dataset.id = c.id;
  a.innerHTML = `<span class="pic"><i class="ring"></i><img class="sk" src="assets/${c.id}-sketch.webp" alt=""><img class="ck" src="${src(c.id)}" alt=""></span><span class="lbl">${c.n}</span>`;
  a.onclick = () => bake(c.id);
  $('academyGrid').append(a);
});
const shopCell = id => $('shopGrid').querySelector(`[data-id=${id}]`);
const backCell = id => $('academyGrid').querySelector(`[data-id=${id}]`);

/* الرسمة تنخبز وتصير كوكي */
const baked = new Set();
function bake(id) {
  const cell = backCell(id); if (!cell) return;
  $('academyGrid').querySelectorAll('.on').forEach(x => x.classList.remove('on'));
  cell.classList.add('baked', 'on');
  const first = !baked.has(id);
  baked.add(id);
  const note = $('backNote'); note.innerHTML = '';
  if (first) cell.dataset.r = REVEALS[baked.size - 1];
  const b = document.createElement('b'); b.textContent = 'تتعلمين: ';
  note.append(b, cell.dataset.r + '.');
  $('bakeHint').textContent = baked.size < 8 ? `خبزتِ ${baked.size} من 8` : 'خبزتِ الأنواع الثمانية كلها';
  buzz(12); SFX.drop();
  if (first && baked.size === 8) { SFX.ding(); say('أحسنتِ! بقي أن تتعلميها معنا', 3600); }
}

/* ================= قلب الورقة =================
   L هو خط الثنية. الورقة تنزلق لليسار تحت، وظهرها ينعكس حول L.
   انعكاسين = دوران، فالنص في الظهر يبان صحيح. تحريك transform فقط. */
const world = $('world');
const FACES = { shop: { clip: $('clipShop'), face: $('faceShop') }, academy: { clip: $('clipAcademy'), face: $('faceAcademy') } };
let face = 'shop', folding = false, foldP = 0, stopFold = null;
const dockA = $('dockBox'), dockB = $('dockCourse');

function dockAt(p) { // p=0 متجر، 1 دورات
  dockA.style.transform = `translateY(${p * 170}%)`; dockB.style.transform = `translateY(${(1 - p) * 170}%)`;
  dockA.style.visibility = p > .98 ? 'hidden' : ''; dockB.style.visibility = p < .02 ? 'hidden' : '';
  $('segPill').style.transform = `translateX(${-98 * p}px)`;
}
function foldStart() {
  if (folding) return;
  folding = true; world.classList.add('folding');
  const to = face === 'shop' ? 'academy' : 'shop';
  const W = innerWidth, H = innerHeight, B = Math.ceil(Math.hypot(W, H) * 2);
  FACES[to].clip.hidden = false;
  if (to === 'academy' || FACES.shop.face.scrollTop) FACES[to].face.scrollTop = 0;
  for (const k in FACES) {
    FACES[k].clip.style.width = FACES[k].clip.style.height = B + 'px';
    FACES[k].face.style.width = W + 'px'; FACES[k].face.style.height = H + 'px';
  }
  FACES[to].clip.classList.add('over');
  world._f = { W, H, B, to };
  SFX.paper();
}
function foldDraw(p) {
  foldP = p;
  const { W, H, B, to } = world._f, C0 = innerWidth < 800 ? 78 : 110;
  const deg = 45 * (1 - p) ** 1.25;
  const f = C0 * (1 - p) + Math.sin(Math.PI * p) * W * .5;
  const tx = -W * p ** 1.55;
  const C = new DOMMatrix().translate(f, H).rotate(-deg);
  const clip = C.translate(0, -B / 2), inv = clip.inverse();
  const refl = C.multiply(new DOMMatrix([-1, 0, 0, 1, 0, 0])).multiply(C.inverse());
  const under = new DOMMatrix().translate(tx, 0);
  const over = refl.multiply(under).multiply(new DOMMatrix([-1, 0, 0, 1, W, 0]));
  FACES[face].clip.style.transform = FACES[to].clip.style.transform = clip.toString();
  FACES[face].face.style.transform = inv.multiply(under).toString();
  FACES[to].face.style.transform = inv.multiply(over).toString();
  dockAt(to === 'academy' ? p : 1 - p);
}
function foldEnd(done) {
  const to = done ? world._f.to : face;
  for (const k in FACES) {
    const { clip, face: fc } = FACES[k];
    clip.classList.remove('over'); clip.hidden = k !== to;
    clip.style.cssText = ''; fc.style.cssText = '';
  }
  face = to; folding = false; stopFold = null; world.classList.remove('folding');
  dockAt(face === 'academy' ? 1 : 0);
  $('tabShop').setAttribute('aria-selected', face === 'shop');
  $('tabAcademy').setAttribute('aria-selected', face === 'academy');
  $('cornerLabel').textContent = face === 'shop' ? 'اقلبيها' : 'أعيديها';
  crumbs.check();
}
function flipTo(target, cb) {
  if (stopFold) return;
  if (target === face && !folding) return cb && cb();
  foldStart();
  const from = foldP * (foldP < 1), fin = () => { foldEnd(true); foldP = 0; cb && cb(); };
  if (RM.matches) { foldDraw(1); return fin(); }
  stopFold = tween(from, 1, 1150 * (1 - from) + 150, foldDraw, fin, t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
}
$('tabShop').onclick = () => flipTo('shop');
$('tabAcademy').onclick = () => flipTo('academy');

(() => {
  const el = $('corner'); let x0 = null, moved = false, vx = 0, lx = 0;
  el.addEventListener('pointerdown', e => { if (stopFold) return; x0 = lx = e.clientX; moved = false; vx = 0; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0; vx = lerp(vx, e.clientX - lx, .5); lx = e.clientX;
    if (!moved && Math.abs(dx) < 7) return;
    if (!moved) { moved = true; foldStart(); }
    foldDraw(clamp(dx / (Math.min(innerWidth, 900) * .86), 0, .97));
  });
  const up = () => {
    if (x0 === null) return; x0 = null;
    if (!moved) return;
    if (foldP > .36 || vx > 7) flipTo(world._f.to);
    else stopFold = tween(foldP, 0, 420, foldDraw, () => foldEnd(false));
  };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('click', () => { if (!moved) flipTo(face === 'shop' ? 'academy' : 'shop'); moved = false; });
})();
dockAt(0);

/* ================= العلبة ================= */
const box = { size: 6, items: [] };
function count(n) { return n === 1 ? 'قطعة واحدة' : n === 2 ? 'قطعتين' : `${n} قطع`; }
function drawDock() {
  const cols = box.size === 4 ? 2 : 3;
  $('dockTray').style.gridTemplateColumns = `repeat(${cols},${box.size === 9 ? 13 : 22}px)`;
  $('dockTray').style.gridAutoRows = box.size === 9 ? '13px' : '22px';
  $('dockTray').innerHTML = Array.from({ length: box.size }, (_, i) => box.items[i] ? `<img src="${psrc(box.items[i].c)}" alt="" style="width:100%;height:100%">` : '<i></i>').join('');
  const n = box.items.length;
  $('dockCount').textContent = !n ? 'فارغة، اسحبي إليها قطعة' : n >= box.size ? 'اكتملت، أغلقيها واطلبي' : `${n} من ${box.size} قطع`;
  $('dock').classList.toggle('full', n >= box.size);
}
function flyTo(img, from, size, done) {
  const slot = $('dockTray').children[box.items.length - 1] || $('dockTray');
  const r = slot.getBoundingClientRect(), x1 = r.left + r.width / 2, y1 = r.top + r.height / 2;
  if (slot.style) slot.style.opacity = 0;
  const el = new Image(); el.src = img; el.className = 'fly'; el.style.width = el.style.height = size + 'px';
  el.style.margin = `${-size / 2}px`; body.append(el);
  const s1 = r.width / size;
  tween(0, 1, 620, t => {
    const x = lerp(from.x, x1, t), y = lerp(from.y, y1, t) - Math.sin(Math.PI * t) * 110;
    el.style.transform = `translate(${x}px,${y}px) rotate(${t * 200}deg) scale(${lerp(1, s1, t)})`;
  }, () => {
    el.remove(); if (slot.style) slot.style.opacity = '';
    if (!RM.matches) $('dockBox').animate([{ scale: 1 }, { scale: '1.04 .92' }, { scale: '.98 1.04' }, { scale: 1 }], { duration: 380, easing: 'ease-out' });
    buzz(15); SFX.drop(); done && done();
  }, t => t);
}
function addToBox(id, f, from, size) {
  if (box.items.length >= box.size) { say(box.size < 9 ? 'العلبة ممتلئة. افتحيها لاختيار حجم أكبر' : 'العلبة ممتلئة، أغلقيها واطلبي'); return false; }
  box.items.push({ c: id, f }); drawDock();
  flyTo(psrc(id), from, size, () => { if (box.items.length === box.size) { SFX.ding(); say('اكتملت العلبة! المسيها ثم أغلقي الغطاء'); } });
  return true;
}
drawDock();

/* سحب كوكي من الصينية للعلبة، أو لمسها لفتحها */
let dragged = false;
$('shopGrid').addEventListener('pointerdown', e => {
  const cell = e.target.closest('[data-id]'); if (!cell || e.button) return;
  const id = cell.dataset.id, x0 = e.clientX, y0 = e.clientY, r = cell.querySelector('.pic').getBoundingClientRect();
  let g = null, x = x0, y = y0; dragged = false;
  const move = ev => {
    if (ev.pointerId !== e.pointerId) return;
    x = ev.clientX; y = ev.clientY;
    if (!g && Math.hypot(x - x0, y - y0) > 9) {
      dragged = true; g = new Image(); g.src = psrc(id); g.className = 'fly'; g.style.width = g.style.height = r.width + 'px';
      g.style.margin = `${-r.width / 2}px`; body.append(g); cell.classList.add('lifted'); buzz(8);
    }
    if (g) g.style.transform = `translate(${x}px,${y}px) rotate(${clamp((x - x0) / 9, -16, 16)}deg) scale(1.08)`;
  };
  const up = ev => {
    if (ev.pointerId !== e.pointerId) return;
    removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
    if (!g) return;
    const d = $('dock').getBoundingClientRect(), back = () => cell.classList.remove('lifted');
    if (ev.type === 'pointerup' && y > d.top - 40 && addToBox(id, byId[id].fills[0], { x, y }, r.width)) {
      g.remove();
      setTimeout(() => { back(); if (!RM.matches) cell.querySelector('.ck').animate([{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 450, easing: 'cubic-bezier(.3,1.5,.5,1)' }); }, 500);
    } else {
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      tween(0, 1, 320, t => { g.style.transform = `translate(${lerp(x, cx, t)}px,${lerp(y, cy, t)}px) scale(${lerp(1.08, 1, t)})`; }, () => { g.remove(); back(); });
    }
  };
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
});
$('shopGrid').addEventListener('click', e => {
  const cell = e.target.closest('[data-id]'); if (!cell) return;
  if (dragged) { dragged = false; return; }
  openDetail(cell.dataset.id);
});

/* ================= كسر الكوكي ================= */
const D = { cv: $('dCanvas'), id: null, fill: null, g: 0, v: 0, target: 0, cracked: false, drag: false, bits: [], raf: 0, busy: false };
const ctx = D.cv.getContext('2d');
let rnd = 7; const rand = () => (rnd = (rnd * 16807) % 2147483647) / 2147483647;

function dLayout() {
  const W = innerWidth, info = $('dInfo').offsetHeight;
  const top = $('dCanvas').offsetTop, wide = W >= 800;
  const H = Math.max(200, innerHeight - top - info - (wide ? 40 : $('dock').offsetHeight + 30));
  D.W = W; D.H = H; D.S = Math.min(W * .74, H * .84, 400);
  D.cx = W / 2; D.cy = H * .47;
  const d = DPR(); D.cv.width = W * d; D.cv.height = H * d; D.cv.style.height = H + 'px';
  $('dHint').style.top = top + D.cy + D.S / 2 + 2 + 'px';
}
/* نجهز نصين بحافة مكسورة + طبقة الفتات الداخلية */
function dPrepare() {
  const c = byId[D.id], n = 480; rnd = 7 + SHOP.indexOf(c) * 31;
  const jag = []; let o = 0;
  for (let y = -10; y <= n + 10; y += 15) { o = o * .72 + (rand() - .5) * 30; jag.push([n / 2 + o, y]); }
  const region = (x, side, d) => {
    x.beginPath(); x.moveTo(side < 0 ? -20 : n + 20, -10);
    const q = jag.map(([a, b], i) => [a - side * (d + (d ? Math.sin(i * 1.9) * 4 : 0)), b]);
    x.lineTo(...q[0]); for (let i = 1; i < q.length - 1; i++) x.quadraticCurveTo(q[i][0], q[i][1], (q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2);
    x.lineTo(side < 0 ? -20 : n + 20, n + 10); x.closePath();
  };
  const mk = (side, crumb) => {
    const q = document.createElement('canvas'); q.width = q.height = n; const x = q.getContext('2d');
    x.save(); region(x, side, crumb ? 34 : 0); x.clip(); x.drawImage(IMG[D.id], 0, 0, n, n); x.restore();
    x.globalCompositeOperation = 'source-atop';
    if (crumb) {
      const gr = x.createLinearGradient(n / 2 + side * 16, 0, n / 2 - side * 50, 0); gr.addColorStop(0, '#2a0f0899'); gr.addColorStop(.55, '#2a0f0800');
      x.fillStyle = c.crumb; x.fillRect(0, 0, n, n); x.fillStyle = gr; x.fillRect(0, 0, n, n);
      for (let i = 0; i < 900; i++) {
        const yy = rand() * n, j = jag[clamp(Math.round((yy + 10) / 15), 0, jag.length - 1)][0];
        x.fillStyle = rand() > .5 ? '#ffffff26' : '#2a0f0830';
        x.beginPath(); x.arc(j - side * rand() * 38, yy, 1 + rand() * 2.6, 0, 7); x.fill();
      }
    } else { region(x, side, 0); x.strokeStyle = '#ffe9c840'; x.lineWidth = 5; x.stroke(); }
    return q;
  };
  D.L = mk(-1, 0); D.R = mk(1, 0); D.Lc = mk(-1, 1); D.Rc = mk(1, 1);
  // خيوط الحشوة: مكانها، سماكتها، ومتى تنقطع
  D.strands = [[.33, .026, .42], [.41, .062, .8], [.5, .034, .5], [.575, .078, 1], [.67, .04, .56]].map(([y, w, at]) => ({ y: y - .5, w: w * (.88 + rand() * .24), at, k: 0, skew: (rand() - .5) * .09 }));
  D.peek = c.whole ? 0 : D.S * .075; D.g = D.target = D.peek;
  D.lump = Array.from({ length: 2 }, () => Array.from({ length: 6 }, (_, i) => (.62 + rand() * .55) * [.8, 1, 1.1, 1.15, 1, .85][i]));
}
const shade = (y0, y1, F) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, F.h); g.addColorStop(.22, F.c); g.addColorStop(.66, F.c); g.addColorStop(1, F.d); return g; };
/* كتلة الحشوة على وجه الكسر */
function mass(x, y0, y1, dir, lump, bulge, F) {
  const n = lump.length, st = (y1 - y0) / n, in_ = -dir * D.S * .05;
  const pt = [[x + in_, y0 - st * .3], ...lump.map((l, i) => [x + dir * bulge * l, y0 + st * (i + .5)]), [x + in_ * .2, y1 + st * .5], [x + in_, y1 + st * .3]];
  ctx.beginPath(); ctx.moveTo(...pt[0]);
  for (let i = 1; i < pt.length - 1; i++) ctx.quadraticCurveTo(pt[i][0], pt[i][1], (pt[i][0] + pt[i + 1][0]) / 2, (pt[i][1] + pt[i + 1][1]) / 2);
  ctx.closePath(); ctx.fillStyle = shade(y0, y1 + bulge * .3, F); ctx.fill();
  ctx.strokeStyle = F.h; ctx.lineCap = 'round'; ctx.globalAlpha = .65; ctx.lineWidth = D.S * .011;
  lump.forEach((l, i) => { if (l < .8) return; const y = y0 + st * (i + .3), a = x + dir * bulge * l * .5; ctx.beginPath(); ctx.moveTo(a, y); ctx.quadraticCurveTo(a + dir * bulge * .22, y + st * .12, a + dir * bulge * .16, y + st * .34); ctx.stroke(); });
  ctx.globalAlpha = 1;
}
function goo(xl, xr, y, w, skew, stretch, F) {
  const S = D.S, dx = xr - xl, neck = Math.max(.8, w * S * .8 * (1 - stretch) ** 1.7), e = w * S * 1.15, sag = Math.sqrt(stretch) * S * .11 * (1 - stretch * .55);
  const y2 = y + skew * S, ym = (y + y2) / 2 + sag, p = (a, b) => [xl + dx * a, b];
  ctx.beginPath(); ctx.moveTo(xl, y - e);
  ctx.bezierCurveTo(...p(.12, y - e * .5), ...p(.24, ym - neck), ...p(.5, ym - neck));
  ctx.bezierCurveTo(...p(.76, ym - neck), ...p(.88, y2 - e * .5), xr, y2 - e); ctx.lineTo(xr, y2 + e);
  ctx.bezierCurveTo(...p(.86, y2 + e * .7), ...p(.74, ym + neck), ...p(.5, ym + neck));
  ctx.bezierCurveTo(...p(.26, ym + neck), ...p(.14, y + e * .7), xl, y + e); ctx.closePath();
  ctx.fillStyle = shade(Math.min(y, y2) - e * .8, ym + neck + 1, F); ctx.fill();
  ctx.beginPath(); ctx.moveTo(...p(.08, y - e * .35)); ctx.bezierCurveTo(...p(.2, y), ...p(.3, ym - neck * .45), ...p(.46, ym - neck * .45));
  ctx.strokeStyle = F.h; ctx.lineWidth = clamp(neck * .3, .6, 4); ctx.lineCap = 'round'; ctx.globalAlpha = .8; ctx.stroke(); ctx.globalAlpha = 1;
}
function drip(x, y, w, dir, k, F) { // قطرة ترجع بعد ما ينقطع الخيط
  const e = w * D.S, len = e * (1.1 + 5 * Math.exp(-k * 7)), hang = e * Math.min(1.5, k * .9);
  ctx.beginPath(); ctx.moveTo(x, y - e);
  ctx.bezierCurveTo(x + dir * len, y - e * .7, x + dir * len, y + hang + e * .3, x + dir * len * .55, y + hang + e);
  ctx.quadraticCurveTo(x + dir * e * .2, y + e + hang * .7, x, y + e); ctx.closePath(); ctx.fillStyle = shade(y - e, y + hang + e, F); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + dir * e * .45, y - e * .2, e * .16, e * .32, 0, 0, 7); ctx.fillStyle = F.h; ctx.globalAlpha = .7; ctx.fill(); ctx.globalAlpha = 1;
}
function dDraw(dt) {
  const { W, H, S, cx, cy } = D, d = DPR(), F = FILLS[D.fill], g = D.g, tilt = clamp(g / S, 0, .7) * .3, h = S / 2;
  ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W, H);
  // ظل
  for (const s of [-1, 1]) {
    ctx.save(); ctx.translate(cx + s * (g / 2 + S * .16), cy + h * .95); ctx.scale(1, .2);
    const q = ctx.createRadialGradient(0, 0, 0, 0, 0, S * .36); q.addColorStop(0, '#3b1d1466'); q.addColorStop(1, '#3b1d1400'); ctx.fillStyle = q; ctx.fillRect(-S * .4, -S * .4, S * .8, S * .8); ctx.restore();
  }
  if (D.bare) ctx.clearRect(0, 0, W, H); // بدون ظل، لتصدير الصور
  if (g < .8 && !D.bits.length) { ctx.drawImage(IMG[D.id], cx - h, cy - h, S, S); return; }
  const half = (img, s) => { ctx.save(); ctx.translate(cx + s * g / 2, cy + h); ctx.rotate(s * tilt); ctx.drawImage(img, -h, -S, S, S); ctx.restore(); };
  if (g > .5) {
    half(D.Lc, -1); half(D.Rc, 1);
    const max = S * .8, y0 = cy - S * .2, y1 = cy + S * .2, lf = Math.sin(tilt) * h, bul = (.05 + clamp(g / S * 2.2) * .07) * S, F2 = F && FILLS[F.two];
    const xa = cx - g / 2 - lf - S * .012, xb = cx + g / 2 + lf + S * .012;
    if (F) { mass(xa, y0, y1, 1, D.lump[0], bul, F); mass(xb, y0, y1, -1, D.lump[1], bul, F); }
    if (F2) { mass(xa, cy - S * .02, cy + S * .15, 1, D.lump[1], bul * 1.12, F2); mass(xb, cy - S * .02, cy + S * .15, -1, D.lump[0], bul * 1.12, F2); }
    if (F) D.strands.forEach((st, i) => {
      const G = F2 && i > 1 && i < 4 ? F2 : F, y = cy + st.y * S * .92, lift = Math.sin(tilt) * (h - st.y * S);
      const at = clamp(g / S * 2.2) * S * .055 - S * .01, xl = cx - g / 2 - lift + at, xr = cx + g / 2 + lift - at, stretch = (xr - xl) / max / st.at;
      if (stretch >= 1 && !st.k) { st.k = .001; buzz(6); }
      if (st.k) { st.k += dt; if (stretch < .25) st.k = 0; }
      if (st.k) { drip(xl, y, st.w, 1, st.k, G); drip(xr, y + st.skew * S, st.w, -1, st.k, G); }
      else goo(xl, xr, y, st.w, st.skew, clamp(stretch), G);
    });
    if (F && F.bits) { // كنافة
      ctx.strokeStyle = F.bits; ctx.lineWidth = S * .009; ctx.lineCap = 'round';
      for (let i = 0; i < 16; i++) { const l = i % 2, u = (i * .618) % 1, q = (i * .371) % 1, x = l ? xa + bul * u * .75 : xb - bul * u * .75, y = y0 + S * .03 + q * S * .34, a = i * 1.7; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * S * .025, y + Math.sin(a) * S * .018); ctx.stroke(); }
    }
    if (D.id === 'brownie') { // قطع الشوكولاتة
      ctx.fillStyle = '#7a4029'; for (const [q, l] of [[-.27, 0], [-.05, 1], [.14, 0], [.29, 1]]) { ctx.beginPath(); ctx.ellipse(l ? xb - S * .035 : xa + S * .035, cy + q * S, S * .028, S * .04, .3, 0, 7); ctx.fill(); }
    }
  }
  half(D.L, -1); half(D.R, 1);
  ctx.fillStyle = byId[D.id].crumb;
  D.bits = D.bits.filter(b => b.y < H + 20);
  D.bits.forEach(b => { b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.va * dt; ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a); ctx.beginPath(); ctx.ellipse(0, 0, b.r, b.r * .68, 0, 0, 7); ctx.fill(); ctx.restore(); });
}
let dLast = 0;
function dLoop(t) {
  const dt = Math.min(.033, (t - dLast) / 1000 || .016); dLast = t;
  if (RM.matches && !D.drag) { D.g = D.target; D.v = 0; }
  D.v += ((D.target - D.g) * (D.drag ? 420 : 170) - D.v * (D.drag ? 38 : 15)) * dt; D.g = Math.max(0, D.g + D.v * dt);
  dDraw(dt);
  const still = Math.abs(D.v) < .4 && Math.abs(D.target - D.g) < .3 && !D.bits.length && !D.drag && !D.strands.some(s => s.k && s.k < 2.2);
  D.raf = still ? 0 : requestAnimationFrame(dLoop);
}
const dWake = () => { if (!D.raf && D.id && !$('detail').hidden) { dLast = performance.now(); D.raf = requestAnimationFrame(dLoop); } };
const maxGap = () => Math.min(D.S * .95, D.W * .5);

function crack(auto) {
  if (D.cracked) return;
  D.cracked = true; $('dHint').style.opacity = 0; buzz([18, 30, 40]); SFX.crack();
  if (!RM.matches) for (let i = 0; i < 30; i++) D.bits.push({ x: D.cx + (Math.random() - .5) * 26, y: D.cy + (Math.random() - .5) * D.S * .8, vx: (Math.random() - .5) * 330, vy: -Math.random() * 330, r: 1.2 + Math.random() * 3.6, a: 0, va: (Math.random() - .5) * 14 });
  if (auto) D.target = D.S * .3;
  dWake();
}
(() => {
  const pts = new Map(); let base = 0, g0 = 0, moved = 0;
  const span = () => { const p = [...pts.values()]; return p.length > 1 ? Math.abs(p[0].x - p[1].x) - Math.abs(p[0].x0 - p[1].x0) : Math.abs(p[0].x - p[0].x0); };
  D.cv.addEventListener('pointerdown', e => {
    if (D.busy) return; D.cv.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, { x: e.clientX, x0: e.clientX }); g0 = D.target; base = 0; moved = 0; D.drag = true;
    if (pts.size > 1) pts.forEach(p => p.x0 = p.x);
    dWake();
  });
  D.cv.addEventListener('pointermove', e => {
    const p = pts.get(e.pointerId); if (!p) return; p.x = e.clientX;
    const s = span(); moved = Math.max(moved, Math.abs(s));
    if (!D.cracked) {
      D.target = D.peek + 5 * Math.tanh(Math.abs(s) / 50); // مقاومة قبل الكسر
      if (Math.abs(s) > 52) { crack(false); base = 34; g0 = 0; }
    }
    if (D.cracked) D.target = clamp(g0 + (pts.size > 1 || g0 === 0 ? s : (e.clientX - p.x0) * (p.x0 >= D.cx ? 1 : -1)) - base, 0, maxGap());
    dWake();
  });
  const up = e => {
    if (!pts.delete(e.pointerId) || pts.size) return;
    D.drag = false;
    if (moved < 6 && e.type === 'pointerup') D.cracked ? (D.target = D.target > D.S * .1 ? D.peek : D.S * .3) : crack(true);
    else if (!D.cracked) D.target = D.peek;
    else D.target = clamp(D.target, D.S * .16, D.S * .4);
    dWake();
  };
  D.cv.addEventListener('pointerup', up); D.cv.addEventListener('pointercancel', up);
})();

function dSet(id, fill) {
  const c = byId[id]; D.id = id; D.fill = fill || c.fills[0]; D.g = D.v = D.target = 0; D.cracked = false; D.bits = [];
  $('dName').textContent = c.n; $('dLine').textContent = c.line;
  $('detail').style.setProperty('--tint', c.tint);
  $('dHint').style.opacity = ''; $('dAdd').textContent = 'أضيفيها إلى العلبة';
  $('dLearn').hidden = !c.learn;
  $('dFills').innerHTML = '';
  const opts = c.fills.length > 1 ? c.fills : []; // الاختيار يبان بس للي له أكثر من حشوة
  $('dFills').hidden = !opts.length; $('dNuts').hidden = !(FILLS[D.fill] && FILLS[D.fill].nuts);
  opts.forEach(k => {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', k === D.fill);
    b.innerHTML = `<i style="background:${FILLS[k].c}"></i>${FILLS[k].n}`;
    b.onclick = () => {
      D.fill = k; $('dNuts').hidden = !FILLS[k].nuts; [...$('dFills').children].forEach(x => x.setAttribute('aria-checked', x === b));
      D.strands.forEach(s => s.k = 0); SFX.drop();
      D.cracked ? (D.g *= .35, D.target = Math.max(D.target, D.S * .3)) : crack(true); // تمط من جديد باللون الجديد
      dWake();
    };
    $('dFills').append(b);
  });
}
const layer = (on, detail) => { body.classList.toggle('has-layer', on); body.classList.toggle('in-detail', on && !!detail); world.inert = on; };

function openDetail(id, fill) {
  if (D.busy || folding || !$('detail').hidden) return;
  D.busy = true;
  const cell = shopCell(id), r = cell.querySelector('.ck').getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  $('detail').hidden = false; $('detail').classList.remove('ready'); layer(true, true);
  dSet(id, fill); dLayout(); dPrepare(); ctx.clearRect(0, 0, 9999, 9999);
  D.from = { x, y };
  const el = new Image(); el.src = psrc(id); el.className = 'fly'; el.style.width = el.style.height = D.S * PAD + 'px'; el.style.margin = `${-D.S * PAD / 2}px`;
  body.append(el); cell.classList.add('lifted');
  const ty = $('dCanvas').offsetTop + D.cy, s0 = r.width / D.S / PAD, big = Math.hypot(innerWidth, innerHeight) / 80;
  tween(0, 1, 640, t => {
    el.style.transform = `translate(${lerp(x, D.cx, t)}px,${lerp(y, ty, t)}px) scale(${lerp(s0, 1, t)})`;
    $('stain').style.transform = `translate(${x}px,${y}px) rotate(${t * 40}deg) scale(${t * big})`;
  }, () => { dDraw(0); el.remove(); $('detail').classList.add('ready'); D.busy = false; $('dClose').focus({ preventScroll: true }); });
}
function closeDetail(cb) {
  if (D.busy || $('detail').hidden) return;
  D.busy = true; D.target = D.peek; D.drag = false; $('detail').classList.remove('ready'); dWake();
  const cell = shopCell(D.id), open = D.g > D.peek + 4;
  setTimeout(() => {
    cancelAnimationFrame(D.raf); D.raf = 0; ctx.clearRect(0, 0, 9999, 9999);
    const r = cell.querySelector('.ck').getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const el = new Image(); el.src = psrc(D.id); el.className = 'fly'; el.style.width = el.style.height = D.S * PAD + 'px'; el.style.margin = `${-D.S * PAD / 2}px`; body.append(el);
    const ty = $('dCanvas').offsetTop + D.cy, s0 = r.width / D.S / PAD, big = Math.hypot(innerWidth, innerHeight) / 80;
    tween(1, 0, 520, t => {
      el.style.transform = `translate(${lerp(x, D.cx, t)}px,${lerp(y, ty, t)}px) scale(${lerp(s0, 1, t)})`;
      $('stain').style.transform = `translate(${x}px,${y}px) rotate(${t * 40}deg) scale(${t * big})`;
    }, () => {
      el.remove(); document.querySelectorAll('.lifted').forEach(z => z.classList.remove('lifted'));
      $('detail').hidden = true; layer(false); D.busy = false; cell.focus({ preventScroll: true }); cb && cb();
    });
  }, open && !RM.matches ? 300 : 0);
}
function dSwap(dir) { // الحبة تتدحرج برّا والثانية تتدحرج مكانها
  if (D.busy) return; D.busy = true; D.drag = false;
  const i = (SHOP.findIndex(c => c.id === D.id) + dir + SHOP.length) % SHOP.length, cv = D.cv;
  const roll = (a, b, ms, cb) => tween(a, b, ms, x => {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); const d = DPR(); ctx.scale(d, d);
    ctx.translate(D.cx + x, D.cy); ctx.rotate(x / (D.S / 2)); ctx.drawImage(PIMG[D.id], -D.S * PAD / 2, -D.S * PAD / 2, D.S * PAD, D.S * PAD);
  }, cb, smooth);
  cancelAnimationFrame(D.raf); D.raf = 0;
  const off = (D.W + D.S) / 2 * dir;
  roll(0, off, 300, () => {
    shopCell(D.id).classList.remove('lifted'); dSet(SHOP[i].id); dPrepare(); shopCell(D.id).classList.add('lifted');
    roll(-off, 0, 380, () => { D.busy = false; dDraw(0); });
  });
}
$('dClose').onclick = () => closeDetail();
$('dNext').onclick = () => dSwap(1);
$('dPrev').onclick = () => dSwap(-1);
$('dAdd').onclick = () => {
  if (D.busy) return;
  if (addToBox(D.id, D.fill, { x: D.cx, y: $('dCanvas').offsetTop + D.cy }, D.S * .8)) {
    D.target = D.peek; D.cracked = false; $('dHint').style.opacity = ''; dWake(); $('dAdd').textContent = 'أضيفي قطعة أخرى';
  }
};
$('dLearn').onclick = () => { const k = byId[D.id].learn; closeDetail(() => flipTo('academy', () => backCell(k) ? bake(k) : deck.show(k, true))); };

/* ================= العلبة الكبيرة والغطا ================= */
const LID0 = 112; let lidA = LID0, lidBusy = false, partOk = false; // partOk = وافقت على طلب علبة غير مكتملة
const lidSet = a => { lidA = a; $('lid').style.transform = `rotateX(${a}deg)`; };
function drawBox() {
  const cols = box.size === 4 ? 2 : 3, rows = box.size / cols;
  $('carton').parentNode.style.setProperty('--ar', cols / rows * (rows === cols ? 1 : .96));
  $('slots').style.gridTemplate = `repeat(${rows},minmax(0,1fr)) / repeat(${cols},minmax(0,1fr))`;
  $('slots').innerHTML = '';
  for (let i = 0; i < box.size; i++) {
    const b = document.createElement('button'), it = box.items[i]; b.type = 'button'; b.className = 'slot';
    if (it) {
      b.innerHTML = `<img src="${psrc(it.c)}" alt="">${byId[it.c].fills.length > 1 ? `<i style="background:${FILLS[it.f].c}"></i>` : ''}`;
      b.setAttribute('aria-label', `إزالة ${label(it.c, it.f)}`);
      b.onclick = () => { box.items.splice(i, 1); drawBox(); drawDock(); SFX.drop(); };
    } else { b.setAttribute('aria-label', 'مكان فارغ، اختاري قطعة'); b.onclick = () => closeBox(); }
    $('slots').append(b);
  }
  const n = box.items.length; partOk = false;
  $('bvMsg').classList.remove('ask');
  $('bvMsg').textContent = !n ? 'المسي مكانًا فارغًا لاختيار أول قطعة' : n < box.size ? `اخترتِ ${n} من ${box.size}. المسي قطعة لإزالتها` : 'اكتملت العلبة! اسحبي الغطاء إلى الأسفل';
  $('bvGo').textContent = n ? 'أغلقي العلبة واطلبي' : 'اختاري الكوكيز';
  $('sizes').innerHTML = '';
  [4, 6, 9].forEach(s => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = `${s} قطع`; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', s === box.size);
    b.onclick = () => { if (box.items.length > s) return say(`في علبتك ${box.items.length} قطع، أزيلي ${box.items.length - s} لاختيار هذا الحجم`); box.size = s; drawBox(); drawDock(); };
    $('sizes').append(b);
  });
}
function openBox() {
  const go = () => {
    drawBox(); lidSet(LID0); lidBusy = false; $('lidSticker').style.opacity = 0; layer(true);
    const v = $('boxview'); v.hidden = false; v.scrollTop = 0;
    if (!RM.matches) v.animate([{ clipPath: 'inset(88% 4% 2% 22% round 18px)' }, { clipPath: 'inset(0 0 0 0 round 0)' }], { duration: 560, easing: 'cubic-bezier(.2,.8,.2,1)' });
    $('bvClose').focus({ preventScroll: true });
  };
  $('detail').hidden ? go() : closeDetail(go);
}
function closeBox() {
  const v = $('boxview'), fin = () => { v.hidden = true; layer(false); $('dockBox').focus({ preventScroll: true }); };
  if (RM.matches) return fin();
  v.animate([{ clipPath: 'inset(0 0 0 0 round 0)' }, { clipPath: 'inset(88% 4% 2% 22% round 18px)' }], { duration: 420, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = fin;
}
function shutLid() {
  if (!box.items.length) { say('العلبة فارغة، أضيفي قطعة واحدة على الأقل'); tween(lidA, LID0, 300, lidSet); return; }
  if (lidBusy) return;
  if (box.items.length < box.size && !partOk) { // تنبيه لطيف مرة واحدة قبل الطلب
    const r = box.size - box.items.length; partOk = true;
    $('bvMsg').textContent = `${r === 1 ? 'بقي مكان واحد' : r === 2 ? 'بقي مكانان' : `بقيت ${r} أماكن`} في العلبة، أكمليها أو اطلبيها كما هي`;
    $('bvMsg').classList.add('ask'); $('bvGo').textContent = 'اطلبيها كما هي'; buzz(12);
    tween(lidA, LID0, 300, lidSet); return;
  }
  lidBusy = true;
  tween(lidA, 0, 180 + lidA * 4, lidSet, () => {
    SFX.drop(); buzz(25);
    const s = $('lidSticker'); s.style.opacity = 1;
    if (!RM.matches) s.animate([{ transform: 'scale(2.6) rotate(-30deg)', opacity: 0 }, { transform: 'scale(.9) rotate(4deg)', opacity: 1, offset: .7 }, { transform: 'none' }], { duration: 420, easing: 'ease-in' });
    setTimeout(() => { SFX.ding(); openTicket('order'); }, RM.matches ? 0 : 760);
  }, t => t * t);
}
(() => {
  const l = $('lid'); let y0 = null, a0;
  l.addEventListener('pointerdown', e => { if (lidBusy) return; y0 = e.clientY; a0 = lidA; l.setPointerCapture(e.pointerId); });
  l.addEventListener('pointermove', e => { if (y0 !== null) lidSet(clamp(a0 - (e.clientY - y0) * .5, 0, LID0)); });
  const up = () => { if (y0 === null) return; y0 = null; lidA < 82 ? shutLid() : tween(lidA, LID0, 300, lidSet); };
  l.addEventListener('pointerup', up); l.addEventListener('pointercancel', up);
})();
$('dockBox').onclick = openBox;
$('bvClose').onclick = closeBox;
$('bvGo').onclick = () => box.items.length ? shutLid() : closeBox();
$('dockCourse').onclick = () => openTicket('course');

/* ================= بطاقات الوصفات =================
   اسحب = البطاقة تروح ورا الرزمة. لمسة = تنقلب. */
const picked = new Set();
const price = c => OFFERS || !c.was ? c.now : c.was;
const fmt = n => String(Math.round(n * 1000) / 1000);
const hasBundle = () => OFFERS && BUNDLE.need.every(k => picked.has(k));
const costOf = k => price(crs[k]) * (k === BUNDLE.gift && hasBundle() ? 1 - BUNDLE.off : 1);
const sum = () => [...picked].filter(k => crs[k]).reduce((t, k) => t + costOf(k), 0);
const nCourses = n => n === 1 ? 'دورة واحدة' : n === 2 ? 'دورتين' : `${n} دورات`;
const deck = (() => {
  const el = $('deck'), order = COURSES.map(c => c.id), cards = {}; let busy = false;
  const priceHtml = c => `<b>${fmt(price(c))}</b> ر.ع${OFFERS && c.was ? ` <s>${c.was}</s>` : ''}`;
  COURSES.forEach(c => {
    const d = document.createElement('div'); d.className = 'rcard';
    d.innerHTML = `<div class="rc-in"><div class="rc-f"><img src="assets/course-${c.id}.webp" alt="" draggable="false"><h3>${c.n}</h3><p>${c.line}</p><div class="rc-b"><span class="rc-p">${priceHtml(c)}</span><span>${c.d ? `متابعة ${c.d} يومًا` : ''}</span></div></div>`
      + `<div class="rc-k"><h3>${c.n}</h3><ul>${c.pts.map(p => `<li>${p}</li>`).join('')}</ul></div></div><i class="rc-seal">مختارة</i>`;
    cards[c.id] = d; el.append(d);
    const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.dataset.id = c.id;
    b.innerHTML = `<span>${c.n}</span><span class="rc-p">${priceHtml(c)}</span>`;
    b.onclick = () => show(c.id, true); li.append(b); $('crsIndex').append(li);
  });
  { // المولتن بلا سعر بعد: سطر يوصل لقسمها
    const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.dataset.id = 'molten';
    b.innerHTML = '<span>المولتن الاحترافية</span><em class="badge">قريبًا / للاستفسار</em>';
    b.onclick = () => $('molten').scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth' }); li.append(b); $('crsIndex').append(li);
  }
  const rest = i => `translate(${i * 3}px,${Math.min(i, 3) * 9}px) rotate(${i ? [0, 2.2, -1.8, 1.2][i % 4] : 0}deg) scale(${1 - Math.min(i, 3) * .025})`;
  function lay() {
    order.forEach((k, i) => { const d = cards[k]; d.style.zIndex = 20 - i; d.style.transform = rest(i); d.style.visibility = i > 3 ? 'hidden' : ''; d.classList.toggle('picked', picked.has(k)); if (i) d.classList.remove('flip'); });
    const c = crs[order[0]], on = picked.has(c.id);
    $('deckFlip').textContent = cards[c.id].classList.contains('flip') ? 'أعيديها' : 'المحتوى';
    $('deckAdd').textContent = on ? 'إزالة من التسجيل' : 'إضافة إلى التسجيل'; $('deckAdd').classList.toggle('on', on);
    $('crsIndex').querySelectorAll('button').forEach(b => { b.classList.toggle('on', picked.has(b.dataset.id)); b.dataset.id === c.id ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
    const n = [...picked].filter(k => crs[k]).length, t = sum(), mol = picked.has('molten');
    $('dcT').textContent = n ? `التسجيل في ${nCourses(n)}` : mol ? 'الاستفسار عن المولتن' : 'التسجيل في دورة';
    $('dcS').textContent = n ? `المجموع ${fmt(t)} ر.ع${mol ? ' + استفسار المولتن' : ''}` : mol ? 'السعر عبر واتساب' : `من ${fmt(Math.min(...COURSES.map(price)))} إلى ${fmt(Math.max(...COURSES.map(price)))} ريال عُماني`;
    $('tkCourses').querySelectorAll('[data-p]').forEach(b => b.innerHTML = `${fmt(costOf(b.dataset.p))}${costOf(b.dataset.p) < price(crs[b.dataset.p]) ? ` <s>${fmt(price(crs[b.dataset.p]))}</s>` : ''}`);
    const all = hasBundle() && picked.has(BUNDLE.gift);
    $('bundleAdd').textContent = all ? 'أُضيفت الباقة إلى تسجيلك' : `إضافة الباقة، ${fmt(BUNDLE.need.reduce((a, k) => a + price(crs[k]), 0) + price(crs[BUNDLE.gift]) * (1 - BUNDLE.off))} ر.ع`; $('bundleAdd').disabled = all;
  }
  const describe = () => { const c = crs[order[0]]; $('deckLive').textContent = `${c.n}، ${fmt(price(c))} ريال عُماني${c.d ? `، متابعة ${c.d} يومًا` : ''}. ${c.pts.join('. ')}`; };
  function send(dir, x0 = 0, y0 = 0) { // للخلف
    if (busy) return; busy = true;
    const k = order[0], d = cards[k], far = el.offsetWidth * .95; SFX.paper();
    d.classList.add('drag');
    tween(0, 1, 230, t => { d.style.transform = `translate(${lerp(x0, dir * far, t)}px,${lerp(y0, -16, t)}px) rotate(${lerp(x0 / 16, dir * 15, t)}deg)`; }, () => {
      order.push(order.shift()); d.classList.remove('flip', 'drag'); busy = false; lay(); describe();
    }, t => t);
  }
  function show(k, scroll) {
    if (busy) return;
    if (scroll) $('deck').scrollIntoView({ block: 'start', behavior: RM.matches ? 'auto' : 'smooth' });
    const i = order.indexOf(k); if (!i) return;
    order.splice(i, 1); order.unshift(k); lay(); describe(); SFX.paper();
    if (!RM.matches) cards[k].animate([{ transform: 'translate(0,60px) rotate(-7deg) scale(.9)' }, { transform: 'translate(0,-34px) rotate(3deg) scale(1.02)', offset: .55 }, { transform: 'none' }], { duration: 480, easing: 'ease-out' });
  }
  function flip() { cards[order[0]].classList.toggle('flip'); SFX.paper(); buzz(8); lay(); describe(); }
  function toggle(k) {
    const had = hasBundle(); picked.has(k) ? picked.delete(k) : picked.add(k); lay(); buzz(12); SFX.drop();
    if (!had && hasBundle()) { SFX.ding(); say(picked.has(BUNDLE.gift) ? 'اكتملت الباقة! خصم 20% على الدبل شوكولاتة' : 'اكتملت الباقة! أضيفي الدبل شوكولاتة بخصم 20%', 3600); }
  }
  let p0 = null, dx = 0, dy = 0, moved = false;
  el.addEventListener('pointerdown', e => { if (busy || !e.target.closest('.rcard')) return; p0 = [e.clientX, e.clientY]; dx = dy = 0; moved = false; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => {
    if (!p0 || busy) return; dx = e.clientX - p0[0]; dy = (e.clientY - p0[1]) * .3;
    if (!moved && Math.abs(dx) < 8) return; moved = true;
    const d = cards[order[0]]; d.classList.add('drag'); d.style.transform = `translate(${dx}px,${dy}px) rotate(${dx / 16}deg)`;
  });
  const up = e => {
    if (!p0) return; p0 = null; const d = cards[order[0]];
    if (!moved) { if (e.type === 'pointerup') flip(); return; }
    if (Math.abs(dx) > 70 && e.type === 'pointerup') send(Math.sign(dx), dx, dy); else { d.classList.remove('drag'); lay(); }
  };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  $('deckFlip').onclick = flip;
  $('deckAdd').onclick = () => toggle(order[0]);
  $('bundleAdd').onclick = () => { [...BUNDLE.need, BUNDLE.gift].forEach(k => picked.add(k)); lay(); SFX.ding(); say('أُضيفت الباقة كاملة'); };
  $('bundle').hidden = !OFFERS;
  $('offerNote').textContent = OFFERS ? 'عروض أكتوبر كما نُشرت في الحساب، ويؤكَّد السعر عبر واتساب قبل التسجيل.' : 'الأسعار بالريال العُماني، وتؤكَّد عبر واتساب.';
  // خانات الاختيار في التذكرة
  [...COURSES, { id: 'molten', n: 'المولتن الاحترافية' }].forEach(c => {
    const l = document.createElement('label'), i = document.createElement('input'), t = document.createElement('span');
    i.type = 'checkbox'; i.name = 'course'; i.value = c.id; t.innerHTML = c.now ? `${c.n} <b data-p="${c.id}"></b>` : `${c.n} <em class="badge">قريبًا / للاستفسار</em>`;
    i.oninput = () => // قبل ما يوصل الحدث للنموذج ويكتب الرسالة
      { i.checked ? picked.add(c.id) : picked.delete(c.id); lay(); };
    l.append(i, t); $('tkCourses').append(l);
  });
  lay();
  return { lay, show };
})();

/* ================= التذكرة ورسالة الواتساب ================= */
let mode = 'order';
const tk = $('ticket');
function openTicket(m, course) {
  if (m !== mode) $('fNote').value = $('fPlace').value = '';
  mode = m; const o = m === 'order';
  $('tkT').textContent = o ? 'لمن هذه العلبة؟' : 'التسجيل في الدورات';
  $('tkCourses').hidden = $('tkLevel').hidden = o;
  $('fPlaceL').textContent = o ? 'المنطقة' : 'الدولة';
  $('fPlace').placeholder = o ? 'مثال: صلالة، السعادة' : 'مثال: عُمان';
  $('fNoteL').textContent = o ? 'ملاحظة أو إهداء (اختياري)' : 'سؤالك (اختياري)';
  if (!o) {
    if (course) picked.add(course); else if (!picked.size) picked.add('eight');
    deck.lay(); $('tkCourses').querySelectorAll('input').forEach(i => i.checked = picked.has(i.value));
  }
  $('tkSum').hidden = o;
  $('copyBtn').textContent = 'نسخ الرسالة'; fresh();
  message(); tk.showModal(); tk.scrollTop = 0;
}
/* الجدول: نفس الطلب له معرّف واحد، فلو انعاد الإرسال ما يتكرر */
let saved = '', uid = '', sending = false;
function fresh() {
  if (!SHEET_URL) return;
  saved = ''; uid = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  $('saveBtn').disabled = false; $('saveBtn').textContent = mode === 'order' ? 'تسجيل الطلب' : 'تأكيد التسجيل';
  $('saveMsg').textContent = '';
}
if (SHEET_URL) {
  $('phoneF').hidden = $('saveBtn').hidden = false;
  $('tkDemo').textContent = 'نموذج تجريبي بلا دفع. عند التسجيل يُحفظ اسمك ورقمك وطلبك في جدول آيه سويت.';
  $('footDemo').textContent = 'هذا نموذج تجريبي للعرض بلا دفع. يُحفظ طلبك لدى آيه سويت عند الضغط على التسجيل.';
}
$('saveBtn').onclick = async () => {
  if (sending || saved) return;
  const F = $('tkForm').elements, v = k => F[k].value.trim(), o = mode === 'order', say = (t, el) => { $('saveMsg').textContent = t; el && el.focus(); };
  const phone = v('w').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g, '');
  if (!o && !picked.size) return say('اختاري دورة واحدة على الأقل');
  if (!v('n')) return say('اكتبي اسمك', $('fName'));
  if (phone.length < 8) return say('اكتبي رقم واتساب صحيح، 8 أرقام أو أكثر', $('fPhone'));
  const d = { uid, type: mode, name: v('n'), phone, place: v('p'), note: v('t') };
  if (o) { d.items = boxLines().join('، '); d.count = box.items.length; }
  else { d.items = [...COURSES.filter(k => picked.has(k.id)).map(k => k.n), ...(picked.has('molten') ? ['المولتن (استفسار)'] : [])].join('، '); d.total = sum(); d.level = F.lvl.value; }
  sending = true; $('saveBtn').disabled = true; $('saveBtn').textContent = 'جارٍ التسجيل'; say('');
  const mine = uid; let res = null;
  try { // نص عادي عشان قوقل يقبل الطلب بدون فحص مسبق
    const x = await fetch(SHEET_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d), signal: AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined });
    res = await x.json();
  } catch (e) {}
  sending = false;
  if (mine !== uid) return; // تغيّر الطلب وقت الإرسال
  if (res && res.ok) {
    saved = String(res.id); message(); $('saveBtn').textContent = `تم الحفظ برقم ${saved}`;
    say('وصلنا طلبك. أرسلي الرسالة عبر واتساب للتأكيد.'); buzz(12); SFX.ding();
  } else { $('saveBtn').disabled = false; $('saveBtn').textContent = 'إعادة المحاولة'; say('لم يُحفظ الطلب. حاولي مرة أخرى، أو أرسليه عبر واتساب.'); }
};
const boxLines = () => { const m = new Map(); box.items.forEach(i => { const k = label(i.c, i.f); m.set(k, (m.get(k) || 0) + 1); }); return [...m].map(([k, q]) => `${q} × ${k}`); };
function message() {
  const F = $('tkForm').elements, v = k => F[k].value.trim(), L = ['السلام عليكم، آيه سويت 🤍'];
  if (mode === 'order') {
    L.push(box.items.length < box.size ? `أرغب في طلب ${count(box.items.length)} في علبة ${box.size} قطع:` : `أرغب في طلب علبة ${box.size} قطع:`);
    boxLines().forEach(l => L.push('• ' + l));
  } else {
    const list = COURSES.filter(k => picked.has(k.id)), mol = picked.has('molten'), t = sum(), gift = hasBundle() && picked.has(BUNDLE.gift);
    if (list.length) {
      L.push(list.length === 1 ? 'أرغب في التسجيل في دورة:' : `أرغب في التسجيل في ${nCourses(list.length)}:`);
      list.forEach(k => L.push(`• ${k.n}: ${fmt(costOf(k.id))} ر.ع${gift && k.id === BUNDLE.gift ? ' (خصم الباقة 20%)' : ''}`));
      if (list.length > 1) L.push(`المجموع: ${fmt(t)} ر.ع`);
    }
    if (mol) L.push(`${list.length ? 'كما أودّ' : 'أودّ'} الاستفسار عن سعر وموعد دورة المولتن الاحترافية.`);
    if (!picked.size) L.push('أودّ الاستفسار عن دورات الكوكيز.');
    $('tkSum').textContent = list.length ? `المجموع ${fmt(t)} ريال عُماني${gift ? '، شامل خصم الباقة' : hasBundle() ? '. أضيفي الدبل شوكولاتة بخصم 20%' : ''}${mol ? '، وسعر المولتن عبر واتساب' : ''}` : mol ? 'يصلك سعر المولتن عبر واتساب' : 'اختاري دورة واحدة على الأقل';
    L.push(`مستواي: ${F.lvl.value}`);
  }
  if (saved) L.push(`رقم الطلب: ${saved}`);
  if (v('n')) L.push(`الاسم: ${v('n')}`);
  if (v('p')) L.push(`${mode === 'order' ? 'المنطقة' : 'الدولة'}: ${v('p')}`);
  if (v('t')) L.push(`${mode === 'order' ? 'ملاحظة أو إهداء' : 'سؤالي'}: ${v('t')}`);
  L.push(mode === 'order' ? 'أرجو تأكيد السعر والتوفر، وشكرًا.' : COURSES.some(k => picked.has(k.id)) ? 'أرجو تأكيد السعر وطريقة الدفع، وشكرًا.' : 'أرجو تزويدي بالتفاصيل، وشكرًا.');
  const t = L.join('\n'); $('waMsg').textContent = t;
  $('waLink').href = `https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
  return t;
}
$('tkForm').addEventListener('input', () => { fresh(); message(); $('copyBtn').textContent = 'نسخ الرسالة'; });
$('tkForm').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') e.preventDefault(); });
$('copyBtn').onclick = async () => {
  const t = message(); let ok = false;
  try { await navigator.clipboard.writeText(t); ok = true; } catch (e) {
    const r = document.createRange(); r.selectNodeContents($('waMsg')); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    try { ok = document.execCommand('copy'); } catch (x) {}
    if (ok) s.removeAllRanges();
  }
  $('copyBtn').textContent = ok ? 'تم نسخ الرسالة' : 'حُدِّد النص، انسخيه'; buzz(12); if (ok) SFX.ding();
};
tk.addEventListener('click', e => { if (e.target === tk) tk.close(); });
tk.addEventListener('close', () => { if (mode === 'order' && !$('boxview').hidden) { lidBusy = false; $('lidSticker').style.opacity = 0; tween(lidA, LID0, 420, lidSet); } });

/* ================= المؤقت: من مواد خام لعلبة ================= */
const T = { v: 0, last: -1 };
const ings = [...$('stIng').children], stC = $('stCookie');
const [dough, bakedI, frost, fillE] = stC.children;
const glow = document.querySelector('.st-glow');
for (let i = 0; i < 60; i++) { const t = document.createElement('i'); if (i % 10 === 0) t.className = 'big'; t.style.transform = `rotate(${i * 6}deg) translateY(-99px)`; $('dialTicks').append(t); }
STEPS.forEach((s, i) => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = `${i + 1}. ${s.s}`; b.onclick = () => { $('bakeStage').scrollIntoView({ block: 'start', behavior: RM.matches ? 'auto' : 'smooth' }); dialTo(i); }; li.append(b); $('steps').append(li); });
function dialDraw(v) {
  T.v = v = clamp(v, 0, 5);
  $('dialKnob').style.transform = `rotate(${v * 60}deg)`;
  const a = smooth(clamp(v)), b = clamp(v - 1), c = smooth(clamp(v - 2)), d = smooth(clamp(v - 3)), e = smooth(clamp(v - 4));
  ings.forEach((el, i) => { const k = 1 - a; el.style.transform = `translate(${el.dataset.x * k}px,${el.dataset.y * k}px) rotate(${a * (i % 2 ? 160 : -160)}deg) scale(${lerp(1, .25, a)})`; el.style.opacity = clamp((1 - a) * 5); });
  const sc = v < 1 ? lerp(0, .6, smooth(clamp((v - .45) / .55))) : lerp(.6, 1, c) * (1 - .22 * e);
  stC.style.transform = `scale(${sc}) rotate(${a * 90 - 90}deg)`;
  bakedI.style.opacity = c; dough.style.opacity = c >= 1 ? 0 : 1;
  frost.style.opacity = v < 2 ? b * .85 : (1 - clamp((v - 2) * 2.5)) * .85;
  glow.style.opacity = clamp(1 - Math.abs(v - 2.9) / .9); glow.style.transform = `scale(${.7 + c * .4})`;
  fillE.style.transform = `scale(${d})`;
  $('stWrap').style.transform = `translateY(${(1 - e) * -130}px) rotate(${(1 - e) * -14}deg) scale(${lerp(1.15, 1, e)})`; $('stWrap').style.opacity = clamp(e * 3);
  const i = Math.round(v);
  if (i !== T.last) {
    if (T.last >= 0) { SFX.tick(); buzz(8); if (i === 5) SFX.ding(); }
    T.last = i; $('stepT').textContent = STEPS[i].t; $('stepP').textContent = STEPS[i].p;
    [...$('steps').children].forEach((li, j) => j === i ? li.firstChild.setAttribute('aria-current', 'step') : li.firstChild.removeAttribute('aria-current'));
    $('dial').setAttribute('aria-valuenow', i + 1); $('dial').setAttribute('aria-valuetext', STEPS[i].t);
  }
}
let stopDial = null;
function dialTo(i) { stopDial && stopDial(); stopDial = tween(T.v, clamp(i, 0, 5), 260 + Math.abs(T.v - i) * 420, dialDraw); }
(() => {
  const el = $('dial'); let a0 = null;
  const ang = e => { const r = el.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
  el.addEventListener('pointerdown', e => { stopDial && stopDial(); a0 = ang(e); el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => { if (a0 === null) return; const a = ang(e); let d = a - a0; if (d > 180) d -= 360; if (d < -180) d += 360; a0 = a; dialDraw(T.v + d / 60); });
  const up = () => { if (a0 === null) return; a0 = null; dialTo(Math.round(T.v)); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('keydown', e => { const k = { ArrowLeft: 1, ArrowUp: 1, ArrowRight: -1, ArrowDown: -1 }[e.key]; if (k) { e.preventDefault(); dialTo(Math.round(T.v) + k); } });
})();
dialDraw(0);

/* ================= 3,000 فتفوتة ================= */
const crumbs = (() => {
  const cv = $('crumbs'), c = cv.getContext('2d'), N = 3000, P = new Float32Array(N * 4), TG = new Float32Array(N * 2);
  const COL = ['#3b1d14', '#7a4128', '#a9672f', '#c98f4f']; let W = 0, H = 0, shape = 0, raf = 0, vis = false, ready = false, px = -999, py = -999, d = 1;
  function targets() {
    const q = document.createElement('canvas'); q.width = W; q.height = H; const x = q.getContext('2d', { willReadFrequently: true });
    x.fillStyle = x.strokeStyle = '#000'; x.lineCap = 'round';
    if (shape) {
      x.font = `700 ${W * .27}px Marhey, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'ltr'; x.fillText('+3,000', W / 2, H / 2);
    } else {
      const s = Math.min(W, H) / 226; x.translate(W / 2 - 100 * s, 14 * s); x.scale(s, s); x.lineWidth = 9;
      const ci = (a, b, r, f) => { x.beginPath(); x.arc(a, b, r, 0, 7); f ? x.fill() : x.stroke(); };
      ci(52, 28, 17); ci(148, 28, 17); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.ellipse(100, 73, 62, 53, 0, 0, 7); x.fill(); x.globalCompositeOperation = 'source-over';
      x.beginPath(); x.ellipse(100, 73, 64, 55, 0, 0, 7); x.stroke();
      x.stroke(new Path2D('M62 122C40 120 24 100 14 88c-8 6-10 18-4 28 10 16 28 26 46 30M138 122c22-2 38-22 48-34 8 6 10 18 4 28-10 16-28 26-46 30M58 126c-8 24-8 48-4 70 1 8 30 9 34 0l2-8h20l2 8c4 9 33 8 34 0 4-22 4-46-4-70'));
      x.lineWidth = 6; x.stroke(new Path2D('M78 142h44c14 0 12 40 0 40H78c-12 0-14-40 0-40zM62 72c4-7 13-7 17 0M86 90c5 8 11 6 14 0 3 6 9 8 14 0'));
      ci(130, 70, 7.5, 1); x.beginPath(); x.ellipse(100, 80, 9, 7, 0, 0, 7); x.fill();
    }
    const a = x.getImageData(0, 0, W, H).data, pts = [];
    for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) if (a[(y * W + i) * 4 + 3] > 128) pts.push(i, y);
    const m = pts.length / 2; if (!m) return;
    for (let i = 0; i < N; i++) { const k = Math.floor(((i * .61803398875) % 1) * m) * 2; TG[i * 2] = pts[k] + Math.random(); TG[i * 2 + 1] = pts[k + 1] + Math.random(); }
  }
  function size() {
    const r = cv.getBoundingClientRect(); if (!r.width) return false;
    W = Math.round(r.width); H = Math.round(r.height); d = DPR(); cv.width = W * d; cv.height = H * d; targets();
    if (!ready) { for (let i = 0; i < N; i++) { P[i * 4] = Math.random() * W; P[i * 4 + 1] = RM.matches ? 0 : H + Math.random() * 60; } ready = true; }
    return true;
  }
  function loop() {
    let e = 0; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H);
    for (let g = 0; g < 4; g++) {
      c.fillStyle = COL[g];
      for (let i = g; i < N; i += 4) {
        const j = i * 4, tx = TG[i * 2], ty = TG[i * 2 + 1];
        if (RM.matches) { P[j] = tx; P[j + 1] = ty; }
        else {
          const k = .018 + (i % 13) * .0016; let vx = P[j + 2] + (tx - P[j]) * k, vy = P[j + 3] + (ty - P[j + 1]) * k;
          const dx = P[j] - px, dy = P[j + 1] - py, q = dx * dx + dy * dy;
          if (q < 3600) { const f = (1 - q / 3600) * 3.4 / (Math.sqrt(q) + 1); vx += dx * f; vy += dy * f; }
          P[j + 2] = vx *= .86; P[j + 3] = vy *= .86; P[j] += vx; P[j + 1] += vy; e += Math.abs(vx) + Math.abs(vy);
        }
        const s = 1.5 + (i % 5) * .28; c.fillRect(P[j], P[j + 1], s, s);
      }
    }
    raf = vis && (e > 60 || px > 0) ? requestAnimationFrame(loop) : 0;
  }
  const wake = () => { if (!raf && vis && ready) raf = requestAnimationFrame(loop); };
  const at = e => { const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; wake(); };
  const out = () => { px = py = -999; };
  cv.addEventListener('pointerdown', at); cv.addEventListener('pointermove', at);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => cv.addEventListener(n, out));
  $('crumbsBtn').onclick = () => { shape ^= 1; targets(); wake(); buzz(10); SFX.paper(); };
  new IntersectionObserver(([x]) => { vis = x.isIntersecting; if (vis && (ready || size())) wake(); }, { root: null, threshold: .25 }).observe(cv);
  return { check() { if (vis && !ready) size(); wake(); }, resize() { if (ready && size()) wake(); } };
})();

/* ================= المولتن: اضغطي لين يذوب ================= */
(() => {
  const b = $('moltenBtn'), sec = $('molten'), fl = $('moltenFlood'); let p = 0, dir = 0, raf = 0, last = 0, done = false;
  const draw = () => {
    const r = b.getBoundingClientRect(), s = sec.getBoundingClientRect(), big = Math.hypot(s.width, s.height) / 85;
    fl.style.transform = `translateY(${r.top + r.height / 2 - s.top - s.height / 2}px) rotate(${p * 70}deg) scale(${p * p * big + p * .9})`;
    b.firstElementChild.style.transform = `scale(${1 - Math.sin(Math.min(p, 1) * Math.PI) * .06}, ${1 - Math.sin(p * Math.PI) * .1})`;
  };
  const loop = t => {
    const dt = Math.min(.04, (t - last) / 1000); last = t; p = clamp(p + dir * dt / (dir > 0 ? 1.3 : .5)); draw(); sec.classList.toggle('melting', p > .42);
    if (p >= 1 && !done) { done = true; dir = 0; sec.classList.add('melted'); buzz([20, 40, 20]); SFX.ding(); }
    raf = dir && !(dir < 0 && p <= 0) ? requestAnimationFrame(loop) : 0;
  };
  const go = d => { if (done) return; dir = d; if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  b.addEventListener('pointerdown', () => go(1));
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => b.addEventListener(n, () => { if (p > .45) go(1); else go(-1); }));
  b.addEventListener('contextmenu', e => e.preventDefault());
  b.addEventListener('click', e => { if (e.detail === 0) go(1); }); // لوحة المفاتيح
  $('moltenAsk').onclick = () => openTicket('course', 'molten');
})();

/* ================= المشهد الأول: ضباب خريف صلالة ================= */
const intro = (() => {
  const ov = $('oven'), door = $('door'), cv = $('fog'), x = cv.getContext('2d'), handle = $('handle');
  let W, H, cells, wiped, clear = false, on = true, drips = [], raf = 0, o = 0, stop = null, cv0 = null;
  const CW = 12, CH = 14;
  function paintFog() {
    const r = $('glass'); W = r.clientWidth; H = r.clientHeight; const d = DPR(); cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#eef2ec'); g.addColorStop(.6, '#dfe8de'); g.addColorStop(1, '#c9d8c8'); x.globalAlpha = .95; x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 46; i++) { const a = Math.random() * W, b = Math.random() * H, s = 40 + Math.random() * 110, q = x.createRadialGradient(a, b, 0, a, b, s); q.addColorStop(0, i % 3 ? '#ffffff30' : '#9fb79e26'); q.addColorStop(1, '#ffffff00'); x.fillStyle = q; x.fillRect(a - s, b - s, s * 2, s * 2); }
    for (let i = 0; i < 420; i++) { x.globalAlpha = .25 + Math.random() * .4; x.fillStyle = Math.random() > .4 ? '#fff' : '#a9bfa9'; x.beginPath(); x.arc(Math.random() * W, Math.random() * H, .5 + Math.random() * 1.7, 0, 7); x.fill(); }
    // الاسم والدب مكتوبين بالصبع
    x.globalAlpha = .88; x.globalCompositeOperation = 'destination-out'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl'; x.lineCap = x.lineJoin = 'round';
    x.font = `700 ${Math.min(W * .2, 96)}px Marhey, sans-serif`; x.fillStyle = x.strokeStyle = '#000'; x.lineWidth = 4;
    x.fillText('آيه سويت', W / 2, H * .3); x.strokeText('آيه سويت', W / 2, H * .3);
    const s = Math.min(W, H) / 330; x.save(); x.translate(W / 2 - 100 * s, H * .47); x.scale(s, s); x.lineWidth = 8;
    x.stroke(new Path2D('M46 44C28 34 34 6 54 10c10 2 14 10 14 14M154 44c18-10 12-38-8-34-10 2-14 10-14 14M100 20c42 0 66 24 66 55s-26 54-66 54-66-22-66-54 24-55 66-55zM60 74c4-8 14-8 18 0M84 92c6 10 13 7 16 0 3 7 10 10 16 0'));
    x.beginPath(); x.arc(132, 72, 7, 0, 7); x.arc(100, 82, 8, 0, 7); x.fill(); x.restore();
    x.globalAlpha = 1; cells = new Uint8Array(CW * CH); wiped = 0;
    drips = [[.27, .37], [.62, .36], [.74, .38]].map(([a, b]) => ({ x: W * a, y: H * b, v: 14 + Math.random() * 16, r: 2.4, end: H * (b + .1 + Math.random() * .2) })); run();
  }
  function run() { if (!raf && on) raf = requestAnimationFrame(loop); }
  function loop() {
    raf = 0; x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000';
    drips = drips.filter(d => { d.y += d.v / 60; d.x += Math.sin(d.y / 9) * .12; x.globalAlpha = .7; x.beginPath(); x.arc(d.x, d.y, d.r, 0, 7); x.fill(); return d.y < d.end; });
    x.globalAlpha = 1; if (drips.length) run();
  }
  function wipe(ax, ay, bx, by) {
    const R = Math.max(30, W * .095); x.globalCompositeOperation = 'destination-out'; x.globalAlpha = 1;
    x.lineCap = 'round'; x.strokeStyle = '#000';
    for (const [k, al] of [[2.3, .3], [2, .6], [1.65, 1]]) { x.globalAlpha = al; x.lineWidth = R * k; x.beginPath(); x.moveTo(ax, ay); x.lineTo(bx + .01, by); x.stroke(); }
    const n = Math.ceil(Math.hypot(bx - ax, by - ay) / 14) + 1;
    for (let i = 0; i <= n; i++) {
      const px = lerp(ax, bx, i / n), py = lerp(ay, by, i / n);
      for (let cy = 0; cy < CH; cy++) for (let cx = 0; cx < CW; cx++) if (!cells[cy * CW + cx] && Math.hypot((cx + .5) * W / CW - px, (cy + .5) * H / CH - py) < R) { cells[cy * CW + cx] = 1; wiped++; }
    }
    if (Math.random() < .12 && drips.length < 7) { drips.push({ x: bx + (Math.random() - .5) * R, y: by + R * .8, v: 40 + Math.random() * 50, r: 1.6 + Math.random() * 1.8, end: by + R + 30 + Math.random() * 90 }); run(); }
    if (wiped / (CW * CH) > .4) cleared();
  }
  function cleared() {
    if (clear) return; clear = true; handle.classList.add('ready'); buzz(20); SFX.ding();
    $('ovenLine').firstElementChild.textContent = 'نضجت!'; $('ovenLine').lastElementChild.textContent = 'اسحبي الباب إلى الأسفل';
    if (RM.matches) cv.style.opacity = 0; else cv.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1500, fill: 'forwards', easing: 'ease-in' });
  }
  function draw(p) { // الباب ينفتح، والصينية نفسها تطلع وتصير الصفحة
    o = p; const a = clamp(p / .62), b = smooth(clamp((p - .22) / .78));
    door.style.transform = `translateY(${a ** 3 * 26}%) rotateX(${-88 * a}deg)`; door.style.visibility = a >= 1 ? 'hidden' : '';
    const w0 = innerWidth < 800 ? .8 : .5;
    world.style.transform = `perspective(1500px) translateY(${(1 - b) * 3}%) rotateX(${(1 - b) * 24}deg) scale(${lerp(w0, 1, b)})`;
    $('ovenDark').style.opacity = 1 - b; $('skip').style.opacity = 1 - clamp(p * 4);
  }
  function finish() {
    on = false; ov.hidden = true; world.style.transform = ''; world.inert = false; body.classList.remove('is-intro');
    if (!RM.matches && !sessionHint) { sessionHint = true; setTimeout(() => { if (!folding && face === 'shop' && !body.classList.contains('has-layer')) $('corner').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.45)' }, { transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 1500, easing: 'ease-in-out' }); }, 1900); }
  }
  let sessionHint = false;
  function open(ms) { if (stop || !on) return; handle.classList.remove('ready'); clear = true; stop = tween(o, 1, ms * (1 - o) + 100, draw, finish, t => t); SFX.paper(); }
  let last = null, y0 = 0, pulling = false;
  ov.addEventListener('pointerdown', e => {
    if (stop || e.target === $('skip')) return; const r = cv.getBoundingClientRect(); last = [e.clientX - r.left, e.clientY - r.top]; y0 = e.clientY;
    pulling = clear || e.target === handle; if (!pulling) { ov.setPointerCapture(e.pointerId); wipe(...last, ...last); }
  });
  ov.addEventListener('pointermove', e => {
    if (!last || stop) return;
    if (pulling) return draw(clamp((e.clientY - y0) / (innerHeight * .62), 0, .75));
    const r = cv.getBoundingClientRect(), n = [e.clientX - r.left, e.clientY - r.top]; wipe(...last, ...n); last = n;
  });
  const up = () => { if (!last) return; last = null; if (pulling && !stop) { pulling = false; o > .13 ? open(1500) : tween(o, 0, 250, v => { if (!stop) draw(v); }); } };
  ov.addEventListener('pointerup', up); ov.addEventListener('pointercancel', up);
  handle.onclick = () => { if (o < .05) open(1700); };
  $('skip').onclick = () => { clear = true; open(650); };
  function start() {
    clear = false; on = true; stop = null; last = null; ov.hidden = false; body.classList.add('is-intro'); world.inert = true;
    cv.getAnimations().forEach(a => a.cancel()); cv.style.opacity = ''; handle.classList.remove('ready');
    $('ovenLine').firstElementChild.textContent = 'ضباب خريف صلالة غطّى الزجاج'; $('ovenLine').lastElementChild.textContent = 'امسحي الضباب بإصبعك';
    draw(0); paintFog();
  }
  start();
  if (document.fonts) document.fonts.load('700 80px Marhey', 'آيه سويت').then(() => { if (on && !wiped && !clear) paintFog(); }).catch(() => {});
  return { start, resize() { if (on && !stop) { draw(o); if (!clear) paintFog(); } } };
})();
$('replay').onclick = () => flipTo('shop', intro.start);

/* ================= عام ================= */
addEventListener('keydown', e => {
  if (e.key !== 'Escape' || tk.open) return;
  if (!$('boxview').hidden) closeBox(); else if (!$('detail').hidden) closeDetail();
});
let rz, lastW = innerWidth;
addEventListener('resize', () => {
  clearTimeout(rz); rz = setTimeout(() => {
    intro.resize();
    if (!$('detail').hidden && !D.busy) { dLayout(); dDraw(0); }
    if (innerWidth !== lastW) { lastW = innerWidth; crumbs.resize(); }
  }, 160);
});
})();
