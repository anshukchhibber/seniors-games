// Sort into Baskets: its levels, in the order they are played (see js/levels.js).
// Drafted by tests/make-sorting-levels.mjs; edit freely, then run tests/check-levels.mjs.
//
// Each level is [the baskets, the pictures]:
//   the baskets  - by their keys in GROUPS in js/sorting.js (land, water, hot, cold, fruit, veg,
//                  sweet, kitchen, puja, clothes, sky)
//   the pictures - by their English names, in the order they come onto the table (four at a time).
//                  Every language's own file has its names for them.
// A picture must belong in exactly one of its level's baskets: tests/check-levels.mjs checks that,
// and that everything named exists. To see every level as a player would, in any language, run
//     node tests/level-sheet.mjs sorting hi
//
// The levels grow slowly: more pictures, then two baskets that take a little thought (fruit or
// vegetables), then three baskets. Every language plays the same levels, except Urdu and Punjabi,
// which play the same steps without a Puja basket (Urdu homes are mostly Muslim; Punjabi is
// written in Sikh and Hindu homes alike).
(function (SG) {
  'use strict';

  function levels(list) {
    return list.map(function (level) {
      return { baskets: level[0].split(' '), things: level[1].split(', ') };
    });
  }

  const ALL = [
    // From level 1: two baskets that are easy to tell apart, 4 pictures
    ['land water', 'Elephant, Whale, Monkey, Dolphin'], // 1
    ['hot cold', 'Ice cream, Sun, Cup of tea, Ice'], // 2
    ['clothes fruit', 'Banana, Shoe, Grapes, Dress'], // 3
    ['land sky', 'Eagle, Tiger, Camel, Butterfly'], // 4

    // From level 5: 6 pictures
    ['land water', 'Dog, Prawn, Horse, Octopus, Goat, Shark'], // 5
    ['hot cold', 'Hot soup, Snowy mountain, Candle, Ice gola, Hot curry, Snowman'], // 6
    ['clothes fruit', 'Orange, Scarf, Socks, Watermelon, Hat, Mango'], // 7
    ['land sky', 'Owl, Monkey, Elephant, Parrot, Bee, Tiger'], // 8
    ['land water', 'Camel, Shark, Dog, Horse, Whale, Dolphin'], // 9
    ['hot cold', 'Ice, Cup of tea, Cold drink, Sun, Hot soup, Ice cream'], // 10

    // From level 11: 8 pictures
    ['land water', 'Prawn, Tiger, Whale, Octopus, Goat, Monkey, Dolphin, Elephant'], // 11
    ['hot cold', 'Cold drink, Sun, Candle, Ice gola, Snowman, Hot curry, Cup of tea, Snowy mountain'], // 12
    ['clothes fruit', 'Dress, Coconut, Gloves, Pear, Coat, Lemon, Pineapple, Sari'], // 13
    ['land sky', 'Camel, Butterfly, Dog, Parrot, Aeroplane, Horse, Goat, Eagle'], // 14
    ['land water', 'Octopus, Elephant, Shark, Camel, Prawn, Dolphin, Monkey, Tiger'], // 15
    ['hot cold', 'Cup of tea, Ice gola, Candle, Hot curry, Snowman, Hot soup, Ice cream, Ice'], // 16

    // From level 17: two baskets that take a little thought, 6 pictures
    ['fruit veg', 'Orange, Corn, Grapes, Brinjal, Potato, Watermelon'], // 17
    ['kitchen puja', 'Knife, Folded hands, Salt, Flower, Spoon, Coconut'], // 18
    ['water sky', 'Prawn, Bee, Owl, Octopus, Dolphin, Aeroplane'], // 19
    ['clothes kitchen', 'Knife, Scarf, Cup, Bowl, Shoe, Socks'], // 20
    ['fruit sweet', 'Watermelon, Chocolate, Mango, Honey, Pineapple, Toffee'], // 21
    ['fruit veg', 'Coconut, Cucumber, Tomato, Banana, Chilli, Grapes'], // 22

    // From level 23: 8 pictures
    ['kitchen puja', 'Knife, Flower, Marigold, Cup, Diya, Spoon, Salt, Temple'], // 23
    ['water sky', 'Crab, Eagle, Prawn, Bee, Whale, Parrot, Butterfly, Shark'], // 24
    ['clothes kitchen', 'Cup, Sari, Plate, Gloves, Hat, Knife, Coat, Spoon'], // 25
    ['fruit sweet', 'Toffee, Orange, Watermelon, Ice cream, Grapes, Biscuit, Banana, Doughnut'], // 26
    ['fruit veg', 'Pear, Garlic, Onion, Coconut, Banana, Cauliflower, Potato, Grapes'], // 27
    ['kitchen puja', 'Folded hands, Salt, Coconut, Spoon, Cup, Diya, Knife, Marigold'], // 28

    // From level 29: 10 pictures
    ['fruit veg', 'Orange, Cucumber, Pear, Watermelon, Brinjal, Pineapple, Corn, Chilli, Mango, Tomato'], // 29
    ['water sky', 'Crab, Eagle, Octopus, Parrot, Owl, Whale, Aeroplane, Butterfly, Shark, Dolphin'], // 30
    ['clothes kitchen', 'Socks, Spoon, Salt, Scarf, Knife, Bowl, Shoe, Plate, Dress, Hat'], // 31
    ['fruit sweet', 'Lemon, Doughnut, Mango, Pineapple, Honey, Pear, Ice cream, Chocolate, Coconut, Biscuit'], // 32
    ['fruit veg', 'Garlic, Coconut, Potato, Pear, Onion, Mango, Brinjal, Cauliflower, Banana, Pineapple'], // 33
    ['water sky', 'Prawn, Bee, Octopus, Aeroplane, Owl, Whale, Eagle, Dolphin, Butterfly, Crab'], // 34

    // From level 35: three baskets, 6 pictures
    ['kitchen clothes fruit', 'Cup, Gloves, Pear, Spoon, Pineapple, Coat'], // 35
    ['land water sky', 'Parrot, Octopus, Dog, Prawn, Horse, Bee'], // 36
    ['kitchen clothes fruit', 'Dress, Lemon, Sari, Salt, Coconut, Plate'], // 37

    // From level 38: 9 pictures
    ['land water sky', 'Owl, Dolphin, Butterfly, Whale, Shark, Monkey, Elephant, Aeroplane, Goat'], // 38
    ['kitchen clothes fruit', 'Cup, Banana, Scarf, Knife, Grapes, Shoe, Orange, Socks, Bowl'], // 39
    ['land water sky', 'Dog, Parrot, Tiger, Octopus, Bee, Eagle, Prawn, Dolphin, Camel'], // 40

    // From level 41: three baskets, some that take thought, 9 pictures
    ['fruit veg sweet', 'Banana, Toffee, Tomato, Honey, Cucumber, Corn, Grapes, Orange, Chocolate'], // 41
    ['land water sky', 'Goat, Aeroplane, Shark, Prawn, Horse, Butterfly, Owl, Whale, Elephant'], // 42
    ['kitchen puja clothes', 'Cup, Hat, Temple, Gloves, Spoon, Coat, Flower, Knife, Folded hands'], // 43
    ['kitchen clothes fruit', 'Lemon, Bowl, Sari, Knife, Pear, Cup, Dress, Shoe, Coconut'], // 44
    ['fruit veg sweet', 'Ice cream, Cauliflower, Chilli, Biscuit, Banana, Onion, Coconut, Pear, Doughnut'], // 45

    // From level 46: 12 pictures
    ['land water sky', 'Camel, Eagle, Tiger, Monkey, Owl, Dolphin, Bee, Dog, Octopus, Whale, Parrot, Shark'], // 46
    ['kitchen puja clothes', 'Temple, Gloves, Diya, Salt, Scarf, Marigold, Socks, Hat, Cup, Spoon, Coconut, Knife'], // 47
    ['kitchen clothes fruit', 'Knife, Mango, Plate, Shoe, Coat, Watermelon, Cup, Spoon, Sari, Pineapple, Pear, Dress'], // 48
    ['fruit veg sweet', 'Banana, Brinjal, Garlic, Pineapple, Honey, Potato, Toffee, Corn, Pear, Coconut, Biscuit, Chocolate'], // 49
    ['land water sky', 'Octopus, Horse, Aeroplane, Dolphin, Eagle, Goat, Elephant, Butterfly, Whale, Monkey, Prawn, Parrot'] // 50
  ];

  // Without a Puja basket: the same steps, with other baskets in its place
  const NO_PUJA = [
    // From level 1: two baskets that are easy to tell apart, 4 pictures
    ['land water', 'Elephant, Whale, Monkey, Dolphin'], // 1
    ['hot cold', 'Ice cream, Cup of tea, Ice, Sun'], // 2
    ['clothes fruit', 'Grapes, Dress, Shoe, Banana'], // 3
    ['land sky', 'Butterfly, Tiger, Eagle, Camel'], // 4

    // From level 5: 6 pictures
    ['land water', 'Shark, Goat, Octopus, Prawn, Horse, Dog'], // 5
    ['hot cold', 'Ice gola, Hot soup, Candle, Snowy mountain, Hot curry, Snowman'], // 6
    ['clothes fruit', 'Hat, Orange, Watermelon, Socks, Scarf, Mango'], // 7
    ['land sky', 'Elephant, Owl, Monkey, Bee, Tiger, Parrot'], // 8
    ['land water', 'Dolphin, Horse, Dog, Whale, Camel, Shark'], // 9
    ['hot cold', 'Sun, Cold drink, Cup of tea, Ice, Ice cream, Hot soup'], // 10

    // From level 11: 8 pictures
    ['land water', 'Monkey, Prawn, Octopus, Tiger, Elephant, Whale, Goat, Dolphin'], // 11
    ['hot cold', 'Cold drink, Candle, Snowy mountain, Hot curry, Ice gola, Cup of tea, Snowman, Sun'], // 12
    ['clothes fruit', 'Sari, Coconut, Coat, Pear, Pineapple, Gloves, Dress, Lemon'], // 13
    ['land sky', 'Eagle, Camel, Goat, Butterfly, Horse, Aeroplane, Parrot, Dog'], // 14
    ['land water', 'Elephant, Shark, Prawn, Camel, Dolphin, Monkey, Tiger, Octopus'], // 15
    ['hot cold', 'Cup of tea, Ice gola, Candle, Snowman, Ice cream, Hot soup, Hot curry, Ice'], // 16

    // From level 17: two baskets that take a little thought, 6 pictures
    ['fruit veg', 'Grapes, Brinjal, Corn, Orange, Potato, Watermelon'], // 17
    ['water sky', 'Prawn, Bee, Octopus, Dolphin, Owl, Aeroplane'], // 18
    ['clothes kitchen', 'Spoon, Socks, Scarf, Salt, Plate, Shoe'], // 19
    ['fruit sweet', 'Toffee, Pineapple, Honey, Chocolate, Mango, Watermelon'], // 20
    ['fruit veg', 'Cucumber, Grapes, Chilli, Banana, Tomato, Coconut'], // 21
    ['water sky', 'Crab, Butterfly, Whale, Eagle, Parrot, Shark'], // 22

    // From level 23: 8 pictures
    ['fruit veg', 'Cauliflower, Orange, Mango, Garlic, Potato, Watermelon, Onion, Pineapple'], // 23
    ['water sky', 'Prawn, Owl, Crab, Octopus, Butterfly, Dolphin, Bee, Aeroplane'], // 24
    ['clothes kitchen', 'Spoon, Sari, Cup, Hat, Bowl, Gloves, Knife, Coat'], // 25
    ['fruit sweet', 'Pineapple, Toffee, Mango, Ice cream, Biscuit, Coconut, Pear, Doughnut'], // 26
    ['fruit veg', 'Mango, Cucumber, Tomato, Watermelon, Brinjal, Orange, Pineapple, Corn'], // 27
    ['water sky', 'Eagle, Octopus, Owl, Prawn, Bee, Shark, Parrot, Whale'], // 28

    // From level 29: 10 pictures
    ['fruit veg', 'Banana, Potato, Cauliflower, Coconut, Pear, Chilli, Grapes, Orange, Garlic, Onion'], // 29
    ['water sky', 'Dolphin, Eagle, Bee, Crab, Aeroplane, Whale, Shark, Butterfly, Parrot, Prawn'], // 30
    ['clothes kitchen', 'Plate, Hat, Cup, Shoe, Bowl, Salt, Dress, Socks, Knife, Scarf'], // 31
    ['fruit sweet', 'Orange, Chocolate, Lemon, Honey, Biscuit, Watermelon, Ice cream, Banana, Doughnut, Grapes'], // 32
    ['fruit veg', 'Grapes, Brinjal, Banana, Mango, Cucumber, Corn, Orange, Chilli, Tomato, Watermelon'], // 33
    ['water sky', 'Aeroplane, Octopus, Shark, Butterfly, Whale, Dolphin, Eagle, Parrot, Crab, Owl'], // 34

    // From level 35: three baskets, 6 pictures
    ['kitchen clothes fruit', 'Spoon, Grapes, Plate, Banana, Gloves, Coat'], // 35
    ['land water sky', 'Dolphin, Horse, Dog, Bee, Whale, Owl'], // 36
    ['kitchen clothes fruit', 'Salt, Watermelon, Orange, Dress, Bowl, Sari'], // 37

    // From level 38: 9 pictures
    ['land water sky', 'Monkey, Shark, Octopus, Aeroplane, Butterfly, Elephant, Prawn, Eagle, Goat'], // 38
    ['kitchen clothes fruit', 'Spoon, Mango, Pear, Socks, Cup, Scarf, Pineapple, Knife, Shoe'], // 39
    ['land water sky', 'Tiger, Parrot, Whale, Owl, Shark, Camel, Bee, Dog, Dolphin'], // 40

    // From level 41: three baskets, some that take thought, 9 pictures
    ['fruit veg sweet', 'Garlic, Toffee, Honey, Pineapple, Mango, Onion, Pear, Chocolate, Cauliflower'], // 41
    ['land water sky', 'Aeroplane, Octopus, Elephant, Eagle, Goat, Horse, Prawn, Dolphin, Butterfly'], // 42
    ['kitchen clothes fruit', 'Orange, Coat, Grapes, Hat, Salt, Plate, Watermelon, Gloves, Bowl'], // 43
    ['fruit veg sweet', 'Ice cream, Watermelon, Brinjal, Potato, Orange, Corn, Mango, Doughnut, Biscuit'], // 44
    ['land water sky', 'Whale, Camel, Bee, Prawn, Tiger, Shark, Monkey, Parrot, Owl'], // 45

    // From level 46: 12 pictures
    ['fruit veg sweet', 'Pineapple, Chocolate, Pear, Cauliflower, Toffee, Tomato, Chilli, Biscuit, Coconut, Banana, Cucumber, Honey'], // 46
    ['land water sky', 'Butterfly, Whale, Parrot, Dog, Horse, Eagle, Elephant, Dolphin, Octopus, Goat, Aeroplane, Shark'], // 47
    ['kitchen clothes fruit', 'Knife, Pineapple, Watermelon, Cup, Spoon, Dress, Orange, Shoe, Plate, Mango, Scarf, Sari'], // 48
    ['fruit veg sweet', 'Garlic, Ice cream, Doughnut, Potato, Banana, Pineapple, Onion, Brinjal, Coconut, Pear, Toffee, Chocolate'], // 49
    ['land water sky', 'Owl, Whale, Butterfly, Dolphin, Monkey, Dog, Aeroplane, Prawn, Camel, Tiger, Octopus, Bee'] // 50
  ];

  const noPuja = levels(NO_PUJA);
  SG.addLevels('sorting', { all: levels(ALL), ur: noPuja, pa: noPuja });
})(window.SG);
