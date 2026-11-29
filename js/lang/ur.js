// Urdu, in its own (Perso-Arabic) script, read right to left; the page mirrors itself for it.
// Polite آپ forms and -یے commands throughout (دبائیے، دیکھیے، ڈھونڈیے); a sentence is never built
// around a picture's name, so it never depends on that name's gender. Everyday Urdu as spoken at
// home in India and Pakistan: لال not سرخ, جامنی for purple, لیموں, باورچی خانہ. The songs' syllables
// are written as they are sung, with a zabar, zer or pesh where a short vowel would otherwise be
// guessed. Button names inside a sentence are quoted Urdu-style: ”دیکھیے“.
(function (SG) {
  'use strict';

  SG.addLanguage({
    code: 'ur',
    name: 'اردو',          // in its own script, as its readers look for it
    english: 'Urdu',
    script: 'arab',        // how it is written (js/scripts.js)
    digits: '۰۱۲۳۴۵۶۷۸۹', // numbers in its own digits, as its readers see them every day (docs/research)
    pictures: 'indian',    // Tile Match's pictures: 'classic' or 'indian'
    strings: {
      appName: 'سَنی گیمز',
      home: 'ہوم',
      language: 'زبان',
      sound: 'آواز', on: 'چالو', off: 'بند',
      hand: 'کھیلنے والا ہاتھ', left: 'بایاں', right: 'دایاں',
      settings: 'سیٹنگ',
      start: 'شروع کیجیے',
      back: 'واپس',
      howto: 'کیسے کھیلیں',
      wellDone: 'شاباش!',
      nextGame: 'اگلا کھیل',
      levels: 'لیول', // (the family's page in Settings: each game's level, a step easier or harder)
      levelOf: function (n, total) { return 'لیول ' + n + ' / ' + total; },
      easier: 'اور آسان', harder: 'اور مشکل',

      'ws.title': 'لفظ ڈھونڈیے',
      'ws.next': 'اگلی پہیلی',
      'ws.howto': [
        'لفظ پر انگلی پھیریے۔',
        'یا پہلا حرف دبائیے، پھر آخری۔'
      ],
      'ws.list': 'ڈھونڈنے والے لفظ',
      'ws.trophies': 'آپ کے ڈھونڈے ہوئے لفظ',
      'ws.grid': 'حرفوں کی جالی۔ تیر والے بٹنوں سے چلیے۔ لفظ کے پہلے حرف پر اینٹر دبائیے، پھر آخری حرف پر۔',
      'ws.hint': 'اشارہ',
      'ws.foundNote': ' (مل گیا)',
      'ws.found': function (n, total) { return total + ' میں سے ' + n + ' ملے'; },
      'ws.lookFor': function (word) { return word + ' ڈھونڈیے۔'; },
      'ws.first': function (letter) { return 'پہلا حرف: ' + letter + '۔ اب آخری۔'; },
      'ws.foundWord': function (word, left) { return word + '! ' + left + ' باقی۔'; },
      'ws.foundLast': function (word) { return word + '! سب مل گئے!'; },
      'ws.win': function (total) { return 'سارے ' + total + ' لفظ مل گئے۔'; },

      'tm.title': 'جوڑی ملائیے',
      'tm.howto': [
        'ایک جیسی تصویریں ڈھونڈیے۔',
        'انہیں ایک ایک کرکے دبائیے۔'
      ],
      'tm.matched': 'مل گئی',
      'tm.start': 'دو ایک جیسی دبائیے۔',
      'tm.first': function (name) { return name + '۔ اب دوسری ڈھونڈیے۔'; },
      'tm.match': function (name, left) { return 'جی ہاں! ' + left + ' باقی۔'; },
      'tm.matchLast': 'سب مل گئیں!',
      'tm.win': function (n) { return 'آپ نے سب ' + n + ' ملا لیں۔'; },
      'tm.next': 'اور تصویریں',

      'nh.title': 'نمبر ڈھونڈیے',
      'nh.howto': [
        'پتنگوں کو ترتیب سے دبائیے: ۱، ۲، ۳…',
        'اٹک جائیں تو ”دکھائیے“ دبائیے۔'
      ],
      'nh.find': 'ڈھونڈیے',
      'nh.hint': 'دکھائیے',
      'nh.board': 'پتنگیں',
      'nh.doneTile': function (n) { return n + '، مل گیا'; },
      'nh.start': function (total) { return '۱ سے شروع کیجیے۔'; },
      'nh.good': function (done, total) { return 'بہت خوب! ' + total + ' میں سے ' + done + '۔'; },
      'nh.other': function (tapped, next) { return 'یہ ' + tapped + ' ہے۔ ' + next + ' ڈھونڈیے۔'; },
      'nh.hintMsg': function (next) { return next + ' کے گرد گھیرا بنا ہے۔'; },
      'nh.last': function (total) { return 'سب مل گئے!'; },
      'nh.win': function (total) { return '۱ سے ' + total + ' تک سب مل گئے۔'; },
      'nh.next': 'اور پتنگیں',

      'pt.title': 'ترتیب دہرائیے',
      'pt.howto': [
        '”دیکھیے“ دبائیے۔ بٹن ایک ایک کر کے چمکیں گے۔',
        'پھر انہیں اسی ترتیب سے دبائیے۔'
      ],
      'pt.board': 'بٹن',
      'pt.watch': 'دیکھیے',
      'pt.watchAgain': 'پھر سے دیکھیے',
      'pt.start': '”دیکھیے“ دبائیے۔',
      'pt.watching': 'دیکھیے…',
      'pt.yourTurn': function (n) { return 'اب آپ کی باری: ' + n + ' قدم۔'; },
      'pt.step': function (k, n) { return 'بہت خوب! ' + n + ' میں سے ' + k + '۔'; },
      'pt.slip': 'کوئی بات نہیں۔ پھر سے دیکھیے۔',
      'pt.roundDone': function (next) { return 'شاباش! اب ' + next + ' قدم۔'; },
      'pt.last': function (n) { return 'شاباش! یہ آخری تھا۔'; },
      'pt.win': function (n) { return 'آپ نے ' + n + ' قدم تک سب یاد رکھے۔'; },
      'pt.next': 'اگلی ترتیب',

      'so.title': 'ٹوکری میں رکھیے',
      'so.howto': [
        'کوئی تصویر دبائیے، پھر اس کی ٹوکری۔',
        'یا اسے کھسکا کر ڈالیے۔'
      ],
      'so.baskets': 'ٹوکریاں',
      'so.table': 'تصویریں',
      'so.start': 'کوئی تصویر دبائیے، پھر اس کی ٹوکری۔',
      'so.pick': function (item) { return item + '۔ اب اس کی ٹوکری دبائیے۔'; },
      'so.tapFirst': 'پہلے کوئی تصویر دبائیے۔',
      'so.wrong': function (item, basket) { return basket + ' میں نہیں۔ کوئی اور آزمائیے۔'; },
      'so.reveal': function (item, basket) { return item + ' کی جگہ: ' + basket + '۔ ہاتھ دیکھیے۔'; },
      'so.good': function (item, basket, left) { return 'بالکل ٹھیک! ' + left + ' باقی۔'; },
      'so.last': function (item, basket) { return 'سب رکھ دیا!'; },
      'so.win': function (n) { return 'ساری ' + n + ' تصویریں رکھ دیں۔'; },
      'so.next': 'اور رکھیے',

      'col.title': 'رنگ بھریے',
      'col.howto': [
        'ایک رنگ چنیے۔',
        'تصویر کا کوئی حصہ دبائیے۔'
      ],
      'col.picture': 'تصویر۔ ہر حصہ ایک بٹن ہے۔',
      'col.palette': 'رنگ',
      'col.part': function (n) { return 'حصہ ' + n; },
      'col.colour': function (name) { return name + ' رنگ۔ تصویر پر دبائیے۔'; },
      'col.undo': 'واپس لیجیے',
      'col.undone': 'واپس لے لیا۔',
      'col.nothingToUndo': 'واپس لینے کو کچھ نہیں۔',
      'col.finish': 'پورا ہو گیا',
      'col.empty': 'پہلے تصویر پر دبائیے۔',
      'col.doneTitle': 'بہت خوبصورت!',
      'col.keep': 'رنگ بھرتے رہیے',
      'col.next': 'اگلی تصویر',

      'hm.title': 'ہارمونیم',
      'hm.howto': [
        'بٹن دبا کر رکھیے، سُر بجے گا۔',
        'گانے کے لیے ہاتھ والا بٹن دبائیے۔'
      ],
      'hm.board': 'ہارمونیم کے بٹن',
      'hm.listen': 'سنیے',
      'hm.free': 'کوئی بھی بٹن دبائیے۔',
      'hm.start': function (song) { return song + '۔ ہاتھ والا بٹن دبائیے۔'; },
      'hm.next': 'اگلا گانا',
      'hm.playFree': 'جو چاہیں بجائیے',
      'hm.playSong': 'گانا بجائیے',
      'hm.other': 'ہاتھ والا بٹن دبائیے۔',
      'hm.listening': 'سنیے…',
      'hm.yourTurn': 'اب آپ کی باری۔',
      'hm.last': 'پورا گانا بج گیا!',
      'hm.win': function (song) { return 'آپ نے ' + song + ' بجا لیا۔'; },

      'rg.title': 'رنگولی',
      'rg.howto': [
        'ایک رنگ اور ایک شکل چنیے۔',
        'زمین پر دبائیے۔ نشان چاروں طرف بنے گا۔'
      ],
      'rg.board': 'رنگولی کی زمین۔ تیر والے بٹنوں سے نقطوں پر چلیے، اینٹر سے نشان بنائیے۔',
      'rg.shapes': 'شکلیں',
      'rg.status': function (colour, shape) { return colour + ' رنگ، ' + shape + '۔ زمین پر دبائیے۔'; },
      'rg.empty': 'پہلے زمین پر دبائیے۔',
      'rg.keep': 'سجاتے رہیے',
      'rg.next': 'اگلی رنگولی',

      'dy.title': 'دیوں کی راہ',
      'dy.howto': [
        'نقطوں پر انگلی پھیریے۔',
        'دیے تک پہنچتے ہی وہ جل اٹھے گا۔'
      ],
      'dy.board': 'دیوں والا رات کا آسمان۔ اگلا نقطہ جلانے کے لیے اینٹر دبائیے۔',
      'dy.start': 'نقطوں پر انگلی پھیریے۔',
      'dy.lit': function (n, total) { return 'واہ! ' + total + ' میں سے ' + n + ' جلے۔'; },
      'dy.last': 'سارے دیے جل گئے!',
      'dy.win': function (n) { return 'آپ نے سارے ' + n + ' دیے جلا دیے۔'; },
      'dy.next': 'اور دیے',
      'tm.board': 'تصویریں',
      'tm.start3': 'تین ایک جیسی دبائیے۔',
      'tm.first3': function (name) { return name + '۔ دو اور ڈھونڈیے۔'; },
      'tm.oneMore': function (name) { return name + '۔ ایک اور۔'; },
      'tm.notSame': 'یہ ایک جیسی نہیں ہیں۔ پھر کوشش کیجیے۔',
      'hm.song.birthday': 'ہیپی برتھ ڈے',
      'hm.song.aarti': 'اوم جے جگدیش ہرے',
      'hm.song.raghupati': 'رگھوپتی راگھو',
      'hm.low': 'نیچے کا',
      'hm.high': 'اوپر کا',
      'hm.komal': 'کومل',
      'hm.tivra': 'تیور',
      'hm.follow': 'بہت خوب! ہاتھ کے پیچھے چلیے۔',
      'hm.lineDone': function (k, total) { return 'واہ! ' + total + ' میں سے سطر ' + k + '۔'; },
      'ch.title': 'چائے بنائیے',
      'ch.howto': [
        'ہر چیز ترتیب سے برتن میں کھسکائیے۔',
        'یا بس اسے دبائیے۔'
      ],
      'ch.kitchen': 'باورچی خانہ: چولہے پر برتن۔',
      'ch.shelf': 'ڈالنے کا سامان',
      'ch.start': 'پہلے کیا ڈالیں؟',
      'ch.next': 'بہت خوب! اب کیا؟',
      'ch.notYet': 'ابھی نہیں۔ کوئی اور آزمائیے۔',
      'ch.hint': 'یہ ڈالیے! ہاتھ دیکھیے۔',
      'ch.used': '، ہو گیا',
      'ch.last': function (r) { return 'واہ! ' + r + ' تیار ہے۔'; },
      'ch.win': function (r) { return r + ' تیار ہے۔ نوشِ جان!'; },
      'ch.nextRecipe': 'کچھ اور بنائیے',
      'photo.open': 'اس کے ساتھ فوٹو',
      'photo.take': 'فوٹو کھینچیے',
      'photo.save': 'محفوظ کیجیے',
      'photo.again': 'پھر سے',
      'photo.smile': 'مسکرائیے! پھر بٹن دبائیے۔',
      'photo.here': 'یہ رہی آپ کی فوٹو!',
      'photo.saved': 'ہو گیا!',
      'photo.alt': 'آپ کی تصویر کے ساتھ آپ کی فوٹو',
      'photo.noCamera': 'کیمرا نہیں ملا۔ تصویر پھر بھی محفوظ کر سکتے ہیں۔',
      'settings.privacy': 'بغیر نام کی گنتی سے کھیل بہتر بنتے ہیں۔ کوئی نام نہیں رکھا جاتا۔'
    },

    // The games' pictures and things, by their English name
    names: {
      // Tile Match
      'Apple': 'سیب', 'Banana': 'کیلا', 'Grapes': 'انگور', 'Sunflower': 'سورج مکھی',
      'Fish': 'مچھلی', 'Butterfly': 'تتلی', 'Elephant': 'ہاتھی', 'Star': 'تارا',
      'Umbrella': 'چھتری', 'Car': 'کار', 'House': 'گھر', 'Clock': 'گھڑی',
      'Tree': 'درخت', 'Football': 'فٹ بال', 'Gift': 'تحفہ', 'Turtle': 'کچھوا',
      'Rainbow': 'دھنک', 'Cup of tea': 'چائے', 'Cat': 'بلی', 'Aeroplane': 'ہوائی جہاز',
      'Mango': 'آم', 'Coconut': 'ناریل', 'Chilli': 'مرچ', 'Lemon': 'لیموں',
      'Tiger': 'شیر', 'Peacock': 'مور', 'Parrot': 'طوطا', 'Cow': 'گائے',
      'Monkey': 'بندر', 'Camel': 'اونٹ', 'Train': 'ریل گاڑی', 'Bicycle': 'سائیکل',
      'Auto rickshaw': 'آٹو رکشہ', 'Cricket bat': 'کرکٹ کا بلا', 'Kite': 'پتنگ', 'Lamp': 'دیا',
      'Lotus': 'کنول', 'Drum': 'ڈھول',
      'Lantern': 'لالٹین', 'Kolam': 'کولم', 'Phulkari': 'پھلکاری', 'Mehndi': 'مہندی', 'Star pattern': 'ستارہ',

      // Sort into Baskets: the baskets
      'Fruit': 'پھل', 'Vegetables': 'سبزی', 'Sweets': 'مٹھائی', 'Hot': 'گرم', 'Cold': 'ٹھنڈا',
      'Land': 'زمین', 'Water': 'پانی', 'Sky': 'آسمان', 'Kitchen': 'باورچی خانہ', 'Puja': 'پوجا',
      'Clothes': 'کپڑے',
      // and what goes in them
      'Orange': 'سنگترہ', 'Watermelon': 'تربوز', 'Pineapple': 'انناس', 'Pear': 'ناشپاتی',
      'Carrot': 'گاجر', 'Potato': 'آلو', 'Brinjal': 'بینگن', 'Corn': 'مکئی',
      'Cucumber': 'کھیرا', 'Tomato': 'ٹماٹر', 'Cauliflower': 'گوبھی', 'Onion': 'پیاز', 'Garlic': 'لہسن',
      'Cake': 'کیک', 'Toffee': 'ٹافی', 'Chocolate': 'چاکلیٹ', 'Honey': 'شہد', 'Biscuit': 'بسکٹ',
      'Ice cream': 'آئس کریم', 'Doughnut': 'ڈونٹ',
      'Fire': 'آگ', 'Sun': 'سورج', 'Hot soup': 'گرم سوپ', 'Candle': 'موم بتی', 'Hot curry': 'گرم سالن',
      'Ice': 'برف', 'Snowman': 'برف کا پتلا', 'Ice gola': 'برف کا گولا', 'Snowy mountain': 'برفیلا پہاڑ',
      'Snowflake': 'برف کا گالا', 'Cold drink': 'ٹھنڈا شربت',
      'Dog': 'کتا', 'Horse': 'گھوڑا', 'Goat': 'بکری',
      'Dolphin': 'ڈولفن', 'Crab': 'کیکڑا', 'Whale': 'وہیل', 'Shark': 'شارک', 'Prawn': 'جھینگا',
      'Octopus': 'آکٹوپس',
      'Bird': 'چڑیا', 'Eagle': 'عقاب', 'Bee': 'شہد کی مکھی', 'Owl': 'الو',
      'Frying pan': 'کڑاہی', 'Spoon': 'چمچ', 'Plate': 'پلیٹ', 'Salt': 'نمک', 'Bowl': 'پیالہ',
      'Knife': 'چھری', 'Cup': 'کپ',
      'Bell': 'گھنٹی', 'Flower': 'پھول', 'Folded hands': 'پرنام', 
      'Marigold': 'گیندا', 'Diya': 'دیا', 'Temple': 'مندر',
      'Shirt': 'قمیص', 'Dress': 'فراک', 'Shoe': 'جوتا', 'Scarf': 'مفلر', 'Socks': 'موزے',
      'Hat': 'ٹوپی', 'Gloves': 'دستانے', 'Coat': 'کوٹ', 'Sari': 'ساڑھی',

      // Repeat the Pattern
      'Red circle': 'لال گولا', 'Blue square': 'نیلا چوکور', 'Green triangle': 'ہرا تکونا',
      'Yellow star': 'پیلا تارا', 'Purple heart': 'جامنی دل', 'Orange diamond': 'نارنجی ہیرا',

      // Colouring Book and Rangoli Mirror: the colours, the pictures and the shapes
      'Red': 'لال', 'Saffron': 'کیسری', 'Yellow': 'پیلا', 'Light green': 'ہلکا ہرا', 'Green': 'ہرا',
      'Sky blue': 'آسمانی', 'Blue': 'نیلا', 'Purple': 'جامنی', 'Pink': 'گلابی', 'Brown': 'بھورا',
      'Grey': 'سلیٹی', 'White': 'سفید', 'Rangoli': 'رنگولی',
      'Dots': 'نقطے', 'Petals': 'پنکھڑیاں', 'Diamonds': 'ہیرے', 'Rings': 'چھلے',

      // Making Chai: the things and the recipes
      'Tea leaves': 'چائے کی پتی', 'Milk': 'دودھ', 'Sugar': 'چینی', 'Cups': 'کپ', 'Ginger': 'ادرک',
      'Elaichi': 'الائچی', 'Rice': 'چاول', 'Dal': 'دال', 'Haldi': 'ہلدی', 'Ghee': 'گھی',
      'Chai': 'چائے', 'Nimbu Pani': 'لیموں پانی', 'Khichdi': 'کھچڑی', 'Masala Chai': 'مسالا چائے',
      'Sharbat': 'شربت', 'Sweet Lassi': 'میٹھی لسی', 'Buttermilk': 'نمکین لسی', 'Filter Coffee': 'فلٹر کافی', 'Sheer Khurma': 'شیر خرمہ',
      'Curd': 'دہی', 'Cumin': 'زیرہ', 'Coffee': 'کافی', 'Syrup': 'شربت کی بوتل', 'Vermicelli': 'سویاں', 'Dates': 'کھجور',
    },

    // Word search topics: one letter to a square, in the form it has standing alone
    themes: [
      { name: 'پھل', icon: '🥭', words: ['سیب', 'کیلا', 'انگور', 'امرود', 'پپیتا', 'ناریل', 'تربوز', 'انار',
        'کھجور', 'جامن', 'ناشپاتی', 'انناس', 'خربوزہ', 'شریفہ', 'لیچی', 'خوبانی'] },
      { name: 'کھانا', icon: '🍛', words: ['روٹی', 'پراٹھا', 'چاول', 'دال', 'سموسہ', 'جلیبی', 'پکوڑا', 'کھچڑی',
        'حلوہ', 'بریانی', 'اچار', 'چٹنی', 'قورمہ', 'کباب', 'نہاری', 'کھیر'] },
      { name: 'خاندان', icon: '👪', words: ['امی', 'ابا', 'دادا', 'دادی', 'نانا', 'نانی', 'بھائی', 'بہن',
        'بیٹا', 'بیٹی', 'پوتا', 'پوتی', 'نواسی', 'خالہ', 'ماموں', 'بہو'] },
      { name: 'گھر', icon: '🏠', words: ['دروازہ', 'کھڑکی', 'کمرہ', 'پلنگ', 'تکیہ', 'کرسی', 'چادر', 'آنگن',
        'دیوار', 'الماری', 'میز', 'پنکھا', 'چارپائی', 'آئینہ', 'جھاڑو', 'بالٹی'] },
      { name: 'جانور', icon: '🐘', words: ['گائے', 'بلی', 'کتا', 'بکری', 'گھوڑا', 'شیر', 'ہاتھی', 'اونٹ',
        'بندر', 'گدھا', 'ریچھ', 'ہرن', 'خرگوش', 'بھیڑ', 'بھینس', 'گلہری'] },
      { name: 'پرندے', icon: '🦜', words: ['کوا', 'طوطا', 'مور', 'کبوتر', 'چڑیا', 'بطخ', 'مرغی', 'مرغا',
        'الو', 'بلبل', 'کوئل', 'مینا', 'فاختہ', 'بگلا', 'ہنس', 'تیتر'] },
      { name: 'تہوار', icon: '🎆', words: ['عید', 'بقرعید', 'رمضان', 'شبرات', 'بسنت', 'میلہ', 'عیدی', 'سویاں',
        'مٹھائی', 'پتنگ', 'چاند', 'افطار', 'مہندی', 'چوڑیاں', 'دیوالی', 'ہولی'] },
      { name: 'رنگ', icon: '🎨', words: ['لال', 'نیلا', 'ہرا', 'پیلا', 'سفید', 'کالا', 'گلابی', 'جامنی',
        'نارنجی', 'بھورا', 'سنہرا', 'آسمانی', 'سلیٹی', 'فیروزی', 'خاکی', 'کیسری'] },
      { name: 'جسم', icon: '🖐️', words: ['ہاتھ', 'پاؤں', 'آنکھ', 'کان', 'ناک', 'بال', 'گھٹنا', 'بازو',
        'ٹانگ', 'گردن', 'دانت', 'انگلی', 'کندھا', 'ہونٹ', 'چہرہ', 'ماتھا'] },
      { name: 'کپڑے', icon: '👗', words: ['کرتا', 'پاجامہ', 'دوپٹہ', 'سویٹر', 'چپل', 'رومال', 'قمیص', 'شلوار',
        'پگڑی', 'مفلر', 'بنیان', 'ٹوپی', 'جوتا', 'شیروانی', 'ساڑھی', 'غرارہ'] },
      { name: 'موسم', icon: '☀️', words: ['بارش', 'بادل', 'بجلی', 'گرمی', 'سردی', 'دھند', 'دھوپ', 'ہوا',
        'آندھی', 'طوفان', 'برسات', 'ساون', 'بہار', 'سورج', 'دھنک', 'برف'] }
    ],

    // The harmonium: the sargam as musicians write it in Urdu
    notes: { S: 'سا', R: 'رے', G: 'گا', M: 'ما', P: 'پا', D: 'دھا', N: 'نی' },

    // The songs' syllables (as js/harmonium.js writes them in Hindi), as they sound when sung
    lyrics: {
      // Happy Birthday
      'है': 'ہیپ', 'प्पी': 'پی', 'बर्थ': 'برتھ', 'डे': 'ڈے', 'टू': 'ٹو', 'यू': 'یو',
      'डियर': 'ڈیئر', 'फ्रेंड': 'فرینڈ',
      // Om Jai Jagdish Hare
      'ॐ': 'اوم', 'जय': 'جے', 'ज': 'جَ', 'ग': 'گَ', 'दी': 'دی', 'श': 'شَ', 'ह': 'ہَ', 'रे': 'رے',
      'स्वा': 'سوا', 'मी': 'می', 'भ': 'بھَ', 'क्त': 'کتَ', 'नों': 'نوں', 'के': 'کے', 'सं': 'سَن',
      'कट': 'کَٹ', 'क्षण': 'کشَن', 'में': 'میں', 'दूर': 'دور', 'क': 'کَ',
      // Raghupati Raghav
      'र': 'رَ', 'घु': 'گھُ', 'प': 'پَ', 'ति': 'تِ', 'रा': 'را', 'घ': 'گھَ', 'व': 'وَ', 'जा': 'جا',
      'राम': 'رام', 'त': 'تَ', 'पा': 'پا', 'न': 'نَ', 'सी': 'سی', 'ता': 'تا', 'म': 'مَ', 'म्': 'م',
      'भज': 'بھَج', 'प्या': 'پیا', 'तू': 'تو'
    }
  });
})(window.SG);
