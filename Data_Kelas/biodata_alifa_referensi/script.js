/* ================= DATA BIODATA ================= */
const DATA = [
  { key: 'nama',      icon: '👩‍🎓', label: 'Nama Lengkap', value: 'Alifa Nabila Meyzahra' },
  { key: 'nim',       icon: '🪪',   label: 'NIM', value: '2603015078' },
  { key: 'kelas',     icon: '🏫',   label: 'Kelas', value: 'Informatika 1B' },
  { key: 'prodi',     icon: '💻',   label: 'Program Studi', value: 'S1 Informatika' },
  { key: 'hobi',      icon: '🏊‍♀️', label: 'Hobi', value: 'Berenang' },
  { key: 'alamat',    icon: '🏡',   label: 'Alamat', value: 'Asrama Yonkav 1' },
  { key: 'hp',        icon: '📱',   label: 'WhatsApp', value: '087763404666', href: 'https://wa.me/6287763404666', external: true },
  { key: 'email',     icon: '💌',   label: 'Email', value: 'alifa.nabilam@student.uhamka.ac.id', href: 'mailto:alifa.nabilam@student.uhamka.ac.id' },
  { key: 'ttl',       icon: '🎂',   label: 'Tempat, Tanggal Lahir', value: 'Jakarta, 09 Mei 2007' },
  { key: 'instagram', icon: '📸',   label: 'Instagram', value: '@lifaazzhra', href: 'https://www.instagram.com/lifaazzhra/', external: true }
];

const opened = new Set();
const $ = (s) => document.querySelector(s);

/* ================= TEKS GOYANG (NYOY NYOY) ================= */
function makeWave(el) {
  const text = el.textContent;
  el.textContent = '';
  el.setAttribute('aria-label', text);
  let i = 0;
  text.split(' ').forEach((word, wi, arr) => {
    const w = document.createElement('span');
    w.className = 'word';
    w.setAttribute('aria-hidden', 'true');
    // pakai Array.from supaya emoji tidak terpotong
    Array.from(word).forEach((ch) => {
      const s = document.createElement('span');
      s.className = 'l';
      s.textContent = ch;
      s.style.setProperty('--i', i++);
      w.appendChild(s);
    });
    el.appendChild(w);
    if (wi < arr.length - 1) { el.appendChild(document.createTextNode(' ')); i++; }
  });
}
document.querySelectorAll('[data-wave]').forEach(makeWave);

/* ================= EFEK KETIK ================= */
const phrases = [
  'Mahasiswi S1 Informatika 💻',
  'Suka Berenang 🏊‍♀️',
  'Kelas Informatika 1B 🎀',
  'Calon Programmer Cantik ✨'
];
let pi = 0, ci = 0, deleting = false;
function typeLoop() {
  const full = phrases[pi];
  const chars = Array.from(full);
  $('#typed').textContent = chars.slice(0, ci).join('');
  if (!deleting && ci < chars.length) { ci++; setTimeout(typeLoop, 90); }
  else if (!deleting) { deleting = true; setTimeout(typeLoop, 1400); }
  else if (ci > 0) { ci--; setTimeout(typeLoop, 45); }
  else { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(typeLoop, 300); }
}
typeLoop();

/* ================= LATAR MELAYANG ================= */
const floaters = ['💖', '🌸', '✨', '🎀', '💗', '🫧', '🦋', '🌷'];
for (let i = 0; i < 26; i++) {
  const s = document.createElement('span');
  s.className = 'float';
  s.textContent = floaters[i % floaters.length];
  s.style.left = Math.random() * 100 + '%';
  s.style.fontSize = 14 + Math.random() * 26 + 'px';
  s.style.animationDuration = 9 + Math.random() * 12 + 's';
  s.style.animationDelay = -Math.random() * 20 + 's';
  $('#bg').appendChild(s);
}

/* ================= LEDAKAN PARTIKEL ================= */
function burst(x, y, emojis = ['💖', '✨', '🌸', '🎀', '💗'], count = 14) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'particle';
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 60 + Math.random() * 110;
    p.style.left = x + 'px';
    p.style.top = y + 'px';
    p.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    p.style.setProperty('--dy', Math.sin(angle) * dist - 30 + 'px');
    p.style.setProperty('--rot', Math.random() * 360 - 180 + 'deg');
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 950);
  }
}

// klik di mana saja = hati kecil
document.addEventListener('click', (e) => burst(e.clientX, e.clientY, ['💗', '✨'], 5));

/* ================= JEJAK KILAU KURSOR ================= */
let lastSpark = 0;
function sparkAt(x, y) {
  const now = Date.now();
  if (now - lastSpark < 60) return;
  lastSpark = now;
  const s = document.createElement('span');
  s.className = 'spark';
  s.textContent = ['✨', '💫', '🌸', '💖'][Math.floor(Math.random() * 4)];
  s.style.left = x - 8 + 'px';
  s.style.top = y - 8 + 'px';
  s.style.fontSize = 10 + Math.random() * 14 + 'px';
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 800);
}
document.addEventListener('mousemove', (e) => sparkAt(e.clientX, e.clientY));
document.addEventListener('touchmove', (e) => {
  const t = e.touches[0];
  if (t) sparkAt(t.clientX, t.clientY);
}, { passive: true });

/* ================= FOTO INTERAKTIF ================= */
const frame = $('#photoFrame');
const bubble = $('#bubble');
const msgs = [
  'Halo! 💕', 'Hihi geli ih 🙈', 'Kamu manis banget! ✨',
  'Semangat kuliahnya! 💪', 'Yuk renang! 🏊‍♀️', 'Aku Alifa 🎀', 'Jangan lupa senyum 😊'
];
let mi = 0;

frame.addEventListener('click', (e) => {
  e.stopPropagation();
  frame.classList.remove('jelly');
  void frame.offsetWidth;            // restart animasi
  frame.classList.add('jelly');
  mi = (mi + 1) % msgs.length;
  bubble.textContent = msgs[mi];
  bubble.classList.add('pop');
  setTimeout(() => bubble.classList.remove('pop'), 250);
  burst(e.clientX, e.clientY, ['💖', '🎀', '🌸', '✨', '💗'], 18);
});

// efek miring 3D mengikuti kursor
const wrap = $('#photoWrap');
wrap.addEventListener('mousemove', (e) => {
  const r = frame.getBoundingClientRect();
  const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
  const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
  frame.style.transform = `perspective(600px) rotateY(${dx * 22}deg) rotateX(${-dy * 22}deg) scale(1.04)`;
});
wrap.addEventListener('mouseleave', () => { frame.style.transform = ''; });

/* ================= KARTU BIODATA ================= */
const cardsEl = $('#cards');

DATA.forEach((d, n) => {
  const card = document.createElement('div');
  card.className = 'card';
  card.style.setProperty('--n', n);
  card.dataset.key = d.key;
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', 'Buka ' + d.label);

  card.innerHTML = `
    <div class="inner">
      <div class="face front">
        <span class="ic">${d.icon}</span>
        <span class="lb">${d.label}</span>
        <span class="hint">klik aku! 👆</span>
      </div>
      <div class="face back">
        <span class="lb">${d.label}</span>
        <span class="val"></span>
        <span class="hint">${d.href ? 'klik tautannya ↗' : 'yeay, ketemu! ♡'}</span>
      </div>
    </div>`;
  const cardValue = card.querySelector('.val');
  if (d.href) {
    const link = document.createElement('a');
    link.href = d.href;
    link.textContent = d.value;
    if (d.external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    link.addEventListener('click', (event) => event.stopPropagation());
    cardValue.appendChild(link);
  } else {
    cardValue.textContent = d.value;
  }

  card.addEventListener('click', (e) => { e.stopPropagation(); toggleCard(d, card, e.clientX, e.clientY); });
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const r = card.getBoundingClientRect();
      toggleCard(d, card, r.left + r.width / 2, r.top + r.height / 2);
    }
  });
  cardsEl.appendChild(card);
});

function toggleCard(d, card, x, y) {
  if (opened.has(d.key)) {
    opened.delete(d.key);
    card.classList.remove('open');
    burst(x, y, ['🫧'], 4);
  } else {
    opened.add(d.key);
    card.classList.add('open');
    const emo = d.key === 'hobi' ? ['🌊', '🫧', '🐠', '💦'] : undefined;
    burst(x, y, emo);
    if (opened.size === DATA.length) celebrate();
  }
  renderResult(opened.has(d.key) ? d.key : null);
}

function celebrate() {
  const w = window.innerWidth, h = window.innerHeight;
  for (let i = 0; i < 6; i++) {
    setTimeout(() => burst(Math.random() * w, h * (0.2 + Math.random() * 0.4),
      ['🎉', '💖', '🌸', '🎀', '✨', '🦋'], 16), i * 180);
  }
  bubble.textContent = 'Yeay, semua terbuka! 🎉';
}

/* ================= HASIL BIODATA ================= */
function renderResult(newKey) {
  const list = $('#resultList');
  list.innerHTML = '';

  DATA.filter((d) => opened.has(d.key)).forEach((d) => {
    const li = document.createElement('li');
    if (d.key === newKey) li.className = 'new';

    const ic = document.createElement('span');
    ic.className = 'ic';
    ic.textContent = d.icon;

    const box = document.createElement('div');
    const lb = document.createElement('div');
    lb.className = 'lb';
    lb.textContent = d.label;
    const val = document.createElement('div');
    val.className = 'val';
    if (d.href) {
      const a = document.createElement('a');
      a.href = d.href;
      a.textContent = d.value;
      if (d.external) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      val.appendChild(a);
    } else {
      val.textContent = d.value;
    }
    box.append(lb, val);
    li.append(ic, box);
    list.appendChild(li);
  });

  // judul kartu: nama muncul kalau sudah dibuka
  $('#idName').textContent = opened.has('nama') ? DATA[0].value : 'Biodata Mahasiswa';

  const count = opened.size;
  $('#emptyMsg').classList.toggle('hide', count > 0);
  $('#fill').style.width = (count / DATA.length) * 100 + '%';
  $('#counter').textContent = `${count} / ${DATA.length} terbuka`;
}

/* ================= TOMBOL ================= */
$('#openAll').addEventListener('click', (e) => {
  e.stopPropagation();
  document.querySelectorAll('.card').forEach((card, i) => {
    const d = DATA[i];
    if (opened.has(d.key)) return;
    setTimeout(() => {
      opened.add(d.key);
      card.classList.add('open');
      const r = card.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, undefined, 6);
      renderResult(d.key);
      if (opened.size === DATA.length) celebrate();
    }, i * 220);
  });
});

$('#resetBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  opened.clear();
  document.querySelectorAll('.card').forEach((c) => c.classList.remove('open'));
  renderResult(null);
  burst(e.clientX, e.clientY, ['🫧', '💦'], 8);
});

$('#copyBtn').addEventListener('click', async (e) => {
  e.stopPropagation();
  const btn = e.currentTarget;
  const lines = DATA.filter((d) => opened.has(d.key)).map((d) => `${d.label}: ${d.value}`);
  if (!lines.length) { btn.textContent = 'Buka kartunya dulu ya 🙈'; setTimeout(() => (btn.textContent = '📋 Salin Biodata'), 1600); return; }
  const text = 'BIODATA\n' + lines.join('\n');
  try {
    await navigator.clipboard.writeText(text);
  } catch (err) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  btn.textContent = 'Tersalin! 💖';
  burst(e.clientX, e.clientY, ['💖', '✨'], 10);
  setTimeout(() => (btn.textContent = '📋 Salin Biodata'), 1600);
});

/* ================= GANTI TEMA ================= */
const themes = [
  { p1: '#ff7eb6', p2: '#ffd3e6', p3: '#c8a2ff', bg1: '#fff0f7', bg2: '#f3e5ff', ink: '#6b2a55' }, // pink
  { p1: '#b57bff', p2: '#e6d5ff', p3: '#ff9ed2', bg1: '#f6f0ff', bg2: '#ffe9f4', ink: '#4b2a7a' }, // lavender
  { p1: '#3fcfb4', p2: '#c9f5ea', p3: '#7fb8ff', bg1: '#eafff8', bg2: '#e6f1ff', ink: '#1f5a55' }, // mint
  { p1: '#ff9a5c', p2: '#ffe0cc', p3: '#ff7eb6', bg1: '#fff4ec', bg2: '#ffe8f1', ink: '#7a3a22' }  // peach
];
let ti = 0;
$('#themeBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  ti = (ti + 1) % themes.length;
  const t = themes[ti];
  const root = document.documentElement.style;
  Object.entries(t).forEach(([k, v]) => root.setProperty('--' + k, v));
  burst(e.clientX, e.clientY, ['🎨', '✨', '💖'], 10);
});

renderResult(null);
