// Drafts js/levels/sorting.js: 50 levels of Sort into Baskets, and the same steps without a Puja
// basket for the languages whose homes it may not suit (Urdu: mostly Muslim homes; Punjabi: Sikh
// and Hindu homes alike). Run it again after a basket gains or loses pictures; then read the
// result, and run tests/check-levels.mjs.
//
//     node tests/make-sorting-levels.mjs
//
// The steps follow docs/levels-plan.md: two baskets easy to tell apart, with 4, then 6, then 8
// pictures; then two that take a little thought; then three. Each basket's pictures come round in
// turn, so a level shows ones the last did not; a picture that could fairly go in two of a
// level's baskets is never dealt with both (see ALSO in js/sorting.js); and the first two on the
// table always go in different baskets, never three in a row in the same one.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { load, ROOT } from './levels-load.mjs';

const SG = load(['sorting']);
const { groups: G, also: ALSO } = SG.sorting;

// A fixed sequence, so the draft is the same every time it is made
let seed = 20261128;
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;

// The pictures that can go in `key`'s basket when the level's baskets are `set`
function usable(key, set) {
  return G[key].items.filter(item => {
    if (item[0] === G[key].sign) return false;
    if ((ALSO[item[1]] || []).some(k => set.includes(k))) return false;
    return !set.some(other => other !== key && G[other].items.some(o => o[0] === item[0] || o[1] === item[1]));
  });
}

const SETS = {
  clear: [['land', 'water'], ['hot', 'cold'], ['clothes', 'fruit'], ['land', 'sky']],
  close: [['fruit', 'veg'], ['kitchen', 'puja'], ['water', 'sky'], ['clothes', 'kitchen'], ['fruit', 'sweet']],
  three1: [['kitchen', 'clothes', 'fruit'], ['land', 'water', 'sky']],
  three: [['fruit', 'veg', 'sweet'], ['land', 'water', 'sky'], ['kitchen', 'puja', 'clothes'], ['kitchen', 'clothes', 'fruit']]
};
// [first level, last level, sets, pictures, what is new]
const BANDS = [
  [1, 4, 'clear', 4, 'two baskets that are easy to tell apart, 4 pictures'],
  [5, 10, 'clear', 6, '6 pictures'],
  [11, 16, 'clear', 8, '8 pictures'],
  [17, 22, 'close', 6, 'two baskets that take a little thought, 6 pictures'],
  [23, 28, 'close', 8, '8 pictures'],
  [29, 34, 'close', 10, '10 pictures'],
  [35, 37, 'three1', 6, 'three baskets, 6 pictures'],
  [38, 40, 'three1', 9, '9 pictures'],
  [41, 45, 'three', 9, 'three baskets, some that take thought, 9 pictures'],
  [46, 50, 'three', 12, '12 pictures']
];

function make(leaveOut) {
  const cursor = {};
  const levels = [];
  let last = '';
  for (const [from, to, setName, things, note] of BANDS) {
    const sets = SETS[setName].filter(s => !s.some(k => leaveOut.includes(k)));
    let turn = 0;
    for (let n = from; n <= to; n++) {
      let set;
      for (let tries = 0; tries < sets.length * 2; tries++) {
        const s = sets[turn++ % sets.length];
        const enough = s.every(k => usable(k, s).length >= Math.ceil(things / s.length));
        if (enough && (s.join() !== last || sets.length === 1)) { set = s; break; }
      }
      if (!set) throw new Error('no set for level ' + n);
      last = set.join();
      const per = set.map((k, i) => Math.floor(things / set.length) + (i < things % set.length ? 1 : 0));
      const counts = set.map((_, i) => per[(i + n) % set.length]);
      const picked = set.map((k, i) => {
        const pile = usable(k, set);
        const start = cursor[k] || 0;
        const out = [];
        for (let j = 0; j < counts[i]; j++) out.push(pile[(start + j) % pile.length][1]);
        cursor[k] = start + counts[i];
        return out;
      });
      let order;
      for (let tries = 0; ; tries++) {
        const flat = picked.map((p, i) => p.map(name => ({ name, i }))).flat().sort(() => rnd() - 0.5);
        const run = flat.some((x, j) => j >= 2 && flat[j - 1].i === x.i && flat[j - 2].i === x.i);
        if ((!run && flat[0].i !== flat[1].i) || tries > 200) { order = flat; break; }
      }
      levels.push({ n, set, things: order.map(x => x.name), note: n === from ? note : '' });
    }
  }
  return levels;
}

const lines = levels => levels.map((l, i) =>
  (l.note ? `${i ? '\n' : ''}    // From level ${l.n}: ${l.note}\n` : '') +
  `    ['${l.set.join(' ')}', '${l.things.join(', ')}']${i < levels.length - 1 ? ',' : ''} // ${l.n}`).join('\n');

const file = `// Sort into Baskets: its levels, in the order they are played (see js/levels.js).
// Drafted by tests/make-sorting-levels.mjs; edit freely, then run tests/check-levels.mjs.
//
// Each level is [the baskets, the pictures]:
//   the baskets  - by their keys in GROUPS in js/sorting.js (land, water, hot, cold, fruit, veg,
//                  sweet, kitchen, puja, clothes, sky)
//   the pictures - by their English names, in the order they come onto the table (four at a time).
//                  Every language's own file has its names for them.
// A picture must belong in exactly one of its level's baskets: tests/check-levels.mjs checks that,
// and that everything named exists. To see every level as a player would, in any language, run
//     node tests/level-sheet.mjs sorting hi
//
// The levels grow slowly: more pictures, then two baskets that take a little thought (fruit or
// vegetables), then three baskets. Every language plays the same levels, except Urdu and Punjabi,
// which play the same steps without a Puja basket (Urdu homes are mostly Muslim; Punjabi is
// written in Sikh and Hindu homes alike).
(function (SG) {
  'use strict';

  function levels(list) {
    return list.map(function (level) {
      return { baskets: level[0].split(' '), things: level[1].split(', ') };
    });
  }

  const ALL = [
${lines(make([]))}
  ];

  // Without a Puja basket: the same steps, with other baskets in its place
  const NO_PUJA = [
${lines(make(['puja']))}
  ];

  const noPuja = levels(NO_PUJA);
  SG.addLevels('sorting', { all: levels(ALL), ur: noPuja, pa: noPuja });
})(window.SG);
`;
writeFileSync(join(ROOT, 'js/levels/sorting.js'), file);
console.log('js/levels/sorting.js written');
