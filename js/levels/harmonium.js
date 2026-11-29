// Harmonium: its levels - which songs, in what order - for each language (see js/levels.js). The
// songs themselves are SONGS in js/harmonium.js. After the last, the first comes round again.
//
// Three sargam warm-ups first: Sa Re Ga and back (6 notes); up to Pa and back (10); the whole
// octave up and down (16). Then the songs, shortest first: Happy Birthday (25), Raghupati Raghav
// (43), Om Jai Jagdish Hare (50). No national anthem in any language.
// Urdu homes are mostly Muslim: no Hindu devotional songs - the warm-ups and Happy Birthday, until
// it has folk songs of its own (docs/levels-plan.md). Any new song needs someone who plays to check
// its notes first.
(function (SG) {
  'use strict';

  function levels(list) {
    return list.split(' ').map(function (song, i) { return { song: song, seed: i + 1 }; });
  }

  SG.addLevels('harmonium', {
    all: levels('scale3 scale5 scale8 birthday raghupati aarti'),
    ur: levels('scale3 scale5 scale8 birthday')
  });
})(window.SG);
