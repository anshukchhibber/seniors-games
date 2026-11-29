# Research for levels, help and culture

**Date:** 28 November 2026 · **By:** Anshuk Chhibber, with Claude (three research agents, each
checked against its sources) · **Used in:** [levels-plan.md](../levels-plan.md), `js/help.js`,
`js/levels.js`, `js/levels/`

## In short

- **Help: least first, most last.** For skills people already have, the evidence favours giving
  the least help first and adding more only as needed. For anything new, give full help first and
  then fade it.
- **Keep success high, around 85–90%.** That is higher than training programs aim for, because
  this is leisure and many players have memory loss.
- **Cue timings are a guess.** No study gives tested timings for self-paced tablet games at this
  age, so every number in `js/help.js` should be tuned with real players.
- **Word search squares already matched practice in most scripts.** Puzzles in other scripts put
  a whole syllable in a square for Devanagari, a whole character for Chinese, and a stand-alone
  letter shape for Arabic-script puzzles. Three small fixes were needed:
  - Urdu: the breathy letters (بھ, کھ) stay together.
  - Tamil: க்ஷ and ஸ்ரீ stay whole.
  - Every script: no near-twin or mirror-image words in one puzzle.
- **Senior puzzle books stay simple.** The one publisher found keeps words in reading direction
  and down at every level.
- **Culture matters most in the content.** Never make a sacred object or name a game piece, keep
  each community's foods, and use only songs out of copyright.

## 1. Help and difficulty for players of 80 to 99

**What the evidence says**

- **Errorless learning helps people with dementia.** It beats trial and error for everyday tasks,
  and the gains last (de Werd 2013).
  - In Alzheimer's, errorless learning, vanishing cues and the two combined all beat trial and
    error. Combining them added little (Haslam 2010).
- **After a stroke, the approach matters less than the person's comfort.**
  - Errorless therapy worked as well as trial and error, and every patient preferred it
    (Fillingham 2006).
  - Giving the most help first and fading it worked as well as building it up, and patients
    preferred it (Conroy 2009).
  - Some effortful trying helps learning (Middleton & Schwartz 2012).
- **Match the order to the skill** (Hanniffy & Kelly 2025):
  - for skills a person lacks, start with the most help and fade it
  - for skills they have, start with the least help
- **The usual ladder of help** is words, then words with a gesture, then a demonstration, then
  hands-on help.
- **Timing is a weak spot.**
  - A dementia prompting system (COACH, Mihailidis 2008) used fixed waits. Its authors concluded
    waits must suit the person, and badly timed prompts irritated users.
  - No study gives an inactivity time for a self-paced game. The 3 seconds used by caregivers is
    far too short.
- **Target success rates vary by field.**
  - About 85% (Wilson 2019) and about 80% (Rosenshine 2012).
  - Stroke rehabilitation steps up at 70% or more and down at 20% or less (Metzger 2014).
  - Constant Therapy moved on only after 95% or more, twice (Des Roches 2015).
- **Pressure to answer makes people with dementia stop responding.** Guidance says not to
  interrupt, even to help (Alzheimer's Society, NHS).
- **Wording matters.**
  - "Elderspeak" (sing-song, simplified talk) doubled resistance to care (Williams 2009).
  - Choppy sentences and gushing praise feel patronising (Kemper & Harden 1999).

**What Sunny Games does with it** (`js/help.js`, `js/levels.js`)

- **Struggle means no progress, not no touching.**
  - The first cue comes after about 20 s without progress, or after 2 tries that did not work.
  - It never comes sooner than 2½ times the player's own usual time per item, so a slow, steady
    player is never interrupted.
  - Picking up or sliding something restarts the quiet spell.
- **One ladder per item.**
  1. A soft glow where to look.
  2. The exact thing outlined.
  3. The drawn hand shows the move.
  - Each further step comes after about 15 s or one more miss, and the player always makes the
    final move.
  - Progress clears the help.
  - Nothing counts down, and a cue stays until progress.
- **New things start with full help, then fade.** This happens the first time a level begins a
  game or brings in something new: a third basket, or words that slant.
  - The first item starts at step 2.
  - The next starts at step 1.
  - Then no help.
- **Move on only after nearly everything was done without real help** (at most 1 in 10 items with
  step 2 or 3). Otherwise the level is played again, exactly the same.
- **Step back quietly after two hard levels in a row.** A hard level is one that needed the hand
  twice, or real help for 4 in 10.
- **The help fades across levels.** After a level that needed the hand, cues come a quarter
  sooner.
- **No cues in Colouring or Rangoli.** Idling there is enjoyment (to build: at most a soft glow on
  one colour after about a minute).
- **Harmonium:** lighting the next key already counts as step 1.
- **Plain, adult wording.** Status lines say what to do. There is no "Oops" and no "Are you still
  there?".

**Not adopted, and why**

- **A choice at each step up** ("Another like this" or "A bit bigger"). Players prefer choosing
  difficulty (Smeddinck 2016), but every step up would put two buttons on the finish screen, and
  the app's rule is one big button. Automatic adjustment did not harm players' experience in that
  study either. The family can move a level from Settings → Levels.
- **An always-visible "Show me" button in every game.** Word Search (Hint), Number Hunt (Show Me)
  and Repeat the Pattern (Watch Again) have one. The others will get one only if testing shows
  the automatic help is not enough, because every button is something more to read.

## 2. Word searches in other scripts

| Script | What one square holds | Source and confidence |
|---|---|---|
| Devanagari (Hindi, Marathi) | One whole syllable with its vowel signs; conjuncts never split (व\|र्ग, प्र\|स्था\|न). Lengths are counted in syllables. | UT Austin Hindi crossword (Snell); a Hindi crossword setter's rules. **Matches the app.** |
| Bengali, Gujarati, Telugu | Same as Devanagari. Unicode keeps conjuncts together in these scripts. | Unicode 15.1. No puzzle states a rule. |
| Tamil | A silenced consonant (pulli) is a letter of its own (அ\|ம்\|மா). The true conjuncts க்ஷ and ஸ்ரீ stay whole. | W3C; the open-tamil text library. **Fixed in the app** for க்ஷ and ஸ்ரீ. |
| Gurmukhi (Punjabi) | No published rule. A joined ਰ, ਹ or ਵ below a letter (ਪ੍ਰ) and the signs ੱ, ਂ, ੰ must stay on their letter. Unicode's conjunct rule does not cover Gurmukhi. | Unicode 15.1. **The app already does this.** A Punjabi reader should confirm. |
| Urdu / Arabic | A letter in its stand-alone shape. The word list shows the word joined. Urdu counts breathy letters (بھ, کھ, گھ) as letters of their own. | Arabic word search (Tes); Pakistan's language department (Dawn, 2023). **Fixed in the app**: a breathy letter stays in one square. |
| Chinese | One character per square, in every example found. | ArchChinese, HSK books, a 成语 idiom app. (Chinese is not one of the app's languages; it confirms one meaningful unit per square.) |

**How senior word searches start easy and grow** (Keeping Busy, a dementia-activity publisher):

- **Size and print:**
  - Level 1 has 4 words in 6 × 6; level 3 has 10 words in 15 × 15.
  - The publisher warns 15 × 15 print can be too small.
- **Direction:** words run only in reading direction and down, at every level.
- **When to move up:** start at the easiest level, move up only after a puzzle is finished with no
  help, and never push.
- **How caregivers help, in order:**
  1. Point to the first letter.
  2. Ask "right or below?".
  3. Trace the word.
  4. Cover the other rows.

**What the levels do** (`js/levels/wordsearch.js`, drafted by `tests/make-wordsearch-levels.mjs`):

- **Steps:** 5 × 5 with 3 short words across, then 6 × 6 with words that also run down, and so on
  up to 10 × 10 with 8 words.
  - Slanting words come only from level 35 (going down) and level 43 (going up).
  - Words never run backwards.
- **Words:**
  - Every level takes one topic, with its most everyday words first, and has at least two short
    words.
  - No two words in a level are too alike:
    - one inside the other (RAIN / RAINBOW)
    - one square apart (NANA / NANI)
    - one the other backwards (Urdu's ناک and کان)
  - At every grid size a phone might need, each word can be found in exactly one place.
- **Help** follows the caregiver steps:
  1. A soft band along the word's line.
  2. A ring on its first letter.
  3. The hand traces it.

**Festival words:** objects and food (diya, langar, sewaiyan), never scripture lines, divine names
(Allah, Waheguru) or the Gurus' names. The SGPC (the main Sikh religious body) objects to commercial
use of Gurbani. Saudi rulings ban divine names on throwaway items. The current topics were checked:
they contain none.

## 3. Content for each culture

**Rules for every language**

- **Sacred objects:** never a piece that can be put in a "wrong" basket, scored, erased or cleared.
- **Foods each community avoids:**
  - pork and alcohol (Muslim homes)
  - tobacco and alcohol (Sikh homes)
  - beef (Hindu homes)
  - possibly onion and garlic (Jain Gujarati and Marathi homes)
- **Songs:** only those out of copyright.
  - India protects a song for its author's life plus 60 years. Canada now protects life plus 70,
    not retroactively, so anyone who died in 1971 or earlier is free there.
  - Safe choices are anonymous folk songs, or composers who died before about 1955.

**Sort into Baskets**

| Home | Baskets that suit it | Leave out |
|---|---|---|
| Urdu (Muslim) | Eid (crescent moon, sewaiyan, dates, bangles, mehndi, new clothes, eidi envelope, attar); Iftar (dates, Rooh Afza, pakoras, fruit chaat) | The Quran, the Kaaba, any written Allah, Muhammad or kalima, any figure of the Prophet. A prayer mat or tasbih as a picture only, never a piece. |
| Punjabi (Sikh) | Langar (steel thali, roti, dal, kheer, chai, floor mat); going to the gurdwara (head covering, shoes off, washing hands); village (charkha, churner, charpai, tractor, sarson, makki di roti); Lohri (bonfire, rewri, gajak, peanuts) | The 5 Ks (articles of faith: never a kirpan among "knives"); the Guru Granth Sahib, palki, rumala, chaur, Nishan Sahib, Khanda, Ik Onkar; pictures of the Gurus; karah prashad |
| Tamil | Pongal (clay pot, sugarcane, turmeric, kolam, banana leaf); filter coffee; jasmine | |
| Bengali | Puja (conch, lamp, paddy); fish (rui, ilish) and sweets (rosogolla, sandesh, mishti doi). Bengali Muslim homes would want Eid too. | |
| Gujarati | Navratri (garbo pot, dandiya); Uttarayan (kite, spool, chikki, undhiyu); snacks and sweets | |
| Telugu, Marathi | Sankranti (muggulu, kites); gudi, modak, puran poli | |

Many of these have no emoji, so they would need drawings.

**Harmonium songs**

| Language | Out of copyright, and widely known | Avoid |
|---|---|---|
| Hindi | Om Jai Jagdish Hare (Shardha Ram Phillauri, about 1870) | Every film song (all under copyright) |
| Marathi | Sukhkarta Dukhharta (Samarth Ramdas, 1600s) | |
| Gujarati | Vaishnav Jan To (Narsinh Mehta, 1400s; the tune's origin is unclear) | Many well-known garbas are by Avinash Vyas (died 1984), not old folk songs |
| Bengali | Tagore's songs (free since 2001 or 2002), e.g. Purano Sei Diner Kotha (sung to Auld Lang Syne); Lalon Fakir's Khachar Bhitor Ochin Pakhi | Nazrul (died 1976) |
| Punjabi | Sunder Mundriye (anonymous Lohri folk song) | Shabads from the Guru Granth Sahib (they are kirtan, not game tunes) |
| Tamil | Bharathiyar's words (made public in 1949), if the tune is not a film composer's | Kurai Ondrum Illai (Rajaji died 1972); Thiruppavai tunes protected in India until 2028 |
| Telugu | Tyagaraja | Annamacharya's popular tunes (modern, protected) |
| Urdu | Ask first. Some Hanafi rulings forbid instruments with naat and hamd, and name the harmonium; some homes may want it switched off. | Naats, Tala al-Badru, Quran recitation |
| Every language | | National anthems (Jana Gana Mana has been taken out). No scoring or wrong-note sound on a devotional tune. |

**Making Chai:**

- **Urdu:** noon chai (it turns pink); sheer khurma; Rooh Afza.
- **Punjabi:** masala chai and lassi.
- **Tamil:** filter coffee and neer mor.
- **Others:**
  - chaas (Gujarati)
  - kokum sharbat (Marathi)
  - aam pora shorbot (Bengali)
  - majjiga (Telugu)
- **Never:** karah prashad or panchamrit, which are worship offerings.

**Colouring and Rangoli:**

- **Tamil:** pulli kolam on 5 × 5 or 7 × 7 dot grids.
- **Telugu:** dot-grid muggulu.
- **Bengali:** white alpana (lotus, paddy, conch).
- **Punjabi:** phulkari geometry.
- **Urdu:** eight-point star patterns, arabesque, lantern, crescent, mehndi.
- **Never:**
  - the Prophet or the Gurus
  - sacred Arabic words
  - Hindu deities (a "wrong" colour on a deity can upset)
  - faces, for stricter Muslim homes
  - the swastika (sacred to Hindus, but easily misread in Canada)

**What already exists**

- **Let's Chat cards (Coventry, UK):** reminiscence cards made because standard ones meant little to
  South Asian elders.
- **Cognitive stimulation therapy adapted for South Asian groups:**
  - Punjabi groups in Slough added masala tea and Indian music.
  - Tamil groups in Chennai added pallanguzhi, a traditional counting game.
  - Gujarati groups in Brent: "translating is not enough".
- **Alzheimer Society of Peel and Sheridan College (Ontario):** a South Asian dementia toolkit, in
  Hindi with Punjabi audio. **A possible route to reviewers.**
- **Offline apps:** none found in several languages for people over 80.

## 4. Which digits elders read most easily

All eight Indian-language communities now use 0–9 for most everyday numbers: clocks, prices, phones,
and most Hindi, Punjabi, Gujarati and Urdu news sites. Script digits are still standard in two:

| Language | What it uses | The app |
|---|---|---|
| **Bengali** | Its own digits, on both sides of the border: Prothom Alo and Sangbad Pratidin print them. Unicode's locale data (CLDR) makes them the default, and taka notes print both. | Own digits (৩); the kite to find also shows a small 3 |
| **Marathi** | Mostly its own: CLDR's default and Marathi Wikipedia use Devanagari digits. Maharashtra schools teach them until Class 4. eSakal mixes the two. | Own digits (३), with a small 3 |
| **Gujarati** | Mixed: Gujarati digits are the state's official numerals and appear on calendars and in account books, but Gujarat Samachar's site uses 0–9. | Own digits (૩), with a small 3 |
| **Urdu** | Mixed: Pakistani notes print both; print and signboards often use Urdu digits, websites use 0–9. | Own digits (۳), with a small 3 |
| **Hindi** | 0–9 (Article 343 of India's constitution; Amar Ujala), though elders see Devanagari digits on the ₹500 note | 1 2 3 |
| **Punjabi** | 0–9 (Ajit, Punjabi Tribune). Many elders of this age were schooled in Urdu, not Gurmukhi. | 1 2 3 |
| **Tamil, Telugu** | 0–9: their own digits are no longer in everyday use | 1 2 3 |

Showing both is common on banknotes and dual-numeral clocks. On 30 kites it would double what there
is to scan, so only the kite to find shows both.

**Where the evidence is thin:** there is no survey of what digits elders of this generation prefer,
in South Asia or in Canada. The quickest real test would be a card of 1–30 in each style, shown to a
few elders in each language.

## Sources

**Help and difficulty:**
- de Werd 2013, https://doi.org/10.2147/CIA.S46809
- Haslam 2010, https://doi.org/10.1080/13803391003662686
- Fillingham 2006, https://doi.org/10.1080/09602010443000254
- Conroy 2009, https://doi.org/10.1080/02687030802165574
- Abel 2005, https://doi.org/10.1080/02687030500268902
- Middleton & Schwartz 2012, https://doi.org/10.1080/09602011.2011.639619
- Hanniffy & Kelly 2025, https://doi.org/10.3390/bs15070870
- Mihailidis 2008 (COACH), https://doi.org/10.1186/1471-2318-8-28
- Cannings 2024, https://aging.jmir.org/2024/1/e56055
- Wilson 2019, https://doi.org/10.1038/s41467-019-12552-4
- Rosenshine 2012, https://www.aft.org/sites/default/files/Rosenshine.pdf
- Metzger 2014, https://doi.org/10.1186/1743-0003-11-154
- Des Roches 2015 (Constant Therapy), https://doi.org/10.3389/fnhum.2014.01015
- Smeddinck 2016, https://research.tue.nl/en/publications/how-to-present-game-difficulty-choices-exploring-the-impact-on-pl/
- Burke 2009, https://doi.org/10.1007/s00371-009-0387-4
- Aleven 2016, https://doi.org/10.1007/s40593-015-0089-1
- Williams 2009, https://doi.org/10.1177/1533317508318472
- Kemper & Harden 1999, https://doi.org/10.1037/0882-7974.14.4.656
- Camp 2017, https://amshq.org/blog/dementia/the-montessori-method-applied-to-dementia/
- Alzheimer's Society, https://www.alzheimers.org.uk/about-dementia/symptoms-and-diagnosis/symptoms/tips-for-communicating-dementia
- NHS, https://www.nhs.uk/conditions/dementia/living-with-dementia/communication/
- WCAG 2.3.1, https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html

**Word searches:**
- Keeping Busy:
  - https://cdn.shopify.com/s/files/1/0662/9769/2373/files/word-search-level-3.pdf
  - https://cdn.shopify.com/s/files/1/0662/9769/2373/files/word-search-low-vision-spring-level-2.pdf
- Hindi:
  - https://hindi.la.utexas.edu/wp-content/uploads/sites/8/2022/03/Hindi_Crossword.pdf
  - https://www.crosswordunclued.com/2020/03/prize-puzzle-hindi-crossword-7.html
- W3C, https://www.w3.org/International/questions/qa-indic-graphemes
- Tamil:
  - https://docs.rs/tamil/latest/src/tamil/lib.rs.html
  - https://games.vikatan.com/word-search/
- Arabic and Urdu:
  - https://www.tes.com/teaching-resource/vegetables-word-search-in-arabic-13348032
  - https://www.cle.org.pk/software/localization/UrduGames/Flipwords%28Urdu%29v1.0.html
  - https://www.dawn.com/news/1781317
- Chinese:
  - https://archchinese.com/word_search_puzzle_generator.html
  - https://apps.apple.com/jp/app/id1037709457
- Sikh and Islamic sensitivities:
  - https://sgpc.net/issue-of-using-gurbani-verses-by-incense-stick-company-for-commercial-interests
  - https://gulfnews.com/world/gulf/saudi/saudi-arabia-bans-use-of-divine-names-of-allah-on-commercial-packaging-1.500408094

**Digits:**
- CLDR default numbering systems: https://cldr.unicode.org/translation/core-data/numbering-systems
- https://meta.wikimedia.org/wiki/India_Program/Indic_Languages/Numerals_in_Indic_Languages_%26_Indic_language_Wikipedias
- https://www.constitutionofindia.net/articles/article-343-official-language-of-the-union
- https://en.wikipedia.org/wiki/Gujarati_numerals
- https://en.wikipedia.org/wiki/Tamil_numerals
- https://en.wikipedia.org/wiki/Eastern_Arabic_numerals
- https://www.sbp.org.pk/BankNotes/50/50Note.asp
- https://punjab.global.ucsb.edu/sites/default/files/sitefiles/journals/volume14/no1/14.1_Rahman.pdf

**Culture:**
- https://sikhcoalition.org/about-sikhs/identity/
- https://www.tribuneindia.com/news/amritsar/filmmakers-told-not-to-portray-gurus-till-guidelines-framed
- https://en.wikipedia.org/wiki/Karah_Parshad
- https://en.wikipedia.org/wiki/Depictions_of_Muhammad
- https://uwaterloo.ca/copyright-at-waterloo/news/copyright-term-changes-life-plus-70-years
- https://en.wikipedia.org/wiki/Shardha_Ram_Phillauri
- https://en.wikipedia.org/wiki/Sukhakarta_Dukhaharta
- https://en.wikipedia.org/wiki/Vaishnava_Jana_To
- https://en.wikipedia.org/wiki/Sare_Jahan_se_Accha
- https://en.wikipedia.org/wiki/Avinash_Vyas
- https://islamqa.org/hanafi/jamia-binoria/233376/can-we-use-intruments-in-naat-and-hamd/
- https://en.wikipedia.org/wiki/Noon_chai
- https://www.sahapedia.org/significance-of-kolam-tamil-culture
- https://en.wikipedia.org/wiki/Alpana
- https://www.alzheimers.org.uk/cy/node/29916
- https://raceequalityfoundation.org.uk/adapt/?p=8663
- https://www.cnwl.nhs.uk/news/more-translation-culturally-adapting-dementia-therapy-gujarati-communities
- https://www.sheridancollege.ca/newsroom/articles/research-scholarship/gerontology-dementia-research-improving-care-of-south-asians
