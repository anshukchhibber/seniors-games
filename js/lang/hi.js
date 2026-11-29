// Hindi. The pictures and things are named in each game's own file, and the
// word search words are in js/words.js.
//
// One language is one file like this: every word the player reads, and how the language is
// written. Load it with a <script> tag in index.html (after js/i18n.js) and add it to FILES in sw.js.
(function (SG) {
  'use strict';

  SG.addLanguage({
    code: 'hi',
    name: 'हिंदी',        // in its own script, as its readers look for it
    english: 'Hindi',
    script: 'deva',       // how it is written (js/scripts.js)
    pictures: 'indian',   // Tile Match's pictures: 'classic' or 'indian'
    // Polite -इए forms throughout; "pair" is always जोड़ी (feminine); sentences are phrased so they
    // never depend on the gender of a picture's name.
    strings: {
      appName: 'सनी गेम्स',
      home: 'होम',
      language: 'भाषा',
      sound: 'आवाज़', on: 'चालू', off: 'बंद',
      hand: 'खेलने वाला हाथ', left: 'बायाँ', right: 'दायाँ',
      settings: 'सेटिंग',
      start: 'शुरू कीजिए',
      back: 'वापस',
      howto: 'कैसे खेलें',
      wellDone: 'शाबाश!',
      nextGame: 'अगला खेल',
      levels: 'लेवल', // (the family's page in Settings: each game's level, a step easier or harder)
      levelOf: function (n, total) { return 'लेवल ' + n + ' / ' + total; },
      easier: 'और आसान', harder: 'और कठिन',

      'ws.title': 'शब्द खोज',
      'ws.next': 'अगली पहेली',
      'ws.howto': [
        'शब्द पर उँगली फिराइए।',
        'या पहला अक्षर दबाइए, फिर आख़िरी।'
      ],
      'ws.list': 'ढूँढ़ने वाले शब्द',
      'ws.trophies': 'आपके ढूँढ़े हुए शब्द',
      'ws.grid': 'अक्षरों की जाली। तीर वाले बटनों से चलिए। शब्द के पहले अक्षर पर एंटर दबाइए, फिर आख़िरी अक्षर पर।',
      'ws.hint': 'संकेत',
      'ws.foundNote': ' (मिल गया)',
      'ws.found': function (n, total) { return total + ' में से ' + n + ' मिले'; },
      'ws.lookFor': function (word) { return '“' + word + '” ढूँढ़िए।'; },
      'ws.first': function (letter) { return 'पहला अक्षर: ' + letter + '। अब आख़िरी।'; },
      'ws.foundWord': function (word, left) { return '“' + word + '” मिल गया! ' + left + ' बाकी।'; },
      'ws.foundLast': function (word) { return '“' + word + '” मिल गया! सब मिल गए!'; },
      'ws.win': function (total) { return 'सभी ' + total + ' शब्द मिल गए।'; },

      'tm.title': 'जोड़ी मिलाओ',
      'tm.howto': [
        'एक जैसी तस्वीरें ढूँढ़िए।',
        'उन्हें एक-एक करके दबाइए।'
      ],
      'tm.matched': 'मिल गई',
      'tm.start': 'दो एक जैसी दबाइए।',
      'tm.first': function (name) { return name + '। अब दूसरी ढूँढ़िए।'; },
      'tm.match': function (name, left) { return 'हाँ! ' + left + ' बाकी।'; },
      'tm.matchLast': 'सब मिल गईं!',
      'tm.win': function (n) { return 'आपने सभी ' + n + ' मिला लीं।'; },
      'tm.next': 'और तस्वीरें',

      'nh.title': 'अंक खोज',
      'nh.howto': [
        'पतंगों को क्रम से दबाइए: 1, 2, 3…',
        'अटक जाएँ तो “दिखाइए” दबाइए।'
      ],
      'nh.find': 'ढूँढ़िए',
      'nh.hint': 'दिखाइए',
      'nh.board': 'पतंगें',
      'nh.doneTile': function (n) { return n + ', मिल गया'; },
      'nh.start': function (total) { return '1 से शुरू कीजिए।'; },
      'nh.good': function (done, total) { return 'बहुत अच्छे! ' + total + ' में से ' + done + '।'; },
      'nh.other': function (tapped, next) { return 'यह ' + tapped + ' है। ' + next + ' ढूँढ़िए।'; },
      'nh.hintMsg': function (next) { return next + ' पर घेरा बना है।'; },
      'nh.last': function (total) { return 'सब मिल गए!'; },
      'nh.win': function (total) { return '1 से ' + total + ' तक सब मिल गए।'; },
      'nh.next': 'और पतंगें',

      'pt.title': 'क्रम दोहराइए',
      'pt.howto': [
        '“देखिए” दबाइए। बटन एक-एक करके चमकेंगे।',
        'फिर उन्हें उसी क्रम में दबाइए।'
      ],
      'pt.board': 'बटन',
      'pt.watch': 'देखिए',
      'pt.watchAgain': 'फिर से देखिए',
      'pt.start': '“देखिए” दबाइए।',
      'pt.watching': 'देखिए…',
      'pt.yourTurn': function (n) { return 'अब आपकी बारी: ' + n + ' क़दम।'; },
      'pt.step': function (k, n) { return 'बहुत अच्छे! ' + n + ' में से ' + k + '।'; },
      'pt.slip': 'कोई बात नहीं। फिर से देखिए।',
      'pt.roundDone': function (next) { return 'बहुत बढ़िया! अब ' + next + ' क़दम।'; },
      'pt.last': function (n) { return 'बहुत बढ़िया! यह आख़िरी था।'; },
      'pt.win': function (n) { return 'आपने ' + n + ' क़दम तक सब याद रखे।'; },
      'pt.next': 'अगला क्रम',

      'so.title': 'टोकरी में रखिए',
      'so.howto': [
        'कोई तस्वीर दबाइए, फिर उसकी टोकरी।',
        'या उसे खिसकाकर डालिए।'
      ],
      'so.baskets': 'टोकरियाँ',
      'so.table': 'तस्वीरें',
      'so.start': 'कोई तस्वीर दबाइए, फिर उसकी टोकरी।',
      'so.pick': function (item) { return item + '। अब इसकी टोकरी दबाइए।'; },
      'so.tapFirst': 'पहले कोई तस्वीर दबाइए।',
      'so.wrong': function (item, basket) { return '“' + basket + '” में नहीं। दूसरी आज़माइए।'; },
      'so.reveal': function (item, basket) { return item + ' की जगह: “' + basket + '”। हाथ देखिए।'; },
      'so.good': function (item, basket, left) { return 'बिल्कुल सही! ' + left + ' बाकी।'; },
      'so.last': function (item, basket) { return 'सब रख दिया!'; },
      'so.win': function (n) { return 'सभी ' + n + ' तस्वीरें रख दीं।'; },
      'so.next': 'और रखिए',

      'col.title': 'रंग भरिए',
      'col.howto': [
        'एक रंग चुनिए।',
        'तस्वीर का कोई हिस्सा दबाइए।'
      ],
      'col.picture': 'तस्वीर। हर हिस्सा एक बटन है।',
      'col.palette': 'रंग',
      'col.part': function (n) { return 'हिस्सा ' + n; },
      'col.colour': function (name) { return name + ' रंग। तस्वीर पर दबाइए।'; },
      'col.undo': 'वापस लीजिए',
      'col.undone': 'वापस ले लिया।',
      'col.nothingToUndo': 'वापस लेने को कुछ नहीं।',
      'col.finish': 'पूरा हो गया',
      'col.empty': 'पहले तस्वीर पर दबाइए।',
      'col.doneTitle': 'बहुत सुंदर!',
      'col.keep': 'रंग भरते रहिए',
      'col.next': 'अगली तस्वीर',

      'hm.title': 'हारमोनियम',
      'hm.howto': [
        'बटन दबाकर रखिए, सुर बजेगा।',
        'गाने के लिए, हाथ वाला बटन दबाइए।'
      ],
      'hm.board': 'हारमोनियम के बटन',
      'hm.listen': 'सुनिए',
      'hm.free': 'कोई भी बटन दबाइए।',
      'hm.start': function (song) { return '“' + song + '”। हाथ वाला बटन दबाइए।'; },
      'hm.next': 'अगला गाना',
      'hm.playFree': 'मन से बजाइए',
      'hm.playSong': 'गाना बजाइए',
      'hm.other': 'हाथ वाला बटन दबाइए।',
      'hm.listening': 'सुनिए…',
      'hm.yourTurn': 'अब आपकी बारी।',
      'hm.last': 'पूरा गाना बज गया!',
      'hm.win': function (song) { return '“' + song + '” बज गया।'; },

      'rg.title': 'रंगोली',
      'rg.howto': [
        'एक रंग और एक आकार चुनिए।',
        'ज़मीन पर दबाइए। निशान चारों ओर बनेगा।'
      ],
      'rg.board': 'रंगोली की ज़मीन। तीर वाले बटनों से बिंदुओं पर चलिए, एंटर से निशान बनाइए।',
      'rg.shapes': 'आकार',
      'rg.status': function (colour, shape) { return colour + ' रंग, ' + shape + '। ज़मीन पर दबाइए।'; },
      'rg.empty': 'पहले ज़मीन पर दबाइए।',
      'rg.keep': 'सजाते रहिए',
      'rg.next': 'अगली रंगोली',

      'dy.title': 'दीयों की राह',
      'dy.howto': [
        'बिंदुओं पर उँगली फिराइए।',
        'दीये तक पहुँचते ही वह जल उठेगा।'
      ],
      'dy.board': 'दीयों वाला रात का आसमान। अगला बिंदु जलाने के लिए एंटर दबाइए।',
      'dy.start': 'बिंदुओं पर उँगली फिराइए।',
      'dy.lit': function (n, total) { return 'बहुत सुंदर! ' + total + ' में से ' + n + ' जले।'; },
      'dy.last': 'सारे दीये जल गए!',
      'dy.win': function (n) { return 'आपने सभी ' + n + ' दीये जला दिए।'; },
      'dy.next': 'और दीये',
      'tm.board': 'तस्वीरें',
      'tm.start3': 'तीन एक जैसी दबाइए।',
      'tm.first3': function (name) { return name + '। दो और ढूँढ़िए।'; },
      'tm.oneMore': function (name) { return name + '। एक और।'; },
      'tm.notSame': 'ये एक जैसी नहीं हैं। फिर कोशिश कीजिए।',
      'hm.song.birthday': 'हैप्पी बर्थडे',
      'hm.song.aarti': 'ॐ जय जगदीश हरे',
      'hm.song.raghupati': 'रघुपति राघव',
      'hm.low': 'मंद्र',
      'hm.high': 'तार',
      'hm.komal': 'कोमल',
      'hm.tivra': 'तीव्र',
      'hm.follow': 'बहुत अच्छे! हाथ के पीछे चलिए।',
      'hm.lineDone': function (k, total) { return 'वाह! ' + total + ' में से पंक्ति ' + k + '।'; },
      'ch.title': 'चाय बनाइए',
      'ch.howto': [
        'हर चीज़ क्रम से बरतन में खिसकाइए।',
        'या बस उसे दबाइए।'
      ],
      'ch.kitchen': 'रसोई: चूल्हे पर बरतन।',
      'ch.shelf': 'डालने का सामान',
      'ch.start': 'पहले क्या डालें?',
      'ch.next': 'बहुत अच्छे! अब क्या?',
      'ch.notYet': 'अभी नहीं। दूसरा आज़माइए।',
      'ch.hint': 'यह वाला! हाथ देखिए।',
      'ch.used': ', हो गया',
      'ch.last': function (r) { return 'वाह! ' + r + ' तैयार है।'; },
      'ch.win': function (r) { return '“' + r + '” तैयार है।'; },
      'ch.nextRecipe': 'कुछ और बनाइए',
      'photo.open': 'इसके साथ फ़ोटो',
      'photo.take': 'फ़ोटो लीजिए',
      'photo.save': 'सहेजिए',
      'photo.again': 'फिर से',
      'photo.smile': 'मुस्कुराइए! फिर बटन दबाइए।',
      'photo.here': 'यह रही आपकी फ़ोटो!',
      'photo.saved': 'हो गया!',
      'photo.alt': 'आपकी तस्वीर के साथ आपकी फ़ोटो',
      'photo.noCamera': 'कैमरा नहीं मिला। तस्वीर फिर भी सहेज सकते हैं।',
      'settings.privacy': 'बिना नाम की गिनती से खेल बेहतर बनते हैं। कोई नाम नहीं रखा जाता।'
    }
  });
})(window.SG);
