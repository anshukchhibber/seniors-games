// Colouring Book: its levels - which pictures, in what order - for each language (see js/levels.js).
// The pictures themselves are PICTURES in js/colouring.js. After the last, the first comes round
// again. There is nothing to get wrong, so every picture leads to the next.
//
// The fewest parts first: a mango (5), a cup of chai (6), the kite, a fish; then the diya, the
// lotus, the house, the butterfly, the mehndi hand, the flower, the peacock, and the rangoli last.
// Each language has its own (docs/research/levels-research-2026-11.md):
//   Tamil and Telugu - a kolam (and no rangoli: the kolam is theirs)
//   Punjabi - phulkari
//   Urdu - the star pattern and an Eid lantern; no lotus or rangoli
//   Bengali - the fish early; its rangoli is the alpana
(function (SG) {
  'use strict';

  function levels(list) {
    return list.split(' ').map(function (picture, i) { return { picture: picture, seed: i + 1 }; });
  }

  SG.addLevels('colouring', {
    all: levels('mango cup kite fish diya lotus house butterfly mehndi flower peacock rangoli'),
    pa: levels('mango cup kite fish phulkari diya lotus house butterfly mehndi flower peacock rangoli'),
    ur: levels('mango cup kite star fish lantern diya house butterfly mehndi flower peacock'),
    ta: levels('mango cup kite fish kolam diya lotus house butterfly mehndi flower peacock'),
    te: levels('mango cup kite fish kolam diya lotus house butterfly mehndi flower peacock'),
    bn: levels('mango fish cup kite diya lotus house butterfly mehndi flower peacock rangoli')
  });
})(window.SG);
