// Sort into Baskets: up to four pictures lie on the table; put each one into the basket where it
// belongs (fruit or vegetables, hot or cold...). Tap a picture and then its basket, or slide the
// picture there. The baskets sit at the bottom edge, so the hand has to reach; sorting things into
// groups is gentle thinking practice too. Each picture sorted makes room for the next one.
//
// Nothing is ever "wrong": a picture put in the wrong basket just comes back, and a second try at
// the same picture shows which basket it goes in.
(function (SG) {
  'use strict';

  const el = SG.el;
  const svg = SG.svg;

  // Each thing: [picture, English name, Hindi name, newer?]. `newer` pictures are left out on
  // tablets that cannot draw them.
  // So that a basket can be understood without reading its name, each group also has
  //   sign  - one of its own pictures, shown as a label on the basket (and never dealt to be sorted)
  //   scene - what is drawn behind the basket: grass, water, sky, sun, snow... (see style.css);
  //           'plain' is just the group's own colour, `tint`.
  const GROUPS = {
    fruit: { en: 'Fruit', hi: 'फल', sign: '🍎', scene: 'plain', tint: '#FFE3C2', items: [
      ['🍎', 'Apple', 'सेब'], ['🍌', 'Banana', 'केला'], ['🍇', 'Grapes', 'अंगूर'], ['🍊', 'Orange', 'संतरा'],
      ['🍉', 'Watermelon', 'तरबूज़'], ['🥭', 'Mango', 'आम'], ['🍍', 'Pineapple', 'अनानास'], ['🍐', 'Pear', 'नाशपाती'],
      ['🥥', 'Coconut', 'नारियल'], ['🍋', 'Lemon', 'नींबू']
    ] },
    veg: { en: 'Vegetables', hi: 'सब्ज़ी', sign: '🥕', scene: 'plain', tint: '#DDF0CC', items: [
      ['🥕', 'Carrot', 'गाजर'], ['🥔', 'Potato', 'आलू'], ['🍆', 'Brinjal', 'बैंगन'], ['🌽', 'Corn', 'भुट्टा'],
      ['🥒', 'Cucumber', 'खीरा'], ['🍅', 'Tomato', 'टमाटर'], ['🌶️', 'Chilli', 'मिर्च'], ['🥦', 'Cauliflower', 'गोभी'],
      ['🧅', 'Onion', 'प्याज़', true], ['🧄', 'Garlic', 'लहसुन', true]
    ] },
    sweet: { en: 'Sweets', hi: 'मिठाई', sign: '🍰', scene: 'plain', tint: '#FCDDEA', items: [
      ['🍰', 'Cake', 'केक'], ['🍬', 'Toffee', 'टॉफ़ी'], ['🍫', 'Chocolate', 'चॉकलेट'], ['🍯', 'Honey', 'शहद'],
      ['🍪', 'Biscuit', 'बिस्कुट'], ['🍦', 'Ice cream', 'आइसक्रीम'], ['🍩', 'Doughnut', 'डोनट']
    ] },
    hot: { en: 'Hot', hi: 'गरम', sign: '🔥', scene: 'hot', items: [
      ['☕', 'Cup of tea', 'चाय'], ['🔥', 'Fire', 'आग'], ['☀️', 'Sun', 'सूरज'], ['🍲', 'Hot soup', 'गरम सूप'],
      ['🕯️', 'Candle', 'मोमबत्ती'], ['🥘', 'Hot curry', 'गरम सब्ज़ी']
    ] }, // (not chilli: it is spicy - तीखा - not hot - गरम)
    cold: { en: 'Cold', hi: 'ठंडा', sign: '❄️', scene: 'cold', items: [
      ['🧊', 'Ice', 'बर्फ़'], ['🍦', 'Ice cream', 'आइसक्रीम'], ['⛄', 'Snowman', 'बर्फ़ का पुतला'],
      ['🍧', 'Ice gola', 'बर्फ़ का गोला'], ['🏔️', 'Snowy mountain', 'बर्फ़ीला पहाड़'], ['❄️', 'Snowflake', 'बर्फ़ का फाहा'],
      ['🥤', 'Cold drink', 'ठंडा शरबत']
    ] },
    land: { en: 'Land', hi: 'ज़मीन', sign: '🐄', scene: 'land', items: [
      ['🐘', 'Elephant', 'हाथी'], ['🐄', 'Cow', 'गाय'], ['🐒', 'Monkey', 'बंदर'], ['🐅', 'Tiger', 'बाघ'],
      ['🐪', 'Camel', 'ऊँट'], ['🐕', 'Dog', 'कुत्ता'], ['🐎', 'Horse', 'घोड़ा'], ['🐐', 'Goat', 'बकरी']
    ] },
    water: { en: 'Water', hi: 'पानी', sign: '🐟', scene: 'water', items: [
      ['🐟', 'Fish', 'मछली'], ['🐬', 'Dolphin', 'डॉल्फ़िन'], ['🦀', 'Crab', 'केकड़ा'], ['🐳', 'Whale', 'व्हेल'],
      ['🦈', 'Shark', 'शार्क'], ['🦐', 'Prawn', 'झींगा'], ['🐙', 'Octopus', 'ऑक्टोपस']
    ] },
    sky: { en: 'Sky', hi: 'आसमान', sign: '🐦', scene: 'sky', items: [
      ['🐦', 'Bird', 'चिड़िया'], ['🦋', 'Butterfly', 'तितली'], ['🦅', 'Eagle', 'चील'], ['🦜', 'Parrot', 'तोता'],
      ['🐝', 'Bee', 'मधुमक्खी'], ['🦉', 'Owl', 'उल्लू'], ['✈️', 'Aeroplane', 'हवाई जहाज़']
    ] },
    kitchen: { en: 'Kitchen', hi: 'रसोई', sign: '🍳', scene: 'plain', tint: '#F1E2CF', items: [
      ['🍳', 'Frying pan', 'कड़ाही'], ['🥄', 'Spoon', 'चम्मच'], ['🍽️', 'Plate', 'थाली'], ['🧂', 'Salt', 'नमक'],
      ['🥣', 'Bowl', 'कटोरी'], ['🔪', 'Knife', 'चाकू'], ['☕', 'Cup', 'कप']
    ] },
    // (no sacred symbol is ever a piece to sort - not Om, not prayer beads: the offerings, the
    // lamp and the bell are everyday puja things - docs/research/levels-research-2026-11.md)
    puja: { en: 'Puja', hi: 'पूजा', sign: '🔔', scene: 'plain', tint: '#FFE9B8', items: [
      ['🔔', 'Bell', 'घंटी'], ['🌺', 'Flower', 'फूल'], ['🙏', 'Folded hands', 'प्रणाम'],
      ['🥥', 'Coconut', 'नारियल'], ['🌼', 'Marigold', 'गेंदा'], ['🪔', 'Diya', 'दीया', true],
      ['🛕', 'Temple', 'मंदिर', true]
    ] },
    clothes: { en: 'Clothes', hi: 'कपड़े', sign: '👕', scene: 'plain', tint: '#E6E0F7', items: [
      ['👕', 'Shirt', 'कमीज़'], ['👗', 'Dress', 'फ़्रॉक'], ['👟', 'Shoe', 'जूता'], ['🧣', 'Scarf', 'मफ़लर'],
      ['🧦', 'Socks', 'मोज़े'], ['👒', 'Hat', 'टोपी'], ['🧤', 'Gloves', 'दस्ताने'], ['🧥', 'Coat', 'कोट'],
      ['🥻', 'Sari', 'साड़ी', true]
    ] }
  };

  // Things that could just as well go in another group's basket, so a level never has both
  // baskets: a thali and a katori are used in puja too; nimbu is bought with the vegetables; a
  // crab walks on land. (A picture that is in two groups, like the coconut, is never dealt with
  // both of them either.) tests/check-levels.mjs checks every level against this.
  const ALSO = { Plate: ['puja'], Bowl: ['puja'], Lemon: ['veg'], Crab: ['land'] };

  // The levels - which baskets, and which pictures in what order - are in js/levels/sorting.js.

  const TAP_SLOP = 14;        // px. A press that moves less than this is a tap, not a slide.
  const DROP_SLACK = 48;      // px. Letting go this close to a basket still counts as in it.
  const SETTLE_MS = 700;      // after a thing lands, taps on the baskets wait this long (accidental double taps)
  const MOVE_MS = 320;
  const WIN_PAUSE_MS = 2000;

  const drawable = {};
  function canShow(item) {
    if (!item[3]) return true;
    if (drawable[item[0]] === undefined) drawable[item[0]] = SG.canDraw(item[0]);
    return drawable[item[0]];
  }

  // A hand pointing down at a basket: shown over the right basket after a second try.
  function pointer() {
    return svg('svg', { class: 'so-point', viewBox: '-8 -2 28 38', 'aria-hidden': 'true' }, [SG.handShape()]);
  }

  function basketArt() {
    return svg('svg', { class: 'so-basket-art', viewBox: '0 0 100 56', 'aria-hidden': 'true' }, [
      svg('path', { d: 'M10 16h80l-9 38H19z', fill: '#C68642', stroke: '#5B3A1A', 'stroke-width': 3, 'stroke-linejoin': 'round' }),
      svg('path', { d: 'M14 29h72M17 41h66', stroke: '#8B5A2B', 'stroke-width': 3, 'stroke-linecap': 'round' }),
      svg('rect', { x: 4, y: 6, width: 92, height: 12, rx: 6, fill: '#A0652A', stroke: '#5B3A1A', 'stroke-width': 3 })
    ]);
  }

  const TABLE = 4;       // pictures on the table at once
  const MIN_CARD = 130;  // px. If four cannot be this big on the screen, two are shown instead
  const SMALLEST_CARD = 90; //   (and on a very short screen, the two may be a little smaller).
  const MAX_CARD = 200;
  const GAP = 16;

  function mount(stage) {
    const t = SG.t;
    const timers = SG.timers();
    const ramp = SG.levels('sorting');
    // Help that comes by itself when someone is stuck (js/help.js), always about the next picture:
    //   1. a soft glow on it (or, once it is picked up, on the baskets)
    //   2. it is picked up, and a dashed ring is round its basket
    //   3. the hand points at its basket, and the status line says where it goes
    const help = SG.helper('sorting', { stage: stage, cues: [nudge, pointTo, together], clear: clearCues });

    let level, groups, queue, dealt, placed, selected, busy, settledAt, done, slotCount;
    let layoutEl, table, statusEl, slots, baskets;
    let drag = null;

    function name(item) {
      return SG.name({ en: item[1], hi: item[2] });
    }

    function groupName(key) {
      return SG.name(GROUPS[key]);
    }

    // The level's baskets, and its pictures in the order they come onto the table (a picture this
    // tablet cannot draw is left out).
    function deal() {
      groups = level.baskets;
      queue = [];
      level.things.forEach(function (thing) {
        groups.forEach(function (key) {
          GROUPS[key].items.forEach(function (item) {
            if (item[1] === thing && canShow(item)) queue.push({ item: item, group: key });
          });
        });
      });
    }

    function render() {
      stage.textContent = '';
      statusEl = el('p', { class: 'status so-status', role: 'status' });

      // Fixed places on the table: a picture leaving or arriving never moves the others.
      slots = [];
      for (let i = 0; i < slotCount; i++) slots.push({ el: el('div', { class: 'so-slot' }), card: null });
      table = el('div', { class: 'so-table', role: 'group', 'aria-label': t('so.table') }, slots.map(function (s) { return s.el; }));

      baskets = groups.map(function (key) {
        const group = GROUPS[key];
        const contents = el('span', { class: 'so-contents', 'aria-hidden': 'true' });
        // The basket stands in its own little scene, with a picture label on its front
        const button = el('button', { class: 'so-basket pressable so-scene-' + group.scene, type: 'button' }, [
          pointer(),
          el('span', { class: 'so-basket-name', text: groupName(key) }),
          el('span', { class: 'so-basket-pic' }, [
            contents,
            el('span', { class: 'so-basket-body' }, [basketArt(), el('span', { class: 'so-sign', 'aria-hidden': 'true', text: group.sign })])
          ])
        ]);
        if (group.tint) button.style.setProperty('--scene', group.tint);
        const basket = { key: key, button: button, contents: contents, count: 0 };
        SG.onTap(button, function () { tapBasket(basket); });
        button.addEventListener('animationend', function (e) {
          if (e.animationName === 'so-wobble') button.classList.remove('so-wobble');
          if (e.animationName === 'so-cross') button.classList.remove('so-nope'); // the cross has come and gone
        });
        return basket;
      });
      const row = el('div', { class: 'so-baskets', role: 'group', 'aria-label': t('so.baskets') },
        baskets.map(function (b) { return b.button; }));
      row.style.setProperty('--n', baskets.length);

      layoutEl = el('div', { class: 'so-layout' }, [statusEl, table, row]);
      stage.appendChild(layoutEl);
    }

    // The table takes all the room above the baskets; the pictures are as big as it allows.
    function cardSize() {
      const top = table.getBoundingClientRect().top;
      const row = layoutEl.lastChild;
      // On a wide, short screen the baskets stand in a column beside the table (see style.css)
      const beside = row.getBoundingClientRect().left >= table.getBoundingClientRect().right - 1;
      const availH = SG.bottom() - top - (beside ? 0 : row.offsetHeight + GAP) - 12;
      const grid = SG.bestGrid(slotCount, table.clientWidth, availH, GAP);
      return { size: Math.floor(Math.min(grid.cell, MAX_CARD)), cols: grid.cols };
    }

    function layout() {
      if (!table) return;
      const top = layoutEl.getBoundingClientRect().top;
      layoutEl.style.minHeight = Math.max(0, SG.bottom() - top - 8) + 'px';
      const fit = cardSize();
      table.style.setProperty('--card', Math.max(fit.size, SMALLEST_CARD) + 'px');
      table.style.setProperty('--cols', fit.cols);
      fitNames();
    }

    // Long names stay inside their card or basket (SG.fitWords)
    function fitNames() {
      SG.fitWords(table.querySelectorAll('.so-card-name'), '.so-card');
      SG.fitWords(layoutEl.querySelectorAll('.so-basket-name'), '.so-basket');
    }

    function makeCard(entry) {
      const node = el('div', { class: 'so-card', role: 'button', tabindex: '0', 'aria-label': name(entry.item) }, [
        el('span', { class: 'so-card-pic', 'aria-hidden': 'true', text: entry.item[0] }),
        el('span', { class: 'so-card-name', 'aria-hidden': 'true', text: name(entry.item) })
      ]);
      const card = { entry: entry, el: node, tries: 0 };
      node.addEventListener('pointerdown', function (e) { onDown(e, card); });
      node.addEventListener('pointermove', onMove);
      node.addEventListener('pointerup', onUp);
      node.addEventListener('pointercancel', onCancel);
      node.addEventListener('animationend', function () { node.classList.remove('so-wobble-card'); });
      node.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        select(card);
      });
      return card;
    }

    // Fills every empty place on the table from the pile.
    function fillTable() {
      slots.forEach(function (slot) {
        if (slot.card || dealt >= queue.length) return;
        slot.card = makeCard(queue[dealt++]);
        slot.card.slot = slot;
        slot.el.appendChild(slot.card.el);
        if (table.style.getPropertyValue('--card')) SG.fitWords([slot.card.el.querySelector('.so-card-name')], '.so-card');
      });
    }

    function cardsOnTable() {
      return slots.filter(function (s) { return s.card; }).map(function (s) { return s.card; });
    }

    function clearHints() {
      baskets.forEach(function (b) { b.button.classList.remove('so-hint', 'so-nope'); });
    }

    // ----- Help that comes by itself -----

    // The picture help is about: the one picked up, or the first on the table
    function helpCard() {
      return selected || cardsOnTable()[0] || null;
    }
    function basketFor(card) {
      return baskets.filter(function (b) { return b.key === card.entry.group; })[0];
    }
    function clearCues() {
      if (!table) return;
      cardsOnTable().forEach(function (c) { c.el.classList.remove('cue-look'); });
      baskets.forEach(function (b) { b.button.classList.remove('cue-look', 'cue-here', 'so-hint'); });
    }
    function nudge() {
      const card = helpCard();
      if (!card) return;
      if (selected) baskets.forEach(function (b) { b.button.classList.add('cue-look'); });
      else card.el.classList.add('cue-look');
    }
    function pointTo() {
      const card = helpCard();
      if (!card) return;
      if (selected !== card) select(card, true);
      basketFor(card).button.classList.add('cue-here');
    }
    function together() {
      const card = helpCard();
      if (!card) return;
      if (selected !== card) select(card, true);
      const right = basketFor(card);
      right.button.classList.add('so-hint');
      statusEl.textContent = t('so.reveal', name(card.entry.item), groupName(right.key));
      SG.track.count('hint');
    }

    // Tapping a picture picks it up: it lifts and gets a thick outline, and the status line
    // says what to do next. Tapping it again changes nothing (so a double tap is harmless).
    function select(card, byHelp) {
      if (done || busy) return;
      if (!byHelp) help.busy();
      if (selected !== card) {
        if (selected) selected.el.classList.remove('so-selected');
        clearHints();
        selected = card;
        card.el.classList.add('so-selected');
      }
      SG.sound.tap();
      statusEl.textContent = t('so.pick', name(card.entry.item));
    }

    // Moves a card by (dx, dy) from its place, optionally gliding there.
    function moveCard(card, dx, dy, scale, glide) {
      card.el.style.transition = glide && !SG.reducedMotion() ? 'transform ' + MOVE_MS + 'ms ease-out' : 'none';
      card.el.style.transform = dx || dy || scale ? 'translate(' + dx + 'px, ' + dy + 'px)' + (scale ? ' scale(' + scale + ')' : '') : '';
    }

    function centreOf(node) {
      const r = node.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }

    // Puts `card` into `basket`, which the player chose by sliding or tapping.
    function drop(card, basket, byTap) {
      const item = card.entry.item;
      if (basket.key !== card.entry.group) {
        card.tries++;
        moveCard(card, 0, 0, 0, true); // it simply comes back...
        SG.sound.nope();
        SG.track.count('miss');
        // ...and it is plain to see: the basket shakes its head with a big cross on it, and the
        // picture gives a little wobble once it is back in its place.
        if (!SG.reducedMotion()) {
          basket.button.classList.remove('so-nope');
          basket.button.getBoundingClientRect();
          basket.button.classList.add('so-nope');
          timers.later(function () { card.el.classList.add('so-wobble-card'); }, MOVE_MS);
        } else {
          basket.button.classList.add('so-nope');
        }
        // The first time: which basket it is not. The second time for the same picture: the hand.
        if (card.tries === 1) {
          statusEl.textContent = t('so.wrong', name(item), groupName(basket.key));
          help.miss();
        } else {
          help.show(3);
        }
        return;
      }

      busy = true;
      const from = centreOf(card.slot.el);
      const to = centreOf(basket.button.querySelector('.so-basket-pic'));
      moveCard(card, to.x - from.x, to.y - from.y, 0.3, true);
      timers.later(function () {
        card.slot.el.removeChild(card.el);
        card.slot.card = null;
        if (selected === card) selected = null;
        clearHints();
        basket.count++;
        basket.contents.appendChild(el('span', { text: item[0] }));
        basket.button.setAttribute('aria-label', groupName(basket.key) + ', ' + basket.count);
        if (!SG.reducedMotion()) basket.button.classList.add('so-wobble');
        placed++;
        busy = false;
        help.progress();
        if (byTap) settledAt = Date.now(); // a quick second tap on that basket is an accident, not the next answer
        const left = queue.length - placed;
        if (left === 0) {
          done = true;
          statusEl.textContent = t('so.last', name(item), groupName(basket.key));
          SG.sound.win();
          timers.later(showWin, WIN_PAUSE_MS);
          return;
        }
        statusEl.textContent = t('so.good', name(item), groupName(basket.key), left);
        SG.sound.good(placed - 1);
        fillTable();
      }, SG.reducedMotion() ? 0 : MOVE_MS);
    }

    // A basket tap puts the picked-up picture in it (or the last picture, when only one is left).
    function tapBasket(basket) {
      if (done || busy || drag || Date.now() - settledAt < SETTLE_MS) return;
      const onTable = cardsOnTable();
      const card = selected || (onTable.length === 1 ? onTable[0] : null);
      if (!card) {
        statusEl.textContent = t('so.tapFirst');
        return;
      }
      drop(card, basket, true);
    }

    // ----- Sliding a card -----

    function onDown(e, card) {
      if (done || busy || drag) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      drag = { id: e.pointerId, card: card, x: e.clientX, y: e.clientY, moved: false };
      try { card.el.setPointerCapture(e.pointerId); } catch (err) { /* older browsers */ }
    }

    function onMove(e) {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < TAP_SLOP) return;
      if (!drag.moved) {
        drag.moved = true;
        if (selected !== drag.card) select(drag.card); // the picture being slid is the one picked up
        drag.card.el.classList.add('dragging');
      }
      moveCard(drag.card, dx, dy, 0, false);
      baskets.forEach(function (b) { b.button.classList.toggle('so-over', b === basketAt(e.clientX, e.clientY)); });
    }

    function onUp(e) {
      if (!drag || e.pointerId !== drag.id) return;
      const card = drag.card, moved = drag.moved;
      drag = null;
      card.el.classList.remove('dragging');
      baskets.forEach(function (b) { b.button.classList.remove('so-over'); });
      if (!moved) {
        moveCard(card, 0, 0, 0, false);
        select(card);
        return;
      }
      const basket = basketAt(e.clientX, e.clientY);
      if (basket) drop(card, basket);
      else moveCard(card, 0, 0, 0, true); // let go away from every basket: it floats back, nothing else happens
    }

    function onCancel(e) {
      if (!drag || e.pointerId !== drag.id) return;
      const card = drag.card;
      drag = null;
      card.el.classList.remove('dragging');
      baskets.forEach(function (b) { b.button.classList.remove('so-over'); });
      moveCard(card, 0, 0, 0, true);
    }

    function basketAt(x, y) {
      let best = null, bestDistance = Infinity;
      baskets.forEach(function (b) {
        const r = b.button.getBoundingClientRect();
        const dx = Math.max(r.left - x, 0, x - r.right);
        const dy = Math.max(r.top - y, 0, y - r.bottom);
        const distance = Math.hypot(dx, dy);
        if (distance <= DROP_SLACK && distance < bestDistance) { best = b; bestDistance = distance; }
      });
      return best;
    }

    function showWin() {
      ramp.finished(help.stop()); // (how it went: on, the same again, or a step back)
      const trophies = el('div', { class: 'so-trophies panel-trophies', 'aria-hidden': 'true' }, baskets.map(function (b) {
        return el('div', { class: 'so-trophy' }, [
          el('span', { class: 'so-trophy-name', text: groupName(b.key) }),
          el('span', { class: 'so-trophy-pics', text: b.contents.textContent })
        ]);
      }));
      const panel = SG.winPanel(t('so.win', queue.length), trophies, nextRound, { next: t('so.next') });
      stage.textContent = '';
      table = null;
      stage.appendChild(panel);
      panel.querySelector('.panel-title').focus();
    }

    function startRound() {
      timers.clear();
      level = ramp.now();
      deal();
      dealt = 0;
      placed = 0;
      selected = null;
      busy = false;
      done = false;
      drag = null;
      settledAt = 0;
      // Four pictures if they can be big on this screen, otherwise two. Decided once, before play.
      slotCount = Math.min(TABLE, queue.length);
      render();
      if (slotCount > 2 && cardSize().size < MIN_CARD) {
        slotCount = 2;
        render();
      }
      fillTable();
      statusEl.textContent = t('so.start');
      layout();
      // The first time the game starts, or a level brings in a third basket: the first pictures
      // come with the help already showing
      const before = ramp.levels[ramp.index() - 1];
      help.start(ramp.index(), ramp.fresh() && (!before || level.baskets.length > before.baskets.length));
    }

    function nextRound() {
      ramp.next();
      startRound();
    }

    window.addEventListener('resize', layout);
    startRound();

    return {
      resize: layout,
      underWay: function () { return !done && placed > 0; },
      destroy: function () {
        timers.clear();
        help.stop();
        window.removeEventListener('resize', layout);
      },
      help: help, // for the playtest
      // for the playtest: jump to the finish screen
      finish: function () {
        timers.clear();
        queue.slice(placed).forEach(function (entry) {
          const b = baskets.filter(function (x) { return x.key === entry.group; })[0];
          b.contents.appendChild(el('span', { text: entry.item[0] }));
        });
        showWin();
      },
      step: function (i) {
        ramp.set(i);
        startRound();
      }
    };
  }

  // A basket with fruit in it, and an apple on its way in.
  // `opts.demo`: a hand carries the apple into the basket.
  function illustration(opts) {
    const demo = opts && opts.demo;
    const basket = basketArt();
    basket.removeAttribute('class');
    basket.setAttribute('x', 16);
    basket.setAttribute('y', 40);
    basket.setAttribute('width', 84);
    basket.setAttribute('height', 47);
    return svg('svg', { class: 'illus', viewBox: '0 0 120 90', 'aria-hidden': 'true' }, [
      svg('circle', { cx: 46, cy: 44, r: 11, fill: '#FB8C00', stroke: '#8A4B00', 'stroke-width': 1.8 }),
      svg('circle', { cx: 67, cy: 42, r: 11, fill: '#8BC34A', stroke: '#33691E', 'stroke-width': 1.8 }),
      basket,
      svg('path', { d: 'M83 28Q80 38 72 40', fill: 'none', class: 'stroke-accent', 'stroke-width': 3, 'stroke-dasharray': '3.5 4', 'stroke-linecap': 'round' })
    ].concat(demo
      ? [SG.demoHand(92, 22, 'slide', -32, 22, [svg('g', { transform: 'translate(-92 -22)' }, apple())])]
      : apple()));
  }

  function apple() {
    return [
      svg('path', { d: 'M92 7V12', stroke: '#5B3A1A', 'stroke-width': 2.5, 'stroke-linecap': 'round' }),
      svg('path', { d: 'M92 9C95 4 101 4 103 6 100 10 95 11 92 9z', fill: '#66BB6A', stroke: '#2E7D32', 'stroke-width': 1.5 }),
      svg('path', { d: 'M92 13C86 9 79 13 79 21 79 29 85 35 92 33 99 35 105 29 105 21 105 13 98 9 92 13z', fill: '#E53935', stroke: '#8E1B1B', 'stroke-width': 1.8 })
    ];
  }

  SG.registerGame({
    key: 'sorting',
    text: 'so',
    mount: mount,
    illustration: illustration
  });

  SG.sorting = { groups: GROUPS, also: ALSO }; // for the playtest's answer key and tests/check-levels.mjs
})(window.SG);
