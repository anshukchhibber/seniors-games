// Telugu. Polite మీరు forms throughout (నొక్కండి, చూడండి, వెతకండి). A picture's or a basket's
// name is never given an ending: it stands before a full stop or in quotes ("“పండ్లు” బుట్ట కాదు"),
// so no sentence changes with the word's gender or shape. A count of 1 says ఉంది / దొరికింది, more
// say ఉన్నాయి / దొరికాయి. Colours carry రంగు, so పసుపు (yellow) is not read as turmeric.
(function (SG) {
  'use strict';

  // "3 to go": ఇంకా 3 ఉన్నాయి. / ఇంకా 1 ఉంది.
  function toGo(n) {
    return 'ఇంకా ' + n + (n == 1 ? ' ఉంది.' : ' ఉన్నాయి.');
  }

  SG.addLanguage({
    code: 'te',
    name: 'తెలుగు',         // in its own script, as its readers look for it
    english: 'Telugu',
    script: 'telu',        // how it is written (js/scripts.js)
    pictures: 'indian', // Tile Match's pictures: 'classic' or 'indian'
    strings: {
      appName: 'సన్నీ గేమ్స్',
      home: 'హోమ్',
      language: 'భాష',
      sound: 'శబ్దం', on: 'ఆన్', off: 'ఆఫ్',
      hand: 'ఆడే చేయి', left: 'ఎడమ', right: 'కుడి',
      settings: 'సెట్టింగ్‌లు',
      start: 'మొదలుపెట్టండి',
      back: 'వెనక్కి',
      howto: 'ఎలా ఆడాలి',
      wellDone: 'శభాష్!',
      nextGame: 'ఇంకో ఆట',
      levels: 'స్థాయిలు', // (the family's page in Settings: each game's level, a step easier or harder)
      levelOf: function (n, total) { return 'స్థాయి ' + n + ' / ' + total; },
      easier: 'ఇంకా సులువు', harder: 'ఇంకా కష్టం',

      'ws.title': 'పదాలు వెతకండి',
      'ws.next': 'ఇంకొన్ని పదాలు',
      'ws.howto': [
        'పదం మీద వేలు జరపండి.',
        'లేదా మొదటి అక్షరం నొక్కండి, తర్వాత చివరిది.'
      ],
      'ws.list': 'వెతకాల్సిన పదాలు',
      'ws.trophies': 'మీరు కనుక్కున్న పదాలు',
      'ws.grid': 'అక్షరాల గడులు. బాణం బటన్లతో కదలండి. పదం మొదటి అక్షరం మీద ఎంటర్ నొక్కండి, తర్వాత చివరి అక్షరం మీద.',
      'ws.hint': 'సూచన',
      'ws.foundNote': ' (దొరికింది)',
      'ws.found': function (n, total) { return total + 'లో ' + n + (n == 1 ? ' దొరికింది' : ' దొరికాయి'); },
      'ws.lookFor': function (word) { return '“' + word + '” వెతకండి.'; },
      'ws.first': function (letter) { return 'మొదటి అక్షరం: ' + letter + '. ఇప్పుడు చివరిది.'; },
      'ws.foundWord': function (word, left) { return '“' + word + '” దొరికింది! ' + toGo(left); },
      'ws.foundLast': function (word) { return '“' + word + '” దొరికింది! అన్నీ దొరికాయి!'; },
      'ws.win': function (total) { return 'మొత్తం ' + total + ' పదాలూ దొరికాయి.'; },

      'tm.title': 'జతలు కలపండి',
      'tm.howto': [
        'ఒకేలా ఉన్న బొమ్మలు వెతకండి.',
        'ఒకదాని తర్వాత ఒకటి నొక్కండి.'
      ],
      'tm.matched': 'కలిసింది',
      'tm.start': 'ఒకేలా ఉన్న రెండు నొక్కండి.',
      'tm.first': function (name) { return name + '. రెండోది వెతకండి.'; },
      'tm.match': function (name, left) { return 'భలే! ' + toGo(left); },
      'tm.matchLast': 'అన్నీ కలిశాయి!',
      'tm.win': function (n) { return 'మీరు మొత్తం ' + n + ' కలిపారు.'; },
      'tm.next': 'ఇంకా బొమ్మలు',

      'nh.title': 'అంకెలు వెతకండి',
      'nh.howto': [
        'గాలిపటాలను వరుసగా నొక్కండి: 1, 2, 3…',
        'ఆగిపోతే “చూపించండి” నొక్కండి.'
      ],
      'nh.find': 'వెతకండి',
      'nh.hint': 'చూపించండి',
      'nh.board': 'గాలిపటాలు',
      'nh.doneTile': function (n) { return n + ', దొరికింది'; },
      'nh.start': function (total) { return '1తో మొదలుపెట్టండి.'; },
      'nh.good': function (done, total) { return 'బాగుంది! ' + total + 'లో ' + done + '.'; },
      'nh.other': function (tapped, next) { return 'ఇది ' + tapped + '. ' + next + ' వెతకండి.'; },
      'nh.hintMsg': function (next) { return next + ' చుట్టూ గుండ్రం ఉంది.'; },
      'nh.last': function (total) { return 'అన్నీ దొరికాయి!'; },
      'nh.win': function (total) { return '1 నుంచి ' + total + ' వరకు అన్నీ దొరికాయి.'; },
      'nh.next': 'ఇంకా గాలిపటాలు',

      'pt.title': 'వరుస గుర్తుంచుకోండి',
      'pt.howto': [
        '“చూడండి” నొక్కండి. బటన్లు ఒక్కొక్కటిగా వెలుగుతాయి.',
        'తర్వాత అదే వరుసలో నొక్కండి.'
      ],
      'pt.board': 'బటన్లు',
      'pt.watch': 'చూడండి',
      'pt.watchAgain': 'మళ్ళీ చూడండి',
      'pt.start': '“చూడండి” నొక్కండి.',
      'pt.watching': 'చూడండి…',
      'pt.yourTurn': function (n) { return 'ఇప్పుడు మీ వంతు: ' + n + ' అడుగులు.'; },
      'pt.step': function (k, n) { return 'బాగుంది! ' + n + 'లో ' + k + '.'; },
      'pt.slip': 'పర్వాలేదు. మళ్ళీ చూడండి.',
      'pt.roundDone': function (next) { return 'శభాష్! ఇప్పుడు ' + next + ' అడుగులు.'; },
      'pt.last': function (n) { return 'శభాష్! అదే చివరిది.'; },
      'pt.win': function (n) { return 'మీరు ' + n + ' అడుగుల వరకు అన్నీ గుర్తుంచుకున్నారు.'; },
      'pt.next': 'తర్వాతి వరుస',

      'so.title': 'బుట్టల్లో వేయండి',
      'so.howto': [
        'ఒక బొమ్మ నొక్కండి, తర్వాత దాని బుట్ట.',
        'లేదా జరిపి బుట్టలో వేయండి.'
      ],
      'so.baskets': 'బుట్టలు',
      'so.table': 'బొమ్మలు',
      'so.start': 'ఒక బొమ్మ నొక్కండి, తర్వాత దాని బుట్ట.',
      'so.pick': function (item) { return item + '. ఇప్పుడు బుట్ట నొక్కండి.'; },
      'so.tapFirst': 'ముందు ఒక బొమ్మ నొక్కండి.',
      'so.wrong': function (item, basket) { return '“' + basket + '” బుట్ట కాదు. ఇంకో బుట్ట చూడండి.'; },
      'so.reveal': function (item, basket) { return item + ': “' + basket + '” బుట్ట. చేతిని చూడండి.'; },
      'so.good': function (item, basket, left) { return 'సరిగ్గా! ' + toGo(left); },
      'so.last': function (item, basket) { return 'అన్నీ సర్దేశారు!'; },
      'so.win': function (n) { return 'మీరు ' + n + ' బొమ్మలూ సర్దారు.'; },
      'so.next': 'ఇంకా వేయండి',

      'col.title': 'రంగులు వేయండి',
      'col.howto': [
        'ఒక రంగు ఎంచుకోండి.',
        'బొమ్మలో ఒక భాగం నొక్కండి.'
      ],
      'col.picture': 'బొమ్మ. ప్రతి భాగం ఒక బటన్.',
      'col.palette': 'రంగులు',
      'col.part': function (n) { return 'భాగం ' + n; },
      'col.colour': function (name) { return name + '. బొమ్మ మీద నొక్కండి.'; },
      'col.undo': 'తీసేయండి',
      'col.undone': 'తీసేశారు.',
      'col.nothingToUndo': 'తీసేయడానికి ఏమీ లేదు.',
      'col.finish': 'పూర్తయింది',
      'col.empty': 'ముందు బొమ్మ మీద నొక్కండి.',
      'col.doneTitle': 'చాలా అందంగా ఉంది!',
      'col.keep': 'ఇంకా రంగులు వేయండి',
      'col.next': 'ఇంకో బొమ్మ',

      'hm.title': 'హార్మోనియం',
      'hm.howto': [
        'బటన్ నొక్కి పట్టుకోండి, స్వరం వస్తుంది.',
        'పాట కోసం, చేయి చూపే బటన్ నొక్కండి.'
      ],
      'hm.board': 'హార్మోనియం బటన్లు',
      'hm.listen': 'వినండి',
      'hm.free': 'ఏదైనా బటన్ నొక్కండి.',
      'hm.start': function (song) { return '“' + song + '”. చేయి చూపే బటన్ నొక్కండి.'; },
      'hm.next': 'ఇంకో పాట',
      'hm.playFree': 'సరదాగా వాయించండి',
      'hm.playSong': 'పాట వాయించండి',
      'hm.other': 'చేయి చూపే బటన్ నొక్కండి.',
      'hm.listening': 'వినండి…',
      'hm.yourTurn': 'ఇప్పుడు మీ వంతు.',
      'hm.last': 'పాట మొత్తం వాయించారు!',
      'hm.win': function (song) { return '“' + song + '” వాయించారు.'; },

      'rg.title': 'ముగ్గు వేయండి',
      'rg.howto': [
        'ఒక రంగు, ఒక ఆకారం ఎంచుకోండి.',
        'నేల మీద నొక్కండి. చుట్టూ అదే గుర్తు వస్తుంది.'
      ],
      'rg.board': 'ముగ్గు నేల. బాణం బటన్లతో చుక్కల మీద కదలండి; ఎంటర్‌తో గుర్తు వేయండి.',
      'rg.shapes': 'ఆకారాలు',
      'rg.status': function (colour, shape) { return colour + ', ' + shape + '. నేల మీద నొక్కండి.'; },
      'rg.empty': 'ముందు నేల మీద నొక్కండి.',
      'rg.keep': 'ఇంకా వేయండి',
      'rg.next': 'ఇంకో ముగ్గు',

      'dy.title': 'దీపాల దారి',
      'dy.howto': [
        'చుక్కల మీద వేలు జరపండి.',
        'దీపం దగ్గరికి రాగానే అది వెలుగుతుంది.'
      ],
      'dy.board': 'దీపాలు ఉన్న రాత్రి ఆకాశం. తర్వాతి చుక్క వెలిగించడానికి ఎంటర్ నొక్కండి.',
      'dy.start': 'చుక్కల మీద వేలు జరపండి.',
      'dy.lit': function (n, total) { return 'చాలా బాగుంది! ' + total + 'లో ' + n + (n == 1 ? ' వెలిగింది.' : ' వెలిగాయి.'); },
      'dy.last': 'అన్ని దీపాలూ వెలిగాయి!',
      'dy.win': function (n) { return 'మీరు మొత్తం ' + n + ' దీపాలూ వెలిగించారు.'; },
      'dy.next': 'ఇంకా దీపాలు',
      'tm.board': 'బొమ్మలు',
      'tm.start3': 'ఒకేలా ఉన్న మూడు నొక్కండి.',
      'tm.first3': function (name) { return name + '. ఇంకా రెండు వెతకండి.'; },
      'tm.oneMore': function (name) { return name + '. ఇంకొకటి.'; },
      'tm.notSame': 'ఇవి ఒకేలా లేవు. మళ్ళీ చూడండి.',
      'hm.song.birthday': 'హ్యాపీ బర్త్‌డే',
      'hm.song.aarti': 'ఓం జై జగదీశ హరే',
      'hm.song.raghupati': 'రఘుపతి రాఘవ',
      'hm.low': 'మంద్ర',
      'hm.high': 'తార',
      'hm.komal': 'కోమల',
      'hm.tivra': 'తీవ్ర',
      'hm.follow': 'బాగుంది! చేయి చూపినట్టు నొక్కండి.',
      'hm.lineDone': function (k, total) { return 'చాలా బాగుంది! ' + total + 'లో ' + k + 'వ పంక్తి.'; },
      'ch.title': 'టీ పెడదాం',
      'ch.howto': [
        'ఒక్కొక్కటీ వరుసగా గిన్నెలోకి జరపండి.',
        'లేదా దాన్ని నొక్కితే చాలు.'
      ],
      'ch.kitchen': 'వంటిల్లు: పొయ్యి మీద గిన్నె.',
      'ch.shelf': 'వేయాల్సినవి',
      'ch.start': 'ముందు ఏం వేయాలి?',
      'ch.next': 'బాగుంది! తర్వాత ఏది?',
      'ch.notYet': 'ఇంకా కాదు. ఇంకోటి చూడండి.',
      'ch.hint': 'ఇదే! చేతిని చూడండి.',
      'ch.used': ', అయింది',
      'ch.last': function (r) { return 'భలే! “' + r + '” తయారైంది!'; },
      'ch.win': function (r) { return '“' + r + '” తయారైంది.'; },
      'ch.nextRecipe': 'ఇంకొకటి చేద్దాం',
      'photo.open': 'బొమ్మతో ఫోటో',
      'photo.take': 'ఫోటో తీయండి',
      'photo.save': 'దాచుకోండి',
      'photo.again': 'మళ్ళీ',
      'photo.smile': 'నవ్వండి! తర్వాత బటన్ నొక్కండి.',
      'photo.here': 'ఇదిగో మీ ఫోటో!',
      'photo.saved': 'అయింది!',
      'photo.alt': 'మీ బొమ్మతో మీ ఫోటో',
      'photo.noCamera': 'కెమెరా దొరకలేదు. అయినా బొమ్మను దాచుకోవచ్చు.',
      'settings.privacy': 'పేర్లు లేని లెక్కలు ఆటలను మెరుగుపరుస్తాయి. ఏ పేరూ దాచం.'
    },

    // Every picture and thing the games show, by its English name
    names: {
      // Tile Match
      'Apple': 'ఆపిల్', 'Banana': 'అరటిపండు', 'Grapes': 'ద్రాక్ష', 'Sunflower': 'పొద్దుతిరుగుడు పువ్వు',
      'Fish': 'చేప', 'Butterfly': 'సీతాకోకచిలుక', 'Elephant': 'ఏనుగు', 'Star': 'నక్షత్రం',
      'Umbrella': 'గొడుగు', 'Car': 'కారు', 'House': 'ఇల్లు', 'Clock': 'గడియారం', 'Tree': 'చెట్టు',
      'Football': 'ఫుట్‌బాల్', 'Gift': 'బహుమతి', 'Turtle': 'తాబేలు', 'Rainbow': 'ఇంద్రధనుస్సు',
      'Cup of tea': 'టీ', 'Cat': 'పిల్లి', 'Aeroplane': 'విమానం', 'Mango': 'మామిడిపండు',
      'Coconut': 'కొబ్బరికాయ', 'Chilli': 'మిరపకాయ', 'Lemon': 'నిమ్మకాయ', 'Tiger': 'పులి',
      'Peacock': 'నెమలి', 'Parrot': 'చిలుక', 'Cow': 'ఆవు', 'Monkey': 'కోతి', 'Camel': 'ఒంటె',
      'Train': 'రైలు', 'Bicycle': 'సైకిల్', 'Auto rickshaw': 'ఆటో', 'Cricket bat': 'క్రికెట్ బ్యాట్',
      'Kite': 'గాలిపటం', 'Lamp': 'దీపం', 'Lotus': 'తామరపువ్వు', 'Drum': 'డోలు',
      'Lantern': 'లాంతరు', 'Kolam': 'ముగ్గు', 'Phulkari': 'ఫుల్కారీ', 'Mehndi': 'గోరింటాకు', 'Star pattern': 'నక్షత్రం',

      // Sort into Baskets: the baskets
      'Fruit': 'పండ్లు', 'Vegetables': 'కూరగాయలు', 'Sweets': 'తీపి', 'Hot': 'వేడి', 'Cold': 'చల్లని',
      'Land': 'నేల', 'Water': 'నీళ్ళు', 'Sky': 'ఆకాశం', 'Kitchen': 'వంటిల్లు', 'Puja': 'పూజ',
      'Clothes': 'బట్టలు',
      // ...and what goes in them
      'Orange': 'కమలాపండు', 'Watermelon': 'పుచ్చకాయ', 'Pineapple': 'అనాసపండు', 'Pear': 'బేరిపండు',
      'Carrot': 'క్యారెట్', 'Potato': 'బంగాళాదుంప', 'Brinjal': 'వంకాయ', 'Corn': 'మొక్కజొన్న',
      'Cucumber': 'దోసకాయ', 'Tomato': 'టమాటా', 'Cauliflower': 'కాలీఫ్లవర్', 'Onion': 'ఉల్లిపాయ',
      'Garlic': 'వెల్లుల్లి',
      'Cake': 'కేక్', 'Toffee': 'పిప్పరమెంటు', 'Chocolate': 'చాక్లెట్', 'Honey': 'తేనె',
      'Biscuit': 'బిస్కెట్', 'Ice cream': 'ఐస్‌క్రీమ్', 'Doughnut': 'డోనట్',
      'Fire': 'మంట', 'Sun': 'సూర్యుడు', 'Hot soup': 'వేడి చారు', 'Candle': 'కొవ్వొత్తి',
      'Hot curry': 'వేడి కూర',
      'Ice': 'ఐస్ ముక్క', 'Snowman': 'మంచు బొమ్మ', 'Ice gola': 'ఐస్ గోలా', 'Snowy mountain': 'మంచు కొండ',
      'Snowflake': 'మంచు రేకు', 'Cold drink': 'కూల్ డ్రింక్',
      'Dog': 'కుక్క', 'Horse': 'గుర్రం', 'Goat': 'మేక',
      'Dolphin': 'డాల్ఫిన్', 'Crab': 'పీత', 'Whale': 'తిమింగలం', 'Shark': 'సొరచేప', 'Prawn': 'రొయ్య',
      'Octopus': 'ఆక్టోపస్',
      'Bird': 'పక్షి', 'Eagle': 'గద్ద', 'Bee': 'తేనెటీగ', 'Owl': 'గుడ్లగూబ',
      'Frying pan': 'బాణలి', 'Spoon': 'చెంచా', 'Plate': 'పళ్ళెం', 'Salt': 'ఉప్పు', 'Bowl': 'గిన్నె',
      'Knife': 'కత్తి', 'Cup': 'కప్పు',
      'Bell': 'గంట', 'Flower': 'పువ్వు', 'Folded hands': 'నమస్కారం', 
      'Marigold': 'బంతిపువ్వు', 'Diya': 'దీపం', 'Temple': 'గుడి',
      'Shirt': 'చొక్కా', 'Dress': 'గౌను', 'Shoe': 'బూటు', 'Scarf': 'మఫ్లర్', 'Socks': 'సాక్సులు',
      'Hat': 'టోపీ', 'Gloves': 'చేతి తొడుగులు', 'Coat': 'కోటు', 'Sari': 'చీర',

      // Repeat the Pattern
      'Red circle': 'ఎర్ర గుండ్రం', 'Blue square': 'నీలి చదరం', 'Green triangle': 'పచ్చ ముక్కోణం',
      'Yellow star': 'పసుపు నక్షత్రం', 'Purple heart': 'ఊదా గుండె', 'Orange diamond': 'నారింజ వజ్రం',

      // Colouring Book and Rangoli: the colours, the pictures, the shapes
      'Red': 'ఎరుపు రంగు', 'Saffron': 'కాషాయ రంగు', 'Yellow': 'పసుపు రంగు',
      'Light green': 'లేత ఆకుపచ్చ రంగు', 'Green': 'ఆకుపచ్చ రంగు', 'Sky blue': 'ఆకాశ నీలం రంగు',
      'Blue': 'నీలి రంగు', 'Purple': 'ఊదా రంగు', 'Pink': 'గులాబీ రంగు', 'Brown': 'గోధుమ రంగు',
      'Grey': 'బూడిద రంగు', 'White': 'తెలుపు రంగు',
      'Rangoli': 'ముగ్గు',
      'Dots': 'చుక్కలు', 'Petals': 'రేకులు', 'Diamonds': 'వజ్రాలు', 'Rings': 'ఉంగరాలు',

      // Making Chai
      'Tea leaves': 'టీ పొడి', 'Milk': 'పాలు', 'Sugar': 'చక్కెర', 'Cups': 'కప్పులు', 'Ginger': 'అల్లం',
      'Elaichi': 'యాలకులు', 'Rice': 'బియ్యం', 'Dal': 'పప్పు', 'Haldi': 'పసుపు', 'Ghee': 'నెయ్యి',
      'Chai': 'టీ', 'Nimbu Pani': 'నిమ్మరసం', 'Khichdi': 'కిచిడీ', 'Masala Chai': 'మసాలా టీ',
      'Sharbat': 'షర్బత్', 'Sweet Lassi': 'తీపి లస్సీ', 'Buttermilk': 'మజ్జిగ', 'Filter Coffee': 'ఫిల్టర్ కాఫీ', 'Sheer Khurma': 'షీర్ ఖుర్మా',
      'Curd': 'పెరుగు', 'Cumin': 'జీలకర్ర', 'Coffee': 'డికాక్షన్', 'Syrup': 'షర్బత్ సీసా', 'Vermicelli': 'సేమియా', 'Dates': 'ఖర్జూరం',
    },

    // Word search topics. Telugu words are often only two aksharas (అమ్మ, కుక్క, వాన), too short for
    // the grid, so some topics use the longer everyday word (అమ్మమ్మ, కుక్కపిల్ల, వానజల్లు).
    themes: [
      { name: 'పండ్లు', icon: '🥭', words: ['మామిడిపండు', 'అరటిపండు', 'జామపండు', 'బొప్పాయి', 'కొబ్బరికాయ',
        'పుచ్చకాయ', 'నిమ్మకాయ', 'కమలాపండు', 'సపోటా', 'సీతాఫలం', 'దానిమ్మ', 'ఖర్జూరం', 'ద్రాక్షపండ్లు',
        'బత్తాయి', 'నేరేడుపండు', 'అనాసపండు'] },
      { name: 'వంటలు', icon: '🍛', words: ['పెరుగు', 'సాంబారు', 'పులిహోర', 'పాయసం', 'పచ్చడి', 'పెసరట్టు',
        'గారెలు', 'అరిసెలు', 'చపాతీ', 'పకోడీ', 'బిర్యానీ', 'ఆవకాయ', 'గోంగూర', 'మజ్జిగ', 'జిలేబీ'] },
      { name: 'కుటుంబం', icon: '👪', words: ['అమ్మమ్మ', 'నానమ్మ', 'తాతయ్య', 'అక్కయ్య', 'అన్నయ్య', 'తమ్ముడు',
        'చెల్లెలు', 'కొడుకు', 'కూతురు', 'మనవడు', 'మనవరాలు', 'అల్లుడు', 'కోడలు', 'మామయ్య', 'అత్తయ్య',
        'కుటుంబం'] },
      { name: 'ఇల్లు', icon: '🏠', words: ['తలుపు', 'కిటికీ', 'తలగడ', 'దుప్పటి', 'గడియారం', 'చీపురు',
        'వంటిల్లు', 'పెరడు', 'వాకిలి', 'గడప', 'గిన్నెలు', 'గొడుగు', 'బీరువా', 'పూజగది', 'తాళంచెవి'] },
      { name: 'జంతువులు', icon: '🐘', words: ['ఏనుగు', 'ఎలుగుబంటి', 'కుందేలు', 'ఎలుక', 'తాబేలు', 'ఉడుత',
        'మొసలి', 'జిరాఫీ', 'ఆవుదూడ', 'కుక్కపిల్ల', 'మేకపిల్ల', 'చిరుతపులి', 'పెద్దపులి', 'ముంగిస'] },
      { name: 'పక్షులు', icon: '🦜', words: ['చిలుక', 'నెమలి', 'పావురం', 'పిచ్చుక', 'కోడిపుంజు', 'కోడిపెట్ట',
        'గోరువంక', 'కోయిల', 'పాలపిట్ట', 'వడ్రంగిపిట్ట', 'గుడ్లగూబ', 'బాతుపిల్ల', 'కోడిపిల్ల'] },
      { name: 'పండుగలు', icon: '🎆', words: ['సంక్రాంతి', 'ఉగాది', 'దీపావళి', 'దసరా', 'వినాయకచవితి', 'బతుకమ్మ',
        'శ్రీరామనవమి', 'శివరాత్రి', 'ముగ్గులు', 'గాలిపటం', 'టపాసులు', 'దీపాలు', 'మిఠాయిలు', 'హారతి',
        'కొత్తబట్టలు', 'తోరణాలు'] },
      { name: 'రంగులు', icon: '🎨', words: ['ఎరుపు', 'పసుపు', 'ఆకుపచ్చ', 'నీలిరంగు', 'తెలుపు', 'నలుపు',
        'గులాబీ', 'ఊదారంగు', 'నారింజ', 'కాషాయం', 'గోధుమరంగు', 'బూడిదరంగు', 'బంగారు', 'ఆకాశనీలం',
        'ఇంద్రధనుస్సు'] },
      { name: 'శరీరం', icon: '🖐️', words: ['చేతులు', 'చెవులు', 'కనుబొమ్మ', 'వెంట్రుకలు', 'మోకాలు', 'బొటనవేలు',
        'భుజాలు', 'అరచేయి', 'మోచేయి', 'పెదవులు', 'నాలుక', 'బుగ్గలు', 'నుదురు', 'కడుపు', 'పాదాలు'] },
      { name: 'బట్టలు', icon: '👗', words: ['పట్టుచీర', 'రవిక', 'పరికిణీ', 'లంగావోణీ', 'ధోవతి', 'కండువా',
        'స్వెట్టర్', 'చెప్పులు', 'సాక్సులు', 'శాలువా', 'పైజామా', 'బనియను', 'మఫ్లర్', 'రుమాలు'] },
      { name: 'వాతావరణం', icon: '☀️', words: ['వానజల్లు', 'వానాకాలం', 'మబ్బులు', 'చల్లగాలి', 'ఎండాకాలం',
        'చలికాలం', 'ఉరుములు', 'మెరుపులు', 'పొగమంచు', 'సూర్యుడు', 'తుఫాను', 'ఆకాశం', 'చినుకులు',
        'ఉక్కపోత', 'వెన్నెల', 'హరివిల్లు'] }
    ],

    // The harmonium: the sargam as Telugu musicians write it (స రి గ మ ప ద ని)
    notes: { S: 'స', R: 'రి', G: 'గ', M: 'మ', P: 'ప', D: 'ద', N: 'ని' },

    // The songs' syllables (as js/harmonium.js writes them in Hindi), written as they are sung
    lyrics: {
      // Happy Birthday
      'है': 'హ్యాప్', 'प्पी': 'పీ', 'बर्थ': 'బర్త్', 'डे': 'డే', 'टू': 'టూ', 'यू': 'యూ', 'डियर': 'డియర్',
      'फ्रेंड': 'ఫ్రెండ్',
      // Om Jai Jagdish Hare
      'ॐ': 'ఓం', 'जय': 'జై', 'ज': 'జ', 'ग': 'గ', 'दी': 'దీ', 'श': 'శ', 'ह': 'హ', 'रे': 'రే',
      'स्वा': 'స్వా', 'मी': 'మీ', 'भ': 'భ', 'क्त': 'క్త', 'नों': 'నోఁ', 'के': 'కే', 'सं': 'సం',
      'कट': 'కట్', 'क्षण': 'క్షణ్', 'में': 'మేఁ', 'दूर': 'దూర్', 'क': 'క',
      // Raghupati Raghav
      'र': 'ర', 'घु': 'ఘు', 'प': 'ప', 'ति': 'తి', 'रा': 'రా', 'घ': 'ఘ', 'व': 'వ', 'जा': 'జా',
      'राम': 'రామ్', 'त': 'త', 'पा': 'పా', 'न': 'న', 'सी': 'సీ', 'ता': 'తా', 'म': 'మ', 'म्': 'మ్', 'भज': 'భజ',
      'प्या': 'ప్యా', 'तू': 'తూ'
    }
  });
})(window.SG);
