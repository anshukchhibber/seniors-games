// Rangoli Mirror: choose a colour and a shape, tap the floor, and the mark appears again all the
// way round the centre, mirrored - so whatever is tapped, the rangoli comes out balanced and
// beautiful. Taps snap to the faint guide dots, the way rangoli is laid out on dots.
//
// Nothing can go wrong: Undo takes back the last tap. The floors are levels (js/levels/rangoli.js):
// at first only dots and a few colours, going round 4 times; then petals, more colours, 6 times,
// diamonds, rings, 8 times. Some later floors show a faint traditional pattern - a flower, a white
// kolam of dots and rings, a star, an alpana of petals - to follow if one likes. It is never needed.
(function (SG) {
  'use strict';

  const el = SG.el;
  const svg = SG.svg;

  // Named, so the status line can say which colour is chosen (colour is never the only signal)
  const COLOURS = [
    { value: '#FFFFFF', en: 'White', hi: 'सफ़ेद' },
    { value: '#FFD54F', en: 'Yellow', hi: 'पीला' },
    { value: '#FF9800', en: 'Saffron', hi: 'केसरिया' },
    { value: '#E53935', en: 'Red', hi: 'लाल' },
    { value: '#F06292', en: 'Pink', hi: 'गुलाबी' },
    { value: '#AB47BC', en: 'Purple', hi: 'बैंगनी' },
    { value: '#29B6F6', en: 'Blue', hi: 'नीला' },
    { value: '#66BB6A', en: 'Green', hi: 'हरा' }
  ];

  // Each shape is drawn pointing away from the centre, around (0, 0)
  const SHAPES = {
    dot: { en: 'Dots', hi: 'बिंदु', draw: function () { return svg('circle', { cx: 0, cy: 0, r: 6.2 }); } },
    petal: { en: 'Petals', hi: 'पंखुड़ी', draw: function () { return svg('path', { d: 'M0 8.5C-6.5 3-5.5-5 0-10.5 5.5-5 6.5 3 0 8.5Z' }); } },
    diamond: { en: 'Diamonds', hi: 'हीरे', draw: function () { return svg('path', { d: 'M0-9.5L6.5 0 0 9.5-6.5 0Z' }); } },
    ring: { en: 'Rings', hi: 'छल्ले', draw: function () { return svg('circle', { cx: 0, cy: 0, r: 5.4, fill: 'none', 'stroke-width': 3.2 }); } }
  };
  const SHAPE_KEYS = Object.keys(SHAPES);

  // The faint patterns some floors show, to follow if one likes: marks by ring (0: the centre,
  // 1-5 outwards) and step round it (0: on the mirror line), drawn in white.
  const GUIDES = {
    flower: [{ ring: 1, step: 0, shape: 'petal' }, { ring: 2, step: 1, shape: 'dot' }, { ring: 3, step: 0, shape: 'petal' }, { ring: 4, step: 2, shape: 'dot' }],
    flower2: [{ ring: 1, step: 0, shape: 'diamond' }, { ring: 2, step: 0, shape: 'petal' }, { ring: 3, step: 2, shape: 'dot' }, { ring: 4, step: 0, shape: 'diamond' }],
    kolam: [{ ring: 0, step: 0, shape: 'ring' }, { ring: 1, step: 0, shape: 'dot' }, { ring: 2, step: 1, shape: 'ring' }, { ring: 3, step: 0, shape: 'dot' }, { ring: 4, step: 2, shape: 'ring' }],
    star: [{ ring: 1, step: 0, shape: 'diamond' }, { ring: 2, step: 0, shape: 'diamond' }, { ring: 3, step: 1, shape: 'petal' }, { ring: 5, step: 0, shape: 'dot' }],
    alpana: [{ ring: 0, step: 0, shape: 'dot' }, { ring: 1, step: 0, shape: 'petal' }, { ring: 2, step: 1, shape: 'petal' }, { ring: 3, step: 0, shape: 'petal' }, { ring: 4, step: 2, shape: 'dot' }, { ring: 5, step: 0, shape: 'petal' }]
  };
  // A gentle nudge, the only one: after this long with nothing on the floor, the chosen colour
  // glows and the status line says again to tap the floor (as in the Colouring Book)
  const NUDGE_S = 60;

  const RINGS = [0, 17, 32, 47, 62, 77]; // radius of each circle of guide dots, on a board 200 across
  const FLOOR = '#5B2A22';

  // How many guide dots go round a ring: a whole number of dots for each turn of the pattern, as
  // many as fit about 12 apart. Dots between the mirror lines are what make a tap come out twice
  // in each turn (16 marks on the star, not 8).
  function ringSteps(ring, n) {
    if (ring === 0) return 1;
    return n * Math.max(ring === 1 ? 1 : 2, Math.floor(2 * Math.PI * RINGS[ring] / (12 * n)));
  }

  // The guide dots for a symmetry: the centre, then rings with more dots as they get bigger.
  function guidePoints(n) {
    const points = [{ ring: 0, step: 0, r: 0, a: 0 }];
    for (let ring = 1; ring < RINGS.length; ring++) {
      const steps = ringSteps(ring, n);
      for (let step = 0; step < steps; step++) points.push({ ring: ring, step: step, steps: steps, r: RINGS[ring], a: 360 * step / steps });
    }
    return points;
  }

  // Where one tap puts its mark: n turns round the centre, each also mirrored, without doubles.
  function copies(point, n) {
    if (!point.r) return [0];
    const seen = {};
    const out = [];
    for (let k = 0; k < n; k++) {
      [point.a + 360 * k / n, -point.a + 360 * k / n].forEach(function (a) {
        const key = Math.round((((a % 360) + 360) % 360) * 100);
        if (!seen[key]) { seen[key] = true; out.push(a); }
      });
    }
    return out;
  }

  function stampNodes(stamp, n, points) {
    const point = points[stamp.p];
    const shape = SHAPES[stamp.shape];
    const scale = point.r ? 0.8 + point.ring * 0.13 : 1.5;
    return copies(point, n).map(function (a) {
      const node = shape.draw();
      const ring = stamp.shape === 'ring';
      node.setAttribute('fill', ring ? 'none' : stamp.colour);
      node.setAttribute('stroke', ring ? stamp.colour : 'rgba(0,0,0,0.3)');
      if (!ring) node.setAttribute('stroke-width', 0.8);
      node.setAttribute('transform', 'rotate(' + a + ') translate(0 ' + (-point.r) + ') scale(' + scale + ')');
      return node;
    });
  }

  // Where a pattern's marks go, as guide dot numbers
  function guideStamps(name, n, points) {
    return (GUIDES[name] || []).map(function (g) {
      return { p: points.findIndex(function (pt) { return pt.ring === g.ring && (g.ring === 0 || pt.step === g.step); }), shape: g.shape, colour: '#FFFFFF' };
    }).filter(function (g) { return g.p >= 0; });
  }

  // The floor with its guide dots, and the design on it. `n`: how many times each mark goes round.
  // `guide`: a faint pattern to follow (only on the floor being played, never on the finished one).
  function drawBoard(n, stamps, className, withDots, guide) {
    const points = guidePoints(n);
    const parts = [svg('rect', { x: -100, y: -100, width: 200, height: 200, rx: 14, fill: FLOOR })];
    if (guide) {
      const faint = svg('g', { class: 'rg-guide', opacity: 0.3 });
      guideStamps(guide, n, points).forEach(function (st) { stampNodes(st, n, points).forEach(function (node) { faint.appendChild(node); }); });
      parts.push(faint);
    }
    if (withDots) {
      parts.push(svg('g', { class: 'rg-dots', fill: '#FFFFFF', 'fill-opacity': 0.32 }, points.map(function (p) {
        return svg('circle', { r: 1.6, transform: 'rotate(' + p.a + ') translate(0 ' + (-p.r) + ')' });
      })));
    }
    const design = svg('g', { class: 'rg-design' });
    stamps.forEach(function (s) { stampNodes(s, n, points).forEach(function (node) { design.appendChild(node); }); });
    parts.push(design);
    return svg('svg', { class: className, viewBox: '-100 -100 200 200', 'aria-hidden': withDots ? 'false' : 'true' }, parts);
  }

  function colourName(value) {
    const c = COLOURS.filter(function (x) { return x.value === value; })[0] || COLOURS[0];
    return SG.name(c);
  }

  function mount(stage) {
    const t = SG.t;
    const ramp = SG.levels('rangoli');

    let level, n, points, stamps, colour, shape, finished, pointerId, cursor, booth, nudgeTimer = null;
    let colours, shapeKeys; // what this floor offers
    let layoutEl, boardBox, boardSvg, design, cursorEl, statusEl, currentEl, swatches, shapeBtns;

    function status() {
      statusEl.textContent = t('rg.status', colourName(colour), SG.name(SHAPES[shape]));
    }

    function render() {
      stage.textContent = '';
      statusEl = el('p', { class: 'status rg-status', role: 'status' });
      currentEl = el('span', { class: 'rg-current', 'aria-hidden': 'true' });

      boardSvg = drawBoard(n, stamps, 'rg-board', true, level.guide);
      boardSvg.setAttribute('role', 'img');
      boardSvg.setAttribute('tabindex', '0');
      boardSvg.setAttribute('aria-label', t('rg.board'));
      design = boardSvg.querySelector('.rg-design');
      cursorEl = svg('circle', { class: 'rg-cursor', r: 9, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 2.2 });
      cursorEl.style.display = 'none';
      boardSvg.appendChild(cursorEl);
      boardSvg.addEventListener('pointerdown', onDown);
      boardSvg.addEventListener('pointerup', onUp);
      boardSvg.addEventListener('pointercancel', function () { pointerId = null; });
      boardSvg.addEventListener('keydown', onKey);
      boardSvg.addEventListener('blur', function () { cursorEl.style.display = 'none'; });
      boardBox = el('div', { class: 'rg-board-box' }, [boardSvg]);

      shapeBtns = shapeKeys.map(function (key) {
        const b = el('button', { class: 'rg-shape pressable', type: 'button', 'aria-label': SG.name(SHAPES[key]) }, [
          svg('svg', { class: 'rg-shape-pic', viewBox: '-13 -13 26 26', 'aria-hidden': 'true' }, [SHAPES[key].draw()]),
          SG.icon('check')
        ]);
        SG.onTap(b, function () { chooseShape(key); });
        return b;
      });
      swatches = colours.map(function (c) {
        const b = el('button', { class: 'col-swatch rg-swatch pressable', type: 'button', 'aria-label': SG.name(c) }, [SG.icon('check')]);
        b.style.setProperty('--swatch', c.value);
        SG.onTap(b, function () { chooseColour(c.value); });
        return b;
      });

      const undoBtn = SG.iconButton('btn btn-secondary rg-undo', 'undo', t('col.undo'));
      SG.onTap(undoBtn, undo);
      const finishBtn = SG.iconButton('btn rg-finish', 'picture', t('col.finish')); // (not the tick: that means "chosen" on the colours)
      SG.onTap(finishBtn, finish);

      layoutEl = el('div', { class: 'col-layout rg-layout' }, [
        el('div', { class: 'col-top' }, [currentEl, statusEl]),
        boardBox,
        el('div', { class: 'col-side rg-side' }, [
          el('div', { class: 'rg-shapes', role: 'group', 'aria-label': t('rg.shapes') }, shapeBtns),
          el('div', { class: 'col-palette rg-palette', role: 'group', 'aria-label': t('col.palette') }, swatches),
          el('div', { class: 'col-tools' }, [undoBtn, finishBtn])
        ])
      ]);
      stage.appendChild(layoutEl);
      showChosen();
      status();
    }

    // The floor gets all the room the tools leave
    function layout() {
      if (!boardBox) return;
      const sideBySide = SG.sideBySide();
      const top = boardBox.getBoundingClientRect().top;
      const side = layoutEl.querySelector('.col-side');
      const availW = sideBySide ? layoutEl.clientWidth - side.offsetWidth - 28 : layoutEl.clientWidth;
      const availH = SG.bottom() - top - (sideBySide ? 0 : side.offsetHeight + 16) - 10;
      const size = Math.floor(SG.clamp(Math.min(availW, availH), 120, 760));
      boardBox.style.width = size + 'px';
      boardBox.style.height = size + 'px';
    }

    function showChosen() {
      swatches.forEach(function (b, i) { b.setAttribute('aria-pressed', String(colours[i].value === colour)); });
      shapeBtns.forEach(function (b, i) {
        b.setAttribute('aria-pressed', String(shapeKeys[i] === shape));
        // each shape button shows its shape in the chosen colour
        const pic = b.querySelector('.rg-shape-pic').firstChild;
        if (shapeKeys[i] === 'ring') pic.setAttribute('stroke', colour);
        else pic.setAttribute('fill', colour);
      });
      currentEl.textContent = '';
      currentEl.appendChild(svg('svg', { viewBox: '-13 -13 26 26' }, [(function () {
        const node = SHAPES[shape].draw();
        node.setAttribute(shape === 'ring' ? 'stroke' : 'fill', colour);
        return node;
      })()]));
    }

    function chooseColour(value) {
      colour = value;
      SG.store.set('rg.colour', value);
      showChosen();
      SG.sound.tap();
      status();
    }

    function chooseShape(key) {
      shape = key;
      SG.store.set('rg.shape', key);
      showChosen();
      SG.sound.tap();
      status();
    }

    function stamp(p) {
      const s = { p: p, shape: shape, colour: colour };
      stamps.push(s);
      stampNodes(s, n, points).forEach(function (node) {
        if (!SG.reducedMotion()) node.classList.add('rg-new');
        design.appendChild(node);
      });
      if (boardBox) boardBox.classList.remove('cue-look');
      SG.sound.good(points[p].ring + SHAPE_KEYS.indexOf(shape));
      status();
    }

    // The guide dot nearest a point on the screen (or none, if the finger is off the floor)
    function nearest(clientX, clientY) {
      const at = boardSvg.createSVGPoint();
      at.x = clientX;
      at.y = clientY;
      const p = at.matrixTransform(boardSvg.getScreenCTM().inverse());
      if (Math.hypot(p.x, p.y) > 96) return -1;
      let best = -1, bestD = Infinity;
      points.forEach(function (g, i) {
        const rad = (g.a - 90) * Math.PI / 180;
        const d = Math.hypot(p.x - g.r * Math.cos(rad), p.y - g.r * Math.sin(rad));
        if (d < bestD) { best = i; bestD = d; }
      });
      return best;
    }

    // The dot under the finger when it comes down gets the mark, however much the finger drifts.
    let pressed = -1;
    function onDown(e) {
      if (pointerId !== null) return; // a resting palm or second finger is ignored
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      pointerId = e.pointerId;
      pressed = nearest(e.clientX, e.clientY);
    }

    function onUp(e) {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      if (pressed >= 0) stamp(pressed);
      pressed = -1;
    }

    // Keyboard: arrows move round and in and out along the guide dots, Enter or Space stamps
    function onKey(e) {
      const moves = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [1, 0], ArrowDown: [-1, 0] };
      if (moves[e.key]) {
        e.preventDefault();
        const ring = SG.clamp(cursor.ring + moves[e.key][0], 0, RINGS.length - 1);
        const steps = ringSteps(ring, n);
        const fraction = cursor.step / ringSteps(cursor.ring, n);
        let step = ring === cursor.ring ? cursor.step + moves[e.key][1] : Math.round(fraction * steps);
        step = ((step % steps) + steps) % steps;
        cursor = { ring: ring, step: step };
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        stamp(cursorIndex());
      } else {
        return;
      }
      const g = points[cursorIndex()];
      cursorEl.setAttribute('transform', 'rotate(' + g.a + ') translate(0 ' + (-g.r) + ')');
      cursorEl.style.display = '';
    }

    function cursorIndex() {
      return points.findIndex(function (g) { return g.ring === cursor.ring && (g.ring === 0 || g.step === cursor.step); });
    }

    function undo() {
      if (!stamps.length) {
        statusEl.textContent = t('col.nothingToUndo');
        return;
      }
      stamps.pop();
      const fresh = drawBoard(n, stamps, 'rg-board', true).querySelector('.rg-design');
      design.replaceWith(fresh);
      design = fresh;
      SG.sound.tap();
      statusEl.textContent = t('col.undone');
    }

    function finish() {
      if (!stamps.length) {
        statusEl.textContent = t('rg.empty');
        return;
      }
      finished = true;
      SG.sound.win();
      clearTimeout(nudgeTimer);
      ramp.finished('easy'); // (nothing to get wrong: on to the next floor)
      showFinished();
    }

    // The finished rangoli, with a photo button: a selfie with the masterpiece
    function showFinished() {
      if (booth) { booth.stop(); booth = null; }
      const panel = SG.winPanel('', null, nextRound, {
        title: t('col.doneTitle'),
        art: drawBoard(n, stamps, 'col-finished rg-finished', false),
        next: t('rg.next'),
        photo: function () { booth = SG.photoBooth(stage, drawBoard(n, stamps, '', false), showFinished); },
        other: { text: t('rg.keep'), icon: 'back', onTap: keepGoing }
      });
      stage.textContent = '';
      boardBox = null;
      stage.appendChild(panel);
      panel.querySelector('.panel-title').focus();
    }

    function keepGoing() {
      if (booth) { booth.stop(); booth = null; }
      finished = false;
      render();
      layout();
    }

    // A clean floor: the next one along, with what it offers
    function startRound() {
      level = ramp.now();
      n = level.n;
      points = guidePoints(n);
      colours = COLOURS.slice(0, level.colours);
      shapeKeys = level.shapes;
      // the colour and shape last chosen, if this floor has them
      colour = SG.store.get('rg.colour', COLOURS[1].value);
      if (!colours.some(function (c) { return c.value === colour; })) colour = colours[1].value;
      shape = SG.store.get('rg.shape', 'petal');
      if (shapeKeys.indexOf(shape) === -1) shape = shapeKeys.indexOf('petal') === -1 ? shapeKeys[0] : 'petal';
      stamps = [];
      cursor = { ring: 0, step: 0 };
      keepGoing();
      clearTimeout(nudgeTimer);
      nudgeTimer = setTimeout(nudge, NUDGE_S * 1000);
    }

    function nudge() {
      if (finished || stamps.length || !swatches) return;
      if (!stage.isConnected || stage.closest('[hidden]')) { nudgeTimer = setTimeout(nudge, 5000); return; }
      boardBox.classList.add('cue-look'); // the floor: the thing to touch
      status();
    }

    function nextRound() {
      ramp.next();
      startRound();
    }

    pointerId = null;
    window.addEventListener('resize', layout);
    startRound();

    return {
      resize: layout,
      underWay: function () { return !finished && stamps.length > 0; },
      destroy: function () {
        if (booth) booth.stop();
        clearTimeout(nudgeTimer);
        window.removeEventListener('resize', layout);
      },
      nudge: nudge, // for the playtest
      // for the playtest: a few marks, then "I'm Finished"
      finish: function () {
        [0, 3, 9, 20].forEach(function (p) { stamp(p); });
        finish();
      },
      step: function (i) {
        ramp.set(i);
        startRound();
      }
    };
  }

  // A floor with a flower of petals and dots. `opts.demo`: a hand taps the floor, and red petals
  // appear all the way round.
  function illustration(opts) {
    const stamps = [
      { p: 0, shape: 'dot', colour: '#FFD54F' },
      { p: 2, shape: 'petal', colour: '#F06292' },
      { p: 10, shape: 'dot', colour: '#FFFFFF' },
      { p: 25, shape: 'petal', colour: '#FF9800' },
      { p: 42, shape: 'diamond', colour: '#29B6F6' }
    ];
    const board = drawBoard(8, stamps, '', true);
    board.removeAttribute('class');
    board.setAttribute('x', 16);
    board.setAttribute('y', 1);
    board.setAttribute('width', 88);
    board.setAttribute('height', 88);
    const parts = [board];
    if (opts && opts.demo) {
      // the tap's mark appears all the way round as the finger presses - the game's one idea, shown
      const points = guidePoints(8);
      const tip = { x: (76 - 16) / 88 * 200 - 100, y: (30 - 1) / 88 * 200 - 100 }; // (the fingertip, on the floor)
      let near = 0, nearest = Infinity;
      points.forEach(function (p, i) {
        const d = Math.hypot(p.r * Math.sin(p.a * Math.PI / 180) - tip.x, -p.r * Math.cos(p.a * Math.PI / 180) - tip.y);
        if (d < nearest) { nearest = d; near = i; }
      });
      const appear = svg('g', { class: 'demo-fill-in' });
      stampNodes({ p: near, shape: 'petal', colour: '#E53935' }, 8, points).forEach(function (node) { appear.appendChild(node); });
      board.querySelector('.rg-design').appendChild(appear);
      parts.push(SG.demoHand(76, 30, 'tap'));
    }
    return svg('svg', { class: 'illus', viewBox: '0 0 120 90', 'aria-hidden': 'true' }, parts);
  }

  SG.registerGame({
    key: 'rangoli',
    text: 'rg',
    mount: mount,
    illustration: illustration
  });

  SG.rangoli = { guidePoints: guidePoints, copies: copies, guides: GUIDES, guideStamps: guideStamps, shapes: SHAPES, colours: COLOURS }; // for the playtest and tests/check-levels.mjs
})(window.SG);
