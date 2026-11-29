// Drafts js/levels/wordsearch.js: 50 levels for each language, from that language's own topics
// (js/lang/*.js `themes`; English and Hindi in js/words.js). Run it again after a topic gains or
// loses words; then read the result, and run tests/check-levels.mjs.
//
//     node tests/make-wordsearch-levels.mjs
//
// The steps follow docs/research/levels-research-2026-11.md: a small grid with a few short words
// that read the usual way at first; then words that run down; slanting words only in the last
// levels; never backwards; 10 x 10 at most. Each level is one topic, its most everyday words
// first, never two words too alike (RAIN / RAINBOW, NANA / NANI), and always at least two short ones,
// so even the smallest phone grid has words to find. Every level is built at every grid size a
// screen might need, to be sure it can be - and that no word can be found in two places.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { load, ROOT, occurrences, tooAlike } from './levels-load.mjs';

const SG = load(['wordsearch']);
const WS = SG.wordsearch;

// [first level, last level, grid, words, ways, longest word (squares), what is new]
const BANDS = [
  [1, 6, 5, 3, ['across'], 4, 'a small grid, three short words, all reading across'],
  [7, 14, 6, 4, ['across', 'down'], 5, 'words that run down too'],
  [15, 24, 7, 5, ['across', 'down'], 6, 'five words'],
  [25, 34, 8, 6, ['across', 'down'], 7, 'six words'],
  [35, 42, 9, 7, ['across', 'down', 'diagonal'], 8, 'slanting words, going down'],
  [43, 50, 10, 8, ['across', 'down', 'diagonal', 'rising'], 9, 'slanting words, going up too']
];
const SHORT = 5; // squares: each level has at least two words this short


function draft(code) {
  SG.setLang(code);
  const script = SG.script();
  const themes = SG.language().themes || SG.themes[code];
  const cursor = themes.map(() => 0);
  const levels = [];
  const notes = [];
  let topic = 0;
  for (const [from, to, size, count, ways, longest, note] of BANDS) {
    for (let n = from; n <= to; n++) {
      let level = null;
      for (let tries = 0; tries < themes.length && !level; tries++) {
        const t = (topic + tries) % themes.length;
        const theme = themes[t];
        const all = theme.words.map((text, order) => ({ text, order, letters: script.split(text) }))
          .filter(w => w.letters.length >= WS.minWord);
        for (let most = longest; most <= size && !level; most++) {
          const fit = all.filter(w => w.letters.length <= most);
          if (fit.length < count) continue;
          // from where this topic got to last time, so the words change from level to level
          const turn = fit.slice(cursor[t] % fit.length).concat(fit.slice(0, cursor[t] % fit.length));
          const picked = [];
          for (const w of turn) {
            if (picked.length === count) break;
            if (picked.some(p => tooAlike(p.letters, w.letters))) continue;
            picked.push(w);
          }
          if (picked.length < count) continue;
          // at least two short words, swapped in for the longest if need be
          const shortOnes = fit.filter(w => w.letters.length <= SHORT && !picked.includes(w) &&
            !picked.some(p => tooAlike(p.letters, w.letters)));
          while (picked.filter(w => w.letters.length <= SHORT).length < 2 && shortOnes.length) {
            picked.sort((a, b) => b.letters.length - a.letters.length);
            picked[0] = shortOnes.shift();
          }
          if (picked.filter(w => w.letters.length <= SHORT).length < 2) continue;
          cursor[t] += count;
          if (most > longest) notes.push(`level ${n} (${theme.name}): words up to ${most} squares (not ${longest}): too few shorter ones`);
          picked.sort((a, b) => a.letters.length - b.letters.length || a.order - b.order);
          level = { topic: theme.name, size, ways, words: picked.map(w => w.text), seed: n };
        }
        if (level && tries) notes.push(`level ${n}: topic ${theme.name} (the one in turn had too few words)`);
      }
      if (!level) throw new Error(`${code} level ${n}: no topic has enough words`);
      topic = (topic + 1) % themes.length;
      // It must build at every grid size a screen might need (a new seed if not)
      for (let attempt = 0; ; attempt++) {
        let ok = true, why = '';
        for (let g = size; g >= WS.minGrid && ok; g--) {
          try {
            // ...and each of its words can be found in just one place
            const puzzle = WS.buildLevel(level, g);
            const twice = puzzle.placements.filter(p => occurrences(puzzle.grid, p.letters) !== 1);
            ok = !twice.length;
            why = `grid ${g}: ${twice.map(p => p.word).join(', ')} found more than once`;
          } catch (e) { ok = false; why = `grid ${g}: ${e.message}`; }
        }
        if (ok) break;
        if (attempt > 60) throw new Error(`${code} level ${n} (${level.words.join(', ')}) cannot be built: ${why}`);
        level.seed += 1000;
      }
      level.note = n === from ? note : '';
      levels.push(level);
    }
  }
  return { levels, notes };
}

const q = s => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
let body = '';
for (const pack of SG.languages) {
  const { levels, notes } = draft(pack.code);
  body += `\n  // ${pack.english}${pack.english !== pack.name ? ' - ' + pack.name : ''}\n  ${pack.code}: levels([\n`;
  body += levels.map((l, i) => (l.note ? `    // From level ${i + 1}: ${l.note}\n` : '') +
    `    [${q(l.topic)}, ${l.size}, ${q(l.ways.join(' '))}, ${q(l.words.join(', '))}, ${l.seed}]${i < levels.length - 1 ? ',' : ''} // ${i + 1}`).join('\n');
  body += `\n  ])${pack === SG.languages[SG.languages.length - 1] ? '' : ','}\n`;
  console.log(`${pack.code}: ${levels.length} levels${notes.length ? '\n  ' + notes.join('\n  ') : ''}`);
}

const file = `// Word Search: its levels, in the order they are played, for each language (see js/levels.js).
// Drafted by tests/make-wordsearch-levels.mjs from each language's own topics; edit freely, then
// run tests/check-levels.mjs. To see every level's grid as a player would, run
//     node tests/level-sheet.mjs wordsearch hi
//
// Each level is [topic, grid, ways, words, seed]:
//   topic - the name of one of the language's word search topics (it shows with its picture)
//   grid  - squares a side (a phone too small for it gets a smaller grid with the shorter words)
//   ways  - how the words run: across (the way the language reads), down, diagonal (slanting
//           down), rising (slanting up). Never backwards.
//   words - in the order they are kept when a small grid has room for fewer
//   seed  - where the letters go: the same seed lays the grid out the same way every time
(function (SG) {
  'use strict';

  function levels(list) {
    return list.map(function (level) {
      return { topic: level[0], size: level[1], ways: level[2].split(' '), words: level[3].split(', '), seed: level[4] };
    });
  }

  SG.addLevels('wordsearch', {${body}  });
})(window.SG);
`;
writeFileSync(join(ROOT, 'js/levels/wordsearch.js'), file);
console.log('js/levels/wordsearch.js written');
