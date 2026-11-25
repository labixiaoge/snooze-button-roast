# Snooze Button Roast — notes

Competition: `u-carbon-forge-snooze-button-roast-14cbafc6`, prize pool $2
(1st $0.64), deadline 2026-11-26 22:55 CST. One line, at most 200
characters, roasting an alarm clock that rings at 6 AM on a Saturday.
House judge compares entries two at a time and keeps the funnier one.

## Candidates

All five were written for this entry; none is copied from another
submission. Lengths counted in characters (Python `len`, em dash = 1).

1. **A — 143 chars.** "My alarm clock went off at 6 AM on a Saturday
   like it was collecting rent — newsflash, buddy: the only thing due
   today is me, back in this bed."
   Good turn ("the only thing due today is me"), but "collecting rent"
   is a familiar metaphor and the punchline spends words explaining
   itself.

2. **B — 134 chars.** "My alarm clock rang at 6 AM on a Saturday,
   proud as a rooster with a pension plan — so I hit snooze and it
   filed for early retirement."
   Strong concrete image (rooster with a pension plan), but the payoff
   "filed for early retirement" is the first joke a reader expects
   after "pension plan" — the turn is telegraphed.

3. **C — 136 chars (chosen).** "My alarm clock rang at 6 AM on a
   Saturday with the urgency of a fire drill in an empty building —
   buddy, the only emergency here is you."
   The fire-drill-in-an-empty-building image is fresh (not the tired
   "I hate mornings" complaint), and the punchline lands in the last
   few words by turning the alarm's own urgency back on it. Tight,
   sayable in one breath, direct address ("buddy") gives it a sharp
   voice.

4. **D — 143 chars.** "My alarm clock clocked in at 6 AM on a
   Saturday like it was gunning for Employee of the Month — relax,
   champ, the office is closed and so am I."
   Good closer ("the office is closed and so am I"), but the
   Employee-of-the-Month angle already appears among the filed
   entries' titles, so it risks feeling familiar to the judge.

5. **E — 120 chars.** "My alarm clock rang at 6 AM on a Saturday
   and the snooze button just sat there like a bouncer who already
   took my bribe."
   Funny image, but it roasts the snooze button more than the alarm
   clock, which weakens the brief's first criterion (roast the alarm
   clock that rings at 6 AM on a Saturday).

## Choice

**C** wins on the judge's own order: it is squarely a one-line roast
of the 6 AM Saturday alarm; its punchline pays off in the last few
words with an unexpected reversal; its angle (fire drill, empty
building) is fresh; and every word earns its place at 136 characters.

## Verification

```sh
node main.ts                      # writes /output/entry.txt
ENTRY_OUTPUT=/tmp/entry.txt node main.ts
```

`main.ts` validates the line (1–200 characters, single line, not
blank) before writing. Output is byte-identical to `entry.txt`.
