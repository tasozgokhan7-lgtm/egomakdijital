document.documentElement.classList.add('js');

// Mobil menü
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
}
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

// Platform filtresi
const filterButtons = document.querySelectorAll('[data-filter]');
filterButtons.forEach((btn) => btn.addEventListener('click', () => {
  filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  const f = btn.dataset.filter;
  document.querySelectorAll('.card').forEach((card) => {
    card.hidden = f !== 'all' && !card.dataset.platforms.split(' ').includes(f);
  });
}));

// Yasal sayfalarda dil seçimi (?lang=en ile doğrudan İngilizce açılır)
const docs = document.querySelectorAll('[data-lang]');
const langButtons = document.querySelectorAll('[data-setlang]');
function setLang(lang) {
  docs.forEach((d) => { d.hidden = d.dataset.lang !== lang; });
  langButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setlang === lang)));
  document.documentElement.lang = lang;
}
if (docs.length) {
  setLang(new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'tr');
  langButtons.forEach((b) => b.addEventListener('click', () => {
    setLang(b.dataset.setlang);
    history.replaceState(null, '', b.dataset.setlang === 'en' ? '?lang=en' : location.pathname);
  }));
}

// Piksel yıldızlı gökyüzü
const sky = document.getElementById('sky');
if (sky) {
  const ctx = sky.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stars = [];
  const resize = () => {
    sky.width = Math.ceil(sky.clientWidth / 4);
    sky.height = Math.ceil(sky.clientHeight / 4);
    stars = Array.from({ length: Math.round((sky.width * sky.height) / 700) }, () => ({
      x: Math.floor(Math.random() * sky.width),
      y: Math.floor(Math.random() * sky.height),
      phase: Math.random() * Math.PI * 2,
      color: ['#e8e8f6', '#a78bfa', '#4ade80', '#38bdf8'][Math.floor(Math.random() * 4)],
    }));
    draw(0);
  };
  const draw = (t) => {
    ctx.clearRect(0, 0, sky.width, sky.height);
    for (const s of stars) {
      ctx.globalAlpha = 0.2 + 0.5 * Math.abs(Math.sin(s.phase + t / 900));
      ctx.fillStyle = s.color;
      ctx.fillRect(s.x, s.y, 1, 1);
    }
  };
  resize();
  addEventListener('resize', resize);
  if (!still) setInterval(() => draw(performance.now()), 160);
}
