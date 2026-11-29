// Punjabi, in Gurmukhi (as written in Indian Punjab). Polite ਤੁਸੀਂ forms and -ਓ imperatives
// (ਦਬਾਓ, ਲੱਭੋ, ਵੇਖੋ); everyday home words (ਚਾਹ, ਖੰਡ, ਲੂਣ, ਹਦਵਾਣਾ, ਛੱਲੀ). Sentences that follow a
// picture's name never depend on its gender: they name their own noun (ਤਸਵੀਰ, ਟੋਕਰੀ, ਥਾਂ) or use
// words that do not change (ਹੋਰ, ਤਿਆਰ). No Body topic: most Punjabi body words (ਹੱਥ, ਪੈਰ, ਅੱਖ, ਨੱਕ)
// are one or two squares, too short for the word search.
(function (SG) {
  'use strict';

  SG.addLanguage({
    code: 'pa',
    name: 'ਪੰਜਾਬੀ',         // in its own script, as its readers look for it
    english: 'Punjabi',
    script: 'guru',        // how it is written (js/scripts.js)
    pictures: 'indian', // Tile Match's pictures: 'classic' or 'indian'
    strings: {
      appName: 'ਸਨੀ ਗੇਮਜ਼',
      home: 'ਹੋਮ',
      language: 'ਭਾਸ਼ਾ',
      sound: 'ਆਵਾਜ਼', on: 'ਚਾਲੂ', off: 'ਬੰਦ',
      hand: 'ਖੇਡਣ ਵਾਲਾ ਹੱਥ', left: 'ਖੱਬਾ', right: 'ਸੱਜਾ',
      settings: 'ਸੈਟਿੰਗ',
      start: 'ਸ਼ੁਰੂ ਕਰੋ',
      back: 'ਵਾਪਸ',
      howto: 'ਕਿਵੇਂ ਖੇਡੀਏ',
      wellDone: 'ਸ਼ਾਬਾਸ਼!',
      nextGame: 'ਅਗਲੀ ਖੇਡ',
      levels: 'ਲੈਵਲ', // (the family's page in Settings: each game's level, a step easier or harder)
      levelOf: function (n, total) { return 'ਲੈਵਲ ' + n + ' / ' + total; },
      easier: 'ਹੋਰ ਸੌਖਾ', harder: 'ਹੋਰ ਔਖਾ',

      'ws.title': 'ਸ਼ਬਦ ਲੱਭੋ',
      'ws.next': 'ਅਗਲੀ ਬੁਝਾਰਤ',
      'ws.howto': [
        'ਸ਼ਬਦ ਉੱਤੇ ਉਂਗਲ ਫੇਰੋ।',
        'ਜਾਂ ਪਹਿਲਾ ਅੱਖਰ ਦਬਾਓ, ਫਿਰ ਆਖ਼ਰੀ।'
      ],
      'ws.list': 'ਲੱਭਣ ਵਾਲੇ ਸ਼ਬਦ',
      'ws.trophies': 'ਤੁਹਾਡੇ ਲੱਭੇ ਸ਼ਬਦ',
      'ws.grid': 'ਅੱਖਰਾਂ ਦਾ ਜਾਲ। ਤੀਰ ਵਾਲੇ ਬਟਨਾਂ ਨਾਲ ਚੱਲੋ। ਸ਼ਬਦ ਦੇ ਪਹਿਲੇ ਅੱਖਰ ਉੱਤੇ ਐਂਟਰ ਦਬਾਓ, ਫਿਰ ਆਖ਼ਰੀ ਅੱਖਰ ਉੱਤੇ।',
      'ws.hint': 'ਇਸ਼ਾਰਾ',
      'ws.foundNote': ' (ਲੱਭ ਗਿਆ)',
      'ws.found': function (n, total) { return total + ' ਵਿੱਚੋਂ ' + n + ' ਲੱਭੇ'; },
      'ws.lookFor': function (word) { return '“' + word + '” ਲੱਭੋ।'; },
      'ws.first': function (letter) { return 'ਪਹਿਲਾ ਅੱਖਰ: ' + letter + '। ਹੁਣ ਆਖ਼ਰੀ।'; },
      'ws.foundWord': function (word, left) { return '“' + word + '” ਲੱਭ ਗਿਆ! ' + left + ' ਬਾਕੀ।'; },
      'ws.foundLast': function (word) { return '“' + word + '” ਲੱਭ ਗਿਆ! ਸਾਰੇ ਲੱਭ ਗਏ!'; },
      'ws.win': function (total) { return 'ਸਾਰੇ ' + total + ' ਸ਼ਬਦ ਲੱਭ ਗਏ।'; },

      'tm.title': 'ਜੋੜੀ ਮਿਲਾਓ',
      'tm.howto': [
        'ਇੱਕੋ ਜਿਹੀਆਂ ਤਸਵੀਰਾਂ ਲੱਭੋ।',
        'ਉਹਨਾਂ ਨੂੰ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਦਬਾਓ।'
      ],
      'tm.matched': 'ਤਸਵੀਰ ਮਿਲ ਗਈ',
      'tm.start': 'ਦੋ ਇੱਕੋ ਜਿਹੀਆਂ ਦਬਾਓ।',
      'tm.first': function (name) { return name + '। ਹੁਣ ਦੂਜੀ ਤਸਵੀਰ ਲੱਭੋ।'; },
      'tm.match': function (name, left) { return 'ਹਾਂ ਜੀ! ' + left + ' ਬਾਕੀ।'; },
      'tm.matchLast': 'ਸਾਰੀਆਂ ਮਿਲ ਗਈਆਂ!',
      'tm.win': function (n) { return 'ਤੁਸੀਂ ਸਾਰੀਆਂ ' + n + ' ਮਿਲਾ ਲਈਆਂ।'; },
      'tm.next': 'ਹੋਰ ਤਸਵੀਰਾਂ',

      'nh.title': 'ਨੰਬਰ ਲੱਭੋ',
      'nh.howto': [
        'ਪਤੰਗਾਂ ਨੂੰ ਵਾਰੀ ਸਿਰ ਦਬਾਓ: 1, 2, 3…',
        'ਨਾ ਲੱਭੇ ਤਾਂ “ਵਿਖਾਓ” ਦਬਾਓ।'
      ],
      'nh.find': 'ਲੱਭੋ',
      'nh.hint': 'ਵਿਖਾਓ',
      'nh.board': 'ਪਤੰਗਾਂ',
      'nh.doneTile': function (n) { return n + ', ਲੱਭ ਗਿਆ'; },
      'nh.start': function (total) { return '1 ਤੋਂ ਸ਼ੁਰੂ ਕਰੋ।'; },
      'nh.good': function (done, total) { return 'ਬਹੁਤ ਵਧੀਆ! ' + total + ' ਵਿੱਚੋਂ ' + done + '।'; },
      'nh.other': function (tapped, next) { return 'ਇਹ ' + tapped + ' ਹੈ। ' + next + ' ਲੱਭੋ।'; },
      'nh.hintMsg': function (next) { return next + ' ਦੇ ਦੁਆਲੇ ਘੇਰਾ ਹੈ।'; },
      'nh.last': function (total) { return 'ਸਾਰੇ ਲੱਭ ਗਏ!'; },
      'nh.win': function (total) { return '1 ਤੋਂ ' + total + ' ਤੱਕ ਸਾਰੇ ਲੱਭ ਗਏ।'; },
      'nh.next': 'ਹੋਰ ਪਤੰਗਾਂ',

      'pt.title': 'ਵੇਖੋ ਤੇ ਦੁਹਰਾਓ',
      'pt.howto': [
        '“ਵੇਖੋ” ਦਬਾਓ। ਬਟਨ ਇੱਕ-ਇੱਕ ਕਰਕੇ ਚਮਕਣਗੇ।',
        'ਫਿਰ ਉਸੇ ਤਰ੍ਹਾਂ ਵਾਰੀ ਸਿਰ ਦਬਾਓ।'
      ],
      'pt.board': 'ਬਟਨ',
      'pt.watch': 'ਵੇਖੋ',
      'pt.watchAgain': 'ਫਿਰ ਵੇਖੋ',
      'pt.start': '“ਵੇਖੋ” ਦਬਾਓ।',
      'pt.watching': 'ਵੇਖੋ…',
      'pt.yourTurn': function (n) { return 'ਹੁਣ ਤੁਹਾਡੀ ਵਾਰੀ: ' + n + ' ਕਦਮ।'; },
      'pt.step': function (k, n) { return 'ਬਹੁਤ ਵਧੀਆ! ' + n + ' ਵਿੱਚੋਂ ' + k + '।'; },
      'pt.slip': 'ਕੋਈ ਗੱਲ ਨਹੀਂ। ਫਿਰ ਵੇਖੋ।',
      'pt.roundDone': function (next) { return 'ਸ਼ਾਬਾਸ਼! ਹੁਣ ' + next + ' ਕਦਮ।'; },
      'pt.last': function (n) { return 'ਸ਼ਾਬਾਸ਼! ਇਹ ਆਖ਼ਰੀ ਸੀ।'; },
      'pt.win': function (n) { return 'ਤੁਹਾਨੂੰ ' + n + ' ਕਦਮਾਂ ਤੱਕ ਸਭ ਯਾਦ ਰਿਹਾ।'; },
      'pt.next': 'ਅਗਲੀ ਲੜੀ',

      'so.title': 'ਟੋਕਰੀ ਵਿੱਚ ਰੱਖੋ',
      'so.howto': [
        'ਕੋਈ ਤਸਵੀਰ ਦਬਾਓ, ਫਿਰ ਉਸ ਦੀ ਟੋਕਰੀ।',
        'ਜਾਂ ਉਂਗਲ ਨਾਲ ਖਿੱਚ ਕੇ ਪਾਓ।'
      ],
      'so.baskets': 'ਟੋਕਰੀਆਂ',
      'so.table': 'ਤਸਵੀਰਾਂ',
      'so.start': 'ਕੋਈ ਤਸਵੀਰ ਦਬਾਓ, ਫਿਰ ਉਸ ਦੀ ਟੋਕਰੀ।',
      'so.pick': function (item) { return item + '। ਹੁਣ ਇਸ ਦੀ ਟੋਕਰੀ ਦਬਾਓ।'; },
      'so.tapFirst': 'ਪਹਿਲਾਂ ਕੋਈ ਤਸਵੀਰ ਦਬਾਓ।',
      'so.wrong': function (item, basket) { return '“' + basket + '” ਵਿੱਚ ਨਹੀਂ। ਦੂਜੀ ਟੋਕਰੀ ਅਜ਼ਮਾਓ।'; },
      'so.reveal': function (item, basket) { return item + ' ਦੀ ਥਾਂ: “' + basket + '”। ਹੱਥ ਵੇਖੋ।'; },
      'so.good': function (item, basket, left) { return 'ਬਿਲਕੁਲ ਠੀਕ! ' + left + ' ਬਾਕੀ।'; },
      'so.last': function (item, basket) { return 'ਸਭ ਰੱਖ ਦਿੱਤਾ!'; },
      'so.win': function (n) { return 'ਸਾਰੀਆਂ ' + n + ' ਤਸਵੀਰਾਂ ਰੱਖ ਦਿੱਤੀਆਂ।'; },
      'so.next': 'ਹੋਰ ਰੱਖੋ',

      'col.title': 'ਰੰਗ ਭਰੋ',
      'col.howto': [
        'ਕੋਈ ਰੰਗ ਚੁਣੋ।',
        'ਤਸਵੀਰ ਦਾ ਕੋਈ ਹਿੱਸਾ ਦਬਾਓ।'
      ],
      'col.picture': 'ਤਸਵੀਰ। ਹਰ ਹਿੱਸਾ ਇੱਕ ਬਟਨ ਹੈ।',
      'col.palette': 'ਰੰਗ',
      'col.part': function (n) { return 'ਹਿੱਸਾ ' + n; },
      'col.colour': function (name) { return name + ' ਰੰਗ। ਤਸਵੀਰ ਉੱਤੇ ਦਬਾਓ।'; },
      'col.undo': 'ਵਾਪਸ ਲਓ',
      'col.undone': 'ਵਾਪਸ ਲੈ ਲਿਆ।',
      'col.nothingToUndo': 'ਵਾਪਸ ਲੈਣ ਨੂੰ ਕੁਝ ਨਹੀਂ।',
      'col.finish': 'ਪੂਰਾ ਹੋ ਗਿਆ',
      'col.empty': 'ਪਹਿਲਾਂ ਤਸਵੀਰ ਉੱਤੇ ਦਬਾਓ।',
      'col.doneTitle': 'ਬਹੁਤ ਸੋਹਣਾ!',
      'col.keep': 'ਰੰਗ ਭਰਦੇ ਰਹੋ',
      'col.next': 'ਅਗਲੀ ਤਸਵੀਰ',

      'hm.title': 'ਹਾਰਮੋਨੀਅਮ',
      'hm.howto': [
        'ਬਟਨ ਦਬਾ ਕੇ ਰੱਖੋ, ਆਵਾਜ਼ ਆਵੇਗੀ।',
        'ਗੀਤ ਲਈ, ਹੱਥ ਵਾਲਾ ਬਟਨ ਦਬਾਓ।'
      ],
      'hm.board': 'ਹਾਰਮੋਨੀਅਮ ਦੇ ਬਟਨ',
      'hm.listen': 'ਸੁਣੋ',
      'hm.free': 'ਕੋਈ ਵੀ ਬਟਨ ਦਬਾਓ।',
      'hm.start': function (song) { return '“' + song + '”। ਹੱਥ ਵਾਲਾ ਬਟਨ ਦਬਾਓ।'; },
      'hm.next': 'ਅਗਲਾ ਗੀਤ',
      'hm.playFree': 'ਮਰਜ਼ੀ ਨਾਲ ਵਜਾਓ',
      'hm.playSong': 'ਗੀਤ ਵਜਾਓ',
      'hm.other': 'ਹੱਥ ਵਾਲਾ ਬਟਨ ਦਬਾਓ।',
      'hm.listening': 'ਸੁਣੋ…',
      'hm.yourTurn': 'ਹੁਣ ਤੁਹਾਡੀ ਵਾਰੀ।',
      'hm.last': 'ਪੂਰਾ ਗੀਤ ਵੱਜ ਗਿਆ!',
      'hm.win': function (song) { return '“' + song + '” ਵੱਜ ਗਿਆ।'; },

      'rg.title': 'ਰੰਗੋਲੀ',
      'rg.howto': [
        'ਕੋਈ ਰੰਗ ਤੇ ਕੋਈ ਸ਼ਕਲ ਚੁਣੋ।',
        'ਫ਼ਰਸ਼ ਉੱਤੇ ਦਬਾਓ। ਨਿਸ਼ਾਨ ਚਾਰੇ ਪਾਸੇ ਬਣੇਗਾ।'
      ],
      'rg.board': 'ਰੰਗੋਲੀ ਦਾ ਫ਼ਰਸ਼। ਤੀਰ ਵਾਲੇ ਬਟਨਾਂ ਨਾਲ ਬਿੰਦੀਆਂ ਉੱਤੇ ਚੱਲੋ, ਐਂਟਰ ਨਾਲ ਨਿਸ਼ਾਨ ਬਣਾਓ।',
      'rg.shapes': 'ਸ਼ਕਲਾਂ',
      'rg.status': function (colour, shape) { return colour + ' ਰੰਗ, ' + shape + '। ਫ਼ਰਸ਼ ਉੱਤੇ ਦਬਾਓ।'; },
      'rg.empty': 'ਪਹਿਲਾਂ ਫ਼ਰਸ਼ ਉੱਤੇ ਦਬਾਓ।',
      'rg.keep': 'ਸਜਾਉਂਦੇ ਰਹੋ',
      'rg.next': 'ਅਗਲੀ ਰੰਗੋਲੀ',

      'dy.title': 'ਦੀਵੇ ਜਗਾਓ',
      'dy.howto': [
        'ਬਿੰਦੀਆਂ ਉੱਤੇ ਉਂਗਲ ਫੇਰੋ।',
        'ਦੀਵੇ ਤੱਕ ਪਹੁੰਚੋ, ਦੀਵਾ ਜਗ ਪਵੇਗਾ।'
      ],
      'dy.board': 'ਦੀਵਿਆਂ ਵਾਲਾ ਰਾਤ ਦਾ ਅਸਮਾਨ। ਅਗਲੀ ਬਿੰਦੀ ਜਗਾਉਣ ਲਈ ਐਂਟਰ ਦਬਾਓ।',
      'dy.start': 'ਬਿੰਦੀਆਂ ਉੱਤੇ ਉਂਗਲ ਫੇਰੋ।',
      'dy.lit': function (n, total) { return 'ਬਹੁਤ ਸੋਹਣਾ! ' + total + ' ਵਿੱਚੋਂ ' + n + ' ਜਗ ਗਏ।'; },
      'dy.last': 'ਸਾਰੇ ਦੀਵੇ ਜਗ ਗਏ!',
      'dy.win': function (n) { return 'ਤੁਸੀਂ ਸਾਰੇ ' + n + ' ਦੀਵੇ ਜਗਾ ਦਿੱਤੇ।'; },
      'dy.next': 'ਹੋਰ ਦੀਵੇ',
      'tm.board': 'ਤਸਵੀਰਾਂ',
      'tm.start3': 'ਤਿੰਨ ਇੱਕੋ ਜਿਹੀਆਂ ਦਬਾਓ।',
      'tm.first3': function (name) { return name + '। ਦੋ ਹੋਰ ਲੱਭੋ।'; },
      'tm.oneMore': function (name) { return name + '। ਇੱਕ ਹੋਰ।'; },
      'tm.notSame': 'ਇਹ ਇੱਕੋ ਜਿਹੀਆਂ ਨਹੀਂ। ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      'hm.song.birthday': 'ਹੈਪੀ ਬਰਥਡੇ',
      'hm.song.aarti': 'ਓਮ ਜੈ ਜਗਦੀਸ਼ ਹਰੇ',
      'hm.song.raghupati': 'ਰਘੁਪਤੀ ਰਾਘਵ',
      'hm.low': 'ਮੰਦ੍ਰ',
      'hm.high': 'ਤਾਰ',
      'hm.komal': 'ਕੋਮਲ',
      'hm.tivra': 'ਤੀਵ੍ਰ',
      'hm.follow': 'ਬਹੁਤ ਵਧੀਆ! ਹੱਥ ਦੇ ਪਿੱਛੇ ਚੱਲੋ।',
      'hm.lineDone': function (k, total) { return 'ਵਾਹ! ' + total + ' ਵਿੱਚੋਂ ਤੁਕ ' + k + '।'; },
      'ch.title': 'ਚਾਹ ਬਣਾਓ',
      'ch.howto': [
        'ਹਰ ਚੀਜ਼ ਵਾਰੀ ਸਿਰ ਭਾਂਡੇ ਵਿੱਚ ਖਿੱਚ ਕੇ ਪਾਓ।',
        'ਜਾਂ ਬਸ ਉਸ ਨੂੰ ਦਬਾਓ।'
      ],
      'ch.kitchen': 'ਰਸੋਈ: ਚੁੱਲ੍ਹੇ ਉੱਤੇ ਭਾਂਡਾ।',
      'ch.shelf': 'ਪਾਉਣ ਵਾਲਾ ਸਮਾਨ',
      'ch.start': 'ਪਹਿਲਾਂ ਕੀ ਪਾਈਏ?',
      'ch.next': 'ਬਹੁਤ ਵਧੀਆ! ਹੁਣ ਕੀ?',
      'ch.notYet': 'ਅਜੇ ਨਹੀਂ। ਕੋਈ ਹੋਰ ਅਜ਼ਮਾਓ।',
      'ch.hint': 'ਇਹ ਪਾਓ! ਹੱਥ ਵੇਖੋ।',
      'ch.used': ', ਹੋ ਗਿਆ',
      'ch.last': function (r) { return 'ਵਾਹ! ' + r + ' ਤਿਆਰ ਹੈ।'; },
      'ch.win': function (r) { return '“' + r + '” ਤਿਆਰ ਹੈ।'; },
      'ch.nextRecipe': 'ਕੁਝ ਹੋਰ ਬਣਾਓ',
      'photo.open': 'ਇਸ ਨਾਲ ਫ਼ੋਟੋ',
      'photo.take': 'ਫ਼ੋਟੋ ਖਿੱਚੋ',
      'photo.save': 'ਸਾਂਭੋ',
      'photo.again': 'ਫਿਰ ਤੋਂ',
      'photo.smile': 'ਮੁਸਕਰਾਓ! ਫਿਰ ਬਟਨ ਦਬਾਓ।',
      'photo.here': 'ਇਹ ਰਹੀ ਤੁਹਾਡੀ ਫ਼ੋਟੋ!',
      'photo.saved': 'ਹੋ ਗਿਆ!',
      'photo.alt': 'ਤੁਹਾਡੀ ਤਸਵੀਰ ਨਾਲ ਤੁਹਾਡੀ ਫ਼ੋਟੋ',
      'photo.noCamera': 'ਕੈਮਰਾ ਨਹੀਂ ਮਿਲਿਆ। ਤਸਵੀਰ ਫਿਰ ਵੀ ਸਾਂਭ ਸਕਦੇ ਹੋ।',
      'settings.privacy': 'ਬਿਨਾਂ ਨਾਂ ਦੀ ਗਿਣਤੀ ਨਾਲ ਖੇਡਾਂ ਬਿਹਤਰ ਬਣਦੀਆਂ ਹਨ। ਕਿਸੇ ਦਾ ਨਾਂ ਨਹੀਂ ਰੱਖਿਆ ਜਾਂਦਾ।'
    },

    // Every picture and thing the games show, by its English name
    names: {
      // Tile Match
      'Apple': 'ਸੇਬ', 'Banana': 'ਕੇਲਾ', 'Grapes': 'ਅੰਗੂਰ', 'Sunflower': 'ਸੂਰਜਮੁਖੀ',
      'Fish': 'ਮੱਛੀ', 'Butterfly': 'ਤਿਤਲੀ', 'Elephant': 'ਹਾਥੀ', 'Star': 'ਤਾਰਾ',
      'Umbrella': 'ਛੱਤਰੀ', 'Car': 'ਕਾਰ', 'House': 'ਘਰ', 'Clock': 'ਘੜੀ',
      'Tree': 'ਰੁੱਖ', 'Football': 'ਫੁੱਟਬਾਲ', 'Gift': 'ਤੋਹਫ਼ਾ', 'Turtle': 'ਕੱਛੂਕੁੰਮਾ',
      'Rainbow': 'ਸਤਰੰਗੀ ਪੀਂਘ', 'Cup of tea': 'ਚਾਹ', 'Cat': 'ਬਿੱਲੀ', 'Aeroplane': 'ਹਵਾਈ ਜਹਾਜ਼',
      'Mango': 'ਅੰਬ', 'Coconut': 'ਨਾਰੀਅਲ', 'Chilli': 'ਮਿਰਚ', 'Lemon': 'ਨਿੰਬੂ',
      'Tiger': 'ਬਾਘ', 'Peacock': 'ਮੋਰ', 'Parrot': 'ਤੋਤਾ', 'Cow': 'ਗਾਂ',
      'Monkey': 'ਬਾਂਦਰ', 'Camel': 'ਊਠ', 'Train': 'ਰੇਲਗੱਡੀ', 'Bicycle': 'ਸਾਈਕਲ',
      'Auto rickshaw': 'ਆਟੋ ਰਿਕਸ਼ਾ', 'Cricket bat': 'ਕ੍ਰਿਕਟ ਦਾ ਬੱਲਾ', 'Kite': 'ਪਤੰਗ', 'Lamp': 'ਦੀਵਾ',
      'Lotus': 'ਕਮਲ', 'Drum': 'ਢੋਲ',
      'Lantern': 'ਲਾਲਟੈਣ', 'Kolam': 'ਕੋਲਮ', 'Phulkari': 'ਫੁਲਕਾਰੀ', 'Mehndi': 'ਮਹਿੰਦੀ', 'Star pattern': 'ਤਾਰਾ',

      // Sort into Baskets: the baskets
      'Fruit': 'ਫਲ', 'Vegetables': 'ਸਬਜ਼ੀ', 'Sweets': 'ਮਿਠਾਈ', 'Hot': 'ਗਰਮ', 'Cold': 'ਠੰਢਾ',
      'Land': 'ਜ਼ਮੀਨ', 'Water': 'ਪਾਣੀ', 'Sky': 'ਅਸਮਾਨ', 'Kitchen': 'ਰਸੋਈ', 'Puja': 'ਪੂਜਾ',
      'Clothes': 'ਕੱਪੜੇ',
      // ...and what goes in them
      'Orange': 'ਸੰਤਰਾ', 'Watermelon': 'ਹਦਵਾਣਾ', 'Pineapple': 'ਅਨਾਨਾਸ', 'Pear': 'ਨਾਸ਼ਪਾਤੀ',
      'Carrot': 'ਗਾਜਰ', 'Potato': 'ਆਲੂ', 'Brinjal': 'ਬੈਂਗਣ', 'Corn': 'ਛੱਲੀ',
      'Cucumber': 'ਖੀਰਾ', 'Tomato': 'ਟਮਾਟਰ', 'Cauliflower': 'ਗੋਭੀ', 'Onion': 'ਗੰਢਾ',
      'Garlic': 'ਲਸਣ',
      'Cake': 'ਕੇਕ', 'Toffee': 'ਟਾਫ਼ੀ', 'Chocolate': 'ਚਾਕਲੇਟ', 'Honey': 'ਸ਼ਹਿਦ',
      'Biscuit': 'ਬਿਸਕੁਟ', 'Ice cream': 'ਆਈਸਕ੍ਰੀਮ', 'Doughnut': 'ਡੋਨਟ',
      'Fire': 'ਅੱਗ', 'Sun': 'ਸੂਰਜ', 'Hot soup': 'ਗਰਮ ਸੂਪ', 'Candle': 'ਮੋਮਬੱਤੀ',
      'Hot curry': 'ਗਰਮ ਸਬਜ਼ੀ',
      'Ice': 'ਬਰਫ਼', 'Snowman': 'ਬਰਫ਼ ਦਾ ਪੁਤਲਾ', 'Ice gola': 'ਬਰਫ਼ ਦਾ ਗੋਲਾ',
      'Snowy mountain': 'ਬਰਫ਼ੀਲਾ ਪਹਾੜ', 'Snowflake': 'ਬਰਫ਼ ਦਾ ਫੰਬਾ', 'Cold drink': 'ਠੰਢਾ ਸ਼ਰਬਤ',
      'Dog': 'ਕੁੱਤਾ', 'Horse': 'ਘੋੜਾ', 'Goat': 'ਬੱਕਰੀ',
      'Dolphin': 'ਡਾਲਫ਼ਿਨ', 'Crab': 'ਕੇਕੜਾ', 'Whale': 'ਵ੍ਹੇਲ', 'Shark': 'ਸ਼ਾਰਕ',
      'Prawn': 'ਝੀਂਗਾ', 'Octopus': 'ਆਕਟੋਪਸ',
      'Bird': 'ਚਿੜੀ', 'Eagle': 'ਬਾਜ਼', 'Bee': 'ਮਧੂ ਮੱਖੀ', 'Owl': 'ਉੱਲੂ',
      'Frying pan': 'ਕੜਾਹੀ', 'Spoon': 'ਚਮਚਾ', 'Plate': 'ਥਾਲੀ', 'Salt': 'ਲੂਣ',
      'Bowl': 'ਕੌਲੀ', 'Knife': 'ਚਾਕੂ', 'Cup': 'ਕੱਪ',
      'Bell': 'ਘੰਟੀ', 'Flower': 'ਫੁੱਲ', 'Folded hands': 'ਜੁੜੇ ਹੱਥ',
      'Marigold': 'ਗੇਂਦਾ', 'Diya': 'ਦੀਵਾ', 'Temple': 'ਮੰਦਰ',
      'Shirt': 'ਕਮੀਜ਼', 'Dress': 'ਫ਼ਰਾਕ', 'Shoe': 'ਜੁੱਤੀ', 'Scarf': 'ਮਫ਼ਲਰ',
      'Socks': 'ਜੁਰਾਬਾਂ', 'Hat': 'ਟੋਪੀ', 'Gloves': 'ਦਸਤਾਨੇ', 'Coat': 'ਕੋਟ',
      'Sari': 'ਸਾੜੀ',

      // Repeat the Pattern
      'Red circle': 'ਲਾਲ ਗੋਲਾ', 'Blue square': 'ਨੀਲਾ ਚੌਰਸ', 'Green triangle': 'ਹਰਾ ਤਿਕੋਣ',
      'Yellow star': 'ਪੀਲਾ ਤਾਰਾ', 'Purple heart': 'ਜਾਮਣੀ ਦਿਲ', 'Orange diamond': 'ਸੰਤਰੀ ਹੀਰਾ',

      // Colouring Book and Rangoli: the colours and pictures
      'Red': 'ਲਾਲ', 'Saffron': 'ਕੇਸਰੀ', 'Yellow': 'ਪੀਲਾ', 'Light green': 'ਹਲਕਾ ਹਰਾ',
      'Green': 'ਹਰਾ', 'Sky blue': 'ਅਸਮਾਨੀ', 'Blue': 'ਨੀਲਾ', 'Purple': 'ਜਾਮਣੀ',
      'Pink': 'ਗੁਲਾਬੀ', 'Brown': 'ਭੂਰਾ', 'Grey': 'ਸਲੇਟੀ', 'White': 'ਸਫ਼ੇਦ',
      'Rangoli': 'ਰੰਗੋਲੀ',
      // Rangoli shapes
      'Dots': 'ਬਿੰਦੀਆਂ', 'Petals': 'ਪੱਤੀਆਂ', 'Diamonds': 'ਹੀਰੇ', 'Rings': 'ਛੱਲੇ',

      // Making Chai
      'Tea leaves': 'ਚਾਹ ਪੱਤੀ', 'Milk': 'ਦੁੱਧ', 'Sugar': 'ਖੰਡ', 'Cups': 'ਕੱਪ',
      'Ginger': 'ਅਦਰਕ', 'Elaichi': 'ਲਾਚੀ', 'Rice': 'ਚੌਲ', 'Dal': 'ਦਾਲ',
      'Haldi': 'ਹਲਦੀ', 'Ghee': 'ਘਿਓ',
      'Chai': 'ਚਾਹ', 'Nimbu Pani': 'ਸ਼ਿਕੰਜਵੀ', 'Khichdi': 'ਖਿਚੜੀ', 'Masala Chai': 'ਮਸਾਲੇ ਵਾਲੀ ਚਾਹ',
      'Sharbat': 'ਸ਼ਰਬਤ', 'Sweet Lassi': 'ਮਿੱਠੀ ਲੱਸੀ', 'Buttermilk': 'ਨਮਕੀਨ ਲੱਸੀ', 'Filter Coffee': 'ਫ਼ਿਲਟਰ ਕੌਫ਼ੀ', 'Sheer Khurma': 'ਸ਼ੀਰ ਖ਼ੁਰਮਾ',
      'Curd': 'ਦਹੀਂ', 'Cumin': 'ਜੀਰਾ', 'Coffee': 'ਕੌਫ਼ੀ', 'Syrup': 'ਸ਼ਰਬਤ ਦੀ ਬੋਤਲ', 'Vermicelli': 'ਸੇਵੀਆਂ', 'Dates': 'ਖਜੂਰ',
    },

    // Word search topics: ordinary Gurmukhi, no spaces; each word is cut into aksharas for the grid
    // (ਕੱਛੂਕੁੰਮਾ -> ਕੱ | ਛੂ | ਕੁੰ | ਮਾ)
    themes: [
      { name: 'ਫਲ', icon: '🥭', words: ['ਅਮਰੂਦ', 'ਅੰਗੂਰ', 'ਸੰਤਰਾ', 'ਪਪੀਤਾ', 'ਨਾਰੀਅਲ', 'ਹਦਵਾਣਾ', 'ਅਨਾਰ', 'ਖਜੂਰ',
        'ਜਾਮਣ', 'ਨਾਸ਼ਪਾਤੀ', 'ਅਨਾਨਾਸ', 'ਖਰਬੂਜ਼ਾ', 'ਸ਼ਹਿਤੂਤ', 'ਮੌਸਮੀ', 'ਆਲੂਬੁਖਾਰਾ'] },
      { name: 'ਖਾਣਾ', icon: '🍛', words: ['ਪਰੌਂਠਾ', 'ਸਮੋਸਾ', 'ਜਲੇਬੀ', 'ਪਕੌੜੇ', 'ਖਿਚੜੀ', 'ਹਲਵਾ', 'ਅਚਾਰ', 'ਚਟਣੀ',
        'ਪਾਪੜ', 'ਮੱਖਣ', 'ਪਨੀਰ', 'ਪਿੰਨੀਆਂ', 'ਦਲੀਆ', 'ਕਚੌਰੀ'] },
      { name: 'ਪਰਿਵਾਰ', icon: '👪', words: ['ਪਰਿਵਾਰ', 'ਦਾਦਾਜੀ', 'ਦਾਦੀਜੀ', 'ਨਾਨਾਜੀ', 'ਨਾਨੀਜੀ', 'ਮਾਤਾਜੀ', 'ਪਿਤਾਜੀ',
        'ਚਾਚਾਜੀ', 'ਮਾਮਾਜੀ', 'ਭੂਆਜੀ', 'ਮਾਸੀਜੀ', 'ਪੋਤਰਾ', 'ਪੋਤਰੀ', 'ਦੋਹਤਾ', 'ਦੋਹਤੀ', 'ਪਰਾਹੁਣੇ'] },
      { name: 'ਘਰ', icon: '🏠', words: ['ਦਰਵਾਜ਼ਾ', 'ਖਿੜਕੀ', 'ਕਮਰਾ', 'ਪਲੰਘ', 'ਸਰ੍ਹਾਣਾ', 'ਕੁਰਸੀ', 'ਚਾਦਰ', 'ਵਿਹੜਾ',
        'ਰਸੋਈ', 'ਛੱਤਰੀ', 'ਅਲਮਾਰੀ', 'ਰਜਾਈ', 'ਬਾਲਟੀ', 'ਪੌੜੀਆਂ', 'ਬਿਸਤਰਾ'] },
      { name: 'ਜਾਨਵਰ', icon: '🐘', words: ['ਬਾਂਦਰ', 'ਬੱਕਰੀ', 'ਖਰਗੋਸ਼', 'ਹਿਰਨ', 'ਕੱਛੂਕੁੰਮਾ', 'ਗਲਹਿਰੀ', 'ਮਗਰਮੱਛ',
        'ਵੱਛੜਾ', 'ਤੇਂਦੂਆ', 'ਬਲਦ', 'ਲੂੰਬੜੀ', 'ਜਿਰਾਫ਼', 'ਕੰਗਾਰੂ', 'ਜ਼ੈਬਰਾ'] },
      { name: 'ਪੰਛੀ', icon: '🦜', words: ['ਕਬੂਤਰ', 'ਚਿੜੀਆਂ', 'ਕੋਇਲ', 'ਬੁਲਬੁਲ', 'ਬਗਲਾ', 'ਬੱਤਖ਼', 'ਸਾਰਸ', 'ਕੁੱਕੜ',
        'ਕੁੱਕੜੀ', 'ਤਿੱਤਰ', 'ਬਟੇਰਾ', 'ਮੋਰਨੀ', 'ਕਠਫੋੜਾ', 'ਪਪੀਹਾ'] },
      { name: 'ਤਿਉਹਾਰ', icon: '🎆', words: ['ਦੀਵਾਲੀ', 'ਲੋਹੜੀ', 'ਵਿਸਾਖੀ', 'ਗੁਰਪੁਰਬ', 'ਰੱਖੜੀ', 'ਦੁਸਹਿਰਾ', 'ਬਸੰਤ',
        'ਮਿਠਾਈ', 'ਰੰਗੋਲੀ', 'ਪਤੰਗ', 'ਪਟਾਕੇ', 'ਫੁਲਝੜੀ', 'ਭੰਗੜਾ', 'ਗੁਲਾਲ', 'ਪਿਚਕਾਰੀ', 'ਲੰਗਰ'] },
      { name: 'ਰੰਗ', icon: '🎨', words: ['ਗੁਲਾਬੀ', 'ਜਾਮਣੀ', 'ਸੰਤਰੀ', 'ਸਫ਼ੇਦ', 'ਅਸਮਾਨੀ', 'ਸੁਨਹਿਰੀ', 'ਕੇਸਰੀ',
        'ਬਸੰਤੀ', 'ਸਲੇਟੀ', 'ਰੰਗੀਨ', 'ਫ਼ਿਰੋਜ਼ੀ', 'ਬਦਾਮੀ', 'ਚਮਕੀਲਾ', 'ਬੈਂਗਣੀ'] },
      { name: 'ਕੱਪੜੇ', icon: '👗', words: ['ਕੁੜਤਾ', 'ਪਜਾਮਾ', 'ਦੁਪੱਟਾ', 'ਸਵੈਟਰ', 'ਚੱਪਲ', 'ਰੁਮਾਲ', 'ਕਮੀਜ਼', 'ਸਲਵਾਰ',
        'ਪਗੜੀ', 'ਦਸਤਾਰ', 'ਮਫ਼ਲਰ', 'ਫੁਲਕਾਰੀ', 'ਜੁਰਾਬਾਂ', 'ਦਸਤਾਨੇ', 'ਲਹਿੰਗਾ'] },
      { name: 'ਮੌਸਮ', icon: '☀️', words: ['ਬਾਰਿਸ਼', 'ਬੱਦਲ', 'ਬਿਜਲੀ', 'ਗਰਮੀ', 'ਸਰਦੀ', 'ਕੋਹਰਾ', 'ਬਰਸਾਤ', 'ਸਾਵਣ',
        'ਤੂਫ਼ਾਨ', 'ਅਸਮਾਨ', 'ਸੂਰਜ', 'ਹਨੇਰੀ', 'ਝੱਖੜ', 'ਸਿਆਲ', 'ਪਤਝੜ', 'ਬਹਾਰ'] }
    ],

    // The harmonium: the sargam as musicians write it, and the songs' syllables as they are sung
    notes: { S: 'ਸਾ', R: 'ਰੇ', G: 'ਗ', M: 'ਮ', P: 'ਪ', D: 'ਧ', N: 'ਨੀ' },
    lyrics: {
      // Happy Birthday (English sounds)
      'है': 'ਹੈ', 'प्पी': 'ਪੀ', 'बर्थ': 'ਬਰਥ', 'डे': 'ਡੇ', 'टू': 'ਟੂ', 'यू': 'ਯੂ',
      'डियर': 'ਡੀਅਰ', 'फ्रेंड': 'ਫ੍ਰੈਂਡ',
      // Om Jai Jagdish Hare
      'ॐ': 'ਓਮ', 'जय': 'ਜੈ', 'ज': 'ਜ', 'ग': 'ਗ', 'दी': 'ਦੀ', 'श': 'ਸ਼', 'ह': 'ਹ', 'रे': 'ਰੇ',
      'स्वा': 'ਸਵਾ', 'मी': 'ਮੀ', 'भ': 'ਭ', 'क्त': 'ਕਤ', 'नों': 'ਨੋਂ', 'के': 'ਕੇ', 'सं': 'ਸੰ',
      'कट': 'ਕਟ', 'क्षण': 'ਕਸ਼ਣ', 'में': 'ਮੇਂ', 'दूर': 'ਦੂਰ', 'क': 'ਕ',
      // Raghupati Raghav
      'र': 'ਰ', 'घु': 'ਘੁ', 'प': 'ਪ', 'ति': 'ਤਿ', 'रा': 'ਰਾ', 'घ': 'ਘ', 'व': 'ਵ', 'जा': 'ਜਾ',
      'राम': 'ਰਾਮ', 'त': 'ਤ', 'पा': 'ਪਾ', 'न': 'ਨ', 'सी': 'ਸੀ', 'ता': 'ਤਾ', 'म': 'ਮ', 'म्': 'ਮ',
      'भज': 'ਭਜ', 'प्या': 'ਪਿਆ', 'तू': 'ਤੂ'
    }
  });
})(window.SG);
