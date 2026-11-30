// Tile Match: every picture shows. Find the ones that are the same - two of a kind, and later
// three of a kind - and tap them. Looking and matching, with no memory strain.
//
// Nothing is wrong: tapping two that differ just gives them a little shake and lets them go, and
// the status line always says in words what just happened and what to do next.
(function (SG) {
  'use strict';

  const el = SG.el;

  // The levels - which pictures, pairs or threes - are in js/levels/tilematch.js: three pairs at
  // first, up to twelve; then threes of a kind.
  const MIN_TILE = 64; // px. If this many pictures would come out smaller on the screen, fewer are dealt.

  // Each picture: { pic, en, hi, group?, newer? }.
  //   group - look-alikes (the same colour and outline) are never dealt into one game, so "the
  //           same" is always obvious.
  //   newer - an emoji that older tablets cannot draw; it is quietly left out where it would show
  //           as an empty box. (Every picture is also named in the status line.)
  const CLASSIC = [
    { pic: '🍎', en: 'Apple', hi: 'सेब' }, { pic: '🍌', en: 'Banana', hi: 'केला' },
    { pic: '🍇', en: 'Grapes', hi: 'अंगूर' }, { pic: '🌻', en: 'Sunflower', hi: 'सूरजमुखी', group: 'yellow burst' },
    { pic: '🐟', en: 'Fish', hi: 'मछली' }, { pic: '🦋', en: 'Butterfly', hi: 'तितली' },
    { pic: '🐘', en: 'Elephant', hi: 'हाथी' }, { pic: '⭐', en: 'Star', hi: 'तारा', group: 'yellow burst' },
    { pic: '☂️', en: 'Umbrella', hi: 'छाता' }, { pic: '🚗', en: 'Car', hi: 'कार' },
    { pic: '🏠', en: 'House', hi: 'घर' }, { pic: '⏰', en: 'Clock', hi: 'घड़ी' },
    { pic: '🌳', en: 'Tree', hi: 'पेड़', group: 'green mass' }, { pic: '⚽', en: 'Football', hi: 'फ़ुटबॉल' },
    { pic: '🎁', en: 'Gift', hi: 'उपहार' }, { pic: '🐢', en: 'Turtle', hi: 'कछुआ', group: 'green mass' },
    { pic: '🌈', en: 'Rainbow', hi: 'इंद्रधनुष' }, { pic: '☕', en: 'Cup of tea', hi: 'चाय' },
    { pic: '🐱', en: 'Cat', hi: 'बिल्ली' }, { pic: '✈️', en: 'Aeroplane', hi: 'हवाई जहाज़' }
  ];

  // Everyday sights for an Indian player. Used when the app is in Hindi.
  const INDIAN = [
    { pic: '🥭', en: 'Mango', hi: 'आम', group: 'yellow fruit' }, { pic: '🍌', en: 'Banana', hi: 'केला' },
    { pic: '🥥', en: 'Coconut', hi: 'नारियल' }, { pic: '🌶️', en: 'Chilli', hi: 'मिर्च' },
    { pic: '🍋', en: 'Lemon', hi: 'नींबू', group: 'yellow fruit' }, { pic: '☕', en: 'Cup of tea', hi: 'चाय' },
    { pic: '🐘', en: 'Elephant', hi: 'हाथी' }, { pic: '🐅', en: 'Tiger', hi: 'बाघ' },
    { pic: '🦚', en: 'Peacock', hi: 'मोर', group: 'green bird' }, { pic: '🦜', en: 'Parrot', hi: 'तोता', group: 'green bird' },
    { pic: '🐄', en: 'Cow', hi: 'गाय' }, { pic: '🐒', en: 'Monkey', hi: 'बंदर' },
    { pic: '🐪', en: 'Camel', hi: 'ऊँट' }, { pic: '🐟', en: 'Fish', hi: 'मछली' },
    { pic: '🦋', en: 'Butterfly', hi: 'तितली' }, { pic: '🌳', en: 'Tree', hi: 'पेड़' },
    { pic: '🚂', en: 'Train', hi: 'रेलगाड़ी' }, { pic: '🚲', en: 'Bicycle', hi: 'साइकिल' },
    { pic: '🛺', en: 'Auto rickshaw', hi: 'ऑटो रिक्शा', newer: true }, { pic: '🏏', en: 'Cricket bat', hi: 'क्रिकेट का बल्ला' },
    { pic: '🪁', en: 'Kite', hi: 'पतंग', newer: true }, { pic: '🪔', en: 'Lamp', hi: 'दीया', newer: true },
    { pic: '🪷', en: 'Lotus', hi: 'कमल', newer: true }, { pic: '🥁', en: 'Drum', hi: 'ढोल' },
    { pic: '🏠', en: 'House', hi: 'घर' }, { pic: '⭐', en: 'Star', hi: 'तारा', group: 'yellow burst' },
    { pic: '🌻', en: 'Sunflower', hi: 'सूरजमुखी', group: 'yellow burst' }, { pic: '☂️', en: 'Umbrella', hi: 'छाता' },
    { pic: '⏰', en: 'Clock', hi: 'घड़ी' }
  ];

  const SETS = { classic: CLASSIC, indian: INDIAN }; // a language says which (js/lang/*.js)
  const drawable = {}; // per picture set, worked out once

  const DOUBLE_TAP_MS = 600; // a second tap on the same tile sooner than this is an accident
  const WIN_PAUSE_MS = 2000;

  // The level's pictures, from the language's picture set (any this tablet cannot draw left out)
  function levelPictures(names) {
    const set = SETS[SG.language().pictures] ? SG.language().pictures : 'classic';
    if (!drawable[set]) {
      drawable[set] = SETS[set].filter(function (entry) { return !entry.newer || SG.canDraw(entry.pic); });
    }
    return names.map(function (name) {
      return drawable[set].filter(function (entry) { return entry.en === name; })[0];
    }).filter(Boolean);
  }

  function mount(stage) {
    const t = SG.t;
    const timers = SG.timers();
    const ramp = SG.levels('tilematch');
    // Help that comes by itself when someone is stuck (js/help.js), always about one set of
    // pictures: the one picked up, or the first not yet matched -
    //   1. a soft glow on its first picture (or, once one is picked up, on the row its partner is in)
    //   2. it is picked up, and a dashed ring is round its partner
    //   3. the hand taps the partner
    const help = SG.helper('tilematch', { stage: stage, cues: [nudge, pointTo, together], clear: clearCues });

    let level, sets, tiles, picked, found, done, lastTap;
    let helpPicked = null; // the tile the help picked up for the player
    let layoutEl, wrap, board, statusEl;

    function describe(tile) {
      return tile.name + (tile.matched ? ', ' + t('tm.matched') : '');
    }

    function render() {
      stage.textContent = '';
      // Always two lines tall, so a longer message can never push the tiles down.
      statusEl = el('p', { class: 'status tm-status', role: 'status' });
      board = el('div', { class: 'tm-board', role: 'group', 'aria-label': t('tm.board') });

      tiles.forEach(function (tile) {
        tile.button = el('button', { class: 'tm-tile pressable', type: 'button', 'aria-label': describe(tile) }, [
          el('span', { class: 'tm-face', 'aria-hidden': 'true', text: tile.symbol }), SG.tapHand()
        ]);
        SG.onTap(tile.button, function () { tap(tile); });
        tile.button.addEventListener('animationend', function () { tile.button.classList.remove('tm-nope'); });
        board.appendChild(tile.button);
      });

      wrap = el('div', { class: 'tm-board-wrap' }, [board]);
      layoutEl = el('div', { class: 'tm-layout' }, [statusEl, wrap]);
      stage.appendChild(layoutEl);
      statusEl.textContent = t(level.group === 3 ? 'tm.start3' : 'tm.start');
    }

    // The rows/columns split that gives the biggest tiles for `count` pictures on this screen.
    function grid(count) {
      const top = wrap.getBoundingClientRect().top;
      const availW = wrap.clientWidth;
      const gap = availW < 500 ? 10 : 16;
      const best = SG.bestGrid(count, availW, SG.bottom() - top - 10, gap, true);
      best.gap = gap;
      return best;
    }

    // Pick the split that gives the biggest tiles, then sit the game in the middle of the
    // space - the top of a tablet is the hardest place to reach.
    function layout() {
      if (!board) return;
      layoutEl.style.minHeight = '';
      const best = grid(tiles.length);
      const size = Math.floor(SG.clamp(best.cell, MIN_TILE, 220));
      board.style.setProperty('--cols', best.cols);
      board.style.setProperty('--tile', size + 'px');
      board.style.setProperty('--gap', best.gap + 'px');

      const layoutTop = layoutEl.getBoundingClientRect().top;
      layoutEl.style.minHeight = Math.max(0, SG.bottom() - layoutTop - 4) + 'px';
    }

    function setPicked(tile, on) {
      tile.button.classList.toggle('picked', on);
      tile.button.setAttribute('aria-pressed', String(on));
    }

    // ----- Help that comes by itself -----

    // The set help is about: the one picked up, or the first not yet matched
    function helpSet() {
      const symbol = picked.length ? picked[0].symbol : (tiles.filter(function (x) { return !x.matched; })[0] || {}).symbol;
      if (!symbol) return null;
      const all = tiles.filter(function (x) { return x.symbol === symbol && !x.matched; });
      return { first: picked[0] || all[0], partners: all.filter(function (x) { return x !== (picked[0] || all[0]) && picked.indexOf(x) === -1; }) };
    }
    function clearCues() {
      if (!tiles) return;
      tiles.forEach(function (x) { if (x.button) x.button.classList.remove('cue-look', 'cue-ring', 'cue-hand'); });
    }
    function nudge() {
      const set = helpSet();
      if (!set) return;
      if (!picked.length) return set.first.button.classList.add('cue-look');
      // the row its partner is in: "it is along here"
      const top = set.partners[0].button.offsetTop;
      tiles.forEach(function (x) { if (!x.matched && x.button.offsetTop === top) x.button.classList.add('cue-look'); });
    }
    function pointTo() {
      const set = helpSet();
      if (!set) return;
      if (!picked.length) {
        picked = [set.first];
        helpPicked = set.first;
        setPicked(set.first, true);
        statusEl.textContent = t(level.group === 3 ? 'tm.first3' : 'tm.first', set.first.name);
      }
      set.partners.forEach(function (x) { x.button.classList.add('cue-ring'); });
    }
    function together() {
      pointTo();
      const set = helpSet();
      if (set && set.partners.length) set.partners[0].button.classList.add('cue-hand');
    }

    function tap(tile) {
      if (done || tile.matched) return;
      const now = Date.now();
      if (picked.indexOf(helpPicked) === -1) helpPicked = null; // (it was matched, or let go)
      if (picked.indexOf(tile) !== -1) {
        // Tapping a chosen tile again lets it go (unless it was a quick accidental double tap) - but
        // not the one the help picked up: tapping what the help shows is the natural thing to do
        if (now - lastTap < DOUBLE_TAP_MS || tile === helpPicked) return;
        picked.splice(picked.indexOf(tile), 1);
        setPicked(tile, false);
        lastTap = now;
        statusEl.textContent = t(level.group === 3 ? 'tm.start3' : 'tm.start');
        return;
      }
      lastTap = now;

      if (picked.length >= 2 && picked[0].symbol !== tile.symbol) {
        // Two the same already, and a third that is not: only that one shakes. The two stay picked,
        // so a right pair never looks wrong.
        if (!SG.reducedMotion()) {
          tile.button.classList.remove('tm-nope');
          void tile.button.offsetWidth; // (so the shake plays again)
          tile.button.classList.add('tm-nope');
        }
        SG.sound.tap();
        statusEl.textContent = t('tm.oneMore', picked[0].name);
        SG.track.count('miss');
        help.miss();
        return;
      }
      if (picked.length && picked[0].symbol !== tile.symbol) {
        // Not the same: a little shake, and they are let go. Nothing is lost.
        [picked[0], tile].concat(picked.slice(1)).forEach(function (p) {
          setPicked(p, false);
          if (!SG.reducedMotion()) p.button.classList.add('tm-nope');
        });
        picked = [];
        SG.sound.tap();
        statusEl.textContent = t('tm.notSame');
        SG.track.count('miss');
        help.miss();
        return;
      }

      picked.push(tile);
      setPicked(tile, true);
      if (picked.length < level.group) {
        help.busy();
        SG.sound.tap();
        statusEl.textContent = picked.length === 1
          ? t(level.group === 3 ? 'tm.first3' : 'tm.first', tile.name)
          : t('tm.oneMore', tile.name);
        return;
      }

      // A whole set: ticked, settled back, and out of the way of the rest
      picked.forEach(function (p) {
        p.matched = true;
        setPicked(p, false);
        p.button.classList.add('matched');
        p.button.setAttribute('aria-disabled', 'true');
        p.button.setAttribute('aria-label', describe(p));
      });
      picked = [];
      found++;
      help.progress();
      const left = sets - found;
      if (left === 0) {
        done = true;
        statusEl.textContent = t('tm.matchLast');
        SG.sound.win();
        timers.later(showWin, WIN_PAUSE_MS);
      } else {
        statusEl.textContent = t('tm.match', tile.name, left);
        SG.sound.good(found);
      }
    }

    function showWin() {
      ramp.finished(help.stop()); // (how it went: on, the same again, or a step back)
      const seen = {};
      const pictures = tiles.filter(function (tile) {
        if (seen[tile.symbol]) return false;
        seen[tile.symbol] = true;
        return true;
      });
      const trophies = el('div', { class: 'tm-trophies panel-trophies', 'aria-hidden': 'true' },
        pictures.map(function (tile) { return el('span', { text: tile.symbol }); }));
      const panel = SG.winPanel(t('tm.win', sets), trophies, nextRound, { next: t('tm.next') });
      stage.textContent = '';
      board = null;
      stage.appendChild(panel);
      panel.querySelector('.panel-title').focus();
    }

    // The level's first `sets` pictures, laid out from the level's own seed: the same level looks
    // the same every time on a screen of this size
    function deal() {
      const chosen = levelPictures(level.pictures).slice(0, sets);
      sets = chosen.length; // (a tablet that cannot draw some pictures may have fewer to deal)
      let all = [];
      for (let i = 0; i < level.group; i++) all = all.concat(chosen);
      tiles = SG.withSeed(level.seed * 100 + sets, function () { return SG.shuffle(all); }).map(function (entry, index) {
        return { index: index, symbol: entry.pic, name: SG.name(entry), matched: false, button: null };
      });
      render();
    }

    function startRound() {
      timers.clear();
      level = ramp.now();
      sets = level.pictures.length;
      picked = [];
      found = 0;
      done = false;
      lastTap = 0;
      deal();
      // Too many to be big on this screen: fewer pictures instead. Decided before play starts.
      while (sets > 4 && grid(sets * level.group).cell < MIN_TILE) {
        sets--;
        deal();
      }
      layout();
      // The first time the game starts, or threes come in: the first sets come with the help showing
      const before = ramp.levels[ramp.index() - 1];
      help.start(ramp.index(), ramp.fresh() && (!before || level.group > before.group));
    }

    function nextRound() {
      ramp.next();
      startRound();
    }

    window.addEventListener('resize', layout);
    startRound();

    return {
      resize: layout,
      underWay: function () { return !done && found > 0; },
      destroy: function () {
        timers.clear();
        help.stop();
        window.removeEventListener('resize', layout);
      },
      help: help, // for the playtest
      // for the playtest: jump to the finish screen, or to a step
      finish: function () {
        timers.clear();
        showWin();
      },
      step: function (i) {
        ramp.set(i);
        startRound();
      }
    };
  }

  // Six pictures face up, two of them the same and ticked.
  // `opts.demo`: a hand taps the second sunflower.
  function illustration(opts) {
    const svg = SG.svg;
    const pics = [['🌻', true], ['☕', false], ['🐘', false], ['🍌', false], ['🌻', true], ['🚗', false]];
    const parts = [];
    pics.forEach(function (p, i) {
      const x = 8 + (i % 3) * 36, y = 6 + Math.floor(i / 3) * 40;
      parts.push(svg('rect', { x: x, y: y + 3, width: 32, height: 34, rx: 7, class: 'fill-deep' }));
      parts.push(svg('rect', { x: x, y: y, width: 32, height: 34, rx: 7, fill: p[1] ? '#D7EFDD' : '#FFFFFF', stroke: p[1] ? '#1F6B3F' : 'none', 'stroke-width': 2.5 }));
      parts.push(svg('text', { x: x + 16, y: y + 18, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 20, style: 'font-family: var(--font-emoji)' }, [document.createTextNode(p[0])]));
      if (p[1]) {
        parts.push(svg('circle', { cx: x + 29, cy: y + 3, r: 6.5, fill: '#1F6B3F', stroke: '#FFFFFF', 'stroke-width': 1.5 }));
        parts.push(svg('path', { d: 'M' + (x + 26) + ' ' + (y + 3.3) + 'l2.2 2.2 4-4.4', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      }
    });
    if (opts && opts.demo) parts.push(SG.demoHand(60, 64, 'tap')); // (the second sunflower's middle)
    return svg('svg', { class: 'illus', viewBox: '0 0 120 90', 'aria-hidden': 'true' }, parts);
  }

  SG.registerGame({
    key: 'tilematch',
    text: 'tm',
    mount: mount,
    illustration: illustration
  });

  SG.tilematch = { sets: SETS }; // for the playtest, tests/check-levels.mjs and tests/make-tilematch-levels.mjs
})(window.SG);
