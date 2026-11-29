// English. The pictures and things are named in each game's own file.
//
// One language is one file like this: every word the player reads, and how the language is
// written. Load it with a <script> tag in index.html (after js/i18n.js) and add it to FILES in sw.js.
(function (SG) {
  'use strict';

  SG.addLanguage({
    code: 'en',
    name: 'English',      // in its own script, as its readers look for it
    english: 'English',
    script: 'latn',       // how it is written (js/scripts.js)
    pictures: 'classic',  // Tile Match's pictures: 'classic' or 'indian'
    strings: {
      appName: 'Sunny Games',
      home: 'Home',
      language: 'Language',
      sound: 'Sound', on: 'On', off: 'Off',
      hand: 'Playing hand', left: 'Left', right: 'Right',
      settings: 'Settings',
      start: 'Start',
      back: 'Back',
      howto: 'How to play',
      wellDone: 'Well done!',
      nextGame: 'Next Game',
      levels: 'Levels', // (the family's page in Settings: each game's level, a step easier or harder)
      levelOf: function (n, total) { return 'Level ' + n + ' of ' + total; },
      easier: 'Easier', harder: 'Harder',

      'ws.title': 'Word Search',
      'ws.next': 'Next Puzzle',
      'ws.howto': [
        'Slide your finger along a word.',
        'Or tap its first letter, then its last.'
      ],
      'ws.list': 'Words to find',
      'ws.trophies': 'Words you found',
      'ws.grid': 'Letter grid. Arrow keys move. Press Enter on the first letter of a word, then on its last letter.',
      'ws.hint': 'Hint',
      'ws.foundNote': ' (found)',
      'ws.found': function (n, total) { return n + ' of ' + total + ' found'; },
      'ws.lookFor': function (word) { return 'Look for ' + word + '.'; },
      'ws.first': function (letter) { return 'First letter: ' + letter + '. Now the last.'; },
      'ws.foundWord': function (word, left) { return word + '! ' + left + ' to go.'; },
      'ws.foundLast': function (word) { return word + '! All found!'; },
      'ws.win': function (total) { return 'All ' + total + ' words found.'; },

      'tm.title': 'Tile Match',
      'tm.howto': [
        'Find pictures that are the same.',
        'Tap them, one after another.'
      ],
      'tm.matched': 'matched',
      'tm.start': 'Tap two that are the same.',
      'tm.first': function (name) { return name + '. Find the other one.'; },
      'tm.match': function (name, left) { return 'Yes! ' + left + ' to go.'; },
      'tm.matchLast': 'All matched!',
      'tm.win': function (n) { return 'You matched all ' + n + '.'; },
      'tm.next': 'More Pictures',

      'nh.title': 'Number Hunt',
      'nh.howto': [
        'Tap the kites in order: 1, 2, 3…',
        'Stuck? Press “Show Me”.'
      ],
      'nh.find': 'Find',
      'nh.hint': 'Show Me',
      'nh.board': 'Kites',
      'nh.doneTile': function (n) { return n + ', found'; },
      'nh.start': function (total) { return 'Start with 1.'; },
      'nh.good': function (done, total) { return 'Good! ' + done + ' of ' + total + '.'; },
      'nh.other': function (tapped, next) { return 'That is ' + tapped + '. Find ' + next + '.'; },
      'nh.hintMsg': function (next) { return next + ' is circled.'; },
      'nh.last': function (total) { return 'All found!'; },
      'nh.win': function (total) { return 'You found 1 to ' + total + '.'; },
      'nh.next': 'More Kites',

      'pt.title': 'Repeat the Pattern',
      'pt.howto': [
        'Press “Watch”. The pads light up, one after another.',
        'Then tap them in the same order.'
      ],
      'pt.board': 'Pads',
      'pt.watch': 'Watch',
      'pt.watchAgain': 'Watch Again',
      'pt.start': 'Press “Watch”.',
      'pt.watching': 'Watch…',
      'pt.yourTurn': function (n) { return 'Your turn: ' + n + ' steps.'; },
      'pt.step': function (k, n) { return 'Good! ' + k + ' of ' + n + '.'; },
      'pt.slip': 'Not quite. Watch again.',
      'pt.roundDone': function (next) { return 'Well done! Now ' + next + ' steps.'; },
      'pt.last': function (n) { return 'Well done! That was the last.'; },
      'pt.win': function (n) { return 'You remembered them all, up to ' + n + ' steps.'; },
      'pt.next': 'Next Pattern',

      'so.title': 'Sort into Baskets',
      'so.howto': [
        'Tap a picture, then its basket.',
        'Or slide it in.'
      ],
      'so.baskets': 'Baskets',
      'so.table': 'Pictures',
      'so.start': 'Tap a picture, then its basket.',
      'so.pick': function (item) { return item + '. Now tap its basket.'; },
      'so.tapFirst': 'First tap a picture.',
      'so.wrong': function (item, basket) { return 'Not in ' + basket + '. Try another.'; },
      'so.reveal': function (item, basket) { return item + ' goes in ' + basket + '. See the hand.'; },
      'so.good': function (item, basket, left) { return 'Yes! ' + left + ' to go.'; },
      'so.last': function (item, basket) { return 'All sorted!'; },
      'so.win': function (n) { return 'All ' + n + ' sorted.'; },
      'so.next': 'Sort More',

      'col.title': 'Colouring Book',
      'col.howto': [
        'Choose a colour.',
        'Tap part of the picture.'
      ],
      'col.picture': 'Picture. Each part is a button.',
      'col.palette': 'Colours',
      'col.part': function (n) { return 'Part ' + n; },
      'col.colour': function (name) { return name + '. Tap the picture.'; },
      'col.undo': 'Undo',
      'col.undone': 'Taken back.',
      'col.nothingToUndo': 'Nothing to take back.',
      'col.finish': 'I’m Finished',
      'col.empty': 'Tap the picture first.',
      'col.doneTitle': 'Beautiful!',
      'col.keep': 'Keep Colouring',
      'col.next': 'Next Picture',

      'hm.title': 'Harmonium',
      'hm.howto': [
        'Press a key and hold it to play.',
        'For a song, press the key with the hand on it.'
      ],
      'hm.board': 'Harmonium keys',
      'hm.listen': 'Listen',
      'hm.free': 'Press any key.',
      'hm.start': function (song) { return song + '. Press the key with the hand.'; },
      'hm.next': 'Next Song',
      'hm.playFree': 'Play Freely',
      'hm.playSong': 'Play a Song',
      'hm.other': 'Try the key with the hand.',
      'hm.listening': 'Listen…',
      'hm.yourTurn': 'Your turn.',
      'hm.last': 'You played the whole song!',
      'hm.win': function (song) { return 'You played ' + song + '.'; },

      'rg.title': 'Rangoli Mirror',
      'rg.howto': [
        'Choose a colour and a shape.',
        'Tap the floor. It repeats all round.'
      ],
      'rg.board': 'Rangoli floor. Arrow keys move round the dots; Enter makes a mark.',
      'rg.shapes': 'Shapes',
      'rg.status': function (colour, shape) { return colour + ' ' + shape.toLowerCase() + '. Tap the floor.'; },
      'rg.empty': 'Tap the floor first.',
      'rg.keep': 'Keep Going',
      'rg.next': 'Next Rangoli',

      'dy.title': 'Diya Trail',
      'dy.howto': [
        'Slide your finger along the dots.',
        'Reach a diya and it lights.'
      ],
      'dy.board': 'Night sky with diyas. Press Enter to light the next dot.',
      'dy.start': 'Slide along the dots.',
      'dy.lit': function (n, total) { return 'Lovely! ' + n + ' of ' + total + ' lit.'; },
      'dy.last': 'Every diya is lit!',
      'dy.win': function (n) { return 'You lit all ' + n + ' diyas.'; },
      'dy.next': 'More Diyas',
      'tm.board': 'Pictures',
      'tm.start3': 'Tap three that are the same.',
      'tm.first3': function (name) { return name + '. Find two more.'; },
      'tm.oneMore': function (name) { return name + '. One more.'; },
      'tm.notSame': 'Not the same. Try again.',
      'hm.song.birthday': 'Happy Birthday',
      'hm.song.aarti': 'Om Jai Jagdish Hare',
      'hm.song.raghupati': 'Raghupati Raghav',
      'hm.low': 'low',
      'hm.high': 'high',
      'hm.komal': 'komal',
      'hm.tivra': 'tivra',
      'hm.follow': 'Good! Follow the hand.',
      'hm.lineDone': function (k, total) { return 'Lovely! Line ' + k + ' of ' + total + '.'; },
      'ch.title': 'Making Chai',
      'ch.howto': [
        'Slide each thing into the pan, in order.',
        'Or just tap it.'
      ],
      'ch.kitchen': 'The kitchen: the pan on the stove.',
      'ch.shelf': 'Things to put in',
      'ch.start': 'What goes in first?',
      'ch.next': 'Good! What next?',
      'ch.notYet': 'Not yet. Try another.',
      'ch.hint': 'This one! See the hand.',
      'ch.used': ', done',
      'ch.last': function (r) { return r + ' is ready!'; },
      'ch.win': function (r) { return r + ' is ready. Enjoy!'; },
      'ch.nextRecipe': 'Next Recipe',
      'photo.open': 'Photo with it',
      'photo.take': 'Take photo',
      'photo.save': 'Save',
      'photo.again': 'Again',
      'photo.smile': 'Smile! Then press the button.',
      'photo.here': 'Here is your photo!',
      'photo.saved': 'Saved!',
      'photo.alt': 'Your photo with your picture',
      'photo.noCamera': 'The camera is not available. You can still save the picture.',
      'settings.privacy': 'Anonymous use counts help improve the games. No names are kept.'
    }
  });
})(window.SG);
