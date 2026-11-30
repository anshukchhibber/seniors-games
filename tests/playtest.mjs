// Play-tests the whole app in a real (headless) browser, using real mouse, touch and keyboard input:
//
//     node tests/playtest.mjs
//
// Needs Node 22+ and Microsoft Edge or Google Chrome. No npm packages.
// Screenshots of every screen (desktop, phone, tablet) are saved to tests/.output/screenshots.
import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
const OUT = join(HERE, '.output');
const SHOTS = join(OUT, 'screenshots');
mkdirSync(SHOTS, { recursive: true });

const EDGE = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome'
].find(existsSync);
if (!EDGE) throw new Error('Could not find Edge or Chrome - add its path to the list at the top of this file.');

// A tiny static file server for the app, on any free port.
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  let file = resolve(ROOT, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
  if (file === ROOT) file = join(ROOT, 'index.html'); // like a real web host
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
const PORT = 9333;

const sleep = ms => new Promise(r => setTimeout(r, ms));
// ONLY=pattern,sorting node tests/playtest.mjs   runs just those parts (see the want(...) blocks below).
const want = part => !process.env.ONLY || process.env.ONLY.split(',').includes(part);
const results = [];
const requested = []; // every address the page asks for (to prove no usage counts leave a test)
const problems = [];
function check(name, ok, extra) {
  results.push((ok ? 'PASS ' : 'FAIL ') + name + (extra ? '  -> ' + extra : ''));
}

const PROFILE_DIR = join(OUT, 'browser-profile');
const edge = spawn(EDGE, [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE_DIR}`,
  '--no-first-run', '--disable-gpu', '--window-size=1280,800',
  '--mute-audio', // the games' sounds are never played out loud while testing
  '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', // a pretend camera, for the photo
  'about:blank'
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
ws.addEventListener('message', ev => {
  const msg = JSON.parse(ev.data);
  if (msg.id && waiting.has(msg.id)) {
    const { resolve, reject } = waiting.get(msg.id);
    waiting.delete(msg.id);
    msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
  } else if (msg.method === 'Runtime.exceptionThrown') {
    problems.push('EXCEPTION: ' + (msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text));
  } else if (msg.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(msg.params.type)) {
    problems.push('CONSOLE ' + msg.params.type + ': ' + msg.params.args.map(a => a.value ?? a.description).join(' '));
  } else if (msg.method === 'Network.requestWillBeSent') {
    requested.push(msg.params.request.url);
  } else if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') {
    problems.push('LOG: ' + msg.params.entry.text + ' ' + (msg.params.entry.url || ''));
  }
});
function send(method, params = {}) {
  const id = nextId++;
  ws.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => waiting.set(id, { resolve, reject }));
}
async function js(expression) {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error('eval failed: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
  return r.result.value;
}
async function shot(name) {
  const r = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(SHOTS, name + '.png'), Buffer.from(r.data, 'base64'));
}
async function viewport(width, height, mobile) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: !!mobile });
  await send('Emulation.setTouchEmulationEnabled', { enabled: !!mobile });
}
let visit = 0;
async function go(hash) {
  await send('Page.navigate', { url: BASE + '?v=' + (++visit) + hash });
  await sleep(250);
  // then wait until the page has really drawn (a slow load must not look like a missing button;
  // up to 10 s, for a busy machine)
  for (let i = 0; i < 100; i++) {
    try {
      if (await js(`document.readyState === 'complete' && document.getElementById('view').children.length > 0`)) break;
    } catch { /* still loading */ }
    await sleep(100);
  }
  await sleep(100);
}
async function mouse(type, x, y, extra = {}) {
  await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1, ...extra });
}
async function click(x, y) {
  await mouse('mousePressed', x, y);
  await mouse('mouseReleased', x, y);
}
async function drag(x1, y1, x2, y2, wobble = 0) {
  await mouse('mousePressed', x1, y1);
  for (let i = 1; i <= 8; i++) {
    const t = i / 8;
    await mouse('mouseMoved', x1 + (x2 - x1) * t + Math.sin(i * 2) * wobble, y1 + (y2 - y1) * t + Math.cos(i * 3) * wobble);
  }
  await mouse('mouseReleased', x2, y2);
}
async function touchDrag(x1, y1, x2, y2) {
  await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x1, y: y1 }] });
  for (let i = 1; i <= 8; i++) {
    const t = i / 8;
    await send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t }] });
  }
  await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
async function tapTouch(x, y) {
  await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}

// Reads the grid + word list from the page and locates every word (test-side solver).
const SOLVE = `(() => {
  const board = document.querySelector('.ws-board');
  const n = +board.style.getPropertyValue('--n');
  const letters = [...board.querySelectorAll('.ws-cell')].map(c => c.textContent);
  const grid = []; for (let r = 0; r < n; r++) grid.push(letters.slice(r * n, r * n + n));
  const rect = board.getBoundingClientRect();
  const cell = board.clientWidth / n;
  const at = (r, c) => ({ x: rect.left + board.clientLeft + (c + 0.5) * cell, y: rect.top + board.clientTop + (r + 0.5) * cell });
  const words = [...document.querySelectorAll('.ws-word')].map(li => li.querySelector(".ws-word-text").textContent);
  const dirs = [[0,1],[1,0],[1,1],[-1,1],[0,-1],[-1,0],[-1,-1],[1,-1]];
  const out = [];
  for (const w of words) {
    let hit = null;
    const L = SG.wordsearch.split(w);
    for (let r = 0; r < n && !hit; r++) for (let c = 0; c < n && !hit; c++) for (const d of dirs) {
      let ok = true;
      for (let i = 0; i < L.length; i++) {
        const rr = r + d[0] * i, cc = c + d[1] * i;
        if (rr < 0 || cc < 0 || rr >= n || cc >= n || grid[rr][cc] !== L[i]) { ok = false; break; }
      }
      if (ok) { hit = { word: w, dir: d, len: L.length, start: at(r, c), end: at(r + d[0] * (L.length - 1), c + d[1] * (L.length - 1)), cell }; break; }
    }
    out.push(hit || { word: w, missing: true });
  }
  return { n, cell, words: out, boardBottom: rect.bottom, boardRight: rect.right, vw: innerWidth, vh: innerHeight, scrollW: document.documentElement.scrollWidth };
})()`;

const foundCount = () => js(`document.querySelectorAll('.ws-word.found').length`);

try {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Network.enable');
  await send('Log.enable');
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });

  await viewport(1280, 800, false);
  await go('#/');
  await js(`localStorage.clear()`);
  // Every game has been opened before (the first-time "How to play" page is tested on its own).
  const seenAll = () => js(`SG.games.forEach(g => localStorage.setItem('sg.seen.' + g.key, '1'))`);
  await seenAll();
  // Opens a game, and jumps it to one of its steps (0 = where every visit starts; in a game with
  // levels, the first level - it would otherwise open where the last test left it). As if each
  // level had been played before: no guided start (that is tested on its own), no faster help.
  const play = async (key, step) => {
    await js(`localStorage.removeItem('sg.level.${key}'); localStorage.removeItem('sg.help.${key}'); localStorage.removeItem('sg.hard.${key}'); localStorage.setItem('sg.reached.${key}', '99')`);
    await go('#/' + key);
    if (step) { await js(`SG.current().step(${step})`); await sleep(150); }
  };
  const statusText = () => js(`document.querySelector('.status').textContent`);
  const centresOf = sel => js(`[...document.querySelectorAll(${JSON.stringify(sel)})].map(t => { const r = t.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })`);
  const noSideScroll = () => js(`document.documentElement.scrollWidth <= innerWidth`);
  const won = () => js(`!!document.querySelector('.panel-win')`);
  // Chooses a language the way a player does: Home's language button, then its name on the Language page
  const chooseLanguage = async name => {
    await go('#/');
    await js(`document.querySelector('.home-language').click()`);
    await sleep(150);
    await js(`[...document.querySelectorAll('.lang-choice')].find(b => b.querySelector('.lang-own').textContent === ${JSON.stringify(name)}).click()`);
    await sleep(250);
  };
  const next = async () => { await js(`document.querySelector('.win-next').click()`); await sleep(250); };

  if (want('classic')) {
  // ---------- Desktop ----------
  await go('#/');
  await shot('01-home-desktop');
  check('home shows one big tile per game, each with its picture and name', await js(`document.querySelectorAll('.tile').length === SG.games.length && SG.games.length >= 6 && [...document.querySelectorAll('.tile')].every(t => t.querySelector('svg') && t.querySelector('.tile-title').textContent.trim().length > 2 && t.offsetHeight >= 150)`));
  check('home: nothing on a tile but its picture and name (no tags, blurbs or separate Play buttons)', await js(`document.querySelectorAll('.tile .btn, .tile p').length === 0`));

  // The first time a game is opened: how to play, and one Start button. Then never again.
  await js(`localStorage.removeItem('sg.seen.tilematch')`);
  await go('#/tilematch');
  check('first time: a game opens with how to play and one big Start button', await js(`!!document.querySelector('.intro') && !document.querySelector('.tm-board') && document.querySelectorAll('.intro button').length === 1 && document.querySelector('.intro-start').offsetHeight >= 72`));
  await shot('02a-intro-first-time');
  await js(`document.querySelector('.intro-start').click()`);
  await sleep(200);
  check('Start begins the game at once, on the same page address', await js(`!!document.querySelector('.tm-board') && location.hash === '#/tilematch'`));
  check('no levels: top right is How to play, and nothing to choose', await js(`document.querySelector('.bar-help').textContent === 'How to play' && !document.querySelector('.bar-level, .level-btn')`));
  await go('#/tilematch');
  check('after that, tapping the game plays it straight away, from level 1 (three pairs)', await js(`!document.querySelector('.intro') && document.querySelectorAll('.tm-tile').length === 6`));
  await go('#/tilematch/hard');
  check('an old level address simply opens the game, at its level', await js(`location.hash === '#/tilematch' && document.querySelectorAll('.tm-tile').length === 6`), await js(`location.hash`));
  await go('#/wordsearch/levels');
  check('an old level-page address opens the game too', await js(`location.hash === '#/wordsearch' && !!document.querySelector('.ws-board')`));
  await go('#/');
  await js(`document.querySelector('.home-settings').click()`);
  await sleep(200);
  check('the settings page has sound and playing hand', await js(`location.hash === '#/settings' && ['On', 'Off', 'Left', 'Right'].every(w => [...document.querySelectorAll('.chooser button')].some(b => b.textContent === w))`));
  await shot('02b-settings');
  // For the family: Settings -> Levels, each game's level a step easier or harder
  await js(`localStorage.removeItem('sg.level.sorting')`);
  await js(`document.querySelector('.settings-levels').click()`);
  await sleep(250);
  const levelsPage = () => js(`[...document.querySelectorAll('.lv-row')].map(r => ({ name: r.querySelector('.lv-name').textContent, where: r.querySelector('.lv-where').textContent, easier: getComputedStyle(r.querySelector('.lv-easier')).visibility, harder: getComputedStyle(r.querySelector('.lv-harder')).visibility }))`);
  {
    const rows = await levelsPage();
    const so = rows.find(r => r.name === 'Sort into Baskets');
    check('Settings -> Levels: Sort into Baskets is at level 1 of 50, with only Harder to press', so && so.where === 'Level 1 of 50' && so.easier === 'hidden' && so.harder === 'visible', JSON.stringify(rows));
    await shot('02c-levels');
    const soRow = `[...document.querySelectorAll('.lv-row')].find(r => r.querySelector('.lv-name').textContent === 'Sort into Baskets')`;
    await js(`${soRow}.querySelector('.lv-harder').click()`); await sleep(120);
    await js(`${soRow}.querySelector('.lv-harder').click()`); await sleep(120);
    await js(`${soRow}.querySelector('.lv-easier').click()`); await sleep(120);
    const after = (await levelsPage()).find(r => r.name === 'Sort into Baskets');
    check('Levels: Harder twice and Easier once is level 2, and the tablet remembers it', after.where === 'Level 2 of 50' && after.easier === 'visible' && (await js(`localStorage.getItem('sg.level.sorting')`)) === '1', JSON.stringify(after));
    await go('#/sorting');
    check('Levels: the game then opens at level 2 (hot and cold)', (await js(`[...document.querySelectorAll('.so-basket-name')].map(n => n.textContent).join()`)) === 'Hot,Cold');
    await js(`localStorage.removeItem('sg.level.sorting')`);
  }
  await go('#/');

  check('home shows the language by its own name, and one tap opens every language, each in its own script', (await js(`document.querySelector('.home-language').textContent`)) === 'English' &&
    await js(`(document.querySelector('.home-language').click(), true)`) && (await sleep(150), true) &&
    await js(`location.hash === '#/language' && SG.languages.length >= 9 && ['English', 'हिंदी', 'ਪੰਜਾਬੀ', 'தமிழ்', 'اردو'].every(name => [...document.querySelectorAll('.lang-own')].some(b => b.textContent === name)) && document.querySelector('.lang-choice[aria-pressed="true"] .lang-own').textContent === 'English'`));
  await shot('05-language-page');
  await go('#/');

  // ---------- Word Search: 50 levels, from 3 words in 5 x 5 to 8 in 10 x 10 ----------
  const wsSize = () => js(`({ n: +document.querySelector('.ws-board').style.getPropertyValue('--n'), words: document.querySelectorAll('.ws-word').length })`);
  for (const [step, n, words] of [[0, 5, 3], [24, 8, 6], [49, 10, 8]]) {
    await play('wordsearch', step);
    const topic1 = await js(`document.querySelector('.ws-topic strong').textContent`);
    const s = await js(SOLVE);
    check(`word search level ${step + 1}: a ${n} x ${n} grid with ${words} words, every one really in it`, s.n === n && s.words.length === words && s.words.every(w => !w.missing), JSON.stringify({ n: s.n, words: s.words.length, missing: s.words.filter(w => w.missing) }));
    check(`word search level ${step + 1}: board fits on screen without scrolling`, s.boardBottom <= s.vh && s.scrollW <= s.vw, `bottom=${s.boardBottom} vh=${s.vh}`);
    if (step === 0) await shot('03-ws-start');

    // Alternate techniques: clean drag, wobbly drag, tap-tap, reversed drag, one-letter-short drag.
    let i = 0;
    for (const w of s.words) {
      const mode = i++ % 5;
      const ux = Math.sign(w.end.x - w.start.x) * w.cell, uy = Math.sign(w.end.y - w.start.y) * w.cell;
      if (mode === 0) await drag(w.start.x, w.start.y, w.end.x, w.end.y);
      else if (mode === 1) await drag(w.start.x + 6, w.start.y - 5, w.end.x - 7, w.end.y + 6, w.cell * 0.3);
      else if (mode === 2) { await click(w.start.x, w.start.y); await sleep(50); await click(w.end.x, w.end.y); }
      else if (mode === 3) await drag(w.end.x, w.end.y, w.start.x, w.start.y);
      else await drag(w.start.x, w.start.y, w.end.x - ux, w.end.y - uy);
      await sleep(40);
      const found = await foundCount();
      check(`word search level ${step + 1}: found ${w.word} (technique ${mode})`, found === i, `found=${found}`);
      if (step === 24 && i === 4) { await sleep(400); await shot('04-ws-midgame'); }
    }
    await sleep(2700);
    check(`word search level ${step + 1}: finish screen, with the found words and one big Next Puzzle button`, await won() && await js(`document.querySelectorAll('.panel-trophies .ws-word.found').length === ${s.words.length} && document.querySelector('.win-next').textContent === 'Next Puzzle' && document.querySelectorAll('.panel-actions > *').length === 1`));
    if (step === 0) {
      await shot('05-ws-win');
      await next();
      const size = await wsSize();
      check('word search: Next Puzzle plays level 2 - another topic, still 5 x 5 - and the tablet remembers it', size.n === 5 && size.words === 3 && (await js(`document.querySelector('.ws-topic strong').textContent`)) !== topic1 && (await js(`localStorage.getItem('sg.level.wordsearch')`)) === '1', JSON.stringify(size));
    }
  }

  // A level that needed real help (the Hint for every word) is played again, just the same; two
  // such levels in a row, and it quietly goes back one
  const wsHelpedThrough = async () => {
    const s = await js(SOLVE);
    for (let k = 0; k < s.words.length; k++) {
      await js(`document.querySelector('.ws-hint').click()`);
      const word = (await statusText()).replace(/^Look for /, '').replace(/\.$/, '');
      const w = s.words.find(x => x.word === word);
      await drag(w.start.x, w.start.y, w.end.x, w.end.y);
    }
    await sleep(2700);
    return s;
  };
  await play('wordsearch', 4);
  {
    const first = await wsHelpedThrough();
    check('word search: a level that needed the Hint for every word is played again', (await won()) && (await js(`localStorage.getItem('sg.level.wordsearch')`)) === '4');
    await next();
    const again = await js(SOLVE);
    check('word search: ...exactly the same puzzle', JSON.stringify(again.words.map(w => w.word)) === JSON.stringify(first.words.map(w => w.word)) && again.n === first.n);
    await wsHelpedThrough();
    check('word search: after two such levels in a row, one level back', (await js(`localStorage.getItem('sg.level.wordsearch')`)) === '3');
  }

  // Help that comes by itself (js/help.js): a soft band along the word's line, then the ring on its
  // first letter, then the hand sliding along it - each found word clears it
  {
    const wsCues = () => js(`({ band: document.querySelectorAll('.ws-cue-band').length, glow: document.querySelectorAll('.ws-word.cue-look').length, ring: document.querySelector('.ws-hint-ring').style.display !== 'none', hand: document.querySelectorAll('.ws-over .demo-hand').length, status: document.querySelector('.status').textContent })`);
    // The very first time: level 1 begins with the help already showing, and it fades away
    await js(`localStorage.removeItem('sg.level.wordsearch'); localStorage.removeItem('sg.help.wordsearch'); localStorage.removeItem('sg.hard.wordsearch'); localStorage.setItem('sg.reached.wordsearch', '-1')`);
    await go('#/wordsearch');
    let c = await wsCues();
    check('word search, first time: the first word starts with its first letter ringed', c.ring && c.band === 0 && c.hand === 0 && c.status.startsWith('Look for '), JSON.stringify(c));
    await shot('06c-ws-guided-start');
    const gs = await js(SOLVE);
    const ringed = gs.words.find(w => w.word === c.status.replace(/^Look for /, '').replace(/\.$/, ''));
    await drag(ringed.start.x, ringed.start.y, ringed.end.x, ringed.end.y);
    await sleep(100);
    c = await wsCues();
    check('word search, first time: the second word gets only the soft band', !c.ring && c.band === 1 && c.glow === 1 && c.hand === 0, JSON.stringify(c));
    const banded = gs.words.find(w => w.word === (gs.words.map(x => x.word).filter(x => x !== ringed.word)[0]));
    await drag(banded.start.x, banded.start.y, banded.end.x, banded.end.y);
    await sleep(100);
    c = await wsCues();
    check('word search, first time: and the third, no help at all', !c.ring && c.band === 0 && c.hand === 0, JSON.stringify(c));
    // Then, stuck: the three steps of help, one after another
    await js(`SG.current().help.next()`); await sleep(100);
    c = await wsCues();
    check('word search help 1: a soft band along the line the word lies on, and the word glows in the list', c.band === 1 && c.glow === 1 && !c.ring && c.hand === 0, JSON.stringify(c));
    await shot('06d-ws-cue-band');
    await js(`SG.current().help.next()`); await sleep(100);
    c = await wsCues();
    check('word search help 2: its first letter ringed, and the word named', c.band === 0 && c.ring && c.status.startsWith('Look for '), JSON.stringify(c));
    await js(`SG.current().help.next()`); await sleep(600);
    c = await wsCues();
    check('word search help 3: the hand slides along the word', c.hand === 1 && c.ring, JSON.stringify(c));
    await shot('06e-ws-cue-hand');
    const last = gs.words.find(w => w.word !== ringed.word && w.word !== banded.word);
    await drag(last.start.x, last.start.y, last.end.x, last.end.y);
    await sleep(100);
    c = await wsCues();
    check('word search help: finding the word clears it all', c.band === 0 && c.hand === 0 && !c.ring, JSON.stringify(c));
  }

  // Wrong selections do nothing harmful; hint works.
  await play('wordsearch');
  let s = await js(SOLVE);
  const w0 = s.words[0];
  { // two letters at right angles to the word, heading towards the middle of the grid so we stay on it
    const mid = s.boardBottom - s.cell * s.n / 2;
    const sx = w0.dir[1] ? 0 : (w0.start.x < s.boardRight - s.cell * s.n / 2 ? s.cell : -s.cell);
    const sy = w0.dir[1] ? (w0.start.y < mid ? s.cell : -s.cell) : 0;
    await drag(w0.start.x, w0.start.y, w0.start.x + sx, w0.start.y + sy);
  }
  check('a non-word selection finds nothing', (await foundCount()) === 0);
  const hintTop = () => js(`Math.round(document.querySelector('.ws-hint').getBoundingClientRect().top)`);
  const hintTop0 = await hintTop();
  await click(w0.start.x, w0.start.y);
  check('tapping a first letter says so in words', (await statusText()).startsWith('First letter: ' + w0.word[0] + '.'), await statusText());
  check('the chosen first letter is clearly drawn (opaque, outlined)', await js(`getComputedStyle(document.querySelector('.ws-preview')).opacity === '1' && document.querySelectorAll('.ws-preview line').length === 2`));
  await shot('06a-ws-first-letter');
  await click(w0.start.x, w0.start.y);
  check('tapping the same letter twice cancels', (await js(`getComputedStyle(document.querySelector('.ws-preview')).display`)) === 'none' && (await statusText()).startsWith('0 of '));
  await js(`document.querySelector('.ws-hint').click()`);
  check('hint circles a letter', (await js(`document.querySelector('.ws-hint-ring').style.display`)) === '');
  check('hint names the word', (await statusText()).startsWith('Look for '));
  await shot('06-ws-hint');
  await sleep(6500);
  check('the hint never times out by itself', (await js(`document.querySelector('.ws-hint-ring').style.display`)) === '' && (await statusText()).startsWith('Look for '));
  { // sideways slip: start one letter to the side of the real first letter, end on the real last letter
    const w = s.words[1];
    const towardsMiddle = (pos, far) => (pos > far ? -s.cell : s.cell);
    const side = w.dir[1] === 0
      ? { x: towardsMiddle(w.start.x, s.boardRight - s.cell * s.n / 2), y: 0 }
      : { x: 0, y: towardsMiddle(w.start.y, s.boardBottom - s.cell * s.n / 2) };
    await click(w.start.x + side.x, w.start.y + side.y);
    await click(w.end.x, w.end.y);
    check('a first letter one square to the side is forgiven', (await foundCount()) === 1, w.word);
  }
  check('the Hint button never moves as the status line changes', (await hintTop()) === hintTop0, `${hintTop0} -> ${await hintTop()}`);

  // How to play, opened mid-game, keeps the game waiting underneath
  const gridBefore = await js(`document.querySelector('.ws-board').textContent`);
  await js(`document.querySelector('.bar-help').click()`);
  await sleep(250);
  check('How to play opens over the game, with a hand showing the move and a Back button', await js(`location.hash === '#/wordsearch/howto' && !!document.querySelector('.intro .demo-hand') && document.querySelector('.intro-start').textContent === 'Back' && document.querySelector('.stage').hidden`));
  await shot('06b-ws-howto');
  await js(`document.querySelector('.intro-start').click()`);
  await sleep(250);
  check('Back returns to the same puzzle, as it was left', (await js(`document.querySelector('.ws-board').textContent`)) === gridBefore && (await foundCount()) === 1 && (await js(`location.hash`)) === '#/wordsearch');
  await js(`location.hash = '#/wordsearch/howto'`);
  await sleep(200);
  await js(`history.back()`);
  await sleep(250);
  check('the tablet Back button from How to play also returns to the same puzzle', (await js(`document.querySelector('.ws-board').textContent`)) === gridBefore && (await foundCount()) === 1);

  // Keyboard play
  await play('wordsearch');
  s = await js(SOLVE);
  const kw = s.words[0];
  await js(`document.querySelector('.ws-board').focus()`);
  const key = async k => { for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: k, code: k === ' ' ? 'Space' : k, windowsVirtualKeyCode: { ArrowRight: 39, ArrowDown: 40, Enter: 13 }[k] }); };
  const toCell = p => ({ r: Math.round((p.y - kw.start.y) / s.cell), c: Math.round((p.x - kw.start.x) / s.cell) });
  const origin = await js(`(() => { const b = document.querySelector('.ws-board'); const r = b.getBoundingClientRect(); return { x: r.left + b.clientLeft, y: r.top + b.clientTop }; })()`);
  const startRC = { r: Math.floor((kw.start.y - origin.y) / s.cell), c: Math.floor((kw.start.x - origin.x) / s.cell) };
  check('tabbing to the grid shows the keyboard cursor', await js(`!!document.querySelector(".ws-cell.cursor") && document.querySelector(".ws-board").classList.contains("keys")`));
  for (let i = 0; i < startRC.c; i++) await key('ArrowRight');
  for (let i = 0; i < startRC.r; i++) await key('ArrowDown');
  await key('Enter');
  const delta = toCell(kw.end);
  for (let i = 0; i < delta.c; i++) await key('ArrowRight');
  for (let i = 0; i < delta.r; i++) await key('ArrowDown');
  await key('Enter');
  check('keyboard can find a word', (await foundCount()) === 1);

  // Stress the puzzle builder, at every step
  // (every level at every grid size is also built by tests/check-levels.mjs)
  const stress = () => js(`(() => { const d = document.createElement('div'); document.body.appendChild(d); const g = SG.wordsearch.mount(d); const t = performance.now(); let n = 0; for (let i = 0; i < 3; i++) SG.levelsOf('wordsearch').forEach((x, k) => { g.step(k); n++; }); const e = performance.now() - t; g.destroy(); d.remove(); return e / n; })()`);
  check('word search: every level builds without error', true, (await stress()).toFixed(2) + ' ms each');

  // ---------- Tile Match (desktop): 40 levels - 3 pairs up to 12, then threes ----------
  const tmState = () => js(`(() => {
    const t = [...document.querySelectorAll('.tm-tile')];
    return t.map(x => { const r = x.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, face: x.querySelector('.tm-face').textContent }; });
  })()`);
  const tmMatchAll = async (list, group, label) => {
    const tiles = await tmState();
    let n = 0;
    for (const set of list) {
      for (const k of set) { await click(tiles[k].x, tiles[k].y); if (k === set[0]) await click(tiles[k].x, tiles[k].y); } // an accidental double tap is harmless
      n++;
      const matched = await js(`document.querySelectorAll('.tm-tile.matched').length`);
      if (matched !== n * group) { check(`${label}: set ${n} matched`, false, 'matched=' + matched); break; }
      if (label === 'tile match level 21' && n === 3) { await sleep(300); await shot('08-tm-midgame'); }
    }
  };
  const tmSets = async () => { const by = {}; (await tmState()).forEach((t, i) => (by[t.face] = by[t.face] || []).push(i)); return Object.values(by); };
  for (const [step, group, sets] of [[0, 2, 3], [20, 2, 10], [34, 3, 6]]) {
    const label = `tile match level ${step + 1}`;
    await play('tilematch', step);
    const info = await js(`(() => { const t = [...document.querySelectorAll('.tm-tile')]; const b = document.querySelector('.tm-board').getBoundingClientRect(); return { count: t.length, size: t[0].offsetWidth, bottom: b.bottom, vh: innerHeight }; })()`);
    check(`${label}: all ${group * sets} pictures show at once, big, and fit`, info.count === group * sets && info.size >= 64 && info.bottom <= info.vh, JSON.stringify(info));
    if (step === 20) await shot('07-tm-step3-start');
    const tiles = await tmState();
    const list = await tmSets();
    check(`${label}: every picture appears exactly ${group} times`, list.length === sets && list.every(p => p.length === group));
    check(`${label}: says what to do, in a few words`, (await statusText()) === (group === 3 ? 'Tap three that are the same.' : 'Tap two that are the same.'), await statusText());
    // Two that differ: a little shake, let go, nothing counted
    const a = list[0][0], b = list[1][0];
    await click(tiles[a].x, tiles[a].y);
    check(`${label}: a tapped picture is picked up and named`, await js(`document.querySelectorAll('.tm-tile.picked').length === 1`) && (await statusText()).startsWith(tiles[a].face === '🍎' ? 'Apple' : ''), await statusText());
    await click(tiles[b].x, tiles[b].y);
    check(`${label}: two that differ are let go gently, and nothing is counted`, (await statusText()) === 'Not the same. Try again.' && (await js(`document.querySelectorAll('.tm-tile.matched').length`)) === 0 && await js(`document.querySelectorAll('.tm-tile.picked').length === 0`), await statusText());
    await tmMatchAll(list, group, label);
    await sleep(2300);
    check(`${label}: finish screen appears`, await won(), await js(`(document.querySelector('.panel-text') || {}).textContent || document.querySelector('.status').textContent`));
    if (step === 20) await shot('09-tm-win');
    if (step === 0) {
      check('tile match: the finish button says More Pictures', (await js(`document.querySelector('.win-next').textContent`)) === 'More Pictures');
      await next();
      check('tile match: More Pictures plays level 2 - three new pairs - and the tablet remembers it', (await js(`document.querySelectorAll('.tm-tile').length`)) === 6 && (await js(`localStorage.getItem('sg.level.tilematch')`)) === '1');
    }
  }
  // Help that comes by itself: a glow on a picture, then it is picked up with a ring round its
  // partner, then the hand taps the partner; a match clears it all
  await play('tilematch', 8);
  {
    const cues = () => js(`({ look: document.querySelectorAll('.tm-tile.cue-look').length, picked: document.querySelectorAll('.tm-tile.picked').length, ring: document.querySelectorAll('.tm-tile.cue-ring').length, hand: [...document.querySelectorAll('.tm-tile.cue-hand .cue-tap')].filter(h => getComputedStyle(h).display === 'block').length })`);
    await js(`SG.current().help.next()`); await sleep(100);
    let c = await cues();
    check('tile match help 1: a soft glow on one picture', c.look === 1 && c.picked === 0 && c.ring === 0, JSON.stringify(c));
    await js(`SG.current().help.next()`); await sleep(100);
    c = await cues();
    check('tile match help 2: it is picked up, with a ring round its partner', c.look === 0 && c.picked === 1 && c.ring === 1, JSON.stringify(c));
    await js(`SG.current().help.next()`); await sleep(100);
    c = await cues();
    check('tile match help 3: the hand taps the partner', c.ring === 1 && c.hand === 1, JSON.stringify(c));
    await shot('09b-tm-cue-hand');
    await js(`document.querySelector('.tm-tile.cue-hand').click()`); await sleep(150);
    c = await cues();
    check('tile match help: the match clears it all', (await js(`document.querySelectorAll('.tm-tile.matched').length`)) === 2 && c.look + c.ring + c.hand === 0, JSON.stringify(c));
  }
  await play('tilematch');
  {
    const tiles = await tmState();
    const boardTop = await js(`Math.round(document.querySelector('.tm-board').getBoundingClientRect().top)`);
    await click(tiles[0].x, tiles[0].y);
    await sleep(700);
    await click(tiles[0].x, tiles[0].y);
    check('tapping a picked picture again lets it go', await js(`document.querySelectorAll('.tm-tile.picked').length === 0`));
    check('the tiles never move as the status line changes', (await js(`Math.round(document.querySelector('.tm-board').getBoundingClientRect().top)`)) === boardTop);
  }

  // ---------- Number Hunt (desktop): 30 levels, 5 kites up to 30 ----------
  const nhState = () => js(`(() => {
    const tiles = [...document.querySelectorAll('.nh-tile')];
    const b = document.querySelector('.nh-board').getBoundingClientRect();
    const where = {};
    tiles.forEach(t => { const r = t.getBoundingClientRect(); where[t.textContent] = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    const rects = tiles.map(t => t.getBoundingClientRect());
    let overlap = false, outside = false;
    rects.forEach((a, i) => {
      if (a.left < b.left - 1 || a.right > b.right + 1 || a.top < b.top - 1 || a.bottom > b.bottom + 1) outside = true;
      rects.slice(i + 1).forEach(c => { if (Math.hypot(a.x - c.x, a.y - c.y) < a.width - 1) overlap = true; });
    });
    return { count: tiles.length, numbers: tiles.map(t => +t.textContent).sort((a, b) => a - b), where, cell: tiles[0].offsetWidth, overlap, outside,
      top: Math.round(b.top), bottom: b.bottom, vh: innerHeight, vw: innerWidth, scrollW: document.documentElement.scrollWidth,
      font: parseFloat(getComputedStyle(tiles[0].querySelector('.nh-num')).fontSize) };
  })()`);
  const nhTarget = () => js(`document.querySelector('.nh-target-number').textContent`);
  for (const [step, expected] of [[8, 10], [21, 20], [29, 30]]) {
    const label = `numbers level ${step + 1}`;
    await play('numbers', step);
    const st = await nhState();
    check(`${label}: shows 1 to ${expected}, each exactly once`, st.count === expected && st.numbers.every((n, i) => n === i + 1));
    check(`${label}: big round numbers, and everything fits`, st.cell >= 64 && st.font >= 19 && st.bottom <= st.vh && st.scrollW <= st.vw, `size=${st.cell} font=${st.font} bottom=${st.bottom}`);
    check(`${label}: scattered, but no two numbers overlap and none leaves the board`, !st.overlap && !st.outside);
    if (step === 29) await shot('21-nh-last-step-start');

    await click(st.where[5].x, st.where[5].y);
    check(`${label}: tapping another number is met gently, and changes nothing`, (await statusText()) === 'That is 5. Find 1.' && (await js(`document.querySelectorAll('.nh-tile.done').length`)) === 0, await statusText());
    check(`${label}: ...and the Find kite gives a little bounce: "this one"`, await js(`document.querySelector('.nh-target-kite').classList.contains('nh-bump')`));
    check(`${label}: no colour comes twice until all eight are used, and next numbers never share one`, await js(`(() => { const byN = {}; document.querySelectorAll('.nh-tile').forEach(t => { byN[+t.querySelector('.nh-num').textContent] = t.querySelector('.nh-diamond').getAttribute('fill'); }); const c = []; for (let n = 1; n <= ${expected}; n++) c.push(byN[n]); return c.every((x, i) => i === 0 || x !== c[i - 1]) && new Set(c.slice(0, 8)).size === Math.min(8, c.length); })()`));
    await js(`document.querySelector('.nh-hint').click()`);
    check(`${label}: Show Me circles the next number`, await js(`[...document.querySelectorAll('.nh-tile.hinting')].map(t => t.textContent).join() === '1'`) && (await statusText()) === '1 is circled.');
    if (step === 8) await shot('20-nh-hint');

    for (let n = 1; n <= expected; n++) {
      await click(st.where[n].x, st.where[n].y);
      if (n % 7 === 0) await click(st.where[n].x, st.where[n].y); // accidental double tap on a found number
      if (n === 3) {
        check(`${label}: the big number shows what to find next`, (await nhTarget()) === '4' && (await statusText()) === 'Good! 3 of ' + expected + '.', await statusText());
        check(`${label}: the hint clears once its number is found`, (await js(`document.querySelectorAll('.nh-tile.hinting').length`)) === 0);
        await js(`location.hash = '#/numbers/howto'`);
        await sleep(200);
        await js(`history.back()`);
        await sleep(200);
        check(`${label}: after How to play, the kites are just as they were`, (await nhTarget()) === '4' && (await js(`document.querySelectorAll('.nh-tile.done').length`)) === 3);
      }
      if (step === 21 && n === 14) await shot('22-nh-midgame');
    }
    const after = await nhState();
    check(`${label}: the grid never moved during play`, after.top === st.top, `${st.top} -> ${after.top}`);
    check(`${label}: out-of-order taps never counted`, (await js(`document.querySelectorAll('.nh-tile.done').length`)) === expected);
    await sleep(2700);
    check(`${label}: finish screen appears`, await won(), await js(`(document.querySelector('.panel-text') || {}).textContent`));
    if (step === 8) {
      await shot('23-nh-win');
      check('numbers: the finish button says More Kites', (await js(`document.querySelector('.win-next').textContent`)) === 'More Kites');
      await next();
      check('numbers: one Show Me in ten is fine - More Kites plays level 10', (await nhState()).count === 10 && (await js(`localStorage.getItem('sg.level.numbers')`)) === '9');
    }
  }
  // Show Me for three of five kites: real help, so the same level again
  await play('numbers');
  {
    const st = await nhState();
    for (let n = 1; n <= 5; n++) {
      if (n <= 3) await js(`document.querySelector('.nh-hint').click()`);
      await click(st.where[n].x, st.where[n].y);
    }
    await sleep(2700);
    await next();
    check('numbers: after Show Me for three of five, the same level again (5 kites)', (await nhState()).count === 5 && (await js(`localStorage.getItem('sg.level.numbers')`)) === '0');
  }
  // Help that comes by itself: a glow on the part of the sky, then the circle, then the hand
  await play('numbers', 8);
  {
    const cues = () => js(`({ area: document.querySelectorAll('.nh-cue-area.on').length, ring: [...document.querySelectorAll('.nh-tile.hinting')].map(t => t.textContent).join(), hand: [...document.querySelectorAll('.nh-tile.cue-hand')].map(t => t.textContent).join() })`);
    await js(`SG.current().help.next()`); await sleep(100);
    let c = await cues();
    check('number hunt help 1: a soft glow on the part of the sky with the 1', c.area === 1 && c.ring === '' && c.hand === '', JSON.stringify(c));
    await shot('20b-nh-cue-area');
    await js(`SG.current().help.next()`); await sleep(100);
    c = await cues();
    check('number hunt help 2: the 1 is circled', c.area === 0 && c.ring === '1' && (await statusText()) === '1 is circled.', JSON.stringify(c));
    await js(`SG.current().help.next()`); await sleep(100);
    c = await cues();
    check('number hunt help 3: the hand taps the 1', c.hand === '1', JSON.stringify(c));
    const st = await nhState();
    await click(st.where[1].x, st.where[1].y); await sleep(100);
    c = await cues();
    check('number hunt help: finding it clears it all', c.area === 0 && c.ring === '' && c.hand === '', JSON.stringify(c));
  }
  // Bengali (and Marathi, Gujarati, Urdu): the kites in the language's own digits, and the one to
  // find in 1 2 3 too, small, under it
  await js(`SG.setLang('bn')`);
  await play('numbers');
  check('Bengali number hunt: the kites in Bengali digits, and the one to find in 1 2 3 too', await js(`[...document.querySelectorAll('.nh-tile .nh-num')].every(n => /^[০-৯]+$/.test(n.textContent)) && document.querySelector('.nh-target-number').textContent === '১' && document.querySelector('.nh-target-latin').textContent === '1'`));
  await shot('23b-nh-bengali-digits');
  await js(`SG.setLang('en')`);

  // ---------- Hindi ----------
  await chooseLanguage('हिंदी');
  check('Hindi: the whole home page switches', await js(`document.documentElement.lang === 'hi' && document.querySelector('.home-title').textContent === 'सनी गेम्स' && [...document.querySelectorAll('.tile-title')].every(n => /[ऀ-ॿ]/.test(n.textContent))`));
  await shot('30-hi-home');
  check('Hindi: words split into aksharas, not characters', await js(`JSON.stringify(['रिश्तेदार', 'इंद्रधनुष', 'बुज़ुर्ग', 'कठफोड़वा'].map(w => SG.wordsearch.split(w).join(' '))) === JSON.stringify(['रि श्ते दा र', 'इं द्र ध नु ष', 'बु ज़ु र्ग', 'क ठ फो ड़ वा'])`));
  check('Hindi: every word in every topic has at least 3 aksharas', await js(`SG.themes.hi.every(t => t.words.length >= 10 && t.words.every(w => SG.wordsearch.split(w).length >= 3))`));
  for (const [step, words] of [[0, 3], [49, 8]]) {
    await play('wordsearch', step);
    const hs = await js(SOLVE);
    check(`Hindi word search level ${step + 1}: every word is really in the grid`, hs.words.length === words && hs.words.every(w => !w.missing), JSON.stringify(hs.words.filter(w => w.missing)));
    const letter = await js(`parseFloat(getComputedStyle(document.querySelector('.ws-cell')).fontSize)`);
    check(`Hindi word search level ${step + 1}: aksharas are big and the board fits`, letter >= 19 && hs.boardBottom <= hs.vh && hs.scrollW <= hs.vw, 'letter=' + letter);
    let k = 0;
    for (const w of hs.words) {
      if (k % 2) { await click(w.start.x, w.start.y); await click(w.end.x, w.end.y); }
      else await drag(w.start.x, w.start.y, w.end.x, w.end.y);
      k++;
      if (k === 1) check(`Hindi word search level ${step + 1}: the status line speaks Hindi`, (await statusText()).includes('मिल गया'), await statusText());
      if (step === 49 && k === 5) { await sleep(400); await shot('32-hi-ws-midgame'); }
    }
    check(`Hindi word search level ${step + 1}: all words found by drag and by tap-tap`, (await foundCount()) === hs.words.length, 'found=' + await foundCount());
    await sleep(2700);
    check(`Hindi word search level ${step + 1}: finish screen in Hindi`, (await js(`(document.querySelector('.panel-title') || {}).textContent`)) === 'शाबाश!' && (await js(`document.querySelector('.win-next').textContent`)) === 'अगली पहेली');
    if (step === 0) await shot('33-hi-ws-win');
  }
  check('Hindi word search: every level builds without error', true, (await stress()).toFixed(2) + ' ms each');
  await play('tilematch', 30);
  {
    // (threes) two the same, then one that is not: only that one shakes, the two stay picked
    const faces = await js(`[...document.querySelectorAll('.tm-tile')].map(t => t.querySelector('.tm-face').textContent)`);
    const same = faces.map((f, i) => f === faces[0] ? i : -1).filter(i => i >= 0), odd = faces.findIndex(f => f !== faces[0]);
    const tapTile = async i => { await js(`document.querySelectorAll('.tm-tile')[${i}].click()`); await sleep(350); };
    // (the guided start may already have picked up the first one for the player)
    if (!(await js(`document.querySelectorAll('.tm-tile.picked').length`))) await tapTile(same[0]);
    await tapTile(same[1]);
    await js(`document.querySelectorAll('.tm-tile')[${odd}].click()`); await sleep(100);
    check('tile match threes: a wrong third tile shakes alone - the right two stay picked', await js(`document.querySelectorAll('.tm-tile.picked').length === 2 && document.querySelectorAll('.tm-tile')[${odd}].classList.contains('tm-nope')`), await statusText());
    await play('tilematch', 30);
  }
  {
    const tiles = await tmState();
    const classic = ['🍎', '🍇', '🚗', '⚽', '🎁', '🐢', '🌈', '🐱', '✈️'];
    check('Hindi tile match: uses the Indian picture set', tiles.every(t => !classic.includes(t.face)), tiles.map(t => t.face).join(' '));
    await click(tiles[0].x, tiles[0].y);
    check('Hindi tile match: names the picture in Hindi', /[ऀ-ॿ]/.test(await js(`document.querySelector('.tm-tile').getAttribute('aria-label')`)) && (await statusText()).includes('दो और'), await statusText());
    await sleep(300);
    await shot('34-hi-tilematch');
  }
  await play('numbers');
  check('Hindi number hunt: instructions in Hindi', (await js(`document.querySelector('.nh-target-label').textContent`)) === 'ढूँढ़िए' && (await js(`document.querySelector('.nh-hint').textContent`)) === 'दिखाइए');
  await viewport(390, 844, true);
  await play('wordsearch', 49);
  {
    const hs = await js(SOLVE);
    const letter = await js(`parseFloat(getComputedStyle(document.querySelector('.ws-cell')).fontSize)`);
    check('Hindi on a phone: a smaller grid keeps aksharas at least 19px', hs.cell >= 42 && letter >= 19 && hs.scrollW <= hs.vw && hs.words.every(w => !w.missing), `n=${hs.n} cell=${hs.cell.toFixed(1)} letter=${letter}`);
    await touchDrag(hs.words[0].start.x, hs.words[0].start.y, hs.words[0].end.x, hs.words[0].end.y);
    check('Hindi on a phone: touch-drag finds a word', (await foundCount()) === 1);
    await sleep(400);
    await shot('35-hi-ws-phone');
  }
  await go('#/');
  await shot('36-hi-home-phone');
  check('Hindi on a phone: home has no sideways scroll', await noSideScroll());
  await chooseLanguage('English');
  check('switching back to English works', await js(`document.documentElement.lang === 'en' && document.querySelector('.home-title').textContent === 'Sunny Games'`));

  // ---------- Phone (touch) ----------
  await viewport(390, 844, true);
  await go('#/');
  await shot('10-home-phone');
  check('phone: home has no sideways scroll', await noSideScroll());
  await play('wordsearch');
  s = await js(SOLVE);
  await shot('12-ws-phone');
  check('phone: no sideways scroll in word search', s.scrollW <= s.vw, `${s.scrollW} vs ${s.vw}`);
  check('phone: letters are a comfortable size', s.cell >= 38, 'cell=' + s.cell.toFixed(1));
  check('phone: the top bar shows Home and How to play in full', await js(`[...document.querySelectorAll('.bar .btn-text, .bar-home')].every(b => b.scrollWidth <= b.clientWidth + 1)`));
  await touchDrag(s.words[0].start.x, s.words[0].start.y, s.words[0].end.x, s.words[0].end.y);
  check('phone: touch-drag finds a word', (await foundCount()) === 1);
  await tapTouch(s.words[1].start.x, s.words[1].start.y);
  await sleep(60);
  await tapTouch(s.words[1].end.x, s.words[1].end.y);
  check('phone: tap-tap finds a word', (await foundCount()) === 2);
  for (const w of s.words.slice(2)) await touchDrag(w.start.x, w.start.y, w.end.x, w.end.y);
  check('phone: grid never moved while words were being found', (await foundCount()) === s.words.length);
  check('phone: page did not scroll while dragging', (await js(`pageYOffset`)) === 0);
  await sleep(400);
  await shot('13-ws-phone-midgame');
  check('phone: Hint button is on screen without scrolling', (await js(`document.querySelector(".ws-foot .btn").getBoundingClientRect().bottom`)) <= 844);
  await viewport(390, 700, true); // same phone with the browser toolbars showing
  for (let k = 0; k < 6; k++) { // several levels, since the word list height varies
    await play('wordsearch', 20 + k);
    s = await js(SOLVE);
    const letter = await js(`parseFloat(getComputedStyle(document.querySelector('.ws-cell')).fontSize)`);
    if (s.cell < 34 || letter < 19 || s.scrollW > s.vw) check('short phone: letters stay readable', false, `cell=${s.cell.toFixed(1)} letter=${letter}`);
  }
  check('short phone: letters stay readable (6 levels)', true);
  await shot('14a-ws-short-phone');
  await viewport(390, 844, true);
  await play('wordsearch', 49);
  s = await js(SOLVE);
  await shot('14-ws-last-step-phone');
  check('phone: the biggest puzzle still fits the width', s.scrollW <= s.vw, 'cell=' + s.cell.toFixed(1));
  check('phone: the biggest puzzle uses a smaller grid so letters stay at least 19px', s.n <= 10 && (await js(`parseFloat(getComputedStyle(document.querySelector('.ws-cell')).fontSize)`)) >= 19, 'n=' + s.n);
  for (const step of [26, 37]) {
    await play('tilematch', step);
    await shot('15-tm-step' + (step + 1) + '-phone');
    const info = await js(`({ count: document.querySelectorAll('.tm-tile').length, size: document.querySelector('.tm-tile').offsetWidth, bottom: document.querySelector('.tm-board').getBoundingClientRect().bottom, vh: innerHeight })`);
    check(`phone: tile match level ${step + 1} - all 24 pictures, at least 64px, all on screen`, info.count === 24 && info.size >= 64 && info.bottom <= info.vh && await noSideScroll(), JSON.stringify(info));
  }
  { // a finger that slides 30px while pressing (tremor) must still count as a tap
    const t = await js(`(() => { const r = document.querySelector('.tm-tile').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    await touchDrag(t.x - 15, t.y - 10, t.x + 15, t.y + 12);
    check('phone: a drifting finger still picks up the picture', await js(`document.querySelector('.tm-tile').classList.contains('picked')`));
    const centred = await js(`(() => { const b = document.querySelector('.tm-board').getBoundingClientRect(); return { above: b.top, below: innerHeight - b.bottom }; })()`);
    check('phone: the tiles sit in the middle of the screen, within easy reach', centred.below < centred.above + 80, JSON.stringify(centred));
  }
  await viewport(360, 640, true);
  await play('tilematch', 37);
  {
    const info = await js(`({ count: document.querySelectorAll('.tm-tile').length, size: document.querySelector('.tm-tile').offsetWidth })`);
    check('small phone: tile match deals fewer pictures rather than tiny ones', info.size >= 64 && info.count >= 12 && await noSideScroll(), JSON.stringify(info));
    await shot('15b-tm-small-phone');
  }
  await viewport(390, 844, true);
  await play('numbers', 29);
  {
    const st = await nhState();
    check('phone: Number Hunt uses fewer, bigger numbers instead of tiny ones', st.count <= 30 && st.count >= 12 && st.cell >= 64 && !st.overlap && !st.outside && st.scrollW <= st.vw, `count=${st.count} size=${st.cell}`);
    check('phone: Show Me button is on screen', (await js(`document.querySelector('.nh-hint').getBoundingClientRect().bottom`)) <= 844);
    await touchDrag(st.where[1].x - 10, st.where[1].y - 8, st.where[1].x + 10, st.where[1].y + 9);
    check('phone: a drifting finger still counts on a number', (await nhTarget()) === '2');
    await tapTouch(st.where[2].x, st.where[2].y);
    await tapTouch(st.where[3].x, st.where[3].y);
    await shot('24-nh-phone');
  }
  check('long-press cannot select text or open a link preview', await js(`getComputedStyle(document.body).userSelect === 'none' && [...document.querySelectorAll('a')].every(a => a.getAttribute('draggable') === 'false')`));

  // ---------- Tablet ----------
  await viewport(1024, 768, true);
  await play('wordsearch', 24);
  s = await js(SOLVE);
  await shot('16-ws-tablet-landscape');
  check('tablet landscape: board fits', s.boardBottom <= s.vh && s.scrollW <= s.vw, `bottom=${s.boardBottom}`);
  check('right hand (default): word list is to the right of the grid', await js(`document.querySelector('.ws-info').getBoundingClientRect().left > document.querySelector('.ws-board').getBoundingClientRect().right`));
  await go('#/settings');
  await js(`[...document.querySelectorAll('button')].find(b => b.textContent === 'Left').click()`);
  await shot('16a-settings-tablet-landscape');
  await play('wordsearch', 24);
  check('left hand: word list and Hint move to the left of the grid', await js(`document.querySelector('.ws-hint').getBoundingClientRect().right < document.querySelector('.ws-board').getBoundingClientRect().left`));
  await shot('16b-ws-left-handed');
  await go('#/settings');
  await js(`[...document.querySelectorAll('button')].find(b => b.textContent === 'Right').click()`);
  await play('tilematch', 37);
  await shot('17-tm-last-step-tablet-landscape');
  await viewport(1024, 690, true); // tablet with browser toolbars showing
  await play('wordsearch', 49);
  s = await js(SOLVE);
  await touchDrag(s.words[0].start.x, s.words[0].start.y, s.words[0].end.x, s.words[0].end.y);
  await shot('17b-ws-short-landscape');
  check('short landscape: the biggest puzzle and the Hint button both fit', s.boardBottom <= s.vh && (await js(`document.querySelector(".ws-foot .btn").getBoundingClientRect().bottom`)) <= s.vh, 'cell=' + s.cell.toFixed(1));
  check('touch play never shows the keyboard focus ring', !(await js(`document.querySelector(".ws-board").classList.contains("keys")`)));
  await viewport(768, 1024, true);
  await play('wordsearch', 49);
  s = await js(SOLVE);
  await shot('18-ws-tablet-portrait');
  check('tablet portrait: board + hint button fit', (await js(`document.querySelector('.ws-foot .btn').getBoundingClientRect().bottom`)) <= s.vh);
  await play('tilematch', 20);
  await shot('19-tm-tablet-portrait');
  await go('#/');
  await shot('19a-home-tablet-portrait');
  check('tablet portrait: home has no sideways scroll', await noSideScroll());
  await play('numbers', 29);
  {
    const st = await nhState();
    check('tablet portrait: all 30 numbers, big', st.count === 30 && st.cell >= 80 && !st.overlap && st.scrollW <= st.vw, `count=${st.count} size=${st.cell}`);
    await shot('19b-nh-tablet-portrait');
  }

  // Back button behaviour
  await viewport(1280, 800, false);
  await go('#/');
  // tapped, as a player would (the browser's Back skips pages that were never tapped into)
  const tile = (await centresOf('.tile[data-game="tilematch"]'))[0];
  await click(tile.x, tile.y); await sleep(250);
  const help = (await centresOf('.bar-help'))[0];
  await click(help.x, help.y); await sleep(250);
  await js(`history.back()`); await sleep(250);
  check('Back from How to play goes to the game', (await js(`location.hash`)) === '#/tilematch' && await js(`!!document.querySelector('.tm-board') && !document.querySelector('.stage').hidden`));
  await js(`history.back()`); await sleep(250);
  check('Back from the game goes home, not out of the app', (await js(`location.hash`)) === '#/' && await js(`!!document.querySelector('.tiles')`), await js(`location.href + ' tiles=' + !!document.querySelector('.tiles') + ' len=' + history.length`));
  } // classic

  // ---------- Repeat the Pattern ----------
  if (want('pattern')) {
    await viewport(1280, 800, false);

    // Presses Watch and notes which pads light up, the way a player would.
    const watchAndRecord = async () => {
      await js(`document.querySelector('.pt-watch').click()`);
      const seen = [];
      let prev = -1;
      for (let i = 0; i < 200; i++) {
        const state = await js(`({ lit: [...document.querySelectorAll('.pt-pad')].findIndex(p => p.classList.contains('lit')), showing: !!document.querySelector('.pt-showing') })`);
        if (state.lit !== prev && state.lit !== -1) seen.push(state.lit);
        prev = state.lit;
        if (!state.showing) break;
        await sleep(60);
      }
      return seen;
    };
    const padInfo = () => js(`(() => { const p = [...document.querySelectorAll('.pt-pad')]; const w = document.querySelector('.pt-watch').getBoundingClientRect(); return { count: p.length, size: p[0].offsetWidth, watchBottom: w.bottom, vh: innerHeight }; })()`);

    for (const [step, pads, from, to] of [[0, 4, 1, 3], [28, 6, 3, 6]]) {
      const label = `pattern level ${step + 1}`;
      await play('pattern', step);
      const info = await padInfo();
      check(`${label}: ${pads} big pads, and Watch is on screen`, info.count === pads && info.size >= 90 && info.watchBottom <= info.vh, JSON.stringify(info));
      check(`${label}: opens by saying what to do`, (await statusText()).includes('Watch'), await statusText());
      if (step === 0) await shot('41-pt-start');
      const centres = await centresOf('.pt-pad');
      await click(centres[0].x, centres[0].y);
      check(`${label}: a pad pressed before watching only plays its note`, (await js(`document.querySelectorAll('.pt-dots .on').length`)) === 0);

      let seq = await watchAndRecord();
      check(`${label}: shows a pattern of ${from}, then hands over`, seq.length === from && (await statusText()).startsWith('Your turn'), `seen=${seq} status=${await statusText()}`);
      // A slip first: it is met gently and nothing is lost.
      const wrong = (seq[0] + 1) % pads;
      await click(centres[wrong].x, centres[wrong].y);
      check(`${label}: a slip invites another look, with no "wrong"`, (await statusText()).startsWith('Not quite'), await statusText());
      check(`${label}: a slip looks different from a right tap - the pad shakes, unlit; the dots empty; Watch Again glows`, await js(`!document.querySelector('.pt-pad.lit') && document.querySelectorAll('.pt-pad.pt-nope').length === 1 && document.querySelectorAll('.pt-dots .on').length === 0 && document.querySelector('.pt-watch').classList.contains('cue-look')`));
      await click(centres[seq[0]].x, centres[seq[0]].y);
      check(`${label}: after a slip, a pad tap does not light or count - Watch Again still glows`, await js(`!document.querySelector('.pt-pad.lit') && document.querySelector('.pt-watch').classList.contains('cue-look')`) && (await statusText()).startsWith('Not quite'));
      if (step === 0) { await sleep(100); await shot('42-pt-slip'); }
      seq = await watchAndRecord();
      check(`${label}: Watch Again replays the same length`, seq.length === from);

      const rounds = [];
      for (let len = from; len <= to; len++) {
        if (len > from) seq = await watchAndRecord();
        rounds.push(seq);
        if (seq.length !== len) { check(`${label}: pattern of ${len} shown`, false, 'seen ' + seq); break; }
        for (let k = 0; k < seq.length; k++) {
          await click(centres[seq[k]].x, centres[seq[k]].y);
          if (k === 0) await click(centres[seq[k]].x, centres[seq[k]].y); // an accidental double tap is ignored
          await sleep(80);
        }
        if (len === from + 1 && step === 0) await shot('43-pt-round-done');
        if (len < to && !(await statusText()).startsWith('Well done')) check(`${label}: pattern ${len} completes`, false, await statusText());
        if (len === from && len < to) check(`${label}: a pattern done - Watch glows: the way on`, await js(`document.querySelector('.pt-watch').classList.contains('cue-look')`));
      }
      check(`${label}: every pattern is new, not the last one made longer`, rounds.slice(1).some((r, i) => r.slice(0, rounds[i].length).join() !== rounds[i].join()), JSON.stringify(rounds));
      await sleep(2700);
      check(`${label}: finish screen appears after the longest pattern`, await won(), await statusText().catch(() => ''));
      if (step === 0) {
        await shot('44-pt-win');
        check('pattern: the finish button says Next Pattern', (await js(`document.querySelector('.win-next').textContent`)) === 'Next Pattern');
        await next();
        seq = await watchAndRecord();
        check('pattern: Next Pattern plays level 2 - patterns from one again, four pads', seq.length === 1 && (await padInfo()).count === 4 && (await js(`localStorage.getItem('sg.level.pattern')`)) === '1', 'seen ' + seq);
      }
    }

    // Help that comes by itself: a glow on Watch; before the pattern is seen, a ring on Watch;
    // once it has been seen, a ring on the next pad, then the hand
    await play('pattern', 4);
    {
      const cues = () => js(`({ watchLook: document.querySelector('.pt-watch').classList.contains('cue-look'), watchRing: document.querySelector('.pt-watch').classList.contains('cue-ring'), padRing: [...document.querySelectorAll('.pt-pad')].findIndex(p => p.classList.contains('cue-ring')), padHand: [...document.querySelectorAll('.pt-pad')].findIndex(p => p.classList.contains('cue-hand')) })`);
      await js(`SG.current().help.next()`); await sleep(100);
      let c = await cues();
      check('pattern help 1: a soft glow on Watch', c.watchLook && !c.watchRing && c.padRing === -1, JSON.stringify(c));
      await js(`SG.current().help.next()`); await sleep(100);
      c = await cues();
      check('pattern help 2, before watching: a ring on Watch', c.watchRing && c.padRing === -1, JSON.stringify(c));
      const seq = await watchAndRecord();
      c = await cues();
      check('pattern: pressing Watch clears the help', !c.watchLook && !c.watchRing, JSON.stringify(c));
      await js(`SG.current().help.next()`); await js(`SG.current().help.next()`); await sleep(100);
      c = await cues();
      check('pattern help 2, after watching: a ring on the first pad of the pattern', c.padRing === seq[0], JSON.stringify(c) + ' ' + seq);
      await js(`SG.current().help.next()`); await sleep(100);
      c = await cues();
      check('pattern help 3: the hand taps it', c.padHand === seq[0], JSON.stringify(c));
      await shot('44b-pt-cue-hand');
    }

    // Taps while the pattern is being shown change nothing
    await play('pattern', 4);
    {
      const centres = await centresOf('.pt-pad');
      await js(`document.querySelector('.pt-watch').click()`);
      await sleep(900);
      check('pattern: while showing, the lit pad shows its step number', (await js(`(document.querySelector('.pt-pad.lit') || {}).dataset?.step`)) === '1');
      await shot('41b-pt-showing-step');
      await click(centres[1].x, centres[1].y);
      check('pattern: tapping during the show changes nothing', (await js(`document.querySelectorAll('.pt-dots .on').length`)) === 0 && (await statusText()) === 'Watch…');
    }

    await viewport(390, 844, true);
    await play('pattern', 28);
    {
      const info = await padInfo();
      check('phone: six pads stay big and Watch is on screen', info.size >= 90 && info.watchBottom <= info.vh, JSON.stringify(info));
      check('phone: pattern has no sideways scroll', await noSideScroll());
      await shot('45-pt-phone');
    }
    await viewport(1024, 768, true);
    await play('pattern', 28);
    await shot('46-pt-tablet-landscape');
    check('tablet: Watch is on screen', (await js(`document.querySelector('.pt-watch').getBoundingClientRect().bottom`)) <= 768);
    await viewport(1280, 800, false);
  }

  // ---------- Sort into Baskets ----------
  if (want('sorting')) {
    // The pictures on the table, each with the basket it belongs in (answer key from the game's own lists).
    const SORT_STATE = `(() => {
      const names = [...document.querySelectorAll('.so-basket-name')].map(n => n.textContent);
      const keys = names.map(n => Object.keys(SG.sorting.groups).find(k => [SG.sorting.groups[k].en, SG.sorting.groups[k].hi].includes(n)));
      const cards = [...document.querySelectorAll('.so-card')].map(card => {
        const pic = card.querySelector('.so-card-pic').textContent;
        const c = card.getBoundingClientRect();
        return { x: c.left + c.width / 2, y: c.top + c.height / 2, size: c.width, bottom: c.bottom, right: keys.findIndex(k => SG.sorting.groups[k].items.some(i => i[0] === pic)) };
      });
      const baskets = [...document.querySelectorAll('.so-basket')].map(b => { const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, bottom: r.bottom }; });
      return { cards, card: cards[0], right: cards.length ? cards[0].right : -1, baskets, sorted: document.querySelectorAll('.so-contents span').length, vh: innerHeight, scrollW: document.documentElement.scrollWidth, vw: innerWidth };
    })()`;
    const sortState = () => js(SORT_STATE);

    // (each level's pictures and baskets are checked by tests/check-levels.mjs)
    check('sorting: plays its 50 written-down levels', await js(`SG.levelsOf('sorting').length === 50`));
    await viewport(1280, 800, false);
    const sortAll = async (things, label) => {
      for (let k = 0; k < things; k++) {
        const st = await sortState();
        if (!st.cards.length) { // should never happen: say exactly what was on the screen
          check(`${label}: a picture is on the table for turn ${k + 1}`, false, JSON.stringify(await js(`({ hash: location.hash, status: (document.querySelector('.status') || {}).textContent, slots: document.querySelectorAll('.so-slot').length, cards: document.querySelectorAll('.so-card').length, win: !!document.querySelector('.panel-win'), sorted: document.querySelectorAll('.so-contents span').length })`)));
          break;
        }
        const card = st.cards[k % st.cards.length];
        const b = st.baskets[card.right];
        if (k % 2) { await click(card.x, card.y); await click(b.x, b.y); await click(b.x, b.y); } // tap, tap - with an accidental double tap
        else await drag(card.x, card.y, b.x + 30, b.y - 20);
        await sleep(k % 2 ? 800 : 450);
        if (k === 0) check(`${label}: a new picture takes the sorted one's place on the table`, (await sortState()).cards.length === Math.min(4, things - 1));
        if ((await sortState()).sorted !== k + 1) { check(`${label}: picture ${k + 1} sorted`, false, await statusText()); break; }
        if (label === 'sorting level 50' && k === 6) await shot('53-so-midgame');
      }
    };
    // Level 1 (two baskets, 4 pictures), level 30 (10 pictures) and the last, level 50 (three baskets, 12)
    for (const [step, baskets, things] of [[0, 2, 4], [29, 2, 10], [49, 3, 12]]) {
      const label = `sorting level ${step + 1}`;
      await play('sorting', step);
      const st = await sortState();
      check(`${label}: ${baskets} baskets, four big pictures on the table, all on screen`, st.baskets.length === baskets && st.cards.length === 4 && st.cards.every(c => c.size >= 130) && st.baskets.every(b => b.bottom <= st.vh) && st.scrollW <= st.vw, JSON.stringify({ sizes: st.cards.map(c => c.size), bottoms: st.baskets.map(b => b.bottom) }));
      if (step === 0) await shot('51-so-start');

      if (step !== 29) {
        // A basket tapped first explains; a tap picks a picture up; a wrong basket sends it back;
        // a second try shows the answer.
        await click(st.baskets[0].x, st.baskets[0].y);
        await sleep(100);
        check(`${label}: tapping a basket first says to pick a picture`, (await statusText()).startsWith('First tap a picture') && (await sortState()).sorted === 0, await statusText());
        await click(st.card.x, st.card.y);
        check(`${label}: tapping a picture picks it up and says what to do`, (await statusText()).includes('Now tap its basket') && await js(`document.querySelector('.so-card').classList.contains('so-selected')`), await statusText());
        await click(st.card.x, st.card.y);
        check(`${label}: tapping it again keeps it picked up`, await js(`document.querySelector('.so-card').classList.contains('so-selected')`));
        const wrong = (st.right + 1) % baskets;
        await drag(st.card.x, st.card.y, st.baskets[wrong].x, st.baskets[wrong].y);
        await sleep(600);
        if (step === 49) await shot('52-so-wrong');
        check(`${label}: a wrong basket shakes its head with a cross`, await js(`document.querySelectorAll('.so-basket.so-nope').length === 1`));
        check(`${label}: a wrong basket sends the picture back, gently`, (await statusText()).startsWith('Not in ') && (await sortState()).sorted === 0, await statusText());
        await click(st.baskets[wrong].x, st.baskets[wrong].y);
        await sleep(100);
        check(`${label}: a second miss shows the right basket, with a pointing hand`, (await statusText()).includes('See the hand') && (await js(`document.querySelectorAll('.so-basket.so-hint').length === 1 && getComputedStyle(document.querySelector('.so-hint .so-point')).display === 'block'`)), await statusText());
        if (step === 49) { await sleep(2600); await shot('52b-so-hint'); }
        // Let go far from any basket: it floats back and nothing else happens.
        await drag(st.card.x, st.card.y, st.card.x + 300, st.card.y - 150);
        await sleep(450);
        check(`${label}: letting go away from the baskets changes nothing`, (await sortState()).sorted === 0);
      }
      await sortAll(things, label);
      await sleep(2300);
      check(`${label}: finish screen appears`, await won());
      if (step === 49) await shot('54-so-win');
      if (step === 0) {
        check('sorting: the finish button says Sort More', (await js(`document.querySelector('.win-next').textContent`)) === 'Sort More', await js(`document.querySelector('.win-next').textContent`));
        // That level needed the hand (two wrong baskets for one picture): it is played once more
        await next();
        const names = () => js(`[...document.querySelectorAll('.so-basket-name')].map(n => n.textContent).join()`);
        check('sorting: a level that needed the hand is played once more, just the same', (await names()) === 'Land,Water' && (await js(`localStorage.getItem('sg.level.sorting')`)) === '0', await names());
        await sortAll(4, 'sorting level 1, again');
        await sleep(2300);
        await next();
        const after = await sortState();
        check('sorting: done without help, Sort More plays level 2 (hot and cold), and the tablet remembers it', after.baskets.length === 2 && (await js(`SG.current().underWay()`)) === false && (await js(`[...document.querySelectorAll('.so-basket-name')].map(n => n.textContent).join()`)) === 'Hot,Cold' && (await js(`localStorage.getItem('sg.level.sorting')`)) === '1', JSON.stringify(await js(`[...document.querySelectorAll('.so-basket-name')].map(n => n.textContent)`)));
        await sortAll(4, 'sorting level 2');
        await sleep(2300);
        check('sorting level 2: all 4 sorted', await won());
        // Coming back another day: it opens at level 3, where it was left
        await go('#/sorting');
        check('sorting: opened again, it is at level 3 (clothes and fruit)', (await js(`[...document.querySelectorAll('.so-basket-name')].map(n => n.textContent).join()`)) === 'Clothes,Fruit', await js(`[...document.querySelectorAll('.so-basket-name')].map(n => n.textContent).join()`));
      }
      if (step === 49) {
        // After the last level, the hardest ten come round again: level 41 next
        await next();
        check('sorting: after level 50 comes level 41 again', (await js(`localStorage.getItem('sg.level.sorting')`)) === '40' && (await sortState()).baskets.length === 3);
      }
    }

    await viewport(390, 844, true);
    await play('sorting', 49);
    {
      const st = await sortState();
      check('phone: three baskets and the pictures all fit', st.baskets.every(b => b.bottom <= st.vh) && st.scrollW <= st.vw && st.cards.length >= 2 && st.cards.every(c => c.size >= 130), JSON.stringify({ cards: st.cards.map(c => c.size), bottoms: st.baskets.map(b => b.bottom) }));
      const b = st.baskets[st.right];
      await touchDrag(st.card.x, st.card.y, b.x, b.y);
      await sleep(450);
      check('phone: sliding with a finger sorts a picture', (await sortState()).sorted === 1);
      check('phone: the page did not scroll while sliding', (await js(`pageYOffset`)) === 0);
      await shot('55-so-phone');
    }
    await viewport(1024, 768, true);
    await play('sorting', 29);
    await shot('56-so-tablet');
    // Each basket can be told apart without reading: its own scene and a picture label
    for (const [want, step, name] of [['Sky', 49, '57-so-land-water-sky'], ['Hot', 1, '58-so-hot-cold'], ['Puja', 17, '59-so-kitchen-puja']]) {
      await play('sorting', step);
      check(`sorting level ${step + 1} has the ${want} basket`, await js(`[...document.querySelectorAll('.so-basket-name')].some(n => n.textContent === '${want}')`));
      await shot(name);
    }
    check('sorting: every basket has its own look and a picture label', await js(`(() => { const b = [...document.querySelectorAll('.so-basket')]; return b.every(x => x.querySelector('.so-sign').textContent.trim()) && new Set(b.map(x => getComputedStyle(x).backgroundImage + getComputedStyle(x).backgroundColor)).size === b.length; })()`));

    // Help that comes by itself (js/help.js): after a quiet spell with nothing done, a soft glow on a
    // picture; then that picture picked up and a ring round its basket; then the hand. Progress clears it.
    {
      await js(`localStorage.removeItem('sg.help.sorting')`); // (help comes sooner after a level that needed the hand)
      await play('sorting', 0);
      const SG_FIRST_CUE_MS = await js(`SG.helper.QUIET_S[0] * 1000`);
      const cueState = () => js(`({ look: document.querySelectorAll('.so-card.cue-look').length, lookBaskets: document.querySelectorAll('.so-basket.cue-look').length, selected: document.querySelectorAll('.so-card.so-selected').length, here: document.querySelectorAll('.so-basket.cue-here').length, hand: document.querySelectorAll('.so-basket.so-hint').length, status: document.querySelector('.status').textContent })`);
      check('sorting cues: none at the start', JSON.stringify(await cueState()) === JSON.stringify({ look: 0, lookBaskets: 0, selected: 0, here: 0, hand: 0, status: 'Tap a picture, then its basket.' }), JSON.stringify(await cueState()));
      await sleep(SG_FIRST_CUE_MS + 800);
      const first = await cueState();
      check('sorting cues: after a quiet spell, a soft glow on one picture (nothing else changes)', first.look === 1 && first.selected === 0 && first.here === 0 && first.hand === 0, JSON.stringify(first));
      await shot('59b-so-cue-look');
      await js(`SG.current().help.next()`); await sleep(150);
      const second = await cueState();
      check('sorting cues: next, that picture is picked up and its basket has a dashed ring', second.look === 0 && second.selected === 1 && second.here === 1 && second.hand === 0, JSON.stringify(second));
      await shot('59c-so-cue-here');
      await js(`SG.current().help.next()`); await sleep(150);
      const third = await cueState();
      check('sorting cues: then the hand points at its basket, and the status says where it goes', third.here === 0 && third.hand === 1 && third.status.includes('See the hand'), JSON.stringify(third));
      const st = await sortState();
      const right = st.baskets[(await js(`[...document.querySelectorAll('.so-basket')].findIndex(b => b.classList.contains('so-hint'))`))];
      await click(right.x, right.y); await sleep(700);
      const after = await cueState();
      check('sorting cues: putting it in its basket clears every cue', (await sortState()).sorted === 1 && after.look + after.lookBaskets + after.here + after.hand === 0, JSON.stringify(after));
      // A cue never comes while How to play is open over the game
      await js(`location.hash = '#/sorting/howto'`); await sleep(SG_FIRST_CUE_MS + 800);
      await js(`history.back()`); await sleep(300);
      check('sorting cues: none came while How to play was open', (await cueState()).look === 0, JSON.stringify(await cueState()));
      // The very first time, level 1 begins with the help showing: the first picture already
      // picked up, with a ring round its basket
      await js(`localStorage.removeItem('sg.level.sorting'); localStorage.removeItem('sg.help.sorting'); localStorage.setItem('sg.reached.sorting', '-1')`);
      await go('#/sorting');
      const g1 = await cueState();
      check('sorting, first time: the first picture starts picked up, with a ring round its basket', g1.selected === 1 && g1.here === 1 && g1.hand === 0, JSON.stringify(g1));
      await shot('59d-so-guided-start');
    }
    await viewport(1280, 800, false);
  }

  // ---------- Colouring Book ----------
  if (want('colouring')) {
    // A point inside each tap target where that part really is on top (found by probing the page).
    const PART_POINTS = `(() => [...document.querySelectorAll('.col-picture [data-part][tabindex]')].map(p => {
      const r = p.getBoundingClientRect();
      for (let fy = 0.5; fy < 1; fy += 0.07) for (const sy of [1, -1]) for (let fx = 0.5; fx < 1; fx += 0.07) for (const sx of [1, -1]) {
        const x = r.left + r.width * (0.5 + sx * (fx - 0.5)), y = r.top + r.height * (0.5 + sy * (fy - 0.5));
        if (document.elementFromPoint(x, y) === p) return { part: p.dataset.part, x, y };
      }
      return { part: p.dataset.part, missing: true };
    }))()`;
    const fillOf = part => js(`document.querySelector('.col-picture [data-part="${part}"]').getAttribute('fill')`);
    const pickColour = name => js(`(() => { const b = [...document.querySelectorAll('.col-swatch')].find(b => b.getAttribute('aria-label') === '${name}'); if (!b) throw new Error('no ${name} swatch; page: ' + location.hash + ' lang=' + document.documentElement.lang + ' swatches=' + [...document.querySelectorAll('.col-swatch')].map(x => x.getAttribute('aria-label')).join()); b.click(); })()`);
    const partsOf = () => js(`[...document.querySelectorAll('.col-picture [data-part]')].map(p => p.dataset.part).join()`);
    const colOrder = await js(`SG.levelsOf('colouring').map(l => l.picture)`);
    const flowerIndex = colOrder.indexOf('flower');

    await viewport(1280, 800, false);
    await play('colouring');
    check('colouring: opens straight on the simplest picture, the mango, all white', (await partsOf()).includes('blush') && await js(`[...document.querySelectorAll('.col-picture [data-part]')].every(p => p.getAttribute('fill') === '#FFFFFF')`), await partsOf());
    await shot('60-col-kite');
    // The one gentle nudge: after a long while with nothing coloured, the chosen colour glows
    await js(`SG.current().nudge()`);
    check('colouring: after a long pause with nothing coloured, the picture glows - the thing to touch - and that is all', (await js(`document.querySelectorAll('.col-picture-box.cue-look').length`)) === 1 && (await js(`document.querySelectorAll('.col-swatch.cue-look').length`)) === 0 && (await statusText()).endsWith('Tap the picture.'));
    {
      const pts = await js(PART_POINTS);
      await click(pts[1].x, pts[1].y);
      check('colouring: colouring anything clears the glow', (await js(`document.querySelectorAll('.cue-look').length`)) === 0);
    }

    await play('colouring', flowerIndex);
    {
      const info = await js(`(() => { const p = document.querySelector('.col-picture').getBoundingClientRect(); const s = [...document.querySelectorAll('.col-swatch')].map(b => b.offsetWidth); const f = document.querySelector('.col-finish').getBoundingClientRect(); return { pic: p.width, bottom: Math.max(p.bottom, f.bottom), minSwatch: Math.min(...s), vh: innerHeight, scrollW: document.documentElement.scrollWidth, vw: innerWidth }; })()`);
      check('colouring: a big picture, big colours, all on screen', info.pic >= 400 && info.minSwatch >= 64 && info.bottom <= info.vh && info.scrollW <= info.vw, JSON.stringify(info));
      check('colouring: says which colour is chosen', (await statusText()) === 'Red. Tap the picture.', await statusText());
      const points = await js(PART_POINTS);
      check('colouring: every part of the flower can be tapped', points.every(p => !p.missing), JSON.stringify(points.filter(p => p.missing)));
      const colours = ['Yellow', 'Saffron', 'Pink', 'Green', 'Sky blue'];
      for (let i = 0; i < points.length; i++) {
        if (i % 3 === 0) await pickColour(colours[(i / 3) % colours.length]);
        await click(points[i].x, points[i].y);
      }
      const unfilled = [];
      for (const p of points) if ((await fillOf(p.part)) === '#FFFFFF') unfilled.push(p.part);
      check('colouring: tapping colours each part', unfilled.length === 0, unfilled.join());
      await shot('61-col-flower-coloured');

      // Undo takes back the last colour only.
      const last = points[points.length - 1].part;
      await js(`document.querySelector('.col-undo').click()`);
      check('colouring: Undo takes back the last colour', (await fillOf(last)) === '#FFFFFF' && (await fillOf(points[0].part)) !== '#FFFFFF');
      // A drifting finger colours the part it came down on, not the one it slid to.
      await pickColour('Purple');
      await touchDrag(points[0].x, points[0].y, points[1].x, points[1].y);
      check('colouring: a sliding finger colours the part it pressed first', (await fillOf(points[0].part)) === '#8E44AD' && (await fillOf(points[1].part)) !== '#8E44AD');

      // How to play keeps the picture as it is
      await js(`document.querySelector('.bar-help').click()`);
      await sleep(200);
      await js(`history.back()`);
      await sleep(250);
      check('colouring: after How to play, the picture is just as it was', (await fillOf(points[0].part)) === '#8E44AD');

      await js(`document.querySelector('.col-finish').click()`);
      check('colouring: "I am Finished" shows the picture, with Next Picture, a photo, and Keep Colouring', await js(`!!document.querySelector('.panel-win .col-finished') && document.querySelector('.panel-title').textContent === 'Beautiful!' && document.querySelector('.win-next').textContent === 'Next Picture' && !!document.querySelector('.win-photo') && document.querySelector('.win-other').textContent === 'Keep Colouring'`));
      // A photo with the masterpiece (the test browser has a pretend camera)
      await js(`document.querySelector('.win-photo').click()`);
      // (a busy machine can take a few seconds to show the pretend camera's first frame)
      for (let i = 0; i < 50 && !(await js(`(() => { const v = document.querySelector('.pb-video'); return !!v && v.videoWidth > 0; })()`)); i++) await sleep(200);
      await sleep(300);
      check('photo: the camera opens, with the picture framed in the corner', await js(`(() => { const v = document.querySelector('.pb-video'); return !!v && v.videoWidth > 0 && !!document.querySelector('.pb-art svg'); })()`), await statusText());
      await shot('68-photo-camera');
      await js(`document.querySelector('.pb-take').click()`);
      await sleep(1200);
      check('photo: a big 3-2-1 before the photo', /^[321]$/.test(await js(`document.querySelector('.pb-count').textContent`)));
      await sleep(2600);
      check('photo: the photo is shown, ready to keep', await js(`(() => { const p = document.querySelector('.pb-shot'); return !p.hidden && p.naturalWidth > 0 && !document.querySelector('.pb-save').hidden; })()`) && (await statusText()) === 'Here is your photo!', await statusText());
      await shot('69-photo-taken');
      await js(`document.querySelector('.pb-back').click()`);
      await sleep(200);
      check('photo: Back returns to the finished picture, and the camera is off', await js(`!!document.querySelector('.panel-win .col-finished') && !document.querySelector('.pb-video')`));
      await shot('63-col-finished');
      await js(`document.querySelector('.win-other').click()`);
      check('colouring: Keep Colouring goes back to the same picture', (await fillOf(points[0].part)) === '#8E44AD');
      await js(`document.querySelector('.col-finish').click()`);
      await next();
      const nextKey = colOrder[flowerIndex + 1];
      const nextPart = await js(`(() => { const ps = SG.colouring.pictures['${nextKey}'].parts.filter(p => p[0] !== '-'); return ps[ps.length - 1][0]; })()`);
      check(`colouring: Next Picture brings the next one along (the ${nextKey}), all white`, (await partsOf()).includes(nextPart) && await js(`[...document.querySelectorAll('.col-picture [data-part]')].every(p => p.getAttribute('fill') === '#FFFFFF')`), await partsOf());
      await go('#/colouring');
      check('colouring: a new visit opens where it was left', (await partsOf()).includes(nextPart));
    }

    // Every picture: every part reachable by a tap at desktop and phone size.
    const count = colOrder.length;
    for (const [w, h, mobile] of [[1280, 800, false], [390, 844, true]]) {
      await viewport(w, h, mobile);
      const bad = [];
      await play('colouring');
      for (let k = 0; k < count; k++) {
        if (k) { await js(`SG.current().step(${k})`); await sleep(100); }
        const points = await js(PART_POINTS);
        points.filter(p => p.missing).forEach(p => bad.push(colOrder[k] + '.' + p.part));
      }
      // and each home's own pictures
      for (const [lang, picture] of [['ur', 'lantern'], ['ur', 'star'], ['ta', 'kolam'], ['pa', 'phulkari']]) {
        await js(`SG.setLang('${lang}')`);
        await play('colouring', await js(`SG.levelsOf('colouring', '${lang}').findIndex(l => l.picture === '${picture}')`));
        if (!(await partsOf()).length) bad.push(lang + ': no ' + picture);
        const points = await js(PART_POINTS);
        points.filter(p => p.missing).forEach(p => bad.push(picture + '.' + p.part));
        if (w === 1280) await shot('64b-col-' + picture);
      }
      await js(`SG.setLang('en')`);
      check(`colouring ${w}px: every part of every picture can be tapped - each home's own pictures too`, bad.length === 0, bad.join());
    }

    // The rangoli colours matching petals together.
    await viewport(1280, 800, false);
    await play('colouring', colOrder.indexOf('rangoli'));
    {
      const points = await js(PART_POINTS);
      await pickColour('Saffron');
      const outer = points.find(p => p.part === 'outer0');
      await click(outer.x, outer.y);
      check('rangoli: one tap colours all the matching petals', (await js(`[...document.querySelectorAll('[data-group="outer0"]')].filter(p => p.getAttribute('fill') === '#FB8C00').length`)) === 4 && (await js(`document.querySelector('[data-part="outer1"]').getAttribute('fill')`)) === '#FFFFFF');
      await pickColour('Blue');
      for (const p of points.filter(p => p.part !== 'outer0' && p.part !== 'bg')) { await click(p.x, p.y); if (p.part === 'dot0') await pickColour('Pink'); if (p.part === 'ring') await pickColour('Yellow'); if (p.part === 'inner0') await pickColour('Red'); }
      await shot('64-col-rangoli');
    }

    await viewport(390, 844, true);
    await play('colouring', colOrder.indexOf('diya'));
    {
      const info = await js(`(() => { const p = document.querySelector('.col-picture').getBoundingClientRect(); const s = [...document.querySelectorAll('.col-swatch')].map(b => b.offsetWidth); const f = document.querySelector('.col-finish').getBoundingClientRect(); return { pic: p.width, finishBottom: f.bottom, minSwatch: Math.min(...s), vh: innerHeight, scrollW: document.documentElement.scrollWidth, vw: innerWidth }; })()`);
      check('phone: colouring picture fills the width, colours six to a row (at least 48px), all on screen', info.pic >= 300 && info.minSwatch >= 48 && info.finishBottom <= info.vh && info.scrollW <= info.vw, JSON.stringify(info));
      const points = await js(PART_POINTS);
      await pickColour('Saffron');
      const events = [];
      for (const p of points.slice(0, 6)) { await tapTouch(p.x, p.y); await sleep(120); events.push(p.part + '=' + await fillOf(p.part)); }
      check('phone: tapping with a finger colours each part', events.every(e => e.endsWith('#FB8C00')), events.join(' '));
      await shot('65-col-diya-phone');
    }
    await viewport(1024, 768, true);
    await play('colouring', colOrder.indexOf('lotus'));
    await shot('66-col-lotus-tablet');
    await viewport(768, 1024, true);
    await play('colouring', colOrder.indexOf('house'));
    await shot('67-col-house-tablet-portrait');
    await viewport(1280, 800, false);
  }

  // ---------- The new games in Hindi ----------
  if (want('hindi')) {
    await viewport(1280, 800, false);
    await chooseLanguage('हिंदी');
    check('Hindi: every tile is named in Hindi', await js(`[...document.querySelectorAll('.tile-title')].every(n => /[\\u0900-\\u097F]/.test(n.textContent))`));
    await js(`localStorage.removeItem('sg.seen.sorting')`);
    await go('#/sorting');
    check('Hindi: the first-time page and its Start button are in Hindi', (await js(`document.querySelector('.intro-start').textContent`)) === 'शुरू कीजिए');
    await shot('69-hi-intro');
    await seenAll();
    await play('pattern');
    check('Hindi pattern: speaks Hindi, and How to play is in Hindi', (await statusText()).includes('देखिए') && (await js(`document.querySelector('.pt-watch').textContent`)) === 'देखिए' && (await js(`document.querySelector('.bar-help').textContent`)) === 'कैसे खेलें');
    await play('sorting', 17);
    check('Hindi sorting: baskets and picture named in Hindi', await js(`[...document.querySelectorAll('.so-basket-name, .so-card-name')].every(n => /[\\u0900-\\u097F]/.test(n.textContent))`));
    await shot('70-hi-sorting');
    await play('colouring');
    check('Hindi colouring: names the colour in Hindi', (await statusText()).includes(' रंग। '), await statusText());
    await js(`SG.current().finish()`);
    check('Hindi colouring: Next Picture in Hindi', (await js(`document.querySelector('.win-next').textContent`)) === 'अगली तस्वीर');
    await viewport(390, 844, true);
    await go('#/');
    await shot('71-hi-home-phone');
    check('Hindi on a phone: home has no sideways scroll', await noSideScroll());
    await chooseLanguage('English');
    await viewport(1280, 800, false);
  }

  // ---------- Every screen, every language: no missing words ----------
  if (want('strings')) {
    const missing = await js(`(() => {
      const out = [];
      for (const lang of ['en', 'hi']) {
        SG.setLang(lang);
        for (const k of ['start', 'settings', 'howto', 'nextGame', 'so.pick', 'so.tapFirst', 'so.table', 'ch.start', 'ch.shelf', 'ch.nextRecipe', 'hm.playFree', 'hm.playSong', 'hm.next', 'col.next', 'rg.next', 'ws.next']) {
          let v = SG.t(k, 'x');
          if (v === undefined || (lang === 'hi' && !/[\\u0900-\\u097F]/.test(v))) out.push(lang + ':' + k);
        }
        for (const g of SG.games) {
          for (const k of ['title', 'howto']) if (SG.t(g.text + '.' + k) === undefined) out.push(lang + ':' + g.text + '.' + k);
        }
        for (const k of Object.keys(SG.chai.items)) if (!SG.chai.items[k][lang]) out.push(lang + ': chai item ' + k);
        for (const r of SG.chai.recipes) if (!r[lang]) out.push(lang + ': recipe ' + r.key);
        for (const l of SG.levelsOf('harmonium', lang)) if (!SG.harmonium.title(l.song)) out.push(lang + ': song ' + l.song);
      }
      SG.setLang('en');
      return out;
    })()`);
    check('every game has its words in both languages', missing.length === 0, missing.join());
  }

  // ---------- Installable, and works offline ----------
  if (want('offline')) {
    await viewport(1280, 800, false);
    const listed = await js(`fetch('sw.js').then(r => r.text())`);
    const needed = await js(`[...document.querySelectorAll('script[src], link[rel=stylesheet], link[rel=manifest], link[rel=apple-touch-icon]')].map(n => n.getAttribute('src') || n.getAttribute('href'))`);
    const manifest = await js(`fetch('manifest.webmanifest').then(r => r.json())`);
    const fonts = (await js(`fetch('css/style.css').then(r => r.text())`)).match(/fonts\/[\w-]+\.woff2/g) || [];
    const unlisted = needed.concat(manifest.icons.map(i => i.src), fonts).filter(f => !listed.includes(`'${f}'`));
    // one letter of each script: Latin, Devanagari, Gurmukhi, Tamil, Urdu, Bengali, Gujarati, Telugu
    const SAMPLE = ['A', 'क', 'ਕ', 'க', 'ک', 'ক', 'ક', 'క'];
    check('the bundled font draws every script the languages use', fonts.length === 8 && await js(`document.fonts.load('700 22px "Baloo 2"', ${JSON.stringify(SAMPLE.join(''))}).then(() => ${JSON.stringify(SAMPLE)}.every(c => document.fonts.check('700 22px "Baloo 2"', c)))`));
    check('offline: every file the app loads is in the offline list', unlisted.length === 0, unlisted.join());
    await go('#/');
    const ready = await js(`Promise.race([navigator.serviceWorker.ready.then(() => true), new Promise(r => setTimeout(() => r(false), 8000))])`);
    check('offline: the offline helper starts', ready);
    await sleep(1500); // let it finish fetching everything
    await send('Network.enable');
    await send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    await go('#/');
    check('offline: the home page opens with no internet', (await js(`document.querySelectorAll('.tile').length`)) === (await js(`SG.games.length`)) && (await js(`SG.games.length`)) >= 6);
    await go('#/colouring');
    check('offline: a game opens with no internet', await js(`!!document.querySelector('.col-picture')`));
    await send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  }

  // ---------- Harmonium ----------
  if (want('harmonium')) {
    await viewport(1280, 800, false);
    const keyCentres = () => centresOf('.hm-key');
    const nextKey = () => js(`[...document.querySelectorAll('.hm-key')].findIndex(k => k.classList.contains('hm-next'))`);
    const planOf = song => js(`(() => { const p = SG.harmonium.prepare('${song}'); return p.lines.map(l => l.map(n => p.keys.findIndex(k => k.code === n.note.code))); })()`);
    const playSong = async (song, shotName) => {
      const plan = await planOf(song);
      const keys = await keyCentres();
      for (let l = 0; l < plan.length; l++) {
        for (const k of plan[l]) { await click(keys[k].x, keys[k].y); await sleep(30); }
        if (shotName && l === 0) await shot(shotName);
        await sleep(800);
      }
      await sleep(2300);
    };
    const order = await js(`SG.levelsOf('harmonium').map(l => l.song)`);
    check('harmonium: the sargam warm-ups first, then the songs, shortest first', order.slice(0, 3).join() === 'scale3,scale5,scale8' && (await js(`SG.levelsOf('harmonium').map(l => SG.harmonium.prepare(l.song).lines.reduce((a, x) => a + x.length, 0))`)).every((n, i, a) => !i || n >= a[i - 1]), order.join());
    // Level 1: Sa Re Ga, and back - the notes' own names are the words
    await play('harmonium');
    check('harmonium level 1: Sa Re Ga and back, on three keys, the words being the notes', (await statusText()).startsWith('Sa Re Ga.') && (await js(`document.querySelectorAll('.hm-key').length`)) === 3 && (await js(`[...document.querySelectorAll('.hm-chip')].map(c => c.textContent).join(' ')`)) === 'Sa Re Ga', await statusText());
    await shot('100a-hm-warm-up');
    check('harmonium: the songs\' notes are all playable, and Happy Birthday is the tune everyone knows', await js(`(() => {
      const b = SG.harmonium.prepare('birthday');
      const tune = b.lines.map(l => l.map(n => n.note.code).join(' ')).join(' | ');
      return tune === '.P .P .D .P S .N | .P .P .D .P R S | .P .P P G S .N .D | M M G S R S'
        && ['aarti', 'raghupati'].every(k => SG.harmonium.prepare(k).keys.length <= 10);
    })()`));
    await play('harmonium', order.indexOf('birthday'));
    {
      const plan = await planOf('birthday');
      check('harmonium: Happy Birthday - named, with the words shown and the hand on the first key', (await statusText()).startsWith('Happy Birthday.') && (await nextKey()) === plan[0][0] && (await js(`document.querySelectorAll('.hm-chip').length`)) === plan[0].length);
      await shot('101-hm-birthday');
      const keys = await keyCentres();
      const other = plan[0][0] === 0 ? 1 : 0;
      await click(keys[other].x, keys[other].y);
      check('harmonium: another key just plays its note, and the hand waits', (await statusText()) === 'Try the key with the hand.' && (await nextKey()) === plan[0][0] && (await js(`document.querySelectorAll('.hm-chip.done').length`)) === 0, await statusText());
      await js(`document.querySelector('.hm-listen').click()`);
      await sleep(700);
      check('harmonium: Listen plays the line, lighting each key', (await statusText()) === 'Listen…' && (await js(`document.querySelectorAll('.hm-key.sounding').length`)) === 1);
      await sleep(await js(`SG.harmonium.prepare('birthday').lines[0].reduce((a, n) => a + n.beats, 0) * 430 + 300`));
      check('harmonium: then it is the player\'s turn', (await statusText()) === 'Your turn.', await statusText());
    }
    // Playing freely, any time
    await js(`document.querySelector('.hm-to-free').click()`);
    await sleep(150);
    {
      const info = await js(`(() => { const k = [...document.querySelectorAll('.hm-key')]; return { count: k.length, w: Math.min(...k.map(x => x.offsetWidth)), h: k[0].offsetHeight }; })()`);
      check('harmonium: Play Freely gives eight big keys, Sa to high Sa', info.count === 8 && info.w >= 64 && info.h >= 120 && (await statusText()) === 'Press any key.', JSON.stringify(info));
      const keys = await keyCentres();
      await mouse('mousePressed', keys[4].x, keys[4].y);
      check('harmonium: a key sounds while it is held, and is named', await js(`document.querySelectorAll('.hm-key')[4].classList.contains('sounding')`) && (await statusText()) === 'Pa', await statusText());
      await shot('100-hm-free');
      await mouse('mouseReleased', keys[4].x, keys[4].y);
      check('harmonium: letting go stops it', !(await js(`document.querySelectorAll('.hm-key')[4].classList.contains('sounding')`)));
      await js(`document.querySelector('.hm-to-song').click()`);
      await sleep(150);
      check('harmonium: Play a Song goes back to the song', (await statusText()).startsWith('Happy Birthday.'));
    }
    // Each song, and Next Song after it
    for (let i = 0; i < order.length; i++) {
      const song = order[i];
      await play('harmonium', i);
      const plan = await planOf(song);
      check(`harmonium ${song}: the first key has the pointing hand, and the words are shown`, (await nextKey()) === plan[0][0] && (await js(`document.querySelectorAll('.hm-chip').length`)) === plan[0].length && (await js(`document.querySelector('.hm-chip.next').textContent.length`)) > 0);
      await playSong(song, song === 'aarti' ? '102-hm-aarti-line-done' : '');
      check(`harmonium ${song}: playing every note finishes the song`, await won(), await statusText().catch(() => ''));
      if (i === 0) {
        await shot('103-hm-win');
        check('harmonium: the finish screen offers Next Song, and Play Freely', (await js(`document.querySelector('.win-next').textContent`)) === 'Next Song' && (await js(`document.querySelector('.win-other').textContent`)) === 'Play Freely');
        await next();
        check('harmonium: Next Song is the next one along', (await statusText()).startsWith(await js(`SG.harmonium.title('${order[1]}')`)), await statusText());
      }
      if (i === order.length - 1) {
        await js(`document.querySelector('.win-other').click()`);
        await sleep(150);
        check('harmonium: Play Freely from the finish screen', (await statusText()) === 'Press any key.');
        await js(`document.querySelector('.hm-to-song').click()`);
        await sleep(150);
        check('harmonium: then Play a Song carries on - after the last song, the first again (Sa Re Ga)', (await statusText()).startsWith('Sa Re Ga.'), await statusText());
      }
    }
    await play('harmonium', order.indexOf('raghupati'));
    await shot('104-hm-raghupati');
    await viewport(390, 844, true);
    await play('harmonium', order.indexOf('aarti'));
    {
      const info = await js(`(() => { const k = [...document.querySelectorAll('.hm-key')]; return { w: Math.min(...k.map(x => x.offsetWidth)), rows: new Set(k.map(x => Math.round(x.getBoundingClientRect().top))).size }; })()`);
      check('phone: the keys go in two rows, still big', info.w >= 64 && info.rows === 2, JSON.stringify(info));
      const keys = await keyCentres();
      const first = await js(`(() => { const p = SG.harmonium.prepare('aarti'); return p.keys.findIndex(k => k.code === p.lines[0][0].note.code); })()`);
      await tapTouch(keys[first].x, keys[first].y);
      check('phone: a finger plays the key', (await js(`document.querySelectorAll('.hm-chip.done').length`)) === 1);
      await shot('105-hm-phone');
    }
    await viewport(1024, 768, true);
    await play('harmonium', order.indexOf('raghupati'));
    await shot('106-hm-tablet');
    check('harmonium: no national anthem, in any language', await js(`SG.languages.every(p => SG.levelsOf('harmonium', p.code).every(l => !/anthem/.test(l.song))) && !SG.has('hm.song.anthem') && !SG.harmonium.songs.anthem`));
    check('Urdu harmonium: no Hindu devotional songs (the warm-ups and Happy Birthday, for now)', await js(`SG.levelsOf('harmonium', 'ur').map(l => l.song).join() === 'scale3,scale5,scale8,birthday'`));
    // Help that comes by itself: the hand bobs again and the status says what to do; then a ring
    // round the key; then the key sounds its note
    await viewport(1280, 800, false);
    await play('harmonium', order.indexOf('birthday'));
    {
      const cues = () => js(`({ ring: [...document.querySelectorAll('.hm-key')].findIndex(k => k.classList.contains('cue-ring')), next: [...document.querySelectorAll('.hm-key')].findIndex(k => k.classList.contains('hm-next')), sounding: [...document.querySelectorAll('.hm-key')].findIndex(k => k.classList.contains('sounding')), status: document.querySelector('.status').textContent })`);
      const plan = await planOf('birthday');
      await js(`SG.current().help.next()`); await sleep(100);
      let c = await cues();
      check('harmonium help 1: the hand on the key again, and the status says what to do', c.next === plan[0][0] && c.ring === -1 && c.status === 'Try the key with the hand.', JSON.stringify(c));
      await js(`SG.current().help.next()`); await sleep(100);
      c = await cues();
      check('harmonium help 2: a ring round the key', c.ring === plan[0][0], JSON.stringify(c));
      await js(`SG.current().help.next()`); await sleep(100);
      c = await cues();
      check('harmonium help 3: the key sounds its note - this is the one', c.ring === plan[0][0] && c.sounding === plan[0][0], JSON.stringify(c));
      await sleep(900);
      const keys = await keyCentres();
      await click(keys[plan[0][0]].x, keys[plan[0][0]].y); await sleep(100);
      c = await cues();
      check('harmonium help: pressing it clears the help', c.ring === -1, JSON.stringify(c));
    }
    await viewport(1024, 768, true);
    await js(`SG.setLang('hi')`);
    await play('harmonium');
    check('Hindi harmonium: the warm-up\'s words are the notes in Hindi', (await js(`[...document.querySelectorAll('.hm-chip')].map(c => c.textContent).join(' ')`)) === 'सा रे ग', await js(`[...document.querySelectorAll('.hm-chip')].map(c => c.textContent).join(' ')`));
    await js(`SG.setLang('ur')`);
    await js(`SG.setLang('hi')`);
    await play('harmonium', order.indexOf('aarti'));
    check('Hindi harmonium: the words and the keys are in Hindi', (await js(`document.querySelector('.hm-chip').textContent`)) === 'ॐ' && (await js(`document.querySelector('.hm-name').textContent`)).length > 0 && /[ऀ-ॿ]/.test(await js(`document.querySelector('.hm-name').textContent`)));
    await shot('107-hm-hindi');
    await js(`SG.setLang('en')`);
    await viewport(1280, 800, false);
  }

  // ---------- Rangoli Mirror ----------
  if (want('rangoli')) {
    await viewport(1280, 800, false);
    check('rangoli: one tap is copied all the way round, mirrored', await js(`SG.rangoli.copies({ r: 32, a: 10 }, 8).length === 16 && SG.rangoli.copies({ r: 32, a: 0 }, 8).length === 8 && SG.rangoli.copies({ r: 0, a: 0 }, 8).length === 1`));
    const marks = () => js(`document.querySelectorAll('.rg-design > *').length`);
    const boardAt = () => js(`(() => { const r = document.querySelector('.rg-board').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, s: r.width }; })()`);
    await play('rangoli');
    {
      check('rangoli level 1: just dots, in four colours - little to choose', (await js(`document.querySelectorAll('.rg-shape').length`)) === 1 && (await js(`document.querySelectorAll('.rg-swatch').length`)) === 4);
      const b = await boardAt();
      const u = b.s / 200;
      await click(b.x + 47 * u * Math.sin(15 * Math.PI / 180), b.y - 47 * u * Math.cos(15 * Math.PI / 180));
      check('rangoli: it starts as a square - a tap between the mirror lines is copied 8 times', (await marks()) === 8, 'marks=' + await marks());
    }
    // A later floor shows a faint pattern to follow, if one likes - never on the finished rangoli
    await play('rangoli', 7);
    check('rangoli level 8: a faint white kolam on the floor, to follow if one likes', (await js(`document.querySelectorAll('.rg-board .rg-guide > *').length`)) > 0 && (await js(`document.querySelector('.rg-guide').getAttribute('opacity')`)) === '0.3');
    await shot('110b-rg-kolam-guide');
    await js(`SG.current().finish()`);
    check('rangoli: the finished rangoli shows only what was made, not the pattern', (await js(`document.querySelectorAll('.rg-finished .rg-guide').length`)) === 0);
    await play('rangoli', 6);
    const board = await boardAt();
    check('rangoli: a big floor, all on screen', board.s >= 400 && (await js(`document.querySelector('.rg-finish').getBoundingClientRect().bottom`)) <= 800, JSON.stringify(board));
    await js(`[...document.querySelectorAll('.rg-swatch')].find(b => b.getAttribute('aria-label') === 'Pink').click()`);
    await js(`[...document.querySelectorAll('.rg-shape')].find(b => b.getAttribute('aria-label') === 'Diamonds').click()`);
    check('rangoli: says the colour and shape chosen', (await statusText()) === 'Pink diamonds. Tap the floor.', await statusText());
    await click(board.x, board.y);
    check('rangoli: a tap in the middle makes one mark', (await marks()) === 1);
    const u = board.s / 200; // board units to pixels
    await click(board.x + 47 * u * Math.sin(15 * Math.PI / 180), board.y - 47 * u * Math.cos(15 * Math.PI / 180));
    check('rangoli: a tap between the mirror lines is copied 16 times round the star', (await marks()) === 17, 'marks=' + await marks());
    await js(`[...document.querySelectorAll('.rg-shape')].find(b => b.getAttribute('aria-label') === 'Petals').click()`);
    await js(`[...document.querySelectorAll('.rg-swatch')].find(b => b.getAttribute('aria-label') === 'Yellow').click()`);
    await touchDrag(board.x, board.y - 62 * u, board.x + 20, board.y - 40 * u);
    check('rangoli: a drifting finger marks the dot it came down on', (await marks()) === 25, 'marks=' + await marks());
    await js(`document.querySelector('.rg-undo').click()`);
    check('rangoli: Undo takes back the last tap (all its copies)', (await marks()) === 17);
    await js(`document.querySelector('.rg-board').focus()`);
    for (const k of ['ArrowUp', 'ArrowUp', 'ArrowUp', 'Enter']) await send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code: k === 'Enter' ? 'Enter' : k, windowsVirtualKeyCode: { ArrowUp: 38, Enter: 13 }[k] });
    check('rangoli: the keyboard can make marks too', (await marks()) > 17, 'marks=' + await marks());
    for (const [r, a] of [[47, 0], [77, 22], [62, 45], [17, 0], [77, 0]]) {
      await click(board.x + r * u * Math.sin(a * Math.PI / 180), board.y - r * u * Math.cos(a * Math.PI / 180));
    }
    await sleep(500);
    await shot('110-rg-star');
    const before = await marks();
    await js(`document.querySelector('.bar-help').click()`);
    await sleep(200);
    await js(`history.back()`);
    await sleep(250);
    check('rangoli: after How to play, the design is just as it was', (await marks()) === before);
    await js(`document.querySelector('.rg-finish').click()`);
    check('rangoli: "I\'m Finished" shows the design, with Next Rangoli, a photo and Keep Going', await js(`!!document.querySelector('.panel-win .rg-finished') && document.querySelector('.win-next').textContent === 'Next Rangoli' && !!document.querySelector('.win-photo') && document.querySelector('.win-other').textContent === 'Keep Going'`));
    await shot('112-rg-finished');
    await js(`document.querySelector('.win-other').click()`);
    check('rangoli: Keep Going returns to the same design', (await marks()) === before);
    await play('rangoli');
    await js(`SG.current().finish()`);
    await next();
    check('rangoli: Next Rangoli is a clean floor - with petals to choose too', (await marks()) === 0 && (await js(`document.querySelectorAll('.rg-shape').length`)) === 2 && (await js(`localStorage.getItem('sg.level.rangoli')`)) === '1');
    await play('rangoli', 4);
    check('rangoli level 5: round six times, a flower', await js(`SG.rangoli.guidePoints(6).length === document.querySelectorAll('.rg-dots circle').length`));
    const fb = await boardAt();
    for (const [r, a, colour] of [[0, 0, 'Red'], [17, 0, 'Yellow'], [32, 15, 'Blue'], [47, 30, 'White'], [62, 0, 'Saffron'], [77, 15, 'Green']]) {
      await js(`[...document.querySelectorAll('.rg-swatch')].find(b => b.getAttribute('aria-label') === '${colour}').click()`);
      await click(fb.x + r * fb.s / 200 * Math.sin(a * Math.PI / 180), fb.y - r * fb.s / 200 * Math.cos(a * Math.PI / 180));
    }
    await sleep(500);
    await shot('113-rg-flower');
    await viewport(390, 844, true);
    await play('rangoli');
    {
      const info = await js(`(() => { const b = document.querySelector('.rg-board').getBoundingClientRect(); const s = [...document.querySelectorAll('.rg-swatch, .rg-shape')].map(x => x.offsetWidth); return { board: b.width, min: Math.min(...s), finish: document.querySelector('.rg-finish').getBoundingClientRect().bottom, vh: innerHeight }; })()`);
      check('phone: a big floor, shapes and colours six to a row (at least 48px), all on screen', info.board >= 280 && info.min >= 48 && info.finish <= info.vh, JSON.stringify(info));
      const b = await boardAt();
      await tapTouch(b.x, b.y);
      check('phone: a finger tap makes a mark', (await marks()) === 1);
      await sleep(500);
      await shot('114-rg-phone');
    }
    await viewport(1280, 800, false);
  }

  // ---------- Diya Trail ----------
  if (want('diya')) {
    await viewport(1280, 800, false);
    const litDiyas = () => js(`document.querySelectorAll('.dy-diya.lit').length`);
    const litDots = () => js(`document.querySelectorAll('.dy-dot.lit').length`);
    const slideAll = async path => {
      await mouse('mousePressed', path[0].x, path[0].y);
      for (let i = 1; i < path.length; i++) { await mouse('mouseMoved', (path[i - 1].x + path[i].x) / 2 + 5, (path[i - 1].y + path[i].y) / 2 - 5); await mouse('mouseMoved', path[i].x, path[i].y); }
      await mouse('mouseReleased', path[path.length - 1].x, path[path.length - 1].y);
    };
    for (const [step, count] of [[4, 4], [20, 6], [32, 8]]) {
      const label = `diya level ${step + 1}`;
      await play('diya', step);
      const path = await js(`SG.current().peek()`);
      const info = await js(`(() => { const b = document.querySelector('.dy-board').getBoundingClientRect(); return { bottom: b.bottom, vh: innerHeight, w: b.width }; })()`);
      check(`${label}: ${count} diyas on a night sky that fills the screen, the first one burning`, path.filter(p => p.diya >= 0).length === count && (await litDiyas()) === 1 && info.bottom <= info.vh && info.w > 900, JSON.stringify(info));
      check(`${label}: every dot is on the screen`, path.every(p => p.x > 0 && p.y > 0 && p.x < 1280 && p.y < info.vh));
      if (step === 4) {
        await shot('120-dy-start');
        // Skipping ahead (tapping the far diya) does nothing; wandering off does nothing.
        const last = path[path.length - 1];
        await click(last.x, last.y);
        check('diya: tapping far ahead does not jump there', (await litDots()) === 0 && (await litDiyas()) === 1);
        // Slide half way, lift off, then carry on: nothing is lost.
        await mouse('mousePressed', path[0].x, path[0].y);
        for (let i = 1; i <= 5; i++) await mouse('mouseMoved', path[i].x + 9, path[i].y - 7);
        await mouse('mouseMoved', path[5].x + 200, path[5].y + 150); // the finger wanders far off
        await mouse('mouseReleased', path[5].x + 200, path[5].y + 150);
        check('diya: sliding along lights the dots; wandering off loses nothing', (await litDots()) === 5, 'lit=' + await litDots());
        await shot('121-dy-sliding');
        // tap the next dots, one by one, up to the next diya
        const nextDiya = path.findIndex(p => p.diya === 1);
        for (let i = 6; i <= nextDiya; i++) await click(path[i].x - 6, path[i].y + 5);
        check('diya: tapping the dots one by one works too, and lights the next diya', (await litDiyas()) === 2 && (await statusText()).startsWith('Lovely! 2 of 4'), await statusText());
        await slideAll(path.slice(nextDiya));
      } else {
        await slideAll(path);
        if (step === 32) await shot('122-dy-last-step-done');
      }
      check(`${label}: every diya lit`, (await litDiyas()) === count, 'lit=' + await litDiyas());
      if (step !== 4) {
        // the path is narrow: a finger well off to the side does not light the next dot
        await play('diya', step);
        const p2 = await js(`SG.current().peek()`);
        const dx = p2[1].y - p2[0].y, dy = p2[0].x - p2[1].x, len = Math.hypot(dx, dy);
        await click(p2[1].x + dx / len * 45, p2[1].y + dy / len * 45);
        check(`${label}: the finger has to stay on the path`, (await litDots()) === 0);
        await slideAll(p2);
      }
      await sleep(2200);
      check(`${label}: finish screen appears`, await won());
      if (step === 4) {
        check('diya: the finish button says More Diyas', (await js(`document.querySelector('.win-next').textContent`)) === 'More Diyas');
        await next();
        check('diya: More Diyas plays level 6, and the tablet remembers it', (await js(`SG.current().peek()`)).filter(p => p.diya >= 0).length === 4 && (await js(`localStorage.getItem('sg.level.diya')`)) === '5');
      }
      if (step === 20) await shot('123-dy-win');
    }
    check('diya: the catch round a dot is never under the 56px rule', await js(`SG.levelsOf('diya').every(l => l.catchPx >= 28)`));
    // Help that comes by itself: a glow along the way, then a ring on the next dot, then the hand
    await play('diya', 4);
    {
      const cues = () => js(`({ glow: document.querySelectorAll('.dy-cue-glow').length, ring: document.querySelectorAll('.dy-cue-ring').length, hand: document.querySelectorAll('.dy-cues .demo-hand').length })`);
      await js(`SG.current().help.next()`); await sleep(100);
      let c = await cues();
      check('diya help 1: a soft glow along the way to the next diya', c.glow === 1 && c.ring === 0 && c.hand === 0, JSON.stringify(c));
      await js(`SG.current().help.next()`); await sleep(100);
      c = await cues();
      check('diya help 2: a ring on the next dot', c.glow === 0 && c.ring === 1, JSON.stringify(c));
      await js(`SG.current().help.next()`); await sleep(600);
      c = await cues();
      check('diya help 3: the hand slides the way', c.ring === 1 && c.hand === 1, JSON.stringify(c));
      await shot('123b-dy-cue-hand');
    }
    // A touch that lights nothing (a tap on the far diya): the next dot pulses, and the help comes
    await play('diya', 20);
    {
      const path = await js(`SG.current().peek()`);
      const far = path.findIndex((p, i) => i > 2 && p.diya >= 0);
      await click(path[far].x, path[far].y);
      await sleep(150);
      check('diya: a tap on the far diya lights nothing - the next dot pulses: "start here"', (await litDiyas()) === 1 && await js(`!!document.querySelector('.dy-dot.dy-pulse')`));
      await click(path[far].x, path[far].y);
      await sleep(150);
      check('diya: two touches that lit nothing bring the help', await js(`document.querySelectorAll('.dy-cue-glow, .dy-cue-ring').length > 0`));
    }
    await play('diya', 20);
    await js(`document.querySelector('.dy-board').focus()`);
    for (let i = 0; i < 12; i++) await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
    check('diya: the keyboard moves the light on too', (await litDiyas()) === 2);
    await viewport(390, 844, true);
    await play('diya', 20);
    {
      const path = await js(`SG.current().peek()`);
      await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: path[0].x, y: path[0].y }] });
      for (let i = 1; i <= 14; i++) {
        await send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: (path[i - 1].x + path[i].x) / 2 + 4, y: (path[i - 1].y + path[i].y) / 2 + 3 }] });
        await send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: path[i].x + 4, y: path[i].y + 3 }] });
      }
      await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      check('phone: a finger sliding along the dots lights them, and the next diya', (await litDiyas()) >= 2 && (await js(`pageYOffset`)) === 0, 'lit=' + await litDiyas());
      await shot('124-dy-phone');
    }
    await viewport(1024, 768, true);
    await play('diya', 32);
    await shot('125-dy-tablet');
    await viewport(1280, 800, false);
  }

  // ---------- Making Chai ----------
  if (want('chai')) {
    await viewport(1280, 800, false);
    const shelf = () => js(`SG.current().shelf()`);
    const itemAt = k => js(`(() => { const r = document.querySelectorAll('.ch-item')[${k}].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
    const panAt = () => js(`(() => { const r = document.querySelector('.ch-vessel').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * 0.3 }; })()`);
    const usedCount = () => js(`document.querySelectorAll('.ch-item.ch-used').length`);
    const recipe = () => js(`SG.current().recipe()`);
    const layoutInfo = () => js(`(() => { const c = [...document.querySelectorAll('.ch-item')]; const s = document.querySelector('.ch-scene').getBoundingClientRect(); return { count: c.length, w: Math.min(...c.map(x => x.offsetWidth)), bottom: Math.max(s.bottom, ...c.map(x => x.getBoundingClientRect().bottom)), scene: Math.round(s.width), vh: innerHeight, side: document.documentElement.scrollWidth - innerWidth }; })()`);
    // Puts in whatever can go in next, `n` times: by a tap, or by sliding it into the pan
    const cook = async (n, slide) => {
      for (let i = 0; i < n; i++) {
        const k = (await shelf()).findIndex(x => x.ready);
        if (k < 0) return;
        const at = await itemAt(k);
        const before = await usedCount();
        if (slide && i % 2) { const pan = await panAt(); await drag(at.x, at.y, pan.x, pan.y); } else await click(at.x, at.y);
        await sleep(1550);
        if ((await usedCount()) !== before + 1) { check(`chai: ${(await shelf())[k].key} goes in`, false, await statusText()); return; }
      }
    };

    await play('chai');
    {
      const info = await layoutInfo();
      check('chai: a kitchen with the pan on the stove, and five big things on the shelf, all on screen', info.count === 5 && info.w >= 96 && info.scene >= 400 && info.bottom <= info.vh && (await recipe()) === 'chai', JSON.stringify(info));
      check('chai: says what is being made, and asks what goes in first', (await js(`document.querySelector('.ch-recipe').textContent`)) === 'Chai' && (await statusText()).endsWith('What goes in first?'), await statusText());
      await shot('130-ch-start');
      // Too early: it shakes and stays put; after a second try, a hand points at one that goes in now.
      const early = (await shelf()).findIndex(x => x.key === 'cups');
      let at = await itemAt(early);
      await click(at.x, at.y);
      await sleep(300);
      check('chai: something that does not go in yet says "not yet", and nothing happens', (await statusText()) === 'Not yet. Try another.' && (await usedCount()) === 0, await statusText());
      const milk = (await shelf()).findIndex(x => x.key === 'milk');
      at = await itemAt(milk);
      const pan = await panAt();
      await drag(at.x, at.y, pan.x, pan.y);
      await sleep(500);
      check('chai: slid into the pan too early, it floats back to its place', (await usedCount()) === 0 && await js(`!document.querySelectorAll('.ch-item')[${milk}].style.transform`));
      check('chai: after a second try, a hand points at something that goes in now', (await statusText()).startsWith('This one') && await js(`document.querySelectorAll('.ch-item.ch-hint').length === 1 && document.querySelector('.ch-item.ch-hint').getAttribute('aria-label') === 'Water' && getComputedStyle(document.querySelector('.ch-hint .ch-point')).display === 'block'`), await statusText());
      await shot('131-ch-hint');
      // Letting go away from the pan: it floats back and nothing else happens.
      const water = (await shelf()).findIndex(x => x.key === 'water');
      at = await itemAt(water);
      await drag(at.x, at.y, at.x + 250, at.y - 20);
      await sleep(450);
      check('chai: letting go away from the pan changes nothing', (await usedCount()) === 0);
      // The water, slid into the pan: it pours in, and the gas lights
      await drag(at.x, at.y, pan.x, pan.y);
      await sleep(750);
      await shot('132-ch-pouring');
      check('chai: while it pours, a stream runs into the pan', await js(`!!document.querySelector('.ch-stream')`));
      await sleep(900);
      check('chai: the water is in: the pan fills and the gas lights; the jug is ticked on the shelf', (await usedCount()) === 1 && await js(`getComputedStyle(document.querySelector('.ch-level')).opacity === '1' && !!document.querySelector('.ch-flame.lit') && document.querySelector('.ch-item.ch-used').getAttribute('aria-label') === 'Water, done'`) && (await statusText()) === 'Good! What next?', await statusText());
      const colour = () => js(`document.querySelector('.ch-liquid').style.fill`);
      const clear = await colour();
      const tea = (await shelf()).findIndex(x => x.key === 'tea');
      at = await itemAt(tea);
      await click(at.x, at.y);
      await sleep(1600);
      check('chai: a tap puts the tea leaves in, and the water turns to tea', (await usedCount()) === 2 && (await colour()) !== clear && (await js(`document.querySelectorAll('.ch-bits ellipse').length`)) > 0);
      // The keyboard works too
      const milkNow = (await shelf()).findIndex(x => x.key === 'milk');
      await js(`document.querySelectorAll('.ch-item')[${milkNow}].focus()`);
      await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
      await sleep(1600);
      check('chai: the keyboard puts the milk in - it boils up, and steams', (await usedCount()) === 3 && await js(`!!document.querySelector('.ch-steam')`));
      await shot('133-ch-milk');
      await cook(2, true);
      check('chai: last, the cups: two cups of chai on the counter, and the gas off', await js(`document.querySelectorAll('.ch-served path').length >= 6 && !document.querySelector('.ch-flame.lit')`) && (await statusText()) === 'Chai is ready!', await statusText());
      await shot('134-ch-served');
      await sleep(3000);
      check('chai: the finish screen shows the finished kitchen, with Next Recipe', await won() && await js(`!!document.querySelector('.panel-art .ch-finished') && document.querySelector('.win-next').textContent === 'Next Recipe'`));
      await shot('135-ch-win');
      await next();
    }
    // That chai needed the hand: it is made once more, just the same; done without help, on
    check('chai: a recipe that needed the hand is made once more', (await recipe()) === 'chai' && (await js(`localStorage.getItem('sg.level.chai')`)) === '0', await recipe());
    await cook(5);
    await sleep(3000);
    await next();
    // Then the other recipes, the shortest first; then chai again
    for (const [key, things, vessel] of [['sharbat', 3, 'glass'], ['lassi', 4, 'glass'], ['nimbu', 5, 'glass'], ['chaas', 5, 'glass'], ['khichdi', 6, 'pot'], ['masala', 7, 'pan']]) {
      check(`chai: next comes ${key}, with ${things} things`, (await recipe()) === key && (await js(`document.querySelectorAll('.ch-item').length`)) === things, await recipe());
      if (key === 'nimbu') await shot('136-ch-nimbu-start');
      await cook(things, key === 'khichdi');
      if (key !== 'masala') await shot('137-ch-' + key + '-done');
      await sleep(3000);
      check(`chai ${key}: all in, in order, finishes the recipe`, await won(), await statusText().catch(() => ''));
      await next();
    }
    check('chai: after masala chai, chai again', (await recipe()) === 'chai');
    // A recipe that needed the hand twice is made once more
    for (let r = 0; r < 2; r++) {
      const early = (await shelf()).findIndex(x => x.key === 'cups');
      const at = await itemAt(early);
      await click(at.x, at.y); await sleep(500); await click(at.x, at.y); await sleep(500);
      await cook(1);
    }
    await cook(5);
    await sleep(3000);
    await next();
    check('chai: after needing the hand twice, the same recipe comes again', (await recipe()) === 'chai');

    // Help that comes by itself: a glow on the things that can go in; a ring round one; the hand
    await play('chai', 1);
    {
      const cues = () => js(`({ look: document.querySelectorAll('.ch-item.cue-look').length, ring: document.querySelectorAll('.ch-item.cue-ring').length, hand: document.querySelectorAll('.ch-item.ch-hint').length, status: document.querySelector('.status').textContent })`);
      await js(`SG.current().help.next()`); await sleep(100);
      let c = await cues();
      check('chai help 1: a soft glow on the things that can go in now (sharbat: the water and the syrup)', c.look === 2 && c.ring === 0 && c.hand === 0, JSON.stringify(c));
      await js(`SG.current().help.next()`); await sleep(100);
      c = await cues();
      check('chai help 2: a ring round one of them', c.look === 0 && c.ring === 1, JSON.stringify(c));
      await js(`SG.current().help.next()`); await sleep(100);
      c = await cues();
      check('chai help 3: the hand points at it - "This one!"', c.hand === 1 && c.status.startsWith('This one'), JSON.stringify(c));
      await shot('136b-ch-cue-hand');
      await cook(1);
      c = await cues();
      check('chai help: putting it in clears the help', c.look + c.ring + c.hand === 0, JSON.stringify(c));
    }
    // Each home's own recipes: filter coffee in Tamil, sheer khurma in Urdu - made start to finish
    await js(`SG.setLang('ta')`);
    await play('chai', 1);
    check('Tamil chai: the second recipe is filter coffee, named in Tamil', (await recipe()) === 'coffee' && /[\u0B80-\u0BFF]/.test(await js(`document.querySelector('.ch-recipe').textContent`)));
    await cook(4);
    await sleep(3000);
    check('Tamil chai: filter coffee is made, start to finish', await won());
    await js(`SG.setLang('ur')`);
    await play('chai', await js(`SG.levelsOf('chai', 'ur').findIndex(l => l.recipe === 'sheer')`));
    check('Urdu chai: sheer khurma, with six things', (await recipe()) === 'sheer' && (await js(`document.querySelectorAll('.ch-item').length`)) === 6);
    await cook(6, true);
    await shot('137b-ch-sheer-done');
    await sleep(3000);
    check('Urdu chai: sheer khurma is made, start to finish', await won());
    await js(`SG.setLang('en')`);

    await viewport(390, 844, true);
    await play('chai', 6);
    {
      const info = await layoutInfo();
      check('phone: masala chai\'s seven things and the kitchen all fit, big enough to press', info.count === 7 && info.w >= 72 && info.scene >= 300 && info.bottom <= info.vh && info.side <= 0, JSON.stringify(info));
      await shot('138-ch-phone');
      const k = (await shelf()).findIndex(x => x.ready);
      const at = await itemAt(k);
      const pan = await panAt();
      await touchDrag(at.x, at.y, pan.x, pan.y);
      await sleep(1600);
      check('phone: sliding a finger puts it in the pan, and the page does not scroll', (await usedCount()) === 1 && (await js(`pageYOffset`)) === 0);
    }
    for (const [w, h, name] of [[844, 390, 'phone-landscape'], [360, 640, 'small-phone'], [768, 1024, 'tablet-portrait'], [1024, 690, 'tablet-short']]) {
      await viewport(w, h, true);
      await play('chai', 6);
      const info = await layoutInfo();
      check(`${name}: the kitchen and all seven things fit, big enough to press`, info.w >= 72 && info.bottom <= info.vh && info.side <= 0 && info.scene >= 200, JSON.stringify(info));
      await shot('139-ch-' + name);
    }
    await viewport(1280, 800, false);
    await js(`SG.setLang('hi')`);
    await play('chai', 2);
    check('Hindi chai: the things are named in Hindi', await js(`[...document.querySelectorAll('.ch-item-name')].every(n => /[\\u0900-\\u097F]/.test(n.textContent))`) && (await statusText()).endsWith('पहले क्या डालें?') && /[\u0900-\u097F]/.test(await js(`document.querySelector('.ch-recipe').textContent`)), await statusText());
    await shot('140-ch-hindi');
    await js(`SG.setLang('en')`);
  }

  // ---------- Usage counts (analytics) ----------
  if (want('analytics')) {
    await viewport(1280, 800, false);
    // (from level 1, as a first visit would be - with no guided start, which is tested on its own)
    await js(`['tilematch', 'numbers'].forEach(k => { localStorage.removeItem('sg.level.' + k); localStorage.removeItem('sg.hard.' + k); localStorage.setItem('sg.reached.' + k, '99'); })`);
    await go('#/');
    // One visit: a game with a slip, finished, and on to the next round; another left half way; a setting changed
    await js(`location.hash = '#/tilematch'`); await sleep(300);
    await js(`document.fonts.ready.then(() => true)`); await sleep(200); // (the tiles settle once the letters have loaded)
    {
      const tiles = await js(`[...document.querySelectorAll('.tm-tile')].map(x => { const r = x.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, face: x.querySelector('.tm-face').textContent }; })`);
      const by = {};
      tiles.forEach((t, i) => (by[t.face] = by[t.face] || []).push(i));
      const sets = Object.values(by);
      await click(tiles[sets[0][0]].x, tiles[sets[0][0]].y);
      await click(tiles[sets[1][0]].x, tiles[sets[1][0]].y); // not the same: a miss
      for (const set of sets) for (const k of set) await click(tiles[k].x, tiles[k].y);
      await sleep(2300);
      await next();
    }
    await js(`location.hash = '#/numbers'`); await sleep(300);
    await js(`document.querySelector('.nh-hint').click()`);
    await js(`[...document.querySelectorAll('.nh-tile')].find(b => b.textContent === '1').click()`);
    await js(`location.hash = '#/settings'`); await sleep(300);
    await js(`[...document.querySelectorAll('.chooser button')].find(b => b.textContent === 'Left').click()`);
    await js(`[...document.querySelectorAll('.chooser button')].find(b => b.textContent === 'Right').click()`);
    const events = await js(`SG.track.log.map(e => e.kind === 'page' ? 'page ' + e.url : e.name + ' ' + JSON.stringify(e.data))`);
    const find = (name, test) => events.find(e => e.startsWith(name + ' ') && test(JSON.parse(e.slice(name.length + 1))));
    check('analytics: a visit is recorded as pages and events', events.some(e => e === 'page /#/tilematch') && !!find('app-open', d => d.lang === 'en' && d.screen === 'computer'), events.join(' | '));
    check('analytics: a finished round, with its time and slips', !!find('game-start', d => d.game === 'tilematch' && d.level === 'step1') && !!find('game-finish', d => d.game === 'tilematch' && d.misses === 1 && d.seconds >= 0), events.join(' | '));
    check('analytics: Next counts the next round, one step on', !!find('game-start', d => d.game === 'tilematch' && d.level === 'step2'), events.join(' | '));
    check('analytics: a game left half way, with its hint', !!find('game-leave', d => d.game === 'numbers' && d.progress === true && d.hints === 1), events.join(' | '));
    check('analytics: settings changes', !!find('settings', d => d.what === 'hand' && d.value === 'left'));
    check('analytics: the settings page says what is counted', (await js(`document.querySelector('.settings-note').textContent`)).startsWith('Anonymous use counts'));
    // Offline: events wait on the tablet, then go when it is back online
    await js(`window.sent = []; SG.track.testMode({ track: (name, data) => window.sent.push(typeof name === 'function' ? 'page' : name) })`);
    await send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    await js(`SG.track.event('while-offline', {})`);
    const waiting = await js(`JSON.parse(localStorage.getItem('sg.track.queue') || '[]').map(e => e.name)`);
    await send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    await js(`SG.track.flush()`);
    check('analytics: made offline, sent once back online', waiting.includes('while-offline') && (await js(`window.sent.includes('while-offline') && JSON.parse(localStorage.getItem('sg.track.queue') || '[]').length === 0`)), JSON.stringify(waiting));
    await js(`SG.track.testMode(null)`);
    check('analytics: nothing is ever sent from a test machine', !requested.some(u => /umami/i.test(u)), requested.filter(u => /umami/i.test(u)).join());
  }

  // ---------- Every screen fits on the screen: no scrolling, ever ----------
  // ---------- Every language: each game opens and speaks it, in its own script and font ----------
  // (that each language file is complete is checked by `node tests/check-languages.mjs`)
  if (want('languages')) {
    await viewport(390, 664, true);
    const LETTERS = { deva: '\\u0900-\\u097F', guru: '\\u0A00-\\u0A7F', beng: '\\u0980-\\u09FF', gujr: '\\u0A80-\\u0AFF', taml: '\\u0B80-\\u0BFF', telu: '\\u0C00-\\u0C7F', knda: '\\u0C80-\\u0CFF', mlym: '\\u0D00-\\u0D7F', arab: '\\u0600-\\u06FF' };
    const FONTS = { guru: 'BalooPaaji2', beng: 'BalooDa2', gujr: 'BalooBhai2', taml: 'BalooThambi2', telu: 'BalooTammudu2', arab: 'BalooBhaijaan2', deva: 'Baloo2-devanagari' };
    const packs = await js(`SG.languages.map(l => ({ code: l.code, name: l.name, script: l.script }))`);
    for (const pack of packs.filter(p => p.code !== 'en')) {
      const bad = [];
      const inScript = `(t => new RegExp('[${LETTERS[pack.script]}]').test(t || ''))`;
      await chooseLanguage(pack.name);
      const home = await js(`({ lang: document.documentElement.lang, dir: document.documentElement.dir, titles: [...document.querySelectorAll('.tile-title')].every(n => ${inScript}(n.textContent)), app: ${inScript}(document.querySelector('.home-title').textContent) })`);
      if (home.lang !== pack.code) bad.push('the page is not in ' + pack.code);
      if (home.dir !== (pack.script === 'arab' ? 'rtl' : 'ltr')) bad.push('reads the wrong way (' + home.dir + ')');
      if (!home.titles || !home.app) bad.push('home is not in its script');
      if (['guru', 'taml', 'arab'].includes(pack.script)) await shot('85-lang-' + pack.code + '-home');
      for (const key of await js(`SG.games.map(g => g.key)`)) {
        await go('#/' + key);
        const said = await js(`(() => { const s = document.querySelector('.status'); const b = document.querySelector('.bar-help'); return { status: s && s.textContent, help: b && b.textContent }; })()`);
        if (!await js(`${inScript}(${JSON.stringify(said.status)})`)) bad.push(`${key}: status not in its script ("${said.status}")`);
        if (!await js(`${inScript}(${JSON.stringify(said.help)})`)) bad.push(`${key}: How to play not in its script`);
        if (key === 'wordsearch') {
          const ws = await js(SOLVE);
          if (ws.words.some(w => w.missing)) bad.push('word search: a word is not in the grid');
          if (!await js(`[...document.querySelectorAll('.ws-word-text')].every(n => ${inScript}(n.textContent))`)) bad.push('word search: words not in its script');
          // written right to left: a word across reads from right to left
          if (pack.script === 'arab' && ws.words.some(w => w.dir[0] === 0 && w.dir[1] === 1)) bad.push('word search: a word across reads left to right');
          if (['guru', 'taml', 'arab'].includes(pack.script)) await shot('86-lang-' + pack.code + '-wordsearch');
        }
        if (key === 'tilematch' && !await js(`[...document.querySelectorAll('.tm-tile')].every(b => ${inScript}(b.getAttribute('aria-label')))`)) bad.push('tile match: a picture is not named in its script');
        if (key === 'harmonium') {
          if (!await js(`[...document.querySelectorAll('.hm-chip:not(.hm-held)')].every(c => ${inScript}(c.textContent)) && [...document.querySelectorAll('.hm-name')].every(c => ${inScript}(c.textContent))`)) bad.push('harmonium: song or keys not in its script');
          if (pack.script === 'arab') await shot('87-lang-ur-harmonium');
        }
        if (key === 'sorting' && !await js(`[...document.querySelectorAll('.so-basket-name, .so-card-name')].every(n => ${inScript}(n.textContent))`)) bad.push('sorting: a name is not in its script');
        if (key === 'sorting' && pack.code === 'ur' && await js(`SG.levelsOf('sorting').some(l => l.baskets.includes('puja'))`)) bad.push('sorting: Urdu has a Puja basket');
        if (key === 'chai' && !await js(`[...document.querySelectorAll('.ch-item-name')].every(n => ${inScript}(n.textContent))`)) bad.push('chai: a name is not in its script');
      }
      if (FONTS[pack.script] && !requested.some(u => u.includes(FONTS[pack.script]))) bad.push('its own font was not used');
      check(`${pack.code}: every game opens in it, in its own script and font${pack.script === 'arab' ? ', right to left' : ''}`, bad.length === 0, bad.join('; '));
    }
    // the phone's own language is used on a first visit
    const userAgent = await js(`navigator.userAgent`);
    await js(`localStorage.removeItem('sg.lang')`);
    await send('Emulation.setUserAgentOverride', { userAgent, acceptLanguage: 'ta-IN,ta,en' });
    await go('#/');
    check('a first visit is in the phone\'s own language (Tamil here)', (await js(`SG.lang`)) === 'ta' && (await js(`document.querySelector('.home-language').textContent`)) === 'தமிழ்');
    await send('Emulation.setUserAgentOverride', { userAgent, acceptLanguage: 'en-US,en' });
    await chooseLanguage('English');
    await viewport(1280, 800, false);
  }

  if (want('fit')) {
    // [name, width, height, touch, the smallest a button may be (px)]
    // A phone is checked at the height a web page really gets - with the browser's own bars
    // showing ("in-browser") - as well as full screen (installed on the home screen). Nobody
    // should have to turn their phone, so upright comes first. On a phone the colours of the
    // Colouring Book and Rangoli go six to a row: 48px on the narrowest. Held sideways there is
    // very little height: the top bar is 52px, and the colours 44px on the smallest phone.
    const SIZES = [
      ['desktop', 1280, 800, false, 56], ['laptop-short', 1280, 650, false, 56],
      ['tablet-landscape', 1024, 768, true, 56], ['tablet-landscape-toolbars', 1024, 690, true, 56], ['tablet-portrait', 768, 1024, true, 56],
      ['phone', 390, 844, true, 48], ['phone-in-browser', 390, 664, true, 48], ['phone-large-in-browser', 412, 780, true, 48],
      ['phone-small', 360, 640, true, 48], ['phone-small-in-browser', 360, 560, true, 48],
      ['phone-landscape', 844, 390, true, 52], ['phone-landscape-in-browser', 844, 340, true, 52], ['phone-small-landscape', 667, 330, true, 44]
    ];
    const games = await js(`SG.games.map(g => g.key)`);
    // How far the page reaches past the screen (down, or off either side), and the smallest button/tile on it
    const OVER = `(() => {
      const d = document.documentElement;
      const seen = b => b.getClientRects().length && !b.closest('[hidden]') && getComputedStyle(b).visibility !== 'hidden';
      const visible = [...document.querySelectorAll('.btn, .tile, .pressable')].filter(seen);
      const sides = [...document.querySelectorAll('#view *')].filter(n => seen(n) && !n.closest('.confetti, svg, .sr-only') && !/absolute/.test(getComputedStyle(n).position))
        .map(n => n.getBoundingClientRect()).map(r => Math.max(-r.left, r.right - innerWidth));
      const tile = document.querySelector('.tile');
      return { down: Math.max(d.scrollHeight, document.body.scrollHeight) - innerHeight, side: Math.round(Math.max(d.scrollWidth - innerWidth, ...sides)),
        smallest: visible.length ? Math.round(Math.min(...visible.map(b => Math.min(b.getBoundingClientRect().width, b.getBoundingClientRect().height)))) : 999,
        scrolls: !!document.querySelector('.app-scroll'), tile: tile ? [Math.round(tile.getBoundingClientRect().width), Math.round(tile.getBoundingClientRect().height)] : null };
    })()`;
    for (const [size, w, h, mobile, smallest] of SIZES) {
      await viewport(w, h, mobile);
      const bad = [];
      const measure = async (name, shotName) => {
        await sleep(120);
        const o = await js(OVER);
        // Only the home page may scroll, and only where its ten tiles cannot be big on one screen
        const mayScroll = o.scrolls && shotName === 'home' && w < 1000;
        if ((o.down > 1 && !mayScroll) || o.side > 1 || o.smallest < smallest) {
          bad.push(`${name} (down ${o.down}, side ${o.side}, smallest ${o.smallest})`);
          if (shotName) await shot('90-fit-' + size + '-' + shotName);
        } else if (['home', 'sorting-intro', 'wordsearch-finish', 'howto', 'sorting-last', 'chai-first', 'chai-last', 'wordsearch-last', 'harmonium-last', 'colouring-first', 'rangoli-first', 'numbers-first', 'wordsearch-first', 'colouring-finish'].includes(shotName)) {
          await shot('91-' + size + '-' + shotName);
        }
        // Home: every tile big enough for its picture and name, whether the page scrolls or not
        if (shotName === 'home' && !(o.tile[0] >= 140 && o.tile[1] >= 124) && !(o.tile[0] >= 250 && o.tile[1] >= 84)) bad.push(`home tiles too small (${o.tile.join('x')})`);
      };
      for (const hash of ['#/', '#/settings']) { await go(hash); await measure(hash, hash.replace(/\W/g, '') || 'home'); }
      for (const key of games) {
        await js(`localStorage.removeItem('sg.seen.${key}')`);
        await go('#/' + key);
        await measure(key + ' first-time page', key + '-intro');
        await seenAll();
        await go('#/' + key);
        await measure(key + ' first step', key + '-first');
        await js(`SG.current().step(99)`); // the last step
        await measure(key + ' last step', key + '-last');
        await js(`SG.current().finish()`);
        await measure(key + ' finish screen', key + '-finish');
      }
      // How to play, over a game under way
      await play('tilematch', 26);
      await js(`(() => { const t = [...document.querySelectorAll('.tm-tile')]; const f = t.map(x => x.querySelector('.tm-face').textContent); t.filter((x, i) => f[i] === f[0]).forEach(x => x.click()); })()`);
      await js(`location.hash = '#/tilematch/howto'`);
      await measure('How to play over a game under way', 'howto');
      check(`fits the screen at ${size} (${w}x${h}): every page, nothing off the screen, buttons at least ${smallest}px`, bad.length === 0, bad.join('; '));
    }

    // The smallest phone (and any phone with its display enlarged): a page may now be a little
    // taller than the screen, but nothing runs off the side, and every button can be reached.
    await viewport(320, 480, true);
    {
      const bad = [];
      const tiny = async name => {
        await sleep(120);
        const o = await js(OVER);
        if (o.side > 1 || o.smallest < 42 || (o.down > 60 && !o.scrolls)) bad.push(`${name} (down ${o.down}, side ${o.side}, smallest ${o.smallest})`);
      };
      await go('#/'); await tiny('home');
      await shot('92-phone-tiny-home');
      for (const key of games) {
        await go('#/' + key); await tiny(key + ' first step');
        await js(`SG.current().step(99)`); await tiny(key + ' last step');
        if (['wordsearch', 'colouring', 'harmonium', 'chai'].includes(key)) await shot('92-phone-tiny-' + key);
        await js(`SG.current().finish()`); await sleep(100); await tiny(key + ' finish screen');
        // (the finish screen holds everything inside its panel, or lets the page scroll to it)
        const cut = await js(`(() => { const p = document.querySelector('.panel'); const a = document.querySelector('.panel-actions').getBoundingClientRect(); const r = p.getBoundingClientRect(); return a.bottom > r.bottom + 1 && !document.querySelector('.panel-wrap.fit-5'); })()`);
        if (cut) bad.push(key + ' finish screen: a button is cut off');
      }
      check('a very small phone (320x480): nothing off the side, every button can be reached', bad.length === 0, bad.join('; '));
    }
    await viewport(1280, 800, false);
  }

  // ---------- The first-time page of every game: a hand acts out the move ----------
  if (want('intro')) {
    await viewport(1024, 768, true);
    for (const key of await js(`SG.games.map(g => g.key)`)) {
      await js(`localStorage.removeItem('sg.seen.${key}')`);
      await go('#/' + key);
      await sleep(1100); // the moment the finger presses
      await shot('03-intro-' + key);
      check(`${key}: the first-time page shows a hand acting out the move, and one Start button`, await js(`!!document.querySelector('.intro .demo-run .demo-hand') && document.querySelectorAll('.intro button').length === 1`));
    }
    await seenAll();
    await viewport(1280, 800, false);
  }

  // ---------- Home, with the whole collection ----------
  if (want('home')) {
    for (const [name, w, h, mobile] of [['desktop', 1280, 800, false], ['tablet-landscape', 1024, 768, true], ['tablet-portrait', 768, 1024, true], ['phone', 390, 844, true]]) {
      await viewport(w, h, mobile);
      await go('#/');
      await shot('80-home-' + name);
      check(`home ${name}: every game tile, no sideways scroll`, (await js(`document.querySelectorAll('.tile').length === SG.games.length`)) && await noSideScroll());
    }
    await viewport(1280, 800, false);
  }
} catch (err) {
  problems.push('DRIVER ERROR: ' + err.stack);
} finally {
  console.log(results.join('\n'));
  console.log('\nPage problems: ' + (problems.length ? '\n' + problems.join('\n') : 'none'));
  console.log(`\n${results.filter(r => r.startsWith('PASS')).length} passed, ${results.filter(r => r.startsWith('FAIL')).length} failed`);
  try { await send('Browser.close'); } catch { /* already gone */ }
  ws.close();
  closeEdge();
  server.close();
  if (problems.length || results.some(r => r.startsWith('FAIL'))) process.exitCode = 1;
}
