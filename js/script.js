/* =========================================================
   RAJA DIMSUM PADANG - script.js
   Edit data di bagian KONFIGURASI untuk mengganti isi website.
   ========================================================= */

/* ---------- KONFIGURASI ---------- */
const CONFIG = {
  waNumber: '6287872505735',   // 0878-7250-5735 dalam format internasional
  openHour: 16,                // jam buka
  closeHour: 23,               // jam tutup
  waGreeting: 'Halo Raja Dimsum Padang, saya mau pesan',
  heroItems: [1, 5, 3, 6]      // urutan menu (mulai dari 0) yang berganti di beranda
};

const CATEGORIES = ['Semua', 'Mentai', 'Keju', 'Beef', 'Bolognese'];

/* cats = kategori filter, tags = label singkat di halaman detail */
const MENU = [
  { name: 'Dimsum Mentai',              price: 15000, img: 'mentai.jpg',              cats: ['Mentai'],         tags: ['Creamy', 'Dibakar', 'Parsley'],          desc: 'Dimsum lembut berbalut saus mentai creamy, dibakar sebentar hingga harum.' },
  { name: 'Dimsum Mentai Lava',         price: 17000, img: 'mentai-lava.jpg',         cats: ['Mentai'],         tags: ['Pedas manis', 'Saus lava', 'Dibakar'],   desc: 'Mentai dengan saus lava pedas manis yang meleleh di setiap gigitan.' },
  { name: 'Dimsum Cheese',              price: 15000, img: 'cheese.jpg',              cats: ['Keju'],           tags: ['Saus keju', 'Gurih', 'Lumer'],           desc: 'Dimsum dengan siraman saus keju gurih yang lumer.' },
  { name: 'Dimsum Double Cheese',       price: 18000, img: 'double-cheese.jpg',       cats: ['Keju'],           tags: ['Keju lembaran', 'Saus keju', 'Dobel gurih'], desc: 'Saus keju ditambah lembaran keju di atasnya. Dobel gurih.' },
  { name: 'Dimsum Mentai Cheese Parut', price: 18000, img: 'mentai-cheese-parut.jpg', cats: ['Mentai', 'Keju'], tags: ['Mentai', 'Keju parut', 'Creamy'],        desc: 'Saus mentai dengan taburan keju parut yang melimpah.' },
  { name: 'Dimsum Mentai Beef',         price: 19000, img: 'mentai-beef.jpg',         cats: ['Mentai', 'Beef'], tags: ['Beef panggang', 'Mentai', 'Creamy'],     desc: 'Irisan beef panggang di atas saus mentai creamy.' },
  { name: 'Dimsum Smokedbeef',          price: 18000, img: 'smokedbeef.jpg',          cats: ['Beef', 'Keju'],   tags: ['Smoked beef', 'Keju leleh', 'Dibakar'],  desc: 'Smoked beef dan keju leleh yang dibakar sampai wangi.' },
  { name: 'Dimsum Bolognese',           price: 17000, img: 'bolognese.jpg',           cats: ['Bolognese'],      tags: ['Bolognese', 'Gurih', 'Parsley'],         desc: 'Saus bolognese kaya rasa dengan taburan parsley.' }
];

/* Testimoni di bawah ini CONTOH. Ganti dengan ulasan asli pelanggan. */
const TESTIMONIALS = [
  { dish: 0, name: 'Aulia R.',  place: 'Pembeli di Pasar Baru Unand', stars: 5, text: 'Mentai-nya creamy banget dan dibakarnya pas. Tiap lewat Unand pasti mampir.' },
  { dish: 3, name: 'Rizky P.',  place: 'Pembeli di GOR H Agus Salim', stars: 5, text: 'Double Cheese-nya juara. Kejunya banyak, harganya masih ramah buat anak kuliahan.' },
  { dish: 1, name: 'Dinda S.',  place: 'Pembeli di Lubuk Lintah',     stars: 5, text: 'Suka Mentai Lava, pedas manisnya nagih. Pesan lewat WhatsApp juga gampang.' },
  { dish: 6, name: 'Fajar M.',  place: 'Pembeli di Sutomo Marapalam', stars: 5, text: 'Smokedbeef-nya wangi dan porsinya pas buat ngemil malam. Penyajiannya rapi di tray.' },
  { dish: 7, name: 'Salsa N.',  place: 'Pelanggan setia',             stars: 5, text: 'Bolognese-nya beda dari dimsum biasa. Cocok banget buat yang suka rasa gurih.' },
  { dish: 5, name: 'Hendra K.', place: 'Pembeli di GOR H Agus Salim', stars: 4, text: 'Antreannya cepat dan dimsumnya selalu hangat. Mentai Beef favorit keluarga.' }
];

/* Lokasi peta. `embed` = link src dari Google Maps (Bagikan > Sematkan peta).
   `ll` = koordinat untuk tombol "Buka di Maps" dan "Rute ke sini". */
const LOCATIONS = [
  { name: 'GOR H Agus Salim', label: 'Raja Dimsum Padang', ll: '-0.9291241,100.3566693',
    embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.293735434198!2d100.3566693!3d-0.9291241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd4b93ed361cd9d%3A0xc2a3cf7c8aedaa6f!2sRaja%20Dimsum%20Padang!5e0!3m2!1sid!2sid!4v1797081136803!5m2!1sid!2sid' },
  { name: 'Pasar Baru Unand', label: 'Raja Dimsum Padang cab. Sendik Pasar Baru', ll: '-0.9281915,100.4295069',
    embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.2947879774756!2d100.42950689999999!3d-0.9281914999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd4b9004c27dd51%3A0xbe381185dc625282!2sRaja%20Dimsum%20Padang%20cab.%20Sendik%20Pasar%20baru!5e0!3m2!1sid!2sid!4v1797081091379!5m2!1sid!2sid' },
  { name: 'Lubuk Lintah', label: 'Raja Dimsum Lubuk Lintah', ll: '-0.9323311,100.3879223',
    embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.290107910086!2d100.3879223!3d-0.9323310999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd4b90068e70735%3A0x7271bf58ba6d0481!2sRaja%20dimsum%20Lubuk%20lintah!5e0!3m2!1sid!2sid!4v1797081064430!5m2!1sid!2sid' },
  { name: 'Sutomo Marapalam', label: 'Raja Dimsum Sutomo', ll: '-0.9488926,100.38345',
    embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.271175824437!2d100.38345!3d-0.9488925999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd4b9006bc25391%3A0x3026803966807171!2sRaja%20Dimsum%20Sutomo!5e0!3m2!1sid!2sid!4v1797081043636!5m2!1sid!2sid' }
];

/* ---------- UTIL ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rupiah = n => 'Rp' + n.toLocaleString('id-ID');
const waLink = text => `https://wa.me/${CONFIG.waNumber}` + (text ? `?text=${encodeURIComponent(text)}` : '');
const shortName = n => n.replace(/^Dimsum\s+/, '');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const slide = (el, dir) => {
  if (reduceMotion || !el.animate) return;
  el.animate([{ opacity: 0, transform: `translateX(${dir * 36}px)` }, { opacity: 1, transform: 'none' }],
             { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
};

/* ---------- WHATSAPP ---------- */
function setupWhatsApp() {
  $$('[data-wa]').forEach(a => { a.href = waLink('Halo Raja Dimsum Padang, saya mau pesan dimsum.'); });
  $$('[data-wa-review]').forEach(a => { a.href = waLink('Halo Raja Dimsum Padang, saya mau kirim ulasan: '); });
}

/* ---------- STATUS BUKA / TUTUP (WIB) ---------- */
function updateStatus() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', hour12: false }).formatToParts(new Date());
  const h = +parts.find(p => p.type === 'hour').value % 24;
  const open = h >= CONFIG.openHour && h < CONFIG.closeHour;
  $$('[data-status]').forEach(el => {
    el.textContent = open ? 'Buka sekarang, sampai 23.00' : 'Tutup, buka lagi pukul 16.00';
    el.previousElementSibling.classList.toggle('closed', !open);
  });
}

/* ---------- BERANDA: foto berganti ---------- */
let heroIdx = 0, heroTimer = null;
const heroItems = CONFIG.heroItems.map(i => MENU[i]);
function setupHero() {
  const plate = $('#heroArch');
  plate.innerHTML = heroItems.map((m, i) =>
    `<img src="assets/img/${m.img}" alt="${m.name}" class="${i === 0 ? 'on' : ''}" ${i === 0 ? 'fetchpriority="high"' : ''}>`).join('');
  $('#heroThumbs').innerHTML = heroItems.map((m, i) =>
    `<button type="button" data-i="${i}" aria-pressed="${i === 0}" aria-label="${m.name}"><img src="assets/img/${m.img}" alt=""></button>`).join('');
  showHero(0);

  const restart = () => {
    clearInterval(heroTimer);
    if (reduceMotion) return;
    heroTimer = setInterval(() => { if (current === 'beranda' && !document.hidden) showHero(heroIdx + 1); }, 4000);
  };
  plate.addEventListener('click', () => { showHero(heroIdx + 1); restart(); });
  plate.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showHero(heroIdx + 1); restart(); } });
  $('#heroThumbs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    showHero(+b.dataset.i); restart();
  });
  restart();

  // efek parallax halus mengikuti pointer (desktop)
  const orbit = $('#orbit');
  if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
    $('#beranda').addEventListener('pointermove', e => {
      const r = orbit.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)));
      const y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)));
      orbit.style.setProperty('--px', x.toFixed(3));
      orbit.style.setProperty('--py', y.toFixed(3));
    });
  }
}
function showHero(i) {
  heroIdx = (i + heroItems.length) % heroItems.length;
  $$('#heroArch img').forEach((im, n) => im.classList.toggle('on', n === heroIdx));
  $$('#heroThumbs button').forEach((b, n) => b.setAttribute('aria-pressed', n === heroIdx));
  const m = heroItems[heroIdx];
  $('#heroName').textContent = m.name;
  $('#heroPrice').textContent = rupiah(m.price);
}

/* ---------- MENU: grid kartu + halaman detail ---------- */
let menuCat = 'Semua';
let menuQuery = '';
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12h10M13 8l4 4-4 4"/></svg>';

function setupMenu() {
  $('#menuPills').innerHTML = CATEGORIES.map(c =>
    `<button type="button" class="pill" data-cat="${c}" aria-pressed="${c === 'Semua'}">${c}</button>`).join('');
  $('#menuPills').addEventListener('click', e => {
    const b = e.target.closest('.pill'); if (!b) return;
    menuCat = b.dataset.cat;
    $$('#menuPills .pill').forEach(x => x.setAttribute('aria-pressed', x === b));
    renderMenu();
  });
  $('#menuSearch').addEventListener('input', e => { menuQuery = e.target.value.trim().toLowerCase(); renderMenu(); });
  $('#menuGrid').addEventListener('click', e => {
    const c = e.target.closest('.mc'); if (c) openSheet(+c.dataset.i);
  });
  renderMenu();

  $('#sheetBack').addEventListener('click', closeSheet);
  $('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeSheet(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
}

function renderMenu() {
  const list = MENU.map((m, i) => ({ m, i })).filter(({ m }) =>
    (menuCat === 'Semua' || m.cats.includes(menuCat) || (menuCat === 'Bolognese' && /bolognese/i.test(m.name))) &&
    (!menuQuery || (m.name + ' ' + m.desc + ' ' + m.tags.join(' ')).toLowerCase().includes(menuQuery)));
  $('#menuGrid').innerHTML = list.map(({ m, i }, n) => `
    <button type="button" class="mc" data-i="${i}" style="--n:${n}" aria-label="${m.name}, ${rupiah(m.price)}. Lihat detail">
      <span class="pic"><img src="assets/img/${m.img}" alt="" ${n < 4 ? '' : 'loading="lazy"'}></span>
      <span class="mc-name">${m.name}</span>
      <span class="mc-sub">${m.cats.join(' / ')}</span>
      <span class="mc-foot"><b>${rupiah(m.price)}</b><i>${ARROW}</i></span>
    </button>`).join('');
  $('#menuEmpty').hidden = list.length > 0;
  $('#menuList').scrollTop = 0;
}

let sheetFrom = null;
function openSheet(i) {
  const m = MENU[i], sh = $('#sheet');
  $('#sImg').src = `assets/img/${m.img}`; $('#sImg').alt = m.name;
  $('#sCat').textContent = `Dimsum / ${m.cats.join(' / ')}`;
  $('#sName').textContent = m.name;
  $('#sPrice').textContent = rupiah(m.price);
  $('#sDesc').textContent = m.desc;
  $('#sTags').innerHTML = m.tags.map(t => `<span>${t}</span>`).join('');
  $('#sOrder').href = waLink(`${CONFIG.waGreeting} ${m.name} (${rupiah(m.price)}).`);
  sheetFrom = document.activeElement;
  sh.setAttribute('aria-hidden', 'false');
  sh.scrollTop = 0; $('.sheet-card', sh).scrollTop = 0;
  requestAnimationFrame(() => { sh.classList.add('open'); $('#sheetBack').focus({ preventScroll: true }); });
}
function closeSheet() {
  const sh = $('#sheet');
  if (!sh.classList.contains('open')) return;
  sh.classList.remove('open'); sh.setAttribute('aria-hidden', 'true');
  if (sheetFrom && sheetFrom.focus) sheetFrom.focus({ preventScroll: true });
}

/* ---------- TENTANG: tab ---------- */
function setupAbout() {
  $$('.seg button').forEach(b => b.addEventListener('click', () => {
    $$('.seg button').forEach(x => {
      const on = x === b;
      x.setAttribute('aria-selected', on);
      $('#' + x.getAttribute('aria-controls')).hidden = !on;
    });
  }));
}

/* ---------- TESTIMONI: tumpukan kartu ---------- */
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8L3.5 9.7l5.9-.9Z"/></svg>';
const STAR_OFF = STAR.replace('<svg', '<svg class="off"');
let testiCur = 0;
function setupTestimonials() {
  const deck = $('#deck');
  deck.innerHTML = TESTIMONIALS.map(t => {
    const d = MENU[t.dish] || MENU[0];
    return `
    <figure class="rev">
      <span class="rev-photo"><img src="assets/img/${d.img}" alt="" loading="lazy"></span>
      <div class="rev-meta">
        <small>Memesan ${shortName(d.name)}</small>
        <div class="stars" role="img" aria-label="${t.stars} dari 5 bintang">${STAR.repeat(t.stars)}${STAR_OFF.repeat(5 - t.stars)}</div>
      </div>
      <blockquote>&ldquo;${t.text}&rdquo;</blockquote>
      <figcaption>
        <span class="avatar" aria-hidden="true">${t.name[0]}</span>
        <span class="who">${t.name}<small>${t.place}</small></span>
      </figcaption>
    </figure>`;
  }).join('');
  updateDeck();

  $('#testiNext').addEventListener('click', () => stepDeck(1));
  $('#testiPrev').addEventListener('click', () => stepDeck(-1));
  deck.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); stepDeck(1); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); e.stopPropagation(); stepDeck(-1); }
  });
  deck.addEventListener('click', e => { if (e.target.closest('.rev:not(.behind)')) stepDeck(1); });

  let sx = 0, sy = 0;
  deck.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  deck.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) stepDeck(dx < 0 ? 1 : -1);
  }, { passive: true });
}
function updateDeck() {
  const n = TESTIMONIALS.length;
  $$('#deck .rev').forEach((c, i) => {
    const p = (i - testiCur + n) % n;
    c.style.setProperty('--p', Math.min(p, 3));
    c.classList.toggle('behind', p !== 0);
    c.classList.toggle('hide', p > 2);
    c.setAttribute('aria-hidden', p !== 0);
  });
  $('#deckCount').textContent = `${testiCur + 1} / ${n}`;
}
function stepDeck(dir) {
  const n = TESTIMONIALS.length, cards = $$('#deck .rev');
  const leaving = cards[testiCur];
  testiCur = (testiCur + dir + n) % n;
  if (!reduceMotion && leaving.animate && dir > 0) {
    leaving.animate([
      { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
      { transform: 'translate(-115%,30px) rotate(-14deg)', opacity: 0 }
    ], { duration: 420, easing: 'cubic-bezier(.5,0,.8,.4)' });
  }
  updateDeck();
  if (!reduceMotion && dir < 0) {
    const front = cards[testiCur];
    if (front.animate) front.animate([
      { transform: 'translate(-115%,30px) rotate(-14deg)', opacity: 0 },
      { transform: 'translate(0,0) rotate(0deg)', opacity: 1 }
    ], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
}

/* ---------- KONTAK: peta ---------- */
let mapIdx = -1;
const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/></svg>';
function setupMap() {
  const tabs = $('#locTabs');
  tabs.innerHTML = LOCATIONS.map((l, i) =>
    `<button type="button" data-i="${i}" aria-pressed="false">${PIN}<span>${l.name}</span></button>`).join('');
  tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) showLocation(+b.dataset.i); });
}
function showLocation(i) {
  if (i === mapIdx) return;
  const first = mapIdx < 0;
  mapIdx = i;
  const l = LOCATIONS[i];
  $$('#locTabs button').forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  $('#mapName').textContent = l.label;
  $('#mapLink').href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.ll)}`;
  $('#mapRoute').href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(l.ll)}`;
  mountMap(first ? 1300 : 0);   // tunggu animasi halaman selesai agar ukuran kotak sudah final
}

/* Pasang iframe peta setelah kotaknya punya ukuran pasti. Embed Google mengukur
   dirinya saat dimuat, jadi iframe dibuat ulang jika ukuran layar berubah. */
let mapTimer = 0, mapSize = '';
function mountMap(delay = 0, tries = 0) {
  clearTimeout(mapTimer);
  mapTimer = setTimeout(() => {
    const frame = $('.map-frame');
    if (!frame || mapIdx < 0) return;
    const w = Math.round(frame.clientWidth), h = Math.round(frame.clientHeight);
    if ((!w || !h) && tries < 25) { mountMap(150, tries + 1); return; }
    $$('iframe', frame).forEach(f => f.remove());
    const f = document.createElement('iframe');
    f.id = 'mapFrame';
    f.title = `Peta lokasi ${LOCATIONS[mapIdx].label}`;
    f.width = w; f.height = h;
    f.allowFullscreen = true;
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.src = LOCATIONS[mapIdx].embed;
    frame.appendChild(f);
    mapSize = `${w}x${h}`;
  }, delay);
}
if ('ResizeObserver' in window) {
  new ResizeObserver(() => {
    const frame = $('.map-frame');
    if (mapIdx < 0 || !frame || !frame.clientWidth) return;
    if (`${Math.round(frame.clientWidth)}x${Math.round(frame.clientHeight)}` !== mapSize) mountMap(350);
  }).observe($('.map-frame'));
}

/* ---------- ROUTER + TRANSISI HALAMAN ---------- */
const IDS = ['beranda', 'menu', 'tentang', 'testimoni', 'kontak'];
const curtain = $('#curtain');
let current = 'beranda';
let busy = false;
let queued = null;

function swapPage(id) {
  if (id !== current) $$('.page.no-delay').forEach(p => p.classList.remove('no-delay'));
  const prev = $('#' + current);
  const next = $('#' + id);
  prev.classList.remove('active');
  next.scrollTop = 0;
  next.classList.remove('active');
  void next.offsetWidth;
  next.classList.add('active');

  current = id;
  document.body.dataset.page = id;
  $$('#nav a').forEach(a => {
    if (a.dataset.go === id) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = id === 'beranda' ? 'Raja Dimsum Padang | Rajanya Dimsum Streetfood Kota Padang'
                                    : `${next.dataset.title} | Raja Dimsum Padang`;
  if (id === 'kontak' && mapIdx < 0) showLocation(0);
  
  if (id !== 'menu') closeSheet();
  const h = $('h1, h2', next);
  if (h) h.focus({ preventScroll: true });
}

async function go(id) {
  if (!IDS.includes(id) || id === current) return;
  if (busy) { queued = id; return; }
  if (reduceMotion) { swapPage(id); return; }

  busy = true;
  const dir = IDS.indexOf(id) > IDS.indexOf(current) ? 1 : -1;
  const opts = { duration: 440, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' };

  curtain.style.display = 'grid';
  const cover = curtain.animate([
    { clipPath: dir > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' },
    { clipPath: 'inset(0 0 0 0)' }
  ], opts);
  await cover.finished;

  swapPage(id);

  const reveal = curtain.animate([
    { clipPath: 'inset(0 0 0 0)' },
    { clipPath: dir > 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' }
  ], { ...opts, delay: 120 });
  await reveal.finished;

  cover.cancel(); reveal.cancel();
  curtain.style.display = 'none';
  busy = false;

  if (queued) { const q = queued; queued = null; go(q); }
}

function navigate(id) {
  if (!IDS.includes(id) || id === current) return;
  history.pushState({ id }, '', '#' + id);
  go(id);
}

/* ---------- EVENT ---------- */
document.addEventListener('click', e => {
  const a = e.target.closest('[data-go]');
  if (!a) return;
  e.preventDefault();
  navigate(a.dataset.go);
});

window.addEventListener('popstate', () => go(location.hash.slice(1) || 'beranda'));

document.addEventListener('keydown', e => {
  if (e.target.closest('input, textarea, select, #deck') || e.altKey || e.ctrlKey || e.metaKey) return;
  const i = IDS.indexOf(current);
  if ($('#sheet').classList.contains('open') || e.target.closest('#menuSearch')) return;
  if (e.key === 'ArrowRight' && i < IDS.length - 1) navigate(IDS[i + 1]);
  if (e.key === 'ArrowLeft' && i > 0) navigate(IDS[i - 1]);
});

/* geser kiri/kanan di layar sentuh untuk pindah halaman */
let tx = 0, ty = 0, tTarget = null;
const stage = $('#stage');
stage.addEventListener('touchstart', e => {
  const t = e.touches[0]; tx = t.clientX; ty = t.clientY; tTarget = e.target;
}, { passive: true });
stage.addEventListener('touchend', e => {
  if (!tTarget || tTarget.closest('.hscroll, .swipe-local, iframe')) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - tx, dy = t.clientY - ty;
  if (Math.abs(dx) < 80 || Math.abs(dy) > 50 || Math.abs(dx) < Math.abs(dy) * 2) return;
  const i = IDS.indexOf(current);
  if (dx < 0 && i < IDS.length - 1) navigate(IDS[i + 1]);
  if (dx > 0 && i > 0) navigate(IDS[i - 1]);
}, { passive: true });

/* ---------- INIT ---------- */
setupWhatsApp();
setupHero();
setupMenu();
setupAbout();
setupTestimonials();
setupMap();
updateStatus();
setInterval(updateStatus, 60000);

(function init() {
  const start = location.hash.slice(1);
  const first = IDS.includes(start) ? start : 'beranda';
  $$('.page').forEach(p => p.classList.remove('active'));
  const el = $('#' + first);
  el.classList.add('no-delay');
  current = first;
  swapPage(first);
  history.replaceState({ id: first }, '', '#' + first);
})();
