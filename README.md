# Sunny Games

Calm, clear games for seniors, in **nine languages** - English, हिंदी (Hindi), ਪੰਜਾਬੀ (Punjabi),
தமிழ் (Tamil), اردو (Urdu), বাংলা (Bengali), मराठी (Marathi), ગુજરાતી (Gujarati) and తెలుగు (Telugu).
No ads, no popups, no timers, no accounts, and no internet needed once it has been opened.

There are no levels to choose. Every game starts easy and grows a little with each round: a few
more words, pictures, kites or diyas, a longer pattern, the next song or recipe.

**Levels and help.** All ten games are played as written-down levels
(`js/levels/`): Sort into Baskets and Word Search (50 each), Tile Match, Repeat the Pattern and
Diya Trail (40 each), Number Hunt (30), Rangoli Mirror's floors (12), and the Colouring Book's
pictures, Making Chai's recipes and the Harmonium's songs (each language its own). They are the same for everyone in a language, so each can be
checked by someone from that culture before anyone plays it. The player still chooses nothing: the
game opens at the level the tablet has got to. The first levels are small enough for anyone, and the
first time something new appears it comes with the help already showing. When someone is stuck,
help comes by itself, a step at a time (`js/help.js`): a soft glow where to look, then the very
thing outlined, then the drawn hand. (The Colouring Book and Rangoli Mirror, where pausing is part
of the pleasure and nothing is wrong, give only a gentle glow on the chosen colour after a minute
with nothing done.) A level done with little help leads to the next; otherwise it
is played again, and after two hard ones the game quietly steps back one. The family can move a
game a step easier or harder from **Settings → Levels**. The approach, and what each game does, are
in `docs/levels-plan.md`; the research behind it in `docs/research/levels-research-2026-11.md`.

| Game | Its colour | What it is good for |
| --- | --- | --- |
| **Word Search** | amber | Find hidden everyday words (fruit, food, family, festivals...), shown with a picture of the topic. 50 levels in each language: from 3 short words across in a 5 x 5 grid, to 8 words in 10 x 10 (down from level 7, slanting only from level 35, never backwards). Vocabulary and scanning; sliding along a word practises a controlled drag. |
| **Tile Match** | teal | Every picture shows. Tap the ones that are the same; they tick and fade back. 40 levels: three pairs, up to twelve, then threes of a kind. Looking and matching, no memory strain. |
| **Number Hunt** | terracotta | Numbered kites scattered over a blue sky: tap them 1, 2, 3... 30 levels, from 5 kites to 30. Bengali, Marathi, Gujarati and Urdu show their own digits (the kite to find shows 1 2 3 too). Attention and visual search; the hand reaches all over the screen. |
| **Repeat the Pattern** | purple | Pads light up in turn, each showing its step number (1, 2, 3...); tap them back. A new pattern each time, one step longer. 40 levels: from a pattern of just one pad, slowly, to seven, quicker; six pads from level 23. A slip just means "watch again". |
| **Sort into Baskets** | green | Four pictures on the table. Tap one and then its basket, or slide it in: land / water, hot / cold, then fruit / vegetables, kitchen / puja, then three baskets, over 50 levels (Urdu has its own, without a Puja basket). A wrong basket shakes its head with a big cross and the picture comes back. |
| **Colouring Book** | rose | Choose a colour, tap part of a picture and the colour spreads out from your finger. The pictures come one after another, fewest parts first - a mango, a cup of chai, a kite, a fish, up to a mehndi hand and a peacock - with each home's own: a kolam in Tamil and Telugu, phulkari in Punjabi, an Eid lantern and a star pattern in Urdu. Finished pictures can go in a photo (see below). |
| **Harmonium** | wood brown | Big sargam keys with a warm reed sound that lasts as long as the key is held. First three sargam warm-ups (Sa Re Ga; up to Pa; the whole octave - their words are the notes' names, in the reader's script), then the songs, shortest first - Happy Birthday, Raghupati Raghav, Om Jai Jagdish Hare (in Urdu, the warm-ups and Happy Birthday: no Hindu devotional songs; no national anthem in any language): the words run along the top, the syllable being sung is lit, and a hand points at its key. "Listen" plays the line first; "Play Freely" any time. |
| **Rangoli Mirror** | blue | Choose a colour and a shape, tap the floor, and the mark is repeated all the way round, mirrored. At first only dots in four colours, going round four times; then petals, more colours, a flower, diamonds, rings, stars. Some later floors show a faint flower, kolam, star or alpana to follow, if one likes. A finished rangoli can go in a photo. |
| **Diya Trail** | night indigo | Slide a finger along a dotted path of light from one diya to the next; each catches fire as the light reaches it. 40 levels, from 3 diyas to 8; the paths get longer and twistier, so it takes a steadier finger (the catch round each dot never under 56px). Tapping the dots one by one also works. |
| **Making Chai** | cardamom | A kitchen with the pan on the stove, and everything that goes in it on a shelf below. Slide each thing into the pan in order - or just tap it - and watch it happen: the water pours in and the gas lights, the tea leaves colour it, the milk boils up, and the chai is poured into cups. Then each language's own everyday recipes, shortest first: rose sharbat, sweet lassi, spiced buttermilk (chhaas, majjiga, neer mor...), nimbu pani, khichdi, masala chai - with filter coffee in Tamil and Telugu, and sheer khurma in Urdu. Too early? It floats back with a little shake; after two tries, a hand points. |

**A photo with the masterpiece:** when a colouring or a rangoli is finished, "Photo with it" turns on
the tablet's front camera with the picture framed in the corner, counts 3-2-1, and shows the photo
with **Save** (the tablet's share sheet: to the photo gallery, or straight to the family). The
camera only ever turns on from that button, and turns off on leaving. The tablet asks permission
the first time.

The harmonium songs were checked against several published harmonium notations, but none give the
rhythm, so the note lengths are approximate. Raghupati Raghav's notations disagree in a few places
(which Ni is komal, and whether it starts with a low Pa): **have someone who sings it play it
through once** and adjust `SONGS` in `js/harmonium.js` by ear.

## How it flows

- **Home** is ten big tiles, one per game: a picture and a name, nothing else to read. The
  language sits below them - a button with its name, in its own script, that opens the page of every
  language - with a small **Settings** button (sound, playing hand). On a phone the tiles go two to a
  row and the page scrolls, with the language above them.
- **One tap plays.** A tile opens its game straight away, always at its easiest. There is nothing
  to choose first.
- **The very first time** a game is opened, a page shows its picture, three short lines on how to
  play, and one big **Start** button. After that it never appears again.
- **In a game** the top bar is always **Home** · the game's name · **How to play** (the first-time
  page again, with a Back button). The game waits underneath, just as it was; the tablet's Back
  button also goes back to it.
- **Finishing a round** shows what was done (the words, the pairs, the full baskets, the coloured
  picture, the cups of chai) in the game's colour, with a warm chord and a short burst of paper
  confetti; then one big **Next** button, and the next round is a little bigger. Nothing moves on
  until it is pressed. A round that needed a lot of help (three hints in Word Search, three "Show
  Me"s, three slips in Repeat the Pattern, the hand twice in Making Chai...) is followed by one just
  as big, never a smaller one. No scores to beat, no streaks.

The games are for enjoyment and extra practice. They are not therapy, and the app makes no
"brain training" claims (the evidence for those is weak).

## Languages

The first time it is opened, the app speaks the phone's or tablet's own language, if it is one of
its nine - nobody has to find a setting. The language button on the home page opens a page of every
language, each written in its own script (with its English name under it), so its readers can find
it whatever is showing; one tap switches the whole app. Each language is more than its words:

- **Its own letters in the word search.** A square holds one akshara (रिश्तेदार → रि · श्ते · दा · र;
  in Tamil, க் is a letter of its own), or one letter in Urdu - and the grid fills with that
  script's own letters (`js/scripts.js`). The game's picture on the home page is in them too,
  made from a word of its own topics, so its readers see at once that it is in their language.
  A letter too wide for its square (Tamil's ஞோ) is drawn a little smaller, never wider.
- **Its own topics and festivals.** Each language has its own word search topics: Lohri and
  Vaisakhi in Punjabi, Pongal in Tamil, Eid in Urdu, Durga Puja in Bengali, Ganeshotsav in
  Marathi, Navratri in Gujarati, Sankranti in Telugu...
- **Its own script everywhere**, in the same friendly typeface (Baloo 2 and its sister faces for
  each script), including the harmonium's sargam and the words of its songs.
- **Its own direction.** Urdu reads right to left, so the whole page is mirrored (Home top-right);
  its word search words run right to left too. The harmonium's keys still go low to high from the
  left, as on a real one.
- **Pictures from home.** Tile Match shows pictures familiar to an Indian player (mango, peacock,
  auto rickshaw, kite, cricket bat...) in every Indian language.

The words were written for this app and **have not yet been checked by native speakers** -
each language file says, at its top, what most needs checking. Please have someone who reads it
look through a language before giving it to a player.

### Add a language

One language is one file. Copy `js/lang/pa.js` (or `ur.js` for a right-to-left language) to
`js/lang/<code>.js`, change the words, add a `<script>` tag for it in `index.html` (the Language page
lists them in that order) and the file to `FILES` in `sw.js`, then run
`node tests/check-languages.mjs <code>`, which lists everything still missing: phrases, the names
of the games' pictures, word search topics (and whether their words fit the grid), the harmonium's
notes and song syllables. A language written in a script the app does not know yet also needs an
entry in `js/scripts.js` (how a word is cut into squares, the letters that fill the grid) and its
font in `css/style.css`.

## Play

Double-click `index.html`. That's it — there is nothing to install or build.

To play on a tablet or a phone, put this folder on any static web host (GitHub Pages, Netlify, …)
and open the address. A tablet gives the biggest letters and tiles, but a phone held the ordinary
way (upright) is fully supported - nobody has to turn it or change a setting.

**Put it on the tablet's home screen** so it opens like an app, full screen, even without internet:
- iPad (Safari): the Share button → **Add to Home Screen**.
- Android (Chrome): the ⋮ menu → **Add to Home screen** (or **Install app**).

Once it has been opened online, it keeps working offline (`sw.js`). While online it always loads
the newest version, so there is nothing to bump when you change a file - but a **new** file must be
added to the `FILES` list in `sw.js` (the playtest checks this).

## Analytics (anonymous usage counts)

`js/analytics.js` sends anonymous counts to [Umami](https://umami.is): how many visits, and for each
visit a timeline - which screens, which games and how far each grew (`step1`, `step2`...), how
long, how many slips and hints, photos taken, settings changed. No cookies, no names, no consent
popup. The Settings page says so in one line.

- **Turn it on:** create a free account at cloud.umami.is, add the website
  `anshukchhibber.github.io`, and put its Website ID in `WEBSITE_ID` at the top of `js/analytics.js`.
  Empty = off.
- **Where to look:** Umami → *Sessions* (each visit, event by event), *Events* (totals, e.g. how
  often each game is finished), *Realtime*.
- It only runs on the live site: opened from the folder, on another machine, or in the playtest,
  nothing is sent (`ONLY=analytics` checks this).
- **Offline:** events wait on the tablet and are sent when it is back online; Umami shows them at
  the time they were sent.
- Events: `app-open` (language, installed or not, phone/tablet/computer), `first-time`,
  `game-start`, `game-finish` (seconds, misses, hints), `game-leave` (seconds, whether a game was
  under way), `photo` (taken / saved / no camera), `settings` (language, sound, hand).
  To count a new kind of slip or hint in a game, call `SG.track.count('miss')` or `('hint')`.

## Design rules (please keep these when adding games)

- **As few taps and words as possible before playing.** A game is one tap from home. Nothing
  on a home tile but its picture and name. The only first-time page has one button.
- **As few words as possible.** Instructions are two short lines; the status line says what
  happened in a few words ("Yes! 3 to go.", "Not in Sweets. Try another."). Anything that can be a
  picture is one.
- **Pictures first, words second** - for a player who reads little, or not in this language.
  Every action button has a picture as well as a word (▶ start / next, eye = watch,
  lightbulb = hint, ↶ undo, ✓ finished, ? how to play). The first-time page has a drawn hand that
  acts out the move. In Sort into Baskets each basket stands in its own scene (grass for land,
  waves for water, clouds for sky, sun for hot, snow for cold) and carries a picture label of
  something that goes in it; after a second try, a hand points at the right basket. In Number
  Hunt, the number to find is drawn exactly like the kite to tap: the same number, the same
  colour. In Making Chai the first line names what is being made (Chai, Nimbu Pani...).
- **Everything fits on one screen - a game never scrolls.** The app is a frame exactly the size of
  the screen, on any phone, tablet or computer, held either way. Pictures and tiles grow and shrink
  to the space; words keep their size. The home tiles arrange themselves to suit the screen's shape
  (5 x 2 on a tablet held sideways, 2 x 5 upright), and so does the kitchen's shelf.
  A name that is one long word (Tamil's உருளைக்கிழங்கு) is drawn a little smaller to stay inside its
  card or tile, never below 19px (`SG.fitWords`). If a page is
  still too tall, extras are taken away in a set order (tighter spacing, then a heading, then a
  third line of help...): `data-fit` on the page and `.fit-1`, `.fit-2`... in `css/style.css`,
  applied by `SG.fitSteps`. Games step down the same way (a smaller word grid, fewer numbers or
  tiles, two pictures on the table instead of four). All of it is decided when a page opens or the
  tablet is turned, never mid-game.
  - **The one page that scrolls is Home, on a phone.** Ten tiles big enough to see and press do
    not fit one small screen, so there the tiles go two to a row with the picture above the name,
    the language moves above them, and the page scrolls like any page on a phone (`fitScreen` in
    `js/app.js` decides: a tile must be at least 140 x 124px).
  - **Nothing may ever be out of reach.** On a screen too small even for the smallest version of a
    page (a very old phone, or one with everything enlarged), the page becomes a little taller
    than the screen and scrolls, rather than hide a button.
- **A phone is held upright, and its browser takes room.** Nobody should have to turn a phone or
  change a setting. A web page gets less height than the screen (about 360 x 560 on a small
  phone, 390 x 664 on a newer one, and only about 330px of height held sideways), so those are
  the sizes that count. On a phone the game gets the screen and everything round it closes up:
  Hint sits beside the status line, the kite to find shares a row with it, the colours go in two
  rows of six, the harmonium's pointing hand is smaller. Held sideways, the game takes one side
  at full height with its words and buttons beside it (`SG.sideBySide`). These rules are the
  `max-width: 480px` and `orientation: landscape and max-height: 560px` blocks in `css/style.css`.
  `ONLY=fit` in the playtest checks every page at thirteen screen sizes, and at 320 x 480.
- **Nothing pops up.** Every screen is a plain page. "Home" is always top-left (and always navy, the
  same landmark in every game), and "How to play" top-right. A game under way is never thrown away
  by opening How to play: Back returns to it.
  Long-press is tamed app-wide so the tablet's own popups (link previews, "Copy / Look Up")
  cannot appear either.
- **No time pressure, no failure.** Nothing counts down, and nothing is lost by waiting: a hint
  stays until its word is found, and mismatched tiles stay showing until the next tap. The only
  thing time does is bring help: after a quiet spell with no progress (never sooner than 2½ times
  the player's own pace), a cue appears, and it stays until progress. No lives, no "wrong!" sounds,
  no red.
- **One visual rule to learn:** a dark outline that looks *raised* can be pressed; flat colour or
  plain text is information. Each game has its own colour (`[data-game]` in `css/style.css`), but
  the rule is the same everywhere. Presses answer on touch-down by visibly going *down* (shape, not
  just colour) - important when feeling in the fingers is reduced. No hover effects.
- **Big and high-contrast.** Text ≥ 19px (on a phone the biggest word grid shrinks to 10 × 10 rather than
  shrink the letters), buttons ≥ 64px (on a phone ≥ 56px, the top bar 52px held sideways, and the
  colours of the Colouring Book and Rangoli about 48px so that the picture can be big), body text
  ≥ 7:1, every control edge and game state ≥ 3:1.
- **The status line says it in words** - what just happened and what to do next ("First letter: B.
  Now tap the last letter of the word.", "Clock and cat are not a pair. Tap any tile to carry on.").
  It always reserves two lines, so a longer message never pushes anything.
- **Forgiving hands.**
  - Word Search: slide along a word *or* tap its first then last letter. Selections snap to a
    straight line, work in either direction, and may be one letter out - along the word or to the
    side. A resting palm or second finger is ignored. The page cannot scroll or zoom mid-word.
  - Every in-game tap uses `SG.onTap`, which still counts when a trembling finger slides a few
    millimetres (browsers silently drop such taps). Accidental double-taps are ignored.
  - "Playing hand: Left / Right" puts the word list and Hint on that side, so nobody reaches
    across the grid. Games sit in the middle of the screen, not at the hard-to-reach top.
- **Nothing moves unless the player moved it.** The layout never shifts during a game (a card
  turning over, a picture leaving the table, a number being found - none of them moves anything
  else), and every animation is started by the player's own action. With "reduce motion" switched
  on in the tablet's settings, all of it - confetti included - is left out.
- **Colour is never the only signal.** Found words get an outlined band, a tick and a strike-through;
  matched tiles get a thick green edge and a solid ✓ badge; chosen settings are filled *and* ticked.
- **Never shrink, reduce instead.** When a screen is too small, a game uses fewer things at full
  size rather than more things made tiny: a smaller word grid with fewer words, fewer numbers or
  tiles, and two pictures on the sorting table instead of four. This is decided once, before a
  round starts.
- **Every script is typeset as itself.** Indian scripts and Urdu get no letter-spacing (it breaks
  the letters' joins and headlines), taller lines for vowel signs, and no strike-through on found
  words (it makes them unreadable): the `.script-tall` rules in `css/style.css`. Urdu mirrors the
  page. Newer emoji (auto rickshaw, kite, lamp, lotus) are left out on tablets that cannot draw them.
- **Pictures that can't be confused.** Look-alike tile pictures (star/sunflower, tree/turtle) are
  never dealt into the same game, and every picture is also named in the status line.
- **One friendly typeface for every language:** Baloo 2 and its sister faces for each script (SIL
  Open Font License, `fonts/OFL.txt`), bundled so it works offline; a tablet only downloads the
  one its language needs. Icons and game pictures are drawn (inline SVG), never font glyphs,
  so they look the same on every tablet.
- **Sounds only ever say "yes".** Each right answer plays the next note of a pentatonic scale (so
  it always makes a little tune); a finish plays a chord. A neutral tap is a soft blip.
- Works with keyboard and screen readers, and honours the "reduce motion" system setting.

## Make it yours

| To change…                        | Edit                                              |
| --------------------------------- | ------------------------------------------------- |
| Any wording, in any language      | `js/lang/<code>.js` (have a native speaker review it) |
| Add another language              | one file: see "Add a language" above              |
| Word Search topics and words      | `themes` in each language's file; English and Hindi in `js/words.js` (each topic has a picture; add family names, places, …) |
| How each game grows               | its levels in `js/levels/` (Word Search, in a language without written levels, uses `STEPS` at the top of `js/wordsearch.js`) |
| How many numbers in Number Hunt   | `js/levels/numbers.js`                            |
| A language's own digits           | `digits` in its file in `js/lang/` (shown with `SG.num`) |
| A game's colour                   | its `[data-game="..."]` line in `css/style.css` (keep the contrast notes above it) |
| The typeface                      | `@font-face` at the top of `css/style.css`, the files in `fonts/` and in `FILES` in `sw.js` |
| Word Search levels (topic, grid, ways, words) | `js/levels/wordsearch.js`, one line per level for each language. `node tests/make-wordsearch-levels.mjs` drafts it again from the topics (it overwrites the file); then `node tests/check-levels.mjs` |
| When help comes, and how levels move on | `QUIET_S`, `MISSES` and the rest at the top of `js/help.js`; `js/levels.js` |
| Tile pictures (and look-alike groups) | `CLASSIC` and `INDIAN` in `js/tilematch.js`; the levels in `js/levels/tilematch.js` (`node tests/make-tilematch-levels.mjs` drafts them) |
| Sort into Baskets groups and pictures | `GROUPS` (with each basket's `sign`, `scene`, `tint`) and `ALSO` (things that could go in another basket too) in `js/sorting.js`; the scenes are `.so-scene-*` in `css/style.css` |
| Sort into Baskets levels          | `js/levels/sorting.js`: one line per level, the baskets and the pictures in order (`node tests/make-sorting-levels.mjs` drafts it again). Then `node tests/check-levels.mjs` |
| Colouring pictures, their order, palette | `PICTURES` and `COLOURS` in `js/colouring.js`; which pictures each language has, in what order, in `js/levels/colouring.js` |
| Pattern pads (shape, colour, note), lengths | `PADS` in `js/pattern.js`; the levels in `js/levels/pattern.js` |
| Harmonium songs and their order   | `SONGS` in `js/harmonium.js` (a warm-up's syllables are `'='`: the notes' own names); the order, per language, in `js/levels/harmonium.js`: one line of words per entry, each part `[notes, Hindi syllable, roman syllable]`; the keys are worked out from the notes |
| Making Chai recipes               | `RECIPES` in `js/chai.js`: each step is `[thing, what must already be in]`, so where kitchens do it either way round, either way is right; the things are drawn in `DRAW`, named in `ITEMS`; which recipes each language makes, in what order, in `js/levels/chai.js` |
| Rangoli colours, shapes, patterns to follow | `COLOURS`, `SHAPES` and `GUIDES` in `js/rangoli.js`; the floors (how many times round, which shapes, how many colours, which pattern) in `js/levels/rangoli.js` |
| Diya Trail lengths and curves     | `js/levels/diya.js`                               |
| Colours, text sizes, spacing (design tokens) | `:root` at the top of `css/style.css`   |
| The app's name                    | `APP_NAME` in `js/app.js` and `<title>` in `index.html` |

## Add a game

1. Make `js/<game>.js` ending in `SG.registerGame({ key, text, mount, illustration })`.
   Copy the shape of `js/numbers.js`: its levels in `js/levels/numbers.js`, and `mount(stage)` that
   makes `SG.levels('numbers')`, plays a round from `ramp.now()`, and on the finish screen
   (`SG.winPanel(message, trophies, nextRound)`) goes on with `ramp.next()` (step 4 says how help
   and levels fit together). It returns
   `{ resize, underWay, destroy, finish, step }` (`underWay()`: is there a round half done; `finish`
   and `step(i)` are for the playtest). Use `SG.onTap` for every tap, `SG.timers()`, `SG.bestGrid`,
   `SG.sound.good(i)` for each right answer, `SG.reducedMotion()` before any movement, and add the
   class `pressable` to the game's own big buttons.
2. `illustration(opts)` returns one SVG (`viewBox="0 0 120 90"`, class `illus`) for the home tile, the
   first-time page and How to play. When `opts.demo` is set, add `SG.demoHand(x, y, 'tap' | 'slide', dx, dy)`
   so a hand acts out the game's move. Use the classes `fill-accent`, `fill-deep`, `fill-tint`,
   `stroke-deep` and `stroke-accent` so it takes the game's colour.
3. Give the game a colour: a `[data-game="<key>"]` line in `css/style.css` with its four accent
   values. Check the contrast (the ratios are listed above those lines).
4. The levels can be anything that comes one after another, not only sizes: Colouring Book's are
   pictures, Harmonium's songs, Making Chai's recipes (`SG.levels(key, { cycle: true })` goes round
   again after the last). They are in `js/levels/<game>.js` (`SG.addLevels(key, { all, ur })`:
   `all` for every language, and a language's own where it differs).
   Its help is `SG.helper(key, { stage, cues: [whereToLook, theVeryThing, together], clear })`
   from `js/help.js`: it calls `help.start(index, fresh)` when a level begins, `help.progress()`
   for each item done, `help.miss()` for a try that did not work, `help.busy()` when the player
   picks something up, and `ramp.finished(help.stop())` when the level is won (`ramp.next()` from
   the finish screen's button). It gets a check in `tests/check-levels.mjs` and a review sheet from
   `tests/level-sheet.mjs`. The family's Settings → Levels page lists it by itself.
5. Add its words to every language file in `js/lang/` (`<text>.title`, `.howto`, ...), and name its
   pictures with `SG.name(...)` (English and Hindi beside each picture; the other languages in their
   `names`) - `node tests/check-languages.mjs` lists what each language still needs. The finish
   screen's button says "Next Game"; a game can give its own words (`options.next`, e.g. "Next Puzzle").
6. Add a `<script>` tag in `index.html` (the home page lists games in that order), the file to
   `FILES` in `sw.js`, and a `want('<game>')` section to `tests/playtest.mjs`.

## Ideas for the next games

From a look at the research and at senior game apps (September 2026):
- A bhajan or two for the **Harmonium** (the notes need checking by someone who plays).
- **Bazaar Shopping**: remember a short list, then pick it from a stall. She can peek at the list any time.
- **Complete the Muhavara**: pick the end of a proverb (needs a Hindi speaker's review).
- **Jigsaw**, with a tap-to-swap alternative. More recipes for **Making Chai** (halwa, lassi, poha).
- **Spot the Difference**, **Tambola** (good with family),
  **Calm Garden**.

## Test

`node tests/playtest.mjs` plays every game to the end in a headless browser with real mouse,
touch and keyboard input, at desktop, phone and tablet sizes, and saves screenshots to
`tests/.output/screenshots`. Needs Node 22+ and Edge or Chrome; no npm packages.
`ONLY=colouring,sorting node tests/playtest.mjs` runs just those parts (`classic` is the home page,
the first-time page, settings and the first three games; also `pattern`, `sorting`, `colouring`,
`hindi`, `strings`, `offline`, `harmonium`, `rangoli`, `diya`, `chai`, `analytics`, `languages` -
every game in every language, in its script, font and direction - `intro`, `fit` - every page at
thirteen screen sizes, phones at the height their browser really leaves, at each game's first and
last step - and `home`).
A game's steps can be reached from the browser console with `SG.current().step(i)`.

`node tests/check-languages.mjs` checks, without a browser, that every language file is complete.

`node tests/check-levels.mjs` checks every game's written-down levels in every language (for Sort
into Baskets: each picture belongs in exactly one of its level's baskets; for Word Search: every
level builds at every grid size a screen might need, with each word in just one place, and no two
words too alike). `node tests/level-sheet.mjs sorting` (or `wordsearch`) writes
`docs/levels/<game>.html` (also `tilematch`, `chai`, `colouring`): every level in every language - with the English beside each name, or
the grid itself - for a native speaker to read and mark up.

`node tests/ux-audit.mjs` only looks, but looks everywhere: every screen (home, settings,
language, Levels, and each game's first-time page, first level, the help's drawn hand, last level,
finish and How to play) at nine screen sizes - including phones at the height their browser leaves, and "large text" switched on -
in all nine languages. It measures what a player would notice: anything off the screen or cut
off, words spilling out of their button or lying over each other, buttons smaller than the rules
allow, text under 19px, contrast, buttons without a name for a screen reader, and English left in
another language. Screenshots and `findings-*.json` go to `tests/.output/audit/`. It takes about
40 minutes; `SIZES=phone-in-browser LANGS=ta,ur node tests/ux-audit.mjs` runs part of it (and
`GAMES=sorting` just some games; `GAMES=none` only the pages that are not games), and
two can run at once with different `PORT=`s.

`node tests/a11y-audit.mjs` checks what a screen reader, a keyboard, "reduce motion" and big text
meet on every screen: names and roles from the browser's own accessibility tree, each language
marked, page titles and headings, the status line announced, Tab through everything with a focus
ring that always shows and is never hidden, Enter on each game's first piece, what still moves
with "reduce motion", and text at 200% and with WCAG's wider spacing. It writes
`tests/.output/a11y/findings.json` (about 15 minutes; `LANGS=ur GAMES=sorting` runs part).

The audits and what was done about them: `docs/ux-audit-2026-11.md` (28 November 2026, before the
nine languages went live) and `docs/ux-audit-2026-11-30.md` (30 November: accessibility, and how
intuitive each game is for someone who cannot read).
