// Builds the hoparoundkids.com pages from src/*.md.
// Run:  node build.js   (writes index.html, privacy/index.html, terms/index.html)
// Colours and fonts are the app's own (hoparound-app/src/theme.ts, Mulish + Fredoka).
const fs = require('fs');
const path = require('path');

const EFFECTIVE = 'the app’s launch day, December 2026';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
  .replace(/'/g, '’');

function md(text) {
  const out = [];
  let list = null;
  const flush = () => { if (list) { out.push('<ul>' + list.join('') + '</ul>'); list = null; } };
  for (const block of text.replace(/\r/g, '').split(/\n\n+/)) {
    const lines = block.trim().split('\n');
    if (!lines[0]) continue;
    if (lines.every((l) => l.startsWith('- '))) {
      flush();
      out.push('<ul>' + lines.map((l) => '<li>' + inline(l.slice(2)) + '</li>').join('') + '</ul>');
      continue;
    }
    flush();
    const b = lines.join(' ');
    if (b.startsWith('### ')) out.push('<h2>' + inline(b.slice(4)) + '</h2>');
    else if (b.startsWith('# ')) out.push('<h1>' + inline(b.slice(2)) + '</h1>');
    else out.push('<p>' + inline(b) + '</p>');
  }
  flush();
  return out.join('\n');
}

const BUNNY = (mk, soft, feat, hl) =>
  '<svg viewBox="0 0 120 120" aria-hidden="true">' +
  '<g transform="rotate(-11 52 43)">' +
  `<path d="M60 45V19.5C60 13.5 56.6 9 52 9C47 9 43.4 12.2 41.8 17.2C40.4 20.6 38.6 23 37.9 25.8C37.2 29 39.4 32 42.6 32H43.2q.8 0 .8 .8V45Z" fill="${mk}"/>` +
  `<path d="M49 42.5v-4.6a3 3 0 0 1 6 0v4.6Z" fill="${soft}"/>` +
  `<path d="M45.4 32c4.4.4 6.6-2 7.1-5.6l.7-5.8" fill="none" stroke="${soft}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` +
  `<ellipse cx="71.5" cy="22" rx="8" ry="19.5" transform="rotate(12 71.5 41)" fill="${mk}"/>` +
  `<ellipse cx="71.5" cy="23.5" rx="3.4" ry="12.5" transform="rotate(12 71.5 41)" fill="${soft}"/>` +
  `<path d="M60 36c-14.4 0-26 11.6-26 26 0 19 26 48 26 48s26-29 26-48c0-14.4-11.6-26-26-26Z" fill="${mk}"/>` +
  `<circle cx="50" cy="62" r="3.7" fill="${feat}"/><circle cx="51.3" cy="60.6" r="1.3" fill="${hl}"/>` +
  `<path d="M73.4 59l-6 3 6 3" fill="none" stroke="${feat}" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"/>` +
  `<path d="M58 67.4h4L60 69.8Z" fill="${feat}" stroke="${feat}" stroke-width="1.4" stroke-linejoin="round"/>` +
  `<path d="M54.6 71.4h10.8c0 3.7-2.4 6.2-5.4 6.2s-5.4-2.5-5.4-6.2Z" fill="${feat}" stroke="${feat}" stroke-width="1.4" stroke-linejoin="round"/>` +
  '</svg>';
const LOGO = BUNNY('#6E3E78', '#F2E3F2', '#FFFFFF', '#6E3E78');

const CSS = `
@font-face{font-family:Mulish;font-weight:400;font-display:swap;src:url(/fonts/Mulish_400Regular.ttf) format("truetype")}
@font-face{font-family:Mulish;font-weight:600;font-display:swap;src:url(/fonts/Mulish_600SemiBold.ttf) format("truetype")}
@font-face{font-family:Mulish;font-weight:700;font-display:swap;src:url(/fonts/Mulish_700Bold.ttf) format("truetype")}
@font-face{font-family:Fredoka;font-weight:600;font-display:swap;src:url(/fonts/Fredoka_600SemiBold.ttf) format("truetype")}
:root{--page:#FFFFFF;--fg:#231E28;--fg2:#635B66;--edge:#F2EFF1;--act:#8A4E96;--act-text:#6E3E78;--act-soft:#F2E3F2;color-scheme:light}
*{box-sizing:border-box}
html,body{margin:0;background:var(--page);color:var(--fg);font-family:Mulish,-apple-system,"Segoe UI",Roboto,sans-serif}
body{padding:24px max(16px,env(safe-area-inset-right)) 48px max(16px,env(safe-area-inset-left))}
.wrap{max-width:680px;margin:0 auto}
a{color:var(--act-text);font-weight:600}
a:focus-visible{outline:2px solid var(--act);outline-offset:2px;border-radius:4px}
.brand{display:inline-flex;align-items:center;gap:8px;text-decoration:none;color:var(--act-text)}
.brand svg{width:40px;height:40px}
.brand span{font-family:Fredoka,Mulish,sans-serif;font-weight:600;font-size:24px}
h1{font-size:28px;line-height:1.25;letter-spacing:-.01em;margin:28px 0 8px}
h2{font-size:18px;line-height:1.3;margin:32px 0 8px}
p,li{font-size:16px;line-height:1.6;color:var(--fg2)}
p strong,li strong{color:var(--fg)}
ul{padding-left:22px}
footer{margin-top:48px;padding-top:16px;border-top:1px solid var(--edge);font-size:14px;color:var(--fg2);display:flex;flex-wrap:wrap;gap:8px 20px}
.hero{text-align:center;padding:48px 0 8px}
.hero svg{width:112px;height:112px}
.hero .name{font-family:Fredoka,Mulish,sans-serif;font-weight:600;font-size:40px;color:var(--act-text);margin:8px 0 12px}
.hero p{max-width:30em;margin:0 auto 12px}
.pill{display:inline-block;margin-top:12px;padding:8px 14px;border-radius:999px;background:var(--act-soft);color:var(--act-text);font-weight:700;font-size:14px}
`;

const page = (title, description, body, home = false) => `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<style>${CSS}</style>
</head>
<body>
<div class="wrap">
${home ? '' : `<a class="brand" href="/">${LOGO}<span>HopAround</span></a>`}
${body}
<footer><a href="/privacy/">Privacy Policy</a><a href="/terms/">Terms of Use</a><a href="mailto:hoparound4kids@gmail.com">hoparound4kids@gmail.com</a><a href="https://www.instagram.com/hoparound.kids/">Instagram</a><span>British Columbia, Canada</span></footer>
</div>
</body>
</html>
`;

const root = __dirname;
const write = (rel, html) => {
  const p = path.join(root, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, html);
};
const legal = (file) => md(fs.readFileSync(path.join(root, 'src', file), 'utf8')
  .replace('[date of launch]', EFFECTIVE));

write('privacy/index.html', page('Privacy Policy · HopAround', 'How the HopAround app handles your information.', legal('privacy.md')));
write('terms/index.html', page('Terms of Use · HopAround', 'The terms for using the HopAround app.', legal('terms.md')));
// Home page: src/home.js (from the approved board, drafts/home-hero).
const BUNNY_INNER = BUNNY('#6E3E78', '#F2E3F2', '#FFFFFF', '#6E3E78').replace(/^<svg[^>]*>/, '').replace('</svg>', '');
write('index.html', require('./src/home.js')({ LOGO, BUNNY_INNER }));
console.log('built');
