// Levels. A game with levels is played as a list of them, written down in js/levels/<game>.js:
// exactly the same for everyone who plays it in that language, so someone from that culture can
// check every one before anybody plays it (tests/level-sheet.mjs prints them to read).
//
// There is still nothing to choose. A game opens at the level this tablet has got to. How a level
// went (js/help.js keeps how much help each item needed) decides what comes next:
//   'easy'   - the next level
//   'helped' - the same level once more (played just the same, so it is easier the second time)
//   'hard'   - the same level once more; after two hard levels in a row, one level back, quietly
// After the last level the hardest few come round again, in turn - or, with `cycle`, every level
// from the first (songs, pictures, recipes). The family can move a game's level on or back from
// Settings -> Levels.
(function (SG) {
  'use strict';

  const lists = {};

  // `byLanguage`: { all: [levels every language shares], ur: [Urdu's own levels], ... }
  SG.addLevels = function (key, byLanguage) {
    lists[key] = byLanguage;
  };

  // The levels of game `key` in a language (the one in use if none is given), or null.
  SG.levelsOf = function (key, lang) {
    const byLanguage = lists[key];
    if (!byLanguage) return null;
    return byLanguage[lang || SG.lang] || byLanguage.all || null;
  };

  // Which level (from 0) this tablet has got to in game `key`.
  SG.levelAt = function (key) {
    const levels = SG.levelsOf(key);
    if (!levels) return 0;
    const stored = parseInt(SG.store.get('level.' + key, '0'), 10);
    return SG.clamp(isNaN(stored) ? 0 : stored, 0, levels.length - 1);
  };

  SG.setLevel = function (key, index) {
    const levels = SG.levelsOf(key);
    if (levels) SG.store.set('level.' + key, String(SG.clamp(index, 0, levels.length - 1)));
  };

  // A game's way through its levels, remembered on this tablet.
  //   now()                the level being played
  //   fresh()              is this the first time this level has been played on this tablet?
  //   finished(how)        call when it is won, with how it went ('easy', 'helped', 'hard'): the
  //                        tablet now remembers what comes next, so even if Home is pressed on the
  //                        finish screen, the next visit goes on from there
  //   next()               the finish screen's button: plays what comes next
  //   set(i)               for the playtest
  //   again: after the last level, how many of the hardest come round again (default 10)
  //   cycle: after the last level, back to the first
  SG.levels = function (key, opts) {
    const levels = SG.levelsOf(key);
    const again = Math.min((opts && opts.again) || 10, levels.length);
    const cycle = !!(opts && opts.cycle);
    let index = SG.levelAt(key);
    let after = null; // the level after this one, once it is won
    const reached = parseInt(SG.store.get('reached.' + key, '-1'), 10);
    function following(how) {
      const hardBefore = SG.store.get('hard.' + key, '0') === '1';
      SG.store.set('hard.' + key, how === 'hard' && !hardBefore ? '1' : '0');
      if (how === 'hard' && hardBefore) return Math.max(0, index - 1);
      if (how === 'helped' || how === 'hard') return index;
      return index < levels.length - 1 ? index + 1 : cycle ? 0 : levels.length - again;
    }
    function played() {
      if (index > parseInt(SG.store.get('reached.' + key, '-1'), 10)) SG.store.set('reached.' + key, String(index));
    }
    return {
      levels: levels,
      now: function () { return levels[index]; },
      index: function () { return index; },
      fresh: function () { return index > reached && index > parseInt(SG.store.get('reached.' + key, '-1'), 10); },
      played: played,
      finished: function (how) {
        played();
        after = following(how);
        SG.setLevel(key, after);
      },
      next: function () {
        index = after === null ? following('easy') : after;
        after = null;
        SG.setLevel(key, index);
        SG.track.round(index + 1);
        return levels[index];
      },
      set: function (i) {
        index = SG.clamp(i, 0, levels.length - 1);
        after = null;
        SG.setLevel(key, index);
      }
    };
  };
})(window.SG);
