// Bengali. Polite আপনি forms throughout (চাপুন, দেখুন, খুঁজুন); "tap" and "press" are both চাপুন,
// as Hindi uses दबाइए. Bengali has no grammatical gender, and counts take the classifier টি
// ("6টির মধ্যে 2টি"). Everyday West Bengal words where Bengal differs (জল, নুন, লঙ্কা, পুজো,
// ঠাকুমা...). Rangoli is আলপনা, Bengal's own floor art. Song syllables are written as Bengali
// bhajan books print Hindi songs.
(function (SG) {
  'use strict';

  SG.addLanguage({
    code: 'bn',
    name: 'বাংলা',         // in its own script, as its readers look for it
    english: 'Bengali',
    script: 'beng',        // how it is written (js/scripts.js)
    digits: '০১২৩৪৫৬৭৮৯', // numbers in its own digits, as its readers see them every day (docs/research)
    pictures: 'indian', // Tile Match's pictures: 'classic' or 'indian'
    strings: {
      appName: 'সানি গেমস',
      home: 'হোম',
      language: 'ভাষা',
      sound: 'আওয়াজ', on: 'চালু', off: 'বন্ধ',
      hand: 'খেলার হাত', left: 'বাঁ', right: 'ডান',
      settings: 'সেটিংস',
      start: 'শুরু করুন',
      back: 'ফিরে যান',
      howto: 'কীভাবে খেলবেন',
      wellDone: 'খুব ভালো!',
      nextGame: 'পরের খেলা',
      levels: 'লেভেল', // (the family's page in Settings: each game's level, a step easier or harder)
      levelOf: function (n, total) { return 'লেভেল ' + n + ' / ' + total; },
      easier: 'আরও সহজ', harder: 'আরও কঠিন',

      'ws.title': 'শব্দ খোঁজা',
      'ws.next': 'পরের ধাঁধা',
      'ws.howto': [
        'শব্দের উপর আঙুল বোলান।',
        'বা প্রথম অক্ষর চাপুন, তারপর শেষটা।'
      ],
      'ws.list': 'যে শব্দ খুঁজবেন',
      'ws.trophies': 'আপনার পাওয়া শব্দ',
      'ws.grid': 'অক্ষরের ছক। তীর-বোতাম দিয়ে ঘুরুন। শব্দের প্রথম অক্ষরে এন্টার চাপুন, তারপর শেষ অক্ষরে।',
      'ws.hint': 'সাহায্য',
      'ws.foundNote': ' (পাওয়া গেছে)',
      'ws.found': function (n, total) { return total + 'টির মধ্যে ' + n + 'টি পাওয়া গেছে'; },
      'ws.lookFor': function (word) { return '“' + word + '” খুঁজুন।'; },
      'ws.first': function (letter) { return 'প্রথম অক্ষর: ' + letter + '। এবার শেষটা।'; },
      'ws.foundWord': function (word, left) { return '“' + word + '” পাওয়া গেছে! আর ' + left + 'টি বাকি।'; },
      'ws.foundLast': function (word) { return '“' + word + '” পাওয়া গেছে! সব পাওয়া গেছে!'; },
      'ws.win': function (total) { return 'সব ' + total + 'টি শব্দ পাওয়া গেছে।'; },

      'tm.title': 'জোড়া মেলানো',
      'tm.howto': [
        'একই রকম ছবিগুলো খুঁজুন।',
        'একটার পর একটা চাপুন।'
      ],
      'tm.matched': 'মিলে গেছে',
      'tm.start': 'একই রকম দুটো চাপুন।',
      'tm.first': function (name) { return name + '। এবার অন্যটা খুঁজুন।'; },
      'tm.match': function (name, left) { return 'হ্যাঁ! আর ' + left + 'টি বাকি।'; },
      'tm.matchLast': 'সব মিলে গেছে!',
      'tm.win': function (n) { return 'আপনি সব ' + n + 'টি মিলিয়ে ফেলেছেন।'; },
      'tm.next': 'আরও ছবি',

      'nh.title': 'সংখ্যা খোঁজা',
      'nh.howto': [
        'ঘুড়িগুলো পরপর চাপুন: ১, ২, ৩…',
        'আটকে গেলে “দেখিয়ে দিন” চাপুন।'
      ],
      'nh.find': 'খুঁজুন',
      'nh.hint': 'দেখিয়ে দিন',
      'nh.board': 'ঘুড়ি',
      'nh.doneTile': function (n) { return n + ', পাওয়া গেছে'; },
      'nh.start': function (total) { return '১ দিয়ে শুরু করুন।'; },
      'nh.good': function (done, total) { return 'খুব ভালো! ' + total + 'টির মধ্যে ' + done + 'টি।'; },
      'nh.other': function (tapped, next) { return 'এটা ' + tapped + '। ' + next + ' খুঁজুন।'; },
      'nh.hintMsg': function (next) { return next + ' গোল করে দেখানো আছে।'; },
      'nh.last': function (total) { return 'সব পাওয়া গেছে!'; },
      'nh.win': function (total) { return '১ থেকে ' + total + ' পর্যন্ত সব পেয়েছেন।'; },
      'nh.next': 'আরও ঘুড়ি',

      'pt.title': 'দেখুন আর চাপুন',
      'pt.howto': [
        '“দেখুন” চাপুন। বোতামগুলো একে একে জ্বলে উঠবে।',
        'তারপর সেই একই ক্রমে চাপুন।'
      ],
      'pt.board': 'বোতাম',
      'pt.watch': 'দেখুন',
      'pt.watchAgain': 'আবার দেখুন',
      'pt.start': '“দেখুন” চাপুন।',
      'pt.watching': 'দেখুন…',
      'pt.yourTurn': function (n) { return 'এবার আপনার পালা: ' + n + 'টি ধাপ।'; },
      'pt.step': function (k, n) { return 'খুব ভালো! ' + n + 'টির মধ্যে ' + k + 'টি।'; },
      'pt.slip': 'কোনো ব্যাপার না। আবার দেখুন।',
      'pt.roundDone': function (next) { return 'খুব সুন্দর! এবার ' + next + 'টি ধাপ।'; },
      'pt.last': function (n) { return 'খুব সুন্দর! এটাই ছিল শেষটা।'; },
      'pt.win': function (n) { return 'আপনি ' + n + 'টি ধাপ পর্যন্ত সব মনে রেখেছেন।'; },
      'pt.next': 'পরের ধাপ',

      'so.title': 'ঝুড়িতে রাখুন',
      'so.howto': [
        'একটা ছবি চাপুন, তারপর তার ঝুড়ি।',
        'বা টেনে এনে ঝুড়িতে দিন।'
      ],
      'so.baskets': 'ঝুড়ি',
      'so.table': 'ছবি',
      'so.start': 'একটা ছবি চাপুন, তারপর তার ঝুড়ি।',
      'so.pick': function (item) { return item + '। এবার এর ঝুড়ি চাপুন।'; },
      'so.tapFirst': 'আগে একটা ছবি চাপুন।',
      'so.wrong': function (item, basket) { return '“' + basket + '” ঝুড়িতে নয়। অন্য ঝুড়িতে দিন।'; },
      'so.reveal': function (item, basket) { return item + ' যাবে “' + basket + '” ঝুড়িতে। হাতটা দেখুন।'; },
      'so.good': function (item, basket, left) { return 'একদম ঠিক! আর ' + left + 'টি বাকি।'; },
      'so.last': function (item, basket) { return 'সব রাখা হয়ে গেছে!'; },
      'so.win': function (n) { return 'সব ' + n + 'টি ছবি রাখা হয়ে গেছে।'; },
      'so.next': 'আরও রাখুন',

      'col.title': 'রং করুন',
      'col.howto': [
        'একটা রং বেছে নিন।',
        'ছবির কোনো একটা অংশ চাপুন।'
      ],
      'col.picture': 'ছবি। প্রতিটি অংশ একটি বোতাম।',
      'col.palette': 'রং',
      'col.part': function (n) { return 'অংশ ' + n; },
      'col.colour': function (name) { return name + ' রং। ছবিতে চাপুন।'; },
      'col.undo': 'ফিরিয়ে নিন',
      'col.undone': 'ফিরিয়ে নেওয়া হলো।',
      'col.nothingToUndo': 'ফিরিয়ে নেওয়ার কিছু নেই।',
      'col.finish': 'হয়ে গেছে',
      'col.empty': 'আগে ছবিতে চাপুন।',
      'col.doneTitle': 'খুব সুন্দর!',
      'col.keep': 'আরও রং করুন',
      'col.next': 'পরের ছবি',

      'hm.title': 'হারমোনিয়াম',
      'hm.howto': [
        'বোতাম চেপে ধরে রাখুন, সুর বাজবে।',
        'গান বাজাতে, যে বোতামে হাত আছে সেটা চাপুন।'
      ],
      'hm.board': 'হারমোনিয়ামের বোতাম',
      'hm.listen': 'শুনুন',
      'hm.free': 'যেকোনো বোতাম চাপুন।',
      'hm.start': function (song) { return '“' + song + '”। যে বোতামে হাত, সেটা চাপুন।'; },
      'hm.next': 'পরের গান',
      'hm.playFree': 'নিজের মতো বাজান',
      'hm.playSong': 'গান বাজান',
      'hm.other': 'যে বোতামে হাত, সেটা চাপুন।',
      'hm.listening': 'শুনুন…',
      'hm.yourTurn': 'এবার আপনার পালা।',
      'hm.last': 'পুরো গানটা বাজানো হলো!',
      'hm.win': function (song) { return 'আপনি “' + song + '” বাজালেন।'; },

      'rg.title': 'আলপনা',
      'rg.howto': [
        'একটা রং আর একটা আকার বেছে নিন।',
        'মেঝেতে চাপুন। চারদিকে একই ছাপ পড়বে।'
      ],
      'rg.board': 'আলপনার মেঝে। তীর-বোতাম দিয়ে বিন্দুতে বিন্দুতে যান; এন্টার চাপলে ছাপ পড়বে।',
      'rg.shapes': 'আকার',
      'rg.status': function (colour, shape) { return colour + ' রং, ' + shape + '। মেঝেতে চাপুন।'; },
      'rg.empty': 'আগে মেঝেতে চাপুন।',
      'rg.keep': 'আরও সাজান',
      'rg.next': 'পরের আলপনা',

      'dy.title': 'প্রদীপের পথ',
      'dy.howto': [
        'বিন্দুগুলোর উপর আঙুল বোলান।',
        'প্রদীপের কাছে পৌঁছালেই সেটা জ্বলে উঠবে।'
      ],
      'dy.board': 'প্রদীপ সাজানো রাতের আকাশ। পরের বিন্দু জ্বালাতে এন্টার চাপুন।',
      'dy.start': 'বিন্দুগুলোর উপর আঙুল বোলান।',
      'dy.lit': function (n, total) { return 'খুব সুন্দর! ' + total + 'টির মধ্যে ' + n + 'টি জ্বলেছে।'; },
      'dy.last': 'সব প্রদীপ জ্বলে উঠেছে!',
      'dy.win': function (n) { return 'আপনি সব ' + n + 'টি প্রদীপ জ্বালিয়েছেন।'; },
      'dy.next': 'আরও প্রদীপ',
      'tm.board': 'ছবি',
      'tm.start3': 'একই রকম তিনটে চাপুন।',
      'tm.first3': function (name) { return name + '। আরও দুটো খুঁজুন।'; },
      'tm.oneMore': function (name) { return name + '। আর একটা।'; },
      'tm.notSame': 'এগুলো এক রকম নয়। আবার চেষ্টা করুন।',
      'hm.song.birthday': 'হ্যাপি বার্থডে',
      'hm.song.aarti': 'ওঁ জয় জগদীশ হরে',
      'hm.song.raghupati': 'রঘুপতি রাঘব',
      'hm.low': 'নিচু',
      'hm.high': 'উঁচু',
      'hm.komal': 'কোমল',
      'hm.tivra': 'কড়ি',
      'hm.follow': 'খুব ভালো! হাতটা দেখে চলুন।',
      'hm.lineDone': function (k, total) { return 'বাহ্! ' + total + 'টির মধ্যে ' + k + 'টি লাইন হলো।'; },
      'ch.title': 'চা বানাই',
      'ch.howto': [
        'প্রতিটি জিনিস পরপর পাত্রে টেনে দিন।',
        'বা শুধু চাপুন।'
      ],
      'ch.kitchen': 'রান্নাঘর: উনুনে পাত্র।',
      'ch.shelf': 'যা যা দিতে হবে',
      'ch.start': 'প্রথমে কী দেবেন?',
      'ch.next': 'খুব ভালো! এবার কী?',
      'ch.notYet': 'এখন নয়। অন্যটা দেখুন।',
      'ch.hint': 'এইটা! হাতটা দেখুন।',
      'ch.used': ', দেওয়া হয়েছে',
      'ch.last': function (r) { return 'বাহ্! ' + r + ' তৈরি।'; },
      'ch.win': function (r) { return '“' + r + '” তৈরি।'; },
      'ch.nextRecipe': 'আর কিছু বানাই',
      'photo.open': 'এর সঙ্গে ফটো',
      'photo.take': 'ফটো তুলুন',
      'photo.save': 'রেখে দিন',
      'photo.again': 'আবার',
      'photo.smile': 'একটু হাসুন! তারপর বোতাম চাপুন।',
      'photo.here': 'এই যে আপনার ফটো!',
      'photo.saved': 'রাখা হয়েছে!',
      'photo.alt': 'আপনার ছবির সঙ্গে আপনার ফটো',
      'photo.noCamera': 'ক্যামেরা পাওয়া গেল না। ছবিটা তবুও রেখে দিতে পারেন।',
      'settings.privacy': 'নাম ছাড়া গোনা হয়, তাতে খেলাগুলো আরও ভালো হয়। কোনো নাম রাখা হয় না।'
    },

    // The games' pictures and things, by their English name
    names: {
      // Tile Match
      'Apple': 'আপেল', 'Banana': 'কলা', 'Grapes': 'আঙুর', 'Sunflower': 'সূর্যমুখী',
      'Fish': 'মাছ', 'Butterfly': 'প্রজাপতি', 'Elephant': 'হাতি', 'Star': 'তারা',
      'Umbrella': 'ছাতা', 'Car': 'গাড়ি', 'House': 'বাড়ি', 'Clock': 'ঘড়ি',
      'Tree': 'গাছ', 'Football': 'ফুটবল', 'Gift': 'উপহার', 'Turtle': 'কচ্ছপ',
      'Rainbow': 'রামধনু', 'Cup of tea': 'চা', 'Cat': 'বিড়াল', 'Aeroplane': 'এরোপ্লেন',
      'Mango': 'আম', 'Coconut': 'নারকেল', 'Chilli': 'লঙ্কা', 'Lemon': 'লেবু',
      'Tiger': 'বাঘ', 'Peacock': 'ময়ূর', 'Parrot': 'টিয়া', 'Cow': 'গরু',
      'Monkey': 'বাঁদর', 'Camel': 'উট', 'Train': 'ট্রেন', 'Bicycle': 'সাইকেল',
      'Auto rickshaw': 'অটো', 'Cricket bat': 'ক্রিকেট ব্যাট', 'Kite': 'ঘুড়ি', 'Lamp': 'প্রদীপ',
      'Lotus': 'পদ্ম', 'Drum': 'ঢোল',
      'Lantern': 'লণ্ঠন', 'Kolam': 'কোলম', 'Phulkari': 'ফুলকারি', 'Mehndi': 'মেহেন্দি', 'Star pattern': 'তারা',

      // Sort into Baskets: the baskets
      'Fruit': 'ফল', 'Vegetables': 'সবজি', 'Sweets': 'মিষ্টি', 'Hot': 'গরম', 'Cold': 'ঠান্ডা',
      'Land': 'ডাঙা', 'Water': 'জল', 'Sky': 'আকাশ', 'Kitchen': 'রান্নাঘর', 'Puja': 'পুজো',
      'Clothes': 'জামাকাপড়',
      // ...and what goes in them
      'Orange': 'কমলালেবু', 'Watermelon': 'তরমুজ', 'Pineapple': 'আনারস', 'Pear': 'নাশপাতি',
      'Carrot': 'গাজর', 'Potato': 'আলু', 'Brinjal': 'বেগুন', 'Corn': 'ভুট্টা',
      'Cucumber': 'শসা', 'Tomato': 'টমেটো', 'Cauliflower': 'ফুলকপি', 'Onion': 'পেঁয়াজ',
      'Garlic': 'রসুন',
      'Cake': 'কেক', 'Toffee': 'লজেন্স', 'Chocolate': 'চকোলেট', 'Honey': 'মধু',
      'Biscuit': 'বিস্কুট', 'Ice cream': 'আইসক্রিম', 'Doughnut': 'ডোনাট',
      'Fire': 'আগুন', 'Sun': 'সূর্য', 'Hot soup': 'গরম স্যুপ', 'Candle': 'মোমবাতি',
      'Hot curry': 'গরম তরকারি',
      'Ice': 'বরফ', 'Snowman': 'বরফের পুতুল', 'Ice gola': 'বরফের গোলা',
      'Snowy mountain': 'বরফ ঢাকা পাহাড়', 'Snowflake': 'বরফের কুচি', 'Cold drink': 'ঠান্ডা শরবত',
      'Dog': 'কুকুর', 'Horse': 'ঘোড়া', 'Goat': 'ছাগল',
      'Dolphin': 'ডলফিন', 'Crab': 'কাঁকড়া', 'Whale': 'তিমি', 'Shark': 'হাঙর',
      'Prawn': 'চিংড়ি', 'Octopus': 'অক্টোপাস',
      'Bird': 'পাখি', 'Eagle': 'চিল', 'Bee': 'মৌমাছি', 'Owl': 'পেঁচা',
      'Frying pan': 'কড়াই', 'Spoon': 'চামচ', 'Plate': 'থালা', 'Salt': 'নুন',
      'Bowl': 'বাটি', 'Knife': 'ছুরি', 'Cup': 'কাপ',
      'Bell': 'ঘণ্টা', 'Flower': 'ফুল', 'Folded hands': 'প্রণাম',
      'Marigold': 'গাঁদা ফুল', 'Diya': 'প্রদীপ', 'Temple': 'মন্দির',
      'Shirt': 'জামা', 'Dress': 'ফ্রক', 'Shoe': 'জুতো', 'Scarf': 'মাফলার',
      'Socks': 'মোজা', 'Hat': 'টুপি', 'Gloves': 'দস্তানা', 'Coat': 'কোট', 'Sari': 'শাড়ি',

      // Repeat the Pattern
      'Red circle': 'লাল গোল', 'Blue square': 'নীল চৌকো', 'Green triangle': 'সবুজ তিনকোনা',
      'Yellow star': 'হলুদ তারা', 'Purple heart': 'বেগুনি হার্ট', 'Orange diamond': 'কমলা হিরে',

      // Colouring Book and Rangoli: colours, pictures, shapes
      'Red': 'লাল', 'Saffron': 'কমলা', 'Yellow': 'হলুদ', 'Light green': 'হালকা সবুজ',
      'Green': 'সবুজ', 'Sky blue': 'আকাশি', 'Blue': 'নীল', 'Purple': 'বেগুনি',
      'Pink': 'গোলাপি', 'Brown': 'বাদামি', 'Grey': 'ধূসর', 'White': 'সাদা',
      'Rangoli': 'আলপনা',
      'Dots': 'বিন্দু', 'Petals': 'পাপড়ি', 'Diamonds': 'হিরে', 'Rings': 'আংটি',

      // Making Chai
      'Tea leaves': 'চা পাতা', 'Milk': 'দুধ', 'Sugar': 'চিনি', 'Cups': 'কাপ',
      'Ginger': 'আদা', 'Elaichi': 'এলাচ', 'Rice': 'চাল', 'Dal': 'ডাল',
      'Haldi': 'হলুদ', 'Ghee': 'ঘি',
      'Chai': 'চা', 'Nimbu Pani': 'লেবুর শরবত', 'Khichdi': 'খিচুড়ি', 'Masala Chai': 'মশলা চা',
      'Sharbat': 'গোলাপ শরবত', 'Sweet Lassi': 'মিষ্টি লস্যি', 'Buttermilk': 'ঘোল', 'Filter Coffee': 'ফিল্টার কফি', 'Sheer Khurma': 'শির খুরমা',
      'Curd': 'দই', 'Cumin': 'জিরে', 'Coffee': 'কফি', 'Syrup': 'শরবতের বোতল', 'Vermicelli': 'সেমাই', 'Dates': 'খেজুর',
    },

    // Word search topics. Each word is split into aksharas for the grid (কাঠবিড়ালি -> কা|ঠ|বি|ড়া|লি).
    // Many everyday Bengali words are only two (আম, মাছ, চোখ), so the topics lean on longer ones.
    themes: [
      { name: 'ফল', icon: '🥭', words: ['আনারস', 'পেয়ারা', 'কমলালেবু', 'তরমুজ', 'নারকেল', 'কাঁঠাল', 'আঙুর',
        'নাশপাতি', 'ডালিম', 'খেজুর', 'জামরুল', 'আপেল', 'আমলকী', 'জলপাই', 'বাতাবিলেবু'] },
      { name: 'খাবার', icon: '🍛', words: ['খিচুড়ি', 'পায়েস', 'রসগোল্লা', 'সন্দেশ', 'পরোটা', 'আলুভাজা', 'চানাচুর',
        'ডালপুরি', 'জিলিপি', 'পাটিসাপটা', 'আচার', 'চাটনি', 'পাঁপড়', 'বিরিয়ানি', 'ঘুগনি', 'পোলাও'] },
      { name: 'পরিবার', icon: '👪', words: ['পরিবার', 'ঠাকুমা', 'ঠাকুরদা', 'দিদিমা', 'মামাবাড়ি', 'মাসিমা', 'পিসিমা',
        'কাকিমা', 'বউদি', 'জামাই', 'নাতনি', 'ভাইপো', 'ভাইঝি', 'ভাইবোন', 'শ্বশুরবাড়ি'] },
      { name: 'বাড়ি', icon: '🏠', words: ['দরজা', 'জানলা', 'বালিশ', 'চেয়ার', 'টেবিল', 'আলমারি', 'রান্নাঘর',
        'উঠোন', 'বারান্দা', 'বিছানা', 'কম্বল', 'আয়না', 'বালতি', 'থালাবাসন', 'পাপোশ'] },
      { name: 'জীবজন্তু', icon: '🐘', words: ['বিড়াল', 'কুকুর', 'ছাগল', 'হরিণ', 'খরগোশ', 'কচ্ছপ', 'কাঠবিড়ালি',
        'বাঁদর', 'ভালুক', 'মহিষ', 'বাছুর', 'কুমির', 'শিয়াল', 'জিরাফ', 'ইঁদুর', 'গন্ডার'] },
      { name: 'পাখি', icon: '🦜', words: ['পায়রা', 'চড়ুই', 'টিয়াপাখি', 'ময়না', 'কোকিল', 'দোয়েল', 'বুলবুল',
        'মাছরাঙা', 'ময়ূর', 'মুরগি', 'মোরগ', 'শালিক', 'টুনটুনি', 'বাবুই', 'রাজহাঁস'] },
      { name: 'উৎসব', icon: '🎆', words: ['দুর্গাপুজো', 'কালীপুজো', 'সরস্বতীপুজো', 'লক্ষ্মীপুজো', 'নববর্ষ', 'রথযাত্রা',
        'দোলযাত্রা', 'ভাইফোঁটা', 'দীপাবলি', 'প্রদীপ', 'আলপনা', 'প্রতিমা', 'আতশবাজি', 'বড়দিন', 'ধুনুচি'] },
      { name: 'রং', icon: '🎨', words: ['গোলাপি', 'বেগুনি', 'আকাশি', 'বাদামি', 'কমলা', 'হলুদ', 'সবুজ', 'সোনালি',
        'রুপোলি', 'গেরুয়া', 'ধূসর', 'খয়েরি', 'রঙিন', 'মেরুন'] },
      { name: 'জামাকাপড়', icon: '👗', words: ['পাঞ্জাবি', 'গামছা', 'সোয়েটার', 'চাদর', 'মাফলার', 'পাজামা', 'ব্লাউজ',
        'ফতুয়া', 'সালোয়ার', 'ওড়না', 'দস্তানা', 'রুমাল', 'চুড়িদার', 'জ্যাকেট', 'বেনারসি'] },
      { name: 'আবহাওয়া', icon: '☀️', words: ['রোদ্দুর', 'মেঘলা', 'কুয়াশা', 'গরমকাল', 'শীতকাল', 'বর্ষাকাল', 'বসন্ত',
        'হেমন্ত', 'রামধনু', 'শিশির', 'আকাশ', 'বাতাস', 'গরম', 'শরৎকাল'] }
    ],

    // The harmonium: the sargam as Bengali musicians write it (গ alone would read "go")
    notes: { S: 'সা', R: 'রে', G: 'গা', M: 'মা', P: 'পা', D: 'ধা', N: 'নি' },

    // The songs' syllables (as written in Hindi in js/harmonium.js), as they sound when sung
    lyrics: {
      // Happy Birthday: English sounds
      'है': 'হ্যা', 'प्पी': 'পি', 'बर्थ': 'বার্থ', 'डे': 'ডে', 'टू': 'টু', 'यू': 'ইউ',
      'डियर': 'ডিয়ার', 'फ्रेंड': 'ফ্রেন্ড',
      // Om Jai Jagdish Hare
      'ॐ': 'ওঁ', 'जय': 'জয়', 'ज': 'জ', 'ग': 'গ', 'दी': 'দী', 'श': 'শ', 'ह': 'হ', 'रे': 'রে',
      'स्वा': 'স্বা', 'मी': 'মী', 'भ': 'ভ', 'क्त': 'ক্ত', 'नों': 'নোঁ', 'के': 'কে', 'सं': 'সং',
      'कट': 'কট', 'क्षण': 'ক্ষণ', 'में': 'মেঁ', 'दूर': 'দূর', 'क': 'ক',
      // Raghupati Raghav
      'र': 'র', 'घु': 'ঘু', 'प': 'প', 'ति': 'তি', 'रा': 'রা', 'घ': 'ঘ', 'व': 'ব', 'जा': 'জা',
      'राम': 'রাম', 'त': 'ত', 'पा': 'পা', 'न': 'ন', 'सी': 'সী', 'ता': 'তা', 'म': 'ম', 'म्': 'ম্',
      'भज': 'ভজ', 'प्या': 'প্যা', 'तू': 'তু'
    }
  });
})(window.SG);
