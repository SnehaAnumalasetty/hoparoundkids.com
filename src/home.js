// The hoparoundkids.com home page, built from the approved board (drafts/home-hero, 9 Dec 2026).
// build.js calls this and writes index.html. Words, colours and icons come from the app.
// Seasonal: the holiday chip and the three holiday pins (hol: 1) come off after the holidays.
// Before launch: refresh the 900+ / 16 counts and the city list from the app's data.

const ICON = {
  pin: '<path d="M12 21.5s7.5-6.6 7.5-11.8a7.5 7.5 0 1 0-15 0c0 5.2 7.5 11.8 7.5 11.8z"/><circle cx="12" cy="9.7" r="2.6"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  sliders: '<path d="M3 6h11M19.5 6H21M3 12h4M12.5 12H21M3 18h11M19.5 18H21"/><circle cx="16.8" cy="6" r="2.3"/><circle cx="9.8" cy="12" r="2.3"/><circle cx="16.8" cy="18" r="2.3"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M16.3 7.7l-2.1 6.5-6.5 2.1 2.1-6.5z"/>',
  map: '<path d="M3.5 6.2 9 4l6 2.2L20.5 4v13.8L15 20l-6-2.2-5.5 2.2Z"/><path d="M9 4v13.8M15 6.2V20"/>',
  check: '<path d="m7.2 12.3 3.3 3.3 6.3-6.9"/>',
  cal: '<rect x="3" y="4.5" width="18" height="16.5" rx="2"/><path d="M8 2.5v4M16 2.5v4M3 10h18"/>',
  kid: '<circle cx="12" cy="5.2" r="2.4"/><path d="M12 9v6M12 15l-3 5.6M12 15l3 5.6M6.8 9.4 12 10.4l5.2-1"/>',
  ticket: '<path d="M3.6 9.4V7.6a2 2 0 0 1 2-2h12.8a2 2 0 0 1 2 2v1.8a2.6 2.6 0 0 0 0 5.2v1.8a2 2 0 0 1-2 2H5.6a2 2 0 0 1-2-2v-1.8a2.6 2.6 0 0 0 0-5.2Z"/><path d="M12.2 8.2v1.4M12.2 11.4v1.4M12.2 14.6v1.4"/>',
  calplus: '<path d="M12.5 21H5a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V12"/><path d="M8 2.5v4M16 2.5v4M3 10h18"/><path d="M18.5 15v6M15.5 18h6"/>',
};
const icon = (n, size, color) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="${color}" stroke-width="${(33.6 / size).toFixed(3)}" stroke-linecap="round" stroke-linejoin="round">${ICON[n]}</g></svg>`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const FEAT = [
  ['kid', 'For kids 0 to 12', 'Pick your kids’ ages and see what suits them.'],
  ['pin', 'Near you', 'Choose the cities near you.'],
  ['sliders', 'Filters that help', 'Category, price, and indoor or outdoor.'],
  ['ticket', 'The facts at a glance', 'Times, place and price, with a link to the organiser’s page.'],
  ['map', 'Make a day of it', 'Find other activities nearby.'],
  ['calplus', 'Your Planner', 'Save what you like, with reminders the day before and on the day.'],
];
const COVER = [
  ['check', 'Free to download and use', 'No account, no ads and nothing to pay.'],
  ['cal', 'Holiday fun this season', 'Santa visits, light displays, skating, gingerbread making and more.'],
  ['compass', 'Across Metro Vancouver', 'From Vancouver to Abbotsford, with new activities every week.'],
];
const EMAIL = 'hoparound4kids@gmail.com';
const FAQ = [
  ['Is HopAround free?', 'Yes. HopAround is free to download and free to use. There’s no account, no ads and nothing to pay in the app.'],
  ['What ages is it for?', 'Kids from 0 to 12. Pick your kids’ ages and HopAround shows what suits them.'],
  ['Which cities does it cover?', 'Abbotsford, Burnaby, Coquitlam, Delta, Langley, Maple Ridge, New Westminster, North Vancouver, Pitt Meadows, Port Coquitlam, Port Moody, Richmond, Surrey, Vancouver, West Vancouver and White Rock. More cities are on the way.'],
  ['Do I need an account?', 'No. There’s no sign-up and no account. The ages and places you pick stay on your phone.'],
  ['Can I book or pay in the app?', 'No. Every activity links to the organiser’s page, where you register or buy tickets. HopAround doesn’t take bookings or payments.'],
  ['What if an activity’s details change?', 'Dates, times and prices can change, so please check with the organiser before you go. Spotted a mistake? Tap “Report a problem” at the end of the activity page.'],
  ['How do reminders work?', 'Save an activity to your Planner and turn reminders on. Your iPhone reminds you the day before and on the day.'],
  ['Is there an Android app?', 'Coming soon on Android. HopAround is on iPhone now.'],
  ['Can I suggest a city or an activity?', `Yes, please. Email us at <a href="mailto:${EMAIL}">${EMAIL}</a>.`],
];
const STORE = 'https://apps.apple.com/ca/app/id6840119953';

const fi = ([n, t, d]) => `<div class="fi"><div class="tile">${icon(n, 22, '#6E3E78')}</div><b>${esc(t)}</b><p>${esc(d)}</p></div>`;

const CSS = `
@font-face{font-family:Mulish;font-weight:400;font-display:swap;src:url(/fonts/Mulish_400Regular.ttf) format("truetype")}
@font-face{font-family:Mulish;font-weight:500 600;font-display:swap;src:url(/fonts/Mulish_600SemiBold.ttf) format("truetype")}
@font-face{font-family:Mulish;font-weight:700;font-display:swap;src:url(/fonts/Mulish_700Bold.ttf) format("truetype")}
@font-face{font-family:Fredoka;font-weight:600;font-display:swap;src:url(/fonts/Fredoka_600SemiBold.ttf) format("truetype")}
:root{--page:#FFFFFF;--fg:#231E28;--fg2:#635B66;--edge:#F2EFF1;--edge2:#DAD3D8;--act:#8A4E96;--act-text:#6E3E78;--act-soft:#F2E3F2;
  --ink:35,30,40;--ease:cubic-bezier(.2,.8,.2,1);--sans:Mulish,-apple-system,"Segoe UI",Roboto,sans-serif;color-scheme:light;
  /* Laptop spacing and activity card, her values (8 Dec 2026) */
  --h-top:35px;--logo-gap:45px;--h-size:50px;--h-tg:20px;--tg-stat:22px;--tg-get:28px;--get-fine:12px;--col-gap:80px;--map-fr:1.25fr;
  --h-side:50px;--h-bot:60px;--c-img:40px;--c-imgr:8px;--c-t:12px;--c-tt:4px;--c-time:12px;--c-gap:10px;--c-pad:8px;--c-r:8px;--c-w:230px}
*{box-sizing:border-box;min-width:0}
html,body{margin:0;background:var(--page);color:var(--fg);font-family:var(--sans)}
body{overflow-x:clip}
a{color:var(--act-text);font-weight:600}
a:focus-visible,button:focus-visible,summary:focus-visible{outline:2px solid var(--act);outline-offset:2px}
.page{container-type:inline-size;width:100%}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

/* hero */
.hero{position:relative;overflow:hidden;background:var(--page);border-bottom:1px solid var(--edge);padding:20px 24px 28px}
.brand{position:relative;z-index:1;display:inline-flex;align-items:center;gap:8px;color:var(--act-text);text-decoration:none}
.brand svg{width:40px;height:40px}
.brand span{font-family:Fredoka,var(--sans);font-weight:600;font-size:24px}
.in{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:32px;align-items:start;max-width:1100px;margin:0 auto}
.copy{padding:0 0 24px}
.copy h1{font-weight:700;font-size:clamp(32px,5cqi,52px);line-height:1.05;letter-spacing:-.015em;margin:0 0 14px;text-wrap:balance}
.copy h1 .hl{background:linear-gradient(transparent 68%,rgba(138,78,150,.22) 68%,rgba(138,78,150,.22) 92%,transparent 92%)}
.copy .tg{font-size:17px;line-height:1.45;font-weight:500;color:var(--fg);margin:0 0 24px;text-wrap:pretty}
.copy .tg .t1{display:block}
.stats{list-style:none;display:flex;padding:0;margin:0 0 26px}
.stats li{display:flex;flex-direction:column;padding:0 22px;border-left:1px solid var(--edge2)}
.stats li:first-child{padding-left:0;border-left:0}
.stats b{font-size:24px;line-height:1.1;font-weight:700;color:var(--act-text);letter-spacing:-.01em}
.stats span{font-size:13px;line-height:1.4;color:var(--fg2);margin-top:2px}
.get{display:flex;flex-direction:column;align-items:flex-start}
.badge{display:block;border-radius:9px}
.badge img{height:48px;width:auto;display:block}
.fine{font-size:12px;color:var(--fg2);margin:12px 0 0;opacity:.9}
.mapbox{position:relative}
.scene{position:relative;width:100%;max-width:430px;margin:0 auto;aspect-ratio:560/554}
.scene>svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.hol{position:absolute;bottom:14px;left:14px;z-index:3;margin:0;white-space:nowrap;display:inline-flex;align-items:center;gap:6px;
  font:600 12px/1.35 var(--sans);color:#fff;background:var(--act);border-radius:7px;padding:4px 9px;box-shadow:0 2px 8px rgba(var(--ink),.1)}
.hol svg{display:block}
.pinb{position:absolute;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:transparent;border:0;cursor:pointer;padding:0;z-index:3}
.tm{position:absolute;font:600 12px/1.35 var(--sans);color:var(--act-text);background:var(--page);border-radius:7px;padding:4px 9px;white-space:nowrap;
  box-shadow:0 1px 3px rgba(var(--ink),.12);transform:translate(var(--dx),-50%);transition:opacity .18s var(--ease);pointer-events:none;z-index:1}
.tm.off{opacity:0}
.stopc{position:absolute;display:flex;align-items:center;gap:var(--c-gap);background:var(--page);border-radius:var(--c-r);padding:var(--c-pad) calc(var(--c-pad) + 4px) var(--c-pad) var(--c-pad);
  width:max-content;max-width:min(var(--c-w),max(46%,150px));box-shadow:0 6px 20px rgba(var(--ink),.18);transform:translate(var(--dx),-50%) translateY(6px);
  opacity:0;transition:opacity .18s var(--ease),transform .18s var(--ease);pointer-events:none;z-index:2}
.stopc.on{opacity:1;transform:translate(var(--dx),-50%)}
.stopc img{flex:none;width:var(--c-img);height:var(--c-img);border-radius:var(--c-imgr);object-fit:cover;background:var(--edge)}
.stopc b{font-size:var(--c-t);margin-bottom:var(--c-tt);font-weight:600;line-height:1.35;color:var(--fg);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.stopc span{display:block;font-size:var(--c-time);font-weight:500;color:var(--fg2);line-height:1.5}

/* rest of the page */
.sec{max-width:1060px;margin:0 auto;padding:64px 24px}
.sec>h2{font-size:clamp(26px,3.4cqi,34px);line-height:1.15;letter-spacing:-.01em;font-weight:700;text-align:center;margin:0 0 10px;text-wrap:balance}
.sec>.sub{font-size:16px;line-height:1.55;color:var(--fg2);text-align:center;margin:0 auto 36px;max-width:46ch}
.feat{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:36px 28px}
.fi{text-align:center}
.tile{width:48px;height:48px;border-radius:12px;background:var(--act-soft);display:grid;place-items:center;margin:0 auto 12px}
.fi b{display:block;font-size:16px;font-weight:700;margin-bottom:4px}
.fi p{margin:0;font-size:14px;line-height:1.55;color:var(--fg2)}
.band{background:var(--act-soft)}
.band .tile{background:var(--page)}
.sec.mom{padding-bottom:0}
.sec.mom>.sub{margin-bottom:0;max-width:52ch}
.sec.mom>.sign{margin:14px 0 0;text-align:center;font-size:15px;font-weight:600;color:var(--fg)}
.badge.mb{width:max-content;margin:24px auto 0}
.faq{max-width:720px;margin:0 auto}
.faq details{border-bottom:1px solid var(--edge)}
.faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 4px;font-size:16px;font-weight:600}
.faq summary::-webkit-details-marker{display:none}
.faq summary svg{flex:none;transition:transform .18s var(--ease)}
.faq details[open] summary svg{transform:rotate(180deg)}
.faq details p{margin:0;padding:0 4px 18px;font-size:15px;line-height:1.6;color:var(--fg2);max-width:62ch}
.more{text-align:center;margin:28px 0 0;font-size:15px;color:var(--fg2)}
.foot{border-top:1px solid var(--edge);padding:28px 24px 32px;text-align:center;font-size:14px;color:var(--fg2)}
.foot nav{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 24px;margin-bottom:12px}
.foot p{margin:4px 0}
.legal{font-size:12px;line-height:1.5;max-width:60ch;margin:12px auto 0 !important}

/* phone and small windows: words above the map */
@container (max-width:760px){
  .hero{padding:24px 20px 40px}
  .in{grid-template-columns:1fr;gap:0}
  .copy{text-align:center;padding:32px 0 28px}
  .copy h1{font-size:38px;margin-bottom:16px}
  .copy .tg{font-size:16px;margin:0 auto 22px;text-wrap:balance}
  .stats{justify-content:center;margin-bottom:22px}
  .stats li{padding:0 16px;align-items:center}
  .stats b{font-size:21px}
  .get{align-items:center}
  .fine{margin-top:14px}
  .fine span{display:block}
  .fine .dot{display:none}
  .scene{max-width:310px}
  .hol{left:50%;translate:-50% 0;bottom:10px}
  .sec{padding:48px 16px}
  .feat{grid-template-columns:1fr;gap:22px}
  .fi{display:grid;grid-template-columns:48px 1fr;gap:4px 14px;text-align:left}
  .tile{margin:0;grid-row:span 2}
}
/* laptop and up: one 1100px column shared by the logo, the words and the map */
@container (min-width:761px){
  .hero{padding:var(--h-top) max(min(var(--h-side),4.2cqi),calc((100cqi - 1100px) / 2)) var(--h-bot)}
  .in{margin-top:var(--logo-gap);gap:min(var(--col-gap),7cqi);max-width:none;grid-template-columns:minmax(0,1fr) minmax(0,var(--map-fr))}
  .copy .l2{display:block;white-space:nowrap}
  .copy h1{font-size:clamp(min(var(--h-size),5.2cqi),4.6cqi,76px);margin-bottom:var(--h-tg)}
  .copy .tg{margin-bottom:var(--tg-stat)}
  .stats{margin:0 0 var(--tg-get)}
  .stats b{font-size:max(24px,1.9cqi)}
  .fine{margin-top:var(--get-fine)}
  .scene{max-width:none}
}
@media (prefers-reduced-motion:reduce){.stopc,.tm,.faq summary svg{transition:none}}
`;

// The map, the hopping bunny and the activity cards. Six real listings in time order.
const SCRIPT = `
{
const C = { page: '#FFFFFF', act: '#8A4E96', at: '#6E3E78', soft: '#F2E3F2', edge2: '#DAD3D8' };
const PINS = [
  { t: 'Adult and Tot Swim', time: '8 am', img: 'Adult_and_Tot_Swim.jpg' },
  { t: 'Christmas Tree Fest', time: '9:30 am', img: 'Christmas_Tree_Plaza.jpg', hol: 1 },
  { t: 'Storytime', time: '10:45 am', img: 'Storytime_Reading.jpg' },
  { t: 'Brunch with Santa @ RAIL AND RIVER', time: '1 pm', img: 'Pancakes.jpg', hol: 1 },
  { t: 'LEGO® Club', time: '4 pm', img: 'LEGO_Bricks.jpg' },
  { t: 'Holiday Lights in Williams Park', time: '6 pm', img: 'Park_Lights.jpg', hol: 1 },
];
const G = {
  tall:  { w: 560, h: 554, d: 'M100 -25 C100 126 470 101 470 218 S100 294 110 395 S470 437 470 588', f: [.13, .27, .42, .57, .73, .88], grid: 66 },
  phone: { w: 360, h: 638, d: 'M80 -25 C80 109 280 92 280 202 S80 286 80 386 S280 462 280 546 S190 647 180 672', f: [.12, .27, .42, .56, .71, .85], grid: 60 },
};
const bunny = BUNNY;
const PIN = 'M60 36c-14.4 0-26 11.6-26 26 0 19 26 48 26 48s26-29 26-48c0-14.4-11.6-26-26-26Z';
const S = .55, HOP = 380, STEP = 62, N = PINS.length;
const RM = matchMedia('(prefers-reduced-motion: reduce)');

class Scene {
  constructor(host, frame) {
    this.h = host; this.frame = frame;
    this.i = 0; this.target = 0; this.pos = null; this.hop = null; this.waitUntil = 0; this.key = ''; this.ring = 0; this.fade = 0;
    this.copy = frame.querySelector('.copy'); this.gh = 0;
    const ro = new ResizeObserver(() => this.draw());
    ro.observe(frame); ro.observe(this.copy);
    requestAnimationFrame((t) => this.tick(t));
  }
  draw() {
    if (!this.frame.clientWidth) return;
    const key = this.frame.clientWidth <= 760 ? 'phone' : 'tall';
    let g = G[key];
    // Beside the words, the map grows or shrinks to match their height.
    if (key === 'tall') {
      const sw = this.h.clientWidth, ch = this.copy.offsetHeight;
      if (sw && ch) {
        const want = Math.round(Math.max(g.h * .72, Math.min(g.h * 1.8, ch * g.w / sw)) / 8) * 8;
        if (want !== g.h) { const k = want / g.h;
          g = { ...g, h: want, d: g.d.replace(/(-?[\\d.]+) (-?[\\d.]+)/g, (m, x, y) => x + ' ' + Math.round(y * k)) }; }
      }
    }
    if (key === this.key && g.h === this.gh) return;
    const changed = true; this.key = key; this.gh = g.h; this.g = g;
    this.h.style.aspectRatio = g.w + ' / ' + g.h;
    const gap = 9, ox = (g.w % g.grid) / 2 - g.grid / 2, oy = (g.h % g.grid) / 2 - g.grid / 2, e = g.grid - gap - 16;
    let blocks = '';
    for (let x = ox; x < g.w; x += g.grid) for (let y = oy; y < g.h; y += g.grid)
      blocks += 'M' + (x + gap / 2 + 8) + ' ' + (y + gap / 2) + 'h' + e + 'a8 8 0 0 1 8 8v' + e + 'a8 8 0 0 1-8 8h-' + e + 'a8 8 0 0 1-8-8v-' + e + 'a8 8 0 0 1 8-8Z';
    this.h.innerHTML =
      '<svg viewBox="0 0 ' + g.w + ' ' + g.h + '" aria-hidden="true"><defs><clipPath id="pc"><circle cx="60" cy="62" r="19.5"/></clipPath>' +
      '<clipPath id="card"><rect width="' + g.w + '" height="' + g.h + '" rx="18"/></clipPath></defs>' +
      '<g clip-path="url(#card)"><rect width="' + g.w + '" height="' + g.h + '" fill="' + C.soft + '"/>' +
      '<path d="' + blocks + '" fill="' + C.page + '" fill-opacity=".5"/>' +
      '<path d="' + g.d + '" fill="none" stroke="rgb(35,30,40)" stroke-opacity=".07" stroke-width="50" transform="translate(0 4)"/>' +
      '<path d="' + g.d + '" fill="none" stroke="' + C.at + '" stroke-width="46"/>' +
      '<path id="road" d="' + g.d + '" fill="none" stroke="' + C.page + '" stroke-width="42.2"/>' +
      '<path d="' + g.d + '" fill="none" stroke="' + C.edge2 + '" stroke-width="2.5" stroke-dasharray="12 14" stroke-linecap="round"/></g>' +
      '<rect x=".75" y=".75" width="' + (g.w - 1.5) + '" height="' + (g.h - 1.5) + '" rx="18" fill="none" stroke="' + C.edge2 + '" stroke-width="1.5"/>' +
      [0, 1, 2].map(() => '<ellipse class="ring" rx="0" ry="0" fill="none" stroke="' + C.act + '" stroke-width="2.6" stroke-opacity="0"/>').join('') +
      '<g id="pins"></g><ellipse id="sh" rx="18" ry="4" fill="' + C.at + '" fill-opacity=".14"/>' +
      '<g id="bun" style="transition:opacity .26s">' + bunny + '</g></svg>';
    const $ = (s) => this.h.querySelector('#' + s);
    this.road = $('road'); this.len = this.road.getTotalLength();
    this.L = g.f.map((f) => f * this.len);
    this.pts = this.L.map((l) => this.road.getPointAtLength(l));
    $('pins').innerHTML = this.pts.map((p, j) =>
      '<g transform="translate(' + p.x + ' ' + p.y + ') scale(' + S + ') translate(-60 -110)"><g class="pg" style="transform-box:fill-box;transform-origin:50% 100%;transition:opacity .15s,transform .18s cubic-bezier(.2,.8,.2,1)">' +
      '<ellipse cx="60" cy="110" rx="14" ry="3.4" fill="' + C.at + '" fill-opacity=".14"/>' +
      '<path d="' + PIN + '" fill="' + C.page + '" stroke="' + C.at + '" stroke-width="' + (1.9 / S) + '"/>' +
      '<image href="/img/' + PINS[j].img + '" x="40.5" y="42.5" width="39" height="39" preserveAspectRatio="xMidYMid slice" clip-path="url(#pc)"/></g></g>').join('');
    const pct = (v, of) => (v / of * 100) + '%';
    this.pts.forEach((p, j) => {
      const headY = p.y - 48 * S, gp = 34 * S / g.w * 100, sd = p.x > g.w * .55 ? -1 : 1;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'pinb';
      b.setAttribute('aria-label', PINS[j].t + ', ' + PINS[j].time);
      b.style.left = pct(p.x, g.w); b.style.top = pct(headY, g.h);
      b.addEventListener('click', () => this.go(j));
      const tm = document.createElement('span');
      tm.className = 'tm'; tm.textContent = PINS[j].time; tm.setAttribute('aria-hidden', 'true');
      tm.style.left = 'calc(' + pct(p.x, g.w) + ' + ' + gp + '%)'; tm.style.top = pct(headY, g.h);
      tm.style.setProperty('--dx', '0%');
      const cd = document.createElement('div');
      cd.className = 'stopc'; cd.setAttribute('aria-hidden', 'true');
      cd.innerHTML = '<img src="/img/' + PINS[j].img + '" alt=""><div><b></b><span></span></div>';
      cd.querySelector('b').textContent = PINS[j].t; cd.querySelector('span').textContent = PINS[j].time;
      cd.style.left = 'calc(' + pct(p.x, g.w) + ' + ' + (sd * gp) + '%)'; cd.style.top = tm.style.top;
      cd.style.setProperty('--dx', sd > 0 ? '0%' : '-100%');
      this.h.append(tm, cd, b);
    });
    this.tms = [...this.h.querySelectorAll('.tm')]; this.cards = [...this.h.querySelectorAll('.stopc')];
    this.pgs = [...this.h.querySelectorAll('.pg')];
    this.bun = $('bun'); this.sh = $('sh'); this.ringEls = [...this.h.querySelectorAll('.ring')];
    if (changed || this.pos === null) { this.pos = this.L[this.i]; this.hop = null; this.target = this.i; }
    this.place(this.pos, 0, 1, 1);
    this.land(this.i, true);
  }
  place(l, lift, sx, sy) {
    const p = this.road.getPointAtLength(Math.min(Math.max(l, 0), this.len));
    this.bun.setAttribute('transform', 'translate(' + p.x + ' ' + (p.y - lift) + ') scale(' + (S * sx) + ' ' + (S * sy) + ') translate(-60 -110)');
    this.sh.setAttribute('cx', p.x); this.sh.setAttribute('cy', p.y);
    this.sh.setAttribute('rx', Math.max(6, 18 - lift * .3));
  }
  pinShown(j, on) {
    const el = this.pgs[j]; if (!el) return;
    el.style.opacity = on ? 1 : 0; el.style.transform = on ? 'scale(1)' : 'scale(.7)';
  }
  land(j, quiet) {
    this.pinShown(j, false);
    this.tms.forEach((t, k) => t.classList.toggle('off', k === j));
    this.cards.forEach((c, k) => c.classList.toggle('on', k === j));
    if (!quiet && !RM.matches) this.ring = performance.now();
  }
  leave(j) {
    this.pinShown(j, true);
    this.cards[j].classList.remove('on'); this.tms[j].classList.remove('off');
  }
  go(j, auto) {
    if (!auto) this.waitUntil = performance.now() + 6000;
    if (this.fade || j === this.target) return;
    if (!this.hop) this.leave(this.i);
    this.target = j;
    if (RM.matches) { this.hop = null; this.pos = this.L[j]; this.i = j; this.place(this.pos, 0, 1, 1); this.land(j); }
  }
  tick(now) {
    requestAnimationFrame((t) => this.tick(t));
    if (!this.road || document.hidden) return;
    if (this.ring) {
      // Three rings ripple out from the pin, one after another, over about 2 seconds.
      const p = this.pts[this.i], el = now - this.ring;
      this.ringEls.forEach((r, k) => {
        const t = Math.min(1, Math.max(0, (el - k * 380) / 1200)), e = 1 - (1 - t) ** 2, rx = 8 + 46 * e;
        r.setAttribute('cx', p.x); r.setAttribute('cy', p.y);
        r.setAttribute('rx', rx); r.setAttribute('ry', rx * .3);
        r.setAttribute('stroke-opacity', t > 0 && t < 1 ? .9 * (1 - t) : 0);
      });
      if (el > 2 * 380 + 1200) this.ring = 0;
    }
    if (this.fade) {
      // End of the day: fade out after 6 pm, back in at 8 am, so the bunny never hops backwards.
      if (now - this.fade > 300 && this.i !== 0) {
        this.leave(this.i); this.i = this.target = 0; this.pos = this.L[0]; this.place(this.pos, 0, 1, 1);
        this.land(0, true); this.bun.style.opacity = 1;
      }
      if (now - this.fade > 600) { this.fade = 0; this.waitUntil = now + 1800; }
      return;
    }
    const goal = this.L[this.target];
    if (!this.hop && Math.abs(goal - this.pos) > .5) {
      const d = goal - this.pos, n = Math.ceil(Math.abs(d) / STEP);
      this.hop = { from: this.pos, to: this.pos + d / n, t0: now };
    }
    if (this.hop) {
      const t = Math.min(1, (now - this.hop.t0) / HOP);
      const e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const crouch = t < .12 || t > .9;
      this.place(this.hop.from + (this.hop.to - this.hop.from) * e, 24 * 4 * t * (1 - t), crouch ? 1.05 : .97, crouch ? .93 : 1.04);
      if (t >= 1) {
        this.pos = this.hop.to; this.hop = null;
        if (Math.abs(this.L[this.target] - this.pos) <= .5) {
          this.i = this.target; this.place(this.pos, 0, 1, 1); this.land(this.i);
          this.waitUntil = Math.max(this.waitUntil, now + 2200);
        }
      }
      return;
    }
    if (RM.matches || now <= this.waitUntil) return;
    if (this.i === N - 1) { this.fade = now; this.bun.style.opacity = 0; return; }
    this.go(this.i + 1, true);
  }
}
new Scene(document.getElementById('scene'), document.querySelector('.page'));
}
`;

module.exports = function home({ LOGO, BUNNY_INNER }) {
  const script = SCRIPT.replace('const bunny = BUNNY;', 'const bunny = ' + JSON.stringify(BUNNY_INNER) + ';');
  return `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>HopAround: kids’ activities near you, all in one app</title>
<meta name="description" content="Tired of checking 10+ websites to plan the week? Find all kids’ activities near you in one app. Free on iPhone in Canada, for kids 0 to 12 around Metro Vancouver.">
<meta property="og:title" content="HopAround: plan the fun, skip the hunt">
<meta property="og:description" content="Find all kids’ activities near you in one app. Free on iPhone in Canada.">
<meta property="og:url" content="https://hoparoundkids.com/">
<meta property="og:type" content="website">
<meta name="theme-color" content="#FFFFFF">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<style>${CSS}</style>
</head>
<body>
<div class="page">
<header class="hero">
  <a class="brand" href="/">${LOGO}<span>HopAround</span></a>
  <div class="in">
    <div class="copy">
      <h1>Plan the fun, <span class="l2"><span class="hl">skip the hunt.</span></span></h1>
      <p class="tg"><span class="t1">Tired of checking 10+ websites to plan the week?</span> Find all kids’ activities near you in one app.</p>
      <ul class="stats" aria-label="HopAround in numbers">
        <li><b>1700+</b><span>activities</span></li>
        <li><b>16</b><span>cities</span></li>
        <li><b>Free</b><span>to use</span></li>
      </ul>
      <div class="get">
        <a class="badge" href="${STORE}"><img src="/img/app-store-badge.svg" alt="Download on the App Store" width="144" height="48"></a>
      </div>
      <p class="fine"><span>Available on iPhone in Canada</span><span class="dot" aria-hidden="true"> · </span><span>Coming soon on Android</span></p>
    </div>
    <div class="mapbox">
      <p class="sr">The HopAround bunny hops along a route between six kids’ activities, from 8 am to 6 pm.</p>
      <div class="scene" id="scene"></div>
      <p class="hol">${icon('cal', 14, '#FFFFFF')}Holiday events are on now</p>
    </div>
  </div>
</header>

<main>
  <section class="sec">
    <h2>Your week of fun, sorted</h2>
    <p class="sub">See what’s on near you, check the details and save the ones you like.</p>
    <div class="feat">${FEAT.map(fi).join('')}</div>
  </section>

  <section class="band">
    <div class="sec">
      <h2>Made for families around Metro Vancouver</h2>
      <p class="sub">Every activity links back to the organiser’s page. We don’t take bookings or payments.</p>
      <div class="feat">${COVER.map(fi).join('')}</div>
    </div>
  </section>

  <section class="sec mom">
    <h2>Made by a toddler mom</h2>
    <p class="sub">I built HopAround to spend less time searching and more time out with my little one. I hope it does the same for your family.</p>
    <p class="sign">— Sneha Anumalasetty, maker of HopAround</p>
    <a class="badge mb" href="${STORE}"><img src="/img/app-store-badge.svg" alt="Download on the App Store" width="144" height="48"></a>
  </section>

  <section class="sec">
    <h2>Questions?</h2>
    <div class="faq">${FAQ.map(([q, a]) => `<details><summary>${esc(q)}${icon('chev', 18, '#635B66')}</summary><p>${a.includes('<a ') ? a : esc(a)}</p></details>`).join('')}</div>
    <p class="more">More questions? <a href="mailto:${EMAIL}">${EMAIL}</a></p>
  </section>
</main>

<footer class="foot">
  <nav><a href="/privacy/">Privacy Policy</a><a href="/terms/">Terms of Use</a><a href="mailto:${EMAIL}">Contact</a><a href="https://www.instagram.com/hoparound.kids/">Instagram</a></nav>
  <p>© 2026 HopAround · British Columbia, Canada</p>
  <p class="legal">Apple and the Apple logo are trademarks of Apple Inc., registered in the U.S. and other countries. App Store is a service mark of Apple Inc.</p>
</footer>
</div>
<script>${script}</script>
</body>
</html>
`;
};
