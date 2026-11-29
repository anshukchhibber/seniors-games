// Loads the languages, the games and their levels without a browser, for tests/check-levels.mjs
// and tests/level-sheet.mjs. Returns SG, with SG.lang set by SG.setLang(code) as in the app.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = file => readFileSync(join(ROOT, file), 'utf8');

// `also`: other games to load whose levels are not written yet (for drafting them)
export function load(also = []) {
  // A pretend page: just enough for the app's shared code (js/util.js), the languages and the games
  // to load - nothing is drawn
  const SG = {};
  const html = { setAttribute() {}, removeAttribute() {}, classList: { toggle() {} }, style: { setProperty() {} } };
  const context = vm.createContext({
    window: { SG, addEventListener() {}, matchMedia: () => ({ matches: false }) },
    navigator: { languages: ['en'] },
    document: { documentElement: html, addEventListener() {}, getElementById: () => null },
    localStorage: { getItem: () => null, setItem() {} }
  });
  const run = file => vm.runInContext(read(file), context, { filename: file });
  run('js/util.js');
  SG.track = { round() {}, count() {} };
  run('js/i18n.js');
  run('js/scripts.js');
  // (in the order index.html loads them: the order they are offered in)
  for (const m of read('index.html').matchAll(/<script src="(js\/lang\/[a-z]+\.js)"/g)) run(m[1]);
  run('js/levels.js');
  // Each game whose levels are written down: its own file first (its pictures and names), then its levels
  const games = readdirSync(join(ROOT, 'js/levels')).filter(f => f.endsWith('.js')).map(f => f.replace(/\.js$/, ''));
  run('js/words.js');
  for (const game of also) if (!games.includes(game)) run(`js/${game}.js`);
  for (const game of games) {
    run(`js/${game}.js`);
    run(`js/levels/${game}.js`);
  }
  SG.levelGames = games;
  return SG;
}

// How many times `letters` (a word, one square each) can be read in a word search grid, in any of
// the eight directions. A word in a finished puzzle should be there exactly once.
export function occurrences(grid, letters) {
  const n = grid.length;
  const dirs = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];
  let found = 0;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) for (const [dr, dc] of dirs) {
    let i = 0;
    while (i < letters.length && r + dr * i >= 0 && r + dr * i < n && c + dc * i >= 0 && c + dc * i < n &&
      grid[r + dr * i][c + dc * i] === letters[i]) i++;
    if (i === letters.length) found++;
  }
  // (a palindrome reads the same both ways: count it once)
  return letters.join('') === letters.slice().reverse().join('') ? found / 2 : found;
}

const key = letters => '|' + letters.join('|') + '|';
// Two words too alike for one puzzle: one hides inside the other (RAIN / RAINBOW), or they differ
// in a single square (NANA / NANI) - easy to mix up, and laid across each other they spell more
// copies of themselves.
// So is a word that is the other read backwards, or hides in it backwards (Urdu's ناک, nose,
// and کان, ear): the grid could not say which was found.
export function tooAlike(a, b) {
  const back = b.slice().reverse();
  if (key(a).includes(key(b)) || key(b).includes(key(a)) || key(a).includes(key(back)) || key(back).includes(key(a))) return true;
  if (a.length !== b.length) return false;
  return a.filter((x, i) => x !== b[i]).length <= 1;
}
