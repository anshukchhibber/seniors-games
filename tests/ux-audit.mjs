// A measured UX sweep: every screen, at every screen size that matters, in every language.
//
//     node tests/ux-audit.mjs
//     SIZES=phone-in-browser LANGS=ta,ur node tests/ux-audit.mjs     (just some of them)
//     GAMES=sorting LANGS=ta node tests/ux-audit.mjs                 (just some games)
//
// The playtest (tests/playtest.mjs) plays every game; this only looks. For each screen it measures:
//   - does anything spill off the screen, or make a game page scroll
//   - is any button smaller than the design rules allow, cut off, or lying over another
//   - is any word cut off, lying over other words or over a button, or smaller than 19px
//   - is every word dark enough against what is behind it (contrast)
//   - does every button have a name a screen reader can say
//   - is any English left showing in another language (a phrase nobody translated)
// It looks at home, settings, the language and Levels pages, and each game's first-time page,
// first level (with its guided help), the help's drawn hand, last level, finish and How to play.
// It saves a screenshot of every screen to tests/.output/audit/<size>/<lang>/.
// It writes tests/.output/audit/findings-<sizes>.json and prints a summary.
// To sweep faster, run a few at once, each on its own port:
//     SIZES=desktop,tablet-landscape PORT=9341 node tests/ux-audit.mjs
//     SIZES=phone-tiny PORT=9342 node tests/ux-audit.mjs Needs Node 22+ and Edge or
// Chrome; no npm packages. Silent: the browser is muted.
import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { join, dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const OUT = join(HERE, '.output', 'audit');
mkdirSync(OUT, { recursive: true });

// [name, width, height, touch, the smallest a button may be (px), text zoom]
// Phones at the height their browser really leaves for the page. Grandpa's tablet is held sideways.
const ALL_SIZES = [
  ['tablet-landscape', 1024, 768, true, 56, 1],
  ['tablet-portrait', 768, 1024, true, 56, 1],
  ['desktop', 1280, 800, false, 56, 1],
  ['phone-in-browser', 390, 664, true, 48, 1],
  ['phone-small-in-browser', 360, 560, true, 48, 1],
  ['phone-small-landscape', 667, 330, true, 44, 1],
  ['phone-tiny', 320, 480, true, 44, 1],
  // "Large text" switched on in the phone's or tablet's settings - common for older eyes
  ['tablet-landscape-big-text', 1024, 768, true, 56, 1.5],
  ['phone-in-browser-big-text', 390, 664, true, 48, 1.5]
];
const SIZES = process.env.SIZES ? ALL_SIZES.filter(s => process.env.SIZES.split(',').includes(s[0])) : ALL_SIZES;
// Several sweeps can run at once (each with its own SIZES and PORT); each writes its own findings file.
// (the name of this run's findings file: a part-sweep never overwrites the full one)
const RUN = [process.env.SIZES || 'all', process.env.LANGS, process.env.GAMES].filter(Boolean).join('-').replace(/,/g, '+');
for (const [size] of SIZES) rmSync(join(OUT, size), { recursive: true, force: true });

const EDGE = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome'
].find(existsSync);
if (!EDGE) throw new Error('Could not find Edge or Chrome - add its path to the list at the top of this file.');

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  let file = resolve(ROOT, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
  if (file === ROOT) file = join(ROOT, 'index.html');
  try {
    if (!file.startsWith(ROOT + sep)) throw new Error('outside the app folder');
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}/index.html`;
const PORT = +(process.env.PORT || 9341);
const sleep = ms => new Promise(r => setTimeout(r, ms));

const PROFILE_DIR = join(HERE, '.output', 'audit-profile-' + PORT);
const edge = spawn(EDGE, [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE_DIR}`,
  '--no-first-run', '--disable-gpu', '--window-size=1280,800', '--mute-audio', 'about:blank'
], { stdio: 'ignore' });
// Closes the browser and every process it started. On Windows, killing only the first one leaves
// the rest running - holding the debugging port and memory - and Edge can hand itself over to a new
// process and let the first one end, so every process using this run's profile folder is closed too.
function closeEdge() {
  if (process.platform !== 'win32') return edge.kill();
  spawnSync('taskkill', ['/F', '/T', '/PID', String(edge.pid)], { stdio: 'ignore' });
  const profile = PROFILE_DIR.replace(/'/g, "''");
  spawnSync('powershell', ['-NoProfile', '-Command', `Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" | Where-Object { $_.CommandLine -like '*${profile}*' } | ForEach-Object { taskkill /F /T /PID $_.ProcessId 2>$null | Out-Null }`], { stdio: 'ignore' });
}

let target;
for (let i = 0; i < 120 && !target; i++) { // (up to 30 s: a busy machine can be slow to start it)
  await sleep(250);
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    target = list.find(t => t.type === 'page');
  } catch { /* not up yet */ }
}
if (!target) { closeEdge(); server.close(); throw new Error('The browser did not start'); }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let nextId = 1;
const waiting = new Map();
const errors = [];
ws.addEventListener('message', ev => {
  const msg = JSON.parse(ev.data);
  if (msg.id && waiting.has(msg.id)) {
    const { resolve, reject } = waiting.get(msg.id);
    waiting.delete(msg.id);
    msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
  } else if (msg.method === 'Runtime.exceptionThrown') {
    errors.push(msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text);
  }
});
// (a call the browser never answers - a screenshot can wait forever for a frame in a hidden
// browser - fails after 20 s instead of stopping the whole sweep)
function send(method, params = {}) {
  const id = nextId++;
  ws.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => { waiting.delete(id); reject(new Error('no answer to ' + method)); }, 20000);
    waiting.set(id, { resolve: v => { clearTimeout(timer); resolve(v); }, reject: e => { clearTimeout(timer); reject(e); } });
  });
}
async function js(expression) {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error('eval failed: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
  return r.result.value;
}
let visit = 0;
async function go(hash) {
  await send('Page.navigate', { url: BASE + '?v=' + (++visit) + hash });
  await sleep(200);
  // (up to 10 s: a busy machine - or two sweeps at once - can be slow)
  for (let i = 0; i < 100; i++) {
    try {
      if (await js(`document.readyState === 'complete' && typeof SG.current === 'function' && document.getElementById('view').children.length > 0`)) break;
    } catch { /* still loading */ }
    await sleep(100);
  }
  await js(`document.fonts.ready.then(() => true)`);
  await sleep(250);
}

// Everything measured on one screen, in the page. Returns { metrics, issues: [{ kind, what, detail }] }.
const MEASURE = String.raw`(() => {
  const view = document.getElementById('view');
  const vw = innerWidth, vh = innerHeight;
  const d = document.documentElement;
  const english = d.lang === 'en';
  const issues = [];
  const add = (kind, what, detail) => issues.push({ kind, what, detail });
  // out of sight on purpose: hidden, or squeezed into a 1px box that only a screen reader reads
  const hiddenAway = n => {
    if (n.closest('[hidden], .sr-only, .is-tucked, .confetti, svg')) return true;
    for (let a = n; a && a !== view; a = a.parentElement) {
      const cs = getComputedStyle(a);
      if ((cs.clip && cs.clip !== 'auto') || (cs.clipPath && cs.clipPath !== 'none')) return true;
      const r = a.getBoundingClientRect();
      if ((r.width <= 2 || r.height <= 2) && cs.overflow !== 'visible') return true;
    }
    return false;
  };
  const seen = n => {
    if (!n.getClientRects().length || n.closest('[hidden]')) return false;
    const cs = getComputedStyle(n);
    return cs.visibility !== 'hidden' && cs.display !== 'none';
  };
  const label = n => {
    const cls = (n.getAttribute('class') || '').split(' ').filter(Boolean).slice(0, 2).join('.');
    const words = (n.getAttribute('aria-label') || n.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return n.tagName.toLowerCase() + (cls ? '.' + cls : '') + (words ? ' "' + words + '"' : '');
  };
  const scrolls = !!document.querySelector('.app-scroll');
  const page = { down: Math.max(d.scrollHeight, document.body.scrollHeight) - vh, side: d.scrollWidth - vw };
  // document coordinates, so a page that scrolls (home on a phone) can still be judged
  const box = r => ({ l: r.left + scrollX, t: r.top + scrollY, r: r.right + scrollX, b: r.bottom + scrollY, w: r.width, h: r.height });
  const meet = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));

  // ---------- controls ----------
  const controlSel = 'a[href], button, [role="button"], [tabindex="0"], .pressable, .tile, .btn, input, select';
  const all = [...new Set([...view.querySelectorAll(controlSel)])].filter(n => seen(n) && !hiddenAway(n.closest('svg') ? n.closest('svg').parentElement : n));
  // parts of a picture to colour are drawn shapes that lie inside each other on purpose: they are
  // only measured for size (the smallest part to tap), not as buttons
  const parts = all.filter(n => n instanceof SVGElement);
  const controls = all.filter(n => !(n instanceof SVGElement));
  let smallestPart = 999, smallestPartWhat = '';
  for (const p of parts) {
    const r = p.getBoundingClientRect();
    const m = Math.min(r.width, r.height);
    if (m > 0 && m < smallestPart) { smallestPart = m; smallestPartWhat = label(p); }
  }
  // the outermost control only (a tile inside a link is one thing to press)
  const outer = controls.filter(n => !controls.some(o => o !== n && o.contains(n)));
  let smallest = 999, smallestWhat = '';
  const cboxes = [];
  for (const c of outer) {
    const r = c.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const b = box(r);
    cboxes.push({ c, b });
    const m = Math.min(r.width, r.height);
    if (m < smallest) { smallest = m; smallestWhat = label(c); }
    // within reach: on the screen, or on the page where it scrolls
    const maxB = scrolls ? Math.max(d.scrollHeight, document.body.scrollHeight) : vh;
    if (b.l < -1 || b.r > vw + 1 || b.t < -1 || b.b > maxB + 1) add('off-screen', label(c), Math.round(b.l) + ',' + Math.round(b.t) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
    // a name a screen reader can say
    const name = (c.getAttribute('aria-label') || (c.getAttribute('aria-labelledby') ? (document.getElementById(c.getAttribute('aria-labelledby')) || {}).textContent : '') || c.textContent || c.getAttribute('title') || '').trim();
    if (!name && c.getAttribute('aria-hidden') !== 'true' && !c.closest('[aria-hidden="true"]')) add('no-name', label(c), 'nothing for a screen reader to say');
  }
  for (let i = 0; i < cboxes.length; i++) for (let j = i + 1; j < cboxes.length; j++) {
    const a = cboxes[i].b, b = cboxes[j].b;
    const o = meet(a, b);
    if (o > 0.08 * Math.min(a.w * a.h, b.w * b.h)) add('controls-overlap', label(cboxes[i].c) + ' / ' + label(cboxes[j].c), Math.round(o) + 'px²');
  }

  // ---------- words ----------
  const texts = [];
  const walker = document.createTreeWalker(view, NodeFilter.SHOW_TEXT);
  let node;
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const rgba = s => { const m = s.match(/[\d.]+/g) || [0, 0, 0, 0]; return [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]]; };
  const over = (top, under) => [0, 1, 2].map(i => top[i] * top[3] + under[i] * (1 - top[3])).concat(1);
  function behind(n) {
    // the colour behind an element: its own background and those under it (a picture behind = unknown)
    const layers = [];
    for (let a = n; a && a.nodeType === 1; a = a.parentElement) {
      const cs = getComputedStyle(a);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') return { unknown: cs.backgroundImage.slice(0, 40) };
      const c = rgba(cs.backgroundColor);
      if (c[3] > 0) { layers.push(c); if (c[3] >= 1) break; }
    }
    let col = [251, 247, 240, 1]; // the page
    for (let i = layers.length - 1; i >= 0; i--) col = over(layers[i], col);
    return { col };
  }
  let minContrast = 99, minContrastWhat = '', minFont = 99, minFontWhat = '';
  while ((node = walker.nextNode())) {
    const words = node.textContent.trim();
    if (!words) continue;
    const e = node.parentElement;
    if (!e || hiddenAway(e) || !seen(e)) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const rr = range.getBoundingClientRect();
    if (rr.width < 2 || rr.height < 2) continue;
    const cs = getComputedStyle(e);
    const r = box(rr);
    // for "lying over" checks, the middle of the line only: tall scripts' line boxes touch on purpose
    const band = { l: r.l, r: r.r, t: r.t + r.h * 0.25, b: r.b - r.h * 0.25, w: r.w, h: r.h * 0.5 };
    texts.push({ e, r: band, words });
    // size
    const px = parseFloat(cs.fontSize);
    const isEmoji = /emoji/i.test(cs.fontFamily) && !/[A-Za-z\u0900-\u0DFF\u0600-\u06FF]/.test(words);
    if (!isEmoji && px < minFont) { minFont = px; minFontWhat = label(e); }
    if (!isEmoji && px < 19) add('small-text', label(e), px.toFixed(1) + 'px');
    // cut off: by the screen, or by a box that hides what spills out of it
    if (r.l < -1 || r.r > vw + 1) add('text-off-screen', label(e), Math.round(r.l) + '..' + Math.round(r.r) + ' of ' + vw);
    for (let a = e; a && a !== view.parentElement; a = a.parentElement) {
      const acs = getComputedStyle(a);
      if (/(hidden|clip|auto|scroll)/.test(acs.overflowX + acs.overflowY)) {
        const ab = box(a.getBoundingClientRect());
        const spill = Math.max(ab.l - r.l, r.r - ab.r, ab.t - r.t, r.b - ab.b);
        if (spill > 2) { add('text-cut-off', label(e), 'by ' + label(a) + ' (' + Math.round(spill) + 'px)'); break; }
      }
    }
    if (cs.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1) add('text-cut-off', label(e), 'ends in …');
    // words that spill out of their own button
    const btn = e.closest(controlSel);
    if (btn && !btn.closest('.ws-board')) {
      const bb = box(btn.getBoundingClientRect());
      const spill = Math.max(bb.l - r.l, r.r - bb.r, bb.t - r.t, r.b - bb.b);
      if (spill > 2) add('text-spills-button', label(btn), Math.round(spill) + 'px');
    }
    // contrast (faded = something finished, on purpose; still counted)
    let alpha = 1;
    for (let a = e; a && a.nodeType === 1; a = a.parentElement) alpha *= parseFloat(getComputedStyle(a).opacity);
    const bg = behind(e);
    if (bg.col) {
      const fg = rgba(cs.color);
      fg[3] *= alpha;
      const shown = over(fg, bg.col);
      const L1 = lum(shown), L2 = lum(bg.col);
      const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      const large = px >= 24 || (px >= 18.66 && +cs.fontWeight >= 700);
      if (ratio < minContrast) { minContrast = ratio; minContrastWhat = label(e); }
      if (ratio < (large ? 3 : 4.5)) add('low-contrast', label(e), ratio.toFixed(2) + ':1' + (alpha < 1 ? ' (faded ' + alpha.toFixed(2) + ')' : '') + ' needs ' + (large ? 3 : 4.5));
    }
    // English left showing in another language
    if (!english && /[A-Za-z]{2,}/.test(words) && !e.closest('[lang="en"], .lang-english')) add('untranslated', label(e), words.slice(0, 50));
  }
  // words lying over other words, or over a button they do not belong to
  for (let i = 0; i < texts.length; i++) {
    const a = texts[i];
    for (let j = i + 1; j < texts.length; j++) {
      const b = texts[j];
      if (a.e === b.e || a.e.contains(b.e) || b.e.contains(a.e)) continue;
      const o = meet(a.r, b.r);
      if (o > 0.15 * Math.min(a.r.w * a.r.h, b.r.w * b.r.h)) add('text-overlap', label(a.e) + ' / ' + label(b.e), Math.round(o) + 'px²');
    }
    const own = a.e.closest(controlSel);
    for (const { c, b } of cboxes) {
      if (c === own || c.contains(a.e) || a.e.contains(c)) continue;
      const o = meet(a.r, b);
      if (o > 0.15 * a.r.w * a.r.h) add('text-over-button', label(a.e) + ' / ' + label(c), Math.round(o) + 'px²');
    }
  }
  // a game page must never scroll (home and the family's Levels page may, on a small screen);
  // nothing may ever scroll sideways
  const mayScroll = !!view.querySelector('.home, .levels');
  if (page.side > 1) add('scrolls-sideways', location.hash || '#/', page.side + 'px');
  if (page.down > 1 && !(mayScroll && scrolls)) add('page-scrolls', location.hash || '#/', page.down + 'px');
  return {
    metrics: { smallest: Math.round(smallest), smallestWhat, smallestPart: Math.round(smallestPart), smallestPartWhat, minFont, minFontWhat, minContrast: +minContrast.toFixed(2), minContrastWhat, down: page.down, scrolls, controls: outer.length, lang: d.lang, dir: d.dir },
    issues
  };
})()`;

const findings = [];
async function measure(size, lang, screen, smallestAllowed) {
  let m;
  try { m = await js(MEASURE); } catch (e) { findings.push({ size, lang, screen, kind: 'error', what: String(e.message).slice(0, 200) }); return; }
  if (m.metrics.smallest < smallestAllowed) m.issues.push({ kind: 'small-button', what: m.metrics.smallestWhat, detail: m.metrics.smallest + 'px (rule: ' + smallestAllowed + ')' });
  for (const i of m.issues) findings.push({ size, lang, screen, ...i });
  findings.push({ size, lang, screen, kind: 'metrics', ...m.metrics });
  const dir = join(OUT, size, lang);
  mkdirSync(dir, { recursive: true });
  try {
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    writeFileSync(join(dir, screen + '.png'), Buffer.from(shot.data, 'base64'));
  } catch (e) { findings.push({ size, lang, screen, kind: 'no-screenshot', what: String(e.message).slice(0, 100) }); }
}

try {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await go('#/');
  const games = (await js(`SG.games.map(g => g.key)`)).filter(k => !process.env.GAMES || process.env.GAMES.split(',').includes(k));
  const langs = (await js(`SG.languages.map(l => l.code)`)).filter(c => !process.env.LANGS || process.env.LANGS.split(',').includes(c));
  const started = Date.now();

  for (const [size, w, h, mobile, smallestAllowed, zoom] of SIZES) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
    await send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
    // "Large text": the browser's own text size, which the app's 137.5% follows
    await send('Page.setFontSizes', { fontSizes: { standard: Math.round(16 * zoom), fixed: Math.round(13 * zoom) } });
    for (const lang of langs) {
      await js(`localStorage.clear(); localStorage.setItem('sg.lang', '${lang}'); SG.games.forEach(g => localStorage.setItem('sg.seen.' + g.key, '1'))`);
      const at = (screen) => measure(size, lang, screen, smallestAllowed);
      await go('#/'); await at('home');
      await go('#/settings'); await at('settings');
      await go('#/language'); await at('language');
      await go('#/levels'); await at('levels');
      for (const key of games) try {
        // the first-time page
        await js(`localStorage.removeItem('sg.seen.${key}')`);
        await go('#/' + key); await at(key + '-0-first-time');
        await js(`localStorage.setItem('sg.seen.${key}', '1')`);
        // the game at its first and last step, and its finish
        await go('#/' + key); await at(key + '-1-start');
        // the strongest help (the drawn hand), as a stuck player would see it - in the games that have it
        if (await js(`!!(SG.current().help && SG.current().help.show)`)) {
          await js(`SG.current().help.show(3)`); await sleep(1200); await at(key + '-1b-help-hand');
        }
        await js(`SG.current().step(99)`); await sleep(400); await at(key + '-2-last-step');
        await js(`SG.current().finish()`); await sleep(900); await at(key + '-3-finish'); // (after the panel's fade-in)
        // How to play, from inside the game
        await js(`location.hash = '#/${key}/howto'`); await sleep(400); await at(key + '-4-howto');
      } catch (e) {
        // one screen that would not load must not stop the sweep: noted, and on to the next game
        findings.push({ size, lang, screen: key, kind: 'error', what: String(e.message).slice(0, 200) });
      }
      const done = findings.filter(f => f.size === size && f.lang === lang && f.kind !== 'metrics').length;
      console.log(`${size} ${lang}: ${done} findings  (${Math.round((Date.now() - started) / 1000)}s)`);
      writeFileSync(join(OUT, 'findings-' + RUN + '.json'), JSON.stringify({ errors, findings }, null, 1)); // (kept as it goes)
    }
  }
  await send('Page.setFontSizes', { fontSizes: { standard: 16, fixed: 13 } });
} finally {
  writeFileSync(join(OUT, 'findings-' + RUN + '.json'), JSON.stringify({ errors, findings }, null, 1));
  const real = findings.filter(f => f.kind !== 'metrics');
  const byKind = {};
  for (const f of real) (byKind[f.kind] = byKind[f.kind] || []).push(f);
  console.log('\n' + real.length + ' findings' + (errors.length ? ', ' + errors.length + ' page errors' : ''));
  for (const [kind, list] of Object.entries(byKind)) console.log('  ' + kind + ': ' + list.length);
  ws.close();
  closeEdge();
  server.close();
}
