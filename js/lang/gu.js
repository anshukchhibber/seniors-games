// Gujarati. Polite તમે forms and imperatives (દબાવો, જુઓ, શોધો); full stops, not the danda, as
// Gujarati is printed today. Sentences are phrased so they never depend on the gender of a
// picture's name: a picture is ચિત્ર (neuter), a word is શબ્દ, a colour is "<colour> રંગ".
// Words are the ones used at home in Gujarat (કેરી, ખમીસ, રસોડું, ગલગોટો...).
(function (SG) {
  'use strict';

  SG.addLanguage({
    code: 'gu',
    name: 'ગુજરાતી',         // in its own script, as its readers look for it
    english: 'Gujarati',
    script: 'gujr',        // how it is written (js/scripts.js)
    digits: '૦૧૨૩૪૫૬૭૮૯', // numbers in its own digits, as its readers see them every day (docs/research)
    pictures: 'indian', // Tile Match's pictures: 'classic' or 'indian'
    strings: {
      appName: 'સની ગેમ્સ',
      home: 'ઘર',
      language: 'ભાષા',
      sound: 'અવાજ', on: 'ચાલુ', off: 'બંધ',
      hand: 'રમવાનો હાથ', left: 'ડાબો', right: 'જમણો',
      settings: 'સેટિંગ',
      start: 'શરૂ કરો',
      back: 'પાછા',
      howto: 'કેવી રીતે રમવું',
      wellDone: 'શાબાશ!',
      nextGame: 'બીજી રમત',
      levels: 'લેવલ', // (the family's page in Settings: each game's level, a step easier or harder)
      levelOf: function (n, total) { return 'લેવલ ' + n + ' / ' + total; },
      easier: 'વધુ સરળ', harder: 'વધુ અઘરું',

      'ws.title': 'શબ્દ શોધ',
      'ws.next': 'નવા શબ્દો',
      'ws.howto': [
        'શબ્દ પર આંગળી ફેરવો.',
        'અથવા પહેલો અક્ષર દબાવો, પછી છેલ્લો.'
      ],
      'ws.list': 'શોધવાના શબ્દો',
      'ws.trophies': 'તમને મળેલા શબ્દો',
      'ws.grid': 'અક્ષરોની જાળી. તીરવાળાં બટનથી આગળ વધો. શબ્દના પહેલા અક્ષર પર એન્ટર દબાવો, પછી છેલ્લા અક્ષર પર.',
      'ws.hint': 'મદદ',
      'ws.foundNote': ' (મળી ગયો)',
      'ws.found': function (n, total) { return total + 'માંથી ' + n + ' મળ્યા'; },
      'ws.lookFor': function (word) { return '“' + word + '” શોધો.'; },
      'ws.first': function (letter) { return 'પહેલો અક્ષર: ' + letter + '. હવે છેલ્લો.'; },
      'ws.foundWord': function (word, left) { return '“' + word + '” મળી ગયો! ' + left + ' બાકી.'; },
      'ws.foundLast': function (word) { return '“' + word + '” મળી ગયો! બધા મળી ગયા!'; },
      'ws.win': function (total) { return 'બધા ' + total + ' શબ્દો મળી ગયા.'; },

      'tm.title': 'જોડી મેળવો',
      'tm.howto': [
        'એકસરખાં ચિત્રો શોધો.',
        'એક પછી એક દબાવો.'
      ],
      'tm.matched': 'મળી ગયું',
      'tm.start': 'બે એકસરખાં દબાવો.',
      'tm.first': function (name) { return name + '. હવે બીજું શોધો.'; },
      'tm.match': function (name, left) { return 'હા! ' + left + ' બાકી.'; },
      'tm.matchLast': 'બધાં મળી ગયાં!',
      'tm.win': function (n) { return 'બધાં ' + n + ' મળી ગયાં.'; },
      'tm.next': 'વધુ ચિત્રો',

      'nh.title': 'આંકડા શોધો',
      'nh.howto': [
        'પતંગો ક્રમમાં દબાવો: ૧, ૨, ૩…',
        'અટકી જાઓ તો “બતાવો” દબાવો.'
      ],
      'nh.find': 'શોધો',
      'nh.hint': 'બતાવો',
      'nh.board': 'પતંગો',
      'nh.doneTile': function (n) { return n + ', મળી ગયો'; },
      'nh.start': function (total) { return '૧થી શરૂ કરો.'; },
      'nh.good': function (done, total) { return 'સરસ! ' + total + 'માંથી ' + done + '.'; },
      'nh.other': function (tapped, next) { return 'આ ' + tapped + ' છે. ' + next + ' શોધો.'; },
      'nh.hintMsg': function (next) { return next + ' ફરતે કુંડાળું કર્યું છે.'; },
      'nh.last': function (total) { return 'બધા મળી ગયા!'; },
      'nh.win': function (total) { return '૧થી ' + total + ' સુધી બધા મળી ગયા.'; },
      'nh.next': 'વધુ પતંગો',

      'pt.title': 'જુઓ અને દબાવો',
      'pt.howto': [
        '“જુઓ” દબાવો. બટન એક પછી એક ચમકશે.',
        'પછી એ જ ક્રમમાં દબાવો.'
      ],
      'pt.board': 'બટન',
      'pt.watch': 'જુઓ',
      'pt.watchAgain': 'ફરી જુઓ',
      'pt.start': '“જુઓ” દબાવો.',
      'pt.watching': 'જુઓ…',
      'pt.yourTurn': function (n) { return 'હવે તમારો વારો: ' + n + ' વાર દબાવો.'; },
      'pt.step': function (k, n) { return 'સરસ! ' + n + 'માંથી ' + k + '.'; },
      'pt.slip': 'કંઈ વાંધો નહીં. ફરી જુઓ.',
      'pt.roundDone': function (next) { return 'બહુ સરસ! હવે ' + next + ' વાર.'; },
      'pt.last': function (n) { return 'બહુ સરસ! આ છેલ્લું હતું.'; },
      'pt.win': function (n) { return 'તમે ' + n + ' સુધી બધું યાદ રાખ્યું.'; },
      'pt.next': 'આગળનો ક્રમ',

      'so.title': 'ટોપલીમાં મૂકો',
      'so.howto': [
        'કોઈ ચિત્ર દબાવો, પછી તેની ટોપલી.',
        'અથવા તેને સરકાવીને મૂકો.'
      ],
      'so.baskets': 'ટોપલીઓ',
      'so.table': 'ચિત્રો',
      'so.start': 'કોઈ ચિત્ર દબાવો, પછી તેની ટોપલી.',
      'so.pick': function (item) { return item + '. હવે તેની ટોપલી દબાવો.'; },
      'so.tapFirst': 'પહેલાં કોઈ ચિત્ર દબાવો.',
      'so.wrong': function (item, basket) { return '“' + basket + '”માં નહીં. બીજી અજમાવો.'; },
      'so.reveal': function (item, basket) { return item + ' “' + basket + '”માં જાય. હાથ જુઓ.'; },
      'so.good': function (item, basket, left) { return 'બરાબર! ' + left + ' બાકી.'; },
      'so.last': function (item, basket) { return 'બધું મુકાઈ ગયું!'; },
      'so.win': function (n) { return 'બધાં ' + n + ' ચિત્રો મુકાઈ ગયાં.'; },
      'so.next': 'વધુ મૂકો',

      'col.title': 'રંગ પૂરો',
      'col.howto': [
        'એક રંગ પસંદ કરો.',
        'ચિત્રનો કોઈ ભાગ દબાવો.'
      ],
      'col.picture': 'ચિત્ર. દરેક ભાગ એક બટન છે.',
      'col.palette': 'રંગો',
      'col.part': function (n) { return 'ભાગ ' + n; },
      'col.colour': function (name) { return name + ' રંગ. ચિત્ર પર દબાવો.'; },
      'col.undo': 'પાછું લો',
      'col.undone': 'પાછું લીધું.',
      'col.nothingToUndo': 'પાછું લેવા જેવું કંઈ નથી.',
      'col.finish': 'પૂરું થયું',
      'col.empty': 'પહેલાં ચિત્ર પર દબાવો.',
      'col.doneTitle': 'બહુ સુંદર!',
      'col.keep': 'રંગ પૂરતા રહો',
      'col.next': 'બીજું ચિત્ર',

      'hm.title': 'હાર્મોનિયમ',
      'hm.howto': [
        'બટન દબાવી રાખો, સૂર વાગશે.',
        'ગીત માટે, હાથવાળું બટન દબાવો.'
      ],
      'hm.board': 'હાર્મોનિયમનાં બટન',
      'hm.listen': 'સાંભળો',
      'hm.free': 'કોઈ પણ બટન દબાવો.',
      'hm.start': function (song) { return '“' + song + '”. હાથવાળું બટન દબાવો.'; },
      'hm.next': 'બીજું ગીત',
      'hm.playFree': 'મનથી વગાડો',
      'hm.playSong': 'ગીત વગાડો',
      'hm.other': 'હાથવાળું બટન દબાવો.',
      'hm.listening': 'સાંભળો…',
      'hm.yourTurn': 'હવે તમારો વારો.',
      'hm.last': 'આખું ગીત વાગી ગયું!',
      'hm.win': function (song) { return '“' + song + '” વાગી ગયું.'; },

      'rg.title': 'રંગોળી',
      'rg.howto': [
        'એક રંગ અને એક આકાર પસંદ કરો.',
        'જમીન પર દબાવો. ચારે બાજુ એવું જ બનશે.'
      ],
      'rg.board': 'રંગોળીની જમીન. તીરવાળાં બટનથી ટપકાં પર ચાલો, એન્ટરથી નિશાન બનાવો.',
      'rg.shapes': 'આકાર',
      'rg.status': function (colour, shape) { return colour + ' રંગ, ' + shape + '. જમીન પર દબાવો.'; },
      'rg.empty': 'પહેલાં જમીન પર દબાવો.',
      'rg.keep': 'સજાવતા રહો',
      'rg.next': 'બીજી રંગોળી',

      'dy.title': 'દીવા પ્રગટાવો',
      'dy.howto': [
        'ટપકાં પર આંગળી ફેરવો.',
        'દીવા સુધી પહોંચતાં જ તે પ્રગટશે.'
      ],
      'dy.board': 'દીવાવાળું રાતનું આકાશ. આગળનું ટપકું પ્રગટાવવા એન્ટર દબાવો.',
      'dy.start': 'ટપકાં પર આંગળી ફેરવો.',
      'dy.lit': function (n, total) { return 'બહુ સુંદર! ' + total + 'માંથી ' + n + ' પ્રગટ્યા.'; },
      'dy.last': 'બધા દીવા પ્રગટી ગયા!',
      'dy.win': function (n) { return 'તમે બધા ' + n + ' દીવા પ્રગટાવ્યા.'; },
      'dy.next': 'વધુ દીવા',
      'tm.board': 'ચિત્રો',
      'tm.start3': 'ત્રણ એકસરખાં દબાવો.',
      'tm.first3': function (name) { return name + '. હજી બે શોધો.'; },
      'tm.oneMore': function (name) { return name + '. હજી એક.'; },
      'tm.notSame': 'આ એકસરખાં નથી. ફરી કોશિશ કરો.',
      'hm.song.birthday': 'હેપ્પી બર્થડે',
      'hm.song.aarti': 'ૐ જય જગદીશ હરે',
      'hm.song.raghupati': 'રઘુપતિ રાઘવ',
      'hm.low': 'મંદ્ર',
      'hm.high': 'તાર',
      'hm.komal': 'કોમળ',
      'hm.tivra': 'તીવ્ર',
      'hm.follow': 'સરસ! હાથ બતાવે તેમ દબાવો.',
      'hm.lineDone': function (k, total) { return 'વાહ! ' + total + 'માંથી ' + k + ' લીટી.'; },
      'ch.title': 'ચા બનાવો',
      'ch.howto': [
        'દરેક વસ્તુ ક્રમમાં તપેલીમાં સરકાવો.',
        'અથવા બસ તેને દબાવો.'
      ],
      'ch.kitchen': 'રસોડું: ચૂલા પર તપેલી.',
      'ch.shelf': 'નાખવાની વસ્તુઓ',
      'ch.start': 'પહેલાં શું નાખીએ?',
      'ch.next': 'સરસ! હવે શું?',
      'ch.notYet': 'હજી નહીં. બીજું અજમાવો.',
      'ch.hint': 'આ જ! હાથ જુઓ.',
      'ch.used': ', થઈ ગયું',
      'ch.last': function (r) { return 'વાહ! ' + r + ' તૈયાર છે.'; },
      'ch.win': function (r) { return '“' + r + '” તૈયાર છે.'; },
      'ch.nextRecipe': 'બીજું કંઈ બનાવો',
      'photo.open': 'આની સાથે ફોટો',
      'photo.take': 'ફોટો પાડો',
      'photo.save': 'સાચવો',
      'photo.again': 'ફરીથી',
      'photo.smile': 'જરા હસો! પછી બટન દબાવો.',
      'photo.here': 'આ રહ્યો તમારો ફોટો!',
      'photo.saved': 'સચવાઈ ગયો!',
      'photo.alt': 'તમારા ચિત્ર સાથે તમારો ફોટો',
      'photo.noCamera': 'કેમેરા મળ્યો નહીં. ચિત્ર તો પણ સાચવી શકો છો.',
      'settings.privacy': 'નામ વગરની ગણતરીથી રમતો વધુ સારી બને છે. કોઈ નામ રાખવામાં આવતું નથી.'
    },

    // The games' pictures and things, by their English name. Colours are in the masculine form,
    // as they are said before રંગ ("પીળો રંગ").
    names: {
      // Tile Match
      'Apple': 'સફરજન', 'Banana': 'કેળું', 'Grapes': 'દ્રાક્ષ', 'Sunflower': 'સૂરજમુખી',
      'Fish': 'માછલી', 'Butterfly': 'પતંગિયું', 'Elephant': 'હાથી', 'Star': 'તારો',
      'Umbrella': 'છત્રી', 'Car': 'કાર', 'House': 'ઘર', 'Clock': 'ઘડિયાળ',
      'Tree': 'ઝાડ', 'Football': 'ફૂટબોલ', 'Gift': 'ભેટ', 'Turtle': 'કાચબો',
      'Rainbow': 'મેઘધનુષ', 'Cup of tea': 'ચા', 'Cat': 'બિલાડી', 'Aeroplane': 'વિમાન',
      'Mango': 'કેરી', 'Coconut': 'નાળિયેર', 'Chilli': 'મરચું', 'Lemon': 'લીંબુ',
      'Tiger': 'વાઘ', 'Peacock': 'મોર', 'Parrot': 'પોપટ', 'Cow': 'ગાય',
      'Monkey': 'વાંદરો', 'Camel': 'ઊંટ', 'Train': 'રેલગાડી', 'Bicycle': 'સાઇકલ',
      'Auto rickshaw': 'રિક્ષા', 'Cricket bat': 'ક્રિકેટ બેટ', 'Kite': 'પતંગ', 'Lamp': 'દીવો',
      'Lotus': 'કમળ', 'Drum': 'ઢોલ',
      'Lantern': 'ફાનસ', 'Kolam': 'કોલમ', 'Phulkari': 'ફુલકારી', 'Mehndi': 'મહેંદી', 'Star pattern': 'તારો',

      // Sort into Baskets: the baskets
      'Fruit': 'ફળ', 'Vegetables': 'શાકભાજી', 'Sweets': 'મીઠાઈ', 'Hot': 'ગરમ', 'Cold': 'ઠંડું',
      'Land': 'જમીન', 'Water': 'પાણી', 'Sky': 'આકાશ', 'Kitchen': 'રસોડું', 'Puja': 'પૂજા',
      'Clothes': 'કપડાં',
      // ...and what goes in them
      'Orange': 'સંતરું', 'Watermelon': 'તરબૂચ', 'Pineapple': 'અનાનસ', 'Pear': 'નાસપતી',
      'Carrot': 'ગાજર', 'Potato': 'બટાકા', 'Brinjal': 'રીંગણ', 'Corn': 'મકાઈ',
      'Cucumber': 'કાકડી', 'Tomato': 'ટામેટું', 'Cauliflower': 'ફ્લાવર', 'Onion': 'ડુંગળી',
      'Garlic': 'લસણ',
      'Cake': 'કેક', 'Toffee': 'પીપરમિન્ટ', 'Chocolate': 'ચોકલેટ', 'Honey': 'મધ',
      'Biscuit': 'બિસ્કિટ', 'Ice cream': 'આઇસક્રીમ', 'Doughnut': 'ડોનટ',
      'Fire': 'આગ', 'Sun': 'સૂરજ', 'Hot soup': 'ગરમ સૂપ', 'Candle': 'મીણબત્તી',
      'Hot curry': 'ગરમ શાક',
      'Ice': 'બરફ', 'Snowman': 'બરફનું પૂતળું', 'Ice gola': 'બરફનો ગોળો',
      'Snowy mountain': 'બરફવાળો પહાડ', 'Snowflake': 'બરફનો કણ', 'Cold drink': 'ઠંડું શરબત',
      'Dog': 'કૂતરો', 'Horse': 'ઘોડો', 'Goat': 'બકરી',
      'Dolphin': 'ડોલ્ફિન', 'Crab': 'કરચલો', 'Whale': 'વ્હેલ', 'Shark': 'શાર્ક',
      'Prawn': 'ઝીંગો', 'Octopus': 'ઓક્ટોપસ',
      'Bird': 'પંખી', 'Eagle': 'ગરુડ', 'Bee': 'મધમાખી', 'Owl': 'ઘુવડ',
      'Frying pan': 'કડાઈ', 'Spoon': 'ચમચી', 'Plate': 'થાળી', 'Salt': 'મીઠું',
      'Bowl': 'વાટકી', 'Knife': 'છરી', 'Cup': 'કપ',
      'Bell': 'ઘંટડી', 'Flower': 'ફૂલ', 'Folded hands': 'પ્રણામ',
      'Marigold': 'ગલગોટો', 'Diya': 'દીવો', 'Temple': 'મંદિર',
      'Shirt': 'ખમીસ', 'Dress': 'ફ્રોક', 'Shoe': 'બૂટ', 'Scarf': 'મફલર',
      'Socks': 'મોજાં', 'Hat': 'ટોપી', 'Gloves': 'હાથમોજાં', 'Coat': 'કોટ', 'Sari': 'સાડી',

      // Repeat the Pattern: the pads
      'Red circle': 'લાલ ગોળો', 'Blue square': 'વાદળી ચોરસ', 'Green triangle': 'લીલો ત્રિકોણ',
      'Yellow star': 'પીળો તારો', 'Purple heart': 'જાંબલી દિલ', 'Orange diamond': 'નારંગી હીરો',

      // Colouring Book and Rangoli: the colours, the pictures and the shapes
      'Red': 'લાલ', 'Saffron': 'કેસરી', 'Yellow': 'પીળો', 'Light green': 'આછો લીલો',
      'Green': 'લીલો', 'Sky blue': 'આસમાની', 'Blue': 'વાદળી', 'Purple': 'જાંબલી',
      'Pink': 'ગુલાબી', 'Brown': 'કથ્થઈ', 'Grey': 'રાખોડી', 'White': 'સફેદ',
      'Rangoli': 'રંગોળી',
      'Dots': 'ટપકાં', 'Petals': 'પાંખડી', 'Diamonds': 'હીરા', 'Rings': 'કડાં',

      // Making Chai: the things and the recipes
      'Tea leaves': 'ચાની પત્તી', 'Milk': 'દૂધ', 'Sugar': 'ખાંડ', 'Cups': 'કપ',
      'Ginger': 'આદુ', 'Elaichi': 'એલચી', 'Rice': 'ચોખા', 'Dal': 'દાળ',
      'Haldi': 'હળદર', 'Ghee': 'ઘી',
      'Chai': 'ચા', 'Nimbu Pani': 'લીંબુનું શરબત', 'Khichdi': 'ખીચડી', 'Masala Chai': 'મસાલા ચા',
      'Sharbat': 'ગુલાબ શરબત', 'Sweet Lassi': 'મીઠી લસ્સી', 'Buttermilk': 'છાશ', 'Filter Coffee': 'ફિલ્ટર કૉફી', 'Sheer Khurma': 'શીર ખુરમા',
      'Curd': 'દહીં', 'Cumin': 'જીરું', 'Coffee': 'કૉફી', 'Syrup': 'શરબતની બોટલ', 'Vermicelli': 'સેવૈયાં', 'Dates': 'ખજૂર',
    },

    // Word search topics: everyday words from a Gujarati home. A square holds one akshara
    // (ભ|ત્રી|જો), so short words such as કેરી or હોળી (2 squares) cannot be used.
    themes: [
      { name: 'ફળ', icon: '🥭', words: ['સફરજન', 'સંતરું', 'પપૈયું', 'નાળિયેર', 'તરબૂચ', 'દાડમ', 'જામફળ', 'ખજૂર',
        'અનાનસ', 'શક્કરટેટી', 'સીતાફળ', 'મોસંબી', 'અંજીર', 'આમળાં'] },
      { name: 'ખાવાનું', icon: '🍛', words: ['ઢોકળાં', 'થેપલાં', 'ખીચડી', 'રોટલી', 'ભાખરી', 'ઊંધિયું', 'હાંડવો', 'ફાફડા',
        'જલેબી', 'શ્રીખંડ', 'અથાણું', 'પાપડ', 'ખમણ', 'ચટણી', 'દાળભાત', 'ભજિયાં'] },
      { name: 'પરિવાર', icon: '👪', words: ['કુટુંબ', 'દાદાજી', 'દાદીમા', 'નાનાજી', 'નાનીમા', 'બહેન', 'દીકરો', 'દીકરી',
        'ભત્રીજો', 'ભાણેજ', 'જમાઈ', 'ફઈબા', 'મોટાભાઈ', 'મહેમાન', 'પિયર'] },
      { name: 'ઘર', icon: '🏠', words: ['દરવાજો', 'ઓરડો', 'પલંગ', 'ઓશીકું', 'ખુરશી', 'ચાદર', 'આંગણું', 'રસોડું',
        'વાસણ', 'દીવાલ', 'કબાટ', 'હીંચકો', 'ઓટલો', 'અરીસો', 'સાવરણી', 'અગાસી'] },
      { name: 'પ્રાણીઓ', icon: '🐘', words: ['વાંદરો', 'બકરી', 'સસલું', 'હરણ', 'કાચબો', 'ખિસકોલી', 'મગર', 'દેડકો',
        'વાછરડું', 'બિલાડી', 'કૂતરો', 'ઉંદર', 'બળદ', 'શિયાળ', 'કાંચિડો'] },
      { name: 'પંખીઓ', icon: '🦜', words: ['કબૂતર', 'ચકલી', 'કોયલ', 'બુલબુલ', 'બગલો', 'બતક', 'સારસ', 'મરઘો',
        'મરઘી', 'પોપટ', 'કાગડો', 'ગરુડ', 'તેતર', 'લક્કડખોદ', 'સુગરી'] },
      { name: 'તહેવાર', icon: '🎆', words: ['દિવાળી', 'નવરાત્રી', 'ઉત્તરાયણ', 'ધુળેટી', 'જન્માષ્ટમી', 'દશેરા', 'રક્ષાબંધન',
        'ભાઈબીજ', 'ધનતેરસ', 'ગરબા', 'દાંડિયા', 'રંગોળી', 'પતંગ', 'ફટાકડા', 'આરતી', 'તોરણ'] },
      { name: 'રંગ', icon: '🎨', words: ['ગુલાબી', 'જાંબલી', 'નારંગી', 'કેસરી', 'સફેદ', 'આસમાની', 'સોનેરી', 'રૂપેરી',
        'વાદળી', 'રાખોડી', 'કથ્થઈ', 'બદામી', 'પોપટી', 'રંગબેરંગી'] },
      { name: 'શરીર', icon: '🖐️', words: ['આંગળી', 'ઘૂંટણ', 'કપાળ', 'ગરદન', 'હથેળી', 'અંગૂઠો', 'પાંપણ', 'ભમર',
        'કમર', 'ચહેરો', 'બાવડું', 'ચોટલો', 'હૃદય'] },
      { name: 'કપડાં', icon: '👗', words: ['ચણિયાચોળી', 'કુરતો', 'પાયજામો', 'દુપટ્ટો', 'સ્વેટર', 'ચંપલ', 'રૂમાલ', 'ખમીસ',
        'સલવાર', 'પાઘડી', 'મફલર', 'ધોતિયું', 'ઓઢણી', 'બ્લાઉઝ', 'કેડિયું', 'ઘાઘરો'] },
      { name: 'મોસમ', icon: '☀️', words: ['વરસાદ', 'વાદળ', 'વીજળી', 'ગરમી', 'શિયાળો', 'ઉનાળો', 'ચોમાસું', 'ધુમ્મસ',
        'વાવાઝોડું', 'મેઘધનુષ', 'આકાશ', 'સૂરજ', 'તડકો', 'પવન', 'ઝાકળ', 'વસંત'] }
    ],

    // The sargam, written as Gujarati musicians write it (short ગ, મ, પ, ધ, as in Hindi)
    notes: { S: 'સા', R: 'રે', G: 'ગ', M: 'મ', P: 'પ', D: 'ધ', N: 'નિ' },

    // The songs' syllables as they are sung, keyed by the Hindi syllable in js/harmonium.js
    lyrics: {
      // Happy Birthday (English sounds)
      'है': 'હે', 'प्पी': 'પ્પી', 'बर्थ': 'બર્થ', 'डे': 'ડે', 'टू': 'ટુ', 'यू': 'યુ',
      'डियर': 'ડિયર', 'फ्रेंड': 'ફ્રેન્ડ',
      // Om Jai Jagdish Hare
      'ॐ': 'ૐ', 'जय': 'જય', 'ज': 'જ', 'ग': 'ગ', 'दी': 'દી', 'श': 'શ', 'ह': 'હ', 'रे': 'રે',
      'स्वा': 'સ્વા', 'मी': 'મી', 'भ': 'ભ', 'क्त': 'ક્ત', 'नों': 'નોં', 'के': 'કે', 'सं': 'સં',
      'कट': 'કટ', 'क्षण': 'ક્ષણ', 'में': 'મેં', 'दूर': 'દૂર', 'क': 'ક',
      // Raghupati Raghav
      'र': 'ર', 'घु': 'ઘુ', 'प': 'પ', 'ति': 'તિ', 'रा': 'રા', 'घ': 'ઘ', 'व': 'વ', 'जा': 'જા',
      'राम': 'રામ', 'त': 'ત', 'पा': 'પા', 'न': 'ન', 'सी': 'સી', 'ता': 'તા', 'म': 'મ', 'म्': 'મ્',
      'भज': 'ભજ', 'प्या': 'પ્યા', 'तू': 'તૂ'
    }
  });
})(window.SG);
