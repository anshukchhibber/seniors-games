// Marathi. Polite plural forms throughout (दाबा, पाहा, शोधा, तुम्ही); sentences are phrased so
// they never depend on the gender of a picture's name. Home words where Marathi has its own:
// पणती for a diya, पातेले for the pan, ठिपके for rangoli dots, पट्टी for a harmonium key.
// The harmonium's notes and songs are Hindi's (Devanagari).
(function (SG) {
  'use strict';

  SG.addLanguage({
    code: 'mr',
    name: 'मराठी',         // in its own script, as its readers look for it
    english: 'Marathi',
    script: 'deva',
    digits: '०१२३४५६७८९', // numbers in its own digits, as its readers see them every day (docs/research)
    letters: 'कखगघचछजटडणतथदधनपफबभमयरलवशसहळळ', // its grid's filler letters, with ळ (js/scripts.js)        // how it is written (js/scripts.js)
    pictures: 'indian', // Tile Match's pictures: 'classic' or 'indian'
    strings: {
      appName: 'सनी गेम्स',
      home: 'होम',
      language: 'भाषा',
      sound: 'आवाज', on: 'चालू', off: 'बंद',
      hand: 'खेळण्याचा हात', left: 'डावा', right: 'उजवा',
      settings: 'सेटिंग',
      start: 'सुरू करा',
      back: 'मागे',
      howto: 'कसे खेळायचे',
      wellDone: 'शाबास!',
      nextGame: 'पुढचा खेळ',
      levels: 'लेव्हल', // (the family's page in Settings: each game's level, a step easier or harder)
      levelOf: function (n, total) { return 'लेव्हल ' + n + ' / ' + total; },
      easier: 'अजून सोपे', harder: 'अजून कठीण',

      'ws.title': 'शब्द शोधा',
      'ws.next': 'पुढचे कोडे',
      'ws.howto': [
        'शब्दावरून बोट फिरवा.',
        'किंवा पहिले अक्षर दाबा, मग शेवटचे.'
      ],
      'ws.list': 'शोधायचे शब्द',
      'ws.trophies': 'तुम्हाला सापडलेले शब्द',
      'ws.grid': 'अक्षरांची जाळी. बाणांच्या बटणांनी फिरा. शब्दाच्या पहिल्या अक्षरावर एंटर दाबा, मग शेवटच्या अक्षरावर.',
      'ws.hint': 'मदत',
      'ws.foundNote': ' (सापडला)',
      'ws.found': function (n, total) { return total + ' पैकी ' + n + ' सापडले'; },
      'ws.lookFor': function (word) { return '“' + word + '” शोधा.'; },
      'ws.first': function (letter) { return 'पहिले अक्षर: ' + letter + '. आता शेवटचे.'; },
      'ws.foundWord': function (word, left) { return 'छान! “' + word + '”. ' + left + ' बाकी.'; },
      'ws.foundLast': function (word) { return 'छान! “' + word + '”. सगळे शब्द सापडले!'; },
      'ws.win': function (total) { return 'सगळे ' + total + ' शब्द सापडले.'; },

      'tm.title': 'जोड्या लावा',
      'tm.howto': [
        'सारखी चित्रे शोधा.',
        'एकामागून एक दाबा.'
      ],
      'tm.matched': 'जुळले',
      'tm.start': 'सारखी दोन चित्रे दाबा.',
      'tm.first': function (name) { return name + '. आता दुसरे शोधा.'; },
      'tm.match': function (name, left) { return 'छान! ' + left + ' बाकी.'; },
      'tm.matchLast': 'सगळी जुळली!',
      'tm.win': function (n) { return 'तुम्ही सगळे ' + n + ' जुळवले.'; },
      'tm.next': 'आणखी चित्रे',

      'nh.title': 'आकडे शोधा',
      'nh.howto': [
        'पतंग क्रमाने दाबा: १, २, ३…',
        'अडकलात तर “दाखवा” दाबा.'
      ],
      'nh.find': 'शोधा',
      'nh.hint': 'दाखवा',
      'nh.board': 'पतंग',
      'nh.doneTile': function (n) { return n + ', सापडला'; },
      'nh.start': function (total) { return '१ पासून सुरू करा.'; },
      'nh.good': function (done, total) { return 'छान! ' + total + ' पैकी ' + done + '.'; },
      'nh.other': function (tapped, next) { return 'हा ' + tapped + ' आहे. ' + next + ' शोधा.'; },
      'nh.hintMsg': function (next) { return next + ' भोवती गोल आहे.'; },
      'nh.last': function (total) { return 'सगळे सापडले!'; },
      'nh.win': function (total) { return '१ ते ' + total + ' सगळे सापडले.'; },
      'nh.next': 'आणखी पतंग',

      'pt.title': 'पाहा आणि दाबा',
      'pt.howto': [
        '“पाहा” दाबा. बटणे एकामागून एक चमकतील.',
        'मग त्याच क्रमाने ती दाबा.'
      ],
      'pt.board': 'बटणे',
      'pt.watch': 'पाहा',
      'pt.watchAgain': 'पुन्हा पाहा',
      'pt.start': '“पाहा” दाबा.',
      'pt.watching': 'पाहा…',
      'pt.yourTurn': function (n) { return 'आता तुमची पाळी: ' + n + ' बटणे.'; },
      'pt.step': function (k, n) { return 'छान! ' + n + ' पैकी ' + k + '.'; },
      'pt.slip': 'काही हरकत नाही. पुन्हा पाहा.',
      'pt.roundDone': function (next) { return 'खूप छान! आता ' + next + ' बटणे.'; },
      'pt.last': function (n) { return 'खूप छान! हा शेवटचा होता.'; },
      'pt.win': function (n) { return 'तुम्हाला ' + n + ' बटणांपर्यंत सगळे आठवले.'; },
      'pt.next': 'पुढचा क्रम',

      'so.title': 'टोपलीत ठेवा',
      'so.howto': [
        'एक चित्र दाबा, मग त्याची टोपली.',
        'किंवा ते सरकवून आत टाका.'
      ],
      'so.baskets': 'टोपल्या',
      'so.table': 'चित्रे',
      'so.start': 'एक चित्र दाबा, मग त्याची टोपली.',
      'so.pick': function (item) { return item + '. आता त्याची टोपली दाबा.'; },
      'so.tapFirst': 'आधी एक चित्र दाबा.',
      'so.wrong': function (item, basket) { return '“' + basket + '” मध्ये नाही. दुसरी टोपली पाहा.'; },
      'so.reveal': function (item, basket) { return item + ': “' + basket + '” मध्ये. हात पाहा.'; },
      'so.good': function (item, basket, left) { return 'बरोबर! ' + left + ' बाकी.'; },
      'so.last': function (item, basket) { return 'सगळे ठेवून झाले!'; },
      'so.win': function (n) { return 'सगळी ' + n + ' चित्रे ठेवली.'; },
      'so.next': 'आणखी ठेवा',

      'col.title': 'रंग भरा',
      'col.howto': [
        'एक रंग निवडा.',
        'चित्राचा एखादा भाग दाबा.'
      ],
      'col.picture': 'चित्र. प्रत्येक भाग एक बटण आहे.',
      'col.palette': 'रंग',
      'col.part': function (n) { return 'भाग ' + n; },
      'col.colour': function (name) { return name + ' रंग. चित्रावर दाबा.'; },
      'col.undo': 'मागे घ्या',
      'col.undone': 'मागे घेतले.',
      'col.nothingToUndo': 'मागे घेण्यासारखे काही नाही.',
      'col.finish': 'पूर्ण झाले',
      'col.empty': 'आधी चित्रावर दाबा.',
      'col.doneTitle': 'खूप सुंदर!',
      'col.keep': 'रंग भरत राहा',
      'col.next': 'पुढचे चित्र',

      'hm.title': 'हार्मोनियम',
      'hm.howto': [
        'पट्टी दाबून धरा, सूर वाजेल.',
        'गाण्यासाठी, हात असलेली पट्टी दाबा.'
      ],
      'hm.board': 'हार्मोनियमच्या पट्ट्या',
      'hm.listen': 'ऐका',
      'hm.free': 'कोणतीही पट्टी दाबा.',
      'hm.start': function (song) { return '“' + song + '”. हात असलेली पट्टी दाबा.'; },
      'hm.next': 'पुढचे गाणे',
      'hm.playFree': 'मनसोक्त वाजवा',
      'hm.playSong': 'गाणे वाजवा',
      'hm.other': 'हात असलेली पट्टी दाबा.',
      'hm.listening': 'ऐका…',
      'hm.yourTurn': 'आता तुमची पाळी.',
      'hm.last': 'तुम्ही पूर्ण गाणे वाजवले!',
      'hm.win': function (song) { return 'तुम्ही “' + song + '” वाजवले.'; },

      'rg.title': 'रांगोळी',
      'rg.howto': [
        'एक रंग आणि एक आकार निवडा.',
        'जमिनीवर दाबा. चारही बाजूंना तसेच उमटेल.'
      ],
      'rg.board': 'रांगोळीची जमीन. बाणांच्या बटणांनी ठिपक्यांवर फिरा; एंटरने नक्षी काढा.',
      'rg.shapes': 'आकार',
      'rg.status': function (colour, shape) { return colour + ' रंग, ' + shape + '. जमिनीवर दाबा.'; },
      'rg.empty': 'आधी जमिनीवर दाबा.',
      'rg.keep': 'सजवत राहा',
      'rg.next': 'पुढची रांगोळी',

      'dy.title': 'पणत्यांची वाट',
      'dy.howto': [
        'ठिपक्यांवरून बोट फिरवा.',
        'पणतीपर्यंत पोहोचलात की ती पेटेल.'
      ],
      'dy.board': 'पणत्या असलेले रात्रीचे आकाश. पुढचा ठिपका पेटवायला एंटर दाबा.',
      'dy.start': 'ठिपक्यांवरून बोट फिरवा.',
      'dy.lit': function (n, total) { return 'खूप सुंदर! ' + total + ' पैकी ' + n + ' पेटल्या.'; },
      'dy.last': 'सगळ्या पणत्या पेटल्या!',
      'dy.win': function (n) { return 'तुम्ही सगळ्या ' + n + ' पणत्या पेटवल्या.'; },
      'dy.next': 'आणखी पणत्या',
      'tm.board': 'चित्रे',
      'tm.start3': 'सारखी तीन चित्रे दाबा.',
      'tm.first3': function (name) { return name + '. आणखी दोन शोधा.'; },
      'tm.oneMore': function (name) { return name + '. आणखी एक.'; },
      'tm.notSame': 'ही सारखी नाहीत. पुन्हा प्रयत्न करा.',
      'hm.song.birthday': 'हॅपी बर्थडे',
      'hm.song.aarti': 'ॐ जय जगदीश हरे',
      'hm.song.raghupati': 'रघुपती राघव',
      'hm.low': 'मंद्र',
      'hm.high': 'तार',
      'hm.komal': 'कोमल',
      'hm.tivra': 'तीव्र',
      'hm.follow': 'छान! हात दाखवतो तसे दाबा.',
      'hm.lineDone': function (k, total) { return 'वा! ' + total + ' पैकी ओळ ' + k + '.'; },
      'ch.title': 'चहा करूया',
      'ch.howto': [
        'प्रत्येक वस्तू क्रमाने पातेल्यात सरकवा.',
        'किंवा फक्त ती दाबा.'
      ],
      'ch.kitchen': 'स्वयंपाकघर: गॅसवर पातेले.',
      'ch.shelf': 'घालायचे सामान',
      'ch.start': 'आधी काय घालायचे?',
      'ch.next': 'छान! आता काय?',
      'ch.notYet': 'अजून नाही. दुसरे पाहा.',
      'ch.hint': 'हेच! हात पाहा.',
      'ch.used': ', झाले',
      'ch.last': function (r) { return 'वा! ' + r + ' तयार आहे.'; },
      'ch.win': function (r) { return '“' + r + '” तयार आहे.'; },
      'ch.nextRecipe': 'आणखी काही करूया',
      'photo.open': 'याच्यासोबत फोटो',
      'photo.take': 'फोटो काढा',
      'photo.save': 'जपून ठेवा',
      'photo.again': 'पुन्हा',
      'photo.smile': 'हसा! मग बटण दाबा.',
      'photo.here': 'हा तुमचा फोटो!',
      'photo.saved': 'झाले!',
      'photo.alt': 'तुमच्या चित्रासोबत तुमचा फोटो',
      'photo.noCamera': 'कॅमेरा मिळाला नाही. तरीही चित्र जपून ठेवू शकता.',
      'settings.privacy': 'नावाशिवाय केलेली मोजणी खेळ सुधारायला मदत करते. कोणतेही नाव ठेवले जात नाही.'
    },

    names: {
      // Tile Match
      'Apple': 'सफरचंद', 'Banana': 'केळे', 'Grapes': 'द्राक्षे', 'Sunflower': 'सूर्यफूल',
      'Fish': 'मासा', 'Butterfly': 'फुलपाखरू', 'Elephant': 'हत्ती', 'Star': 'चांदणी',
      'Umbrella': 'छत्री', 'Car': 'कार', 'House': 'घर', 'Clock': 'घड्याळ',
      'Tree': 'झाड', 'Football': 'फुटबॉल', 'Gift': 'भेटवस्तू', 'Turtle': 'कासव',
      'Rainbow': 'इंद्रधनुष्य', 'Cup of tea': 'चहा', 'Cat': 'मांजर', 'Aeroplane': 'विमान',
      'Mango': 'आंबा', 'Coconut': 'नारळ', 'Chilli': 'मिरची', 'Lemon': 'लिंबू',
      'Tiger': 'वाघ', 'Peacock': 'मोर', 'Parrot': 'पोपट', 'Cow': 'गाय',
      'Monkey': 'माकड', 'Camel': 'उंट', 'Train': 'आगगाडी', 'Bicycle': 'सायकल',
      'Auto rickshaw': 'रिक्षा', 'Cricket bat': 'क्रिकेटची बॅट', 'Kite': 'पतंग', 'Lamp': 'पणती',
      'Lotus': 'कमळ', 'Drum': 'ढोल',
      'Lantern': 'कंदील', 'Kolam': 'कोलम', 'Phulkari': 'फुलकारी', 'Mehndi': 'मेहंदी', 'Star pattern': 'तारा',

      // Sort into Baskets: the baskets
      'Fruit': 'फळे', 'Vegetables': 'भाज्या', 'Sweets': 'गोड पदार्थ', 'Hot': 'गरम', 'Cold': 'थंड',
      'Land': 'जमीन', 'Water': 'पाणी', 'Sky': 'आकाश', 'Kitchen': 'स्वयंपाकघर', 'Puja': 'पूजा',
      'Clothes': 'कपडे',
      // ...and the pictures
      'Orange': 'संत्रे', 'Watermelon': 'कलिंगड', 'Pineapple': 'अननस', 'Pear': 'नासपती',
      'Carrot': 'गाजर', 'Potato': 'बटाटा', 'Brinjal': 'वांगे', 'Corn': 'मका',
      'Cucumber': 'काकडी', 'Tomato': 'टोमॅटो', 'Cauliflower': 'फ्लॉवर', 'Onion': 'कांदा',
      'Garlic': 'लसूण',
      'Cake': 'केक', 'Toffee': 'गोळी', 'Chocolate': 'चॉकलेट', 'Honey': 'मध',
      'Biscuit': 'बिस्किट', 'Ice cream': 'आईस्क्रीम', 'Doughnut': 'डोनट',
      'Fire': 'आग', 'Sun': 'सूर्य', 'Hot soup': 'गरम सूप', 'Candle': 'मेणबत्ती',
      'Hot curry': 'गरम भाजी',
      'Ice': 'बर्फ', 'Snowman': 'बर्फाचा माणूस', 'Ice gola': 'बर्फाचा गोळा',
      'Snowy mountain': 'बर्फाचा डोंगर', 'Snowflake': 'बर्फाचा कण', 'Cold drink': 'थंड सरबत',
      'Dog': 'कुत्रा', 'Horse': 'घोडा', 'Goat': 'शेळी',
      'Dolphin': 'डॉल्फिन', 'Crab': 'खेकडा', 'Whale': 'देवमासा', 'Shark': 'शार्क',
      'Prawn': 'कोळंबी', 'Octopus': 'ऑक्टोपस',
      'Bird': 'पक्षी', 'Eagle': 'गरुड', 'Bee': 'मधमाशी', 'Owl': 'घुबड',
      'Frying pan': 'कढई', 'Spoon': 'चमचा', 'Plate': 'ताट', 'Salt': 'मीठ',
      'Bowl': 'वाटी', 'Knife': 'सुरी', 'Cup': 'कप',
      'Bell': 'घंटी', 'Flower': 'फूल', 'Folded hands': 'नमस्कार',
      'Marigold': 'झेंडू', 'Diya': 'पणती', 'Temple': 'देऊळ',
      'Shirt': 'शर्ट', 'Dress': 'फ्रॉक', 'Shoe': 'बूट', 'Scarf': 'मफलर',
      'Socks': 'मोजे', 'Hat': 'टोपी', 'Gloves': 'हातमोजे', 'Coat': 'कोट', 'Sari': 'साडी',

      // Repeat the Pattern
      'Red circle': 'लाल गोल', 'Blue square': 'निळा चौकोन', 'Green triangle': 'हिरवा त्रिकोण',
      'Yellow star': 'पिवळी चांदणी', 'Purple heart': 'जांभळा बदाम', 'Orange diamond': 'नारिंगी हिरा',

      // Colouring Book and Rangoli Mirror: colours (each said with रंग after it), pictures, shapes
      'Red': 'लाल', 'Saffron': 'भगवा', 'Yellow': 'पिवळा', 'Light green': 'पोपटी',
      'Green': 'हिरवा', 'Sky blue': 'आकाशी', 'Blue': 'निळा', 'Purple': 'जांभळा',
      'Pink': 'गुलाबी', 'Brown': 'तपकिरी', 'Grey': 'राखाडी', 'White': 'पांढरा',
      'Rangoli': 'रांगोळी',
      'Dots': 'ठिपके', 'Petals': 'पाकळ्या', 'Diamonds': 'हिरे', 'Rings': 'वर्तुळे',

      // Making Chai
      'Tea leaves': 'चहा पावडर', 'Milk': 'दूध', 'Sugar': 'साखर', 'Cups': 'कप',
      'Ginger': 'आले', 'Elaichi': 'वेलची', 'Rice': 'तांदूळ', 'Dal': 'डाळ',
      'Haldi': 'हळद', 'Ghee': 'तूप',
      'Chai': 'चहा', 'Nimbu Pani': 'लिंबू सरबत', 'Khichdi': 'खिचडी', 'Masala Chai': 'मसाला चहा',
      'Sharbat': 'गुलाब सरबत', 'Sweet Lassi': 'गोड लस्सी', 'Buttermilk': 'ताक', 'Filter Coffee': 'फिल्टर कॉफी', 'Sheer Khurma': 'शीर खुर्मा',
      'Curd': 'दही', 'Cumin': 'जिरे', 'Coffee': 'कॉफी', 'Syrup': 'सरबताची बाटली', 'Vermicelli': 'शेवया', 'Dates': 'खजूर',
    },

    // Word search topics. Many everyday Marathi words are only two aksharas (आई, घर, पाय), too
    // short for the grid, so the lists lean on words of three or more.
    themes: [
      { name: 'फळे', icon: '🥭', words: ['हापूस', 'पपई', 'डाळिंब', 'सीताफळ', 'कलिंगड', 'अननस', 'नारळ', 'सफरचंद',
        'जांभूळ', 'खरबूज', 'मोसंबी', 'अंजीर', 'आवळा', 'फणस', 'खजूर'] },
      { name: 'जेवण', icon: '🍛', words: ['पुरणपोळी', 'वरणभात', 'उपमा', 'भाकरी', 'चपाती', 'आमटी', 'कोशिंबीर', 'लोणचे',
        'पापड', 'चटणी', 'मोदक', 'श्रीखंड', 'थालीपीठ', 'पिठले', 'चिवडा', 'बासुंदी'] },
      { name: 'कुटुंब', icon: '👪', words: ['कुटुंब', 'आजोबा', 'आजीबाई', 'आईवडील', 'बहीण', 'मुलगा', 'मुलगी', 'नातवंडे',
        'मावशी', 'सासूबाई', 'सासरे', 'जावई', 'सूनबाई', 'पुतण्या', 'माहेर', 'पाहुणे'] },
      { name: 'घर', icon: '🏠', words: ['दरवाजा', 'खिडकी', 'पलंग', 'चादर', 'अंगण', 'स्वयंपाकघर', 'छप्पर', 'कपाट',
        'आरसा', 'घड्याळ', 'केरसुणी', 'देवघर', 'बादली', 'सतरंजी', 'पायरी', 'पातेले'] },
      { name: 'प्राणी', icon: '🐘', words: ['माकड', 'कासव', 'हरीण', 'बेडूक', 'मांजर', 'उंदीर', 'अस्वल', 'लांडगा',
        'जिराफ', 'मगर', 'वासरू', 'बिबट्या', 'खारुताई', 'सरडा', 'गोगलगाय'] },
      { name: 'पक्षी', icon: '🦜', words: ['कावळा', 'चिमणी', 'पोपट', 'पारवा', 'कोकिळा', 'बगळा', 'बदक', 'कोंबडा',
        'कोंबडी', 'घुबड', 'गरुड', 'सारस', 'राजहंस', 'बुलबुल', 'साळुंकी'] },
      { name: 'सण', icon: '🎆', words: ['दिवाळी', 'गणपती', 'गुढीपाडवा', 'मकरसंक्रांत', 'रंगपंचमी', 'नागपंचमी', 'दसरा',
        'भाऊबीज', 'नवरात्र', 'पणती', 'रांगोळी', 'आकाशकंदील', 'फराळ', 'तिळगूळ', 'आरती', 'पतंग'] },
      { name: 'रंग', icon: '🎨', words: ['पिवळा', 'हिरवा', 'गुलाबी', 'जांभळा', 'पांढरा', 'नारिंगी', 'तपकिरी', 'राखाडी',
        'भगवा', 'पोपटी', 'आकाशी', 'सोनेरी', 'चंदेरी', 'मोरपंखी', 'रंगीत'] },
      { name: 'शरीर', icon: '🖐️', words: ['गुडघा', 'कपाळ', 'मनगट', 'कोपर', 'भुवया', 'पापणी', 'हनुवटी', 'तळहात',
        'तळपाय', 'अंगठा', 'करंगळी', 'कंबर', 'पोटरी', 'चेहरा', 'शरीर'] },
      { name: 'कपडे', icon: '👗', words: ['सदरा', 'धोतर', 'पायजमा', 'लुगडे', 'नऊवारी', 'पैठणी', 'ब्लाउज', 'स्वेटर',
        'चप्पल', 'रुमाल', 'कुडता', 'बनियन', 'मफलर', 'पगडी', 'जाकीट', 'ओढणी'] },
      { name: 'हवामान', icon: '☀️', words: ['पाऊस', 'उन्हाळा', 'हिवाळा', 'पावसाळा', 'वादळ', 'गारवा', 'इंद्रधनुष्य', 'आकाश',
        'गारपीट', 'वसंत', 'श्रावण', 'उकाडा', 'रिमझिम', 'गडगडाट', 'ढगाळ', 'चांदणे'] }
    ]
  });
})(window.SG);
