// Rangoli Mirror: its levels, in the order they are played (see js/levels.js). The same in every
// language (each calls it by its own name: kolam, alpana, muggulu...). Each level is
// [round, shapes, colours, pattern]:
//   round    how many times each mark goes round the centre (4, 6 or 8; each is mirrored too)
//   shapes   which shapes there are to choose from (dot, petal, diamond, ring)
//   colours  how many colours (the first of white, yellow, saffron, red, pink, purple, blue, green)
//   pattern  a faint pattern on the floor to follow if one likes (GUIDES in js/rangoli.js), or ''
// Fewer things to choose at first; one thing more at a time. Nothing to get wrong: every floor
// leads to the next.
(function (SG) {
  'use strict';

  const LEVELS = [
    [4, 'dot', 4, ''],                          // 1: dots in four colours, round four times
    [4, 'dot petal', 4, ''],                    // 2: petals too
    [4, 'dot petal', 6, ''],                    // 3: six colours
    [6, 'dot petal', 6, ''],                    // 4: round six times: a flower
    [6, 'dot petal diamond', 8, ''],            // 5: diamonds, all eight colours
    [6, 'dot petal diamond ring', 8, 'flower'], // 6: rings, and a flower to follow
    [8, 'dot petal diamond ring', 8, ''],       // 7: round eight times: a star
    [8, 'dot petal diamond ring', 8, 'kolam'],  // 8: a white kolam of dots and rings to follow
    [6, 'dot petal diamond ring', 8, 'flower2'],
    [8, 'dot petal diamond ring', 8, 'star'],
    [8, 'dot petal diamond ring', 8, 'alpana'], // 11: an alpana of white petals
    [8, 'dot petal diamond ring', 8, '']        // 12: a free floor
  ];

  SG.addLevels('rangoli', {
    all: LEVELS.map(function (l, i) { return { n: l[0], shapes: l[1].split(' '), colours: l[2], guide: l[3], seed: i + 1 }; })
  });
})(window.SG);
