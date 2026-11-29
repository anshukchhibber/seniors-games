# Sunny Games: levels and help for every game

**Date:** 28 November 2026 · **By:** Anshuk Chhibber, with Claude · **Status:** all ten games are built
in the new approach. What is left before going live is yours: reviewers for each language, and a
musician to check new songs' notes. Nothing goes live until the levels are done (your decision). The research behind this is in
[research/levels-research-2026-11.md](research/levels-research-2026-11.md).

## In short

Every game will be played as a list of **written-down levels**, the same for everyone who plays it
in that language, so someone from that culture can check every one before anybody plays it. The
player still chooses nothing: a game opens at the level the tablet has got to. The family can move
a game a step easier or harder from **Settings → Levels**.

Your decisions on 28 November:

- **Set order, no level page for players.**
- **As many levels as suits each game.** Up to 50 where a level is quick to make, fewer where each
  one is a song, recipe or drawing.
- **Levels follow the language.** Each language can have its own list.
- **Wait for levels before going live.**
- **Make levels progressively harder, at a pace where everyone can succeed at the start.** Give
  guided cues once someone has been struggling for a while. **Do this in every game.**
- **Take the national anthem out of the Harmonium** (done). For the other open questions: do the
  research and make the best call. The calls are below, under "Calls made from the research".

## The approach for every game

**1. The levels grow slowly, and change one thing at a time.**
- Each step adds one or two more items, one new way of playing (words that run down, a third
  basket), or slightly harder content.
- The first levels are small enough that anyone can finish them.

**2. Everyone succeeds at the start.** The first time a level begins a game, or brings in something
new, it comes with the help already showing. It then fades over the next items:
1. The first item starts with its answer outlined.
2. The next item starts with a soft glow on where to look.
3. Then no help.

**3. Help comes by itself when someone is stuck, one step at a time, least first** (`js/help.js`).
- **Step 1, where to look:** the right part of the screen brightens softly.
- **Step 2, the very thing:** the exact letter, picture or key, outlined, and the status line names
  it.
- **Step 3, together:** the drawn hand shows the move. The player still makes it.
- **When help starts:**
  - Step 1 comes after about 20 seconds with no progress, or after two tries that did not work.
  - It is never sooner than 2½ times this player's usual time per item, so a slow, steady player is
    never interrupted.
  - Each further step comes after about 15 seconds or one more miss.
- **When help stops:** any progress clears all help.
- **No pressure:** nothing counts down, and a cue stays until progress.
- **These timings are a careful guess.** No study gives them for players of 80 to 99, so they should
  be tuned with real players.

**4. How a level went decides what comes next.**
| How it went | What comes next |
|---|---|
| Nearly everything without real help (step 2 or 3 for at most 1 in 10 items) | The next level |
| More help than that | The same level once more, exactly the same, so it is easier the second time |
| Hard: the hand for two or more items, or real help for 4 in 10 | The same level once more. After two hard levels in a row, one level back, quietly, with nothing said. |

After a level that needed the hand, help comes a quarter sooner in the next.

**5. Nothing sacred, every culture's own content, and only songs out of copyright.** The rules,
and what suits each home, are in the research note, section 3.

## Decisions baked in (say if wrong)

1. **Players never see a level number.** Only the family does, on Settings → Levels ("Level 12 of
   50"), where each game has **Easier** and **Harder** buttons.
2. **Winning a level counts at once.** The tablet remembers what comes next as soon as the finish
   screen shows, so pressing Home there still moves on.
3. **A game now steps back by itself**, after two hard levels in a row. This changes the earlier
   "never back by itself". The research says to keep success high, and to step down quietly when it
   is not.
4. **One big button on the finish screen, not a choice.** The research found players like to
   choose "another like this" or "a bit bigger", but two buttons breaks the one-button rule.
   Automatic adjustment did no harm.
5. **No automatic help in Colouring Book or Rangoli Mirror**, where pausing is part of the
   enjoyment. At most, after about a minute with nothing drawn, one colour glows.
6. **After the last level, the hardest ten come round again**, in turn. Games whose levels are
   songs, recipes or pictures go back to the first.
7. **One place per game, not per language.** Switching language keeps each game at its level.
8. **Every level looks the same every time it is played**, so what was checked is what is played.
   Word Search grids come from a fixed seed. A phone too small for the grid gets a smaller one, with
   the shorter words, which is also always the same.
9. **The finish button says what comes next, in the game's own words**: "Next Puzzle", "Sort More",
   "Next Song". It no longer says "Next Game".

## Built now

**Sort into Baskets: 50 levels** ([js/levels/sorting.js](../js/levels/sorting.js))
- Levels 1–16: two baskets that are easy to tell apart, with 4, then 6, then 8 pictures.
- Levels 17–34: two baskets that take a little thought.
- Levels 35–50: three baskets.
- **Urdu and Punjabi share levels with no Puja basket**, with other baskets at the same
  difficulty in its place. Urdu homes are mostly Muslim; Punjabi is written in Sikh and Hindu homes
  alike.
- **No sacred symbol is a piece to sort.** Om and the mala (prayer beads) are gone from the Puja
  basket; the bell, flowers, coconut, marigold, diya and temple stay.
- **Never fits two baskets:**
  - Thali and katori never appear with Puja.
  - Nimbu never appears with Vegetables.
  - A crab never appears with Land.
  - Chilli is out of Hot.
- **Help:**
  1. A soft glow on the next picture, or on the baskets once a picture is picked up.
  2. The picture is picked up for the player, with a dashed ring round its basket.
  3. The hand points to the basket.
  - A second wrong basket for the same picture brings the hand at once, as before.

**Word Search: 50 levels in each of the nine languages** ([js/levels/wordsearch.js](../js/levels/wordsearch.js))
- **How it grows**, following senior puzzle books:
  - Level 1: 5 × 5 with three short words, all reading across (right to left in Urdu).
  - From level 7: words also run down.
  - Grids grow to 10 × 10 with 8 words.
  - Slanting words only from level 35 (going down) and 43 (going up).
  - Never backwards.
- **Words:**
  - Each level is one of the language's own topics, with its most everyday words first.
  - At least two words per level are short, so the smallest phone grid has words to find.
  - No two words are too alike: RAIN and RAINBOW, NANA and NANI, or Urdu's ناک (nose) and کان
    (ear), which is the other backwards.
- **Grids:** checked at every size a phone might need. Every word can be found in exactly one
  place.
- **Help** (follows the caregiver steps the research found):
  1. A soft band along the line the word lies on, and the word glows in the list.
  2. A ring on its first letter (also what the Hint button does).
  3. The hand slides along the word.
- **How letters fill the squares:**
  - Urdu's breathy letters (بھ, کھ, گھ) now stay in one square, as Urdu counts them as letters.
  - Tamil's க்ஷ and ஸ்ரீ stay whole.
  - Tamil's squares are a little bigger. A phone then shows a 7 × 7 grid with five words, instead
    of wide letters (ஞொ, ஹோ) touching.
- **Drafted, not hand-written.** `node tests/make-wordsearch-levels.mjs` drafted the levels from
  each language's topics. Read them, edit them freely, then run the checks.

**Tile Match: 40 levels** ([js/levels/tilematch.js](../js/levels/tilematch.js))
- **How it grows:**
  - Levels 1–4: three pairs (the old first round had six).
  - Then four, six, eight, ten and twelve pairs.
  - Levels 31–40: threes of a kind, from four sets to eight.
- **Pictures:** each language's own set, Indian or classic.
  - Every picture comes round in turn.
  - Two look-alikes are never in one level.
  - At most one in four is a picture older tablets cannot draw.
- **Fixed layouts:** each level's layout comes from a seed.
- **How to play** says "Find pictures that are the same", with no number, since threes come later.
- **Help:**
  1. A glow on a picture, or, once one is picked up, on the row its partner is in.
  2. It is picked up for the player, with a dashed ring round its partner.
  3. The hand taps the partner.
- **Finish button:** "More Pictures".

**Number Hunt: 30 levels** ([js/levels/numbers.js](../js/levels/numbers.js))
- **How it grows:** from 5 kites to 30, one or two more at a time.
- **Fixed layouts:** each level's positions and colours come from a seed.
- **Own digits:** Bengali, Marathi, Gujarati and Urdu show their own digits (৩, ३, ૩, ۳). The kite
  to find also shows a small 1 2 3 under it. The other languages show 1 2 3.
- **Help:**
  1. A soft glow on the part of the sky the next kite is in.
  2. Its circle (what Show Me does).
  3. The hand taps it.
- **Finish button:** "More Kites".

**Repeat the Pattern: 40 levels** ([js/levels/pattern.js](../js/levels/pattern.js))
- **How it grows:**
  - It starts with a pattern of just one pad, then two, then three, slowly.
  - Patterns get longer and a little quicker.
  - Six pads come in at level 23, with shorter patterns again, so only one thing changes at a time.
- **Fixed patterns:** they come from each level's seed.
- **Help:**
  1. A glow on Watch.
  2. A ring on the next pad once the pattern has been seen (on Watch before that).
  3. The hand taps it.
- **Finish button:** "Next Pattern".

**Diya Trail: 40 levels** ([js/levels/diya.js](../js/levels/diya.js))
- **How it grows:**
  - From 3 diyas on gentle curves to 8 on winding paths.
  - From level 21, every dot must be reached in turn.
  - The catch area never shrinks below the 56px rule (audit question 5).
- **Fixed paths:** they come from a seed, one for wide screens and one for tall.
- **Help:**
  1. A soft glow along the way to the next diya.
  2. A ring on the next dot.
  3. The hand slides the way.
- **Finish button:** "More Diyas".

**Making Chai: each language's own recipes** ([js/levels/chai.js](../js/levels/chai.js))
- **Five new recipes,** with six new drawn ingredients (curd, cumin, coffee, a bottle of sharbat,
  sewaiyan, dates):
  - rose sharbat (3 things)
  - sweet lassi (4)
  - spiced buttermilk (5), called chhaas, taak, majjiga, neer mor or ghol in each language
  - filter coffee (4)
  - sheer khurma (6)
- **Each language's order:** chai first everywhere (the game is called Making Chai), then the
  shortest recipes first.
  - Tamil and Telugu make filter coffee second.
  - Gujarati and Marathi make their buttermilk second.
  - Punjabi makes lassi second.
  - Urdu adds sheer khurma.
  - Every language has seven or eight recipes; after the last, the first comes round again.
- **Only nimbu pani gets the lemon slice** on its glass. Before, every drink in a glass had one.
- **Help:**
  1. A soft glow on the things that can go in now.
  2. A ring round one.
  3. The hand points: "This one!"
  - A second "not yet" in a row brings the hand at once, as before.
- **Not added:** noon chai and the regional sharbats (kokum, aam pora). Each needs ingredients
  with no drawing yet, and is close to a recipe already there.

**Harmonium: warm-ups, then the songs** ([js/levels/harmonium.js](../js/levels/harmonium.js))
- **Three sargam warm-ups first:**
  1. Sa Re Ga and back, on just three keys.
  2. Up to Pa and back.
  3. The whole octave up and down.
  - Their words are the notes' own names, in each language's script (सा रे ग, ਸਾ ਰੇ ਗ, سا رے گا...).
  - Sargam is known in every home where music is sung, Hindu, Sikh and Muslim alike, and it is
    right by its very nature.
- **Then the songs, shortest first:** Happy Birthday, Raghupati Raghav, Om Jai Jagdish Hare.
  - **Urdu** has the warm-ups and Happy Birthday.
- **Help** (the key to press always has the hand on it, so the help starts from there):
  1. The hand bobs again, and the status says what to do.
  2. A ring round the key.
  3. The key sounds its note once: this is the one.
  - Playing freely has no help: there is nothing to get right.
- **No new songs yet.** A song's notes have to be right, and I can't check a melody by ear. The
  research's out-of-copyright suggestions need someone who plays to check their notes first:
  - Sukhkarta Dukhharta (Marathi)
  - Vaishnav Jan To (Gujarati)
  - Purano Sei Diner Kotha (Bengali, sung to Auld Lang Syne)
  - Sunder Mundriye (Punjabi)
  - a Bharathiyar song with a free tune (Tamil)
  - a Tyagaraja song, simplified (Telugu)

**Colouring Book: each language's own pictures** ([js/levels/colouring.js](../js/levels/colouring.js))
- **Nine new pictures,** each made of parts big enough to tap:
  - a mango (5 parts: the new first picture)
  - a cup of chai
  - a fish
  - a mehndi hand
  - a peacock
  - a kolam
  - phulkari diamonds
  - an Eid lantern under a crescent moon and a star
  - an eight-point star pattern
- **Each language's own order,** fewest parts first:
  - Tamil and Telugu: the kolam in place of the rangoli (it is theirs).
  - Punjabi: phulkari.
  - Urdu: the star pattern and the lantern, with no lotus or rangoli.
  - Bengali: the fish early; its rangoli is the alpana.
  - Each language has 12 or 13 pictures; after the last, the first comes round again.
- **Never a deity, a religious figure or sacred writing** (the research's rule).
- **Help:** only a gentle nudge, as the research advises, since pausing is part of the pleasure.
  After a minute with nothing coloured at the start of a picture, the chosen colour glows and the
  status line says again to tap the picture. Colouring anything clears it.

**Rangoli Mirror: 12 floors** ([js/levels/rangoli.js](../js/levels/rangoli.js))
- **How it grows:**
  - First, only dots in four colours, going round 4 times.
  - Then, one at a time: petals, more colours, round 6 times, diamonds, rings, round 8 times.
- **Patterns to follow:** some later floors show a faint traditional pattern, never needed:
  - a flower
  - a white kolam of dots and rings
  - a star
  - an alpana of white petals
  - The finished rangoli shows only what was made.
- **Help:** the same gentle nudge as the Colouring Book.

**For all ten:**
- **Review sheets:** [docs/levels/sorting.html](levels/sorting.html),
  [docs/levels/wordsearch.html](levels/wordsearch.html),
  [docs/levels/tilematch.html](levels/tilematch.html), [docs/levels/chai.html](levels/chai.html)
  and [docs/levels/colouring.html](levels/colouring.html) (each picture drawn).
  They show every level in every language.
  Word Search's include each level's grid with the words shaded, so a reviewer can spot an unlucky
  word spelled by chance. Number Hunt, the patterns and Diya Trail are the same in every language,
  so they need no sheet.
- **Checks:** `node tests/check-levels.mjs` checks every level of all ten games in every language.
  For example, no level may be easier than the one before unless something new comes in, and
  Diya Trail's catch area may never go below 28px.

## Calls made from the research (say if wrong)

| Question | Call | Why |
|---|---|---|
| National anthem in the Harmonium | **Removed** (your decision) | An anthem is not for playing as a game |
| Urdu Harmonium | **The sargam warm-ups and Happy Birthday** | The aarti and Raghupati Raghav are Hindu devotional songs. Some Muslim homes avoid instruments with devotional songs. Secular folk tunes come once someone who plays has checked their notes. |
| Punjabi Harmonium | **Keeps its three songs** | Om Jai Jagdish Hare was written by a Punjabi, Shardha Ram Phillauri, and is sung across Punjab. The Lohri folk song Sunder Mundriye is to come, once its notes are checked. |
| Recipes | **From the research, drawn from the everyday drinks of each home** | You had not sent your own lists; send them any time and they come first. |
| Urdu and Punjabi sorting | **No Puja basket** | Other baskets at the same difficulty take its place, suiting Muslim, Sikh and Hindu homes alike. An Eid basket and a Langar or village basket come when there are drawings for them (dates, sewaiyan, bangles, charkha...). |
| Sacred symbols | **Om and the mala are out of the Puja basket** | The research's rule: a sacred symbol is never a game piece that can land in a "wrong" basket. |
| Number Hunt digits | **Own digits in Bengali, Marathi, Gujarati and Urdu; 1 2 3 in the others** | Bengali and Marathi print still use their own digits, and Gujarati and Urdu show both on banknotes and calendars. Hindi, Punjabi, Tamil and Telugu papers use 1 2 3. The kite to find shows both, as banknotes do. |
| Diya Trail for Urdu homes | **Diyas stay** | A clay lamp (chiragh) is everyday across South Asia, not a sacred object. |

## Not done yet

- **Eid and Langar baskets in Sort into Baskets.** Their things (sewaiyan, dates, bangles, a
  langar thali, a charkha) have no emoji, and the sorting game shows emoji. They need it to show
  drawings too, as Making Chai does.
- **More Harmonium songs.** Each needs someone who plays to check its notes (listed above).
- **Native-speaker review** of each language's sheets.

**Checked on 28 November:** every game with its levels was swept at all 9 screen sizes in English,
Tamil, Urdu, Bengali and Telugu (`tests/ux-audit.mjs`). Nothing new was found beyond the small
things the audit already lists (the colour buttons on the oldest 320 × 480 phones, and a few
Tamil and Telugu pages that scroll a little with large text). The full playtest passes, and so do
`check-levels` and `check-languages`.

## What happened to the audit's six questions

| Audit question | Now |
|---|---|
| 1. Home throws away a game under way | **Still yours to decide.** With levels, a stray Home tap loses only the level in progress. A half-coloured picture or rangoli is still lost. Recommendation: keep the game waiting under Home. |
| 2. "Next Game" doesn't go to another game | Each game's own words ("Sort More", "Next Puzzle", "More Pictures", "More Kites", "Next Pattern", "More Diyas") |
| 3. Tile Match says "two" | Fixed: How to play says "Find pictures that are the same" |
| 4. Every visit starts from the beginning | Replaced by levels: each game opens where it was left |
| 5. Diya Trail's 44px targets | Fixed: never under 56px; harder by length and bends instead |
| 6. Native speakers, the thali and the chilli | The thali and chilli are fixed. Native speakers check the review sheets. |

## Still open

1. **Lists.** If you have the songs, recipes and colouring pictures each home knows, they come
   first. Otherwise the research's suggestions are used.
2. **Reviewers.** Who can read each language's review sheets? The Alzheimer Society of Peel and
   Sheridan College (Ontario) made a South Asian dementia toolkit and may know people.
3. **Home keeping a game waiting** (audit question 1).
4. **Chinese.** You mentioned Chinese word searches. The research used them as an example (one
   character per square), but Chinese is not one of the app's languages. Adding it would be a
   language of its own: its words, topics and a reviewer.

## How to change a level

1. Open the game's file in `js/levels/` and edit the line. The comment at the top of each file
   says what a line means.
2. Run `node tests/check-levels.mjs`. It says if anything no longer fits. For Word Search it also
   says if a level cannot be built, or if a word can be found in two places; then change the
   level's seed (its last number).
3. Run `node tests/level-sheet.mjs <game>` to make the review sheet again.
