// Making Chai: its levels - which recipes, in what order - for each language (see js/levels.js).
// The recipes themselves (what goes in, and in what order) are RECIPES in js/chai.js. After the
// last, the first comes round again.
//
// Chai first everywhere (the game is called Making Chai), then the shortest recipes first:
// sharbat (3 things), lassi and filter coffee (4), chai, nimbu pani and buttermilk (5), khichdi and
// sheer khurma (6), masala chai (7). Each language has the everyday drinks and dishes of its homes
// (docs/research/levels-research-2026-11.md): filter coffee in Tamil and Telugu; buttermilk early
// where it is drunk every day (chhaas, taak, majjiga, neer mor); lassi early in Punjabi; sheer
// khurma in Urdu.
(function (SG) {
  'use strict';

  function levels(list) {
    return list.split(' ').map(function (recipe, i) { return { recipe: recipe, seed: i + 1 }; });
  }

  SG.addLevels('chai', {
    all: levels('chai sharbat lassi nimbu chaas khichdi masala'),
    pa: levels('chai lassi sharbat chaas nimbu khichdi masala'),
    ur: levels('chai sharbat lassi nimbu chaas khichdi sheer masala'),
    ta: levels('chai coffee chaas nimbu sharbat khichdi masala'),
    te: levels('chai coffee chaas nimbu sharbat khichdi masala'),
    bn: levels('chai sharbat nimbu chaas lassi khichdi masala'),
    mr: levels('chai chaas sharbat nimbu lassi khichdi masala'),
    gu: levels('chai chaas sharbat nimbu lassi khichdi masala')
  });
})(window.SG);
