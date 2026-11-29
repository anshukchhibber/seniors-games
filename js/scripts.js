// How each language is written: what goes in one square of the word search, which letters fill
// the empty squares, which way a line reads, and how much room the letters need.
//
// A language file (js/lang/*.js) names its script ('latn', 'deva', 'guru', ...); everything here
// then works for it. A new script is one more entry.
//
//   split(word)  the word in grid squares, in reading order
//   filler()     a letter for an empty square, weighted towards common ones so the grid looks natural
//   minCell      the smallest square (px) that keeps its letter at reading size (19px or more)
//   letterScale  the letter's size, as a share of its square
//   rtl          written right to left (the page is mirrored: Home top-right...)
//   tall         letters with signs above and below the line: more space between lines, no
//                letter-spacing, no line through a found word (see style.css: .script-tall)
(function (SG) {
  'use strict';

  function pick(list) {
    return list[SG.rand(list.length)];
  }

  // ---------- The Indian scripts ----------
  // Most Indian scripts are not one letter per character: a square holds one AKSHARA - a consonant
  // (or a conjunct such as श्त or द्र) together with its vowel sign and marks:
  // रिश्तेदार -> रि | श्ते | दा | र. Every Indian script is laid out the same way in Unicode,
  // 128 code points from `base`, so one routine splits them all. Done by hand rather than with
  // Intl.Segmenter, which older tablets lack or get wrong for conjuncts.
  //   joins:   a virama glues the next consonant on (a conjunct). Not in Tamil, where க் is a
  //            letter of its own.
  //   marks:   extra signs that sit on a letter (Gurmukhi's tippi, addak and yakash)
  //   whole:   pairs that stay in one square even where a virama does not join (Tamil's க்ஷ and
  //            ஸ்ரீ, written and read as one letter)
  function indic(base, consonants, signs, opts) {
    opts = opts || {};
    const virama = String.fromCharCode(base + 0x4D);
    const extra = opts.marks || [];
    function isMark(code) {
      const o = code - base;
      if (code === 0x200C || code === 0x200D) return true; // zero-width (non-)joiners
      if (o < 0 || o > 0x7F) return false;
      return o <= 0x03 || (o >= 0x3A && o <= 0x3C) || (o >= 0x3E && o <= 0x4F) || (o >= 0x51 && o <= 0x57) ||
        o === 0x62 || o === 0x63 || extra.indexOf(o) !== -1;
    }
    const joinsAfter = new RegExp(virama + '[\\u200C\\u200D]?$');
    return {
      minCell: opts.minCell || 42,
      letterScale: function () { return opts.letterScale || 0.48; },
      tall: true,
      split: function (text) {
        const out = [];
        Array.from(text.normalize('NFC')).forEach(function (ch) {
          const last = out.length ? out[out.length - 1] : '';
          const joins = opts.joins !== false && joinsAfter.test(last);
          const whole = (opts.whole || []).some(function (pair) { return last === pair[0] && ch === pair[1]; });
          if (out.length && (isMark(ch.codePointAt(0)) || joins || whole)) out[out.length - 1] = last + ch;
          else out.push(ch);
        });
        return out;
      },
      consonants: consonants,
      filler: function () {
        const consonant = pick(this.consonants);
        return SG.rand(2) ? consonant : consonant + pick(signs);
      }
    };
  }

  // Letters as written one by one, each with any signs on it (Latin, Arabic). In Urdu the
  // do-chashmi he (ھ) makes a breathy letter of the one before it - بھ, پھ, کھ, گھ - counted as
  // letters of their own, so the pair stays in one square.
  function letters(text) {
    const out = [];
    Array.from(text.normalize('NFC')).forEach(function (ch) {
      if (out.length && /[ً-ٰٟۖ-ۭ‌‍ھ]/.test(ch)) out[out.length - 1] += ch;
      else out.push(ch);
    });
    return out;
  }
  const URDU_LETTERS = Array.from('اابپتٹجچحخددڈرررڑزسسشصطعغفقککگللمممنننوووہیییے');
  const URDU_BREATHY = ['بھ', 'پھ', 'تھ', 'ٹھ', 'جھ', 'چھ', 'دھ', 'ڈھ', 'کھ', 'گھ'];

  const LATIN = 'AAAABBCCDDDEEEEEFFGGHHHIIIJKLLLMMNNNOOOOPPRRRSSSTTTUUVWXYZ';

  SG.scripts = {
    latn: {
      minCell: 34,
      letterScale: function (cell) { return cell < 40 ? 0.62 : 0.58; },
      split: function (text) { return text.split(''); },
      filler: function () { return pick(LATIN); }
    },
    deva: indic(0x0900, Array.from('कखगघचछजझटठडढणतथदधनपफबभमयरलवशषसह'),
      ['ा', 'ा', 'ि', 'ी', 'ु', 'ू', 'े', 'े', 'ै', 'ो', 'ौ', 'ं']),
    beng: indic(0x0980, Array.from('কখগঘচছজঝটডঢতথদধনপফবভমযরলশষসহ'),
      ['া', 'া', 'ি', 'ী', 'ু', 'ূ', 'ে', 'ে', 'ৈ', 'ো', 'ৌ', 'ং']),
    guru: indic(0x0A00, Array.from('ਕਖਗਘਚਛਜਝਟਠਡਢਣਤਥਦਧਨਪਫਬਭਮਯਰਲਵਸਹੜ'),
      ['ਾ', 'ਾ', 'ਿ', 'ੀ', 'ੁ', 'ੂ', 'ੇ', 'ੇ', 'ੈ', 'ੋ', 'ੌ', 'ੰ'], { marks: [0x70, 0x71, 0x75] }),
    gujr: indic(0x0A80, Array.from('કખગઘચછજઝટઠડઢણતથદધનપફબભમયરલવશષસહળ'),
      ['ા', 'ા', 'િ', 'ી', 'ુ', 'ૂ', 'ે', 'ે', 'ૈ', 'ો', 'ૌ', 'ં']),
    // Tamil letters are wide (a vowel sign can sit on both sides): a little less of the square, and
    // bigger squares (a phone shows a smaller grid with fewer words, rather than letters that touch)
    taml: indic(0x0B80, Array.from('கசடதபமயரலவழளறனநணஞஙஜஷஸஹ'),
      ['ா', 'ா', 'ி', 'ீ', 'ு', 'ு', 'ூ', 'ெ', 'ே', 'ை', 'ொ', 'ோ', '்', '்'],
      { joins: false, whole: [['க்', 'ஷ'], ['ஸ்', 'ர']], minCell: 46, letterScale: 0.46 }),
    telu: indic(0x0C00, Array.from('కగచజటడణతదనపబమయరలవశసహళ'),
      ['ా', 'ా', 'ి', 'ీ', 'ు', 'ూ', 'ె', 'ే', 'ై', 'ొ', 'ో', 'ం'], { minCell: 44, letterScale: 0.46 }),
    knda: indic(0x0C80, Array.from('ಕಗಚಜಟಡಣತದನಪಬಮಯರಲವಶಸಹಳ'),
      ['ಾ', 'ಾ', 'ಿ', 'ೀ', 'ು', 'ೂ', 'ೆ', 'ೇ', 'ೈ', 'ೊ', 'ೋ', 'ಂ'], { minCell: 44, letterScale: 0.46 }),
    mlym: indic(0x0D00, Array.from('കഗചജടഡണതദനപബമയരലവശസഹളഴറ'),
      ['ാ', 'ാ', 'ി', 'ീ', 'ു', 'ൂ', 'െ', 'േ', 'ൈ', 'ൊ', 'ോ', 'ം'], { minCell: 46, letterScale: 0.42 }),
    // Urdu (and Arabic, Persian): each square holds one letter, in the form it has standing alone.
    // Lines read right to left, so in the word search a word "across" runs from right to left.
    arab: {
      rtl: true,
      tall: true,
      minCell: 40,
      letterScale: function () { return 0.5; },
      split: letters,
      // (now and then a breathy letter, as the words have them - so theirs do not stand out)
      filler: function () { return SG.rand(10) ? pick(URDU_LETTERS) : pick(URDU_BREATHY); }
    }
  };

  // The script of the language now in use. A language can name the letters that fill its word
  // search (`letters`): Marathi adds ळ, which Hindi does not use - without it, every ळ in a grid
  // would give a word away.
  const own = {};
  SG.script = function () {
    const pack = SG.language();
    const script = SG.scripts[pack.script] || SG.scripts.latn;
    if (!pack.letters || !script.consonants) return script;
    if (!own[pack.code]) own[pack.code] = Object.assign({}, script, { consonants: Array.from(pack.letters) });
    return own[pack.code];
  };
})(window.SG);
