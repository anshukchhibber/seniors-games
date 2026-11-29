// Every language the app speaks.  SG.t('ws.found', 2, 6) -> "2 of 6 found"
//
// Each language is one file in js/lang/ - copy one to add another (see README, "Add a language").
// A language file calls SG.addLanguage({...}) with:
//   code, name    its code ('pa') and its name in its own script ('ਪੰਜਾਬੀ'), as its readers look for it
//   english       its name in English (for the family, and the playtest)
//   script        how it is written: 'latn', 'deva', 'guru', 'taml', 'arab'... (js/scripts.js)
//   pictures      Tile Match's pictures: 'indian' or 'classic'
//   digits        (if the language's readers use them every day) its own 0-9, for numbers the player
//                 reads: Bengali, Marathi, Gujarati and Urdu (docs/research/levels-research-2026-11.md)
//   strings       every phrase the player reads: plain strings, lists, or small functions when a
//                 sentence needs numbers or names. Anything missing is shown in English.
//   names         the games' pictures and things, by their English name ('Mango': 'ਅੰਬ').
//                 (English and Hindi have theirs beside each picture, in the game's own file.)
//   themes        the word search topics (English and Hindi: js/words.js)
//   notes, lyrics the harmonium's sargam and the songs' syllables, in this script (a language
//                 written like Hindi uses Hindi's)
//   letters       (if needed) the consonants that fill the word search's empty squares, when the
//                 language uses letters its script's usual list leaves out (Marathi's ळ)
// `node tests/check-languages.mjs` says what a language file is missing.
(function (SG) {
  'use strict';

  const PACKS = {};
  SG.languages = []; // in the order they load: the order they are offered in

  // The language: the one chosen before; on a first visit, the phone's own language if the app
  // speaks it - so nobody has to find a setting; otherwise English.
  function firstChoice() {
    const chosen = SG.store.get('lang', '');
    if (PACKS[chosen]) return chosen;
    const phone = (typeof navigator !== 'undefined' && (navigator.languages || [navigator.language])) || [];
    for (let i = 0; i < phone.length; i++) {
      const tag = String(phone[i] || '').toLowerCase().split('-');
      // (Punjabi as written in Pakistan, in Shahmukhi, is not Gurmukhi)
      if (tag[0] === 'pa' && tag.indexOf('arab') !== -1) continue;
      if (PACKS[tag[0]]) return tag[0];
    }
    return PACKS.en ? 'en' : SG.languages[0].code;
  }

  // Shows the page in `code`: its words, its script's spacing, and its direction (right to left
  // for Urdu, which mirrors the whole page).
  function use(code) {
    SG.lang = code;
    const html = document.documentElement;
    const script = (SG.scripts && SG.scripts[PACKS[code].script]) || {};
    html.lang = code;
    html.setAttribute('dir', script.rtl ? 'rtl' : 'ltr');
    html.setAttribute('data-script', PACKS[code].script);
    html.classList.toggle('script-tall', !!script.tall);
  }

  SG.addLanguage = function (pack) {
    PACKS[pack.code] = pack;
    SG.languages.push(pack);
    use(firstChoice()); // decided again as each language arrives, so it is right once they all have
  };

  // The language in use, as its file gave it
  SG.language = function () {
    return PACKS[SG.lang];
  };

  SG.setLang = function (code) {
    if (!PACKS[code]) return;
    SG.store.set('lang', code);
    use(code);
  };

  SG.has = function (key) {
    return PACKS[SG.lang].strings[key] !== undefined || PACKS.en.strings[key] !== undefined;
  };

  SG.t = function (key) {
    let entry = PACKS[SG.lang].strings[key];
    if (entry === undefined) entry = PACKS.en.strings[key];
    if (typeof entry !== 'function') return entry;
    return entry.apply(null, Array.prototype.slice.call(arguments, 1));
  };

  // A number as the language in use writes it: its own digits if it has them (৩, ३, ૩, ۳), else 3
  SG.num = function (n) {
    const digits = PACKS[SG.lang].digits;
    return digits ? String(n).replace(/[0-9]/g, function (d) { return digits.charAt(+d); }) : String(n);
  };

  // A picture's or a thing's name in the language in use. `entry` is { en: 'Mango', hi: 'आम' }.
  SG.name = function (entry) {
    const names = PACKS[SG.lang].names;
    return entry[SG.lang] || (names && names[entry.en]) || entry.en;
  };
})(window.SG);
