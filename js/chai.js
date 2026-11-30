// Making Chai: a kitchen with the pan on the stove, and everything that goes in it on a shelf
// below. Slide each thing into the pan - or just tap it - in the order it goes in, and watch: the
// water pours in and the gas lights, the tea leaves colour it, the milk boils up... and at the end
// the chai is poured into cups. Then other everyday recipes - each language has its own, in its
// own order (js/levels/chai.js): sharbat, lassi, buttermilk, nimbu pani, khichdi, filter coffee,
// sheer khurma, masala chai.
// Sequencing from everyday memory that runs deep, and a controlled slide of the hand.
//
// Nothing is ever wrong: something that does not go in yet floats back to its place with a little
// shake ("not yet"), and after a second try a hand points at one that does. Where kitchens really
// do it either way (sugar with the tea leaves, or with the milk), either way is right.
(function (SG) {
  'use strict';

  const el = SG.el;
  const svg = SG.svg;
  const INK = '#1F2A44';

  // ---------- The things on the shelf, drawn on a 100 x 100 grid ----------

  function shape(tag, attrs) {
    return svg(tag, Object.assign({ stroke: INK, 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, attrs));
  }
  function bowl(heap, heapColour, dots) {
    return [
      shape('path', { d: 'M24 54C28 30 72 30 76 54Z', fill: heapColour }),
      shape('path', { d: 'M12 54H88C86 76 70 88 50 88 30 88 14 76 12 54Z', fill: '#4DB6AC' }),
      shape('path', { d: 'M22 66H78', stroke: '#FFFFFF', 'stroke-opacity': 0.7, 'stroke-width': 3 })
    ].concat(dots.map(function (d) { return svg('ellipse', { cx: d[0], cy: d[1], rx: 3.2, ry: 1.8, fill: heap, transform: 'rotate(' + d[2] + ' ' + d[0] + ' ' + d[1] + ')' }); }));
  }
  const GRAINS = [[40, 44, 20], [52, 40, -30], [60, 47, 10], [46, 50, -10], [34, 51, 40], [66, 52, -40], [56, 34, 60]];

  const DRAW = {
    // A steel jug of water, with a handle and a spout
    water: function () {
      return [
        shape('path', { d: 'M28 36C8 36 8 72 28 74', fill: 'none', 'stroke-width': 9 }),
        svg('path', { d: 'M28 36C8 36 8 72 28 74', fill: 'none', stroke: '#B0BEC5', 'stroke-width': 4, 'stroke-linecap': 'round' }),
        shape('path', { d: 'M64 24L88 14L78 38Z', fill: '#B0BEC5' }),
        shape('path', { d: 'M28 24H72L78 84C78 88 75 91 71 91H29C25 91 22 88 22 84Z', fill: '#CFD8DC' }),
        shape('ellipse', { cx: 50, cy: 24, rx: 22, ry: 5.5, fill: '#4FA3E0', 'stroke-width': 2.5 }),
        svg('path', { d: 'M33 36L30 80', stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round' }),
        shape('path', { d: 'M52 44C59 54 62 60 62 65 62 72 57 77 52 77 47 77 42 72 42 65 42 60 45 54 52 44Z', fill: '#4FA3E0', 'stroke-width': 2.5 })
      ];
    },
    // A red tin of tea, with a leaf on its label
    tea: function () {
      return [
        shape('rect', { x: 24, y: 28, width: 52, height: 62, rx: 6, fill: '#C0392B' }),
        shape('rect', { x: 20, y: 18, width: 60, height: 14, rx: 5, fill: '#8E2A20' }),
        shape('ellipse', { cx: 50, cy: 60, rx: 18, ry: 16, fill: '#FFF8E1', 'stroke-width': 2.5 }),
        shape('path', { d: 'M40 68C38 54 50 46 62 50 62 62 52 70 40 68Z', fill: '#2E7D32', 'stroke-width': 2 }),
        svg('path', { d: 'M41 67L57 54', stroke: '#A5D6A7', 'stroke-width': 2, 'stroke-linecap': 'round' })
      ];
    },
    // A glass bottle of milk with a blue cap
    milk: function () {
      return [
        shape('path', { d: 'M38 22H62V32C62 38 72 42 72 54V86C72 90 69 92 65 92H35C31 92 28 90 28 86V54C28 42 38 38 38 32Z', fill: '#FFFFFF' }),
        shape('rect', { x: 36, y: 10, width: 28, height: 12, rx: 3, fill: '#1E88E5' }),
        shape('rect', { x: 28, y: 58, width: 44, height: 18, fill: '#90CAF9', 'stroke-width': 2.5 }),
        svg('path', { d: 'M34 50V84', stroke: '#E3F2FD', 'stroke-width': 4, 'stroke-linecap': 'round' })
      ];
    },
    // A bowl heaped with sugar
    sugar: function () {
      return bowl('#B0BEC5', '#FFFFFF', [[44, 44, 0], [56, 40, 0], [50, 49, 0], [62, 48, 0], [38, 50, 0]]).concat([
        svg('path', { d: 'M70 22V32M65 27H75M28 28V34M25 31H31', stroke: '#F5B301', 'stroke-width': 3, 'stroke-linecap': 'round' })
      ]);
    },
    // Two cups on saucers, ready to pour into
    cups: function () {
      function cup(x, y) {
        return [
          shape('ellipse', { cx: x, cy: y + 30, rx: 22, ry: 5, fill: '#FFFFFF', 'stroke-width': 2.5 }),
          shape('path', { d: 'M' + (x + 14) + ' ' + (y + 6) + 'C' + (x + 26) + ' ' + (y + 6) + ' ' + (x + 26) + ' ' + (y + 20) + ' ' + (x + 12) + ' ' + (y + 20), fill: 'none', 'stroke-width': 3.5 }),
          shape('path', { d: 'M' + (x - 16) + ' ' + y + 'H' + (x + 16) + 'L' + (x + 12) + ' ' + (y + 28) + 'H' + (x - 12) + 'Z', fill: '#FFFFFF' }),
          svg('path', { d: 'M' + (x - 12) + ' ' + (y + 8) + 'H' + (x + 12), stroke: '#E57373', 'stroke-width': 3 })
        ];
      }
      return cup(32, 50).concat(cup(64, 36));
    },
    // A knobbly piece of adrak
    ginger: function () {
      return [
        shape('path', { d: 'M18 62C14 50 26 44 34 48 36 36 50 32 56 42 62 32 78 34 78 46 90 50 88 66 76 68 70 78 56 76 50 70 42 78 26 76 24 68 20 68 18 64 18 62Z', fill: '#E6C07B' }),
        svg('path', { d: 'M36 58C40 62 44 62 48 58M60 54C62 58 66 60 70 58', fill: 'none', stroke: '#A67C3D', 'stroke-width': 2.5, 'stroke-linecap': 'round' })
      ];
    },
    // Three green elaichi pods
    elaichi: function () {
      return [[34, 56, -30], [52, 44, 10], [66, 62, 40]].reduce(function (out, p) {
        return out.concat([
          shape('ellipse', { cx: p[0], cy: p[1], rx: 11, ry: 20, fill: '#8BC34A', transform: 'rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')' }),
          svg('path', { d: 'M' + p[0] + ' ' + (p[1] - 14) + 'V' + (p[1] + 14), stroke: '#33691E', 'stroke-width': 2, 'stroke-linecap': 'round', transform: 'rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')' })
        ]);
      }, []);
    },
    // Half a lemon, cut to show its segments, with the other half behind
    lemon: function () {
      const parts = [
        shape('ellipse', { cx: 36, cy: 44, rx: 22, ry: 18, fill: '#FDD835' }),
        shape('circle', { cx: 58, cy: 58, r: 28, fill: '#FDD835' }),
        svg('circle', { cx: 58, cy: 58, r: 21, fill: '#FFF59D', stroke: '#F9A825', 'stroke-width': 2 })
      ];
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        parts.push(svg('path', { d: 'M58 58L' + (58 + 20 * Math.cos(a)).toFixed(1) + ' ' + (58 + 20 * Math.sin(a)).toFixed(1), stroke: '#F9A825', 'stroke-width': 2 }));
      }
      return parts;
    },
    // A salt shaker
    salt: function () {
      return [
        shape('path', { d: 'M32 36H68L72 88H28Z', fill: '#FFFFFF' }),
        shape('path', { d: 'M31 56H69L72 88H28Z', fill: '#ECEFF1', 'stroke-width': 0 }),
        shape('path', { d: 'M32 36H68L72 88H28Z', fill: 'none' }),
        shape('path', { d: 'M34 36C34 20 66 20 66 36Z', fill: '#B0BEC5' }),
        svg('path', { d: 'M44 28H44.1M50 25H50.1M56 28H56.1', stroke: INK, 'stroke-width': 4, 'stroke-linecap': 'round' })
      ];
    },
    // A steel spoon, for stirring
    spoon: function () {
      return [
        shape('path', { d: 'M40 58L76 90', 'stroke-width': 11 }),
        svg('path', { d: 'M40 58L76 90', stroke: '#CFD8DC', 'stroke-width': 5, 'stroke-linecap': 'round' }),
        shape('ellipse', { cx: 32, cy: 34, rx: 14, ry: 22, fill: '#CFD8DC', transform: 'rotate(-42 32 34)' }),
        svg('ellipse', { cx: 30, cy: 32, rx: 5, ry: 10, fill: '#FFFFFF', transform: 'rotate(-42 30 32)' })
      ];
    },
    rice: function () { return bowl('#B0BEC5', '#FFFFFF', GRAINS); },
    dal: function () { return bowl('#C98A12', '#F7C948', GRAINS); },
    // A little bowl of haldi
    haldi: function () {
      return [
        shape('path', { d: 'M28 58C32 40 68 40 72 58Z', fill: '#F4A300' }),
        shape('path', { d: 'M20 58H80C78 76 66 84 50 84 34 84 22 76 20 58Z', fill: '#A1887F' }),
        svg('path', { d: 'M28 68H72', stroke: '#FFFFFF', 'stroke-opacity': 0.6, 'stroke-width': 3 })
      ];
    },
    // A jar of golden ghee
    ghee: function () {
      return [
        shape('rect', { x: 26, y: 30, width: 48, height: 58, rx: 10, fill: '#FFF3C4' }),
        shape('path', { d: 'M28 50H72V78C72 84 68 88 62 88H38C32 88 28 84 28 78Z', fill: '#F6C744', 'stroke-width': 0 }),
        shape('rect', { x: 26, y: 30, width: 48, height: 58, rx: 10, fill: 'none' }),
        shape('rect', { x: 22, y: 16, width: 56, height: 16, rx: 4, fill: '#C62828' }),
        svg('path', { d: 'M34 56V80', stroke: '#FFFFFF', 'stroke-opacity': 0.7, 'stroke-width': 4, 'stroke-linecap': 'round' })
      ];
    },
    // A clay pot of thick white dahi
    curd: function () {
      return [
        shape('path', { d: 'M22 46H78L72 84C70 90 64 92 50 92 36 92 30 90 28 84Z', fill: '#B5652D' }),
        svg('path', { d: 'M25 62H75', stroke: '#8A4A1E', 'stroke-width': 3 }),
        shape('path', { d: 'M30 46C32 32 68 32 70 46Z', fill: '#FFFFFF' }),
        shape('ellipse', { cx: 50, cy: 46, rx: 29, ry: 7, fill: '#FFFDF5' }),
        svg('path', { d: 'M38 40C44 36 54 36 60 39', fill: 'none', stroke: '#ECE6D6', 'stroke-width': 3, 'stroke-linecap': 'round' })
      ];
    },
    // A bowl of jeera
    jeera: function () { return bowl('#4E3420', '#B48A5A', GRAINS.concat([[44, 36, 30], [62, 40, -20]])); },
    // A tin of coffee, with a coffee bean on its label
    coffee: function () {
      return [
        shape('rect', { x: 24, y: 28, width: 52, height: 62, rx: 6, fill: '#6D4C41' }),
        shape('rect', { x: 20, y: 18, width: 60, height: 14, rx: 5, fill: '#3E2723' }),
        shape('ellipse', { cx: 50, cy: 60, rx: 18, ry: 16, fill: '#FFF8E1', 'stroke-width': 2.5 }),
        shape('ellipse', { cx: 50, cy: 60, rx: 8, ry: 11, fill: '#4E342E', 'stroke-width': 2, transform: 'rotate(25 50 60)' }),
        svg('path', { d: 'M47 51C53 57 47 63 53 69', fill: 'none', stroke: '#FFF8E1', 'stroke-width': 2, 'stroke-linecap': 'round' })
      ];
    },
    // A bottle of rose sharbat, with a flower on its label
    syrup: function () {
      return [
        shape('path', { d: 'M40 22H60V32C60 38 70 42 70 54V86C70 90 67 92 63 92H37C33 92 30 90 30 86V54C30 42 40 38 40 32Z', fill: '#D81B60' }),
        shape('rect', { x: 38, y: 10, width: 24, height: 12, rx: 3, fill: '#F5B301' }),
        shape('rect', { x: 30, y: 58, width: 40, height: 20, fill: '#FFFFFF', 'stroke-width': 2.5 }),
        svg('circle', { cx: 46, cy: 66, r: 3.2, fill: '#EC407A' }), svg('circle', { cx: 54, cy: 66, r: 3.2, fill: '#EC407A' }),
        svg('circle', { cx: 50, cy: 62, r: 3.2, fill: '#EC407A' }), svg('circle', { cx: 50, cy: 70, r: 3.2, fill: '#EC407A' }),
        svg('circle', { cx: 50, cy: 66, r: 2.2, fill: '#F5B301' }),
        svg('path', { d: 'M36 46V54', stroke: '#F8BBD0', 'stroke-width': 4, 'stroke-linecap': 'round' })
      ];
    },
    // A nest of fine golden sewaiyan
    sewaiyan: function () {
      const parts = [shape('ellipse', { cx: 50, cy: 58, rx: 36, ry: 26, fill: '#F7E3B5' })];
      [[-24, 8, -8], [-16, 14, -2], [-8, 20, 6], [0, 12, -4], [8, 18, 8], [16, 10, 2], [-20, -2, 10], [4, 2, -6]].forEach(function (s) {
        parts.push(svg('path', { d: 'M' + (36 + s[0]) + ' ' + (56 + s[2]) + 'C' + (44 + s[0]) + ' ' + (36 + s[2]) + ' ' + (60 + s[1]) + ' ' + (36 + s[2]) + ' ' + (66 + s[1]) + ' ' + (54 + s[2]), fill: 'none', stroke: '#C98A2E', 'stroke-width': 2.4, 'stroke-linecap': 'round' }));
      });
      return parts;
    },
    // Three dates on a small plate
    dates: function () {
      return [
        shape('ellipse', { cx: 50, cy: 70, rx: 38, ry: 14, fill: '#ECEFF1' }),
        shape('ellipse', { cx: 36, cy: 60, rx: 10, ry: 16, fill: '#6D3B1F', transform: 'rotate(-30 36 60)' }),
        shape('ellipse', { cx: 54, cy: 56, rx: 10, ry: 16, fill: '#7B4425', transform: 'rotate(10 54 56)' }),
        shape('ellipse', { cx: 68, cy: 64, rx: 9, ry: 15, fill: '#6D3B1F', transform: 'rotate(40 68 64)' }),
        svg('path', { d: 'M51 46C50 52 50 58 52 64', fill: 'none', stroke: '#A0673F', 'stroke-width': 2.5, 'stroke-linecap': 'round' })
      ];
    },
    // A steel thali, to serve on
    plate: function () {
      return [
        shape('ellipse', { cx: 50, cy: 60, rx: 42, ry: 22, fill: '#CFD8DC' }),
        shape('ellipse', { cx: 50, cy: 58, rx: 32, ry: 15, fill: '#ECEFF1', 'stroke-width': 2 }),
        svg('path', { d: 'M22 52C28 46 36 43 44 42', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3, 'stroke-linecap': 'round' })
      ];
    }
  };

  // Each thing: its name, and how it goes into the pan.
  //   pour: 'liquid' (a stream), 'drops', 'dry' (bits falling), 'stir', or 'serve' (the last step)
  const ITEMS = {
    water: { en: 'Water', hi: 'पानी', pour: 'liquid', colour: '#6EC1F0' },
    tea: { en: 'Tea leaves', hi: 'चायपत्ती', pour: 'dry', colour: '#4E342E' },
    milk: { en: 'Milk', hi: 'दूध', pour: 'liquid', colour: '#FFFFFF' },
    sugar: { en: 'Sugar', hi: 'चीनी', pour: 'dry', colour: '#FFFFFF' },
    cups: { en: 'Cups', hi: 'कप', pour: 'serve' },
    ginger: { en: 'Ginger', hi: 'अदरक', pour: 'dry', colour: '#E6C07B' },
    elaichi: { en: 'Elaichi', hi: 'इलायची', pour: 'dry', colour: '#8BC34A' },
    lemon: { en: 'Lemon', hi: 'नींबू', pour: 'drops', colour: '#FDD835' },
    salt: { en: 'Salt', hi: 'नमक', pour: 'dry', colour: '#FFFFFF' },
    spoon: { en: 'Spoon', hi: 'चम्मच', pour: 'stir' },
    rice: { en: 'Rice', hi: 'चावल', pour: 'dry', colour: '#FFFFFF' },
    dal: { en: 'Dal', hi: 'दाल', pour: 'dry', colour: '#F7C948' },
    haldi: { en: 'Haldi', hi: 'हल्दी', pour: 'dry', colour: '#F4A300' },
    ghee: { en: 'Ghee', hi: 'घी', pour: 'liquid', colour: '#F6C744' },
    plate: { en: 'Plate', hi: 'थाली', pour: 'serve' },
    curd: { en: 'Curd', hi: 'दही', pour: 'liquid', colour: '#FFFFFF' },
    jeera: { en: 'Cumin', hi: 'जीरा', pour: 'dry', colour: '#7A5230' },
    coffee: { en: 'Coffee', hi: 'कॉफ़ी', pour: 'liquid', colour: '#3E2418' },
    syrup: { en: 'Syrup', hi: 'शरबत की बोतल', pour: 'liquid', colour: '#D81B60' },
    sewaiyan: { en: 'Vermicelli', hi: 'सेवइयाँ', pour: 'dry', colour: '#E8C27A' },
    dates: { en: 'Dates', hi: 'खजूर', pour: 'dry', colour: '#6D3B1F' }
  };

  // ---------- The recipes ----------
  // Each step: [thing, what must already be in]. '*': everything else (the last step).
  // `look(has)`: what is in the pan, given what has gone in so far.
  // `garnish`: what sits on a glass at the end ('lemon'); `served`: what is on a pot's thali.
  // Which recipes each language makes, and in what order, is in js/levels/chai.js.
  const TEA = '#8A4B1E', MILKY = '#C98C58';
  const RECIPES = [
    { key: 'chai', en: 'Chai', hi: 'चाय', vessel: 'pan', steps: [
      ['water', []], ['tea', ['water']], ['sugar', ['water']], ['milk', ['tea']], ['cups', '*']
    ], look: chaiLook },
    { key: 'nimbu', en: 'Nimbu Pani', hi: 'नींबू पानी', vessel: 'glass', garnish: 'lemon', steps: [
      ['water', []], ['lemon', []], ['sugar', []], ['salt', []], ['spoon', '*']
    ], look: function (has) {
      return {
        level: has.water ? 0.68 : has.lemon ? 0.08 : 0,
        colour: has.lemon ? '#F1E89A' : '#BFE5FA',
        bits: has.lemon ? ['slice'] : [],
        stirred: !!has.spoon
      };
    } },
    { key: 'khichdi', en: 'Khichdi', hi: 'खिचड़ी', vessel: 'pot', steps: [
      ['rice', []], ['dal', []], ['water', ['rice', 'dal']], ['haldi', ['rice', 'dal']], ['ghee', []], ['plate', '*']
    ], look: function (has) {
      const grains = (has.rice ? 1 : 0) + (has.dal ? 1 : 0);
      return {
        level: has.water ? 0.62 : grains ? 0.14 + grains * 0.1 : has.ghee ? 0.05 : 0,
        colour: has.haldi ? '#E9B737' : has.water ? '#D6E6E0' : has.dal && has.rice ? '#F3E3A8' : has.dal ? '#F7C948' : has.rice ? '#F7F3E8' : '#F6C744',
        bits: (has.rice || has.dal ? ['grains'] : []).concat(has.ghee ? ['ghee'] : []),
        flame: !!has.water,
        hot: !!(has.water && (has.haldi || has.ghee))
      };
    } },
    { key: 'masala', en: 'Masala Chai', hi: 'मसाला चाय', vessel: 'pan', steps: [
      ['water', []], ['ginger', ['water']], ['elaichi', ['water']], ['tea', ['water']], ['sugar', ['water']], ['milk', ['tea']], ['cups', '*']
    ], look: chaiLook },
    // Rose sharbat: the syrup, the water, a stir
    { key: 'sharbat', en: 'Sharbat', hi: 'शरबत', vessel: 'glass', steps: [
      ['water', []], ['syrup', []], ['spoon', '*']
    ], look: function (has) {
      return { level: has.water ? 0.68 : has.syrup ? 0.1 : 0, colour: has.syrup ? '#E8577D' : '#BFE5FA', bits: [], stirred: !!has.spoon };
    } },
    // Sweet lassi: dahi and sugar, thinned with water, whisked
    { key: 'lassi', en: 'Sweet Lassi', hi: 'मीठी लस्सी', vessel: 'glass', steps: [
      ['curd', []], ['sugar', []], ['water', ['curd']], ['spoon', '*']
    ], look: function (has) {
      return { level: has.water ? 0.7 : has.curd ? 0.3 : 0, colour: '#FFF8E7', bits: [], stirred: !!has.spoon };
    } },
    // Spiced buttermilk (chhaas, majjiga, neer mor, ghol...): dahi, water, salt and jeera
    { key: 'chaas', en: 'Buttermilk', hi: 'छाछ', vessel: 'glass', steps: [
      ['curd', []], ['water', ['curd']], ['salt', []], ['jeera', []], ['spoon', '*']
    ], look: function (has) {
      return { level: has.water ? 0.72 : has.curd ? 0.3 : 0, colour: '#F4F6EE', bits: has.jeera ? ['seeds'] : [], stirred: !!has.spoon };
    } },
    // Filter coffee: hot milk, the decoction, sugar
    { key: 'coffee', en: 'Filter Coffee', hi: 'फ़िल्टर कॉफ़ी', vessel: 'pan', steps: [
      ['milk', []], ['coffee', []], ['sugar', []], ['cups', '*']
    ], look: function (has) {
      return {
        level: has.milk ? 0.62 : has.coffee ? 0.22 : 0,
        colour: has.milk && has.coffee ? '#A9744F' : has.coffee ? '#3E2418' : '#FFFFFF',
        bits: [],
        flame: !!has.milk,
        hot: !!(has.milk && has.coffee)
      };
    } },
    // Sheer khurma: sewaiyan fried in ghee, then milk, sugar and dates
    { key: 'sheer', en: 'Sheer Khurma', hi: 'शीर ख़ुरमा', vessel: 'pot', served: 'strands', steps: [
      ['ghee', []], ['sewaiyan', ['ghee']], ['milk', ['sewaiyan']], ['sugar', ['milk']], ['dates', ['milk']], ['plate', '*']
    ], look: function (has) {
      return {
        level: has.milk ? 0.6 : has.sewaiyan ? 0.18 : has.ghee ? 0.05 : 0,
        colour: has.milk ? '#F6E7C8' : has.sewaiyan ? '#E8C27A' : '#F6C744',
        bits: (has.sewaiyan ? ['strands'] : []).concat(has.dates ? ['dates'] : []).concat(has.ghee && !has.milk ? ['ghee'] : []),
        flame: !!has.ghee,
        hot: !!has.milk
      };
    } }
  ];

  function chaiLook(has) {
    return {
      level: has.milk ? 0.78 : has.water ? 0.45 : 0,
      colour: has.milk ? MILKY : has.tea ? TEA : '#9FD4F2',
      bits: (has.tea ? ['leaves'] : []).concat(has.ginger ? ['ginger'] : []).concat(has.elaichi ? ['pods'] : []),
      flame: !!has.water,
      hot: !!has.milk
    };
  }

  const TAP_SLOP = 14;      // px. A press that moves less than this is a tap, not a slide.
  const DROP_SLACK = 50;    // px. Letting go this near the pan still counts as in it.
  const FLY_MS = 420;       // to the pan
  const POUR_MS = 1000;     // tipped over the pan
  const WIN_PAUSE_MS = 2800;
  const GAP = 12;
  const MIN_CARD = 72;      // px. A thing on the shelf is never narrower than this.
  const SIDE_BY_SIDE = '(orientation: landscape) and (max-height: 560px)'; // keep in step with style.css

  // ---------- The kitchen ----------

  let uid = 0;

  // Where things are in the kitchen (on a 400 x 280 picture)
  const VESSELS = {
    // A steel pan on the stove, with a long handle
    pan: { stove: true, rim: { cx: 200, cy: 112, rx: 64, ry: 22 }, mouth: { x: 200, y: 62 },
      body: 'M136 112L142 170Q144 182 158 182H242Q256 182 258 170L264 112A64 22 0 0 1 136 112Z',
      colours: { body: '#B8C2CC', inside: '#76828F', rim: '#E3E8EC' } },
    // A brass pot, with a handle each side
    pot: { stove: true, rim: { cx: 200, cy: 110, rx: 76, ry: 24 }, mouth: { x: 200, y: 58 },
      body: 'M124 110L128 172Q130 182 146 182H254Q270 182 272 172L276 110A76 24 0 0 1 124 110Z',
      colours: { body: '#D9A441', inside: '#8C6A2B', rim: '#F2CD7C' } },
    // A tall glass on the counter
    glass: { stove: false, rim: { cx: 200, cy: 96, rx: 44, ry: 12 }, mouth: { x: 200, y: 50 } }
  };

  // The wall, the window and the counter
  function kitchen() {
    const tiles = [];
    for (let x = 18; x < 400; x += 26) tiles.push('M' + x + ' 126V218');
    for (let y = 126; y < 218; y += 26) tiles.push('M0 ' + y + 'H400');
    return svg('g', { 'aria-hidden': 'true' }, [
      svg('rect', { x: 0, y: 0, width: 400, height: 280, fill: '#FFF3DC' }),
      svg('rect', { x: 0, y: 126, width: 400, height: 92, fill: '#F7E6C4' }),
      svg('path', { d: tiles.join(''), stroke: '#E9D2A6', 'stroke-width': 2 }),
      svg('rect', { x: 24, y: 16, width: 90, height: 74, rx: 5, fill: '#BFE3FA', stroke: '#8A5A2B', 'stroke-width': 5 }),
      svg('circle', { cx: 92, cy: 38, r: 10, fill: '#FFD54F' }),
      svg('path', { d: 'M69 16V90M24 53H114', stroke: '#8A5A2B', 'stroke-width': 4 }),
      svg('rect', { x: 18, y: 88, width: 102, height: 8, rx: 3, fill: '#A86B32' }),
      svg('rect', { x: 0, y: 218, width: 400, height: 12, fill: '#B87A3E' }),
      svg('rect', { x: 0, y: 230, width: 400, height: 50, fill: '#D69D5E' }),
      svg('path', { d: 'M0 230H400', stroke: '#7A4B1E', 'stroke-width': 3 }),
      svg('path', { d: 'M36 248H140M190 262H320M250 244H372', stroke: '#C08448', 'stroke-width': 3, 'stroke-linecap': 'round' })
    ]);
  }

  // The gas stove, with its flame (which lights once there is water in the pan)
  function stove(flame) {
    for (let x = 158; x <= 242; x += 12) {
      flame.appendChild(svg('path', { d: 'M' + (x - 5) + ' 196Q' + x + ' 176 ' + (x + 5) + ' 196Z', fill: '#5B8DEF', stroke: '#2F5FC4', 'stroke-width': 1.5 }));
      flame.appendChild(svg('path', { d: 'M' + (x - 2) + ' 196Q' + x + ' 186 ' + (x + 2) + ' 196Z', fill: '#FFB74D' }));
    }
    return svg('g', { 'aria-hidden': 'true' }, [
      svg('rect', { x: 116, y: 196, width: 168, height: 32, rx: 8, fill: '#3B4252', stroke: INK, 'stroke-width': 3 }),
      svg('rect', { x: 170, y: 205, width: 60, height: 15, rx: 4, fill: '#2A303C' }),
      svg('circle', { cx: 144, cy: 212, r: 7, fill: '#CFD8DC', stroke: INK, 'stroke-width': 2 }),
      svg('circle', { cx: 256, cy: 212, r: 7, fill: '#CFD8DC', stroke: INK, 'stroke-width': 2 }),
      svg('ellipse', { cx: 200, cy: 196, rx: 30, ry: 4, fill: '#1F2A44' }),
      flame,
      // the grate the pan stands on
      svg('path', { d: 'M150 182V196M170 182V196M230 182V196M250 182V196', stroke: INK, 'stroke-width': 4, 'stroke-linecap': 'round' })
    ]);
  }

  // Wisps of steam that rise a few times, then stay
  function steam(x, y, scale) {
    return svg('g', { class: 'ch-steam', transform: 'translate(' + x + ' ' + y + ') scale(' + (scale || 1) + ')' }, [-14, 0, 14].map(function (dx, i) {
      return svg('path', { d: 'M' + dx + ' 0c-6-8 6-12 0-20s6-12 0-20', fill: 'none', stroke: '#B9A88C', 'stroke-width': 3, 'stroke-linecap': 'round', style: 'animation-delay:' + (i * 0.3) + 's' });
    }));
  }

  // The things floating on top: tea leaves, pieces of ginger, elaichi, grains of rice and dal,
  // golden ghee, a slice of lemon. Laid out around (cx, cy) inside rx x ry.
  function bits(kind, cx, cy, rx, ry) {
    const spots = [[-0.6, -0.1], [-0.3, 0.35], [0.05, -0.3], [0.35, 0.2], [0.62, -0.15], [-0.05, 0.5], [0.2, -0.55], [-0.45, -0.45]];
    const at = function (s) { return [cx + s[0] * rx, cy + s[1] * ry]; };
    if (kind === 'slice') {
      return [svg('g', { transform: 'translate(' + (cx + 12) + ' ' + cy + ') scale(1 0.45)' }, [
        svg('circle', { r: 14, fill: '#FFF59D', stroke: '#F9A825', 'stroke-width': 4 }),
        svg('path', { d: 'M-10 0H10M0-10V10M-7-7L7 7M7-7L-7 7', stroke: '#F9A825', 'stroke-width': 1.5 })
      ])];
    }
    if (kind === 'ghee') {
      return [[-0.3, 0.1], [0.25, -0.2], [0.1, 0.35]].map(function (s) {
        const p = at(s);
        return svg('ellipse', { cx: p[0], cy: p[1], rx: 9, ry: 3.5, fill: '#FFE082', stroke: '#E0A800', 'stroke-width': 1.5 });
      });
    }
    if (kind === 'strands') {
      return spots.slice(0, 6).map(function (s, i) {
        const p = at(s);
        return svg('path', { d: 'M' + (p[0] - 8) + ' ' + p[1] + 'q8 ' + (i % 2 ? -6 : 6) + ' 16 0', fill: 'none', stroke: '#C98A2E', 'stroke-width': 2.2, 'stroke-linecap': 'round' });
      });
    }
    const style = {
      seeds: { fill: '#5D4030', rx: 3, ry: 1.2, n: 8 },
      dates: { fill: '#6D3B1F', rx: 6, ry: 3, n: 3, stroke: '#3E2010' },
      leaves: { fill: '#3E2723', rx: 3.2, ry: 1.6, n: 8 },
      ginger: { fill: '#E6C07B', rx: 4, ry: 3, n: 4, stroke: '#8D6E3F' },
      pods: { fill: '#7CB342', rx: 4.5, ry: 2.2, n: 4, stroke: '#33691E' },
      grains: { fill: '#FFFFFF', rx: 3, ry: 1.5, n: 8, stroke: '#C9B98E' }
    }[kind];
    return spots.slice(0, style.n).map(function (s, i) {
      const p = at(kind === 'pods' || kind === 'ginger' ? [s[0] * 0.8 + 0.1, s[1]] : s);
      return svg('ellipse', { cx: p[0], cy: p[1], rx: style.rx, ry: style.ry, fill: style.fill, stroke: style.stroke || 'none', 'stroke-width': 1.2, transform: 'rotate(' + (i * 47 % 180) + ' ' + p[0] + ' ' + p[1] + ')' });
    });
  }

  // Draws the kitchen for a recipe. Returns the picture and a way to show what is in the pan.
  //   show(look, still): `still` - no movement (the finish screen's copy, "reduce motion")
  function scene(recipe) {
    const t = SG.t;
    const v = VESSELS[recipe.vessel];
    const id = 'ch-in-' + (++uid);
    const root = svg('svg', { class: 'ch-scene', viewBox: '0 0 400 280', role: 'img', 'aria-label': t('ch.kitchen') });
    root.appendChild(kitchen());

    const flame = svg('g', { class: 'ch-flame' });
    if (v.stove) root.appendChild(stove(flame));

    const vessel = svg('g', { class: 'ch-vessel' });
    // What is inside: a surface that rises (level) and takes on colour, with things floating on it
    const surfaceBits = svg('g', { class: 'ch-bits' });
    const bubbles = svg('g', { class: 'ch-bubbles' });
    let liquid, levelG, boilG;
    const r = v.rim;

    if (recipe.vessel === 'glass') {
      // The back of the rim, the liquid seen through the glass, then the glass itself in front
      vessel.appendChild(svg('defs', {}, [svg('clipPath', { id: id }, [svg('path', { d: 'M157 96L165 216Q200 225 235 216L243 96Z' })])]));
      vessel.appendChild(svg('path', { d: 'M156 96L164 218Q200 230 236 218L244 96Z', fill: '#EAF6FD' }));
      vessel.appendChild(svg('ellipse', { cx: 200, cy: 96, rx: 44, ry: 12, fill: '#DCEFFA', stroke: INK, 'stroke-width': 2 }));
      // drawn with the surface at y = 0, and moved down to where the surface is
      liquid = svg('g', { class: 'ch-liquid' }, [
        svg('rect', { x: 150, y: 0, width: 100, height: 200 }),
        svg('ellipse', { cx: 200, cy: 0, rx: 41, ry: 10.5, stroke: 'rgba(31,42,68,0.25)', 'stroke-width': 2 })
      ]);
      levelG = svg('g', { class: 'ch-level' }, [liquid, surfaceBits]);
      boilG = svg('g', {}, [levelG]);
      vessel.appendChild(svg('g', { 'clip-path': 'url(#' + id + ')' }, [boilG]));
      // the spoon stirring (shown on the last step), and the glass in front
      vessel.appendChild(svg('g', { class: 'ch-spoon' }, [
        svg('path', { d: 'M226 60L196 190', stroke: INK, 'stroke-width': 8, 'stroke-linecap': 'round' }),
        svg('path', { d: 'M226 60L196 190', stroke: '#CFD8DC', 'stroke-width': 4, 'stroke-linecap': 'round' }),
        svg('ellipse', { cx: 194, cy: 198, rx: 7, ry: 11, fill: '#CFD8DC', stroke: INK, 'stroke-width': 2.5, transform: 'rotate(12 194 198)' })
      ]));
      vessel.appendChild(svg('path', { d: 'M156 96L164 218Q200 230 236 218L244 96', fill: 'none', stroke: INK, 'stroke-width': 3, 'stroke-linejoin': 'round' }));
      vessel.appendChild(svg('path', { d: 'M168 112L175 204', stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-opacity': 0.8 }));
      vessel.appendChild(svg('path', { d: 'M156 96A44 12 0 0 0 244 96', fill: 'none', stroke: INK, 'stroke-width': 3 }));
    } else {
      const c = v.colours;
      vessel.appendChild(svg('defs', {}, [svg('clipPath', { id: id }, [svg('ellipse', { cx: r.cx, cy: r.cy, rx: r.rx - 3, ry: r.ry - 2 })])]));
      if (recipe.vessel === 'pan') {
        vessel.appendChild(svg('path', { d: 'M262 116L316 122V132L260 128Z', fill: '#9AA5B1', stroke: INK, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
        vessel.appendChild(svg('rect', { x: 312, y: 118, width: 58, height: 17, rx: 8.5, fill: '#6D4C41', stroke: INK, 'stroke-width': 2.5 }));
      } else {
        [-1, 1].forEach(function (side) {
          const x = r.cx + side * (r.rx + 2);
          vessel.appendChild(svg('path', { d: 'M' + x + ' 122C' + (x + side * 16) + ' 120 ' + (x + side * 16) + ' 140 ' + (x - side * 2) + ' 138', fill: 'none', stroke: INK, 'stroke-width': 7, 'stroke-linecap': 'round' }));
          vessel.appendChild(svg('path', { d: 'M' + x + ' 122C' + (x + side * 16) + ' 120 ' + (x + side * 16) + ' 140 ' + (x - side * 2) + ' 138', fill: 'none', stroke: c.rim, 'stroke-width': 3, 'stroke-linecap': 'round' }));
        });
      }
      vessel.appendChild(svg('ellipse', { cx: r.cx, cy: r.cy, rx: r.rx, ry: r.ry, fill: c.inside }));
      liquid = svg('ellipse', { class: 'ch-liquid', cx: r.cx, cy: r.cy, rx: r.rx - 2, ry: r.ry - 1, stroke: 'rgba(31,42,68,0.2)', 'stroke-width': 2 });
      levelG = svg('g', { class: 'ch-level' }, [liquid, surfaceBits, bubbles]);
      boilG = svg('g', {}, [levelG]);
      vessel.appendChild(svg('g', { 'clip-path': 'url(#' + id + ')' }, [boilG]));
      vessel.appendChild(svg('path', { d: v.body, fill: c.body, stroke: INK, 'stroke-width': 3, 'stroke-linejoin': 'round' }));
      vessel.appendChild(svg('path', { d: 'M' + (r.cx - r.rx + 14) + ' ' + (r.cy + 22) + 'L' + (r.cx - r.rx + 18) + ' ' + (r.cy + 58), stroke: '#FFFFFF', 'stroke-opacity': 0.55, 'stroke-width': 6, 'stroke-linecap': 'round' }));
      vessel.appendChild(svg('ellipse', { cx: r.cx, cy: r.cy, rx: r.rx, ry: r.ry, fill: 'none', stroke: c.rim, 'stroke-width': 6 }));
      vessel.appendChild(svg('ellipse', { cx: r.cx, cy: r.cy, rx: r.rx + 3, ry: r.ry + 3, fill: 'none', stroke: INK, 'stroke-width': 3 }));
      vessel.appendChild(svg('ellipse', { cx: r.cx, cy: r.cy, rx: r.rx - 3, ry: r.ry - 3, fill: 'none', stroke: INK, 'stroke-width': 1.5, 'stroke-opacity': 0.5 }));
    }
    // "Let go here": a dashed ring round the rim, shown while a thing is held over the pan
    vessel.appendChild(svg('ellipse', { class: 'ch-ring', cx: r.cx, cy: r.cy, rx: r.rx + 16, ry: r.ry + 12 }));
    root.appendChild(vessel);

    // The pouring, in front of the pan, and what the finished recipe is served in
    const pourLayer = svg('g', { class: 'ch-pour-layer', 'aria-hidden': 'true' });
    root.appendChild(pourLayer);
    const steamSpot = svg('g', {});
    root.appendChild(steamSpot);
    const served = svg('g', { class: 'ch-served' });
    root.appendChild(served);

    let shown = {};

    // How far down the surface sits for a level from 0 (empty) to 1 (full)
    function drop(level) {
      if (recipe.vessel === 'glass') return 216 - level * 120;
      return r.cy + (1 - level) * 38;
    }

    function show(look, still) {
      const fresh = !still && !SG.reducedMotion();
      root.classList.toggle('ch-still', !fresh);
      liquid.style.fill = look.colour;
      levelG.style.opacity = look.level > 0 ? 1 : 0;
      levelG.style.transform = 'translateY(' + (recipe.vessel === 'glass' ? drop(look.level) : drop(look.level) - r.cy) + 'px)';
      // what floats on top
      const key = look.bits.join();
      if (key !== shown.bits) {
        surfaceBits.textContent = '';
        look.bits.forEach(function (kind) {
          bits(kind, r.cx, recipe.vessel === 'glass' ? 0 : r.cy, r.rx * 0.72, r.ry * 0.6).forEach(function (b) { surfaceBits.appendChild(b); });
        });
        shown.bits = key;
      }
      flame.classList.toggle('lit', !!look.flame);
      // bubbling, once the gas is on under something
      if (!!look.flame !== !!shown.flame) {
        bubbles.textContent = '';
        if (look.flame) {
          [[-0.5, 0.1], [0.3, 0.3], [0.55, -0.2], [-0.15, -0.35], [0.05, 0.45]].forEach(function (p, i) {
            bubbles.appendChild(svg('circle', { cx: r.cx + p[0] * r.rx * 0.8, cy: r.cy + p[1] * r.ry * 0.6, r: 2.5 + (i % 2) * 1.5, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 1.8, 'stroke-opacity': 0.9, style: 'animation-delay:' + (i * 0.25) + 's' }));
          });
        }
      }
      // it boils up once, when the milk goes in
      if (look.hot && !shown.hot) {
        steamSpot.appendChild(steam(r.cx, r.cy - 16));
        if (fresh) {
          boilG.classList.remove('ch-boil');
          boilG.getBoundingClientRect();
          boilG.classList.add('ch-boil');
        }
      }
      if (look.stirred && !shown.stirred) vessel.classList.add('ch-stirred');
      shown = { bits: key, flame: look.flame, hot: look.hot || shown.hot, stirred: look.stirred };
    }

    // The thing being poured: a stream, drops or falling bits between the mouth and the surface
    // (ending inside the rim: the pan's front would hide the rest)
    function pour(item) {
      if (SG.reducedMotion()) return;
      root.classList.remove('ch-still');
      pourLayer.textContent = '';
      const top = v.mouth.y - 4;
      const bottom = recipe.vessel === 'glass' ? 190 : r.cy + 4;
      const x = v.mouth.x + 2;
      if (item.pour === 'liquid') {
        pourLayer.appendChild(svg('rect', { class: 'ch-stream', x: x - 4.5, y: top, width: 9, height: bottom - top, rx: 4.5, fill: item.colour, stroke: 'rgba(31,42,68,0.4)', 'stroke-width': 1.5 }));
      } else if (item.pour === 'dry' || item.pour === 'drops') {
        for (let i = 0; i < 9; i++) {
          const dx = ((i * 37) % 21) - 10;
          const bit = item.pour === 'drops'
            ? svg('path', { d: 'M0-5C3-1 4 1 4 3 4 5 2 7 0 7-2 7-4 5-4 3-4 1-3-1 0-5Z', fill: item.colour, stroke: '#C9A800', 'stroke-width': 1 })
            : svg('ellipse', { rx: 3, ry: 2, fill: item.colour, stroke: 'rgba(31,42,68,0.45)', 'stroke-width': 1 });
          // placed by the outer group; the inner one falls (a CSS animation would replace its own placing)
          const fall = svg('g', { class: 'ch-fall', style: 'animation-delay:' + (i * 0.07) + 's;--fall:' + (bottom - top) + 'px' }, [bit]);
          pourLayer.appendChild(svg('g', { transform: 'translate(' + (x + dx) + ' ' + top + ')' }, [fall]));
        }
      }
    }

    // The finished recipe on the counter: two cups of chai, or a thali of khichdi
    function serve(look, still) {
      served.textContent = '';
      // the gas goes off
      flame.classList.remove('lit');
      bubbles.textContent = '';
      if (recipe.vessel === 'pan') {
        [44, 90].forEach(function (x, i) {
          served.appendChild(svg('g', { class: still ? '' : 'ch-arrive', style: 'animation-delay:' + (i * 0.25) + 's' }, [
            svg('ellipse', { cx: x, cy: 226, rx: 26, ry: 5, fill: '#FFFFFF', stroke: INK, 'stroke-width': 2.5 }),
            svg('path', { d: 'M' + (x + 16) + ' 200C' + (x + 28) + ' 200 ' + (x + 28) + ' 214 ' + (x + 13) + ' 214', fill: 'none', stroke: INK, 'stroke-width': 3.5 }),
            svg('path', { d: 'M' + (x - 18) + ' 194H' + (x + 18) + 'L' + (x + 14) + ' 224H' + (x - 14) + 'Z', fill: '#FFFFFF', stroke: INK, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }),
            svg('ellipse', { cx: x, cy: 196, rx: 16, ry: 3.5, fill: look.colour, stroke: INK, 'stroke-width': 1.5 }),
            svg('path', { d: 'M' + (x - 14) + ' 204H' + (x + 14), stroke: '#E57373', 'stroke-width': 3 }),
            steam(x, 186, 0.6)
          ]));
        });
      } else if (recipe.vessel === 'pot') {
        served.appendChild(svg('g', { class: still ? '' : 'ch-arrive' }, [
          svg('ellipse', { cx: 62, cy: 222, rx: 52, ry: 12, fill: '#CFD8DC', stroke: INK, 'stroke-width': 2.5 }),
          svg('ellipse', { cx: 62, cy: 220, rx: 40, ry: 8, fill: '#ECEFF1', stroke: INK, 'stroke-width': 1.5 }),
          svg('path', { d: 'M32 220C38 198 86 198 92 220Z', fill: look.colour, stroke: INK, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }),
          svg('ellipse', { cx: 64, cy: 207, rx: 8, ry: 3.5, fill: '#FFE082', stroke: '#E0A800', 'stroke-width': 1.5 }),
          svg('g', {}, bits(recipe.served || 'grains', 62, 212, 18, 5)),
          steam(62, 194, 0.7)
        ]));
      } else if (recipe.garnish === 'lemon') {
        // nimbu pani: a slice of lemon on the rim
        served.appendChild(svg('g', { class: still ? '' : 'ch-arrive' }, [
          svg('circle', { cx: 242, cy: 92, r: 17, fill: '#FFF59D', stroke: '#F9A825', 'stroke-width': 5 }),
          svg('path', { d: 'M230 92H254M242 80V104M234 84L250 100M250 84L234 100', stroke: '#F9A825', 'stroke-width': 1.8 }),
          svg('path', { d: 'M242 92L242 108', stroke: INK, 'stroke-width': 3 })
        ]));
      }
      if (recipe.vessel !== 'glass') {
        levelG.style.transform = 'translateY(' + (drop(0.12) - r.cy) + 'px)'; // the pan is nearly empty now
        steamSpot.textContent = '';
      }
    }

    // Where a thing goes to be put in: up and to the left of the pan's middle, so that tipped over
    // it pours beside itself; the spoon straight in; the cups and the thali to the counter
    function target(item) {
      if (item.pour === 'serve') return { x: 70, y: 196 };
      if (item.pour === 'stir') return v.mouth;
      return { x: v.mouth.x - 30, y: v.mouth.y - 20 };
    }

    return { svg: root, vessel: vessel, show: show, pour: pour, serve: serve, target: target };
  }

  // ---------- The game ----------

  function name(key) {
    return SG.name(ITEMS[key]);
  }

  function recipeName(recipe) {
    return SG.name(recipe);
  }

  function mount(stage) {
    const t = SG.t;
    const timers = SG.timers();
    const ramp = SG.levels('chai', { cycle: true });
    // Help that comes by itself when someone is stuck (js/help.js):
    //   1. a soft glow on the things that can go in now
    //   2. a dashed ring round one of them
    //   3. the hand points at it, and the status line says "This one!"
    // A second "not yet" in a row brings the hand at once, as it always has.
    const help = SG.helper('chai', { stage: stage, cues: [nudge, pointTo, together], clear: clearCues });

    let recipe, things, has, misses, done, busy, kitchenScene;
    let layoutEl, statusEl, sceneBox, shelf;
    let drag = null;

    function render() {
      stage.textContent = '';
      statusEl = el('p', { class: 'status ch-status', role: 'status' });
      kitchenScene = scene(recipe);
      sceneBox = el('div', { class: 'ch-scene-box' }, [kitchenScene.svg]);

      // The shelf: a fixed place for each thing, so nothing ever moves when one is used
      shelf = el('div', { class: 'ch-shelf', role: 'group', 'aria-label': t('ch.shelf') });
      things.forEach(function (thing) {
        thing.el = el('div', { class: 'ch-item pressable', role: 'button', tabindex: '0', 'aria-label': name(thing.key) }, [
          svg('svg', { class: 'ch-point', viewBox: '-8 -2 28 38', 'aria-hidden': 'true' }, [SG.handShape()]),
          svg('svg', { class: 'ch-item-pic', viewBox: '0 0 100 100', 'aria-hidden': 'true' }, DRAW[thing.key]()),
          el('span', { class: 'ch-item-name', 'aria-hidden': 'true', text: name(thing.key) })
        ]);
        thing.place = el('div', { class: 'ch-place' }, [thing.el]);
        thing.el.addEventListener('pointerdown', function (e) { onDown(e, thing); });
        thing.el.addEventListener('pointermove', onMove);
        thing.el.addEventListener('pointerup', onUp);
        thing.el.addEventListener('pointercancel', onCancel);
        thing.el.addEventListener('keydown', function (e) {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          use(thing, false);
        });
        // a screen reader's "activate" arrives as a click with no press before it
        thing.el.addEventListener('click', function (e) { if (e.detail === 0) use(thing, false); });
        thing.el.addEventListener('animationend', function (e) { if (e.animationName === 'tm-nope') thing.el.classList.remove('ch-nope'); });
        shelf.appendChild(thing.place);
      });

      layoutEl = el('div', { class: 'ch-layout' }, [statusEl, sceneBox, shelf]);
      stage.appendChild(layoutEl);
      kitchenScene.show(recipe.look(has), true);
    }

    // The shelf's things as big as they can be (up to about half the height); the kitchen gets the rest.
    function layout() {
      if (!shelf) return;
      const side = window.matchMedia(SIDE_BY_SIDE).matches;
      const top = statusEl.getBoundingClientRect().bottom + GAP; // (the kitchen itself sits in the middle of its space)
      const width = layoutEl.clientWidth;
      const height = SG.bottom() - top - 10;
      const shelfW = side ? width * 0.5 : width;
      const shelfH = side ? height : height * (width < 600 ? 0.5 : 0.4);
      // (never more to a row than fit at MIN_CARD wide: on a phone they must not run off the side)
      const best = SG.gridFor(things.length, shelfW, shelfH, GAP, 0.8, MIN_CARD);
      const column = (shelfW - GAP * (best.cols - 1)) / best.cols;
      let cardW = Math.floor(Math.min(column, SG.clamp((shelfH - GAP * (best.rows - 1)) / best.rows * 0.8, MIN_CARD, 150)));
      let cardH = Math.round(cardW * 1.25);
      // (beside the kitchen, on a phone held sideways, the rows must share the height)
      if (side) cardH = Math.min(cardH, Math.floor((shelfH - GAP * (best.rows - 1)) / best.rows));
      // On a phone each thing is as wide as its column: more to press, and no empty space beside them
      if (!side && width < 600) cardW = Math.floor(Math.min(column, 150));
      const usedW = best.cols * cardW + (best.cols - 1) * GAP;
      const usedH = best.rows * cardH + (best.rows - 1) * GAP;
      // the kitchen: 10 wide to 7 high, in what is left
      const roomW = side ? width - usedW - 20 : width;
      const roomH = side ? height : height - usedH - 14;
      const w = Math.floor(Math.max(160, Math.min(roomW, roomH * 10 / 7, 820)));
      // On a narrow screen the kitchen runs out of width first: the height it leaves makes the
      // things on the shelf taller, so their pictures can be bigger beside their names.
      if (!side && roomH - w * 0.7 > 8) {
        cardH += Math.floor(Math.min((roomH - w * 0.7) / best.rows, cardW * 0.45));
      }
      shelf.style.setProperty('--cols', best.cols);
      shelf.style.setProperty('--card-w', cardW + 'px');
      shelf.style.setProperty('--card-h', cardH + 'px');
      kitchenScene.svg.style.width = w + 'px';
      kitchenScene.svg.style.height = Math.round(w * 0.7) + 'px';
      SG.fitWords(shelf.querySelectorAll('.ch-item-name'), '.ch-item'); // long names stay inside their card
    }

    function allowed(thing) {
      const step = recipe.steps.filter(function (s) { return s[0] === thing.key; })[0];
      if (step[1] === '*') return things.every(function (x) { return x === thing || x.used; });
      return step[1].every(function (k) { return has[k]; });
    }

    function clearHints() {
      things.forEach(function (x) { x.el.classList.remove('ch-hint'); });
    }

    // ----- Help that comes by itself -----

    function ready() {
      return things.filter(function (x) { return !x.used && allowed(x); });
    }
    function clearCues() {
      if (!things) return;
      things.forEach(function (x) { if (x.el) x.el.classList.remove('cue-look', 'cue-ring', 'ch-hint'); });
    }
    function nudge() {
      if (done) return;
      ready().forEach(function (x) { x.el.classList.add('cue-look'); });
    }
    function pointTo() {
      if (done || !ready().length) return;
      ready()[0].el.classList.add('cue-ring');
    }
    function together() {
      if (done || !ready().length) return;
      const next = ready()[0];
      next.el.getBoundingClientRect(); // restart the hand's three bobs
      next.el.classList.add('cue-ring', 'ch-hint');
      statusEl.textContent = t('ch.hint');
      SG.track.count('hint');
    }

    // Moves a thing by (dx, dy) from its place on the shelf, optionally gliding there.
    function moveThing(thing, dx, dy, scale, ms) {
      thing.el.style.transition = ms && !SG.reducedMotion() ? 'transform ' + ms + 'ms ease-in-out' : 'none';
      thing.el.style.transform = dx || dy || scale ? 'translate(' + dx + 'px, ' + dy + 'px)' + (scale ? ' scale(' + scale + ')' : '') : '';
    }

    function centreOf(node) {
      const r = node.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }

    // Where `item` goes in the kitchen, on the screen
    function targetOf(item) {
      const at = kitchenScene.target(item);
      const p = kitchenScene.svg.createSVGPoint();
      p.x = at.x;
      p.y = at.y;
      return p.matrixTransform(kitchenScene.svg.getScreenCTM());
    }

    // Near enough the pan (or above it) to count as put in
    function overPan(x, y) {
      const r = kitchenScene.vessel.getBoundingClientRect();
      return x >= r.left - DROP_SLACK && x <= r.right + DROP_SLACK && y >= r.top - r.height * 0.6 - DROP_SLACK && y <= r.bottom + DROP_SLACK;
    }

    function inside(node, x, y, slack) {
      const r = node.getBoundingClientRect();
      return x >= r.left - slack && x <= r.right + slack && y >= r.top - slack && y <= r.bottom + slack;
    }

    // Tapped, slid into the pan, or chosen by keyboard
    function use(thing, slid) {
      if (done || busy || thing.used) return;
      if (!allowed(thing)) {
        // Not yet: it floats back to its place with a little shake, and nothing else happens
        misses++;
        moveThing(thing, 0, 0, 0, slid ? 300 : 0);
        SG.sound.nope();
        SG.track.count('miss');
        if (!SG.reducedMotion()) timers.later(function () { thing.el.classList.add('ch-nope'); }, slid ? 300 : 0);
        if (misses >= 2) {
          help.show(3);
        } else {
          statusEl.textContent = t('ch.notYet');
          help.miss();
        }
        return;
      }
      misses = 0;
      clearHints();
      help.progress();
      busy = true;
      const item = ITEMS[thing.key];
      const last = things.filter(function (x) { return !x.used; }).length === 1;
      // It goes to the pan, tips in, and comes back to its place, used
      const from = centreOf(thing.place), to = targetOf(item);
      thing.el.classList.add('ch-flying');
      moveThing(thing, to.x - from.x, to.y - from.y, 0.7, FLY_MS);
      const quick = SG.reducedMotion();
      timers.later(function () {
        if (item.pour !== 'serve' && item.pour !== 'stir') thing.el.classList.add('ch-tip');
        kitchenScene.pour(item);
        timers.later(function () {
          has[thing.key] = true;
          const look = recipe.look(has);
          kitchenScene.show(look, quick);
          if (last) kitchenScene.serve(look, quick);
        }, quick ? 0 : 250);
        timers.later(function () {
          thing.used = true;
          thing.el.classList.remove('ch-flying', 'ch-tip');
          thing.el.classList.add('ch-used');
          thing.el.setAttribute('aria-disabled', 'true');
          thing.el.setAttribute('aria-label', name(thing.key) + t('ch.used'));
          moveThing(thing, 0, 0, 0, 0);
          busy = false;
          if (last) {
            done = true;
            statusEl.textContent = t('ch.last', recipeName(recipe));
            SG.sound.win();
            timers.later(showWin, WIN_PAUSE_MS);
            return;
          }
          SG.sound.good(things.filter(function (x) { return x.used; }).length);
          statusEl.textContent = t('ch.next');
        }, quick ? 0 : POUR_MS);
      }, quick ? 0 : FLY_MS);
    }

    // ----- Sliding a thing -----

    function onDown(e, thing) {
      if (done || busy || drag || thing.used) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      help.busy();
      drag = { id: e.pointerId, thing: thing, x: e.clientX, y: e.clientY, moved: false };
      try { thing.el.setPointerCapture(e.pointerId); } catch (err) { /* older browsers */ }
    }

    function onMove(e) {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < TAP_SLOP) return;
      drag.moved = true;
      drag.thing.el.classList.add('ch-dragging');
      moveThing(drag.thing, dx, dy, 0, 0);
      // the pan answers before the finger lets go
      sceneBox.classList.toggle('ch-over', overPan(e.clientX, e.clientY));
    }

    function onUp(e) {
      if (!drag || e.pointerId !== drag.id) return;
      const thing = drag.thing, moved = drag.moved;
      drag = null;
      thing.el.classList.remove('ch-dragging');
      sceneBox.classList.remove('ch-over');
      const over = moved && overPan(e.clientX, e.clientY);
      // A finger that wobbles but lets go on the thing itself is still a tap
      if (!moved || (!over && inside(thing.place, e.clientX, e.clientY, 8))) {
        moveThing(thing, 0, 0, 0, 0);
        use(thing, false);
        return;
      }
      if (over) use(thing, true);
      else moveThing(thing, 0, 0, 0, 300); // let go away from the pan: it floats back, nothing else happens
    }

    function onCancel(e) {
      if (!drag || e.pointerId !== drag.id) return;
      const thing = drag.thing;
      drag = null;
      thing.el.classList.remove('ch-dragging');
      sceneBox.classList.remove('ch-over');
      moveThing(thing, 0, 0, 0, 300);
    }

    function showWin() {
      ramp.finished(help.stop()); // (how it went: on, the same again, or a step back)
      // the finished kitchen, still
      const art = scene(recipe);
      art.show(recipe.look(has), true);
      art.serve(recipe.look(has), true);
      art.svg.setAttribute('class', 'ch-scene ch-finished');
      art.svg.setAttribute('aria-hidden', 'true');
      const panel = SG.winPanel(t('ch.win', recipeName(recipe)), null, nextRound, { art: art.svg, next: t('ch.nextRecipe') });
      stage.textContent = '';
      shelf = null;
      stage.appendChild(panel);
      panel.querySelector('.panel-title').focus();
    }

    function startRound() {
      timers.clear();
      const level = ramp.now();
      recipe = RECIPES.filter(function (r) { return r.key === level.recipe; })[0];
      // where things sit on the shelf comes from the level's own seed: the same every time
      things = SG.withSeed(level.seed * 100, function () {
        return SG.shuffle(recipe.steps.map(function (s) { return { key: s[0], used: false }; }));
      });
      has = {};
      misses = 0;
      done = false;
      busy = false;
      drag = null;
      render();
      // What is being made, then what to do: nobody can know what goes in first without knowing
      // whether it is chai, nimbu pani or khichdi
      statusEl.textContent = '';
      statusEl.appendChild(el('strong', { class: 'ch-recipe', text: recipeName(recipe) }));
      statusEl.appendChild(el('br'));
      statusEl.appendChild(document.createTextNode(t('ch.start')));
      layout();
      // (the two lines' room is kept for the whole round, so a shorter message later moves nothing)
      statusEl.style.minHeight = statusEl.offsetHeight + 'px';
      layout();
      // The very first time: the first things come with the help already showing
      help.start(ramp.index(), ramp.fresh() && ramp.index() === 0);
    }

    function nextRound() {
      ramp.next();
      startRound();
    }

    window.addEventListener('resize', layout);
    startRound();

    return {
      resize: layout,
      underWay: function () { return !done && things.some(function (x) { return x.used; }); },
      destroy: function () {
        timers.clear();
        help.stop();
        window.removeEventListener('resize', layout);
      },
      help: help, // for the playtest
      // for the playtest: the things on the shelf in the order they lie, each with whether it can
      // go in now; a jump to the finish screen, or to a recipe
      shelf: function () {
        return things.map(function (x) { return { key: x.key, used: x.used, ready: !x.used && allowed(x) }; });
      },
      recipe: function () { return recipe.key; },
      finish: function () {
        timers.clear();
        things.forEach(function (x) { x.used = true; has[x.key] = true; });
        showWin();
      },
      step: function (i) {
        ramp.set(i);
        startRound();
      }
    };
  }

  // A pan on the stove, steaming, and a tin of tea beside it.
  // `opts.demo`: a hand carries the tea over to the pan.
  function illustration(opts) {
    const demo = opts && opts.demo;
    const tin = [
      svg('rect', { x: 8, y: 52, width: 20, height: 24, rx: 3, fill: '#C0392B', stroke: INK, 'stroke-width': 2 }),
      svg('rect', { x: 6, y: 47, width: 24, height: 7, rx: 2.5, fill: '#8E2A20', stroke: INK, 'stroke-width': 2 }),
      svg('path', { d: 'M13 70C12 63 18 59 23 61 23 67 19 71 13 70Z', fill: '#2E7D32' })
    ];
    const parts = [
      svg('rect', { x: 2, y: 78, width: 116, height: 10, rx: 3, fill: '#D69D5E' }),
      svg('rect', { x: 34, y: 68, width: 56, height: 11, rx: 3, fill: '#3B4252', stroke: INK, 'stroke-width': 2 }),
      svg('path', { d: 'M48 68Q50 61 52 68ZM56 68Q58 60 60 68ZM64 68Q66 61 68 68ZM72 68Q74 60 76 68Z', fill: '#5B8DEF' }),
      svg('path', { d: 'M86 46L104 48V52L86 51Z', fill: '#9AA5B1', stroke: INK, 'stroke-width': 1.5 }),
      svg('rect', { x: 101, y: 45, width: 16, height: 7, rx: 3.5, fill: '#6D4C41', stroke: INK, 'stroke-width': 1.5 }),
      svg('path', { d: 'M38 44L41 60Q42 64 47 64H77Q82 64 83 60L86 44A24 8 0 0 1 38 44Z', fill: '#B8C2CC', stroke: INK, 'stroke-width': 2, 'stroke-linejoin': 'round' }),
      svg('ellipse', { cx: 62, cy: 44, rx: 24, ry: 8, fill: '#9FD3EE', stroke: INK, 'stroke-width': 2 }), // water, on the boil
      svg('path', { d: 'M54 34c-3-4 3-6 0-10M62 34c-3-4 3-6 0-10M70 34c-3-4 3-6 0-10', fill: 'none', class: 'stroke-accent', 'stroke-width': 2.5, 'stroke-linecap': 'round' })
    ];
    return svg('svg', { class: 'illus', viewBox: '0 0 120 90', 'aria-hidden': 'true' }, parts.concat(demo
      ? [SG.demoHand(18, 64, 'slide', 42, -30, [svg('g', { transform: 'translate(-18 -64)' }, tin)])]
      : tin));
  }

  SG.registerGame({
    key: 'chai',
    text: 'ch',
    mount: mount,
    illustration: illustration
  });

  SG.chai = { recipes: RECIPES, items: ITEMS }; // for the playtest
})(window.SG);
