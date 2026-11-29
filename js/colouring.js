// Colouring Book: choose a colour, then tap part of the picture to fill it. No lines to stay
// inside and nothing to get wrong - a part can be recoloured any time, and Undo takes back the
// last colour. The pictures come one after another, from the simplest to the most detailed; each
// language has its own (js/levels/colouring.js): a kolam in Tamil, phulkari in Punjabi, an Eid
// lantern in Urdu... Never a deity, a religious figure or sacred writing
// (docs/research/levels-research-2026-11.md).
(function (SG) {
  'use strict';

  const el = SG.el;
  const svg = SG.svg;
  const INK = '#1F2A44';
  const BLANK = '#FFFFFF';

  // Named, so the status line can say which colour is chosen (colour is never the only signal).
  const COLOURS = [
    { value: '#E53935', en: 'Red', hi: 'लाल' },
    { value: '#FB8C00', en: 'Saffron', hi: 'केसरिया' },
    { value: '#FDD835', en: 'Yellow', hi: 'पीला' },
    { value: '#9CCC65', en: 'Light green', hi: 'हल्का हरा' },
    { value: '#2E7D32', en: 'Green', hi: 'हरा' },
    { value: '#4FC3F7', en: 'Sky blue', hi: 'आसमानी' },
    { value: '#1E5BB8', en: 'Blue', hi: 'नीला' },
    { value: '#8E44AD', en: 'Purple', hi: 'बैंगनी' },
    { value: '#F48FB1', en: 'Pink', hi: 'गुलाबी' },
    { value: '#8D5524', en: 'Brown', hi: 'भूरा' },
    { value: '#9E9E9E', en: 'Grey', hi: 'स्लेटी' },
    { value: BLANK, en: 'White', hi: 'सफ़ेद' }
  ];

  // Pictures are drawn on a 100 x 100 grid, back to front. Each entry is
  //   [part id, svg tag, attributes, group?]  - a part that can be coloured
  //   ['-', svg tag, attributes]              - a line that is only decoration
  // Parts in the same group are coloured together by one tap (the rangoli's matching petals).
  // Parts are kept big: nothing smaller than a fingertip on a phone.
  function ring(count, offset, make) {
    const out = [];
    for (let i = 0; i < count; i++) out.push(make(i, offset + (360 / count) * i));
    return out;
  }
  const CLOUD = 'c-4 0-6-4-3-7 0-5 6-7 9-4 2-5 10-5 12 1 5-1 8 3 6 7 0 3-3 4-5 3z'; // drawn from wherever it starts

  const PICTURES = {
    // A mango with two leaves: the fewest parts of all
    mango: { en: 'Mango', hi: 'आम', parts: [
      ['bg', 'rect', { x: 0, y: 0, width: 100, height: 100 }],
      ['leafL', 'path', { d: 'M49 25C38 9 20 9 11 17 21 29 38 31 49 25z' }],
      ['leafR', 'path', { d: 'M51 25C62 8 82 9 89 18 78 30 62 31 51 25z' }],
      ['-', 'path', { d: 'M14 17C26 20 38 22 49 25M86 18C74 21 62 23 51 25M50 23V32', fill: 'none' }],
      ['fruit', 'path', { d: 'M50 31C73 29 86 49 83 67 80 86 62 95 45 92 27 89 15 74 20 55 24 41 35 32 50 31z' }],
      ['blush', 'ellipse', { cx: 64, cy: 56, rx: 11, ry: 16, transform: 'rotate(-20 64 56)' }]
    ] },

    // A cup of chai on its saucer, steaming
    cup: { en: 'Cup of tea', hi: 'चाय', parts: [
      ['bg', 'rect', { x: 0, y: 0, width: 100, height: 100 }],
      ['-', 'path', { d: 'M38 30C34 24 42 20 38 12M50 30C46 24 54 20 50 12M62 30C58 24 66 20 62 12', fill: 'none' }],
      ['saucer', 'ellipse', { cx: 50, cy: 84, rx: 43, ry: 11 }],
      ['handle', 'path', { d: 'M74 45C93 43 95 71 72 73L73 64C84 63 84 53 74 54z' }],
      ['cup', 'path', { d: 'M21 40H79L73 76C72 81 68 84 63 84H37C32 84 28 81 27 76z' }],
      ['band', 'path', { d: 'M24 54H76L75 63H25z' }],
      ['tea', 'ellipse', { cx: 50, cy: 40, rx: 29, ry: 6 }]
    ] },

    // A fish in the water
    fish: { en: 'Fish', hi: 'मछली', parts: [
      ['water', 'rect', { x: 0, y: 0, width: 100, height: 100 }],
      ['-', 'path', { d: 'M88 22A4 4 0 1 0 88.1 22M80 34A3 3 0 1 0 80.1 34', fill: 'none' }],
      ['tail', 'path', { d: 'M74 50L95 29C91 42 91 58 95 71z' }],
      ['finTop', 'path', { d: 'M35 32C41 16 58 16 64 34z' }],
      ['finBottom', 'path', { d: 'M39 68C45 83 58 83 61 66z' }],
      ['body', 'path', { d: 'M7 50C22 25 61 24 78 50 61 76 22 75 7 50z' }],
      ['stripe', 'path', { d: 'M44 29C50 40 50 60 44 71L56 70C61 58 61 42 56 30z' }],
      ['gill', 'path', { d: 'M30 34C36 42 36 58 30 66L23 62C28 55 28 45 23 38z' }],
      ['eye', 'circle', { cx: 17, cy: 46, r: 5.5 }]
    ] },

    // An Eid lantern, under a crescent moon and a star
    lantern: { en: 'Lantern', hi: 'लालटेन', parts: [
      ['sky', 'rect', { x: 0, y: 0, width: 100, height: 100 }],
      ['moon', 'path', { d: 'M30 6A20 20 0 0 0 30 46A26 26 0 0 1 30 6z' }],
      ['star', 'path', { d: 'M52.0 13.0 54.2 18.9 60.6 19.2 55.6 23.2 57.3 29.3 52.0 25.8 46.7 29.3 48.4 23.2 43.4 19.2 49.8 18.9z' }],
      ['-', 'path', { d: 'M70 0V16', fill: 'none' }],
      ['cap', 'path', { d: 'M58 18C60 12 80 12 82 18L78 30H62z' }],
      ['panelL', 'path', { d: 'M58 32H65V72H58L52 52z' }],
      ['panelM', 'path', { d: 'M65 32H75V72H65z' }],
      ['panelR', 'path', { d: 'M75 32H82L88 52 82 72H75z' }],
      ['flame', 'path', { d: 'M70 41C77 49 77 57 70 63 63 57 63 49 70 41z' }],
      ['base', 'path', { d: 'M53 72H87L82 83H58z' }],
      ['ground', 'rect', { x: 0, y: 88, width: 100, height: 12 }]
    ] },

    // A kolam, as it is drawn on the doorstep: loops round a centre, and the dots it is drawn on
    kolam: { en: 'Kolam', hi: 'कोलम', parts: [
      ['floor', 'rect', { x: 0, y: 0, width: 100, height: 100 }],
      ['loop', 'path', { d: 'M50 4A46 46 0 1 1 49.9 4zM50 12A38 38 0 1 0 50.1 12z', 'fill-rule': 'evenodd' }]
    ].concat(ring(4, 0, function (i, a) {
      return ['petal' + i, 'path', { d: 'M50 14C63 24 63 37 50 45 37 37 37 24 50 14z', transform: 'rotate(' + a + ' 50 50)' }, 'petal'];
    })).concat(ring(4, 45, function (i, a) {
      return ['leaf' + i, 'path', { d: 'M50 21C57 27 57 35 50 40 43 35 43 27 50 21z', transform: 'rotate(' + a + ' 50 50)' }, 'leaf'];
    })).concat([
      ['centre', 'path', { d: 'M50 39L61 50 50 61 39 50z' }]
    ]).concat([[7, 7], [93, 7], [7, 93], [93, 93]].map(function (d) {
      return ['-', 'circle', { cx: d[0], cy: d[1], r: 2.2, fill: INK }];
    })) },

    // Phulkari: the bright diamonds of Punjab's embroidery
    phulkari: { en: 'Phulkari', hi: 'फुलकारी', parts: [
      ['cloth', 'rect', { x: 0, y: 0, width: 100, height: 100 }],
      ['cornerTL', 'path', { d: 'M0 0H42L0 42z' }, 'corner'],
      ['cornerTR', 'path', { d: 'M100 0H58L100 42z' }, 'corner'],
      ['cornerBL', 'path', { d: 'M0 100H42L0 58z' }, 'corner'],
      ['cornerBR', 'path', { d: 'M100 100H58L100 58z' }, 'corner'],
      ['diamond', 'path', { d: 'M50 6L94 50 50 94 6 50z' }],
      ['north', 'path', { d: 'M50 14L64 30 50 46 36 30z' }, 'upDown'],
      ['south', 'path', { d: 'M50 54L64 70 50 86 36 70z' }, 'upDown'],
      ['west', 'path', { d: 'M14 50L30 36 46 50 30 64z' }, 'sides'],
      ['east', 'path', { d: 'M54 50L70 36 86 50 70 64z' }, 'sides'],
      ['centre', 'path', { d: 'M50 40L59 50 50 60 41 50z' }]
    ] },

    // A hand with mehndi, for a wedding or Eid or Karva Chauth
    mehndi: { en: 'Mehndi', hi: 'मेहंदी', parts: [
      ['bg', 'rect', { x: 0, y: 0, width: 100, height: 100 }],
      ['thumb', 'path', { d: 'M31 64C22 57 15 46 18 40 21 34 28 37 32 42L39 52z' }],
      ['finger1', 'rect', { x: 31, y: 20, width: 11, height: 36, rx: 5.5 }],
      ['finger2', 'rect', { x: 44, y: 11, width: 11, height: 44, rx: 5.5 }],
      ['finger3', 'rect', { x: 57, y: 15, width: 11, height: 41, rx: 5.5 }],
      ['finger4', 'rect', { x: 70, y: 26, width: 10, height: 32, rx: 5 }],
      ['-', 'path', { d: 'M33 28H40M46 19H53M59 23H66M72 34H78', fill: 'none' }],
      ['palm', 'path', { d: 'M30 52C30 47 34 45 38 45H72C77 45 80 48 80 53V74C80 86 70 92 55 92 40 92 30 86 30 74z' }],
      ['mandala', 'circle', { cx: 55, cy: 69, r: 14 }],
      ['dot', 'circle', { cx: 55, cy: 69, r: 6 }],
      ['bangle', 'rect', { x: 36, y: 90, width: 38, height: 10, rx: 3 }]
    ] },

    // A peacock, with its tail spread
    peacock: { en: 'Peacock', hi: 'मोर', parts: [
      ['bg', 'rect', { x: 0, y: 0, width: 100, height: 100 }],
      ['fan', 'path', { d: 'M8 72A42 42 0 0 1 92 72z' }]
    ].concat([[20.9, 59.4, 70], [30.9, 45.6, 38], [69.1, 45.6, -38], [79.1, 59.4, -70]].map(function (e, i) {
      return ['eye' + i, 'ellipse', { cx: e[0], cy: e[1], rx: 6.5, ry: 9, transform: 'rotate(' + e[2] + ' ' + e[0] + ' ' + e[1] + ')' }];
    })).concat([[20.9, 59.4], [30.9, 45.6], [69.1, 45.6], [79.1, 59.4]].map(function (e) {
      return ['-', 'circle', { cx: e[0], cy: e[1], r: 2.4, fill: INK }];
    })).concat([
      ['-', 'path', { d: 'M51 22L47 12M54 22V11M57 22L61 12', fill: 'none' }],
      ['body', 'path', { d: 'M44 92C35 82 37 66 45 58 51 54 58 57 60 66 62 78 58 88 51 92z' }],
      ['neck', 'path', { d: 'M47 60C43 48 43 36 47 28 51 23 58 25 58 31 56 41 54 50 56 60z' }],
      ['head', 'circle', { cx: 53, cy: 27, r: 6.5 }],
      ['-', 'path', { d: 'M59 26L66 28 59 30z', fill: INK }],
      ['wing', 'path', { d: 'M48 67C55 65 61 72 59 82 55 88 48 86 46 80 45 74 46 70 48 67z' }],
      ['ground', 'rect', { x: 0, y: 92, width: 100, height: 8 }]
    ]) },

    // A star pattern, as on tiles and screens: two squares, an octagon, a centre
    star: { en: 'Star pattern', hi: 'सितारा', parts: [
      ['bg', 'rect', { x: 0, y: 0, width: 100, height: 100 }],
      ['square', 'rect', { x: 20, y: 20, width: 60, height: 60 }],
      ['diamond', 'path', { d: 'M50 8L92 50 50 92 8 50z' }],
      ['octagon', 'path', { d: 'M59.6 26.9 73.1 40.4 73.1 59.6 59.6 73.1 40.4 73.1 26.9 59.6 26.9 40.4 40.4 26.9z' }],
      ['centre', 'circle', { cx: 50, cy: 50, r: 11 }]
    ] },

    flower: { en: 'Flower', hi: 'फूल', parts: [
      ['bg', 'rect', { x: 0, y: 0, width: 100, height: 100 }],
      ['stem', 'path', { d: 'M46.5 40H53.5V77H46.5z' }],
      ['leafL', 'path', { d: 'M47 70C38 58 24 60 19 66 27 75 40 77 47 70z' }],
      ['leafR', 'path', { d: 'M53 63C62 51 76 53 81 59 73 68 60 70 53 63z' }]
    ].concat(ring(5, 0, function (i, a) {
      return ['petal' + i, 'ellipse', { cx: 50, cy: 17, rx: 9, ry: 12.5, transform: 'rotate(' + a + ' 50 30)' }];
    })).concat([
      ['middle', 'circle', { cx: 50, cy: 30, r: 9 }],
      ['rim', 'rect', { x: 29, y: 76, width: 42, height: 8, rx: 2 }],
      ['pot', 'path', { d: 'M33 84H67L62 97H38z' }]
    ]) },

    house: { en: 'House', hi: 'घर', parts: [
      ['sky', 'rect', { x: 0, y: 0, width: 100, height: 72 }],
      ['sun', 'circle', { cx: 84, cy: 15, r: 9 }],
      ['cloud', 'path', { d: 'M17 25' + CLOUD }],
      ['ground', 'rect', { x: 0, y: 72, width: 100, height: 28 }],
      ['walk', 'path', { d: 'M44 84H56L63 100H37z' }],
      ['chimney', 'rect', { x: 63, y: 20, width: 9, height: 18 }],
      ['roof', 'path', { d: 'M13 46L50 19 87 46z' }],
      ['wall', 'rect', { x: 21, y: 46, width: 58, height: 38 }],
      ['door', 'rect', { x: 43, y: 61, width: 14, height: 23 }],
      ['windowL', 'rect', { x: 27, y: 53, width: 12, height: 12 }],
      ['windowR', 'rect', { x: 61, y: 53, width: 12, height: 12 }]
    ] },

    butterfly: { en: 'Butterfly', hi: 'तितली', parts: [
      ['bg', 'rect', { x: 0, y: 0, width: 100, height: 100 }],
      ['-', 'path', { d: 'M48 20C45 13 41 9 35 8M52 20C55 13 59 9 65 8', fill: 'none' }],
      ['wingUL', 'path', { d: 'M48 40C30 8 4 12 9 36 12 51 32 55 48 50z' }],
      ['wingUR', 'path', { d: 'M52 40C70 8 96 12 91 36 88 51 68 55 52 50z' }],
      ['wingLL', 'path', { d: 'M48 53C29 52 12 63 19 80 26 92 45 81 48 63z' }],
      ['wingLR', 'path', { d: 'M52 53C71 52 88 63 81 80 74 92 55 81 52 63z' }],
      ['spotUL', 'circle', { cx: 26, cy: 32, r: 7 }],
      ['spotUR', 'circle', { cx: 74, cy: 32, r: 7 }],
      ['spotLL', 'circle', { cx: 31, cy: 72, r: 5.5 }],
      ['spotLR', 'circle', { cx: 69, cy: 72, r: 5.5 }],
      ['body', 'ellipse', { cx: 50, cy: 51, rx: 5, ry: 23 }],
      ['head', 'circle', { cx: 50, cy: 23, r: 6 }]
    ] },

    kite: { en: 'Kite', hi: 'पतंग', parts: [
      ['sky', 'rect', { x: 0, y: 0, width: 100, height: 100 }],
      ['cloudL', 'path', { d: 'M13 21' + CLOUD }],
      ['cloudR', 'path', { d: 'M76 77' + CLOUD }],
      ['-', 'path', { d: 'M50 92C58 96 64 90 72 94S88 99 98 97', fill: 'none' }],
      ['topL', 'path', { d: 'M50 7L19 42H50z' }],
      ['topR', 'path', { d: 'M50 7L81 42H50z' }],
      ['bottomL', 'path', { d: 'M19 42L50 80V42z' }],
      ['bottomR', 'path', { d: 'M81 42L50 80V42z' }],
      ['patch', 'circle', { cx: 50, cy: 42, r: 8 }],
      ['tail', 'path', { d: 'M50 78L61 93H39z' }]
    ] },

    diya: { en: 'Diya', hi: 'दीया', parts: [
      ['bg', 'rect', { x: 0, y: 0, width: 100, height: 100 }],
      ['flame', 'path', { d: 'M50 8C61 25 63 38 50 47 37 38 39 25 50 8z' }],
      ['flameCore', 'path', { d: 'M50 23C56 31 56 39 50 44 44 39 44 31 50 23z' }],
      ['bowl', 'path', { d: 'M12 52H88C86 72 70 82 50 82 30 82 14 72 12 52z' }],
      ['oil', 'ellipse', { cx: 50, cy: 52, rx: 38, ry: 5.5 }],
      ['dotL', 'circle', { cx: 32, cy: 64, r: 5 }],
      ['dotM', 'circle', { cx: 50, cy: 68, r: 5 }],
      ['dotR', 'circle', { cx: 68, cy: 64, r: 5 }],
      ['stand', 'path', { d: 'M38 82H62L66 91H34z' }],
      ['plate', 'rect', { x: 20, y: 91, width: 60, height: 7, rx: 3.5 }]
    ] },

    lotus: { en: 'Lotus', hi: 'कमल', parts: [
      ['sky', 'rect', { x: 0, y: 0, width: 100, height: 100 }],
      ['water', 'rect', { x: 0, y: 72, width: 100, height: 28 }],
      ['padL', 'ellipse', { cx: 20, cy: 84, rx: 17, ry: 7 }],
      ['padR', 'ellipse', { cx: 80, cy: 88, rx: 17, ry: 7 }],
      ['backL', 'path', { d: 'M50 71C29 67 12 51 10 33 27 37 43 50 50 71z' }],
      ['backR', 'path', { d: 'M50 71C71 67 88 51 90 33 73 37 57 50 50 71z' }],
      ['midL', 'path', { d: 'M50 71C35 61 28 40 32 20 43 30 50 47 50 71z' }],
      ['midR', 'path', { d: 'M50 71C65 61 72 40 68 20 57 30 50 47 50 71z' }],
      ['centre', 'path', { d: 'M50 71C41 56 41 29 50 10 59 29 59 56 50 71z' }],
      ['base', 'path', { d: 'M33 70H67C63 77 57 79 50 79 43 79 37 77 33 70z' }]
    ] },

    rangoli: { en: 'Rangoli', hi: 'रंगोली', parts: [
      ['bg', 'rect', { x: 0, y: 0, width: 100, height: 100 }]
    ].concat(ring(8, 0, function (i, a) {
      return ['outer' + i, 'path', { d: 'M50 4C58 12 58 21 50 28 42 21 42 12 50 4z', transform: 'rotate(' + a + ' 50 50)' }, 'outer' + (i % 2)];
    })).concat(ring(8, 22.5, function (i, a) {
      return ['dot' + i, 'circle', { cx: 50, cy: 11, r: 5, transform: 'rotate(' + a + ' 50 50)' }, 'dot' + (i % 2)];
    })).concat([
      ['ring', 'circle', { cx: 50, cy: 50, r: 26 }]
    ]).concat(ring(8, 22.5, function (i, a) {
      return ['inner' + i, 'path', { d: 'M50 25C57 30 57 37 50 42 43 37 43 30 50 25z', transform: 'rotate(' + a + ' 50 50)' }, 'inner' + (i % 2)];
    })).concat([
      ['middle', 'circle', { cx: 50, cy: 50, r: 9 }]
    ]) }
  };

  // Which pictures each language colours, and in what order, is in js/levels/colouring.js.

  // A gentle nudge, and the only one: after this long with nothing coloured at the start of a
  // picture, the chosen colour glows and the status line says again to tap the picture. Pausing is
  // part of the pleasure here, so there is no more help than that (the research's advice).
  const NUDGE_S = 60;


  function colourName(value) {
    const c = COLOURS.filter(function (x) { return x.value === value; })[0] || COLOURS[0];
    return SG.name(c);
  }

  // Draws a picture with its colours. `live`: every part is a control (focusable, labelled).
  function draw(picture, fills, className, live) {
    let n = 0;
    const counted = {};
    const nodes = picture.parts.map(function (p) {
      const attrs = Object.assign({}, p[2]);
      if (p[0] === '-') {
        attrs.stroke = INK;
        attrs['stroke-width'] = 1.4;
        attrs['stroke-linecap'] = 'round';
        attrs['pointer-events'] = 'none';
        return svg(p[1], attrs);
      }
      attrs.fill = fills[p[0]] || BLANK;
      attrs.stroke = INK;
      attrs['stroke-width'] = 1.3;
      attrs['stroke-linejoin'] = 'round';
      attrs['data-part'] = p[0];
      if (p[3]) attrs['data-group'] = p[3];
      if (live) {
        const id = p[3] || p[0];
        if (!counted[id]) {
          counted[id] = ++n;
          attrs.tabindex = '0';
          attrs.role = 'button';
          attrs['aria-label'] = SG.t('col.part', n);
        }
        attrs.class = 'col-part';
      }
      return svg(p[1], attrs);
    });
    return svg('svg', { class: className, viewBox: '0 0 100 100', 'aria-hidden': live ? 'false' : 'true' }, nodes);
  }

  function mount(stage) {
    const t = SG.t;
    const ramp = SG.levels('colouring', { cycle: true });

    let picture, fills, history, colour, pressedPart, pointerId, finished, booth, spreads = 0, nudgeTimer = null;
    let layoutEl, pictureBox, pictureSvg, palette, swatches, tools, statusEl, currentEl;

    function render() {
      stage.textContent = '';
      statusEl = el('p', { class: 'status col-status', role: 'status' });
      // The colour on the brush, always in view beside the words that name it.
      currentEl = el('span', { class: 'col-current', 'aria-hidden': 'true' });

      pictureSvg = draw(picture, fills, 'col-picture', true);
      pictureSvg.setAttribute('role', 'group');
      pictureSvg.setAttribute('aria-label', t('col.picture'));
      pictureSvg.addEventListener('pointerdown', onDown);
      pictureSvg.addEventListener('pointerup', onUp);
      pictureSvg.addEventListener('pointercancel', function () { pressedPart = null; pointerId = null; });
      pictureSvg.addEventListener('keydown', onKey);
      pictureBox = el('div', { class: 'col-picture-box' }, [pictureSvg]);

      swatches = COLOURS.map(function (c) {
        const button = el('button', {
          class: 'col-swatch pressable' + (c.value === BLANK ? ' col-swatch-white' : ''),
          type: 'button',
          'aria-label': SG.name(c)
        }, [SG.icon('check')]);
        button.style.setProperty('--swatch', c.value);
        SG.onTap(button, function () { choose(c.value); });
        return button;
      });
      palette = el('div', { class: 'col-palette', role: 'group', 'aria-label': t('col.palette') }, swatches);

      const undoBtn = SG.iconButton('btn btn-secondary col-undo', 'undo', t('col.undo'));
      SG.onTap(undoBtn, undo);
      const finishBtn = SG.iconButton('btn col-finish', 'check', t('col.finish'));
      SG.onTap(finishBtn, finish);
      tools = el('div', { class: 'col-tools' }, [undoBtn, finishBtn]);

      layoutEl = el('div', { class: 'col-layout' }, [
        el('div', { class: 'col-top' }, [currentEl, statusEl]),
        pictureBox,
        el('div', { class: 'col-side' }, [palette, tools])
      ]);
      stage.appendChild(layoutEl);
      showChosen();
      statusEl.textContent = t('col.colour', colourName(colour));
    }

    // The picture gets all the room the palette leaves.
    function layout() {
      if (!pictureBox) return;
      const sideBySide = SG.sideBySide();
      const top = pictureBox.getBoundingClientRect().top + window.pageYOffset;
      const side = layoutEl.querySelector('.col-side');
      const availW = sideBySide ? layoutEl.clientWidth - side.offsetWidth - 28 : layoutEl.clientWidth;
      const availH = SG.bottom() - top - (sideBySide ? 0 : side.offsetHeight + 16) - 10;
      const size = Math.floor(SG.clamp(Math.min(availW, availH), 120, 760));
      pictureBox.style.width = size + 'px';
      pictureBox.style.height = size + 'px';
    }

    function showChosen() {
      swatches.forEach(function (button, i) {
        button.setAttribute('aria-pressed', String(COLOURS[i].value === colour));
      });
      currentEl.style.setProperty('--swatch', colour);
    }

    function choose(value) {
      colour = value;
      SG.store.set('col.colour', value);
      showChosen();
      SG.sound.tap();
      statusEl.textContent = t('col.colour', colourName(value));
    }

    // The part and, for a group, its matching parts.
    function partsFor(node) {
      const group = node.getAttribute('data-group');
      return group ? [].slice.call(pictureSvg.querySelectorAll('[data-group="' + group + '"]')) : [node];
    }

    function paint(node, e) {
      const nodes = partsFor(node);
      const before = nodes.map(function (n) { return fills[n.getAttribute('data-part')] || BLANK; });
      if (before.every(function (c) { return c === colour; })) return; // already this colour: nothing to undo
      history.push(nodes.map(function (n, i) { return { part: n.getAttribute('data-part'), was: before[i] }; }));
      nodes.forEach(function (n) {
        fills[n.getAttribute('data-part')] = colour;
        n.setAttribute('fill', colour);
      });
      swatches.forEach(function (b) { b.classList.remove('cue-look'); });
      if (e && nodes.length === 1) spread(node, before[0], e);
      SG.sound.good(SG.rand(8));
      statusEl.textContent = t('col.colour', colourName(colour));
    }

    // The new colour spreads out from the finger. The part already has its new colour; a copy of
    // it in the old colour lies on top, and a growing hole is cut in that copy until it is gone.
    function spread(node, was, e) {
      if (SG.reducedMotion() || !node.getScreenCTM) return;
      const at = pictureSvg.createSVGPoint();
      at.x = e.clientX;
      at.y = e.clientY;
      const p = at.matrixTransform(node.getScreenCTM().inverse()); // in the part's own drawing space
      const id = 'col-spread-' + (++spreads);
      const hole = svg('circle', { class: 'col-hole', cx: p.x, cy: p.y, r: 110, fill: '#000000' });
      const mask = svg('mask', { id: id, maskUnits: 'userSpaceOnUse', x: -60, y: -60, width: 220, height: 220 }, [
        svg('rect', { x: -60, y: -60, width: 220, height: 220, fill: '#FFFFFF' }),
        hole
      ]);
      const cover = node.cloneNode(false);
      ['tabindex', 'role', 'aria-label', 'data-part', 'data-group', 'class'].forEach(function (a) { cover.removeAttribute(a); });
      cover.setAttribute('fill', was);
      cover.setAttribute('mask', 'url(#' + id + ')');
      cover.setAttribute('pointer-events', 'none');
      pictureSvg.appendChild(mask);
      node.parentNode.insertBefore(cover, node.nextSibling);
      let gone = false;
      function end() {
        if (gone) return;
        gone = true;
        cover.remove();
        mask.remove();
      }
      hole.addEventListener('animationend', end);
      setTimeout(end, 900); // in case the animation never runs
    }

    // The part under the finger when it came down is the one that gets coloured, however much the
    // finger drifts before lifting - a tremor never colours the part next door.
    function onDown(e) {
      if (pointerId !== null) return; // a resting palm or second finger is ignored
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const node = e.target.closest && e.target.closest('[data-part]');
      if (!node) return;
      e.preventDefault();
      pointerId = e.pointerId;
      pressedPart = node;
    }

    function onUp(e) {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      const node = pressedPart;
      pressedPart = null;
      if (node) paint(node, e);
    }

    function onKey(e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const node = e.target.closest && e.target.closest('[data-part]');
      if (!node) return;
      e.preventDefault();
      paint(node);
    }

    function undo() {
      const step = history.pop();
      if (!step) {
        statusEl.textContent = t('col.nothingToUndo');
        return;
      }
      step.forEach(function (s) {
        if (s.was === BLANK) delete fills[s.part];
        else fills[s.part] = s.was;
        pictureSvg.querySelector('[data-part="' + s.part + '"]').setAttribute('fill', s.was);
      });
      SG.sound.tap();
      statusEl.textContent = t('col.undone');
    }

    function coloured() {
      return Object.keys(fills).filter(function (k) { return fills[k] !== BLANK; }).length;
    }

    function finish() {
      if (!coloured()) {
        statusEl.textContent = t('col.empty');
        return;
      }
      SG.sound.win();
      finished = true;
      clearTimeout(nudgeTimer);
      ramp.finished('easy'); // (nothing to get wrong: on to the next picture)
      showFinished();
    }

    // The finished picture, with a photo button: a selfie with the masterpiece
    function showFinished() {
      if (booth) { booth.stop(); booth = null; }
      const panel = SG.winPanel('', null, nextRound, {
        title: t('col.doneTitle'),
        art: draw(picture, fills, 'col-finished', false),
        next: t('col.next'),
        photo: function () { booth = SG.photoBooth(stage, draw(picture, fills, '', false), showFinished); },
        other: { text: t('col.keep'), icon: 'back', onTap: keepColouring }
      });
      stage.textContent = '';
      pictureBox = null;
      stage.appendChild(panel);
      panel.querySelector('.panel-title').focus();
    }

    // Back to the same picture, as it was left
    function keepColouring() {
      if (booth) { booth.stop(); booth = null; }
      finished = false;
      render();
      layout();
    }

    // A clean, white picture: the next one along
    function startRound() {
      picture = PICTURES[ramp.now().picture];
      fills = {};
      history = [];
      keepColouring();
      clearTimeout(nudgeTimer);
      nudgeTimer = setTimeout(nudge, NUDGE_S * 1000);
    }

    function nudge() {
      if (finished || coloured() || !swatches) return;
      if (!stage.isConnected || stage.closest('[hidden]')) { nudgeTimer = setTimeout(nudge, 5000); return; }
      const chosen = swatches[COLOURS.findIndex(function (c) { return c.value === colour; })];
      if (chosen) chosen.classList.add('cue-look');
      statusEl.textContent = t('col.colour', colourName(colour));
    }

    function nextRound() {
      ramp.next();
      startRound();
    }

    pointerId = null;
    colour = SG.store.get('col.colour', COLOURS[0].value);
    if (!COLOURS.some(function (c) { return c.value === colour; })) colour = COLOURS[0].value;
    window.addEventListener('resize', layout);
    startRound();

    return {
      resize: layout,
      underWay: function () { return !finished && coloured() > 0; },
      destroy: function () {
        if (booth) booth.stop();
        clearTimeout(nudgeTimer);
        window.removeEventListener('resize', layout);
      },
      nudge: nudge, // for the playtest
      // for the playtest: colour every part and press "I'm Finished", or go to a picture
      finish: function () {
        picture.parts.forEach(function (p, i) { if (p[0] !== '-') fills[p[0]] = COLOURS[i % 11].value; });
        finish();
      },
      step: function (i) {
        ramp.set(i);
        startRound();
      }
    };
  }

  // A half-coloured flower in a frame, and a brush with paint on it.
  // `opts.demo`: a hand taps the white petal and it fills with red.
  function illustration(opts) {
    const fills = { petal0: '#E53935', petal1: '#FB8C00', petal2: '#E53935', petal3: '#FB8C00', middle: '#FDD835', leafL: '#9CCC65', stem: '#2E7D32' };
    const flower = draw(PICTURES.flower, fills, '', false);
    const demo = opts && opts.demo;
    if (demo) flower.querySelector('[data-part="petal4"]').setAttribute('class', 'demo-fill');
    flower.removeAttribute('class');
    flower.setAttribute('x', 10);
    flower.setAttribute('y', 10);
    flower.setAttribute('width', 66);
    flower.setAttribute('height', 66);
    return svg('svg', { class: 'illus', viewBox: '0 0 120 90', 'aria-hidden': 'true' }, [
      svg('rect', { x: 6, y: 6, width: 74, height: 74, rx: 10, fill: '#FFFFFF', class: 'stroke-deep', 'stroke-width': 3 }),
      flower,
      svg('ellipse', { cx: 94, cy: 80, rx: 16, ry: 6, class: 'fill-accent' }),
      svg('g', { transform: 'rotate(30 100 40)' }, [
        svg('rect', { x: 95.5, y: 2, width: 9, height: 46, rx: 4.5, fill: '#A0652A', stroke: INK, 'stroke-width': 2 }),
        svg('rect', { x: 94.5, y: 46, width: 11, height: 10, rx: 2, fill: '#CFD8DC', stroke: INK, 'stroke-width': 2 }),
        svg('path', { d: 'M94.5 56H105.5L104 68C102 74 98 74 96 68Z', class: 'fill-accent', stroke: INK, 'stroke-width': 2, 'stroke-linejoin': 'round' })
      ])
    ].concat(demo ? [SG.demoHand(35, 27, 'tap')] : []));
  }

  SG.registerGame({
    key: 'colouring',
    text: 'col',
    mount: mount,
    illustration: illustration
  });

  SG.colouring = { pictures: PICTURES, draw: draw, nudgeSeconds: NUDGE_S }; // for the playtest and tests/check-levels.mjs
})(window.SG);
