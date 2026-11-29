// Screens and navigation.
//   #/                     home: one big tile per game
//   #/settings             sound and playing hand
//   #/language             every language, each in its own script
//   #/levels               for the family: the level each game has got to, a step easier or harder
//   #/wordsearch           play. There are no levels to choose: every game starts easy and grows,
//                          round by round. The very first time, a "How to play" page with one Start
//                          button comes first.
//   #/wordsearch/howto     how to play: the same page as the first time, with a Back button
// Every screen fits the screen exactly: nothing ever scrolls (see fitScreen below).
// Using the address hash means the browser / tablet Back button always
// goes to the previous screen instead of leaving the app.
(function (SG) {
  'use strict';

  const el = SG.el;
  const t = SG.t;
  const link = SG.link;
  const view = document.getElementById('view');

  function gameByKey(key) {
    return SG.games.filter(function (game) { return game.key === key; })[0];
  }

  // The game being played, if any: { key, hash, game, top, stage, page }.
  // While How to play is open over it, the game is only hidden, never thrown away, so Back
  // brings back exactly the same game.
  let current = null;

  // Games whose Start button has been pressed in this visit (in case the tablet cannot store it).
  const seenNow = {};
  function seen(key) {
    return !!seenNow[key] || SG.store.get('seen.' + key, '') === '1';
  }

  // ---------- Shared pieces ----------

  // Top bar: Home is always top-left, the title in the middle, one optional action top-right.
  function bar(title, action) {
    return el('header', { class: 'bar' }, [
      link({ class: 'btn btn-secondary bar-home', href: '#/' }, [SG.icon('home'), t('home')]),
      el('h1', { class: 'bar-title', tabindex: '-1', text: title }),
      action || el('span')
    ]);
  }

  // A pair of buttons where exactly one is chosen. The chosen one is filled in AND ticked,
  // so the state never depends on colour alone. Both keep room for the tick, so nothing moves.
  function chooser(label, options, value, onChange) {
    const buttons = options.map(function (option) {
      const button = el('button', { class: 'btn', type: 'button' }, [SG.icon('check'), option.text]);
      button.addEventListener('click', function () {
        show(option.value);
        onChange(option.value);
      });
      return button;
    });
    function show(chosen) {
      buttons.forEach(function (button, i) {
        const on = options[i].value === chosen;
        button.classList.toggle('btn-secondary', !on);
        button.setAttribute('aria-pressed', String(on));
      });
    }
    show(value);
    return el('div', { class: 'chooser', role: 'group', 'aria-label': label }, [
      el('span', { class: 'chooser-label', text: label }),
      el('div', { class: 'chooser-options' }, buttons)
    ]);
  }

  // The game's picture with a drawn hand acting out the move. It plays twice when the page opens,
  // and again whenever the picture is tapped.
  function demo(game, className) {
    const picture = game.illustration({ demo: true });
    // Where the hand reaches below the picture, the picture's frame grows to hold it - so it can
    // never lie over the words underneath.
    const hand = picture.querySelector('.demo');
    if (hand) {
      const y = parseFloat((/translate\(\S+ (\S+)\)/.exec(hand.getAttribute('transform')) || [])[1]) || 0;
      const dy = parseFloat(hand.firstChild.style.getPropertyValue('--dy')) || 0;
      // (and while it moves in: a tapping hand comes in from 8 below its place, a sliding one
      // from 6 below - see demo-tap and demo-slide in style.css)
      const enters = hand.firstChild.classList.contains('demo-tap') ? 8 : 6;
      const bottom = Math.ceil(y + Math.max(0, dy, enters) + 34);
      if (bottom > 90) picture.setAttribute('viewBox', '0 0 120 ' + bottom);
    }
    const box = el('div', { class: className + ' demo-run', 'aria-hidden': 'true' }, [picture]);
    SG.onTap(box, function () {
      box.classList.remove('demo-run');
      box.getBoundingClientRect(); // start the animation again from the beginning
      box.classList.add('demo-run');
    });
    return box;
  }

  // ---------- Screens ----------

  function renderHome() {
    document.title = t('appName');

    // The whole tile is the button: the game's picture and its name, nothing else to read.
    const tiles = SG.games.map(function (game) {
      return link({ class: 'tile', href: '#/' + game.key, 'data-game': game.key }, [el('span', { class: 'tile-inner' }, [
        el('span', { class: 'tile-art', 'aria-hidden': 'true' }, [game.illustration()]),
        el('h2', { class: 'tile-title', text: t(game.text + '.title') })
      ])]);
    });

    // The language in use, by its own name: one tap opens the page of every language
    const here = SG.language();
    const language = link({ class: 'btn btn-secondary home-language', href: '#/language', 'aria-label': t('language') + ': ' + here.name }, [
      SG.icon('globe'), el('span', { class: 'btn-text', lang: here.code, text: here.name })
    ]);

    view.appendChild(el('div', { class: 'home', 'data-fit': '3' }, [
      el('header', { class: 'home-head' }, [
        el('div', { class: 'home-brand' }, [SG.sun(), el('h1', { class: 'home-title', tabindex: '-1', text: t('appName') })]),
        link({ class: 'btn btn-secondary home-settings', href: '#/settings' }, [SG.icon('settings'), el('span', { class: 'btn-text', text: t('settings') })])
      ]),
      // data-grid: laid out by fitScreen to suit the screen's shape (3 x 2, 2 x 3...)
      el('div', { class: 'tiles', 'data-grid': '1.15', 'data-min-width': '150' }, tiles),
      el('footer', { class: 'home-foot' }, [language])
    ]));
  }

  function renderSettings() {
    document.title = t('settings') + ' – ' + t('appName');

    const sound = chooser(t('sound'), [{ value: 'on', text: t('on') }, { value: 'off', text: t('off') }],
      SG.sound.isOn() ? 'on' : 'off',
      function (value) {
        if ((value === 'on') !== SG.sound.isOn()) SG.sound.toggle();
        SG.track.event('settings', { what: 'sound', value: value });
      });

    // Puts the word list and buttons on the same side as the playing hand,
    // so nobody has to reach across the game (and brush it) to press Hint.
    const hand = chooser(t('hand'), [{ value: 'left', text: t('left') }, { value: 'right', text: t('right') }],
      SG.store.get('hand', 'right'),
      function (value) {
        SG.store.set('hand', value);
        applyHand();
        SG.track.event('settings', { what: 'hand', value: value });
      });

    // Top-right, where a game keeps How to play: the family's page of each game's level (on a
    // narrow phone just its picture, like How to play)
    const levels = gamesWithLevels().length ? link({ class: 'btn btn-secondary bar-help settings-levels', href: '#/levels' },
      [SG.icon('steps'), el('span', { class: 'btn-text bar-help-text', text: t('levels') })]) : null;
    view.appendChild(el('div', { class: 'screen', 'data-fit': '2' }, [
      bar(t('settings'), levels),
      el('div', { class: 'settings' }, [sound, hand, el('p', { class: 'settings-note', text: t('settings.privacy') })])
    ]));
  }

  function gamesWithLevels() {
    return SG.games.filter(function (game) { return SG.levelsOf(game.key); });
  }

  // For the family (from Settings): each game that has levels, the level this tablet has got to,
  // and a step easier or harder. Players never see this: a game just opens where it was left.
  function renderLevels() {
    document.title = t('levels') + ' – ' + t('appName');
    const rows = gamesWithLevels().map(function (game) {
      const title = t(game.text + '.title');
      const total = SG.levelsOf(game.key).length;
      const where = el('p', { class: 'lv-where', 'aria-live': 'polite' });
      const easier = SG.iconButton('btn btn-secondary lv-easier', 'minus', t('easier'));
      const harder = SG.iconButton('btn btn-secondary lv-harder', 'plus', t('harder'));
      function show() {
        const at = SG.levelAt(game.key);
        where.textContent = t('levelOf', at + 1, total);
        // at either end, its button is not there (but keeps its place, so nothing moves)
        easier.classList.toggle('lv-off', at === 0);
        harder.classList.toggle('lv-off', at === total - 1);
      }
      function move(by) {
        SG.setLevel(game.key, SG.levelAt(game.key) + by);
        show();
        SG.track.event('settings', { what: 'level', value: game.key + ' ' + (SG.levelAt(game.key) + 1) });
      }
      SG.onTap(easier, function () { move(-1); });
      SG.onTap(harder, function () { move(1); });
      show();
      return el('div', { class: 'lv-row', role: 'group', 'aria-label': title }, [
        el('span', { class: 'lv-art', 'aria-hidden': 'true' }, [game.illustration()]),
        el('div', { class: 'lv-words' }, [el('h2', { class: 'lv-name', text: title }), where]),
        el('div', { class: 'lv-buttons' }, [easier, harder])
      ]);
    });
    view.appendChild(el('div', { class: 'screen', 'data-fit': '1' }, [
      bar(t('levels')),
      el('div', { class: 'levels' }, rows)
    ]));
  }

  // Every language the app speaks, each written in its own script (with its English name under it),
  // so its readers can find it whatever is showing now. One tap: the whole app is in it.
  function renderLanguage() {
    document.title = t('language') + ' – ' + t('appName');
    const buttons = SG.languages.map(function (pack) {
      const on = pack.code === SG.lang;
      const words = [el('span', { class: 'lang-own', lang: pack.code, dir: 'auto', text: pack.name })];
      if (pack.english !== pack.name) words.push(el('span', { class: 'lang-english', lang: 'en', text: pack.english }));
      const button = el('button', { class: 'btn lang-choice' + (on ? '' : ' btn-secondary'), type: 'button', 'aria-pressed': String(on) },
        [SG.icon('check'), el('span', { class: 'lang-name' }, words)]);
      SG.onTap(button, function () {
        SG.setLang(pack.code);
        SG.track.event('settings', { what: 'language', value: pack.code });
        location.replace('#/'); // straight back to the games, now in this language
      });
      return button;
    });
    view.appendChild(el('div', { class: 'screen', 'data-fit': '1' }, [
      bar(t('language')),
      el('div', { class: 'langs', role: 'group', 'aria-label': t('language') }, buttons)
    ]));
  }

  // How to play: a picture with a hand acting out the move, three short lines, and one big button.
  //   'first': the first time a game is opened - "Start" plays it. Never shown by itself again.
  //   'howto': from the How to play button above a game - "Back" returns to it.
  function introScreen(key, game, mode) {
    const title = t(game.text + '.title');
    document.title = title + ' – ' + t('appName');
    const button = mode === 'first'
      ? SG.iconButton('btn btn-lg intro-start', 'play', t('start'))
      : SG.iconButton('btn btn-lg intro-start', 'back', t('back'));
    SG.onTap(button, function () {
      if (mode === 'first') {
        SG.track.event('first-time', { game: key });
        seenNow[key] = true;
        SG.store.set('seen.' + key, '1');
        route(); // the same address now plays the game
      } else if (howtoFromApp) history.back();
      else location.hash = '#/' + key;
    });
    return el('div', { class: 'screen', 'data-fit': '4' }, [
      bar(title),
      el('div', { class: 'intro' }, [
        demo(game, 'intro-art'),
        el('div', { class: 'intro-words' }, [
          el('h2', { class: 'intro-title', text: t('howto') }),
          el('div', { class: 'intro-lines' }, t(game.text + '.howto').map(function (line) { return el('p', { text: line }); })),
          button
        ])
      ])
    ]);
  }

  function renderGame(key, game) {
    const title = t(game.text + '.title');
    document.title = title + ' – ' + t('appName');

    // Top-right: How to play, any time. The game waits underneath.
    const help = link({ class: 'btn btn-secondary bar-help', href: '#/' + key + '/howto' },
      [SG.icon('help'), el('span', { class: 'btn-text bar-help-text', text: t('howto') })]);
    const top = bar(title, help);
    top.classList.add('bar-playing');
    const stage = el('div', { class: 'stage' });

    view.appendChild(top);
    view.appendChild(stage); // must be in the page before mounting so the game can measure the screen
    current = { key: key, hash: location.hash, top: top, stage: stage, page: null };
    SG.track.gameStart(key, 'step' + (SG.levelAt(key) + 1)); // (the level it opens at)
    current.game = game.mount(stage);
  }

  function destroyCurrent() {
    if (!current) return;
    SG.track.gameLeave(current.game.underWay()); // counted only if it was not finished
    current.game.destroy();
    current = null;
  }

  // Opens How to play over the game under way, which is only hidden.
  function park(game) {
    if (!current.page) {
      current.top.hidden = true;
      current.stage.hidden = true;
    } else {
      view.removeChild(current.page);
    }
    current.page = introScreen(current.key, game, 'howto');
    view.appendChild(current.page);
  }

  function unpark() {
    view.removeChild(current.page);
    current.page = null;
    current.top.hidden = false;
    current.stage.hidden = false;
    document.title = t(gameByKey(current.key).text + '.title') + ' – ' + t('appName');
    current.game.resize();
  }

  function applyAccent(key) {
    if (key) document.body.setAttribute('data-game', key);
    else document.body.removeAttribute('data-game');
  }

  let firstRoute = true;
  let lastHash = null;
  let howtoFromApp = false; // How to play was opened from within the app, so Back can go back
  let homeScrollY = 0;      // how far down the home page was scrolled (on a phone), to come back to

  function route() {
    let hash = location.hash;
    let parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const key = parts[0];
    const game = gameByKey(key);
    // The addresses of the old level pages (#/wordsearch/easy, #/colouring/levels...) - from a
    // bookmark, or a home-screen shortcut - simply open the game.
    if (game && parts[1] && parts[1] !== 'howto') {
      history.replaceState(null, '', '#/' + key);
      hash = location.hash;
      parts = [key];
    }
    const sub = parts[1];
    const cameFrom = lastHash;
    lastHash = hash;
    if (sub === 'howto') howtoFromApp = cameFrom !== null;

    if (current && game && key === current.key) {
      if (sub === 'howto') {
        park(game);
        return settle();
      }
      // Back to the game under way (from How to play, by its Back button or the tablet's)
      if (current.page && hash === current.hash) {
        unpark();
        return settle();
      }
    }

    if (view.querySelector('.home-scroll')) homeScrollY = window.pageYOffset;
    destroyCurrent();
    view.textContent = '';
    applyAccent(game ? key : null);

    if (!game) {
      if (key === 'settings') renderSettings();
      else if (key === 'language') renderLanguage();
      else if (key === 'levels') renderLevels();
      else renderHome();
    } else if (sub === 'howto') view.appendChild(introScreen(key, game, 'howto'));
    else if (!seen(key)) view.appendChild(introScreen(key, game, 'first'));
    else renderGame(key, game);
    settle();
  }

  // A home tile must be at least this big (px) to show its picture and name properly: with the
  // picture above the name, or - a wide, short tile - beside it.
  const TILE_MIN = { w: 140, h: 124 };
  const TILE_MIN_WIDE = { w: 250, h: 84 };
  const SCROLL_TILE = 170; // about how wide a tile is when the home page scrolls
  const INTRO_ART_MIN = 130; // px. How to play's picture should be at least this tall.

  function tilesBigEnough(tiles) {
    const r = tiles.firstElementChild.getBoundingClientRect();
    return (r.width >= TILE_MIN.w && r.height >= TILE_MIN.h) ||
      (r.width >= TILE_MIN_WIDE.w && r.height >= TILE_MIN_WIDE.h && r.width >= 2 * r.height);
  }

  // The home page as a page that scrolls (a phone), or as one screen (everything bigger).
  function homeScrolls(home, on) {
    const tiles = home.querySelector('.tiles');
    const foot = home.querySelector('.home-foot');
    view.parentNode.classList.toggle('app-scroll', on);
    home.classList.toggle('home-scroll', on);
    // The language: above the tiles when the page scrolls (it is seen first), below them otherwise.
    // Only moved when it has to be, so a button being pressed is never pulled from under a finger.
    const above = foot.nextElementSibling === tiles;
    if (on && !above) home.insertBefore(foot, tiles);
    else if (!on && above) home.appendChild(foot);
  }

  // Lays out the home page's tiles for this screen's shape, then - only if the page is still
  // too big - takes away extras step by step (SG.fitSteps). Runs when a screen opens and when the
  // tablet is turned; never in the middle of play.
  function fitScreen() {
    const shown = function (node) { return !node.closest('[hidden]'); };
    const home = view.querySelector('.home');
    const scrolledTo = window.pageYOffset; // (laying the home page out again must not lose the place)
    if (home) homeScrolls(home, false);
    else view.parentNode.classList.remove('app-scroll');
    const grids = [].slice.call(view.querySelectorAll('[data-grid]')).filter(shown);
    function layoutGrids() {
      grids.forEach(function (grid) {
        const gap = parseFloat(getComputedStyle(grid).rowGap) || 0;
        const best = SG.gridFor(grid.children.length, grid.clientWidth, grid.clientHeight, gap, +grid.getAttribute('data-grid'), +grid.getAttribute('data-min-width') || 0);
        grid.style.setProperty('--cols', best.cols);
        grid.style.setProperty('--rows', best.rows);
      });
    }
    layoutGrids();
    // A long "How to play" (Tamil's எப்படி விளையாடுவது) on a very narrow phone: just its ? picture,
    // rather than spilling off the screen (its words are still read out). The same for Levels on
    // the Settings page, when it would squeeze the page's title into it.
    [].slice.call(view.querySelectorAll('.bar-help')).filter(shown).forEach(function (help) {
      const words = help.querySelector('.bar-help-text');
      const title = help.parentNode.querySelector('.bar-title');
      const was = words.classList.contains('is-tucked');
      words.classList.remove('is-tucked');
      const squeezed = !!title && title.offsetWidth > 2 && title.scrollWidth > title.clientWidth + 1; // (a title hidden while playing is 1px)
      const spills = squeezed || help.scrollWidth > help.clientWidth + 1 || help.getBoundingClientRect().right > window.innerWidth + 1;
      words.classList.toggle('is-tucked', spills);
      // (and if even that leaves the title no room - large text on a phone - the title is only
      // read out, as it is while playing)
      if (title && title.offsetWidth > 2) {
        title.classList.remove('is-tucked');
        title.classList.toggle('is-tucked', spills && title.scrollWidth > title.clientWidth + 1);
      }
      if (spills !== was && current && current.top === help.parentNode) current.game.resize();
    });
    [].slice.call(view.querySelectorAll('[data-fit]')).filter(shown).forEach(function (root) {
      // How to play: its picture says more than its heading or a third line of help. If the
      // words have squeezed the picture small, those go first (never the two lines of help).
      const art = root.querySelector('.intro-art');
      SG.fitSteps(root, art && function () {
        return SG.overflows(root) || (art.clientHeight < INTRO_ART_MIN && !root.classList.contains('fit-3'));
      });
    });
    // The family's Levels page, with many games on a small screen: the page scrolls (as Home does
    // on a phone) rather than squeezing the rows
    if (view.querySelector('.levels') && SG.overflows()) view.parentNode.classList.add('app-scroll');
    layoutGrids();
    SG.fitWords(view.querySelectorAll('.tile-title'), '.tile'); // a long name stays inside its tile
    SG.fitWords(view.querySelectorAll('.lv-buttons .btn-text'), '.btn');

    // A phone: the tiles would be too small to see or press. Big tiles, and the page scrolls.
    if (home && (SG.overflows() || !tilesBigEnough(home.querySelector('.tiles')))) {
      SG.fitSteps(home, function () { return false; }); // (takes the steps away again)
      homeScrolls(home, true);
      const tiles = home.querySelector('.tiles');
      tiles.style.setProperty('--cols', SG.clamp(Math.round(tiles.clientWidth / SCROLL_TILE), 1, 5));
      SG.fitWords(view.querySelectorAll('.tile-title'), '.tile');
      if (scrolledTo) window.scrollTo(0, scrolledTo);
    }
  }

  // The frame is as tall as the visible screen. Phones that do not know the "dvh" unit (older
  // iPhones and Android browsers) would hide the bottom row behind the browser's own bar, so
  // there the height is measured instead.
  if (!(window.CSS && CSS.supports && CSS.supports('height', '100dvh'))) {
    const measure = function () { document.documentElement.style.setProperty('--frame-h', window.innerHeight + 'px'); };
    window.addEventListener('resize', measure);
    measure();
  }

  let fitTimer = null;
  let fitWidth = window.innerWidth, fitHeight = window.innerHeight;
  window.addEventListener('resize', function () {
    // While the home page scrolls, the browser's own bar slides away and back (a little more or
    // less height, the same width): nothing to lay out again, and the page must not jump under
    // the finger.
    const scrolling = view.parentNode.classList.contains('app-scroll');
    if (scrolling && window.innerWidth === fitWidth && Math.abs(window.innerHeight - fitHeight) < 150) return;
    fitWidth = window.innerWidth;
    fitHeight = window.innerHeight;
    clearTimeout(fitTimer);
    fitTimer = setTimeout(fitScreen, 120);
  });

  function settle() {
    SG.track.page();
    window.scrollTo(0, 0);
    fitScreen();
    // Back on a home page that scrolls (a phone): just where it was left, not back at the top
    if (view.querySelector('.home-scroll')) window.scrollTo(0, homeScrollY);
    // Tell screen readers a new screen has opened (but leave focus alone on first load).
    if (!firstRoute) {
      const heading = [].slice.call(view.querySelectorAll('h1')).filter(function (h) { return !h.closest('[hidden]'); })[0];
      if (heading) heading.focus({ preventScroll: true });
    }
    firstRoute = false;
  }

  // ---------- Whole-app behaviour ----------

  function applyHand() {
    document.body.classList.toggle('hand-left', SG.store.get('hand', 'right') === 'left');
  }

  // Show a press the instant a finger lands, and keep it visible long enough to see even on a
  // quick tap. With reduced feeling in the fingers, the screen has to answer on touch-down.
  const PRESS_SHOW_MS = 160;
  document.addEventListener('pointerdown', function (e) {
    if (!e.target.closest) return;
    // `.pressable` is how a game marks its own big buttons (tiles, pads, swatches...).
    const pressed = e.target.closest('.tile, .btn, .pressable');
    if (!pressed) return;
    const since = Date.now();
    pressed.classList.add('is-pressed');
    function release() {
      document.removeEventListener('pointerup', release, true);
      document.removeEventListener('pointercancel', release, true);
      setTimeout(function () { pressed.classList.remove('is-pressed'); }, Math.max(0, PRESS_SHOW_MS - (Date.now() - since)));
    }
    document.addEventListener('pointerup', release, true);
    document.addEventListener('pointercancel', release, true);
  }, true);

  // iOS Safari only paints :active styles when some touchstart listener exists.
  document.addEventListener('touchstart', function () {}, { passive: true });

  // A long, heavy press (normal after a stroke) must not summon the system's own popups:
  // link previews, "Copy / Look Up" bubbles or context menus. Right-click with a mouse still works.
  let lastPointerType = 'mouse';
  document.addEventListener('pointerdown', function (e) { lastPointerType = e.pointerType; }, true);
  document.addEventListener('contextmenu', function (e) {
    if (lastPointerType !== 'mouse') e.preventDefault();
  });

  // for the playtest: the game being played
  SG.current = function () { return current && current.game; };

  applyHand();
  window.addEventListener('hashchange', route);

  // Each script's letters come in a font of their own, and they are a different size from the
  // stand-in the browser shows first - so the first page waits (a moment at most) for its
  // language's letters, and is laid out with them. A font that arrives later (after a change of
  // language) has the page measured again - but never a game already being played.
  if (document.fonts && document.fonts.load) {
    const letters = [SG.t('appName'), SG.t('home'), SG.t('howto'), SG.t('language')].join(' ');
    Promise.race([
      Promise.all(['500', '700', '800'].map(function (w) { return document.fonts.load(w + ' 20px "Baloo 2"', letters); })),
      new Promise(function (resolve) { setTimeout(resolve, 1500); })
    ]).then(route, route);
    document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', function () {
      clearTimeout(fitTimer);
      fitTimer = setTimeout(function () {
        fitScreen();
        if (current && !current.page && !current.game.underWay()) current.game.resize();
      }, 60);
    });
  } else {
    route();
  }
})(window.SG);
