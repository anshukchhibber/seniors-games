// Harmonium: big keys marked with the sargam, each with its own colour and a warm reed sound.
// Play along with songs they know, the shortest first: the words run along the top, the syllable
// being sung is lit, and a hand points at its key. Or play freely, any time.
//
// Playing an instrument works each finger in turn. Nothing is ever wrong: another key simply plays
// its own note, and the lit key waits. A key sounds the moment the finger lands (music cannot wait
// for the finger to lift) and holds its note for as long as it is pressed.
(function (SG) {
  'use strict';

  const el = SG.el;
  const svg = SG.svg;
  const INK = '#1F2A44';

  // The seven notes, each with its colour (a rainbow, so a key can be found by colour as well as
  // by name), and its distance in semitones above Sa. Komal notes are a semitone lower; tivra Ma a
  // semitone higher.
  const NOTES = {
    S: { hi: 'सा', en: 'Sa', step: 0, color: '#E53935' },
    R: { hi: 'रे', en: 'Re', step: 2, color: '#FB8C00' },
    G: { hi: 'ग', en: 'Ga', step: 4, color: '#FDD835' },
    M: { hi: 'म', en: 'Ma', step: 5, color: '#7CB342' },
    P: { hi: 'प', en: 'Pa', step: 7, color: '#26A69A' },
    D: { hi: 'ध', en: 'Dha', step: 9, color: '#1E88E5' },
    N: { hi: 'नि', en: 'Ni', step: 11, color: '#8E24AA' }
  };
  const SA = 261.63; // Sa is middle C

  // A note as written: S R G M P D N; lower case for komal (r g d n); M# for tivra Ma; a dot in
  // front for the low octave (.D) and an apostrophe after for the high one (S').
  function note(code) {
    const low = code.charAt(0) === '.';
    const high = /'$/.test(code);
    const c = code.replace(/^\./, '').replace(/'$/, '');
    const letter = c.charAt(0).toUpperCase();
    const komal = c.charAt(0) !== letter;
    const tivra = c.indexOf('#') > 0;
    const octave = low ? -1 : high ? 1 : 0;
    const semis = NOTES[letter].step - (komal ? 1 : 0) + (tivra ? 1 : 0) + 12 * octave;
    return { code: code, letter: letter, komal: komal, tivra: tivra, octave: octave, semis: semis, freq: SA * Math.pow(2, semis / 12) };
  }

  // Songs, one line of words per entry. Each part is [notes, syllable in Hindi, syllable in roman
  // letters]. Notes: one or more joined by +, each with :beats if longer than one beat.
  // The notes were checked against several published harmonium notations; the note lengths are
  // approximate (none of the notations give the rhythm).
  //
  // The sargam warm-ups come first (js/levels/harmonium.js): their "words" are the notes' own names
  // ('='), shown in the reader's script. Known in every home where music is sung, and right by
  // their very nature - the songs' notes need someone who plays to check them.
  const SONGS = {
    scale3: { sargam: true, lines: [
      [['S', '=', 'Sa'], ['R', '=', 'Re'], ['G:2', '=', 'Ga']],
      [['G', '=', 'Ga'], ['R', '=', 'Re'], ['S:2', '=', 'Sa']]
    ] },
    scale5: { sargam: true, lines: [
      [['S', '=', 'Sa'], ['R', '=', 'Re'], ['G', '=', 'Ga'], ['M', '=', 'Ma'], ['P:2', '=', 'Pa']],
      [['P', '=', 'Pa'], ['M', '=', 'Ma'], ['G', '=', 'Ga'], ['R', '=', 'Re'], ['S:2', '=', 'Sa']]
    ] },
    scale8: { sargam: true, lines: [
      [['S', '=', 'Sa'], ['R', '=', 'Re'], ['G', '=', 'Ga'], ['M', '=', 'Ma'], ['P', '=', 'Pa'], ['D', '=', 'Dha'], ['N', '=', 'Ni'], ["S':2", '=', 'Sa']],
      [["S'", '=', 'Sa'], ['N', '=', 'Ni'], ['D', '=', 'Dha'], ['P', '=', 'Pa'], ['M', '=', 'Ma'], ['G', '=', 'Ga'], ['R', '=', 'Re'], ['S:2', '=', 'Sa']]
    ] },
    birthday: {
      lines: [
        [['.P', 'है', 'Hap'], ['.P', 'प्पी', 'py'], ['.D:2', 'बर्थ', 'birth'], ['.P:2', 'डे', 'day'], ['S:2', 'टू', 'to'], ['.N:4', 'यू', 'you']],
        [['.P', 'है', 'Hap'], ['.P', 'प्पी', 'py'], ['.D:2', 'बर्थ', 'birth'], ['.P:2', 'डे', 'day'], ['R:2', 'टू', 'to'], ['S:4', 'यू', 'you']],
        [['.P', 'है', 'Hap'], ['.P', 'प्पी', 'py'], ['P:2', 'बर्थ', 'birth'], ['G:2', 'डे', 'day'], ['S:2', 'डियर', 'dear'], ['.N+.D:4', 'फ्रेंड', 'friend']],
        [['M', 'है', 'Hap'], ['M', 'प्पी', 'py'], ['G:2', 'बर्थ', 'birth'], ['S:2', 'डे', 'day'], ['R:2', 'टू', 'to'], ['S:4', 'यू', 'you']]
      ]
    },
    aarti: {
      lines: [
        [['S:2', 'ॐ', 'Om'], ['S:2', 'जय', 'Jai'], ['S', 'ज', 'Ja'], ['S', 'ग', 'ga'], ['S:2', 'दी', 'dee'], ['.N', 'श', 'sha'], ['S', 'ह', 'Ha'], ['R:4', 'रे', 're']],
        [['R', 'स्वा', 'Swaa'], ['G', 'मी', 'mi'], ['M:2', 'जय', 'Jai'], ['P', 'ज', 'Ja'], ['P', 'ग', 'ga'], ['D+P', 'दी', 'dee'], ['M', 'श', 'sha'], ['G+M', 'ह', 'Ha'], ['G+R:4', 'रे', 're']],
        [['R', 'भ', 'Bha'], ['G', 'क्त', 'kta'], ['R', 'ज', 'ja'], ['G+M:2', 'नों', 'non'], ['M+G', 'के', 'ke'], ['R+G', 'सं', 'san'], ['R+S:3', 'कट', 'kat']],
        [['.N+S', 'क्षण', 'Kshan'], ['R:2', 'में', 'mein'], ['G+R+S', 'दूर', 'door'], ['.N+S', 'क', 'ka'], ['.N+.D:4', 'रे', 're']],
        [['R:2', 'ॐ', 'Om'], ['R:2', 'जय', 'Jai'], ['R', 'ज', 'Ja'], ['R', 'ग', 'ga'], ['G+R', 'दी', 'dee'], ['S', 'श', 'sha'], ['.N', 'ह', 'Ha'], ['S:4', 'रे', 're']]
      ]
    },
    raghupati: {
      lines: [
        [['S', 'र', 'Ra'], ['S', 'घु', 'ghu'], ['S', 'प', 'pa'], ['S', 'ति', 'ti'], ['S:2', 'रा', 'Raa'], ['.n', 'घ', 'gha'], ['.D', 'व', 'va'], ['.n:2', 'रा', 'Raa'], ['R:2', 'जा', 'ja'], ['R+M+G+M:2', 'राम', 'Ram']],
        [['R', 'प', 'pa'], ['g', 'ति', 'ti'], ['R', 'त', 'ta'], ['S:2', 'पा', 'paa'], ['.n', 'व', 'va'], ['.D', 'न', 'na'], ['.n:2', 'सी', 'See'], ['g', 'ता', 'ta'], ['R', 'रा', 'Raa'], ['S:4', 'म्', 'm']],
        [['G:2', 'सी', 'See'], ['G:2', 'ता', 'ta'], ['G+R+S:2', 'राम', 'Ram'], ['M:2', 'सी', 'See'], ['M+G', 'ता', 'ta'], ['M:4', 'राम', 'Ram']],
        [['R:2', 'भज', 'Bhaj'], ['M:2', 'प्या', 'pyaa'], ['P:2', 'रे', 're'], ['d+P', 'तू', 'tu'], ['M', 'सी', 'See'], ['g', 'ता', 'ta'], ['R+g', 'रा', 'Raa'], ['R+S:3', 'म्', 'm']]
      ]
    }
  };

  const FREE_KEYS = ['S', 'R', 'G', 'M', 'P', 'D', 'N', "S'"];
  // Which songs each language plays, and in what order, is in js/levels/harmonium.js.

  const BEAT_MS = 430;       // the pace of "Listen"
  const TAP_NOTE_MS = 380;   // how long a note sounds for a key pressed by keyboard
  const NEXT_LINE_MS = 700;
  const WIN_PAUSE_MS = 2200;
  const GAP = 10;
  const MIN_KEY_H = 56;      // px. A key is never shorter than this, however small the screen.

  // A song as the player meets it: lines of notes, each note with the syllable it starts (or ''
  // when it carries on the syllable before), and the keys it needs, low to high.
  function prepare(songKey) {
    const lines = SONGS[songKey].lines.map(function (line) {
      const out = [];
      line.forEach(function (part) {
        part[0].split('+').forEach(function (token, i) {
          const bits = token.split(':');
          out.push({ note: note(bits[0]), beats: bits[1] ? +bits[1] : 1, hi: i ? '' : part[1], en: i ? '' : part[2] });
        });
      });
      return out;
    });
    const seen = {};
    const keys = [];
    lines.forEach(function (line) {
      line.forEach(function (n) {
        if (seen[n.note.code]) return;
        seen[n.note.code] = true;
        keys.push(n.note);
      });
    });
    keys.sort(function (a, b) { return a.semis - b.semis; });
    return { lines: lines, keys: keys };
  }

  // The sargam and the songs' words in the reader's own script: as Hindi writes them for a language
  // written like Hindi; otherwise from its language file (js/lang/*.js), or else in roman letters.
  function deva() {
    return SG.language().script === 'deva';
  }

  function keyName(n) {
    const notes = SG.language().notes;
    return deva() ? NOTES[n.letter].hi : (notes && notes[n.letter]) || NOTES[n.letter].en;
  }

  function syllable(n) {
    if (n.hi === '=') return keyName(n.note); // (a warm-up: the note's own name)
    const lyrics = SG.language().lyrics;
    return deva() ? n.hi : (n.hi && lyrics && lyrics[n.hi]) || n.en;
  }

  // A song's name; a warm-up's is its notes, in the reader's script: "Sa Re Ga"
  function title(key) {
    if (!SONGS[key].sargam) return SG.t('hm.song.' + key);
    return SONGS[key].lines[0].map(function (part) { return keyName(note(part[0].split(':')[0])); }).join(' ');
  }

  // The name as it is said: "low Dha", "komal Ga"... (for screen readers)
  function keyLabel(n) {
    const t = SG.t;
    return [n.octave < 0 ? t('hm.low') : '', n.octave > 0 ? t('hm.high') : '', n.komal ? t('hm.komal') : '', n.tivra ? t('hm.tivra') : '', keyName(n)]
      .filter(Boolean).join(' ');
  }

  function mount(stage) {
    const t = SG.t;
    const timers = SG.timers();
    const ramp = SG.levels('harmonium', { cycle: true });
    // Help that comes by itself when someone is stuck (js/help.js). The key to press always has
    // the hand on it, so the help starts from there:
    //   1. the hand bobs again, and the status line says what to do
    //   2. a dashed ring round the key
    //   3. the key sounds its note, once - this is the one
    const help = SG.helper('harmonium', { stage: stage, cues: [nudge, pointTo, together], clear: clearCues });

    let free, song, keys, songName, pendingNext;
    let line, pos, done, listening;
    let layoutEl, board, keyEls, stripEl, statusEl, listenBtn;

    function render() {
      stage.textContent = '';
      statusEl = el('p', { class: 'status hm-status', role: 'status' });
      // The words of the line being played: the syllable to play now is lit
      stripEl = el('div', { class: 'hm-strip', 'aria-hidden': 'true' });

      keyEls = keys.map(function (n, i) {
        const key = el('button', {
          class: 'hm-key pressable' + (n.octave < 0 ? ' hm-low' : '') + (n.octave > 0 ? ' hm-high' : '') + (n.komal ? ' hm-komal' : '') + (n.tivra ? ' hm-tivra' : ''),
          type: 'button',
          'aria-label': keyLabel(n)
        }, [
          svg('svg', { class: 'hm-point', viewBox: '-8 -2 28 38', 'aria-hidden': 'true' }, [SG.handShape()]),
          el('span', { class: 'hm-cap', 'aria-hidden': 'true' }),
          el('span', { class: 'hm-name', 'aria-hidden': 'true', text: keyName(n) })
        ]);
        key.style.setProperty('--key', NOTES[n.letter].color);
        bindKey(key, i);
        return key;
      });
      board = el('div', { class: 'hm-board', role: 'group', 'aria-label': t('hm.board') }, keyEls);

      const parts = [statusEl];
      if (song) parts.push(stripEl);
      parts.push(el('div', { class: 'hm-board-wrap' }, [board]));
      // Below the keys: Listen and Play Freely for a song; Play a Song when playing freely
      const foot = [];
      if (song) {
        listenBtn = SG.iconButton('btn btn-secondary hm-listen', 'sound', t('hm.listen'));
        SG.onTap(listenBtn, listen);
        foot.push(listenBtn);
      }
      const swap = song
        ? SG.iconButton('btn btn-secondary hm-to-free', 'music', t('hm.playFree'))
        : SG.iconButton('btn btn-secondary hm-to-song', 'play', t('hm.playSong'));
      SG.onTap(swap, song ? playFree : playSong);
      foot.push(swap);
      parts.push(el('div', { class: 'hm-foot' }, foot));
      layoutEl = el('div', { class: 'hm-layout' + (song ? '' : ' hm-free') }, parts);
      stage.appendChild(layoutEl);
    }

    // A key sounds while it is held. Only the finger that pressed it can stop it.
    function bindKey(key, i) {
      const held = {};
      key.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        e.preventDefault();
        try { key.setPointerCapture(e.pointerId); } catch (err) { /* older browsers */ }
        held[e.pointerId] = SG.sound.reed(keys[i].freq);
        key.classList.add('sounding');
        played(i);
      });
      function up(e) {
        if (!held[e.pointerId]) return;
        held[e.pointerId]();
        delete held[e.pointerId];
        if (!Object.keys(held).length) key.classList.remove('sounding');
      }
      key.addEventListener('pointerup', up);
      key.addEventListener('pointercancel', up);
      // Keyboard, switch access and screen readers: a short note
      key.addEventListener('click', function (e) {
        if (e.detail !== 0) return; // a real press already played on pointerdown
        const release = SG.sound.reed(keys[i].freq);
        key.classList.add('sounding');
        timers.later(function () { release(); key.classList.remove('sounding'); }, TAP_NOTE_MS);
        played(i);
      });
    }

    // Big keys: all in one row when each can be at least 64px wide, otherwise two rows.
    function layout() {
      if (!board) return;
      const wrap = board.parentNode;
      const foot = layoutEl.querySelector('.hm-foot');
      const count = keys.length;
      const availW = wrap.clientWidth;
      const across = function (n) { return (availW - GAP * (n - 1)) / n; }; // a key's width, n to a row
      let cols = across(count) >= 64 ? count : Math.ceil(count / 2);
      // How tall each key can be in `rows` rows, with everything else on the screen as it is
      function room(rows) {
        const top = wrap.getBoundingClientRect().top;
        const cs = getComputedStyle(board);
        const handRoom = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom); // the pointing hand and the raised edge
        // Listen sits below the keys, or beside the words on a short, wide screen (see style.css)
        const footBelow = foot && foot.getBoundingClientRect().top >= top;
        const availH = SG.bottom() - top - handRoom - (footBelow ? foot.offsetHeight + 14 : 0) - 10;
        return (availH - GAP * (rows - 1)) / rows;
      }
      // Listen and Play Freely share one row. Where their names are too long for that (Tamil, on a
      // narrow phone), Listen shows just its picture (its name is still read out).
      if (listenBtn && foot) {
        const words = listenBtn.querySelector('.btn-text');
        words.classList.remove('is-tucked');
        listenBtn.style.flex = '';
        if (foot.lastChild.offsetTop > foot.firstChild.offsetTop + 4) {
          words.classList.add('is-tucked');
          listenBtn.style.flex = '0 0 64px'; // just big enough for its picture: the rest is Play Freely's
        }
      }
      layoutEl.classList.remove('hm-tight');
      // No height for two rows (a phone held sideways): one row of narrower keys instead
      if (cols < count && room(2) < MIN_KEY_H && across(count) >= 44) cols = count;
      const rows = Math.ceil(count / cols);
      // A very small screen: one line of status and a smaller hand, rather than keys too short to press
      if (room(rows) < MIN_KEY_H) layoutEl.classList.add('hm-tight');
      const w = Math.floor(Math.min(across(cols), 130));
      const h = Math.floor(SG.clamp(room(rows), MIN_KEY_H, w * 2.6));
      board.style.setProperty('--cols', cols);
      board.style.setProperty('--key-w', w + 'px');
      board.style.setProperty('--key-h', h + 'px');
    }

    function current() {
      return song.lines[line][pos];
    }

    function keyIndex(n) {
      return keys.findIndex(function (k) { return k.code === n.note.code; });
    }

    function drawStrip() {
      stripEl.textContent = '';
      song.lines[line].forEach(function (n, i) {
        const word = syllable(n);
        const chip = el('span', { class: 'hm-chip' + (word ? '' : ' hm-held') + (i < pos ? ' done' : '') + (i === pos && !done ? ' next' : ''), text: word || '–' });
        chip.style.setProperty('--key', NOTES[n.note.letter].color);
        stripEl.appendChild(chip);
      });
    }

    // ----- Help that comes by itself -----

    function nextKey() {
      return song && !done && !listening ? keyEls[keyIndex(current())] : null;
    }
    function clearCues() {
      if (keyEls) keyEls.forEach(function (k) { k.classList.remove('cue-ring'); });
    }
    function nudge() {
      if (!nextKey()) return;
      showNext(); // (the hand's bobs again)
      statusEl.textContent = t('hm.other');
    }
    function pointTo() {
      const k = nextKey();
      if (k) k.classList.add('cue-ring');
    }
    function together() {
      const k = nextKey();
      if (!k) return;
      k.classList.add('cue-ring');
      const n = current().note;
      const release = SG.sound.reed(n.freq);
      k.classList.add('sounding');
      timers.later(function () { release(); k.classList.remove('sounding'); }, TAP_NOTE_MS * 2);
    }

    function showNext() {
      keyEls.forEach(function (k) { k.classList.remove('hm-next'); });
      if (done) return;
      const k = keyEls[keyIndex(current())];
      k.getBoundingClientRect(); // restart the pointing hand's three bobs
      k.classList.add('hm-next');
    }

    function played(i) {
      if (!song) {
        statusEl.textContent = keyName(keys[i]);
        return;
      }
      if (done || listening) return;
      if (i !== keyIndex(current())) {
        // Not the lit key: it simply plays its note, and the lit key waits
        statusEl.textContent = t('hm.other');
        SG.track.count('miss');
        help.miss();
        return;
      }
      pos++;
      help.progress();
      if (pos < song.lines[line].length) {
        statusEl.textContent = t('hm.follow');
        drawStrip();
        showNext();
        return;
      }
      // The end of a line
      drawStrip();
      keyEls.forEach(function (k) { k.classList.remove('hm-next'); });
      if (line === song.lines.length - 1) {
        done = true;
        statusEl.textContent = t('hm.last');
        timers.later(function () { SG.sound.win(); }, 500);
        timers.later(showWin, WIN_PAUSE_MS);
        return;
      }
      statusEl.textContent = t('hm.lineDone', line + 2, song.lines.length);
      listening = true; // a moment's pause before the next line, so a quick extra tap is not taken as its first note
      timers.later(function () {
        listening = false;
        line++;
        pos = 0;
        drawStrip();
        showNext();
        statusEl.textContent = t('hm.follow');
      }, NEXT_LINE_MS);
    }

    // Plays the line being learned, with its rhythm; each key lights as it sounds.
    // Only ever started by pressing "Listen".
    function listen() {
      if (done || listening) return;
      help.reset(); // (listening is what the help would have asked for)
      listening = true;
      statusEl.textContent = t('hm.listening');
      let at = 250;
      song.lines[line].forEach(function (n) {
        const ms = n.beats * BEAT_MS;
        timers.later(function () {
          const release = SG.sound.reed(n.note.freq);
          const k = keyEls[keyIndex(n)];
          k.classList.add('sounding');
          timers.later(function () { release(); k.classList.remove('sounding'); }, ms * 0.85);
        }, at);
        at += ms;
      });
      timers.later(function () {
        listening = false;
        statusEl.textContent = t('hm.yourTurn');
      }, at + 150);
    }

    function showWin() {
      ramp.finished(help.stop()); // (how it went: on, the same again, or a step back)
      const panel = SG.winPanel(t('hm.win', songName), null, nextRound, {
        next: t('hm.next'),
        other: { text: t('hm.playFree'), icon: 'music', onTap: playFree }
      });
      stage.textContent = '';
      board = null;
      stage.appendChild(panel);
      panel.querySelector('.panel-title').focus();
    }

    function startRound() {
      timers.clear();
      song = free ? null : prepare(ramp.now().song);
      keys = song ? song.keys : FREE_KEYS.map(note);
      songName = song ? title(ramp.now().song) : '';
      line = 0;
      pos = 0;
      done = false;
      listening = false;
      render();
      if (song) {
        drawStrip();
        showNext();
        statusEl.textContent = t('hm.start', songName);
      } else {
        statusEl.textContent = t('hm.free');
      }
      layout();
      // A very small screen has room for one line of words: just what to do (the song's own words
      // are right below), rather than its name and an instruction cut off half way
      if (song && layoutEl.classList.contains('hm-tight')) statusEl.textContent = t('hm.other');
      // Help only while learning a song (playing freely is free). The very first time, the first
      // notes come with the help already showing.
      if (song) help.start(ramp.index(), ramp.fresh() && ramp.index() === 0);
      else help.stop();
    }

    // The next song along
    function nextRound() {
      free = false;
      ramp.next();
      startRound();
    }

    // Any key, any time. "Play a Song" then carries on with the songs where they were left.
    function playFree() {
      if (done) pendingNext = true; // that song was finished: the next one is waiting
      free = true;
      SG.track.gameStart('harmonium', 'free');
      startRound();
    }

    function playSong() {
      free = false;
      if (pendingNext) ramp.next();
      else SG.track.round(ramp.index() + 1);
      pendingNext = false;
      startRound();
    }

    window.addEventListener('resize', layout);
    free = false;
    pendingNext = false;
    startRound();

    return {
      resize: layout,
      underWay: function () { return !!song && !done && (line > 0 || pos > 0); },
      destroy: function () {
        timers.clear();
        help.stop();
        window.removeEventListener('resize', layout);
      },
      help: help, // for the playtest
      // for the playtest: jump to the finish screen, or to a song
      finish: function () {
        timers.clear();
        showWin();
      },
      step: function (i) {
        free = false;
        ramp.set(i);
        startRound();
      }
    };
  }

  // A harmonium: a wooden box, bellows behind, a row of keys with coloured tops.
  // `opts.demo`: a hand presses a key.
  function illustration(opts) {
    const parts = [
      // bellows
      svg('path', { d: 'M18 8H102L96 30H24Z', fill: '#E8D5BE', stroke: INK, 'stroke-width': 2, 'stroke-linejoin': 'round' }),
      svg('path', { d: 'M22 15H98M24 22H96', stroke: '#B08B65', 'stroke-width': 2 }),
      // wooden box
      svg('rect', { x: 8, y: 30, width: 104, height: 54, rx: 7, class: 'fill-accent', stroke: INK, 'stroke-width': 2.5 }),
      svg('rect', { x: 14, y: 36, width: 92, height: 42, rx: 4, fill: '#FFFFFF', stroke: INK, 'stroke-width': 2 })
    ];
    FREE_KEYS.forEach(function (code, i) {
      const x = 16 + i * 11.2;
      parts.push(svg('rect', { x: x, y: 38, width: 10, height: 38, rx: 2, fill: '#FFFFFF', stroke: INK, 'stroke-width': 1.3 }));
      parts.push(svg('rect', { x: x, y: 38, width: 10, height: 10, rx: 2, fill: NOTES[note(code).letter].color, stroke: INK, 'stroke-width': 1.3 }));
    });
    if (opts && opts.demo) parts.push(SG.demoHand(65, 62, 'tap'));
    return svg('svg', { class: 'illus', viewBox: '0 0 120 90', 'aria-hidden': 'true' }, parts);
  }

  SG.registerGame({
    key: 'harmonium',
    text: 'hm',
    mount: mount,
    illustration: illustration
  });

  SG.harmonium = { prepare: prepare, note: note, title: title, songs: SONGS }; // for the playtest and tests/check-levels.mjs
})(window.SG);
