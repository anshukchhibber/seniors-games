// Help that comes by itself. When someone has been stuck for a while - no progress for a quiet
// spell, or a couple of tries that did not work - the game offers a cue, one step at a time, from
// the least help to the most (research: docs/research/levels-research-2026-11.md):
//   1. where to look - the right part of the screen brightens softly
//   2. the very thing - the exact letter, picture or key, outlined
//   3. together - the drawn hand shows the move. The player still makes it.
// Any progress puts it straight back to no help, so a cue never stays longer than it is needed.
// Nothing counts down and nothing is lost while waiting: a cue only ever adds help.
//
// Everyone can succeed from the start: the first time a level begins the game, or brings in
// something new (a third basket, a slanting word), its first item comes with the help already
// showing (cue 2), the next with a lighter cue (1), and then the help fades away.
//
// How much help each item needed is kept, and decides what comes next (js/levels.js):
//   'easy'   - nearly everything without real help (cue 2 or 3 for at most 1 in 10): the next level
//   'helped' - more than that: this level once more
//   'hard'   - the hand for two or more items, or real help for 4 in 10: this level once more, and
//              after two such levels in a row, one level back - quietly, with nothing said
(function (SG) {
  'use strict';

  // Seconds without progress before each cue (from the start of an item, or the last cue).
  // No study gives these for players of 80 to 99; they are a careful guess, to tune with real
  // players.
  const QUIET_S = [20, 15, 15];
  // Tries that did not work, since the last progress, that bring the next cue at once.
  const MISSES = [2, 1, 1];
  // A slow, steady player is not stuck: the first cue never comes sooner than this many times
  // their usual time per item (and never later than LONGEST_S).
  const PACE_TIMES = 2.5;
  const LONGEST_S = 60;
  // After a level that needed the hand, cues come this much sooner (the help fades again as
  // levels go by without it).
  const AFTER_STRUGGLE = 0.75;

  // `key`: the game. `opts`:
  //   cues:   [where to look, the very thing, together] - functions that show each cue
  //   clear:  removes every cue from the screen
  //   stage:  the game's element: while it is hidden (How to play is open) no cue comes
  SG.helper = function (key, opts) {
    const cues = opts.cues;
    let shown = 0;      // the cue on screen now (0: none)
    let guide = 0;      // the cue the next item starts with (a guided start)
    let guided = false; // the cue on screen was shown as a guided start (it does not count as help)
    let misses = 0;     // tries that did not work since the last progress
    let itemTop = 0;    // the most help this item has needed
    let items = 0, helped = 0, hands = 0, top = 0;
    let pace = 1;
    let since = 0;      // when this item began
    const times = [];   // seconds per item, this visit
    let timer = null;
    let running = false;

    function hidden() {
      return !opts.stage.isConnected || !!opts.stage.closest('[hidden]') || document.hidden;
    }
    function usual() {
      if (times.length < 3) return 0;
      const sorted = times.slice().sort(function (a, b) { return a - b; });
      return sorted[Math.floor(sorted.length / 2)];
    }
    function wait() {
      clearTimeout(timer);
      if (!running || shown >= cues.length) return;
      let seconds = QUIET_S[shown] * pace;
      if (shown === 0) seconds = Math.max(seconds, Math.min(LONGEST_S, PACE_TIMES * usual()));
      timer = setTimeout(function () {
        if (hidden()) return wait(); // (How to play is open: wait until the game is back)
        step(false);
      }, seconds * 1000);
    }
    function step(asGuide) {
      if (!running || shown >= cues.length) return;
      shown++;
      guided = asGuide;
      if (!asGuide) {
        itemTop = Math.max(itemTop, shown);
        top = Math.max(top, shown);
        SG.track.count('cue');
      }
      misses = 0;
      opts.clear(); // (one cue at a time: each says it all)
      if (cues[shown - 1]) cues[shown - 1]();
      wait();
    }
    function begin() {
      shown = 0;
      misses = 0;
      itemTop = 0;
      guided = false;
      since = Date.now();
      opts.clear();
      if (guide > 0) {
        shown = Math.min(guide, cues.length) - 1;
        step(true);
        guide--;
      } else {
        wait();
      }
    }

    return {
      // A level begins (`index` from 0). `fresh`: it is the first time this level is played, and it
      // begins the game or brings in something new - its first items come with the help showing.
      start: function (index, fresh) {
        const struggled = SG.store.get('help.' + key, '0') === '3';
        pace = struggled ? AFTER_STRUGGLE : 1;
        items = helped = hands = top = 0;
        guide = fresh ? 2 : 0;
        running = true;
        begin();
      },
      // The player got an item right: record how much help it needed, and on to the next
      progress: function () {
        items++;
        if (itemTop >= 2) helped++;
        if (itemTop >= 3) hands++;
        times.push((Date.now() - since) / 1000);
        if (times.length > 12) times.shift();
        begin();
      },
      // A try that did not work
      miss: function () {
        misses++;
        if (guided) return wait(); // (the guided start is already showing the way)
        if (misses >= MISSES[Math.min(shown, MISSES.length - 1)]) step(false);
        else wait();
      },
      // The player is doing something (picking up, sliding): not stuck, so the quiet spell restarts
      busy: function () { wait(); },
      // The player has done what the cue showed (pressed Watch): it goes, and the quiet spell
      // starts again - not progress yet, so how much help this item needed is kept
      reset: function () {
        shown = 0;
        guided = false;
        misses = 0;
        opts.clear();
        wait();
      },
      // Straight to cue `n`, shown again if it already is: when the game knows the player needs it
      // now (a second wrong basket for the same picture, or the Hint button)
      show: function (n) {
        if (!running) return;
        shown = Math.min(n, cues.length) - 1;
        step(false);
      },
      // The level is won (or left): no more cues. Returns how it went: 'easy', 'helped' or 'hard'.
      stop: function () {
        const was = running;
        running = false;
        clearTimeout(timer);
        opts.clear();
        if (was) SG.store.set('help.' + key, String(top));
        if (!items) return 'easy';
        if (hands >= 2 || helped >= items * 0.4) return 'hard';
        return helped <= Math.floor(items / 10) ? 'easy' : 'helped';
      },
      // The most help this level needed so far: 0 none ... 3 the hand
      needed: function () { return top; },
      // for the playtest: show the next cue now
      next: function () { step(false); }
    };
  };
  // (for the playtest)
  SG.helper.QUIET_S = QUIET_S;
})(window.SG);
