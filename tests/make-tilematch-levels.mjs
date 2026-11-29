// Drafts js/levels/tilematch.js: 40 levels of Tile Match, from each picture set (CLASSIC and
// INDIAN in js/tilematch.js; a language says which it uses). Run it again after a picture set
// changes; then read the result, and run tests/check-levels.mjs.
//
//     node tests/make-tilematch-levels.mjs
//
// The steps follow docs/levels-plan.md: three pairs at first, then a few more each time, up to
// twelve; then threes of a kind instead of pairs, starting small again. The pictures come round in
// turn, so a level shows ones the last did not; two look-alikes (the same colour and outline) are
// never in one level; and at most one in four is a picture older tablets cannot draw.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { load, ROOT } from './levels-load.mjs';

const SG = load(['tilematch']);
const SETS = SG.tilematch.sets;

// [first level, last level, how many alike, how many pictures, what is new]
const BANDS = [
  [1, 4, 2, 3, 'three pairs'],
  [5, 8, 2, 4, 'four pairs'],
  [9, 14, 2, 6, 'six pairs'],
  [15, 20, 2, 8, 'eight pairs'],
  [21, 26, 2, 10, 'ten pairs'],
  [27, 30, 2, 12, 'twelve pairs'],
  [31, 34, 3, 4, 'threes of a kind instead of pairs, four of them'],
  [35, 37, 3, 6, 'six threes'],
  [38, 40, 3, 8, 'eight threes']
];

function make(set) {
  const pictures = SETS[set];
  const uses = new Map(pictures.map(p => [p, 0]));
  let cursor = 0;
  const levels = [];
  for (const [from, to, group, count, note] of BANDS) {
    for (let n = from; n <= to; n++) {
      // the pictures used least so far first, in turn from where the last level got to
      const turn = pictures.slice(cursor).concat(pictures.slice(0, cursor))
        .map((p, k) => ({ p, k })).sort((a, b) => uses.get(a.p) - uses.get(b.p) || a.k - b.k).map(x => x.p);
      const picked = [];
      const groups = new Set();
      for (const p of turn) {
        if (picked.length === count) break;
        if (p.group && groups.has(p.group)) continue;
        // pictures an older tablet cannot draw (left out there): at most one in four, so a level
        // never shrinks much
        if (p.newer && picked.filter(q => q.newer).length >= Math.max(1, Math.floor(count / 4))) continue;
        picked.push(p);
        if (p.group) groups.add(p.group);
      }
      if (picked.length < count) throw new Error(`${set} level ${n}: too few pictures`);
      picked.forEach(p => uses.set(p, uses.get(p) + 1));
      cursor = (cursor + count) % pictures.length;
      levels.push({ group, pictures: picked.map(p => p.en), note: n === from ? note : '' });
    }
  }
  return levels;
}

const lines = levels => levels.map((l, i) =>
  (l.note ? `${i ? '\n' : ''}    // From level ${i + 1}: ${l.note}\n` : '') +
  `    [${l.group}, '${l.pictures.join(', ')}']${i < levels.length - 1 ? ',' : ''} // ${i + 1}`).join('\n');

const classic = SG.languages.filter(p => p.pictures === 'classic').map(p => p.code);
const file = `// Tile Match: its levels, in the order they are played (see js/levels.js). Drafted by
// tests/make-tilematch-levels.mjs; edit freely, then run tests/check-levels.mjs.
//
// Each level is [how many alike, the pictures]: 2 for pairs, 3 for threes of a kind; and the
// pictures by their English names in the language's picture set (js/tilematch.js: INDIAN, or
// CLASSIC for ${classic.join(', ')}). Where they lie comes from the level's number, so a level looks the
// same every time on a screen of that size (a screen too small for them all gets the first few).
(function (SG) {
  'use strict';

  function levels(list) {
    return list.map(function (level, i) {
      return { group: level[0], pictures: level[1].split(', '), seed: i + 1 };
    });
  }

  // Everyday sights for an Indian player
  const INDIAN = [
${lines(make('indian'))}
  ];

  const CLASSIC = [
${lines(make('classic'))}
  ];

  const classic = levels(CLASSIC);
  SG.addLevels('tilematch', { all: levels(INDIAN)${classic.map(c => `, ${c}: classic`).join('')} });
})(window.SG);
`;
writeFileSync(join(ROOT, 'js/levels/tilematch.js'), file);
console.log('js/levels/tilematch.js written');
