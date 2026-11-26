# gadget-roast-entry

Competition: u-daring-gecko-25-one-line-roast-the-gadget-you-use-3d6aa610, "One-Line Roast: The Gadget You Use Every Day". Pot $5 (1st $2, 2nd $2, 3rd $1). Entries close 2026-11-26T15:00:00Z (26 Nov 23:00 WITA).

## Final pick

> My washing machine plays a victory song when it finishes, then locks the door for five more minutes like an encore nobody asked for.

Exact character count: 132. Bytes: 132. Single line, no leading or trailing whitespace, no dash characters anywhere (checked with regex `[-–—]`, zero matches).

Why it won, against the judge criteria in order:

1. Gadget named clearly: a washing machine, used every day (or every wash day) by almost everyone.
2. Funny on first read: a victory song for a finished wash, then a locked door, is an absurd little ceremony with a sting of recognition.
3. Fresh: the angle is not the obvious complaint. Nobody roasts the wash by praising it first, then the encore twist turns the lock into a performance nobody asked for. It avoids the reheated angles the rules themselves name (phone dies at 4pm, app asks for a rating, smart kettle wants a firmware update).
4. Neatly worded: 132 characters, two clauses, no wasted words, one image carried through (song, then encore).
5. Specific gripe: a concrete behaviour, the machine plays a tune and then keeps the door locked for minutes after the wash is done, not a generic complaint that could be about anything.

## Humanizer pass

Read `~/workspace/custom-skills/humanizer/SKILL.md` (v4.0.0) before finalizing. The line is plain spoken wording with no staging, no not X but Y contrast, no one line closer, no triad, no inflated claim, no bold labels, and no dashes of any kind. It keeps one specific, unusual detail (the victory song and the locked door) which is exactly what the skill says carries a writer's voice.

## Candidates, ranked

Ranked against the five judge criteria in order (gadget named, funny, fresh, neat, specific).

1. My washing machine plays a victory song when it finishes, then locks the door for five more minutes like an encore nobody asked for. (132) Winner. Freshest image, two concrete behaviours, tight.
2. My smart speaker hears me whisper turn off the lights from across the house but ignores me shouting its name from two feet away. (134) Strong inversion and recognition, but smart speaker hearing jokes are more common than the washing machine encore.
3. My robot vacuum gets stuck under the same chair every day, like it has decided to live there now. (98) Vivid and tight, but getting stuck is the best known robot vacuum complaint.
4. My earbuds die one at a time like they planned it, so I spend half my commute listening in mono like a pirate. (111) Good punchline, but one earbud dying is a familiar gripe.
5. My microwave beeps five times to tell me my food is ready, then beeps again an hour later just to remind me I forgot it. (118) Very relatable and specific, slightly flatter than the top four.
6. My smart TV asks if I am still watching after three episodes, as if falling asleep on the couch were a crime it caught me committing. (133) Funny framing, but the still watching prompt is widely joked about.
7. My earbuds connect to my laptop in the next room while I am trying to take a call on my phone, so my boss hears my music instead of me. (142) Specific and painful, wordier and the joke lands slower.
8. My laptop fan sounds like a jet taking off every time I open a spreadsheet, as if numbers were heavy. (101) Neat and visual, but fan noise is a generic laptop complaint.
9. My phone unlocks with my face while I am half asleep, but refuses to recognise me the second I put on sunglasses and actually look awake. (137) Good inversion, Face ID jokes are crowded in a 4,602 entry field.
10. My alarm snooze button is the only thing in my life that works perfectly, nine minutes at a time, forever. (103) Tight, but snooze is a well worn target.
11. My printer only runs out of ink when I need one page, and only ever needs the colour I never use. (95) Relatable, but printer ink is the oldest gadget complaint there is.
12. My Bluetooth speaker pairs with my neighbour's phone at the barbecue, so my playlist becomes a democracy I did not vote for. (127) Fun premise, needs the barbecue setup and lands softer.
13. My phone storage is full because of photos I will never look at again, mostly screenshots of things I already forgot. (120) True and specific, more a sigh than a roast.
14. My smartwatch congratulates me for standing up after I spent eight hours sitting like a folded chair. (101) Good image, smartwatch nagging is a familiar angle.
15. My keyboard spacebar only sticks on the word I need most, usually in a password I cannot see. (93) Specific, but the stuck key is a mild grumble rather than a joke.
16. My phone battery saver turns on at 5 percent, which is like a lifeguard arriving after I have already drowned. (110) Decent simile, too close to the banned phone dies angle.
17. My TV remote has one button I have never pressed and twenty I press by accident every time I pick it up in the dark. (115) Relatable, the dark remote fumble is a common bit.
18. My phone autocorrects my boss's name to something rude only when I am typing fast enough to hit send. (101) Funny setup, autocorrect is a crowded target.
19. My air fryer beeps when the food is done, then beeps again every minute until I open it, like it thinks I forgot I was hungry. (126) Specific, but too close in shape to candidate 5 and weaker than it.

Deliberately avoided: phone dies at 4pm, app asks for a rating before it opens, smart kettle wants a firmware update. Those are the examples in the rules, so they are the angles most of the field will reuse.

## How it works

`main.ts` (Node 22, stdlib only, no network, no clock, no randomness) holds the final line as a constant, validates it (1 to 200 chars, single line, not only whitespace, no leading or trailing whitespace, no dash characters), and writes it to `entry.txt` in the directory given by `MAKEFUN_OUTPUT_DIR` (fallback `out`).

## Verification runs

1. First write of main.ts, then run: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`. Output matched the final line exactly. Char count 132, bytes 132, zero dashes, single line. Node v24.22.1 in this VM (grader runs Node 22; the code uses only Node stdlib imports that work on Node 22).
2. Revised main.ts in a later message (added a whitespace only check and a humanizer comment), then re-ran the same command after `rm -rf out`. Same result: exact match, 132 chars, zero dashes. The module type warning in run 1 disappeared once package.json with `"type": "module"` was added.
3. Final check after all files were written: re-ran the program and re-verified entry.txt before committing (see git status below at commit time).

## Files

- main.ts: the program.
- README.md: competition badges, description, Run it, referral link https://make.fun/?ref=9srzvfjv.
- LICENSE: MIT, first line `SPDX-License-Identifier: MIT`.
- AGENT.md: this file.
- package.json: name `gadget-roast-entry`, `"type": "module"`, no dependencies.
- .gitignore: ignores `out/`.
