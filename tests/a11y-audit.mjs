// An accessibility sweep: what a screen reader, a keyboard, "reduce motion" and big or widely
// spaced text meet on every screen. The UX sweep (tests/ux-audit.mjs) measures layout, sizes and
// contrast; the playtest (tests/playtest.mjs) plays every game. This checks, on each screen:
//   - names: every button, link and focusable piece has a name a screen reader can say, from the
//     browser's own accessibility tree; a button's spoken name includes the words it shows
//     (WCAG 2.5.3); pictures that mean something have a name
//   - language: the page says which language it is in (and right to left for Urdu); words in
//     another script are marked with their own language, so a screen reader says them rightly
//   - the page has a title and a heading; the game's status line is announced (a live region)
//   - keyboard: pressing Tab goes through everything, the focused thing always shows a ring
//     (WCAG 2.4.7) and is never hidden behind something else (2.4.11), focus reaches the game's
//     own pieces, and Enter on the first piece does something
//   - "reduce motion" switched on: which movements still play (the app promises to keep still)
//   - text at 200% (1.4.4) and the wider text spacing of WCAG 1.4.12: is anything cut off or
//     pushed off the screen
//
//     node tests/a11y-audit.mjs
//     LANGS=ur GAMES=sorting node tests/a11y-audit.mjs       (just some)
//
// Writes tests/.output/a11y/findings.json and prints a summary. Silent: the browser is muted.
// Needs Node 22+ and Edge or Chrome; no npm packages.
import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { join, dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const OUT = join(HERE, '.output', 'a11y');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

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
const PORT = +(process.env.PORT || 9351);
const sleep = ms => new Promise(r => setTimeout(r, ms));

const PROFILE_DIR = join(HERE, '.output', 'a11y-profile-' + PORT);
const edge = spawn(EDGE, [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE_DIR}`,
  '--no-first-run', '--disable-gpu', '--window-size=1280,800', '--mute-audio', 'about:blank'
], { stdio: 'ignore' });
function closeEdge() {
  if (process.platform !== 'win32') return edge.kill();
  spawnSync('taskkill', ['/F', '/T', '/PID', String(edge.pid)], { stdio: 'ignore' });
  const profile = PROFILE_DIR.replace(/'/g, "''");
  spawnSync('powershell', ['-NoProfile', '-Command', `Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" | Where-Object { $_.CommandLine -like '*${profile}*' } | ForEach-Object { taskkill /F /T /PID $_.ProcessId 2>$null | Out-Null }`], { stdio: 'ignore' });
}

let target;
for (let i = 0; i < 120 && !target; i++) {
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
// (a call the browser never answers - a page caught mid-load - fails after 20 s instead of hanging)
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
  for (let i = 0; i < 100; i++) {
    try {
      if (await js(`document.readyState === 'complete' && document.getElementById('view').children.length > 0`)) break;
    } catch { /* still loading */ }
    await sleep(100);
  }
  await js(`document.fonts.ready.then(() => true)`);
  await sleep(400);
}
async function key(k, shift) {
  const code = { Tab: 9, Enter: 13, ' ': 32, Escape: 27 }[k];
  for (const type of ['rawKeyDown', 'keyUp']) {
    await send('Input.dispatchKeyEvent', { type, key: k, code: k === ' ' ? 'Space' : k, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code, modifiers: shift ? 8 : 0 });
  }
  if (k === 'Enter' || k === ' ') await send('Input.dispatchKeyEvent', { type: 'char', text: k === 'Enter' ? '\r' : ' ' });
}

const findings = [];
const notes = []; // what each screen offers (focus order, motion), for the report
const save = () => writeFileSync(join(OUT, 'findings.json'), JSON.stringify({ errors, findings, notes }, null, 1));
function add(lang, screen, kind, what, detail) { findings.push({ lang, screen, kind, what, detail }); }

// The scripts each language is written in, to spot words in another one
const SCRIPT_OF = String.raw`{
  en: /[A-Za-z]/, hi: /[\u0900-\u097F]/, mr: /[\u0900-\u097F]/, pa: /[\u0A00-\u0A7F]/, ta: /[\u0B80-\u0BFF]/,
  ur: /[\u0600-\u06FF]/, bn: /[\u0980-\u09FF]/, gu: /[\u0A80-\u0AFF]/, te: /[\u0C00-\u0C7F]/
}`;

// Names, labels, language and page checks, in the page
const PAGE = String.raw`(() => {
  const issues = [];
  const add = (kind, what, detail) => issues.push({ kind, what, detail });
  const d = document.documentElement;
  const lang = localStorage.getItem('sg.lang') || 'en';
  const label = el => (el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '') + ' "' + (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40) + '"');
  const shown = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && !el.closest('[hidden],[aria-hidden="true"]'); };
  if (d.lang !== lang) add('page-language', 'html lang', 'says ' + d.lang + ', showing ' + lang);
  if ((lang === 'ur') !== (d.dir === 'rtl')) add('page-direction', 'html dir', 'dir=' + d.dir + ' for ' + lang);
  if (!document.title.trim()) add('no-title', 'document.title', 'empty');
  const view = document.getElementById('view');
  if (!view.querySelector('h1, [role="heading"]')) add('no-heading', 'page', 'no h1 for a screen reader to start from');
  // a button whose spoken name leaves out the words it shows (WCAG 2.5.3 Label in Name)
  for (const el of view.querySelectorAll('button, a, [role="button"]')) {
    if (!shown(el)) continue;
    const aria = (el.getAttribute('aria-label') || '').trim().toLowerCase();
    const seen = (el.innerText || '').trim().replace(/\s+/g, ' ').toLowerCase();
    if (aria && seen && /\p{L}/u.test(seen) && !aria.includes(seen) && !seen.includes(aria)) add('label-not-in-name', label(el), 'shows "' + seen.slice(0, 30) + '", says "' + aria.slice(0, 40) + '"');
  }
  // words in another script, not marked with their language (a screen reader would say them wrongly)
  const SCRIPTS = ${SCRIPT_OF};
  const walker = document.createTreeWalker(view, NodeFilter.SHOW_TEXT);
  const seenParents = new Set();
  while (walker.nextNode()) {
    const t = walker.currentNode, p = t.parentElement;
    const text = t.textContent.trim();
    if (!text || !p || seenParents.has(p) || !shown(p)) continue;
    if (p.closest('[aria-hidden="true"]')) continue;
    const marked = (p.closest('[lang]') || d).getAttribute('lang');
    for (const [code, re] of Object.entries(SCRIPTS)) {
      if (code === 'mr' || code === marked || SCRIPTS[marked] === re || (code === 'hi' && marked === 'mr')) continue;
      if (re.test(text) && (code !== 'en' || /[A-Za-z]{2,}/.test(text))) {
        seenParents.add(p);
        add('language-not-marked', label(p), code + ' words on a ' + marked + ' page, no lang="' + code + '"');
        break;
      }
    }
  }
  // the status line, announced as it changes
  const status = view.querySelector('[role="status"], [aria-live]');
  const inGame = !!view.querySelector('.game-stage, .stage, [data-game]') && location.hash.split('/').length === 2 && !/settings|language|levels|^#\/$/.test(location.hash);
  return { issues, inGame, hasStatus: !!status, title: document.title };
})()`;

// What the focused element is, and whether it shows a ring
const FOCUSED = String.raw`(() => {
  const el = document.activeElement;
  if (!el || el === document.body || el === document.documentElement) return { none: true };
  const r = el.getBoundingClientRect();
  const s = getComputedStyle(el);
  const name = (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  const desc = el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/)[0] : (el.className && el.className.baseVal ? '.' + el.className.baseVal.split(' ')[0] : '')) + (name ? ' "' + name + '"' : '');
  const ring = { outline: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2 ? s.outlineWidth + ' ' + s.outlineColor : '', shadow: s.boxShadow !== 'none' ? s.boxShadow : '', stroke: s.stroke + ' ' + s.strokeWidth, cls: (typeof el.className === 'string' ? el.className : el.className.baseVal) };
  // is it hidden behind something (WCAG 2.4.11)? the middle and the corners, a little inside
  const pts = [[0.5, 0.5], [0.2, 0.2], [0.8, 0.2], [0.2, 0.8], [0.8, 0.8]].map(([fx, fy]) => [r.left + r.width * fx, r.top + r.height * fy]);
  const covered = pts.filter(([x, y]) => { if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return true; const at = document.elementFromPoint(x, y); return at && at !== el && !el.contains(at) && !at.contains(el) && !at.closest('.cue-hand, .cue-ring, .cue-look, .ws-cue-band') && !(el instanceof SVGElement && el.ownerSVGElement && el.ownerSVGElement.contains(at)); }).length;
  const offScreen = r.right < 0 || r.bottom < 0 || r.left > innerWidth || r.top > innerHeight || r.width === 0;
  return { desc, ring, covered, offScreen, piece: !el.closest('.bar, .app-bar, header, .win-actions, .panel-win') && !el.matches('.btn, .bar-btn, a.btn') };
})()`;

// A ring: compare the focused look with the same element after blur
async function ringShows() {
  const on = await js(`(() => { const el = document.activeElement; const s = getComputedStyle(el); window.__f = el; return [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.stroke, s.strokeWidth, s.borderColor, s.backgroundColor].join('|'); })()`);
  const off = await js(`(() => { const el = window.__f; el.blur(); const s = getComputedStyle(el); const v = [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.stroke, s.strokeWidth, s.borderColor, s.backgroundColor].join('|'); return v; })()`);
  return on !== off;
}

// Walk the page with Tab: returns the stops
async function tabWalk(lang, screen, max = 40) {
  // start from the top of the page, as a keyboard user arriving on it would
  await js(`(() => { window.scrollTo(0, 0); let s = document.getElementById('__start'); if (!s) { s = document.createElement('span'); s.id = '__start'; s.tabIndex = -1; document.body.prepend(s); } s.focus(); })()`);
  const stops = [];
  let firstPieceAt = -1;
  for (let i = 0; i < max; i++) {
    await key('Tab');
    await sleep(60);
    const f = await js(FOCUSED);
    if (f.none) { if (i > 0) break; continue; }
    if (stops.length && f.desc === stops[0].desc && i > 1) break; // round again
    stops.push(f);
    if (f.offScreen) add(lang, screen, 'focus-off-screen', f.desc, 'focused but not on the screen');
    if (f.covered >= 3) add(lang, screen, 'focus-hidden', f.desc, 'focused but covered by something else (' + f.covered + ' of 5 points)');
    if (!(await ringShows())) add(lang, screen, 'no-focus-ring', f.desc, 'nothing changes when it is focused');
    if (f.piece && firstPieceAt < 0) firstPieceAt = stops.length;
    // put focus back where the walk was (ringShows blurred it)
    await js(`window.__f && window.__f.focus({ focusVisible: true })`);
  }
  return { stops, firstPieceAt };
}

// Which movements play now (with "reduce motion" on, only short fades should)
const MOTION = String.raw`(() => document.getAnimations().filter(a => a.playState === 'running').map(a => {
  const t = a.effect && a.effect.getTiming ? a.effect.getTiming() : {};
  const el = a.effect && a.effect.target;
  const name = a.animationName || a.transitionProperty || 'script';
  const what = el ? el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/)[0] : (el.className && el.className.baseVal ? '.' + el.className.baseVal.split(' ')[0] : '')) : '?';
  return { name, what, ms: Math.round(+t.duration || 0), forever: t.iterations === Infinity };
}).filter(a => a.forever || a.ms > 400))()`;

// Cut-off text and buttons, for big or widely spaced text
const CUT = String.raw`(() => {
  const out = [];
  const vw = innerWidth, vh = innerHeight;
  const view = document.getElementById('view');
  const label = el => (el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/)[0] : '') + ' "' + (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30) + '"');
  for (const el of view.querySelectorAll('button, a, [role="button"], h1, h2, p, .status, [role="status"]')) {
    const r = el.getBoundingClientRect();
    if (!r.width || el.closest('[hidden],[aria-hidden="true"]') || getComputedStyle(el).visibility === 'hidden') continue;
    const page = document.scrollingElement;
    if (r.right > vw + 1 || r.left < -1) out.push(['off-screen', label(el), Math.round(r.left) + '..' + Math.round(r.right) + ' of ' + vw]);
    else if (r.bottom > Math.max(vh, page.scrollHeight) + 1) out.push(['off-screen', label(el), 'below the page']);
    // words spilling out of their own box, where the box hides them
    const s = getComputedStyle(el);
    if ((s.overflow === 'hidden' || s.overflowX === 'hidden' || s.textOverflow === 'ellipsis') && (el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 2)) out.push(['text-cut-off', label(el), el.scrollWidth + 'x' + el.scrollHeight + ' in ' + el.clientWidth + 'x' + el.clientHeight]);
  }
  const game = !/^#\/(|settings|language|levels)$/.test(location.hash) && !/howto/.test(location.hash);
  if (game && document.scrollingElement.scrollHeight > vh + 2) out.push(['page-scrolls', location.hash, (document.scrollingElement.scrollHeight - vh) + 'px']);
  return out;
})()`;

const SPACING = `* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }`;

try {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Accessibility.enable');
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await go('#/');
  const games = (await js(`SG.games.map(g => g.key)`)).filter(k => !process.env.GAMES || process.env.GAMES.split(',').includes(k));
  const langs = (process.env.LANGS || 'en,ur,ta,hi').split(',');
  const started = Date.now();

  for (const lang of langs) {
    await js(`localStorage.clear(); localStorage.setItem('sg.lang', '${lang}'); SG.games.forEach(g => localStorage.setItem('sg.seen.' + g.key, '1'))`);
    const screens = [['home', '#/'], ['settings', '#/settings'], ['language', '#/language'], ['levels', '#/levels']];
    for (const key of games) screens.push([key + '-first-time', '#/' + key, key], [key + '-play', '#/' + key], [key + '-howto', '#/' + key + '/howto'], [key + '-finish', '#/' + key, 'finish']);
    for (const [screen, hash, extra] of screens) try {
      if (process.env.VERBOSE) console.log('  ' + lang + ' ' + screen);
      const gameKey = screen.split('-')[0];
      if (extra === gameKey) await js(`localStorage.removeItem('sg.seen.${gameKey}')`);
      await go(hash);
      if (extra === gameKey) await js(`localStorage.setItem('sg.seen.${gameKey}', '1')`);
      if (extra === 'finish') { await js(`SG.current().finish()`); await sleep(900); }

      // page, names, language
      const p = await js(PAGE);
      for (const i of p.issues) add(lang, screen, i.kind, i.what, i.detail);
      if (screen.endsWith('-play') && !p.hasStatus) add(lang, screen, 'no-live-status', 'status line', 'what the game says is not announced');
      // the accessibility tree: anything focusable or pressable with no name, or no role
      const tree = (await send('Accessibility.getFullAXTree')).nodes;
      const ROLES = new Set(['button', 'link', 'checkbox', 'radio', 'switch', 'slider', 'textbox', 'menuitem', 'tab', 'option', 'img', 'image']);
      for (const n of tree) {
        if (n.ignored) continue;
        const role = n.role && n.role.value;
        const name = n.name && n.name.value && String(n.name.value).trim();
        const focusable = (n.properties || []).some(pr => pr.name === 'focusable' && pr.value.value);
        if ((ROLES.has(role) || focusable) && !name && role !== 'RootWebArea' && role !== 'WebArea') add(lang, screen, 'no-name', role + (n.backendDOMNodeId ? '#' + n.backendDOMNodeId : ''), 'a screen reader says only "' + role + '"');
        if (focusable && (role === 'generic' || role === 'none' || role === 'StaticText') ) add(lang, screen, 'no-role', (name || '') + ' (' + role + ')', 'focusable, but a screen reader is not told what it is');
      }

      // keyboard (in English, Urdu and Tamil; the same code serves every language)
      if (lang !== 'hi') {
        const walk = await tabWalk(lang, screen);
        notes.push({ lang, screen, tabStops: walk.stops.map(s => s.desc) });
        if (screen.endsWith('-play')) {
          if (walk.firstPieceAt < 0) add(lang, screen, 'pieces-not-reachable', gameKey, 'Tab never reaches the game itself (' + walk.stops.length + ' stops)');
          else {
            // Enter on the first piece: does anything happen?
            await go(hash);
            const WATCH = `(() => { window.__changes = 0; if (window.__watch) window.__watch.disconnect(); window.__watch = new MutationObserver(m => { window.__changes += m.length; }); window.__watch.observe(document.getElementById('view'), { subtree: true, childList: true, attributes: true, characterData: true }); })()`;
            for (let i = 0; i < walk.firstPieceAt; i++) { await key('Tab'); await sleep(40); }
            const which = (await js(FOCUSED)).desc;
            // (watched only from the key press: a cue's own timers could change things before it)
            await js(WATCH);
            await key('Enter');
            await sleep(500);
            let changed = await js(`window.__changes`);
            if (!changed) { await js(WATCH); await key(' '); await sleep(500); changed = await js(`window.__changes`); }
            if (!changed) add(lang, screen, 'enter-does-nothing', which, 'Enter and Space on the first game piece change nothing');
          }
        }
      }
    } catch (e) {
      // one screen that would not load or answer must not stop the sweep
      add(lang, screen, 'error', String(e.message).slice(0, 160), '');
    }
    save();
    console.log(`${lang}: ${findings.filter(f => f.lang === lang).length} findings  (${Math.round((Date.now() - started) / 1000)}s)`);
  }

  // "Reduce motion" switched on: English, every screen
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await js(`localStorage.clear(); localStorage.setItem('sg.lang', 'en'); SG.games.forEach(g => localStorage.removeItem('sg.seen.' + g.key))`);
  for (const key of games) {
    for (const [screen, hash, then] of [[key + '-first-time', '#/' + key], [key + '-play', '#/' + key, 'play'], [key + '-help', '#/' + key, 'help'], [key + '-finish', '#/' + key, 'finish']]) try {
      await go(hash);
      if (then) await js(`localStorage.setItem('sg.seen.${key}', '1')`);
      if (then) await go(hash);
      if (then === 'help') { if (await js(`!!(SG.current().help && SG.current().help.show)`)) await js(`SG.current().help.show(3)`); else continue; }
      if (then === 'finish') await js(`SG.current().finish()`);
      await sleep(700);
      const moving = await js(MOTION);
      for (const m of moving) add('en', screen, 'moves-with-reduce-motion', m.what, m.name + ', ' + (m.forever ? 'forever' : m.ms + 'ms'));
      if (!then) await js(`localStorage.removeItem('sg.seen.${key}')`);
    } catch (e) { add('en', screen, 'error', String(e.message).slice(0, 160), ''); }
  }
  await send('Emulation.setEmulatedMedia', { features: [] });

  // Text at 200%, and WCAG's wider text spacing: English and Tamil, on a tablet held sideways
  await send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 768, deviceScaleFactor: 1, mobile: true });
  for (const [mode, setup] of [['text-200', async () => send('Page.setFontSizes', { fontSizes: { standard: 32, fixed: 26 } })], ['text-spacing', null]]) {
    if (setup) await setup();
    for (const lang of ['en', 'ta']) {
      await js(`localStorage.clear(); localStorage.setItem('sg.lang', '${lang}'); SG.games.forEach(g => localStorage.setItem('sg.seen.' + g.key, '1'))`);
      for (const [screen, hash] of [['home', '#/'], ['settings', '#/settings'], ['levels', '#/levels'], ...games.map(k => [k + '-play', '#/' + k]), ...games.map(k => [k + '-howto', '#/' + k + '/howto'])]) try {
        await go(hash);
        if (mode === 'text-spacing') {
          await js(`(() => { const s = document.createElement('style'); s.textContent = ${JSON.stringify(SPACING)}; document.head.appendChild(s); window.dispatchEvent(new Event('resize')); })()`);
          await sleep(500);
        }
        for (const [kind, what, detail] of await js(CUT)) add(lang, screen, mode + ': ' + kind, what, detail);
      } catch (e) { add(lang, screen, 'error', String(e.message).slice(0, 160), ''); }
      save();
    }
    await send('Page.setFontSizes', { fontSizes: { standard: 16, fixed: 13 } });
  }
} finally {
  save();
  const byKind = {};
  for (const f of findings) (byKind[f.kind] = byKind[f.kind] || []).push(f);
  console.log('\n' + findings.length + ' findings' + (errors.length ? ', ' + errors.length + ' page errors' : ''));
  for (const [kind, list] of Object.entries(byKind).sort((a, b) => b[1].length - a[1].length)) console.log('  ' + kind + ': ' + list.length);
  ws.close();
  closeEdge();
  server.close();
}
