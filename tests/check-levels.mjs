// Checks every game's written-down levels (js/levels/), in every language, without a browser:
//
//     node tests/check-levels.mjs
//
// Sort into Baskets: every basket and picture named exists, each picture belongs in exactly one
// of its level's baskets (nothing a player could fairly put in either), no picture comes twice,
// each basket gets at least one, and a level never has fewer baskets than the one before.
// Word Search: each level's topic is one of its language's own, with words from that topic only;
// grids of 5 to 10 squares, never shrinking; ways never taken away and never backwards; no two
// words too alike (RAIN / RAINBOW, NANA / NANI, ناک / کان); at least two short words; and at every
// grid size a screen might need, it builds, with every word in just one place.
// Tile Match: every picture is in the language's picture set, never two look-alikes in a level,
// no more than one in four that older tablets cannot draw, and pairs before threes.
// Number Hunt: 5 to 30 kites, never fewer than before. Repeat the Pattern: 4 or 6 pads, patterns of
// 1 to 7, never shorter or slower than before unless pads are added. Diya Trail: never fewer diyas
// or a straighter path, and the catch area never under 28px (a 56px target).
// Colouring Book: every picture exists, none twice, never far simpler than the one before.
// Rangoli Mirror: shapes, colours and patterns exist, and never fewer to choose than before.
// Making Chai: every recipe exists, none twice, chai first. Harmonium: every song exists, no
// national anthem, and never a shorter song after a longer one.
// Prints what is wrong; exits 1 if anything is.
import { load, occurrences, tooAlike } from './levels-load.mjs';

const SG = load();
const problems = [];

const CHECKS = {
  colouring(levels, say) {
    const pics = SG.colouring.pictures;
    levels.forEach((level, i) => { if (!pics[level.picture]) say(`level ${i + 1}: no picture called ${level.picture}`); });
    if (new Set(levels.map(l => l.picture)).size < levels.length) say('a picture comes twice');
    // the fewest parts first, roughly: a picture never has fewer than half the parts of the one before
    const parts = levels.map(l => pics[l.picture] ? new Set(pics[l.picture].parts.filter(p => p[0] !== '-').map(p => p[3] || p[0])).size : 0);
    parts.forEach((n, i) => { if (i && n * 2 < parts[i - 1]) say(`level ${i + 1}: ${n} parts after ${parts[i - 1]} - much simpler than the one before`); });
  },
  rangoli(levels, say) {
    const R = SG.rangoli;
    levels.forEach((level, i) => {
      const n = `level ${i + 1}`, b = levels[i - 1];
      if (![4, 6, 8].includes(level.n)) say(`${n}: round ${level.n} times`);
      if (level.shapes.some(k => !R.shapes[k])) say(`${n}: no shape called ${level.shapes.filter(k => !R.shapes[k]).join(', ')}`);
      if (level.colours < 2 || level.colours > R.colours.length) say(`${n}: ${level.colours} colours`);
      if (level.guide && !R.guides[level.guide]) say(`${n}: no pattern called ${level.guide}`);
      if (level.guide && R.guideStamps(level.guide, level.n, R.guidePoints(level.n)).length !== R.guides[level.guide].length) say(`${n}: the ${level.guide} pattern has marks off the floor's dots for ${level.n}`);
      if (b && (level.shapes.length < b.shapes.length || level.colours < b.colours)) say(`${n}: fewer shapes or colours than the level before`);
    });
  },
  chai(levels, say) {
    const keys = SG.chai.recipes.map(r => r.key);
    levels.forEach((level, i) => { if (!keys.includes(level.recipe)) say(`level ${i + 1}: no recipe called ${level.recipe}`); });
    if (new Set(levels.map(l => l.recipe)).size < levels.length) say('a recipe comes twice');
    if (levels[0] && levels[0].recipe !== 'chai') say('the first recipe is not chai (the game is called Making Chai)');
  },
  harmonium(levels, say) {
    levels.forEach((level, i) => {
      if (!SG.harmonium.songs[level.song]) say(`level ${i + 1}: no song called ${level.song}`);
      if (/anthem/.test(level.song)) say(`level ${i + 1}: a national anthem is not for playing as a game`);
    });
    const notes = levels.map(l => SG.harmonium.songs[l.song] ? SG.harmonium.prepare(l.song).lines.reduce((a, x) => a + x.length, 0) : 0);
    notes.forEach((n, i) => { if (i && n < notes[i - 1]) say(`level ${i + 1}: shorter than the level before (${n} notes after ${notes[i - 1]})`); });
  },
  tilematch(levels, say, code) {
    SG.setLang(code);
    const set = SG.tilematch.sets[SG.language().pictures] || SG.tilematch.sets.classic;
    let before = null;
    levels.forEach((level, i) => {
      const n = `level ${i + 1}`;
      const entries = level.pictures.map(name => set.find(p => p.en === name));
      level.pictures.forEach((name, k) => { if (!entries[k]) say(`${n}: no picture called ${name} in this language's set`); });
      const found = entries.filter(Boolean);
      const groups = found.filter(p => p.group).map(p => p.group);
      if (new Set(groups).size < groups.length) say(`${n}: two look-alikes (${groups.join(', ')})`);
      if (new Set(level.pictures).size < level.pictures.length) say(`${n}: a picture comes twice`);
      if (found.filter(p => p.newer).length > Math.max(1, Math.floor(level.pictures.length / 4))) say(`${n}: too many pictures older tablets cannot draw`);
      if (![2, 3].includes(level.group)) say(`${n}: ${level.group} alike (2 or 3)`);
      if (level.pictures.length < 3 || level.pictures.length > 12) say(`${n}: ${level.pictures.length} pictures`);
      if (before && level.group < before.group) say(`${n}: pairs after threes`);
      if (before && level.group === before.group && level.pictures.length < before.pictures.length) say(`${n}: fewer pictures than the level before`);
      before = level;
    });
  },
  numbers(levels, say) {
    levels.forEach((level, i) => {
      if (!(level.count >= 5 && level.count <= 30)) say(`level ${i + 1}: ${level.count} kites`);
      if (i && level.count < levels[i - 1].count) say(`level ${i + 1}: fewer kites than the level before`);
    });
  },
  pattern(levels, say) {
    levels.forEach((level, i) => {
      const n = `level ${i + 1}`, b = levels[i - 1];
      if (![4, 6].includes(level.pads)) say(`${n}: ${level.pads} pads`);
      if (!(level.from >= 1 && level.from <= level.to && level.to <= 7)) say(`${n}: patterns of ${level.from} to ${level.to}`);
      if (level.on < 700 || level.on > 1500 || level.off < 300 || level.off > 800) say(`${n}: lit for ${level.on}ms, ${level.off}ms between`);
      if (b && level.pads < b.pads) say(`${n}: fewer pads than the level before`);
      if (b && level.pads === b.pads && (level.from < b.from || level.to < b.to || level.on > b.on)) say(`${n}: easier than the level before, with nothing new`);
    });
  },
  diya(levels, say) {
    levels.forEach((level, i) => {
      const n = `level ${i + 1}`, b = levels[i - 1];
      if (level.catchPx < 28) say(`${n}: a catch of ${level.catchPx}px - under the 56px rule`);
      if (!(level.diyas >= 3 && level.diyas <= 8)) say(`${n}: ${level.diyas} diyas`);
      if (![1, 2].includes(level.reach)) say(`${n}: reach ${level.reach}`);
      if (b && (level.diyas < b.diyas || level.dots < b.dots || level.bend < b.bend || level.catchPx > b.catchPx || level.reach > b.reach)) say(`${n}: easier than the level before`);
    });
  },
  wordsearch(levels, say, code) {
    SG.setLang(code);
    const WS = SG.wordsearch;
    const script = SG.script();
    const themes = SG.language().themes || SG.themes[code];
    let before = null;
    levels.forEach((level, i) => {
      const n = `level ${i + 1}`;
      const theme = themes.find(t => t.name === level.topic);
      if (!theme) return say(`${n}: no topic called ${level.topic}`);
      const outside = level.words.filter(w => !theme.words.includes(w));
      if (outside.length) say(`${n}: ${outside.join(', ')} not in the topic ${level.topic}`);
      if (level.size < WS.minGrid || level.size > 10) say(`${n}: a grid of ${level.size}`);
      const odd = level.ways.filter(w => !WS.ways[w]);
      if (odd.length) say(`${n}: no way called ${odd.join(', ')} (and never backwards)`);
      if (before && level.size < before.size) say(`${n}: a smaller grid than the level before`);
      if (before && before.ways.some(w => !level.ways.includes(w))) say(`${n}: drops a way words ran in the level before`);
      if (level.words.length < 3 || level.words.length > level.size - 2) say(`${n}: ${level.words.length} words in a grid of ${level.size}`);
      const letters = level.words.map(w => script.split(w));
      letters.forEach((l, k) => {
        if (l.length < WS.minWord || l.length > level.size) say(`${n}: ${level.words[k]} is ${l.length} squares`);
        letters.slice(k + 1).forEach((m, j) => { if (tooAlike(l, m)) say(`${n}: ${level.words[k]} and ${level.words[k + 1 + j]} are too alike`); });
      });
      if (letters.filter(l => l.length <= 5).length < 2) say(`${n}: fewer than two words of 5 squares or less`);
      for (let g = level.size; g >= WS.minGrid; g--) {
        if (WS.levelCount(level, g) < 2) { say(`${n}: only ${WS.levelCount(level, g)} word(s) fit a grid of ${g}`); continue; }
        try {
          const puzzle = WS.buildLevel(level, g);
          const twice = puzzle.placements.filter(p => occurrences(puzzle.grid, p.letters) !== 1);
          if (twice.length) say(`${n}, grid ${g}: ${twice.map(p => p.word).join(', ')} can be found in more than one place`);
        } catch (e) { say(`${n}, grid ${g}: cannot be built`); }
      }
      before = level;
    });
  },
  sorting(levels, say) {
    const { groups: G, also: ALSO } = SG.sorting;
    let baskets = 0;
    levels.forEach((level, i) => {
      const n = `level ${i + 1}`;
      const set = level.baskets;
      if (set.some(k => !G[k])) return say(`${n}: no basket called ${set.filter(k => !G[k]).join(', ')}`);
      if (set.length < baskets) say(`${n}: ${set.length} baskets, after a level with ${baskets}`);
      baskets = set.length;
      const seen = new Set();
      const per = Object.fromEntries(set.map(k => [k, 0]));
      for (const thing of level.things) {
        if (seen.has(thing)) say(`${n}: ${thing} comes twice`);
        seen.add(thing);
        const homes = set.filter(k => G[k].items.some(item => item[1] === thing));
        if (homes.length !== 1) { say(`${n}: ${thing} ${homes.length ? 'fits ' + homes.join(' and ') : 'is in none of its baskets'}`); continue; }
        const item = G[homes[0]].items.find(x => x[1] === thing);
        if (item[0] === G[homes[0]].sign) say(`${n}: ${thing} is the ${homes[0]} basket's own label`);
        const other = set.filter(k => k !== homes[0] && (G[k].items.some(x => x[0] === item[0]) || (ALSO[thing] || []).includes(k)));
        if (other.length) say(`${n}: ${thing} could go in ${other.join(' and ')} too`);
        per[homes[0]]++;
      }
      for (const [k, count] of Object.entries(per)) if (!count) say(`${n}: nothing for the ${k} basket`);
    });
  }
};

for (const game of SG.levelGames) {
  if (!CHECKS[game]) { problems.push(`${game}: no check for its levels in tests/check-levels.mjs`); continue; }
  // Each language's own list once (most share one)
  const lists = new Map();
  for (const pack of SG.languages) {
    const levels = SG.levelsOf(game, pack.code);
    if (!levels || !levels.length) { problems.push(`${game} (${pack.code}): no levels`); continue; }
    if (!lists.has(levels)) lists.set(levels, []);
    lists.get(levels).push(pack.code);
  }
  for (const [levels, codes] of lists) {
    CHECKS[game](levels, text => problems.push(`${game} (${codes.join(', ')}): ${text}`), codes[0]);
    console.log(`${game}: ${levels.length} levels for ${codes.join(', ')}`);
  }
}

if (problems.length) {
  console.log('\n' + problems.join('\n'));
  process.exit(1);
}
console.log('All levels are sound.');
