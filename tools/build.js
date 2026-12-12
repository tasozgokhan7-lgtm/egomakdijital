// Statik siteyi üretir:  node tools/build.js
const fs = require('fs');
const path = require('path');
const apps = require('./apps');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://www.egomakdijital.com';
const BRAND = 'Egomak Dijital';
const DEV = 'Ahmet Gökhan Taşöz';
const MAIL = 'dilgoktas@gmail.com';
const APPSTORE_DEV = 'https://apps.apple.com/in/developer/ahmet-gokhan-tasoz/id1845695795';
const UPDATED = ['30 Kasım 2026', 'November 30, 2026'];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const mail = (subject) => `mailto:${MAIL}${subject ? '?subject=' + encodeURIComponent(subject) : ''}`;

// ---------- Pixel art ----------
const PAL = {
  k: '#0b0b17', w: '#f4f4ff', g: '#4ade80', G: '#16a34a', o: '#fb923c', O: '#c2410c',
  t: '#5eead4', T: '#0d9488', p: '#f472b6', P: '#be185d', y: '#facc15', Y: '#a16207',
  v: '#a78bfa', V: '#6d28d9', b: '#38bdf8', s: '#fcd9b6', n: '#475569', r: '#e11d2e', d: '#7f1d1d',
};
const SPRITES = {
  ball: ['....kkkk....', '..kkwwwwkk..', '.kwwwkkwwwk.', '.kwwkkkkwwk.', 'kwwwwkkwwwwk', 'kkkwwwwwwkkk', 'kkwwwwwwwwkk', 'kwwwwwwwwwwk', '.kwkkwwkkwk.', '.kkkkwwkkkk.', '..kkwwwwkk..', '....kkkk....'],
  paw: ['............', '...oo..oo...', '..oooooooo..', '..oo.oo.oo..', 'oo........oo', 'ooo.oooo.ooo', 'oo.oooooo.oo', '..oooooooo..', '.oooooooooo.', '.oooooooooo.', '..ooo..ooo..', '............'],
  moon: ['............', '....tttt..w.', '..tttt......', '.tttt.......', '.ttt.....w..', 'tttt........', 'tttt........', 'ttttt.......', '.ttttt....tt', '.ttttttttttt', '..tttttttt..', '....tttt....'],
  nail: ['....pppp....', '...pppppp...', '..ppwwpppp..', '..pwwppppp..', '..pwpppppp..', '..pppppppp..', '..pppppppp..', '..PPPPPPPP..', '..ssssssss..', '..ssssssss..', '..ssssssss..', '..ssssssss..'],
  scissors: ['ww........ww', '.ww......ww.', '..ww....ww..', '...ww..ww...', '....wwww....', '.....yy.....', '....wwww....', '..yyy..yyy..', '.y..y..y..y.', '.y..y..y..y.', '.y..y..y..y.', '..yy....yy..'],
  star: ['.....vv.....', '.....vv.....', '....vvvv....', '....vwwv....', 'vvvvwwvvvvvv', '.vvvvvvvvvv.', '..vvvvvvvv..', '...vvvvvv...', '...vvvvvv...', '..vvvv.vvv..', '..vv....vv..', '.vv......vv.'],
  flag: ['rrrrrrrrrrrr', 'rrwwwrrrrrrr', 'rwrrrrwrrrrr', 'wrrrrrwwrrrr', 'wrrrrrrwrrrr', 'wrrrrrwwrrrr', 'rwrrrrwrrrrr', 'rrwwwrrrrrrr', 'rrrrrrrrrrrr'],
  invader: ['..g.....g..', '...g...g...', '..ggggggg..', '.gg.ggg.gg.', 'ggggggggggg', 'g.ggggggg.g', 'g.g.....g.g', '...gg.gg...'],
  mail: ['wwwwwwwwwwww', 'wvwwwwwwwwvw', 'wwvwwwwwwvww', 'wwwvwwwwvwww', 'wwwwvwwvwwww', 'wwwwwvvwwwww', 'wwwwwwwwwwww', 'wwwwwwwwwwww'],
  heart: ['.pp...pp.', 'pwpp.pppp', 'pppppppPp', 'pppppppPp', '.pppppPp.', '..pppPp..', '...pPp...', '....p....'],
  // geliştirici karakteri: masada dizüstü bilgisayar
  dev: [
    '..........VVVVVVVV..............',
    '.........VVVVVVVVVV.............',
    '.........VssssssssV.............',
    '.........VskksskksV.............',
    '.........ssssssssss.............',
    '..........sssOOsss..............',
    '...........ssssss......nnnnnnnn.',
    '........vvvvvvvvvvvv...nbbbbbbn.',
    '.......vvvvvvvvvvvvvv..nbggbbbn.',
    '......vvvvvvvvvvvvvvvv.nbbbbbbn.',
    '......vvv.vvvvvvvv.vvv.nbgggbbn.',
    '......vvv.vvvvvvvv.sssnnbbbbbbn.',
    '......sss.vvvvvvvv...nnnnnnnnnn.',
    'YYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY',
    'yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy',
    '..YY........................YY..',
    '..YY........................YY..',
    '..YY........................YY..',
  ],
};
function sprite(name, cls = '') {
  const rows = SPRITES[name];
  const w = Math.max(...rows.map((r) => r.length));
  let rects = '';
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length;) {
      const c = row[x];
      let n = 1;
      while (row[x + n] === c) n++;
      if (c !== '.') rects += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${PAL[c]}"/>`;
      x += n;
    }
  });
  return `<svg class="px ${cls}" viewBox="0 0 ${w} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`;
}

// ---------- Ortak ----------
const files = (slug) => fs.readdirSync(path.join(ROOT, 'assets/apps', slug)).sort();
const icon = (a) => `/assets/apps/${a.slug}/${files(a.slug).find((f) => f.startsWith('icon.'))}`;
const shots = (a) => files(a.slug).filter((f) => f.startsWith('shot')).map((f) => `/assets/apps/${a.slug}/${f}`);
const base = (a) => `/uygulamalar/${a.slug}`;

function layout({ title, desc, url, body, accent }) {
  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  ${url === null ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${SITE}${url}" />`}
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta name="theme-color" content="#0b0b17" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Jersey+15&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/css/style.css" />
  <script defer src="/_vercel/insights/script.js"></script>
</head>
<body${accent ? ` style="--accent:${accent}"` : ''}>
  <header class="header">
    <nav class="wrap nav">
      <a href="/" class="logo">${sprite('invader', 'logo__px')}<span>EGOMAK<b>DİJİTAL</b></span></a>
      <button class="burger" type="button" aria-label="Menü" aria-expanded="false" aria-controls="menu">≡</button>
      <ul class="menu" id="menu">
        <li><a href="/#uygulamalar">Uygulamalar</a></li>
        <li><a href="/#hakkimizda">Hakkımızda</a></li>
        <li><a href="/destek.html">Destek</a></li>
        <li><a href="/yasal.html">Yasal</a></li>
        <li><a href="/#iletisim" class="menu__cta">İletişim</a></li>
      </ul>
    </nav>
  </header>
  <main>
${body}
  </main>
  <footer class="footer">
    <div class="wrap footer__grid">
      <div>
        <a href="/" class="logo">${sprite('invader', 'logo__px')}<span>EGOMAK<b>DİJİTAL</b></span></a>
        <p>iOS ve Android için mobil uygulamalar geliştiriyoruz.</p>
        <p><a href="${mail()}">${MAIL}</a></p>
      </div>
      <div>
        <h4>Uygulamalar</h4>
        <ul>${apps.map((a) => `<li><a href="${base(a)}/">${esc(a.name)}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h4>Yasal & Destek</h4>
        <ul>
          <li><a href="/gizlilik-politikasi.html">Gizlilik Politikası</a></li>
          <li><a href="/aydinlatma-metni.html">KVKK Aydınlatma Metni</a></li>
          <li><a href="/kullanim-kosullari.html">Kullanım Koşulları</a></li>
          <li><a href="/yasal.html">Uygulama Yasal Sayfaları</a></li>
          <li><a href="/destek.html">Destek Merkezi</a></li>
        </ul>
      </div>
    </div>
    <p class="wrap footer__copy">© 2026 ${BRAND} · ${DEV}. Tüm hakları saklıdır.</p>
  </footer>
  <script src="/assets/js/main.js"></script>
</body>
</html>
`;
}

function write(rel, html) {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

const storeButtons = (a) => `<div class="stores">
  ${a.ios ? `<a class="btn" href="${a.ios}" target="_blank" rel="noopener">▶ App Store</a>` : ''}
  ${a.android ? `<a class="btn" href="${a.android}" target="_blank" rel="noopener">▶ Google Play</a>` : ''}
  ${a.website ? `<a class="btn btn--ghost" href="${a.website}" target="_blank" rel="noopener">Web sitesi</a>` : ''}
  ${a.androidNote ? `<span class="chip chip--muted">${a.androidNote}</span>` : ''}
</div>`;

const platforms = (a) => [a.ios && 'ios', a.android && 'android'].filter(Boolean);
const platformChips = (a) => platforms(a).map((p) => `<span class="chip">${p === 'ios' ? 'iOS' : 'Android'}</span>`).join('');


// ---------- Kuva-yi Milliye (yazılı, tek dilli sayfalar) ----------
const KM = { name: 'Kuva-yi Milliye', color: '#f2c14e', dir: '/kuvayimilliye', logo: '/assets/apps/kuvayimilliye/logo.webp' };
const kmCard = `<article class="card" style="--accent:${KM.color}" data-platforms="ios">
  <div class="card__top">
    <img src="${KM.logo}" alt="${KM.name} logosu" width="72" height="72" loading="lazy" />
    ${sprite('flag', 'card__sprite')}
  </div>
  <p class="card__cat">Tarihî Hikâye Oyunu</p>
  <h3><a href="${KM.dir}/destek">${KM.name}</a></h3>
  <p class="card__text">Çanakkale’den Cumhuriyet’e uzanan, kararları senin verdiğin tarihî bir hikâye oyunu.</p>
  <div class="chips"><span class="chip">iOS</span><span class="chip chip--muted">Yakında</span></div>
  <div class="card__links">
    <a href="${KM.dir}/destek">Destek</a>
    <a href="${KM.dir}/gizlilik">Gizlilik</a>
    <a href="${KM.dir}/hesap-silme">Hesap silme</a>
  </div>
</article>`;

function kmPage(leaf, slug, title, desc, bodyHtml) {
  write(`kuvayimilliye/${slug}.html`, layout({
    title: `${title} | ${KM.name} | ${BRAND}`,
    desc,
    url: `${KM.dir}/${slug}`,
    accent: KM.color,
    body: `<div class="wrap page">
      <p class="crumbs"><a href="/">Ana sayfa</a> / ${KM.name} / ${leaf}</p>
      <div class="km-head">
        <img src="${KM.logo}" alt="${KM.name} logosu" width="96" height="96" />
        <div><p class="eyebrow">KUVA-Yİ MİLLİYE · iOS</p><h1>${title}</h1></div>
      </div>
      <article class="prose">
        ${bodyHtml}
      </article>
      <nav class="subnav" aria-label="${KM.name} sayfaları">
        <a href="${KM.dir}/destek">Destek</a>
        <a href="${KM.dir}/gizlilik">Gizlilik Politikası ve KVKK</a>
        <a href="${KM.dir}/hesap-silme">Hesap Silme</a>
      </nav>
    </div>`,
  }));
}
const kmMail = (subject) => `<a href="${mail(subject)}">${MAIL}</a>`;

// ---------- Ana sayfa ----------
const card = (a) => `<article class="card" style="--accent:${a.color}" data-platforms="${platforms(a).join(' ')}">
  <div class="card__top">
    <img src="${icon(a)}" alt="${esc(a.name)} simgesi" width="72" height="72" loading="lazy" />
    ${sprite(a.sprite, 'card__sprite')}
  </div>
  <p class="card__cat">${a.category[0]}</p>
  <h3><a href="${base(a)}/">${esc(a.name)}</a></h3>
  <p class="card__text">${a.tagline}</p>
  <div class="chips">${platformChips(a)}</div>
  <div class="card__links">
    <a href="${base(a)}/">İncele →</a>
    <a href="${base(a)}/destek.html">Destek</a>
    <a href="${base(a)}/gizlilik.html">Gizlilik</a>
  </div>
</article>`;

const iosCount = apps.filter((a) => a.ios).length;
const androidCount = apps.filter((a) => a.android).length;

write('index.html', layout({
  title: `${BRAND} | Mobil Uygulama Geliştirme Stüdyosu`,
  desc: `iOS ve Android uygulamaları geliştiriyoruz: ${apps.map((a) => a.name).join(', ')}.`,
  url: '/',
  body: `
  <section class="hero">
    <canvas class="hero__sky" id="sky" aria-hidden="true"></canvas>
    <div class="wrap hero__grid">
      <div>
        <p class="eyebrow">MOBİL UYGULAMA STÜDYOSU<span class="blink">_</span></p>
        <h1>Fikirleri <em>uygulamaya</em> dönüştürüyoruz.</h1>
        <p class="lead">Oyundan bebek takibine, evcil hayvan asistanından yapay zekâ destekli stil analizine: iOS ve Android için kendi uygulamalarımızı tasarlıyor, geliştiriyor ve yayınlıyoruz.</p>
        <div class="stores">
          <a class="btn" href="#uygulamalar">▶ Uygulamaları gör</a>
          <a class="btn btn--ghost" href="#iletisim">Bize yaz</a>
        </div>
        <dl class="stats">
          <div><dt>Uygulama</dt><dd>${apps.length}</dd></div>
          <div><dt>App Store</dt><dd>${iosCount}</dd></div>
          <div><dt>Google Play</dt><dd>${androidCount}</dd></div>
        </dl>
      </div>
      <div class="scene" aria-hidden="true">
        ${apps.map((a, i) => sprite(a.sprite, `scene__item scene__item--${i + 1}`)).join('')}
        ${sprite('dev', 'scene__dev')}
        <div class="scene__ground"></div>
      </div>
    </div>
  </section>

  <section class="section" id="uygulamalar">
    <div class="wrap">
      <p class="eyebrow">// PORTFOLYO</p>
      <h2>Geliştirdiğimiz uygulamalar</h2>
      <p class="lead">Hepsini biz geliştirdik. Her uygulamanın kendi tanıtım, destek ve yasal sayfaları var.</p>
      <div class="filters" role="group" aria-label="Platform filtresi">
        <button type="button" data-filter="all" aria-pressed="true">Tümü</button>
        <button type="button" data-filter="ios" aria-pressed="false">iOS</button>
        <button type="button" data-filter="android" aria-pressed="false">Android</button>
      </div>
      <div class="grid">${apps.map(card).join('\n')}
${kmCard}</div>
      <p class="more"><a href="${APPSTORE_DEV}" target="_blank" rel="noopener">App Store geliştirici sayfamız →</a></p>
    </div>
  </section>

  <section class="section section--alt" id="hakkimizda">
    <div class="wrap">
      <p class="eyebrow">// NE YAPIYORUZ</p>
      <h2>Fikirden mağazaya</h2>
      <p class="lead">${BRAND}, ${DEV} tarafından yürütülen bir mobil uygulama stüdyosudur.</p>
      <div class="grid grid--3">
        <div class="box">${sprite('invader', 'box__px')}<h3>iOS & Android</h3><p>Telefonda hızlı, sade ve anlaşılır mobil deneyimler geliştiriyoruz.</p></div>
        <div class="box">${sprite('star', 'box__px')}<h3>Yapay zekâ özellikleri</h3><p>Fotoğraf dönüştürme, stil analizi, tasarım fikirleri ve asistan özellikleri.</p></div>
        <div class="box">${sprite('heart', 'box__px')}<h3>Yayın & destek</h3><p>Uygulamaları mağazalarda yayınlıyor, güncelliyor ve kullanıcılarına destek veriyoruz.</p></div>
      </div>
    </div>
  </section>

  <section class="section" id="iletisim">
    <div class="wrap">
      <div class="contact">
        ${sprite('mail', 'contact__px')}
        <h2>İletişim</h2>
        <p>Soru, öneri, destek talebi veya iş birliği için bize e-posta gönderin.</p>
        <a class="btn btn--big" href="${mail()}">${MAIL}</a>
      </div>
    </div>
  </section>`,
}));

// ---------- İki dilli yasal belge ----------
const L = (pair, i) => pair[i];
const ul = (items, i) => `<ul>${items.map((x) => `<li>${L(x, i)}</li>`).join('')}</ul>`;
const sections = (list) => list.map(([h, content], n) => `<h2>${n + 1}. ${h}</h2>${content}`).join('\n');
const contactP = (i) => `<p>${i ? 'Developer' : 'Geliştirici'}: ${DEV} (${BRAND})<br />${i ? 'Email' : 'E-posta'}: <a href="${mail()}">${MAIL}</a></p>`;

function doc({ rel, url, title, desc, accent, crumbs, render }) {
  const lang = (i, code) => `<article class="prose" lang="${code}" data-lang="${code}">
    <h1>${render.title[i]}</h1>
    <p class="updated">${i ? 'Last updated' : 'Son güncelleme'}: ${UPDATED[i]}</p>
    ${render.body(i)}
  </article>`;
  write(rel, layout({
    title, desc, url, accent,
    body: `<div class="wrap page">
      <p class="crumbs">${crumbs}</p>
      <div class="langs" role="group" aria-label="Dil / Language">
        <button type="button" data-setlang="tr" aria-pressed="true">Türkçe</button>
        <button type="button" data-setlang="en" aria-pressed="false">English</button>
      </div>
      ${lang(0, 'tr')}
      ${lang(1, 'en')}
    </div>`,
  }));
}

const rights = (i) => (i
  ? '<p>Depending on applicable law, including Turkish Law No. 6698 (KVKK) and the GDPR, you may ask whether your data is processed; request access, correction or deletion; learn who it was shared with; object to processing; withdraw consent; and claim compensation for unlawful processing. Email us to use these rights. We respond within 30 days. You may also complain to your data protection authority.</p>'
  : '<p>6698 sayılı KVKK’nın 11. maddesi (ve uygulanabildiği ölçüde GDPR) kapsamında; verilerinin işlenip işlenmediğini öğrenme, erişim, düzeltme ve silme isteme, aktarıldığı üçüncü kişileri öğrenme, işlemeye itiraz etme, rızanı geri çekme ve hukuka aykırı işleme nedeniyle zararının giderilmesini talep etme haklarına sahipsin. Başvurularını e-posta ile iletebilirsin; en geç 30 gün içinde yanıtlarız. Kişisel Verileri Koruma Kurulu’na şikâyet hakkın saklıdır.</p>');

// ---------- Uygulama sayfaları ----------
for (const a of apps) {
  const lg = a.legal;
  const crumbs = (leaf) => `<a href="/">Ana sayfa</a> / <a href="${base(a)}/">${esc(a.name)}</a> / ${leaf}`;
  const subnav = `<nav class="subnav" aria-label="${esc(a.name)} sayfaları">
    <a href="${base(a)}/destek.html">Destek</a>
    <a href="${base(a)}/gizlilik.html">Gizlilik Politikası</a>
    <a href="${base(a)}/kullanim-kosullari.html">Kullanım Koşulları</a>
    <a href="${base(a)}/veri-silme.html">${lg.hasAccount ? 'Hesap & Veri Silme' : 'Veri Silme'}</a>
  </nav>`;

  write(`uygulamalar/${a.slug}/index.html`, layout({
    title: `${a.name} — ${a.category[0]} | ${BRAND}`,
    desc: a.tagline,
    url: `${base(a)}/`,
    accent: a.color,
    body: `<div class="wrap page">
      <p class="crumbs"><a href="/">Ana sayfa</a> / <a href="/#uygulamalar">Uygulamalar</a> / ${esc(a.name)}</p>
      <section class="app-hero">
        <img class="app-hero__icon" src="${icon(a)}" alt="${esc(a.name)} simgesi" width="128" height="128" />
        <div>
          <p class="eyebrow">${a.category[0].toLocaleUpperCase('tr')}</p>
          <h1>${esc(a.name)}</h1>
          <p class="lead">${a.tagline}</p>
          ${a.storeNames ? `<p class="small">${a.storeNames}</p>` : ''}
          ${storeButtons(a)}
        </div>
        ${sprite(a.sprite, 'app-hero__sprite')}
      </section>
      ${subnav}
      <h2>Uygulama ne yapar?</h2>
      ${a.intro.map((p) => `<p class="lead lead--wide">${p}</p>`).join('')}
      <div class="shots" tabindex="0" aria-label="Ekran görüntüleri">
        ${shots(a).map((s, i) => `<img src="${s}" alt="${esc(a.name)} ekran görüntüsü ${i + 1}" loading="lazy" />`).join('')}
      </div>
      <h2>Özellikler</h2>
      <div class="grid grid--3">${a.features.map(([h, p]) => `<div class="box"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
      <p class="note">${a.note}</p>
    </div>`,
  }));

  // Destek
  write(`uygulamalar/${a.slug}/destek.html`, layout({
    title: `${a.name} Destek / Support | ${BRAND}`,
    desc: `${a.name} destek sayfası: sık sorulan sorular ve iletişim.`,
    url: `${base(a)}/destek.html`,
    accent: a.color,
    body: `<div class="wrap page">
      <p class="crumbs">${crumbs('Destek')}</p>
      <div class="langs" role="group" aria-label="Dil / Language">
        <button type="button" data-setlang="tr" aria-pressed="true">Türkçe</button>
        <button type="button" data-setlang="en" aria-pressed="false">English</button>
      </div>
      ${[0, 1].map((i) => `<article class="prose" lang="${i ? 'en' : 'tr'}" data-lang="${i ? 'en' : 'tr'}">
        <h1>${esc(a.name)} ${i ? 'Support' : 'Destek'}</h1>
        <p>${i ? 'Need help? Check the questions below or email us.' : 'Yardıma mı ihtiyacın var? Aşağıdaki sorulara bak veya bize yaz.'}</p>
        <p><a class="btn" href="${mail(`${a.name} ${i ? 'Support' : 'Destek'}`)}">✉ ${MAIL}</a></p>
        <p class="small">${i ? 'Please include your device model, operating system version and app version, plus a screenshot if possible. Never send passwords or card details.' : 'Mesajına cihaz modelini, işletim sistemi ve uygulama sürümünü, mümkünse ekran görüntüsünü ekle. Şifre veya kart bilgisi gönderme.'}</p>
        <h2>${i ? 'Frequently asked questions' : 'Sık sorulan sorular'}</h2>
        ${a.faq.map(([q, an]) => `<details><summary>${q[i]}</summary><p>${an[i]}</p></details>`).join('')}
        ${lg.purchases ? `<details><summary>${i ? 'How do I get a refund?' : 'İade nasıl alırım?'}</summary><p>${i ? 'Payments are processed by the app store, so refund requests are handled by Apple or Google under their policies.' : 'Ödemeler uygulama mağazası tarafından işlendiği için iade talepleri Apple veya Google’ın politikalarına göre onlar tarafından değerlendirilir.'}</p></details>` : ''}
        <details><summary>${i ? 'How do I delete my data?' : 'Verilerimi nasıl sildiririm?'}</summary><p><a href="${base(a)}/veri-silme.html${i ? '?lang=en' : ''}">${i ? 'See the data deletion page.' : 'Veri silme sayfasına bak.'}</a></p></details>
      </article>`).join('\n')}
      ${subnav}
    </div>`,
  }));

  // Gizlilik
  doc({
    rel: `uygulamalar/${a.slug}/gizlilik.html`,
    url: `${base(a)}/gizlilik.html`,
    title: `${a.name} Gizlilik Politikası / Privacy Policy`,
    desc: `${a.name} uygulamasının gizlilik politikası.`,
    accent: a.color,
    crumbs: crumbs('Gizlilik Politikası'),
    render: {
      title: [`${esc(a.name)} Gizlilik Politikası`, `${esc(a.name)} Privacy Policy`],
      body: (i) => `<p>${i ? `This policy explains how personal data is handled when you use the ${esc(a.name)} app, developed by ${DEV} (“we”).` : `Bu politika, ${DEV} (“biz”) tarafından geliştirilen ${esc(a.name)} uygulamasını kullanırken kişisel verilerin nasıl işlendiğini açıklar.`}</p>
      ${sections([
        [['Veri sorumlusu ve iletişim', 'Data controller and contact'][i], contactP(i)],
        [['İşlenen veriler', 'Data we process'][i], ul(lg.data, i)],
        [['Kullanım amaçları', 'How we use data'][i], ul(lg.purposes, i)],
        [['Hukuki sebepler ve toplama yöntemi', 'Legal bases and collection'][i], [
          '<p>Veriler, uygulamayı kullanman sırasında elektronik ortamda toplanır. Hizmetin sunulması (sözleşmenin ifası), meşru menfaat, yasal yükümlülükler ve gereken hâllerde açık rızan hukuki sebeplerine dayanılır.</p>',
          '<p>Data is collected electronically while you use the app. We rely on performance of a contract, legitimate interests, legal obligations and, where required, your consent.</p>',
        ][i]],
        [['Üçüncü taraflar ve aktarım', 'Third parties and transfers'][i], `${ul(lg.providers, i)}<p>${i ? 'We do not sell your personal data. We may disclose data to authorities where legally required. Providers may process data on servers outside your country.' : 'Kişisel verilerini satmayız. Yasal zorunluluk hâlinde yetkili kurumlarla paylaşılabilir. Hizmet sağlayıcılar verileri yurt dışındaki sunucularda işleyebilir.'}</p>`],
        ...(lg.purchases ? [[['Satın alımlar', 'Purchases'][i], `<p>${lg.purchases[i]} ${i ? 'We do not receive your card details.' : 'Kart bilgilerin bize iletilmez.'}</p>`]] : []),
        [['Saklama ve güvenlik', 'Retention and security'][i], `<p>${i ? 'We keep data only as long as needed for the purposes above or as required by law, and take reasonable technical and organisational measures to protect it. No method of transmission or storage is completely secure.' : 'Veriler yalnızca yukarıdaki amaçlar için gerekli olduğu veya mevzuatın zorunlu kıldığı süre boyunca saklanır. Korumak için makul teknik ve idari önlemler alırız. Hiçbir aktarım veya saklama yöntemi tamamen güvenli değildir.'}</p>`],
        [['Çocukların gizliliği', 'Children’s privacy'][i], `<p>${lg.children[i]}</p>`],
        [['Hakların ve veri silme', 'Your rights and data deletion'][i], `${rights(i)}<p><a href="${base(a)}/veri-silme.html${i ? '?lang=en' : ''}">${i ? 'How to request deletion' : 'Silme talebi nasıl iletilir?'}</a></p>`],
        [['Değişiklikler', 'Changes'][i], `<p>${i ? 'We may update this policy. The current version is always published on this page.' : 'Bu politikayı güncelleyebiliriz. Güncel sürüm her zaman bu sayfada yayınlanır.'}</p>`],
      ])}`,
    },
  });

  // Kullanım koşulları
  doc({
    rel: `uygulamalar/${a.slug}/kullanim-kosullari.html`,
    url: `${base(a)}/kullanim-kosullari.html`,
    title: `${a.name} Kullanım Koşulları / Terms of Use`,
    desc: `${a.name} uygulamasının kullanım koşulları.`,
    accent: a.color,
    crumbs: crumbs('Kullanım Koşulları'),
    render: {
      title: [`${esc(a.name)} Kullanım Koşulları`, `${esc(a.name)} Terms of Use`],
      body: (i) => sections([
        [['Kabul', 'Acceptance'][i], `<p>${i ? `By using ${esc(a.name)} you accept these terms. If you do not agree, do not use the app. For apps downloaded from the App Store, Apple’s <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">standard EULA</a> also applies. Google Play terms apply to downloads from Google Play.` : `${esc(a.name)} uygulamasını kullanarak bu koşulları kabul edersin. Kabul etmiyorsan uygulamayı kullanma. App Store’dan indirilen uygulamalarda Apple’ın <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">standart EULA</a> metni de geçerlidir. Google Play indirmelerinde Google Play şartları uygulanır.`}</p>`],
        [['Kullanım kuralları', 'Acceptable use'][i], `<p>${i ? 'Use the app only for lawful, personal purposes. Do not attempt to disrupt it, gain unauthorised access, reverse engineer it where prohibited, abuse its services, or upload unlawful content or content you have no right to use.' : 'Uygulamayı yalnızca hukuka uygun ve kişisel amaçlarla kullan. Hizmeti bozmaya, yetkisiz erişim sağlamaya, yasaklandığı ölçüde tersine mühendislik yapmaya veya hizmeti kötüye kullanmaya çalışma. Hukuka aykırı ya da kullanma hakkın olmayan içerik yükleme.'}</p>`],
        ...(lg.ugc ? [[['Topluluk içeriği', 'Community content'][i], `<p>${i ? 'You are responsible for what you share. There is no tolerance for objectionable content or abusive users. Such content may be removed and accounts restricted. You allow us to display the content you share within the service. Report content by email.' : 'Paylaştığın içerikten sen sorumlusun. Uygunsuz içeriğe ve kötüye kullanıma müsamaha gösterilmez; bu içerikler kaldırılabilir ve hesaplar kısıtlanabilir. Paylaştığın içeriğin hizmet içinde gösterilmesine izin verirsin. İçerikleri e-posta ile bildirebilirsin.'}</p>`]] : []),
        ...(lg.purchases ? [[['Satın alımlar', 'Purchases'][i], `<p>${lg.purchases[i]} ${i ? 'Prices are shown on the purchase screen. Refunds are subject to the policies of the store.' : 'Fiyatlar satın alma ekranında gösterilir. İadeler ilgili mağazanın politikalarına tabidir.'}</p>${lg.subscription ? `<p>${i ? 'Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period. The renewal is charged to your store account. Manage or cancel subscriptions in your store account settings; deleting the app does not cancel them.' : 'Abonelikler, mevcut dönemin bitiminden en az 24 saat önce iptal edilmedikçe otomatik yenilenir. Yenileme ücreti mağaza hesabından tahsil edilir. Aboneliği mağaza hesap ayarlarından yönetebilir veya iptal edebilirsin; uygulamayı silmek aboneliği iptal etmez.'}</p>` : ''}`]] : []),
        [['Önemli uyarı', 'Important notice'][i], `<p>${lg.disclaimer[i]}</p>`],
        [['Fikri mülkiyet', 'Intellectual property'][i], `<p>${i ? 'The app, its design, code and brand elements belong to the developer or the respective rights holders. You keep your rights to content you upload and permit us to process it to provide the service.' : 'Uygulama, tasarımı, kodu ve marka unsurları geliştiriciye veya ilgili hak sahiplerine aittir. Yüklediğin içerik üzerindeki hakların sende kalır; hizmeti sunmak için işlenmesine izin verirsin.'}</p>`],
        [['Sorumluluk', 'Liability'][i], `<p>${i ? 'The app is provided “as is”. We do not guarantee uninterrupted or error-free service. To the extent permitted by law, we are not liable for indirect losses. Your mandatory consumer rights are not affected.' : 'Uygulama “olduğu gibi” sunulur. Kesintisiz veya hatasız çalışacağı garanti edilmez. Yasaların izin verdiği ölçüde dolaylı zararlardan sorumluluk kabul edilmez. Tüketici mevzuatından doğan emredici hakların saklıdır.'}</p>`],
        [['Değişiklik ve uygulanacak hukuk', 'Changes and governing law'][i], `<p>${i ? 'We may update the app and these terms. These terms are governed by the laws of the Republic of Türkiye, without limiting mandatory protections in your country.' : 'Uygulamayı ve bu koşulları güncelleyebiliriz. Bu koşullara Türkiye Cumhuriyeti hukuku uygulanır; ülkendeki emredici korumalar saklıdır.'}</p>`],
        [['İletişim', 'Contact'][i], contactP(i)],
      ]),
    },
  });

  // Veri silme
  doc({
    rel: `uygulamalar/${a.slug}/veri-silme.html`,
    url: `${base(a)}/veri-silme.html`,
    title: `${a.name} Hesap ve Veri Silme / Data Deletion`,
    desc: `${a.name} için hesap ve veri silme talebi.`,
    accent: a.color,
    crumbs: crumbs('Veri Silme'),
    render: {
      title: lg.hasAccount
        ? [`${esc(a.name)} Hesap ve Veri Silme`, `${esc(a.name)} Account and Data Deletion`]
        : [`${esc(a.name)} Veri Silme`, `${esc(a.name)} Data Deletion`],
      body: (i) => {
        const subject = i ? `${a.name} - Data deletion request` : `${a.name} - Veri silme talebi`;
        return `<h2>${i ? 'How to request deletion' : 'Silme talebi nasıl iletilir?'}</h2>
        <ol>
          <li>${i ? 'Send an email to' : 'Şu adrese e-posta gönder:'} <a href="${mail(subject)}">${MAIL}</a></li>
          <li>${i ? 'Use the subject' : 'Konu satırı:'} <strong>${esc(subject)}</strong></li>
          <li>${lg.hasAccount
            ? (i ? 'Write from the email address linked to your account, or give your username. Say whether you want your whole account or only certain data deleted.' : 'Hesabına bağlı e-posta adresinden yaz veya kullanıcı adını belirt. Tüm hesabın mı yoksa yalnızca belirli verilerin mi silinmesini istediğini yaz.')
            : (i ? 'Describe what you uploaded and approximately when, and include your store order number if you made a purchase.' : 'Ne yüklediğini ve yaklaşık tarihini yaz; satın alma yaptıysan mağaza sipariş numaranı ekle.')}</li>
        </ol>
        <p>${i ? 'We may ask you to verify your identity. We respond within 30 days.' : 'Kimliğini doğrulamanı isteyebiliriz. Talebine en geç 30 gün içinde yanıt veririz.'}</p>
        <h2>${i ? 'What gets deleted' : 'Neler silinir?'}</h2>
        ${ul(lg.data, i)}
        <p>${i ? 'Records we are legally required to keep, and records held by app stores or other independent third parties under their own policies, may be retained.' : 'Yasal olarak saklamamız gereken kayıtlar ile uygulama mağazaları veya diğer bağımsız üçüncü tarafların kendi politikalarına göre tuttuğu kayıtlar saklanmaya devam edebilir.'}</p>
        ${lg.subscription ? `<p><strong>${i ? 'Deleting your account does not cancel a store subscription. Cancel it in your store account settings.' : 'Hesabı sildirmek mağaza aboneliğini iptal etmez. Aboneliği mağaza hesap ayarlarından iptal et.'}</strong></p>` : ''}`;
      },
    },
  });
}

// ---------- Destek merkezi & yasal merkez ----------
write('destek.html', layout({
  title: `Destek Merkezi | ${BRAND}`,
  desc: 'Uygulamalarımız için destek sayfaları ve iletişim.',
  url: '/destek.html',
  body: `<div class="wrap page">
    <h1>Destek Merkezi <span class="small">/ Support</span></h1>
    <p class="lead">Uygulamanı seç ya da doğrudan <a href="${mail('Destek')}">${MAIL}</a> adresine yaz.</p>
    <div class="grid grid--3">${apps.map((a) => `<a class="box box--link" style="--accent:${a.color}" href="${base(a)}/destek.html">${sprite(a.sprite, 'box__px')}<h3>${esc(a.name)}</h3><p>${a.category[0]} · Destek →</p></a>`).join('')}</div>
  </div>`,
}));

write('yasal.html', layout({
  title: `Yasal Sayfalar | ${BRAND}`,
  desc: 'Uygulamalarımızın gizlilik politikaları, kullanım koşulları ve veri silme sayfaları.',
  url: '/yasal.html',
  body: `<div class="wrap page">
    <h1>Yasal Sayfalar <span class="small">/ Legal</span></h1>
    <p class="lead">Site: <a href="/gizlilik-politikasi.html">Gizlilik Politikası</a> · <a href="/aydinlatma-metni.html">KVKK Aydınlatma Metni</a> · <a href="/kullanim-kosullari.html">Kullanım Koşulları</a></p>
    <div class="grid grid--3">${apps.map((a) => `<div class="box" style="--accent:${a.color}">${sprite(a.sprite, 'box__px')}<h3>${esc(a.name)}</h3>
      <ul class="links">
        <li><a href="${base(a)}/gizlilik.html">Gizlilik Politikası</a></li>
        <li><a href="${base(a)}/kullanim-kosullari.html">Kullanım Koşulları</a></li>
        <li><a href="${base(a)}/veri-silme.html">${a.legal.hasAccount ? 'Hesap & Veri Silme' : 'Veri Silme'}</a></li>
        <li><a href="${base(a)}/destek.html">Destek</a></li>
      </ul></div>`).join('')}
    <div class="box" style="--accent:${KM.color}">${sprite('flag', 'box__px')}<h3>${KM.name}</h3>
      <ul class="links">
        <li><a href="${KM.dir}/gizlilik">Gizlilik Politikası ve KVKK</a></li>
        <li><a href="${KM.dir}/hesap-silme">Hesap Silme</a></li>
        <li><a href="${KM.dir}/destek">Destek</a></li>
      </ul></div></div>
  </div>`,
}));

// ---------- Site yasal metinleri ----------
const siteCrumb = (leaf) => `<a href="/">Ana sayfa</a> / <a href="/yasal.html">Yasal</a> / ${leaf}`;

doc({
  rel: 'gizlilik-politikasi.html', url: '/gizlilik-politikasi.html',
  title: `Gizlilik Politikası / Privacy Policy | ${BRAND}`,
  desc: 'Web sitesi gizlilik politikası.',
  crumbs: siteCrumb('Gizlilik Politikası'),
  render: {
    title: ['Web Sitesi Gizlilik Politikası', 'Website Privacy Policy'],
    body: (i) => `<p>${i ? 'This policy covers this website only. Each app has its own privacy policy on the <a href="/yasal.html">legal page</a>.' : 'Bu politika yalnızca bu web sitesini kapsar. Her uygulamanın ayrı gizlilik politikası <a href="/yasal.html">yasal sayfalar</a> bölümündedir.'}</p>` + sections([
      [['İletişim', 'Contact'][i], contactP(i)],
      [['Topladığımız veriler', 'Data we collect'][i], `<p>${i ? 'The site has no accounts or forms. If you email us, we process your address and the content of your message to reply.' : 'Sitede üyelik veya form yoktur. Bize e-posta gönderirsen yanıtlamak için e-posta adresini ve mesaj içeriğini işleriz.'}</p>`],
      [['Ziyaret istatistikleri', 'Visit statistics'][i], `<p>${i ? 'We use Vercel Web Analytics for aggregate visit statistics. It does not use cookies. The site is hosted by Vercel, which may process technical data such as IP addresses to deliver and secure it. Fonts are loaded from Google Fonts, so your browser connects to Google.' : 'Toplu ziyaret istatistikleri için çerez kullanmayan Vercel Web Analytics kullanılır. Site Vercel üzerinde barındırılır; Vercel siteyi sunmak ve korumak için IP adresi gibi teknik verileri işleyebilir. Yazı tipleri Google Fonts’tan yüklendiği için tarayıcın Google sunucularına bağlanır.'}</p>`],
      [['Çerezler', 'Cookies'][i], `<p>${i ? 'We do not set advertising or tracking cookies on this site.' : 'Bu sitede reklam veya takip çerezi kullanmıyoruz.'}</p>`],
      [['Hakların', 'Your rights'][i], rights(i)],
    ]),
  },
});

doc({
  rel: 'aydinlatma-metni.html', url: '/aydinlatma-metni.html',
  title: `KVKK Aydınlatma Metni | ${BRAND}`,
  desc: '6698 sayılı KVKK kapsamında aydınlatma metni.',
  crumbs: siteCrumb('KVKK Aydınlatma Metni'),
  render: {
    title: ['KVKK Aydınlatma Metni', 'Data Protection Notice (KVKK)'],
    body: (i) => sections([
      [['Veri sorumlusu', 'Data controller'][i], contactP(i)],
      [['İşlenen veriler ve amaçlar', 'Data and purposes'][i], `<p>${i ? 'When you contact us by email: your name (if given), email address and message, to answer enquiries and support requests. Technical data processed by our hosting provider: to deliver and secure the website. App data is described in each app’s privacy policy.' : 'E-posta ile iletişime geçtiğinde: adın (belirtirsen), e-posta adresin ve mesajın; soru ve destek taleplerini yanıtlamak amacıyla işlenir. Barındırma sağlayıcısının işlediği teknik veriler siteyi sunmak ve güvenliğini sağlamak içindir. Uygulama verileri her uygulamanın gizlilik politikasında açıklanır.'}</p>`],
      [['Toplama yöntemi ve hukuki sebep', 'Collection and legal basis'][i], `<p>${i ? 'Data is collected electronically by email and while you browse, based on the legitimate interests of the controller and the establishment or performance of a contract (Article 5 of KVKK).' : 'Veriler e-posta yoluyla ve siteyi ziyaretin sırasında elektronik ortamda; KVKK’nın 5. maddesindeki sözleşmenin kurulması veya ifası ile veri sorumlusunun meşru menfaati hukuki sebeplerine dayanılarak toplanır.'}</p>`],
      [['Aktarım', 'Transfers'][i], `<p>${i ? 'Data is processed through our email, hosting and analytics providers, whose servers may be abroad, and may be disclosed to authorities where legally required.' : 'Veriler, sunucuları yurt dışında bulunabilen e-posta, barındırma ve istatistik hizmet sağlayıcıları aracılığıyla işlenir; yasal zorunluluk hâlinde yetkili kurumlara aktarılabilir.'}</p>`],
      [['Hakların', 'Your rights'][i], rights(i)],
    ]),
  },
});

doc({
  rel: 'kullanim-kosullari.html', url: '/kullanim-kosullari.html',
  title: `Kullanım Koşulları / Terms of Use | ${BRAND}`,
  desc: 'Web sitesi kullanım koşulları.',
  crumbs: siteCrumb('Kullanım Koşulları'),
  render: {
    title: ['Web Sitesi Kullanım Koşulları', 'Website Terms of Use'],
    body: (i) => sections([
      [['Kapsam', 'Scope'][i], `<p>${i ? 'This site presents our apps and provides support and legal information. Each app has separate <a href="/yasal.html">terms of use</a>.' : 'Bu site uygulamalarımızı tanıtır, destek ve yasal bilgi sunar. Her uygulamanın ayrı <a href="/yasal.html">kullanım koşulları</a> vardır.'}</p>`],
      [['Fikri mülkiyet', 'Intellectual property'][i], `<p>${i ? 'Site content, app names and visuals may not be copied without permission. Apple, App Store, Google Play and other third-party marks belong to their owners.' : 'Site içeriği, uygulama adları ve görseller izinsiz kopyalanamaz. Apple, App Store, Google Play ve diğer üçüncü taraf markaları sahiplerine aittir.'}</p>`],
      [['Sorumluluk', 'Liability'][i], `<p>${i ? 'We try to keep information current but do not guarantee it is complete or error-free. We are not responsible for external sites. Features and prices shown in the app stores apply.' : 'Bilgileri güncel tutmaya çalışırız ancak eksiksiz veya hatasız olduğunu garanti etmeyiz. Dış sitelerden sorumlu değiliz. Mağazalarda gösterilen özellik ve fiyatlar geçerlidir.'}</p>`],
      [['İletişim', 'Contact'][i], contactP(i)],
    ]),
  },
});


// ---------- Kuva-yi Milliye sayfaları ----------
kmPage('Destek', 'destek', 'Kuva-yi Milliye Destek', 'Kuva-yi Milliye oyunu için destek, sık sorulan sorular ve iletişim.', `
  <p>Kuva-yi Milliye; Çanakkale’den Cumhuriyet’e uzanan, kararları oyuncunun verdiği tarihî bir hikâye oyunudur. iOS için geliştirilmiştir. İlk sürüm ücretsizdir ve reklam içermez.</p>
  <h2>İletişim</h2>
  <p>Destek, öneri ve hata bildirimleri için bize yaz:</p>
  <p><a class="btn" href="${mail('Kuva-yi Milliye Destek')}">✉ ${MAIL}</a></p>
  <p class="small">Mesajına iPhone modelini, iOS sürümünü ve mümkünse bir ekran görüntüsünü ekle. Şifre gönderme.</p>
  <h2>Sık sorulan sorular</h2>
  <details><summary>Hesap açmak zorunlu mu?</summary><p>Hayır. Oyun girişsiz de oynanabilir.</p></details>
  <details><summary>İlerlemem kaybolur mu?</summary><p>Giriş yaparsan ilerlemen bulutta saklanır; telefonunu değiştirsen bile geri gelir. Girişsiz oynarsan ilerleme yalnızca bu cihazda durur.</p></details>
  <details><summary>Hesabımı nasıl silerim?</summary><p><a href="${KM.dir}/hesap-silme">Hesap silme sayfasındaki</a> adımları izleyebilirsin.</p></details>
  <details><summary>Bir hata buldum, ne yapayım?</summary><p>${kmMail('Kuva-yi Milliye Hata Bildirimi')} adresine hatayı anlatan bir e-posta gönder.</p></details>
  <h2>Yasal</h2>
  <p><a href="${KM.dir}/gizlilik">Gizlilik Politikası ve KVKK Aydınlatma Metni</a></p>
`);

kmPage('Gizlilik', 'gizlilik', 'Gizlilik Politikası ve KVKK Aydınlatma Metni', 'Kuva-yi Milliye oyununun gizlilik politikası ve 6698 sayılı KVKK kapsamında aydınlatma metni.', `
  <p class="updated">Yürürlük tarihi: 12 Aralık 2026</p>
  <p>Bu metin, Kuva-yi Milliye iOS oyununu kullanırken kişisel verilerinin nasıl işlendiğini açıklar. Oyun ücretsizdir ve <strong>reklam içermez</strong>; verilerin satılmaz, takip (tracking) yapılmaz.</p>

  <h2>1. Veri sorumlusu</h2>
  <p>Ahmet Gökhan Taşöz (bireysel geliştirici)<br />E-posta: ${kmMail()}</p>

  <h2>2. Hangi verileri topluyoruz?</h2>
  <p>Veri yalnızca giriş yaparsan veya ilerlemeni bulutta saklamak istersen işlenir:</p>
  <ul>
    <li><strong>E-posta adresi:</strong> e-postayla, Apple ile veya Google ile girişte. Apple ile girişte e-postanı gizlemeyi seçebilirsin.</li>
    <li><strong>Hesap kimliği:</strong> rastgele bir kullanıcı numarası. Girişsiz oynayanlara da anonim bir numara verilir.</li>
    <li><strong>Oyun verileri:</strong> oyun ilerlemen, verdiğin kararlar ve puanların.</li>
  </ul>
  <h2>3. Neleri toplamıyoruz?</h2>
  <p>Konum, rehber, fotoğraf ve reklam kimliği toplanmaz. Reklam ve takip yoktur. Kişisel verilerin üçüncü kişilere satılmaz.</p>

  <h2>4. İşleme amaçları</h2>
  <ul>
    <li>İlerlemeni bulutta saklamak ve cihazlar arasında taşımak,</li>
    <li>Destek taleplerine yanıt vermek.</li>
  </ul>

  <h2>5. Hukuki sebep</h2>
  <p>Verilerin, oyunun sunulması için gerekli olduğundan sözleşmenin ifası ve açık rızan (KVKK madde 5) hukuki sebeplerine dayanılarak işlenir.</p>

  <h2>6. Hizmet sağlayıcılar ve yurt dışına aktarım</h2>
  <ul>
    <li><strong>Supabase:</strong> veritabanı ve kimlik doğrulama hizmeti. Sunucular <strong>Güney Kore’de (Seul)</strong> bulunur.</li>
    <li><strong>Apple ve Google:</strong> yalnızca “Apple ile giriş” ve “Google ile giriş” seçeneklerinde, kendi gizlilik politikalarına göre kimlik doğrulama için kullanılır.</li>
  </ul>
  <p>Bu nedenle bulut kaydını kullandığında verilerin <strong>yurt dışına aktarılır</strong> (KVKK madde 9). Giriş yaparak veya bulut kaydını kullanarak bu aktarıma açık rıza vermiş olursun. Dilediğin zaman hesabını silerek verilerini kaldırabilirsin.</p>

  <h2>7. Saklama süresi</h2>
  <p>Verilerin hesabın silinene kadar saklanır. Hesap silindiğinde bütün verilerin kalıcı olarak silinir. <a href="${KM.dir}/hesap-silme">Hesap silme adımları</a></p>

  <h2>8. Haklarınız (KVKK madde 11)</h2>
  <p>Kişisel verilerinin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini isteme, silinmesini veya yok edilmesini isteme, bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme, otomatik sistemlerle analiz edilmesi sonucu aleyhine bir sonuca itiraz etme ve kanuna aykırı işleme nedeniyle zararının giderilmesini talep etme haklarına sahipsin.</p>
  <p>Başvuruların için ${kmMail('KVKK Başvurusu')} adresine yazabilirsin. Başvurularına en geç 30 gün içinde yanıt veririz.</p>

  <h2>9. Çocuklar</h2>
  <p>Oyun 13 yaşın altındaki çocuklara yönelik değildir. Bilerek 13 yaş altındaki çocuklardan kişisel veri toplamayız.</p>

  <h2>10. Değişiklikler</h2>
  <p>Bu metni zaman zaman güncelleyebiliriz. Oyuna ileride Apple üzerinden uygulama içi satın alma eklenebilir; eklendiğinde bu metin buna göre güncellenir. Güncel sürüm her zaman bu sayfada yayınlanır.</p>
`);

kmPage('Hesap Silme', 'hesap-silme', 'Hesap Silme', 'Kuva-yi Milliye hesabını ve verilerini nasıl sileceğini öğren.', `
  <h2>Uygulama içinden sil</h2>
  <ol>
    <li>Ana menüyü aç.</li>
    <li><strong>AYARLAR</strong> bölümüne gir.</li>
    <li><strong>HESABI SİL</strong> seçeneğine dokun.</li>
    <li>Açılan uyarıyı onayla.</li>
  </ol>
  <p>Hesabın, bulut kayıtların ve verdiğin kararlar <strong>hemen ve kalıcı olarak</strong> silinir. Bu işlem <strong>geri alınamaz</strong>.</p>

  <h2>Uygulamaya erişemiyorsan</h2>
  <p>Hesabına bağlı e-posta adresinden ${kmMail('Hesap silme talebi')} adresine <strong>“Hesap silme talebi”</strong> konulu bir e-posta gönder. Talebin en geç <strong>30 gün</strong> içinde yerine getirilir.</p>
  <p><a class="btn" href="${mail('Hesap silme talebi')}">✉ Silme talebi gönder</a></p>

  <h2>Girişsiz oynayanlar</h2>
  <p>Girişsiz oynadıysan verilerin yalnızca kendi cihazında ve anonim numaranda durur. Uygulamayı silmen yeterlidir.</p>

  <p class="small">Daha fazla bilgi için <a href="${KM.dir}/gizlilik">Gizlilik Politikası</a> sayfasına bak.</p>
`);

// ---------- 404, favicon, sitemap ----------
write('404.html', layout({
  title: `Sayfa bulunamadı | ${BRAND}`, desc: 'Sayfa bulunamadı.', url: null,
  body: `<div class="wrap page center">${sprite('invader', 'big-px')}<h1>404 — Oyun bitti</h1><p class="lead">Aradığın sayfa taşınmış veya hiç var olmamış.</p><p><a class="btn" href="/">▶ Yeniden başla</a></p></div>`,
}));

write('favicon.svg', sprite('invader').replace('class="px "', '').replace('viewBox="0 0 11 8"', 'viewBox="-1 -2.5 13 13"').replace('<rect', '<rect x="-1" y="-2.5" width="13" height="13" fill="#0b0b17"/><rect'));

const urls = ['/', '/destek.html', '/yasal.html', '/gizlilik-politikasi.html', '/aydinlatma-metni.html', '/kullanim-kosullari.html',
  `${KM.dir}/destek`, `${KM.dir}/gizlilik`, `${KM.dir}/hesap-silme`,
  ...apps.flatMap((a) => ['/', '/destek.html', '/gizlilik.html', '/kullanim-kosullari.html', '/veri-silme.html'].map((p) => base(a) + p))];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>2026-12-12</lastmod></url>`).join('\n')}
</urlset>
`);

console.log(`${urls.length + 1} sayfa üretildi.`);
