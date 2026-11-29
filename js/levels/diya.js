// Diya Trail: its levels, in the order they are played (see js/levels.js). The same in every
// language. Each level is [diyas, dots, bend, catch, reach]:
//   diyas  how many to light
//   dots   between two diyas
//   bend   how curved each stretch of path is (0: straight)
//   catch  how near a dot the finger must come, in px - never under 28, so the target is never
//          smaller than the app's 56px rule (docs/ux-audit-2026-11.md, question 5)
//   reach  how many dots ahead the light can jump at once (1: every dot must be reached in turn)
// Where the diyas sit comes from the level's number, so a level is the same every time on a
// screen of that shape. It grows by length and bends, one thing at a time.
(function (SG) {
  'use strict';

  const LEVELS = [
    // From level 1: three diyas, gentle curves, a wide catch
    [3, 6, 0.2, 36, 2], [3, 6, 0.2, 36, 2], [3, 6, 0.2, 36, 2], [3, 6, 0.2, 36, 2],
    // From level 5: four diyas
    [4, 8, 0.3, 34, 2], [4, 8, 0.3, 34, 2], [4, 8, 0.3, 34, 2], [4, 8, 0.3, 34, 2],
    // From level 9: more dots, more bend
    [4, 9, 0.35, 32, 2], [4, 9, 0.35, 32, 2], [4, 9, 0.35, 32, 2], [4, 9, 0.35, 32, 2], [4, 9, 0.35, 32, 2], [4, 9, 0.35, 32, 2],
    // From level 15: five diyas
    [5, 10, 0.4, 30, 2], [5, 10, 0.4, 30, 2], [5, 10, 0.4, 30, 2], [5, 10, 0.4, 30, 2], [5, 10, 0.4, 30, 2], [5, 10, 0.4, 30, 2],
    // From level 21: six diyas, and every dot in turn
    [6, 11, 0.45, 28, 1], [6, 11, 0.45, 28, 1], [6, 11, 0.45, 28, 1], [6, 11, 0.45, 28, 1], [6, 11, 0.45, 28, 1], [6, 11, 0.45, 28, 1],
    // From level 27: seven diyas, bendier
    [7, 12, 0.52, 28, 1], [7, 12, 0.52, 28, 1], [7, 12, 0.52, 28, 1], [7, 12, 0.52, 28, 1], [7, 12, 0.52, 28, 1], [7, 12, 0.52, 28, 1],
    // From level 33: eight diyas, the longest and bendiest paths
    [8, 13, 0.6, 28, 1], [8, 13, 0.6, 28, 1], [8, 13, 0.6, 28, 1], [8, 13, 0.6, 28, 1], [8, 13, 0.6, 28, 1], [8, 13, 0.6, 28, 1], [8, 13, 0.6, 28, 1], [8, 13, 0.6, 28, 1]
  ];

  SG.addLevels('diya', {
    all: LEVELS.map(function (l, i) { return { diyas: l[0], dots: l[1], bend: l[2], catchPx: l[3], reach: l[4], seed: i + 1 }; })
  });
})(window.SG);
