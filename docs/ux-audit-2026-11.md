# Sunny Games: UX audit before deploying the nine languages

**Date:** 28 November 2026 · **By:** Anshuk Chhibber, with Claude · **Build:** the uncommitted
nine-language work on top of commit `2ac318e`

> **Follow-up, 30 November 2026:** an accessibility and intuitiveness audit of the live version,
> with levels and help in every game, is in [ux-audit-2026-11-30.md](ux-audit-2026-11-30.md).

## In short

The app was already in good shape: every game passes its playtest, nothing is unlabelled for a
screen reader, no English is left showing in the other eight languages, and all text passes
WCAG AA contrast. The problems were mostly in **the new languages at the edges**: long Tamil,
Telugu and Bengali words, and phones held sideways. The worst was the Tamil word search, where
what you saw was not what you tapped. That and ten other problems are fixed below. Six questions
are left for you, because they change behaviour or wording you chose.

## How it was checked

1. **The playtest** (`node tests/playtest.mjs`) plays every game to the end with real touch,
   mouse and keyboard input, at desktop, tablet and phone sizes. All 382 checks passed before the
   fixes, and pass after them.
2. **A measured sweep of every screen** (`node tests/ux-audit.mjs`, new). It covered home,
   settings, the language page, and each game's first-time page, first round, hardest round,
   finish screen and How to play. That was done at 9 screen sizes in all 9 languages: **4,293
   screens**.
   - The sizes were a tablet held both ways, a laptop, and phones at the height their browser
     really leaves (390 × 664, 360 × 560 and 320 × 480 upright, 667 × 330 sideways).
   - Two of the sizes had the phone or tablet's "large text" setting switched on.
   - On each screen it measured anything off the screen or cut off, words spilling out of
     buttons or lying over each other, small buttons, text under 19px, contrast, buttons with no
     name for a screen reader, and untranslated English.
3. **An independent reviewer** (a fresh Claude agent given only the screenshots, code and design
   rules) judged simplicity, clarity and flow for a player of 80 to 99. Each of its claims was
   checked against a screenshot or the code before anything was changed.

## Fixed in this round

| # | What a player met | Who | Fix |
|---|---|---|---|
| 1 | **Word Search in Tamil:** a wide letter (ஞோ, ணை) widened its column. That pushed the last column off the board, and **a tap landed on a different letter from the one shown**. | Tamil, every size | Every square is now exactly the same size. A letter too wide for its square is drawn a little smaller, never under 19px. |
| 2 | **Long one-word names spilled out of their card.** Examples: உருளைக்கிழங்கு (potato) on the sorting table, the basket names, the kitchen shelf, and the Tamil "Harmonium" home tile on an upright tablet. | Tamil, Telugu, Bengali, Punjabi | A long name is drawn a little smaller to stay inside, never under 19px (`SG.fitWords`). Only a long word that still doesn't fit goes onto two lines. |
| 3 | **Harmonium on a phone held sideways:** in Tamil, the long "Play Freely" button squeezed the song's words into a thin column and **pushed the keys off the screen**. | Tamil, Telugu | The buttons take at most a little over half the width, and their words wrap. |
| 4 | **Harmonium on small phones:** the instruction was cut off half way ("Press the key with the h…"). | All languages, 360 × 560 and smaller | Where there is room for only one line, it says just "Try the key with the hand." The song's name is dropped, since its words are right below. |
| 5 | **Phone held sideways:** a two-line "How to play" (Tamil) made the top bar taller, so the game's bottom buttons fell off the screen. | Tamil and other long scripts | While playing, the game's name is only read out, as on an upright phone, and How to play stays on one line. |
| 6 | **The drawn hand on How to play** slid over the "How to play" heading as it came in. | Everyone, first visit | Room is left below the picture, and the hand's entrance is shorter. |
| 7 | **Number Hunt's "Find" kite was always yellow**, though the kite to tap was another colour. A player looking for the picture was led to the wrong kite. | Everyone | The kite to find now has the same number *and* colour as its kite in the sky. |
| 8 | **The Word Search picture showed English letters** (PSUN / TREE) in 7 of 9 languages. A Punjabi-only reader could take it for an English game. | 7 languages | The picture is built from a word in that language's own topics. In Urdu it reads right to left, as in the game. |
| 9 | **Sort into Baskets: a picked-up picture wore a ✓**, even straight after a wrong basket showed ✗ ("Not in Puja"). Everywhere else, ✓ means done. | Everyone | Picked up now means lifted with a ring round it, as in Tile Match. |
| 10 | **Finish screens:** "Photo with it" looked as important as Next, and the finish card had the raised edge that means "press me". | Everyone | Photo is an outline button, so Next is the one big button. The card is flat. |
| 11 | **Making Chai never said what was being made**, so "What goes in first?" for nimbu pani or khichdi was a guess. | Everyone | The first line names the dish, using the names already in every language: **Nimbu Pani** above "What goes in first?". |

The README has been updated for these changes, and the playtest's two chai checks now expect the
dish's name.

## Your decisions (nothing changed yet)

> **Update, later the same day.** You chose to give every game written-down levels. That answers
> questions 2 to 5, and the thali and chilli in question 6, and Sort into Baskets has been built
> that way. Question 1 is still open. See [levels-plan.md](levels-plan.md).

1. **Home throws away a game under way.** A shaky tap near the top-left corner can lose 20
   minutes of colouring or a rangoli. *Recommendation:* keep the game waiting when Home is
   pressed, and let its tile open it exactly where it was left. A different game still starts
   fresh. There would be no popup.
2. **"Next Game" doesn't go to another game.** In Tile Match, Number Hunt, Repeat the Pattern,
   Sort into Baskets and Diya Trail, the finish button plays a bigger round of the *same* game,
   but a very old player may expect a different one. The other five games already say what
   comes next ("Next Puzzle", "Next Song"). *Recommendation:* "Play More", or each game's own
   words ("More Kites", "Next Pattern"). Both need wording in all nine languages.
3. **Tile Match moves from pairs to threes** (as you asked), but How to play still says "two".
   *Recommendation:* have How to play say "the same" without a number. The status line already
   says "Tap three that are the same" when the threes start.
4. **Every visit starts from the beginning** (your choice). This means Harmonium always opens on
   Happy Birthday, and Om Jai Jagdish Hare is three songs away every time. The same goes for
   Colouring (always the kite) and Making Chai (always chai). The reviewer suggests reopening
   the song, picture and recipe games where they were left. There would still be nothing to
   choose.
5. **Diya Trail's last rounds need a steady finger** (as you asked). The diya's catch area
   shrinks to a 44px circle, below the app's 56px rule. Tapping the dots also works, but
   nothing on screen says so.
6. **A native speaker still needs to read seven languages** (each file's header lists what to
   check first). The reviewer also flagged two sorting sets for a Hindi speaker:
   - Plate and Bowl only count as Kitchen, though a thali is used in puja.
   - Chilli goes in the "Hot" basket. गरम means hot to the touch; chilli is तीखा.

## Small things left as they are

- **The oldest, smallest phones (320 × 480):**
  - The word search's Hint needs a small scroll in the Indian languages.
  - The colour buttons are 42–43px.
  - The kite numbers are 17px.
- **Number Hunt's finish screen:** the little kites' numbers are 15px. They only recap the
  round.
- **The oldest, smallest phones, in Tamil:**
  - The Harmonium's one-line instruction loses its last word.
  - A few of the widest letters in the word search touch their neighbours.
- **Phone held sideways (667 × 330):**
  - The Telugu word search is 6px too tall, and the Tamil Harmonium 2px, so the page scrolls a
    hair. Before the fixes, the Tamil Harmonium's keys were 130–180px off the screen.
  - Some kitchen-shelf names in Tamil, Urdu and Telugu touch their card's edge (4px). They are
    left whole rather than broken mid-word.
- **With large text switched on:** a few Tamil and Telugu pages scroll a little. This is allowed
  by the "never hide a button" last resort.
- **Colouring on a phone:** the smallest parts of a picture are 24–43px across (66px or more on
  a tablet). If someone with a tremor plays on a phone, simpler pictures suit them better.
- **Harmonium:**
  - A held note shows as a "–" chip, which can look like a missing word.
  - Komal Ga and Ga are the same colour, told apart only by an underline.
  - The ring round the syllable to play takes the note's colour, so it is red for Sa. Red can
    read as "wrong".
- **Finish screens:**
  - Confetti falls over the words.
  - Tick badges cover the vowel signs of Hindi words.
  - Found words stay struck through, so they read as crossed out.
- **Repeat the Pattern:** in one screenshot, two pads were still lit when "Well done! Now 4
  steps." appeared.
- **Contrast:** each game's coloured headings and names are 5.3–6.5:1. That passes WCAG AA; body
  text is 7:1 or more.

## Keep these (they already work)

- **The status line names things and never scolds** ("That is 7. Find 3."), and a hand points
  after a second try.
- **One tap from home to playing.** The first-time page has a drawn hand and a single Start
  button.
- **Navigation stays put.** Home is in the same place on every page, and How to play keeps the
  game waiting underneath.
- **Urdu mirrors cleanly.** The harmonium keys still run low to high from the left, as on a real
  one.
- **Done is shown by shape, tick and fading, not colour alone.**
- **Meaning comes from pictures.** On a small screen there are fewer things, not smaller ones.

## Re-run it

```
node tests/playtest.mjs
node tests/ux-audit.mjs
SIZES=phone-in-browser LANGS=ta,ur node tests/ux-audit.mjs
```

The first plays every game (about 13 minutes). The second sweeps every screen at every size in
every language (about 40 minutes; two can run at once with different `PORT=`s). The third
sweeps just part of it. The audit's screenshots and `findings-*.json` are in
`tests/.output/audit/`, which is not committed.
