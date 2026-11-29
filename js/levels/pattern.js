// Repeat the Pattern: its levels, in the order they are played (see js/levels.js). The same in
// every language. Each level is [pads, from, to, on, off]:
//   pads      4, or 6 (later)
//   from, to  the patterns go from this many steps to this many, one step longer each time
//   on, off   how long each pad stays lit, and the pause after it (ms)
// The patterns themselves come from the level's number, so a level is the same every time.
// One thing changes at a time: longer patterns; then six pads, with shorter patterns again;
// then a little quicker.
(function (SG) {
  'use strict';

  const LEVELS = [
    // From level 1: four pads, a pattern of one, then two, then three - slowly
    [4, 1, 3, 1200, 600], [4, 1, 3, 1200, 600], [4, 1, 3, 1200, 600], [4, 1, 3, 1200, 600],
    // From level 5: patterns of two to four
    [4, 2, 4, 1100, 500], [4, 2, 4, 1100, 500], [4, 2, 4, 1100, 500], [4, 2, 4, 1100, 500], [4, 2, 4, 1100, 500], [4, 2, 4, 1100, 500],
    // From level 11: three to five
    [4, 3, 5, 1050, 480], [4, 3, 5, 1050, 480], [4, 3, 5, 1050, 480], [4, 3, 5, 1050, 480], [4, 3, 5, 1050, 480], [4, 3, 5, 1050, 480],
    // From level 17: three to six, a little quicker
    [4, 3, 6, 950, 450], [4, 3, 6, 950, 450], [4, 3, 6, 950, 450], [4, 3, 6, 950, 450], [4, 3, 6, 950, 450], [4, 3, 6, 950, 450],
    // From level 23: six pads - with shorter patterns again, and slower
    [6, 2, 4, 1050, 480], [6, 2, 4, 1050, 480], [6, 2, 4, 1050, 480], [6, 2, 4, 1050, 480], [6, 2, 4, 1050, 480], [6, 2, 4, 1050, 480],
    // From level 29: six pads, three to six
    [6, 3, 6, 950, 450], [6, 3, 6, 950, 450], [6, 3, 6, 950, 450], [6, 3, 6, 950, 450], [6, 3, 6, 950, 450], [6, 3, 6, 950, 450],
    // From level 35: four to seven, a little quicker
    [6, 4, 7, 850, 400], [6, 4, 7, 850, 400], [6, 4, 7, 850, 400], [6, 4, 7, 850, 400], [6, 4, 7, 850, 400], [6, 4, 7, 850, 400]
  ];

  SG.addLevels('pattern', {
    all: LEVELS.map(function (l, i) { return { pads: l[0], from: l[1], to: l[2], on: l[3], off: l[4], seed: i + 1 }; })
  });
})(window.SG);
