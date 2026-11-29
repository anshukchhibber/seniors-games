// Word Search.
// Two ways to pick a word, both always available:
//   1. Slide a finger (or mouse) from one end of the word to the other.
//   2. Tap the first letter, then tap the last letter.
// Selections snap to a straight line and forgive being one letter off,
// so shaky or imprecise movement still works. Nothing is ever marked "wrong".
(function (SG) {
  'use strict';

  const el = SG.el;
  const svg = SG.svg;

  const RIGHT = [0, 1], DOWN = [1, 0], DOWN_RIGHT = [1, 1], UP_RIGHT = [-1, 1];
  const FORWARD = [RIGHT, DOWN, DOWN_RIGHT, UP_RIGHT];
  const BACKWARD = FORWARD.map(function (d) { return [0 - d[0], 0 - d[1]]; });

  // Each round a little bigger: more words, then slanting ones, then any way round.
  const STEPS = [
    { size: 8, count: 5, dirs: [RIGHT, DOWN] },
    { size: 9, count: 6, dirs: [RIGHT, DOWN] },
    { size: 10, count: 6, dirs: FORWARD },
    { size: 11, count: 7, dirs: FORWARD },
    { size: 12, count: 8, dirs: FORWARD.concat(BACKWARD) }
  ];
  const HELP_LIMIT = 3; // a puzzle that needed this many hints is followed by one just as big

  // Highlighter colours. The fill is light enough to keep dark letters easy to read (all 6.9:1
  // or better); the darker edge makes each band visible against the white grid without relying
  // on a pale colour alone (every edge is 4.7:1 or better on white).
  const MARKS = [
    { fill: '#FFD54F', edge: '#946C00' }, { fill: '#A5D6A7', edge: '#2F7D38' },
    { fill: '#90CAF9', edge: '#1F6FB5' }, { fill: '#F8A5C2', edge: '#B83A70' },
    { fill: '#FFB74D', edge: '#A85F00' }, { fill: '#CE93D8', edge: '#8A3D9C' },
    { fill: '#80CBC4', edge: '#1F7A71' }, { fill: '#DCE775', edge: '#6F7700' },
    { fill: '#BCAAA4', edge: '#75615A' }, { fill: '#9FA8DA', edge: '#4A58AD' }
  ];
  const SELECT_FILL = '#CFE0F5';
  const SELECT_EDGE = '#1D4E89';

  const MIN_WORD = 3; // squares
  const MIN_GRID = 5; // squares a side

  // What a square holds (one letter, or one akshara: रिश्तेदार -> रि | श्ते | दा | र), the letters
  // that fill the empty squares, and how small a square may be all depend on how the language is
  // written: see js/scripts.js.

  const MAX_CELL = 76;
  const WIN_PAUSE_MS = 2200; // time to enjoy the last highlight before the finish screen

  let lastTheme = null;

  // ---------- Puzzle building ----------

  // `text` is what the word list shows; `letters` is what goes in the squares, one each.
  function place(grid, text, letters, dirs) {
    const word = letters;
    const n = grid.length;
    for (let attempt = 0; attempt < 150; attempt++) {
      const d = dirs[SG.rand(dirs.length)];
      const r0 = SG.rand(n), c0 = SG.rand(n);
      const rEnd = r0 + d[0] * (word.length - 1), cEnd = c0 + d[1] * (word.length - 1);
      if (rEnd < 0 || rEnd >= n || cEnd < 0 || cEnd >= n) continue;

      let fits = true;
      for (let i = 0; i < word.length; i++) {
        const existing = grid[r0 + d[0] * i][c0 + d[1] * i];
        if (existing && existing !== word[i]) { fits = false; break; }
      }
      if (!fits) continue;

      const cells = [];
      for (let i = 0; i < word.length; i++) {
        const r = r0 + d[0] * i, c = c0 + d[1] * i;
        grid[r][c] = word[i];
        cells.push({ r: r, c: c });
      }
      return { word: text, letters: letters, dir: d, cells: cells, found: false, mark: null };
    }
    return null;
  }

  function key(letters) {
    return '|' + letters.join('|') + '|';
  }

  // Which ways the words run, as a level names them (js/levels/wordsearch.js)
  const WAYS = { across: RIGHT, down: DOWN, diagonal: DOWN_RIGHT, rising: UP_RIGHT };
  function waysOf(names) {
    const dirs = names.filter(function (w) { return WAYS[w]; }).map(function (w) { return WAYS[w]; });
    return names.indexOf('backwards') === -1 ? dirs : dirs.concat(dirs.map(function (d) { return [0 - d[0], 0 - d[1]]; }));
  }

  // A written-down level: its topic, and its words in order (the first ones that fit the grid are
  // used). It is built from the level's own seed, so it comes out the same every time on a screen
  // of this size - and a smaller screen, with a smaller grid, gets its own, also always the same.
  function buildLevel(level, n, count, script, themes) {
    const theme = themes.filter(function (th) { return th.name === level.topic; })[0] || { name: level.topic, icon: '' };
    return SG.withSeed(level.seed * 100 + n, function () {
      return build({ name: theme.name, icon: theme.icon, words: level.words }, false, { dirs: waysOf(level.ways) }, n, count, script);
    });
  }

  // How many words a written level carries in a grid of `size` squares: its words that fit (at
  // most size - 2, so a small phone's grid is never crammed).
  function levelCount(level, size, script) {
    const fit = level.words.filter(function (w) {
      const length = script.split(w).length;
      return length >= MIN_WORD && length <= size;
    }).length;
    return Math.min(fit, size - 2);
  }

  function buildPuzzle(level, n, count, script, themes) {
    const choices = themes.filter(function (t) { return t.name !== lastTheme; });
    return build(null, true, level, n, count, script, choices);
  }

  // `theme`: the topic and its words; or, with none, a topic picked from `themes` each try.
  // `shuffle`: pick the words at random (otherwise the first ones that fit, in order).
  function build(theme, shuffle, level, n, count, script, themes) {
    for (let attempt = 0; attempt < 60; attempt++) {
      if (themes) theme = themes[SG.rand(themes.length)];
      const grid = [];
      for (let r = 0; r < n; r++) grid.push(new Array(n).fill(''));

      const words = theme.words.map(function (text) {
        return { text: text, letters: script.split(text) };
      }).filter(function (w) {
        return w.letters.length >= MIN_WORD && w.letters.length <= n;
      });
      const pool = shuffle ? SG.shuffle(words) : words;
      const placements = [];
      for (let i = 0; i < pool.length && placements.length < count; i++) {
        const word = pool[i];
        // Skip words hiding inside each other (RAIN / RAINBOW) - finding one would be ambiguous.
        const overlaps = placements.some(function (p) {
          return key(p.letters).indexOf(key(word.letters)) !== -1 || key(word.letters).indexOf(key(p.letters)) !== -1;
        });
        if (overlaps) continue;
        // (written right to left, as Urdu is: a word "across" reads from right to left)
        const placed = place(grid, word.text, word.letters, script.rtl ? level.dirs.map(function (d) { return [d[0], 0 - d[1]]; }) : level.dirs);
        if (placed) placements.push(placed);
      }
      if (placements.length < count) continue;

      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (!grid[r][c]) grid[r][c] = script.filler();
        }
      }
      placements.sort(function (a, b) { return a.word < b.word ? -1 : 1; });
      lastTheme = theme.name;
      return { theme: theme.name, icon: theme.icon, grid: grid, placements: placements };
    }
    throw new Error('Could not build a word search puzzle');
  }

  function wordChip(p) {
    // The marker slot is always there, and a found word only changes colour and gains a tick
    // inside it - so a chip never changes size, the list never re-wraps, and the grid never moves.
    const chip = el('li', { class: 'ws-word' + (p.found ? ' found' : '') }, [
      el('span', { class: 'ws-word-mark', 'aria-hidden': 'true' }),
      el('span', { class: 'ws-word-text', text: p.word }),
      el('span', { class: 'sr-only ws-found-note', text: p.found ? SG.t('ws.foundNote') : '' })
    ]);
    if (p.mark) paint(chip, p.mark);
    return chip;
  }

  function paint(chip, mark) {
    chip.style.setProperty('--mark', mark.fill);
    chip.style.setProperty('--mark-edge', mark.edge);
  }

  // ---------- The game ----------

  function mount(stage) {
    const t = SG.t;
    const script = SG.script();
    const themes = SG.language().themes || SG.themes[SG.lang] || SG.themes.en;
    const MIN_CELL = script.minCell; // px. Below this, letters drop under the 19px reading floor.
    // The language's written-down levels (js/levels/wordsearch.js), or - a language without them
    // yet - puzzles made up as it goes, step by step.
    const written = !!SG.levelsOf('wordsearch');
    const ramp = written ? SG.levels('wordsearch') : SG.ramp(STEPS);
    // Help that comes by itself when someone is stuck (js/help.js), always about the first word
    // not yet found (or the one the Hint button pointed to):
    //   1. a soft band along its whole line - its row, column or slant - and a glow on it in the list
    //   2. the dashed ring on its first letter (what the Hint button shows)
    //   3. the hand slides along it, from its first letter to its last
    const help = SG.helper('wordsearch', { stage: stage, cues: [nudge, pointTo, together], clear: clearCues });

    let level, n, wordCount, snapDirs;
    let puzzle, done, foundCount, hints;
    let anchor;            // first letter chosen by a tap, waiting for the last letter
    let hinted;            // the word currently being hinted, if any
    let pointerId, downCell, downX, downY;
    let cursor, usingKeys; // keyboard play
    const timers = SG.timers();
    let layoutEl, wrap, board, foot, foundLayer, preview, previewLines, hintRing, statusEl, cellEls, wordEls;
    let cueLayer, overLayer; // the help's band (under the letters) and hand (over them)

    function same(a, b) {
      return a && b && a.r === b.r && a.c === b.c;
    }

    // ----- Rendering -----

    function setLine(line, a, b) {
      line.setAttribute('x1', a.c + 0.5);
      line.setAttribute('y1', a.r + 0.5);
      // A zero-length line draws nothing in some browsers; nudge it so a single cell shows as a dot.
      line.setAttribute('x2', b.c + 0.5 + (same(a, b) ? 0.001 : 0));
      line.setAttribute('y2', b.r + 0.5);
    }

    // A highlighter band: a darker outline with the colour on top.
    function band(edge, fill, edgeWidth, fillWidth) {
      return [
        svg('line', { stroke: edge, 'stroke-width': edgeWidth, 'stroke-linecap': 'round' }),
        svg('line', { stroke: fill, 'stroke-width': fillWidth, 'stroke-linecap': 'round' })
      ];
    }

    function render() {
      stage.textContent = '';

      wordEls = {};
      const list = el('ul', { class: 'ws-words' }, puzzle.placements.map(function (p) {
        wordEls[p.word] = wordChip(p);
        return wordEls[p.word];
      }));

      const info = el('section', { class: 'ws-info', 'aria-label': t('ws.list') }, [
        // The topic as a picture and one word - no label to read first
        el('p', { class: 'ws-topic' }, [el('span', { class: 'ws-topic-icon', 'aria-hidden': 'true', text: puzzle.icon || '' }), el('strong', { text: puzzle.theme })]),
        list
      ]);

      foundLayer = svg('g', {});
      previewLines = band(SELECT_EDGE, SELECT_FILL, 0.86, 0.74);
      preview = svg('g', { class: 'ws-preview' }, previewLines);
      // The hint ring is dashed (a shape cue, not just a colour) with a white halo so it
      // still shows when it lands on top of a highlighted word.
      hintRing = svg('g', { class: 'ws-hint-ring' }, [
        svg('circle', { r: 0.44, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 0.17 }),
        svg('circle', { r: 0.44, fill: 'none', stroke: SELECT_EDGE, 'stroke-width': 0.11, 'stroke-dasharray': '.18 .12' })
      ]);
      preview.style.display = 'none';
      hintRing.style.display = 'none';
      cueLayer = svg('g', { class: 'ws-cues' });
      const marks = svg('svg', { class: 'ws-marks', viewBox: '0 0 ' + n + ' ' + n, 'aria-hidden': 'true' },
        [cueLayer, foundLayer, preview, hintRing]);
      overLayer = svg('svg', { class: 'ws-marks ws-over', viewBox: '0 0 ' + n + ' ' + n, 'aria-hidden': 'true' });

      board = el('div', {
        class: 'ws-board',
        tabindex: '0',
        role: 'application',
        'aria-label': t('ws.grid')
      }, [marks]);
      board.style.setProperty('--n', n);

      cellEls = [];
      puzzle.grid.forEach(function (row) {
        cellEls.push(row.map(function (letter) {
          const cell = el('div', { class: 'ws-cell', 'aria-hidden': 'true', text: letter });
          board.appendChild(cell);
          return cell;
        }));
      });
      board.appendChild(overLayer);

      board.addEventListener('pointerdown', onDown);
      board.addEventListener('pointermove', onMove);
      board.addEventListener('pointerup', onUp);
      board.addEventListener('pointercancel', onCancel);
      board.addEventListener('keydown', onKey);
      // Reaching the grid with the Tab key starts keyboard play; a touch or click does not.
      board.addEventListener('focus', function () { if (pointerId === null) showCursor(true); });
      board.addEventListener('blur', function () { showCursor(false); });

      wrap = el('div', { class: 'ws-board-wrap' }, [board]);

      // The status line always reserves two lines, so a longer message never pushes the Hint button.
      statusEl = el('p', { class: 'status ws-status', role: 'status' });
      const hintBtn = SG.iconButton('btn btn-secondary ws-hint', 'bulb', t('ws.hint'));
      SG.onTap(hintBtn, hint);
      foot = el('section', { class: 'ws-foot' }, [statusEl, hintBtn]);

      layoutEl = el('div', { class: 'ws-layout' }, [info, wrap, foot]);
      stage.appendChild(layoutEl);
      restStatus();
    }

    // Make the grid as big as the screen allows. Readable letters come first; keeping the Hint
    // button on screen comes second (on a small phone it may sit just below the fold).
    function layout() {
      if (!board || done) return;
      const sideBySide = SG.sideBySide();
      const top = wrap.getBoundingClientRect().top + window.pageYOffset;
      // When the hint row sits below the grid, leave room for it: the grid swallows touches
      // (so a word is never interrupted by scrolling), which makes scrolling past it awkward.
      const reserve = sideBySide ? 0 : foot.offsetHeight + 16;
      const border = board.offsetWidth - board.clientWidth;
      const availW = layoutEl.clientWidth - (sideBySide ? SG.sideWidth(layoutEl, foot) : 0) - border;
      const availH = SG.bottom() - top - reserve - 8 - border;
      const size = Math.floor(Math.max(
        Math.min(availW, n * MIN_CELL),
        Math.min(availW, availH, n * MAX_CELL)
      ));
      const cell = size / n;
      board.style.width = size + 'px';
      board.style.height = size + 'px';
      const letter = cell * script.letterScale(cell);
      board.style.setProperty('--letter', letter + 'px');
      fitLetters(cell, letter);
    }

    // A letter wider than its square (Tamil's ஞோ or ணை, with a vowel sign on each side) is drawn a
    // little smaller, so it does not run into the next square - but never below reading size (19px).
    function fitLetters(cell, letter) {
      const room = cell * 0.96;
      const cells = [].concat.apply([], cellEls);
      cells.forEach(function (c) { c.style.fontSize = ''; });
      const range = document.createRange();
      const widths = cells.map(function (c) {
        range.selectNodeContents(c);
        return range.getBoundingClientRect().width;
      });
      cells.forEach(function (c, i) {
        if (widths[i] > room) c.style.fontSize = Math.max(SG.SMALLEST_TEXT, letter * room / widths[i]).toFixed(1) + 'px';
      });
    }

    // What the status line says when nothing has just happened.
    function restStatus() {
      if (hinted && !hinted.found) {
        statusEl.textContent = t('ws.lookFor', hinted.word);
      } else {
        statusEl.textContent = t('ws.found', foundCount, puzzle.placements.length);
      }
    }

    // ----- Choosing letters -----

    function cellAt(e) {
      const rect = board.getBoundingClientRect();
      const cellSize = board.clientWidth / n;
      // Clamping means a finger that drifts just off the edge still counts as the edge letter.
      return {
        r: SG.clamp(Math.floor((e.clientY - rect.top - board.clientTop) / cellSize), 0, n - 1),
        c: SG.clamp(Math.floor((e.clientX - rect.left - board.clientLeft) / cellSize), 0, n - 1)
      };
    }

    // Straight line of cells from `start` towards `target`, snapped to the nearest allowed direction.
    function snapLine(start, target) {
      const dr = target.r - start.r, dc = target.c - start.c;
      if (!dr && !dc) return [start];

      let best = null, bestCos = -Infinity;
      snapDirs.forEach(function (d) {
        const cos = (dr * d[0] + dc * d[1]) / (Math.hypot(dr, dc) * Math.hypot(d[0], d[1]));
        if (cos > bestCos) { bestCos = cos; best = d; }
      });

      const steps = Math.round((dr * best[0] + dc * best[1]) / (best[0] * best[0] + best[1] * best[1]));
      const cells = [start];
      for (let i = 1; i <= steps; i++) {
        const r = start.r + best[0] * i, c = start.c + best[1] * i;
        if (r < 0 || r >= n || c < 0 || c >= n) break;
        cells.push({ r: r, c: c });
      }
      return cells;
    }

    function showPreview(cells) {
      preview.classList.remove('fading');
      preview.style.display = '';
      previewLines.forEach(function (line) { setLine(line, cells[0], cells[cells.length - 1]); });
    }

    function hidePreview() {
      preview.classList.remove('fading');
      preview.style.display = 'none';
    }

    // How far along a hidden word's line a cell sits (0 = first letter), or null if it is off the line.
    function along(p, cell) {
      const dr = cell.r - p.cells[0].r, dc = cell.c - p.cells[0].c;
      if (dr * p.dir[1] - dc * p.dir[0] !== 0) return null;
      return p.dir[0] !== 0 ? dr / p.dir[0] : dc / p.dir[1];
    }

    function gap(a, b) {
      return Math.max(Math.abs(a.r - b.r), Math.abs(a.c - b.c));
    }

    // `cells` is the snapped line; `target` is the letter the player actually ended on.
    function findMatch(cells, target) {
      const a = cells[0], b = cells[cells.length - 1];
      const unfound = puzzle.placements.filter(function (p) { return !p.found; });

      // 1. On the word's own line: either direction counts, and the ends may be one letter out in total.
      if (cells.length > 1) {
        let best = null, bestError = 2;
        unfound.forEach(function (p) {
          const ta = along(p, a), tb = along(p, b);
          if (ta === null || tb === null) return;
          const error = Math.abs(Math.min(ta, tb)) + Math.abs(Math.max(ta, tb) - (p.cells.length - 1));
          if (error < bestError) { bestError = error; best = p; }
        });
        if (best) return best;

        // 2. The filler letters can spell a listed word by chance - accept that too.
        const picked = cells.map(function (cell) { return puzzle.grid[cell.r][cell.c]; });
        const text = key(picked);
        const reversed = key(picked.slice().reverse());
        for (let i = 0; i < unfound.length; i++) {
          if (key(unfound[i].letters) === text || key(unfound[i].letters) === reversed) {
            unfound[i].cells = cells;
            return unfound[i];
          }
        }
      }

      // 3. A sideways slip: each end landed on a letter touching the word's real end.
      //    If two words could be meant, it is not counted (better to ask again than guess wrong).
      let nearest = null, nearestGap = Infinity, tie = false;
      unfound.forEach(function (p) {
        const first = p.cells[0], last = p.cells[p.cells.length - 1];
        [[first, last], [last, first]].forEach(function (ends) {
          const g1 = gap(a, ends[0]), g2 = gap(target, ends[1]);
          if (g1 > 1 || g2 > 1) return;
          if (g1 + g2 < nearestGap) { nearestGap = g1 + g2; nearest = p; tie = false; }
          else if (g1 + g2 === nearestGap && nearest !== p) tie = true;
        });
      });
      return tie ? null : nearest;
    }

    function attempt(start, target) {
      const cells = snapLine(start, target);
      anchor = null;
      const match = findMatch(cells, target);
      if (match) {
        hidePreview();
        markFound(match, start);
      } else {
        // Not a word: the selection simply fades away. No buzzer, no red, no "wrong".
        showPreview(cells);
        preview.classList.add('fading');
        restStatus();
        help.miss();
      }
    }

    // A tap (or Enter key) on one letter.
    function tap(cell) {
      if (!anchor) {
        anchor = cell;
        showPreview([cell]);
        statusEl.textContent = t('ws.first', puzzle.grid[cell.r][cell.c]);
        SG.sound.tap();
        help.busy();
      } else if (same(anchor, cell)) {
        anchor = null;
        hidePreview();
        restStatus();
      } else {
        attempt(anchor, cell);
      }
    }

    function markFound(p, from) {
      p.found = true;
      p.mark = MARKS[foundCount % MARKS.length];
      foundCount++;

      // Draw the highlighter on from the end the player started at.
      let a = p.cells[0], b = p.cells[p.cells.length - 1];
      if (gap(from, b) < gap(from, a)) { const t = a; a = b; b = t; }
      const length = Math.hypot(b.r - a.r, b.c - a.c);
      band(p.mark.edge, p.mark.fill, 0.84, 0.76).forEach(function (line) {
        setLine(line, a, b);
        line.style.strokeDasharray = length + ' ' + length;
        line.style.strokeDashoffset = length;
        foundLayer.appendChild(line);
        line.getBoundingClientRect(); // commit the starting state so the next line animates
        line.style.transition = 'stroke-dashoffset 0.3s ease-out';
        line.style.strokeDashoffset = 0;
      });

      const chip = wordEls[p.word];
      chip.classList.add('found');
      chip.classList.remove('hinting');
      paint(chip, p.mark);
      chip.querySelector('.ws-found-note').textContent = t('ws.foundNote');
      if (hinted === p) {
        hinted = null;
        hintRing.style.display = 'none';
      }

      const left = puzzle.placements.length - foundCount;
      help.progress();
      if (left === 0) {
        done = true;
        help.stop();
        statusEl.textContent = t('ws.foundLast', p.word);
        SG.sound.win();
        timers.later(showWin, WIN_PAUSE_MS);
      } else {
        statusEl.textContent = t('ws.foundWord', p.word, left);
        SG.sound.good(foundCount);
      }
    }

    function showWin() {
      const how = help.stop(); // (how it went: on, the same again, or a step back)
      if (ramp.finished) ramp.finished(how);
      const trophies = el('ul', { class: 'ws-words panel-trophies', 'aria-label': t('ws.trophies') },
        puzzle.placements.map(wordChip));
      const panel = SG.winPanel(t('ws.win', puzzle.placements.length, puzzle.theme), trophies, nextRound, { next: t('ws.next') });
      stage.textContent = '';
      board = null;
      stage.appendChild(panel);
      panel.querySelector('.panel-title').focus();
    }

    // The Hint button: the next step of help, at once - the ring on a word's first letter, and if
    // that is already showing, the hand along the word.
    function hint() {
      if (done) return;
      SG.track.count('hint');
      const p = helpWord();
      if (!p) return;
      help.show(hinted === p && hintRing.style.display !== 'none' ? 3 : 2);
    }

    // ----- Help that comes by itself -----

    function helpWord() {
      if (hinted && !hinted.found) return hinted;
      return puzzle.placements.filter(function (x) { return !x.found; })[0] || null;
    }
    // Clears the band, the glow and the hand. The ring stays until its word is found (or another
    // hint is asked for), as it always has.
    function clearCues() {
      if (!cueLayer) return;
      cueLayer.textContent = '';
      overLayer.textContent = '';
      Object.keys(wordEls).forEach(function (w) { wordEls[w].classList.remove('cue-look'); });
    }
    function nudge() {
      const p = helpWord();
      if (!p) return;
      // the word's whole line, edge to edge of the grid: "it is somewhere along here"
      let a = p.cells[0], b = p.cells[p.cells.length - 1];
      const inside = function (c) { return c.r >= 0 && c.r < n && c.c >= 0 && c.c < n; };
      while (inside({ r: a.r - p.dir[0], c: a.c - p.dir[1] })) a = { r: a.r - p.dir[0], c: a.c - p.dir[1] };
      while (inside({ r: b.r + p.dir[0], c: b.c + p.dir[1] })) b = { r: b.r + p.dir[0], c: b.c + p.dir[1] };
      const line = svg('line', { class: 'ws-cue-band', 'stroke-width': 0.94, 'stroke-linecap': 'round' });
      setLine(line, a, b);
      cueLayer.appendChild(line);
      wordEls[p.word].classList.add('cue-look');
    }
    function pointTo() {
      const p = helpWord();
      if (!p) return;
      if (hinted !== p) hints++;
      if (hinted) wordEls[hinted.word].classList.remove('hinting');
      hinted = p;
      hintRing.setAttribute('transform', 'translate(' + (p.cells[0].c + 0.5) + ' ' + (p.cells[0].r + 0.5) + ')');
      hintRing.style.display = 'none';
      hintRing.getBoundingClientRect(); // restart the three gentle pulses if shown again
      hintRing.style.display = '';
      wordEls[p.word].classList.add('hinting');
      restStatus();
    }
    function together() {
      pointTo();
      const p = hinted;
      if (!p) return;
      const a = p.cells[0], b = p.cells[p.cells.length - 1];
      const SCALE = 0.05; // the hand is about a square and a half tall
      overLayer.appendChild(svg('g', { class: 'demo-run', transform: 'translate(' + (a.c + 0.5) + ' ' + (a.r + 0.5) + ') scale(' + SCALE + ')' }, [
        SG.demoHand(0, 0, 'slide', (b.c - a.c) / SCALE, (b.r - a.r) / SCALE)
      ]));
    }

    // ----- Touch, mouse and pen -----

    function onDown(e) {
      if (done) return;
      // Only one finger plays at a time - a resting palm or second finger is ignored.
      if (pointerId !== null) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      pointerId = e.pointerId;
      help.busy();
      board.focus({ preventScroll: true });
      showCursor(false);
      try { board.setPointerCapture(pointerId); } catch (err) { /* older browsers */ }
      downCell = cellAt(e);
      downX = e.clientX;
      downY = e.clientY;
      showPreview(snapLine(anchor || downCell, downCell));
    }

    function onMove(e) {
      if (done) return;
      if (pointerId === null) {
        // Mouse users get a live preview after clicking the first letter.
        if (anchor && e.pointerType === 'mouse') showPreview(snapLine(anchor, cellAt(e)));
        return;
      }
      if (e.pointerId !== pointerId) return;
      showPreview(snapLine(anchor || downCell, cellAt(e)));
    }

    function onUp(e) {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      if (done) return;
      // A small wobble while tapping is still a tap.
      const wobble = Math.hypot(e.clientX - downX, e.clientY - downY);
      const upCell = wobble < (board.clientWidth / n) * 0.5 ? downCell : cellAt(e);
      if (anchor || same(upCell, downCell)) tap(upCell);
      else attempt(downCell, upCell);
    }

    function onCancel(e) {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      if (anchor) showPreview([anchor]);
      else hidePreview();
    }

    // ----- Keyboard -----

    function showCursor(show) {
      usingKeys = show;
      board.classList.toggle('keys', show);
      cellEls.forEach(function (row) {
        row.forEach(function (cell) { cell.classList.remove('cursor'); });
      });
      if (show) cellEls[cursor.r][cursor.c].classList.add('cursor');
    }

    function onKey(e) {
      if (done) return;
      const moves = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
      if (moves[e.key]) {
        e.preventDefault();
        if (usingKeys) {
          cursor = {
            r: SG.clamp(cursor.r + moves[e.key][0], 0, n - 1),
            c: SG.clamp(cursor.c + moves[e.key][1], 0, n - 1)
          };
        }
        showCursor(true);
        if (anchor) showPreview(snapLine(anchor, cursor));
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (usingKeys) tap(cursor);
        else showCursor(true);
      } else if (e.key === 'Escape' && anchor) {
        anchor = null;
        hidePreview();
        restStatus();
      }
    }

    // ----- Lifecycle -----

    function startRound() {
      timers.clear();
      level = ramp.now();
      // On a narrow phone a 12 x 12 grid would make the letters too small to read, so the grid is
      // capped to what fits at a readable size (and carries a couple fewer words to match).
      // The same goes for height: see below, where the grid steps down until the page fits.
      const fits = stage.clientWidth > 0 ? Math.floor((stage.clientWidth - 6) / MIN_CELL) : level.size;
      n = SG.clamp(fits, MIN_GRID, level.size);
      wordCount = countFor(n);
      // Selections snap to the directions this puzzle uses (either way round).
      snapDirs = [];
      (written ? waysOf(level.ways) : level.dirs).forEach(function (d) {
        [d, [0 - d[0], 0 - d[1]]].forEach(function (dir) {
          const seen = snapDirs.some(function (s) { return s[0] === dir[0] && s[1] === dir[1]; });
          if (!seen) snapDirs.push(dir);
        });
      });
      puzzle = make(n, wordCount);
      done = false;
      foundCount = 0;
      hints = 0;
      anchor = null;
      hinted = null;
      pointerId = null;
      cursor = { r: 0, c: 0 };
      usingKeys = false;
      render();
      layout();
      // Too big for this screen (letters would drop below reading size, or the page would scroll):
      // a smaller grid with fewer words instead. Decided before play starts, never during it.
      while (n > MIN_GRID && stage.closest('#view') && (board.clientWidth / n < MIN_CELL - 0.5 || SG.overflows())) {
        n--;
        wordCount = countFor(n);
        puzzle = make(n, wordCount);
        render();
        layout();
      }
      // The first time the game starts, or a level brings in a new way for words to run (down,
      // slanting): the first words come with the help already showing
      const before = written && ramp.levels[ramp.index() - 1];
      help.start(ramp.index(), written && ramp.fresh() && (!before || level.ways.some(function (w) { return before.ways.indexOf(w) === -1; })));
    }

    // How many words a grid of `size` squares carries: a written level's words that fit it (at
    // most size - 2, so a small phone's grid is never crammed), or the step's number.
    function countFor(size) {
      return written ? levelCount(level, size, script) : Math.min(level.count, size - 2);
    }
    function make(size, count) {
      return written ? buildLevel(level, size, count, script, themes) : buildPuzzle(level, size, count, script, themes);
    }

    function nextRound() {
      if (ramp.finished) ramp.next();
      else ramp.next(hints >= HELP_LIMIT);
      startRound();
    }

    window.addEventListener('resize', layout);
    startRound();

    return {
      resize: layout,
      underWay: function () { return !done && foundCount > 0; },
      destroy: function () {
        timers.clear();
        help.stop();
        window.removeEventListener('resize', layout);
      },
      help: help, // for the playtest
      // for the playtest: jump to the finish screen, or to a step
      finish: function () {
        puzzle.placements.forEach(function (p) { if (!p.found) markFound(p, p.cells[0]); });
        timers.clear();
        showWin();
      },
      step: function (i) {
        ramp.set(i);
        startRound();
      }
    };
  }

  // ---------- The picture for the home tile and How to play ----------

  // The picture's letters, in the language's own script - so a reader of Punjabi or Tamil sees at
  // once that the game is in their letters. English and Hindi have their own; any other language
  // takes the first word of four squares (or three) from its own topics, along the middle row,
  // with squares of its next words around it.
  const PICTURE = {
    en: { rows: [['P', 'S', 'U', 'N'], ['T', 'R', 'E', 'E'], ['L', 'O', 'K', 'A']], word: 4 }, // TREE
    hi: { rows: [['प', 'सू', 'ल', 'न'], ['क', 'म', 'ल', 'टा'], ['ग', 'की', 'र', 'मा']], word: 3 } // कमल
  };
  function pictureLetters() {
    if (PICTURE[SG.lang]) return PICTURE[SG.lang];
    const script = SG.script();
    const themes = SG.language().themes || SG.themes[SG.lang] || SG.themes.en;
    const words = [];
    themes.forEach(function (theme) { theme.words.forEach(function (w) { words.push(script.split(w)); }); });
    const middle = words.filter(function (w) { return w.length === 4; })[0] ||
      words.filter(function (w) { return w.length === 3; })[0] || words[0].slice(0, 4);
    const around = [].concat.apply([], words.filter(function (w) { return w !== middle; }));
    PICTURE[SG.lang] = {
      rows: [around.slice(0, 4), middle.concat(around.slice(8, 12 - middle.length)), around.slice(4, 8)],
      word: middle.length
    };
    return PICTURE[SG.lang];
  }

  // A card of letters with one word highlighted, and a magnifying glass, in the language's own
  // letters. Written right to left (Urdu), the word reads from the right, as it does in the game.
  // `opts.demo`: a hand slides along the highlighted word.
  function illustration(opts) {
    const letters = pictureLetters();
    const word = letters.word;
    const rtl = !!SG.script().rtl;
    const latin = SG.language().script === 'latn';
    const at = function (c) { return 21 + (rtl ? 3 - c : c) * 21; };
    const parts = [
      svg('rect', { x: 5, y: 5, width: 92, height: 76, rx: 13, fill: '#FFFFFF', class: 'stroke-deep', 'stroke-width': 3 }),
      svg('rect', { x: rtl ? 10 + (4 - word) * 21 : 10, y: 32, width: 21 * word + 1, height: 23, rx: 11.5, fill: '#FFD54F', stroke: '#946C00', 'stroke-width': 2 })
    ];
    letters.rows.forEach(function (row, r) {
      row.forEach(function (letter, c) {
        parts.push(svg('text', {
          x: at(c), y: 21 + r * 22.5, 'text-anchor': 'middle', 'dominant-baseline': 'central',
          'font-size': latin ? 16 : 14, 'font-weight': 800, fill: '#1F2A44'
        }, [document.createTextNode(letter)]));
      });
    });
    parts.push(svg('circle', { cx: 94, cy: 71, r: 13, fill: '#FFFFFF', 'fill-opacity': 0.55, class: 'stroke-deep', 'stroke-width': 4.5 }));
    parts.push(svg('path', { d: 'M103.5 80.5L112 89', class: 'stroke-deep', 'stroke-width': 7, 'stroke-linecap': 'round' }));
    if (opts && opts.demo) parts.push(SG.demoHand(at(0), 43.5, 'slide', (rtl ? -21 : 21) * (word - 1), 0));
    return svg('svg', { class: 'illus', viewBox: '0 0 120 90', 'aria-hidden': 'true' }, parts);
  }

  SG.registerGame({
    key: 'wordsearch',
    text: 'ws',
    mount: mount,
    illustration: illustration
  });

  // The playtest uses these to solve puzzles and to build hundreds of them.
  SG.wordsearch = {
    mount: mount,
    steps: STEPS,
    split: function (text) { return SG.script().split(text); },
    minWord: MIN_WORD,
    minGrid: MIN_GRID,
    ways: WAYS,
    // a written level's puzzle in a grid of n squares, in the language in use (tests/check-levels.mjs,
    // tests/level-sheet.mjs)
    buildLevel: function (level, n) {
      const script = SG.script();
      const themes = SG.language().themes || SG.themes[SG.lang] || SG.themes.en;
      return buildLevel(level, n, levelCount(level, n, script), script, themes);
    },
    levelCount: function (level, n) { return levelCount(level, n, SG.script()); }
  };
})(window.SG);
