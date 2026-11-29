// Tile Match: its levels, in the order they are played (see js/levels.js). Drafted by
// tests/make-tilematch-levels.mjs; edit freely, then run tests/check-levels.mjs.
//
// Each level is [how many alike, the pictures]: 2 for pairs, 3 for threes of a kind; and the
// pictures by their English names in the language's picture set (js/tilematch.js: INDIAN, or
// CLASSIC for en). Where they lie comes from the level's number, so a level looks the
// same every time on a screen of that size (a screen too small for them all gets the first few).
(function (SG) {
  'use strict';

  function levels(list) {
    return list.map(function (level, i) {
      return { group: level[0], pictures: level[1].split(', '), seed: i + 1 };
    });
  }

  // Everyday sights for an Indian player
  const INDIAN = [
    // From level 1: three pairs
    [2, 'Mango, Banana, Coconut'], // 1
    [2, 'Chilli, Lemon, Cup of tea'], // 2
    [2, 'Elephant, Tiger, Peacock'], // 3
    [2, 'Parrot, Cow, Monkey'], // 4

    // From level 5: four pairs
    [2, 'Camel, Fish, Butterfly, Tree'], // 5
    [2, 'Train, Bicycle, Auto rickshaw, Cricket bat'], // 6
    [2, 'Kite, Drum, House, Star'], // 7
    [2, 'Sunflower, Umbrella, Clock, Lamp'], // 8

    // From level 9: six pairs
    [2, 'Lotus, Clock, Mango, Banana, Coconut, Chilli'], // 9
    [2, 'Cup of tea, Elephant, Tiger, Peacock, Cow, Monkey'], // 10
    [2, 'Camel, Fish, Butterfly, Tree, Train, Bicycle'], // 11
    [2, 'Auto rickshaw, Cricket bat, Drum, House, Star, Umbrella'], // 12
    [2, 'Sunflower, Lemon, Parrot, Kite, Drum, House'], // 13
    [2, 'Lamp, Mango, Banana, Coconut, Chilli, Cup of tea'], // 14

    // From level 15: eight pairs
    [2, 'Lotus, Elephant, Tiger, Peacock, Cow, Monkey, Camel, Fish'], // 15
    [2, 'Butterfly, Tree, Train, Bicycle, Auto rickshaw, Cricket bat, Kite, Star'], // 16
    [2, 'Lotus, Sunflower, Umbrella, Clock, Lemon, Parrot, Lamp, Drum'], // 17
    [2, 'Banana, Coconut, Chilli, Lemon, Cup of tea, Elephant, Tiger, Peacock'], // 18
    [2, 'Parrot, Cow, Monkey, Camel, Fish, Butterfly, Tree, Train'], // 19
    [2, 'Bicycle, Auto rickshaw, Cricket bat, Kite, House, Star, Umbrella, Clock'], // 20

    // From level 21: ten pairs
    [2, 'Sunflower, Mango, Lamp, Lotus, Umbrella, Clock, Banana, Coconut, Chilli, Cup of tea'], // 21
    [2, 'Elephant, Tiger, Peacock, Cow, Monkey, Camel, Fish, Butterfly, Tree, Train'], // 22
    [2, 'Bicycle, Auto rickshaw, Cricket bat, Kite, Drum, House, Star, Mango, Parrot, Train'], // 23
    [2, 'Sunflower, Lemon, Lamp, Lotus, Umbrella, Clock, Banana, Coconut, Chilli, Cup of tea'], // 24
    [2, 'Tiger, Peacock, Cow, Monkey, Camel, Fish, Butterfly, Tree, Bicycle, Auto rickshaw'], // 25
    [2, 'Cricket bat, Kite, Lamp, Drum, House, Star, Mango, Elephant, Parrot, Bicycle'], // 26

    // From level 27: twelve pairs
    [2, 'Lemon, Lotus, Sunflower, Umbrella, Clock, Banana, Coconut, Chilli, Cup of tea, Elephant, Tiger, Peacock'], // 27
    [2, 'Cow, Monkey, Camel, Fish, Butterfly, Tree, Train, Auto rickshaw, Cricket bat, Kite, Lamp, Drum'], // 28
    [2, 'Lotus, House, Star, Mango, Parrot, Drum, Umbrella, Clock, Banana, Coconut, Chilli, Cup of tea'], // 29
    [2, 'Sunflower, Lemon, Elephant, Tiger, Peacock, Cow, Monkey, Camel, Fish, Butterfly, Tree, Train'], // 30

    // From level 31: threes of a kind instead of pairs, four of them
    [3, 'Bicycle, Auto rickshaw, Cricket bat, House'], // 31
    [3, 'Lamp, Star, Mango, Parrot'], // 32
    [3, 'Sunflower, Lemon, Kite, Umbrella'], // 33
    [3, 'Lotus, Mango, Banana, Coconut'], // 34

    // From level 35: six threes
    [3, 'Lemon, Cup of tea, Elephant, Tiger, Peacock, Cow'], // 35
    [3, 'Monkey, Camel, Fish, Butterfly, Tree, Train'], // 36
    [3, 'Bicycle, Auto rickshaw, Cricket bat, Drum, House, Star'], // 37

    // From level 38: eight threes
    [3, 'Lotus, Sunflower, Clock, Chilli, Parrot, Kite, Drum, House'], // 38
    [3, 'Lamp, Banana, Coconut, Chilli, Lemon, Cup of tea, Elephant, Tiger'], // 39
    [3, 'Parrot, Cow, Monkey, Camel, Fish, Butterfly, Tree, Train'] // 40
  ];

  const CLASSIC = [
    // From level 1: three pairs
    [2, 'Apple, Banana, Grapes'], // 1
    [2, 'Sunflower, Fish, Butterfly'], // 2
    [2, 'Elephant, Star, Umbrella'], // 3
    [2, 'Car, House, Clock'], // 4

    // From level 5: four pairs
    [2, 'Tree, Football, Gift, Rainbow'], // 5
    [2, 'Cup of tea, Cat, Aeroplane, Turtle'], // 6
    [2, 'Apple, Banana, Grapes, Sunflower'], // 7
    [2, 'Fish, Butterfly, Elephant, Star'], // 8

    // From level 9: six pairs
    [2, 'Umbrella, Car, House, Clock, Tree, Football'], // 9
    [2, 'Gift, Turtle, Rainbow, Cup of tea, Cat, Aeroplane'], // 10
    [2, 'Apple, Banana, Grapes, Sunflower, Fish, Butterfly'], // 11
    [2, 'Elephant, Star, Umbrella, Car, House, Clock'], // 12
    [2, 'Tree, Football, Gift, Rainbow, Cup of tea, Cat'], // 13
    [2, 'Aeroplane, Turtle, Cat, Apple, Banana, Grapes'], // 14

    // From level 15: eight pairs
    [2, 'Fish, Butterfly, Elephant, Star, Umbrella, Car, House, Clock'], // 15
    [2, 'Tree, Football, Gift, Rainbow, Cup of tea, Aeroplane, Sunflower, Cat'], // 16
    [2, 'Turtle, Apple, Banana, Grapes, Sunflower, Fish, Butterfly, Elephant'], // 17
    [2, 'Umbrella, Car, House, Clock, Tree, Football, Gift, Rainbow'], // 18
    [2, 'Cup of tea, Aeroplane, Star, Turtle, Rainbow, Cat, Apple, Banana'], // 19
    [2, 'Fish, Butterfly, Elephant, Star, Umbrella, Car, House, Clock'], // 20

    // From level 21: ten pairs
    [2, 'Tree, Football, Gift, Cup of tea, Aeroplane, Grapes, Sunflower, Rainbow, Cat, Apple'], // 21
    [2, 'Turtle, Grapes, Sunflower, Fish, Butterfly, Elephant, Umbrella, Car, House, Clock'], // 22
    [2, 'Tree, Football, Gift, Cup of tea, Aeroplane, Banana, Star, Rainbow, Cat, Apple'], // 23
    [2, 'Turtle, Grapes, Sunflower, Fish, Butterfly, Elephant, Umbrella, Car, House, Clock'], // 24
    [2, 'Tree, Football, Gift, Cup of tea, Aeroplane, Banana, Star, Rainbow, Cat, Apple'], // 25
    [2, 'Turtle, Grapes, Sunflower, Fish, Butterfly, Elephant, Umbrella, Car, House, Clock'], // 26

    // From level 27: twelve pairs
    [2, 'Tree, Football, Gift, Cup of tea, Aeroplane, Banana, Star, Rainbow, Cat, Apple, Grapes, Fish'], // 27
    [2, 'Turtle, Butterfly, Elephant, Star, Umbrella, Car, House, Clock, Football, Gift, Cup of tea, Aeroplane'], // 28
    [2, 'Banana, Sunflower, Tree, Rainbow, Cup of tea, Cat, Aeroplane, Apple, Grapes, Fish, Butterfly, Elephant'], // 29
    [2, 'Turtle, Umbrella, Car, House, Clock, Football, Gift, Banana, Sunflower, Rainbow, Cup of tea, Cat'], // 30

    // From level 31: threes of a kind instead of pairs, four of them
    [3, 'Star, Tree, Apple, Banana'], // 31
    [3, 'Turtle, Fish, Butterfly, Elephant'], // 32
    [3, 'Umbrella, Car, House, Clock'], // 33
    [3, 'Tree, Football, Gift, Aeroplane'], // 34

    // From level 35: six threes
    [3, 'Grapes, Sunflower, Turtle, Rainbow, Cup of tea, Cat'], // 35
    [3, 'Star, Grapes, Fish, Butterfly, Elephant, Umbrella'], // 36
    [3, 'Car, House, Clock, Tree, Football, Gift'], // 37

    // From level 38: eight threes
    [3, 'Turtle, Aeroplane, Apple, Banana, Sunflower, Gift, Rainbow, Cup of tea'], // 38
    [3, 'Star, Grapes, Fish, Butterfly, Elephant, Umbrella, Car, House'], // 39
    [3, 'Clock, Tree, Football, Cat, Aeroplane, Apple, Banana, Sunflower'] // 40
  ];

  const classic = levels(CLASSIC);
  SG.addLevels('tilematch', { all: levels(INDIAN), en: classic });
})(window.SG);
