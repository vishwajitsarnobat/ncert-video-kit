# Brief

**Class 6 Mathematics** · Number Play · `6-fegp1-03`
Book: [Ganita Prakash](https://ncert.nic.in/textbook.php?fegp1=0-10) (Reprint 2026-27)

> **To do before the voice is bought: open the chapter.** The official PDF (https://ncert.nic.in/textbook/pdf/fegp103.pdf) could not be opened when this brief was written, in three tries. Nothing here is taken from its pages, and no page number is given. The mathematics does not depend on it: every number was worked out by `number-check.mjs` in this folder. Compare the film's wording with section "The Magic Number of Kaprekar", and add the pages to the table in part 8.

## What the chapter covers

- [ ] Numbers can Tell us Things
- [ ] Supercells
- [ ] Patterns of Numbers on the Number Line
- [ ] Playing with Digits
- [ ] Pretty Palindromic Patterns
- [x] The Magic Number of Kaprekar
- [ ] Clock and Calendar Numbers
- [ ] Mental Math
- [ ] Playing with Number Patterns
- [ ] An Unsolved Mystery: the Collatz Conjecture!
- [ ] Simple Estimation
- [ ] Games and Winning Strategies

This film: the ticked part only.

## 1. The one idea

> After this film a student can take any four digits, not all the same, do the Kaprekar steps, and explain why they stop at 6174.

Steps, each needed for the next: biggest number take away smallest number; do the same to the answer; it stops at 6174, because 7641 - 1467 is 6174 again.

## 2. The question

How can somebody who knows only one number, and is always wrong, win a guessing game?

## 3. The story

- **Who:** Potli, a solemn pelican who answers every question with "Six one seven four!", and two friends, Sahil and Pihu
- **Wants:** a new beach ball, because Potli sat on theirs
- **What goes wrong, and then worse:** big digits, a big guess, mango foam. Small digits, a small guess, more mango foam
- **The turn:** the digits were different and the ending was the same. Potli has been saying it all day

## 4. The picture that carries it

The Great Shuffler: four glass seats, and four round wooden buoys with one digit painted on each. The buoys hop along the top rail from biggest to smallest, and their copies along the lower rail from smallest to biggest. The two rails press together, and four new buoys roll out into the seats. That is one turn. At 6174 the buoys that roll out are the same four that went in: a loop.

Where it stops being true: a real machine would do subtraction with wheels inside. Here the rails only show what is taken away from what. The film shows that 6174 repeats, and says that every other start arrives there. It does not prove the second part: that was checked by trying all of them.

## 5. The wrong idea it fixes

"The ending depends on the start: big digits give a big answer, and small digits a small one."

## 6. The jokes

**Running joke 1:** the only number Potli knows. Wrong as an age, wrong as an apology, right in the game, and very wrong as an order for beach balls. **Running joke 2:** his tiny umbrella, open before every splash, and shut when the guess is right. **Running joke 3:** Pffft: he sits on a ball at the start, and again at the end.

Seconds are the checker's estimate. When filming, use the word.

### Laughs

| Second | What we see | What we hear | Why a child laughs |
|---|---|---|---|
| 0:04 | Potli full face, very serious. His beak opens like a suitcase, and out comes the answer | "Six one seven four!" | He is so sure, and so wrong |
| 0:12 | He lowers himself on to a beach ball as if it were a throne. It goes flat under him, slowly. His face does not change | "Pffft!" | A rude noise, a dignified face |
| 0:16 | Pihu, hands on hips. Potli bows deeply and says his number | "Say sorry!" | The worst apology ever |
| 0:32 | Sahil and the keeper look at the machine. Behind them Potli jumps up and down, waving both wings | "Nobody listens to a pelican." | We heard him, they did not |
| 0:53 | All the lamps look left, look right, and at Potli. He takes a cocktail-sized umbrella out of his beak | "a tiny umbrella?" | He knows something. Oh, no |
| 0:56 | A brass trumpet leans over Sahil. A wall of yellow foam. When it slides down there are only two blinking eyes, with a cherry on top. Potli is perfectly dry | "Sploosh!" | The wrong idea, loudly |
| 1:05 | Potli shouts through a rolled-up flag, then with signal flags, then upside down. The children study the machine | "Anybody?" | They want to shout it for him |
| 1:10 | This time the umbrella opens in the corner BEFORE the voice says so. The trumpet has grown to double size, and foam lifts a deckchair off the pier | "The umbrella! Sploosh! Two puddings." | We saw it first, and it is bigger |
| 1:17 | Two puddings turn round, very slowly, foam squeaking. Potli is asleep, standing up. One eye opens | "Slowly, they both turn round." | A stare into the camera |
| 1:35 | The machine presses its rails: nothing. It looks inside itself, hiccups, and its hat pops off. Four zeros hang in the seats | "Hic!" | A great machine with nothing to say |
| 1:45 | The other buoys rush off, but a zero is tied into its seat with a safety belt, looking pleased | "Keep every zero in its seat." | A zero on a ride |
| 2:07 | The trumpet leans over them, hesitates, and blows out one small paper streamer. The tiny umbrella folds shut | "No umbrella. They win!" | The scare that does not come |
| 2:13 | Pihu's finger goes up: one ball. A huge beak slides in from the side, in front of her, and opens | "somebody else is faster" | They know what he will say, and shout it |
| 2:17 | One ball. A second. A silence. Then the roof of the machine opens. Balls fill the pier until only a tiny umbrella sticks out of the top | "Boing. Boing. Boing, boing!" | The biggest wrong answer of all |
| 2:27 | Potli, on top of the mountain, sits down with great dignity | "Pffft!" | He has learned nothing |

**Quiet, warm moment:** line 14. Late gold light, the roof of the pavilion, small waves. Potli tucks his beak under his wing.

**Play with the viewer:** the umbrella they notice first (line 9); the sum to solve with a countdown (line 15); the number to shout together (lines 16 and 17).

## 7. The ending

In the first scene Potli flattens one ball and says sorry with a number nobody understands. In the last he pays it back 6174 times, with the same number. Then he sits down, and it all begins again.

## 8. The facts, checked

"Worked out" means: calculated by `number-check.mjs`, which tries all 10,000 starts from 0000 to 9999. NCERT pages are still to be added (see the note at the top).

| What the film says | Where it is checked |
|---|---|
| The name "magic number of Kaprekar", and that Class 6 learns it | NCERT's own section title in this chapter, in the kit's syllabus list (`syllabus/class-06.json`, Reprint 2026-27). Page to be added |
| 8, 9, 3, 5: biggest 9853, smallest 3589 | Worked out: digits in falling and in rising order |
| 9853 - 3589 = 6264 | Worked out |
| 6642 - 2466 = 4176 | Worked out |
| 7641 - 1467 = 6174 | Worked out |
| 6174 again gives 7641 - 1467 = 6174: "it makes itself" | Worked out. Of all four-digit starts, only 6174 and 0000 make themselves |
| 1, 1, 3, 5: 5311 - 1135 = 4176, then 6174 | Worked out |
| Four sevens: 7777 - 7777 = 0, nothing is left | Worked out |
| The digits must not all be the same | Worked out: 0000, 1111 ... 9999, ten starts, all fall to 0 |
| Every other start ends at 6174 | Worked out: all the other 9,990 were tried, and none fails |
| In seven turns or fewer | Worked out: the longest needs 7 (2,184 starts do), and 6174 itself needs none |
| Keep every zero in its seat | Worked out with four places each time: 2111 - 1112 = 0999, then 9990 - 0999. If the zero is dropped, 999 - 999 = 0 and it fails |
| 3, 5, 7, 9: 9753 - 3579 = 6174, one turn | Worked out |
| Six one seven four is six thousand, one hundred and seventy-four | Place value: 6000 + 100 + 70 + 4 |
| The last shuffle was the first time Potli saw another ending | Story: nobody had tried four digits all the same before today |

The pier, the machine, its prizes and all characters are invented. The film does not say who Kaprekar was. If a teacher wants a line about him, take it from the chapter.

### What the machine shows, line by line

| Line | In | Biggest - smallest | Out |
|---|---|---|---|
| 3-4 | 8 9 3 5 | 9853 - 3589 | 6264 |
| 5 | 6 2 6 4 | 6642 - 2466 | 4176 |
| 5 | 4 1 7 6 | 7641 - 1467 | 6174 |
| 5-6 | 6 1 7 4 | 7641 - 1467 | 6174 |
| 8-9 | 1 1 3 5 | 5311 - 1135 | 4176 |
| 9 | 4 1 7 6 | 7641 - 1467 | 6174, then 6174 again |
| 11 | 6 1 7 4 | 7641 - 1467 | 6174, round and round |
| 12 | 7 7 7 7 | 7777 - 7777 | 0000 |
| 13 | 2 1 1 1 | 2111 - 1112 | 0999 |
| 15 | 3 5 7 9 | empty rails, nothing shown | empty |
| 16 | 3 5 7 9 | 9753 - 3579 | 6174 |

## 9. Who and where

**Place:** a long, bright seaside pier, white with coral and sky-blue woodwork, palms on the shore, a round pavilion at its end. An imaginary town.

**People, sheet 1 (12 poses, blank faces):**
- Sahil, 11, navy-and-white striped T-shirt, coral shorts, short curls: sad with empty hands; very sure, finger up; arms out and dripping; turning round; cheering.
- Pihu, 11, sunny-yellow top, sky-blue dungarees, high ponytail: hands on hips; choosing with one hand up; arms out and dripping; turning round; cheering.
- The keeper, a cheerful woman of about forty, red-and-white striped blazer, straw hat, cream trousers: presenting; leaning in to ask.

**Places, sheet 2 (4):** the pier; the round pavilion inside, with a big empty wall for the machine; the pavilion's roof and the sea in late gold light; the end of the pier and beach from high up.

**Drawn in code:** Potli (fat white body, short legs, a giant orange beak that opens like a suitcase, half-shut eyes, a tiny tuft), his umbrella, the Great Shuffler (brass and coral, lamps like eyebrows, a little captain's hat, a trumpet for the foam), buoys, rails, foam, beach balls, net, gulls, clouds.

**Nobody walks.** Between shots people have simply been placed anew. Potli hops, slides and falls. Buoys, balls, foam and camera travel.

### Words and numbers on screen, and what they are written on

| Line | Words | Written on |
|---|---|---|
| 0, 1 | 6174 | the inside of Potli's lower beak, seen when it opens |
| 2 | four empty round shapes, no words | the machine's four glass seats |
| 3, 8 | 9000; 100 | a chalk slate hanging from the machine: the guess |
| 3-16 | the digits | round painted wooden buoys, one digit on each |
| 4-16 | - and = | two brass levers on the machine, between the rails and the seats |
| 4 | biggest; smallest | two enamel signs, one at the end of each rail |
| 6, 9 | 6174 | the four buoys in the seats, lit from behind |
| 13 | 5200, 2026, 2111, 5355, 4321, 2246, 2358 | the sails of small toy boats on the water |
| 13 | Magic Number of Kaprekar | a cloth banner unrolled by gulls above the 6174 buoys |
| 15 | 3 5 7 9 | four buoys, waiting |
| 17 | 6174 | the inside of the beak, as in line 0 |
| 18 | 6174 | the brass counter on the machine, as the balls fall out |

### Shots, by line, with the word they land on

- **0** Potli full face, sea behind. The keeper leans in and asks. Beak open on "Six". On "wrong" a fish on the railing shakes its head. On "prize" the camera whips to a shining mountain of balls behind the machine's glass.
- **1** A ball, red, white and yellow. He sits on "sits". It goes flat on "Pffft". Sahil holds out two empty hands, the flat ball lies over them. The bow lands on "Six".
- **2** Fly along the pier to the pavilion. On "Shuffler" the machine wakes: lamps, hat, seats. On "four digits" four buoys drop into the seats. On "and..." a drop of yellow foam falls from the trumpet, and the keeper moves one step's width away between two cuts.
- **3** Buoys 8, 9, 3, 5 land on their words. The slate: 9000. Potli jumps behind their backs on "Six".
- **4** Top rail: 9, 8, 5, 3 hop into place on the spoken digits. Lower rail: 3, 5, 8, 9. "Take away": the rails press together. 6, 2, 6, 4 roll into the seats one by one.
- **5** One continuous shot, each round quicker than the one before. New buoys on every spoken digit. On the second "Again" the same four roll out. On "stuck" the machine shrugs with its lamps.
- **6** The buoys glow. The slate says 9000, and falls down. Slow push past Sahil's shoulder to Potli. The umbrella opens on "umbrella".
- **7** Trumpet, foam, silence. Foam slides off on "pudding".
- **8** Pihu, clean and confident, beside the pudding. Buoys 1, 1, 3, 5. The slate: 100. Three tries by Potli, one on each short sentence.
- **9** Wheels fast. The umbrella is already open at "Four one seven six". The big trumpet on "Sploosh". Two puddings, two cherries.
- **10** The two sets of first buoys, 8935 and 1135, lie left and right. Both slide into the same 6174. On "Slowly" the turn.
- **11** Inside the machine. 6174 goes in and splits into 7641 above and 1467 below; they press together, 6174 comes out, and the track bends round to where it began. The camera rides round once on "itself".
- **12** Four sevens on both rails, exactly alike. Press: an empty puff on "nothing". Hat off on "Hic". Four buoys that are all the same bounce back out of the seats on "must not".
- **13** The pavilion floor becomes a round pool with seven rings. A boat in each ring; at every turn a boat moves one ring in and its sail shows the next number. All reach 6174 in the middle. On "zero" the close-up of 0999 and the safety belt.
- **14** Late gold light on the roof. Potli asleep, below him the glow of 6174 through the glass. On "helping" the two friends look up at him, and he pulls a wing over them both like a blanket.
- **15** Four buoys, two empty rails, a swinging pendulum. No order, no answer. Three seconds.
- **16** Beak, buoys, lamps and both friends together on "Six". Rails: 9753 and 3579. The trumpet scare on "umbrella". Streamer on "win".
- **17** The keeper leans in. Pihu opens her mouth. The beak on "faster". Hold: his mouth opens, 6174 inside it, and no sound. The viewer says it.
- **18** One ball on each "Boing". The counter races to 6174 on the full number. The mountain grows, a net along the railing keeps every ball out of the sea. On "sit" he sits. Pffft. End card on the pavilion's banner: "Biggest take away smallest. Again and again: 6174."

### Must be right

- Always four buoys in a row, a zero included. 0999, never 999.
- Top rail falling, lower rail rising, top take away lower. Never the other way round.
- The digits in a rail are the digits from the seats: nothing is added or lost on the way.
- Two different buoys may carry the same digit (6264, 5311): draw both.
- No answer and no ordered digits in line 15.
- In line 13 the ring number is the number of turns left: 5200 needs 7, 2026 needs 6, 2111 needs 5, 5355 needs 4, 4321 needs 3, 2246 needs 2, 2358 needs 1. The boats in the inner rings wait. The chain of 5200: 5175, 5994, 5355, 1998, 8082, 8532, 6174.
- Do not draw 6174 separate balls and claim it. The counter gives the number.
- The foam is a soft, bright-yellow bubble foam that never covers a mouth or nose for longer than a blink. Both laugh under it.
- Potli is free: no cage, no string, nobody feeds or touches him.
- The guess costs nothing. No coins, no tickets, no betting.

## 10. Ideas not used

- **The lift that stops at one floor:** any four buttons, always the same door. Clear, but lifts and floors are in other films.
- **Four quarrelling stones in a river:** they race down to a whirlpool that nobody can leave. A lovely picture of "stuck", and it lives on as the pool of boats in line 13, but there was nobody to laugh with.
