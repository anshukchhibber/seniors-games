// Checks that every language file is complete, without a browser:
//
//     node tests/check-languages.mjs          every language
//     node tests/check-languages.mjs pa ta    just these
//
// For each language: every phrase English has (and the same blanks to fill in: numbers, names), a
// name for every picture and thing in the games, the harmonium's notes and song syllables in its
// script, and word search topics whose words fit the grid. Prints what is missing; exits 1 if
// anything is.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = file => readFileSync(join(ROOT, file), 'utf8');

// A pretend page: just enough for js/i18n.js, js/scripts.js and the language files
const SG = { store: { get: (k, fallback) => fallback, set() {} }, rand: n => Math.floor(Math.random() * n) };
const html = { setAttribute() {}, removeAttribute() {}, classList: { toggle() {} } };
const context = vm.createContext({ window: { SG }, navigator: { languages: ['en'] }, document: { documentElement: html } });
const run = file => vm.runInContext(read(file), context, { filename: file });
run('js/i18n.js');
run('js/scripts.js');
// (a file that does not even load is reported for its own language; it does not stop the others)
const broken = {};
for (const f of readdirSync(join(ROOT, 'js/lang')).filter(f => f.endsWith('.js'))) {
  try { run('js/lang/' + f); } catch (e) { broken[f.replace(/\.js$/, '')] = e.message; }
}

// Every name the games show, by its English name (they sit beside each picture in the game files)
const NAMES = new Map(); // name -> where it is used
for (const file of ['tilematch', 'sorting', 'pattern', 'colouring', 'rangoli', 'chai']) {
  const src = read(`js/${file}.js`);
  for (const m of src.matchAll(/\ben: '([^']+)'/g)) if (!NAMES.has(m[1])) NAMES.set(m[1], file);
  // Sort into Baskets: [picture, English, Hindi] (a picture is an emoji, never plain letters)
  if (file === 'sorting') for (const m of src.matchAll(/\['[^'\x00-\x7F][^']*', '([^']+)', '[^']+'(?:, true)?\]/g)) if (!NAMES.has(m[1])) NAMES.set(m[1], file);
}
// The syllables of the harmonium's songs, as written in Hindi
const songs = read('js/harmonium.js');
const SYLLABLES = new Map(); // Hindi syllable -> how it is sung, in roman letters
for (const m of songs.slice(songs.indexOf('const SONGS'), songs.indexOf('const FREE_KEYS')).matchAll(/\['[^']*', '([^']*)', '([^']*)'\]/g)) {
  if (m[1] === '=') continue; // (a sargam warm-up: its words are the notes' own names, from `notes`)
  SYLLABLES.set(m[1], (SYLLABLES.has(m[1]) ? SYLLABLES.get(m[1]) + '/' : '') + m[2]);
}

const en = SG.languages.find(l => l.code === 'en');
const wanted = process.argv.slice(2);
let bad = 0;
for (const [code, error] of Object.entries(broken)) {
  if (wanted.length && !wanted.includes(code)) continue;
  console.log(`${code}: js/lang/${code}.js does not load: ${error}`);
  bad++;
}
for (const code of wanted) {
  if (!broken[code] && !SG.languages.some(l => l.code === code)) { console.log(`${code}: no js/lang/${code}.js yet`); bad++; }
}

function sayAll(value) {
  if (typeof value === 'function') return value.apply(null, Array.from({ length: value.length }, (_, i) => i ? 2 : 3));
  return Array.isArray(value) ? value.join(' ') : value;
}

for (const pack of SG.languages) {
  if (pack.code === 'en' || (wanted.length && !wanted.includes(pack.code))) continue;
  const problems = [];
  const script = SG.scripts[pack.script];
  if (!pack.name || !pack.english) problems.push('needs `name` (in its own script) and `english`');
  if (!script) problems.push(`unknown script '${pack.script}' (see js/scripts.js)`);
  if (!['indian', 'classic'].includes(pack.pictures)) problems.push("`pictures` must be 'indian' or 'classic'");

  // Every phrase, with the same blanks
  for (const [key, value] of Object.entries(en.strings)) {
    const mine = pack.strings[key];
    if (mine === undefined) { problems.push(`missing phrase '${key}'`); continue; }
    if (typeof mine !== typeof value || Array.isArray(mine) !== Array.isArray(value)) { problems.push(`'${key}' should be a ${typeof value === 'function' ? 'function' : Array.isArray(value) ? 'list' : 'string'}`); continue; }
    if (typeof value === 'function' && mine.length !== value.length) problems.push(`'${key}' should take ${value.length} value(s), like English`);
    if (Array.isArray(value) && mine.length !== value.length) problems.push(`'${key}' should have ${value.length} lines`);
    try {
      const said = sayAll(mine);
      if (typeof said !== 'string' || !said.trim()) problems.push(`'${key}' says nothing`);
      else if (/undefined|NaN/.test(said)) problems.push(`'${key}' says "${said}"`);
    } catch (e) { problems.push(`'${key}' fails: ${e.message}`); }
  }
  for (const key of Object.keys(pack.strings)) if (!(key in en.strings)) problems.push(`'${key}' is not a phrase English has (a typo?)`);

  // Hindi names its pictures beside them in the game files and has its topics in js/words.js
  if (pack.code !== 'hi') {
    for (const [name, where] of NAMES) if (!pack.names || !pack.names[name]) problems.push(`missing name '${name}' (${where})`);
    if (pack.names) for (const name of Object.keys(pack.names)) if (!NAMES.has(name)) problems.push(`name '${name}' is not used by any game (a typo?)`);

    // Word search topics: words that fit the grid, enough short ones for a phone
    const themes = pack.themes || [];
    if (themes.length < 8) problems.push(`needs at least 8 word search topics (has ${themes.length})`);
    for (const theme of themes) {
      const words = theme.words || [];
      if (!theme.name || !theme.icon) problems.push(`topic needs a name and an icon: ${JSON.stringify(theme.name)}`);
      if (words.length < 10) problems.push(`topic '${theme.name}': needs at least 10 words (has ${words.length})`);
      if (new Set(words).size !== words.length) problems.push(`topic '${theme.name}': a word is there twice`);
      const sizes = words.map(w => script ? script.split(w).length : 0);
      words.forEach((w, i) => {
        if (/[\s\-.,'’]/.test(w)) problems.push(`topic '${theme.name}': '${w}' has a space or punctuation`);
        if (sizes[i] < 3 || sizes[i] > 12) problems.push(`topic '${theme.name}': '${w}' is ${sizes[i]} squares (3 to 12)`);
      });
      if (sizes.filter(s => s >= 3 && s <= 6).length < 8) problems.push(`topic '${theme.name}': needs at least 8 words of 3 to 6 squares, for a phone`);
    }
  }

  // The harmonium: its notes and the songs' syllables, unless the language writes like Hindi
  if (pack.script !== 'deva' && pack.script !== 'latn') {
    for (const n of ['S', 'R', 'G', 'M', 'P', 'D', 'N']) if (!pack.notes || !pack.notes[n]) problems.push(`missing harmonium note '${n}'`);
    for (const [s, sung] of SYLLABLES) if (!pack.lyrics || !pack.lyrics[s]) problems.push(`missing song syllable '${s}' (sung "${sung}")`);
  }

  bad += problems.length;
  console.log(`${pack.code} (${pack.english}): ${problems.length ? problems.length + ' problem(s)\n  ' + problems.join('\n  ') : 'complete'}`);
}
if (!SG.languages.length) { console.log('No languages found'); bad++; }
process.exitCode = bad ? 1 : 0;
