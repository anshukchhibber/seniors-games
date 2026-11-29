// Tamil. Polite -ங்கள் forms for an elder throughout ("தொடுங்கள்" for tapping a picture,
// "அழுத்துங்கள்" for pressing a button or key); sentences are built so a picture's or a colour's name
// never needs a case ending (Tamil adds them to the word itself). Rangoli is கோலம், as it is in a
// Tamil home; khichdi is பருப்பு சாதம் (Tamil கிச்சடி is a different dish). The sargam is written
// the Carnatic way: ஸ ரி க ம ப த நி.
(function (SG) {
  'use strict';

  SG.addLanguage({
    code: 'ta',
    name: 'தமிழ்',          // in its own script, as its readers look for it
    english: 'Tamil',
    script: 'taml',          // how it is written (js/scripts.js)
    pictures: 'indian',      // Tile Match's pictures: 'classic' or 'indian'
    strings: {
      appName: 'சன்னி கேம்ஸ்',
      home: 'முகப்பு',
      language: 'மொழி',
      sound: 'ஒலி', on: 'ஆன்', off: 'ஆஃப்',
      hand: 'விளையாடும் கை', left: 'இடது', right: 'வலது',
      settings: 'அமைப்புகள்',
      start: 'தொடங்குங்கள்',
      back: 'பின்செல்ல',
      howto: 'எப்படி ஆடுவது', // (shorter than எப்படி விளையாடுவது, which does not fit beside Home on a phone)
      wellDone: 'அருமை!',
      nextGame: 'அடுத்த விளையாட்டு',
      levels: 'நிலைகள்', // (the family's page in Settings: each game's level, a step easier or harder)
      levelOf: function (n, total) { return 'நிலை ' + n + ' / ' + total; },
      easier: 'இன்னும் எளிது', harder: 'இன்னும் கடினம்',

      'ws.title': 'சொல் தேடல்',
      'ws.next': 'அடுத்த புதிர்',
      'ws.howto': [
        'சொல்லின் மேல் விரலை நகர்த்துங்கள்.',
        'அல்லது முதல் எழுத்தைத் தொட்டு, பிறகு கடைசியைத் தொடுங்கள்.'
      ],
      'ws.list': 'தேட வேண்டிய சொற்கள்',
      'ws.trophies': 'நீங்கள் கண்டுபிடித்த சொற்கள்',
      'ws.grid': 'எழுத்துக் கட்டம். அம்புக்குறி விசைகளால் நகருங்கள். சொல்லின் முதல் எழுத்தில் என்டர் அழுத்துங்கள், பிறகு கடைசி எழுத்தில்.',
      'ws.hint': 'குறிப்பு',
      'ws.foundNote': ' (கிடைத்தது)',
      'ws.found': function (n, total) { return total + '-இல் ' + n + ' கிடைத்தது'; },
      'ws.lookFor': function (word) { return '“' + word + '” தேடுங்கள்.'; },
      'ws.first': function (letter) { return 'முதல் எழுத்து: ' + letter + '. இப்போது கடைசி.'; },
      'ws.foundWord': function (word, left) { return '“' + word + '” கிடைத்தது! இன்னும் ' + left + '.'; },
      'ws.foundLast': function (word) { return '“' + word + '” கிடைத்தது! எல்லாம் கிடைத்தது!'; },
      'ws.win': function (total) { return total + ' சொற்களும் கிடைத்தன.'; },

      'tm.title': 'ஜோடிப் படங்கள்',
      'tm.howto': [
        'ஒரே மாதிரியான படங்களைக் கண்டுபிடியுங்கள்.',
        'ஒன்றன் பின் ஒன்றாகத் தொடுங்கள்.'
      ],
      'tm.matched': 'பொருந்தியது',
      'tm.start': 'ஒரே மாதிரி இரண்டைத் தொடுங்கள்.',
      'tm.first': function (name) { return name + '. மற்றொன்றைக் கண்டுபிடியுங்கள்.'; },
      'tm.match': function (name, left) { return 'ஆமாம்! இன்னும் ' + left + '.'; },
      'tm.matchLast': 'எல்லாம் பொருந்தின!',
      'tm.win': function (n) { return 'எல்லா ' + n + '-உம் பொருந்தின.'; },
      'tm.next': 'இன்னும் படங்கள்',

      'nh.title': 'எண் தேடல்',
      'nh.howto': [
        'பட்டங்களை வரிசையாகத் தொடுங்கள்: 1, 2, 3…',
        'தெரியவில்லையா? “காட்டுங்கள்” அழுத்துங்கள்.'
      ],
      'nh.find': 'தேடுங்கள்',
      'nh.hint': 'காட்டுங்கள்',
      'nh.board': 'பட்டங்கள்',
      'nh.doneTile': function (n) { return n + ', கிடைத்தது'; },
      'nh.start': function (total) { return '1 முதல் தொடங்குங்கள்.'; },
      'nh.good': function (done, total) { return 'நல்லது! ' + total + '-இல் ' + done + '.'; },
      'nh.other': function (tapped, next) { return 'இது ' + tapped + '. இப்போது ' + next + ' தேடுங்கள்.'; },
      'nh.hintMsg': function (next) { return next + ' இங்கே, வட்டத்தில்.'; },
      'nh.last': function (total) { return 'எல்லாம் கிடைத்தது!'; },
      'nh.win': function (total) { return '1 முதல் ' + total + ' வரை எல்லாம் கண்டுபிடித்தீர்கள்.'; },
      'nh.next': 'இன்னும் பட்டங்கள்',

      'pt.title': 'பார்த்துத் தொடுங்கள்',
      'pt.howto': [
        '“பாருங்கள்” அழுத்துங்கள். பட்டன்கள் ஒவ்வொன்றாக ஒளிரும்.',
        'பிறகு அதே வரிசையில் தொடுங்கள்.'
      ],
      'pt.board': 'பட்டன்கள்',
      'pt.watch': 'பாருங்கள்',
      'pt.watchAgain': 'மீண்டும் பாருங்கள்',
      'pt.start': '“பாருங்கள்” அழுத்துங்கள்.',
      'pt.watching': 'பாருங்கள்…',
      'pt.yourTurn': function (n) { return 'உங்கள் முறை: ' + n + ' படிகள்.'; },
      'pt.step': function (k, n) { return 'நல்லது! ' + n + '-இல் ' + k + '.'; },
      'pt.slip': 'பரவாயில்லை. மீண்டும் பாருங்கள்.',
      'pt.roundDone': function (next) { return 'அருமை! இப்போது ' + next + ' படிகள்.'; },
      'pt.last': function (n) { return 'அருமை! அதுதான் கடைசி.'; },
      'pt.win': function (n) { return n + ' படிகள் வரை எல்லாம் நினைவில் வைத்தீர்கள்.'; },
      'pt.next': 'அடுத்த வரிசை',

      'so.title': 'கூடையில் போடுங்கள்',
      'so.howto': [
        'ஒரு படத்தைத் தொடுங்கள், பிறகு அதன் கூடையை.',
        'அல்லது இழுத்து உள்ளே போடுங்கள்.'
      ],
      'so.baskets': 'கூடைகள்',
      'so.table': 'படங்கள்',
      'so.start': 'ஒரு படத்தைத் தொடுங்கள், பிறகு அதன் கூடையை.',
      'so.pick': function (item) { return item + '. இப்போது அதன் கூடையைத் தொடுங்கள்.'; },
      'so.tapFirst': 'முதலில் ஒரு படத்தைத் தொடுங்கள்.',
      'so.wrong': function (item, basket) { return 'இது “' + basket + '” கூடைக்கு இல்லை. வேறு கூடையைப் பாருங்கள்.'; },
      'so.reveal': function (item, basket) { return item + ': “' + basket + '” கூடை. கையைப் பாருங்கள்.'; },
      'so.good': function (item, basket, left) { return 'ஆமாம்! இன்னும் ' + left + '.'; },
      'so.last': function (item, basket) { return 'எல்லாம் முடிந்தது!'; },
      'so.win': function (n) { return n + ' படங்களும் கூடையில் உள்ளன.'; },
      'so.next': 'இன்னும் போடுங்கள்',

      'col.title': 'வண்ணம் தீட்டுங்கள்',
      'col.howto': [
        'ஒரு வண்ணத்தை எடுங்கள்.',
        'படத்தின் ஒரு பகுதியைத் தொடுங்கள்.'
      ],
      'col.picture': 'படம். ஒவ்வொரு பகுதியும் ஒரு பட்டன்.',
      'col.palette': 'வண்ணங்கள்',
      'col.part': function (n) { return 'பகுதி ' + n; },
      'col.colour': function (name) { return name + '. படத்தைத் தொடுங்கள்.'; },
      'col.undo': 'பழையபடி',
      'col.undone': 'பழையபடி ஆனது.',
      'col.nothingToUndo': 'மாற்றம் எதுவும் இல்லை.',
      'col.finish': 'முடிந்தது',
      'col.empty': 'முதலில் படத்தைத் தொடுங்கள்.',
      'col.doneTitle': 'மிக அழகு!',
      'col.keep': 'இன்னும் தீட்டுங்கள்',
      'col.next': 'அடுத்த படம்',

      'hm.title': 'ஹார்மோனியம்',
      'hm.howto': [
        'ஒரு கட்டையை அழுத்திப் பிடியுங்கள், இசை வரும்.',
        'பாட்டுக்கு, கை உள்ள கட்டையை அழுத்துங்கள்.'
      ],
      'hm.board': 'ஹார்மோனியம் கட்டைகள்',
      'hm.listen': 'கேளுங்கள்',
      'hm.free': 'எந்தக் கட்டையையும் அழுத்துங்கள்.',
      'hm.start': function (song) { return '“' + song + '”. கை உள்ள கட்டையை அழுத்துங்கள்.'; },
      'hm.next': 'அடுத்த பாட்டு',
      'hm.playFree': 'விருப்பம் போல் வாசியுங்கள்',
      'hm.playSong': 'பாட்டு வாசியுங்கள்',
      'hm.other': 'கை உள்ள கட்டையை அழுத்துங்கள்.',
      'hm.listening': 'கேளுங்கள்…',
      'hm.yourTurn': 'உங்கள் முறை.',
      'hm.last': 'முழுப் பாட்டையும் வாசித்தீர்கள்!',
      'hm.win': function (song) { return '“' + song + '” வாசித்தீர்கள்.'; },

      'rg.title': 'வண்ணக் கோலம்',
      'rg.howto': [
        'ஒரு வண்ணமும் ஒரு வடிவமும் எடுங்கள்.',
        'தரையைத் தொடுங்கள். சுற்றிலும் அதே போல் வரும்.'
      ],
      'rg.board': 'கோலம் போடும் தரை. அம்புக்குறி விசைகளால் புள்ளிகளில் நகருங்கள்; என்டர் அழுத்தினால் குறி வரும்.',
      'rg.shapes': 'வடிவங்கள்',
      'rg.status': function (colour, shape) { return colour + ', ' + shape + '. தரையைத் தொடுங்கள்.'; },
      'rg.empty': 'முதலில் தரையைத் தொடுங்கள்.',
      'rg.keep': 'இன்னும் போடுங்கள்',
      'rg.next': 'அடுத்த கோலம்',

      'dy.title': 'விளக்கு ஏற்றுவோம்',
      'dy.howto': [
        'புள்ளிகளின் மேல் விரலை நகர்த்துங்கள்.',
        'விளக்கை அடைந்ததும் அது எரியும்.'
      ],
      'dy.board': 'விளக்குகள் உள்ள இரவு வானம். அடுத்த புள்ளியை ஏற்ற என்டர் அழுத்துங்கள்.',
      'dy.start': 'புள்ளிகளின் மேல் விரலை நகர்த்துங்கள்.',
      'dy.lit': function (n, total) { return 'அழகு! ' + total + '-இல் ' + n + ' ஏற்றினீர்கள்.'; },
      'dy.last': 'எல்லா விளக்குகளும் எரிகின்றன!',
      'dy.win': function (n) { return n + ' விளக்குகளையும் ஏற்றினீர்கள்.'; },
      'dy.next': 'இன்னும் விளக்குகள்',
      'tm.board': 'படங்கள்',
      'tm.start3': 'ஒரே மாதிரி மூன்றைத் தொடுங்கள்.',
      'tm.first3': function (name) { return name + '. இன்னும் இரண்டு தேடுங்கள்.'; },
      'tm.oneMore': function (name) { return name + '. இன்னும் ஒன்று.'; },
      'tm.notSame': 'இவை ஒரே மாதிரி இல்லை. மீண்டும் பாருங்கள்.',
      'hm.song.birthday': 'ஹேப்பி பர்த்டே',
      'hm.song.aarti': 'ஓம் ஜெய் ஜகதீஷ் ஹரே',
      'hm.song.raghupati': 'ரகுபதி ராகவ',
      'hm.low': 'கீழ்',
      'hm.high': 'மேல்',
      'hm.komal': 'கோமல்',
      'hm.tivra': 'தீவ்ர',
      'hm.follow': 'நல்லது! கை காட்டுவதை அழுத்துங்கள்.',
      'hm.lineDone': function (k, total) { return 'அருமை! ' + total + ' வரிகளில் ' + k + ' முடிந்தது.'; },
      'ch.title': 'டீ போடுவோம்',
      'ch.howto': [
        'ஒவ்வொன்றையும் வரிசையாகப் பாத்திரத்தில் இழுத்துப் போடுங்கள்.',
        'அல்லது அதைத் தொட்டாலே போதும்.'
      ],
      'ch.kitchen': 'சமையலறை: அடுப்பில் பாத்திரம்.',
      'ch.shelf': 'போட வேண்டியவை',
      'ch.start': 'முதலில் எதைப் போடலாம்?',
      'ch.next': 'நல்லது! அடுத்து என்ன?',
      'ch.notYet': 'இது பிறகு. வேறு ஒன்றைப் பாருங்கள்.',
      'ch.hint': 'இதுதான்! கையைப் பாருங்கள்.',
      'ch.used': ', போட்டாகிவிட்டது',
      'ch.last': function (r) { return r + ' தயார்!'; },
      'ch.win': function (r) { return '“' + r + '” தயார். ருசித்துப் பாருங்கள்.'; },
      'ch.nextRecipe': 'இன்னொன்று செய்வோம்',
      'photo.open': 'இதனுடன் ஒரு ஃபோட்டோ',
      'photo.take': 'ஃபோட்டோ எடுங்கள்',
      'photo.save': 'சேமியுங்கள்',
      'photo.again': 'மீண்டும்',
      'photo.smile': 'சிரியுங்கள்! பிறகு பட்டனை அழுத்துங்கள்.',
      'photo.here': 'இதோ உங்கள் ஃபோட்டோ!',
      'photo.saved': 'சேமித்தாகிவிட்டது!',
      'photo.alt': 'உங்கள் படத்துடன் உங்கள் ஃபோட்டோ',
      'photo.noCamera': 'கேமரா கிடைக்கவில்லை. ஆனாலும் படத்தைச் சேமிக்கலாம்.',
      'settings.privacy': 'பெயர் இல்லாத எண்ணிக்கை விளையாட்டுகளை மேம்படுத்த உதவும். எந்தப் பெயரும் சேமிக்கப்படாது.'
    },

    // Every picture and thing the games show, by its English name
    names: {
      // Tile Match
      'Apple': 'ஆப்பிள்', 'Banana': 'வாழைப்பழம்', 'Grapes': 'திராட்சை', 'Sunflower': 'சூரியகாந்தி',
      'Fish': 'மீன்', 'Butterfly': 'பட்டாம்பூச்சி', 'Elephant': 'யானை', 'Star': 'நட்சத்திரம்',
      'Umbrella': 'குடை', 'Car': 'கார்', 'House': 'வீடு', 'Clock': 'கடிகாரம்', 'Tree': 'மரம்',
      'Football': 'ஃபுட்பால்', 'Gift': 'பரிசு', 'Turtle': 'ஆமை', 'Rainbow': 'வானவில்',
      'Cup of tea': 'டீ', 'Cat': 'பூனை', 'Aeroplane': 'விமானம்', 'Mango': 'மாம்பழம்',
      'Coconut': 'தேங்காய்', 'Chilli': 'மிளகாய்', 'Lemon': 'எலுமிச்சை', 'Tiger': 'புலி',
      'Peacock': 'மயில்', 'Parrot': 'கிளி', 'Cow': 'பசு', 'Monkey': 'குரங்கு', 'Camel': 'ஒட்டகம்',
      'Train': 'ரயில்', 'Bicycle': 'சைக்கிள்', 'Auto rickshaw': 'ஆட்டோ', 'Cricket bat': 'கிரிக்கெட் பேட்',
      'Kite': 'பட்டம்', 'Lamp': 'விளக்கு', 'Lotus': 'தாமரை', 'Drum': 'மேளம்',
      'Lantern': 'லாந்தர்', 'Kolam': 'கோலம்', 'Phulkari': 'புல்காரி', 'Mehndi': 'மருதாணி', 'Star pattern': 'நட்சத்திரம்',

      // Sort into Baskets: the baskets
      'Fruit': 'பழங்கள்', 'Vegetables': 'காய்கறி', 'Sweets': 'இனிப்பு', 'Hot': 'சூடு', 'Cold': 'குளிர்',
      'Land': 'நிலம்', 'Water': 'தண்ணீர்', 'Sky': 'வானம்', 'Kitchen': 'சமையலறை', 'Puja': 'பூஜை',
      'Clothes': 'உடைகள்',
      // ...and what goes in them
      'Orange': 'ஆரஞ்சு', 'Watermelon': 'தர்பூசணி', 'Pineapple': 'அன்னாசி', 'Pear': 'பேரிக்காய்',
      'Carrot': 'கேரட்', 'Potato': 'உருளைக்கிழங்கு', 'Brinjal': 'கத்தரிக்காய்', 'Corn': 'சோளம்',
      'Cucumber': 'வெள்ளரிக்காய்', 'Tomato': 'தக்காளி', 'Cauliflower': 'காலிஃபிளவர்',
      'Onion': 'வெங்காயம்', 'Garlic': 'பூண்டு',
      'Cake': 'கேக்', 'Toffee': 'மிட்டாய்', 'Chocolate': 'சாக்லேட்', 'Honey': 'தேன்',
      'Biscuit': 'பிஸ்கட்', 'Ice cream': 'ஐஸ்கிரீம்', 'Doughnut': 'டோனட்',
      'Fire': 'நெருப்பு', 'Sun': 'சூரியன்', 'Hot soup': 'சூடான சூப்', 'Candle': 'மெழுகுவர்த்தி',
      'Hot curry': 'சூடான குழம்பு',
      'Ice': 'ஐஸ் கட்டி', 'Snowman': 'பனி மனிதன்', 'Ice gola': 'குச்சி ஐஸ்', 'Snowy mountain': 'பனி மலை',
      'Snowflake': 'பனித் துகள்', 'Cold drink': 'கூல் டிரிங்க்ஸ்',
      'Dog': 'நாய்', 'Horse': 'குதிரை', 'Goat': 'ஆடு',
      'Dolphin': 'டால்ஃபின்', 'Crab': 'நண்டு', 'Whale': 'திமிங்கலம்', 'Shark': 'சுறா', 'Prawn': 'இறால்',
      'Octopus': 'ஆக்டோபஸ்',
      'Bird': 'பறவை', 'Eagle': 'கழுகு', 'Bee': 'தேனீ', 'Owl': 'ஆந்தை',
      'Frying pan': 'வாணலி', 'Spoon': 'கரண்டி', 'Plate': 'தட்டு', 'Salt': 'உப்பு', 'Bowl': 'கிண்ணம்',
      'Knife': 'கத்தி', 'Cup': 'கப்',
      'Bell': 'மணி', 'Flower': 'பூ', 'Folded hands': 'வணக்கம்', 
      'Marigold': 'செண்டுப்பூ', 'Diya': 'அகல் விளக்கு', 'Temple': 'கோயில்',
      'Shirt': 'சட்டை', 'Dress': 'கவுன்', 'Shoe': 'ஷூ', 'Scarf': 'மஃப்ளர்', 'Socks': 'சாக்ஸ்',
      'Hat': 'தொப்பி', 'Gloves': 'கையுறை', 'Coat': 'கோட்', 'Sari': 'புடவை',

      // Repeat the Pattern
      'Red circle': 'சிவப்பு வட்டம்', 'Blue square': 'நீலச் சதுரம்', 'Green triangle': 'பச்சை முக்கோணம்',
      'Yellow star': 'மஞ்சள் நட்சத்திரம்', 'Purple heart': 'ஊதா இதயம்', 'Orange diamond': 'ஆரஞ்சு வைரம்',

      // Colouring Book and Rangoli: the colours, the pictures, the shapes
      'Red': 'சிவப்பு', 'Saffron': 'ஆரஞ்சு', 'Yellow': 'மஞ்சள்', 'Light green': 'இளம் பச்சை',
      'Green': 'பச்சை', 'Sky blue': 'வான நீலம்', 'Blue': 'நீலம்', 'Purple': 'ஊதா',
      'Pink': 'இளஞ்சிவப்பு', 'Brown': 'பழுப்பு', 'Grey': 'சாம்பல்', 'White': 'வெள்ளை',
      'Rangoli': 'கோலம்',
      'Dots': 'புள்ளிகள்', 'Petals': 'இதழ்கள்', 'Diamonds': 'வைரங்கள்', 'Rings': 'வளையங்கள்',

      // Making Chai
      'Tea leaves': 'டீத்தூள்', 'Milk': 'பால்', 'Sugar': 'சர்க்கரை', 'Cups': 'கப்',
      'Ginger': 'இஞ்சி', 'Elaichi': 'ஏலக்காய்', 'Rice': 'அரிசி', 'Dal': 'பருப்பு',
      'Haldi': 'மஞ்சள் தூள்', 'Ghee': 'நெய்',
      'Chai': 'டீ', 'Nimbu Pani': 'எலுமிச்சை ஜூஸ்', 'Khichdi': 'பருப்பு சாதம்', 'Masala Chai': 'மசாலா டீ',
      'Sharbat': 'சர்பத்', 'Sweet Lassi': 'இனிப்பு லஸ்ஸி', 'Buttermilk': 'நீர் மோர்', 'Filter Coffee': 'ஃபில்டர் காபி', 'Sheer Khurma': 'ஷீர் குர்மா',
      'Curd': 'தயிர்', 'Cumin': 'சீரகம்', 'Coffee': 'டிகாக்ஷன்', 'Syrup': 'சர்பத் பாட்டில்', 'Vermicelli': 'சேமியா', 'Dates': 'பேரீச்சை',
    },

    // Word search topics. Every consonant with a pulli (க்) is a square of its own, so many short
    // Tamil words (யானை, மழை, கை) are too short for the grid and are left out. No word sits inside
    // another in the same topic (பச்சை and கரும்பச்சை), so a found word is never a puzzle.
    themes: [
      { name: 'பழங்கள்', icon: '🥭', words: ['மாம்பழம்', 'வாழைப்பழம்', 'பலாப்பழம்', 'கொய்யா', 'மாதுளை',
        'திராட்சை', 'சாத்துக்குடி', 'பப்பாளி', 'அன்னாசி', 'தர்பூசணி', 'சப்போட்டா', 'எலுமிச்சை', 'நெல்லிக்காய்',
        'சீதாப்பழம்', 'பேரீச்சை', 'ஆப்பிள்'] },
      { name: 'உணவு', icon: '🍛', words: ['இட்லி', 'சாம்பார்', 'ரசம்', 'சாதம்', 'கூட்டு', 'பொரியல்', 'பாயசம்',
        'உப்புமா', 'சப்பாத்தி', 'தயிர்', 'கேசரி', 'லட்டு', 'முறுக்கு', 'அப்பளம்', 'ஊறுகாய்', 'இடியாப்பம்'] },
      { name: 'குடும்பம்', icon: '👪', words: ['அம்மா', 'அப்பா', 'பாட்டி', 'தாத்தா', 'அக்கா', 'அண்ணன்', 'தம்பி',
        'தங்கை', 'மகன்', 'மகள்', 'பேரன்', 'பேத்தி', 'அத்தை', 'குழந்தை', 'உறவினர்', 'குடும்பம்'] },
      { name: 'வீடு', icon: '🏠', words: ['கதவு', 'ஜன்னல்', 'கட்டில்', 'நாற்காலி', 'விளக்கு', 'தொட்டில்', 'கடிகாரம்',
        'கண்ணாடி', 'தலையணை', 'போர்வை', 'துடைப்பம்', 'சமையலறை', 'வாசல்', 'திண்ணை', 'அலமாரி', 'ஊஞ்சல்'] },
      { name: 'விலங்குகள்', icon: '🐘', words: ['பசுமாடு', 'குதிரை', 'சிங்கம்', 'ஒட்டகம்', 'குரங்கு', 'கரடி', 'முயல்',
        'அணில்', 'தவளை', 'முதலை', 'சிறுத்தை', 'நாய்க்குட்டி', 'பூனைக்குட்டி', 'கன்றுக்குட்டி', 'ஆட்டுக்குட்டி'] },
      { name: 'பறவைகள்', icon: '🦜', words: ['காகம்', 'மயில்', 'வாத்து', 'சேவல்', 'கழுகு', 'கொக்கு', 'அன்னம்',
        'குயில்', 'பருந்து', 'வான்கோழி', 'மீன்கொத்தி', 'மரங்கொத்தி', 'பச்சைக்கிளி', 'கோழிக்குஞ்சு', 'சிட்டுக்குருவி'] },
      { name: 'பண்டிகைகள்', icon: '🎆', words: ['பொங்கல்', 'தீபாவளி', 'கார்த்திகை', 'நவராத்திரி', 'புத்தாண்டு',
        'தைப்பூசம்', 'கோலம்', 'தீபம்', 'பட்டாசு', 'மத்தாப்பு', 'கரும்பு', 'புத்தாடை', 'தோரணம்', 'கொலுபொம்மை',
        'இனிப்பு', 'வாழ்த்து'] },
      { name: 'வண்ணங்கள்', icon: '🎨', words: ['சிவப்பு', 'மஞ்சள்', 'பச்சை', 'நீலம்', 'வெள்ளை', 'கருப்பு', 'ஆரஞ்சு',
        'பழுப்பு', 'சாம்பல்', 'தங்கம்', 'வெள்ளி', 'கத்தரிப்பூ', 'வண்ணம்'] },
      { name: 'உடல்', icon: '🖐️', words: ['மூக்கு', 'தலைமுடி', 'கண்கள்', 'காதுகள்', 'கைகள்', 'கால்கள்', 'விரல்',
        'முழங்கால்', 'கழுத்து', 'வயிறு', 'நெற்றி', 'கன்னம்', 'உதடு', 'பற்கள்', 'நாக்கு', 'பாதம்'] },
      { name: 'உடைகள்', icon: '👗', words: ['புடவை', 'வேட்டி', 'சட்டை', 'ரவிக்கை', 'தாவணி', 'பாவாடை', 'லுங்கி',
        'துண்டு', 'ஸ்வெட்டர்', 'செருப்பு', 'தொப்பி', 'கைக்குட்டை', 'சால்வை', 'பனியன்', 'சுடிதார்', 'துப்பட்டா'] },
      { name: 'வானிலை', icon: '☀️', words: ['வெயில்', 'மேகம்', 'காற்று', 'புயல்', 'மின்னல்', 'குளிர்', 'வெப்பம்',
        'வானவில்', 'சூரியன்', 'வானம்', 'தூறல்', 'தென்றல்', 'மழைத்துளி', 'பருவமழை', 'பனிமூட்டம்'] }
    ],

    // The sargam, as Carnatic musicians write it in Tamil
    notes: { S: 'ஸ', R: 'ரி', G: 'க', M: 'ம', P: 'ப', D: 'த', N: 'நி' },

    // The songs' syllables (as Hindi writes them in js/harmonium.js), as they sound when sung
    lyrics: {
      // Happy Birthday
      'है': 'ஹேப்', 'प्पी': 'பி', 'बर्थ': 'பர்த்', 'डे': 'டே', 'टू': 'டு', 'यू': 'யூ',
      'डियर': 'டியர்', 'फ्रेंड': 'ஃப்ரெண்ட்',
      // Om Jai Jagdish Hare
      'ॐ': 'ஓம்', 'जय': 'ஜெய்', 'ज': 'ஜ', 'ग': 'க', 'दी': 'தீ', 'श': 'ஷ', 'ह': 'ஹ', 'रे': 'ரே',
      'स्वा': 'ஸ்வா', 'मी': 'மி', 'भ': 'ப', 'क्त': 'க்த', 'नों': 'னோ', 'के': 'கே', 'सं': 'ஸங்',
      'कट': 'கட்', 'क्षण': 'க்ஷண்', 'में': 'மே', 'दूर': 'தூர்', 'क': 'க',
      // Raghupati Raghav
      'र': 'ர', 'घु': 'கு', 'प': 'ப', 'ति': 'தி', 'रा': 'ரா', 'घ': 'க', 'व': 'வ', 'जा': 'ஜா',
      'राम': 'ராம்', 'त': 'த', 'पा': 'பா', 'न': 'ன', 'सी': 'சீ', 'ता': 'தா', 'म': 'ம', 'म्': 'ம்',
      'भज': 'பஜ்', 'प्या': 'ப்யா', 'तू': 'து'
    }
  });
})(window.SG);
