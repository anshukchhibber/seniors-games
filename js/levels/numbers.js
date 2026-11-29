// Number Hunt: its levels, in the order they are played (see js/levels.js). The same in every
// language. Each level is how many kites fly: 1 to that number, to tap in order. Where they sit,
// and their colours, come from the level's number, so a level looks the same every time on a
// screen of that size. (A screen too small for them all at a comfortable size gets fewer.)
// One or two more kites at a time; never fewer than the level before.
(function (SG) {
  'use strict';

  const COUNTS = [
    5, 5, 6, 6, 7, 8, 8, 9, 10, 10,        // 1-10: a handful, then ten
    11, 12, 12, 13, 14, 15, 15, 16, 17, 18, // 11-20
    19, 20, 21, 22, 23, 24, 25, 26, 28, 30  // 21-30: up to thirty
  ];

  SG.addLevels('numbers', {
    all: COUNTS.map(function (count, i) { return { count: count, seed: i + 1 }; })
  });
})(window.SG);
