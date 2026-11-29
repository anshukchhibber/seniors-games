// Prints a game's levels as a page to read and check, one section per language, as the player
// sees them (each name in that language, with the English beside it for whoever checks):
//
//     node tests/level-sheet.mjs sorting          every language
//     node tests/level-sheet.mjs sorting hi ur    just these
//
// Writes docs/levels/<game>.html. Open it in a browser, or print it for a native speaker.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { load, ROOT } from './levels-load.mjs';

const SG = load();
const [game, ...wanted] = process.argv.slice(2);
if (!SG.levelGames.includes(game)) {
  console.log(`Which game? One of: ${SG.levelGames.join(', ')}`);
  process.exit(1);
}
const packs = SG.languages.filter(p => !wanted.length || wanted.includes(p.code));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// A name in `code`, with the English after it when it is different
const both = (code, entry) => {
  SG.setLang(code);
  const own = SG.name(entry);
  return `<span lang="${code}">${esc(own)}</span>` + (own !== entry.en ? ` <span class="en">${esc(entry.en)}</span>` : '');
};

const SHEETS = {
  sorting: {
    title: 'Sort into Baskets',
    check: [
      'Would someone from this home put each picture in its basket without a second thought? Anything that could fairly go in either basket should not be in that level.',
      'Is each name the everyday word an elder would use? (A basket’s picture label is shown on it too.)',
      'Is anything out of place for this culture: a basket, a picture, or a name?'
    ],
    level(code, level) {
      const G = SG.sorting.groups;
      const baskets = level.baskets.map(k => `<div class="basket"><span class="pic">${G[k].sign}</span> ${both(code, G[k])}</div>`).join('');
      const things = level.things.map(name => {
        const key = level.baskets.find(k => G[k].items.some(i => i[1] === name));
        const item = G[key].items.find(i => i[1] === name);
        const slot = level.baskets.indexOf(key) + 1;
        return `<li><span class="pic">${item[0]}</span> ${both(code, { en: item[1], hi: item[2] })} <span class="to">→ ${slot}</span></li>`;
      }).join('');
      return `<td class="baskets">${baskets}</td><td><ol class="things">${things}</ol></td>`;
    },
    head: '<th>Baskets (numbered)</th><th>Pictures, in the order they come, and the basket each goes in</th>'
  },
  chai: {
    title: 'Making Chai',
    check: [
      'Is each recipe one this home makes, and is it called by this name?',
      'Do the things go in, in an order that this home would accept? (Where homes differ, either order is allowed.)',
      'Is anything here that this home does not eat or drink?'
    ],
    level(code, level) {
      SG.setLang(code);
      const recipe = SG.chai.recipes.find(r => r.key === level.recipe);
      const steps = recipe.steps.map(s => `<li>${both(code, SG.chai.items[s[0]])}</li>`).join('');
      return `<td class="baskets">${both(code, recipe)}</td><td><ol class="things">${steps}</ol></td>`;
    },
    head: '<th>Recipe</th><th>What goes in, in order</th>'
  },
  colouring: {
    title: 'Colouring Book',
    check: [
      'Would someone from this home enjoy colouring each picture, and know it at a glance?',
      'Is each name the everyday word an elder would use?',
      'Is any picture out of place for this home, or missing one it would love (a kolam, phulkari, a lantern...)?'
    ],
    level(code, level) {
      const picture = SG.colouring.pictures[level.picture];
      const ids = new Set(picture.parts.filter(p => p[0] !== '-').map(p => p[3] || p[0]));
      const shapes = picture.parts.map(([part, tag, attrs]) => {
        const a = Object.assign({ fill: part === '-' ? 'none' : '#FFFFFF', stroke: '#3B2F2F', 'stroke-width': 1.3, 'stroke-linejoin': 'round' }, attrs);
        return `<${tag} ${Object.entries(a).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')}/>`;
      }).join('');
      return `<td class="baskets">${both(code, picture)}<div class="en">${ids.size} parts to colour</div></td>
        <td><svg class="drawing" viewBox="0 0 100 100" width="150" height="150" role="img" aria-label="${esc(picture.en)}">${shapes}</svg></td>`;
    },
    head: '<th>Picture</th><th>As it is coloured in</th>'
  },
  tilematch: {
    title: 'Tile Match',
    check: [
      'Would someone from this home know each picture at a glance, and call it by this name?',
      'Is any picture out of place for this home?',
      'Could two pictures in one level be mistaken for each other?'
    ],
    level(code, level) {
      SG.setLang(code);
      const set = SG.tilematch.sets[SG.language().pictures] || SG.tilematch.sets.classic;
      const pics = level.pictures.map(name => {
        const p = set.find(x => x.en === name);
        return `<li><span class="pic">${p.pic}</span> ${both(code, p)}</li>`;
      }).join('');
      return `<td class="baskets">${level.group === 2 ? 'Pairs' : 'Threes of a kind'}</td><td><ol class="things">${pics}</ol></td>`;
    },
    head: '<th>Find</th><th>The pictures</th>'
  },
  wordsearch: {
    title: 'Word Search',
    check: [
      'Is each word an everyday word an elder would know, spelled the way they would expect?',
      'Does each topic suit this home - nothing out of place, nothing sacred?',
      'Look over the grids: is a rude or unlucky word spelled by chance in the other letters?',
      'The first levels should feel easy. Do the words get harder too slowly, or too fast?'
    ],
    ways: { across: 'across', down: 'down', diagonal: 'slanting down', rising: 'slanting up' },
    level(code, level) {
      SG.setLang(code);
      const theme = (SG.language().themes || SG.themes[code]).find(t => t.name === level.topic) || {};
      const puzzle = SG.wordsearch.buildLevel(level, level.size);
      const hidden = new Set();
      puzzle.placements.forEach(p => p.cells.forEach(c => hidden.add(c.r + ',' + c.c)));
      const grid = puzzle.grid.map((row, r) => '<tr>' + row.map((letter, c) =>
        `<td${hidden.has(r + ',' + c) ? ' class="w"' : ''}>${esc(letter)}</td>`).join('') + '</tr>').join('');
      const words = level.words.map(w => `<li lang="${code}">${esc(w)}</li>`).join('');
      return `<td class="topic"><div><span class="pic">${theme.icon || ''}</span> <strong lang="${code}">${esc(level.topic)}</strong></div>
        <div class="en">${level.size} × ${level.size}, ${level.ways.map(w => this.ways[w]).join(', ')}</div><ol class="words">${words}</ol></td>
        <td><table class="grid" lang="${code}" dir="ltr">${grid}</table></td>`;
    },
    head: '<th>Topic, grid, and the words to find</th><th>The grid on a tablet (a phone too small for it gets a smaller one, with the shorter words)</th>'
  }
};
const sheet = SHEETS[game];

const sections = packs.map(pack => {
  const levels = SG.levelsOf(game, pack.code);
  const shared = !SG.levelsOf(game, 'all') || levels === SG.levelsOf(game, 'all') ? '' : ' <span class="own">(its own levels)</span>';
  const rows = levels.map((level, i) => `<tr><th class="n">${i + 1}</th>${sheet.level(pack.code, level)}</tr>`).join('\n');
  return `<section id="${pack.code}" dir="ltr">
  <h2><span lang="${pack.code}">${esc(pack.name)}</span>${pack.english !== pack.name ? ` · ${esc(pack.english)}` : ''}${shared}</h2>
  <table><thead><tr><th>Level</th>${sheet.head}</tr></thead><tbody>
${rows}
  </tbody></table>
</section>`;
}).join('\n');

// The app's own font rules (each script's file, and which letters it is for), pointed at the
// fonts from docs/levels/
const fonts = readFileSync(join(ROOT, 'css/style.css'), 'utf8').match(/@font-face\s*\{[^}]*\}/g)
  .map(rule => rule.replace(/url\("\.\.\/fonts\//g, 'url("../../fonts/')).join('\n');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${sheet.title}: every level, to check</title>
<style>
${fonts}
body { font-family: "Baloo 2", "Nirmala UI", "Segoe UI", sans-serif; color: #1F2A44; background: #FBF7F0; margin: 0 auto; max-width: 1100px; padding: 24px; line-height: 1.45; }
h1 { margin: 0 0 4px; } h2 { margin: 40px 0 10px; }
.intro { background: #F3ECDF; border-radius: 16px; padding: 12px 20px; }
nav a { margin-right: 14px; }
table { border-collapse: collapse; width: 100%; background: #fff; }
th, td { border: 1px solid #D9D0C1; padding: 6px 10px; vertical-align: top; text-align: left; }
thead th { background: #F3ECDF; }
th.n { width: 3em; text-align: center; }
.baskets { width: 15em; }
.basket { margin: 2px 0; }
.things { margin: 0; padding-left: 1.6em; columns: 2; }
.things li { break-inside: avoid; }
.pic { font-family: "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif; font-size: 1.3em; }
.en { color: #5A6480; font-size: 0.85em; }
.to { color: #5A6480; font-size: 0.85em; }
.own { font-size: 0.7em; color: #8A4B00; }
.topic { width: 16em; }
.words { margin: 6px 0 0; padding-left: 1.6em; }
.grid { border-collapse: collapse; width: auto; }
.grid td { width: 2em; height: 2em; padding: 0; text-align: center; border: 1px solid #E6DED0; font-size: 1.05em; }
.grid td.w { background: #FFE39A; }
[lang="ur"] { font-size: 1.1em; }
@media print { body { background: #fff; } section { break-before: page; } .intro { break-after: avoid; } }
</style>
</head>
<body>
<h1>${sheet.title}: every level, to check</h1>
<div class="intro">
  <p>These are all the game's levels, in the order they are played, written out for each language. Please read the section for your language and note anything to change, with its level number.</p>
  <ul>${sheet.check.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
  <p>Made by <code>node tests/level-sheet.mjs ${game}</code> from <code>js/levels/${game}.js</code>.</p>
</div>
<nav>${packs.map(p => `<a href="#${p.code}">${esc(p.english)}</a>`).join('')}</nav>
${sections}
</body>
</html>
`;
mkdirSync(join(ROOT, 'docs/levels'), { recursive: true });
const out = join(ROOT, `docs/levels/${game}.html`);
writeFileSync(out, html);
console.log(`docs/levels/${game}.html: ${packs.length} language(s)`);
