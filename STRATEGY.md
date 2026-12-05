# Strategy — "A Message to My Brother, Never Sent"

One-page note for this make.fun entry: a free-verse draft of a message the speaker composed and did not send. It never names the quarrel, asks for forgiveness, or resolves.

## The poem's approach

**The unsent message is felt through objects, never explained.** The rift appears only as residue: split tools, a truck leaving, a phone face-down. No line states the cause, the elapsed time, or whether either brother wants repair.

**Direct-address draft frame.** "Brother —" sets the mode as a message to one person, not a public lyric. The present-tense typing stanza — "I type your name. / Delete it. / Type it again." — places the poem inside the act of composition. The poem is the draft it describes: addressed, unfinished, unsent.

**Typing/deleting motif.** Those three lines are the only overtly digital action, and they stall. That stall is the emotional engine: intention without transmission. The porch phone completes it — "its little green light / going out" is a message not arriving, rendered as a notification dying.

**Object chain.** Split tools → truck → tire tracks → taillights → hammer → phone → kept hammer. The father is absent but grammatically present: "Dad's tools," "his palm," "he swung." The last line, "I kept the hammer," quietly contradicts the first stanza's symmetry — the tools were divided, but one was not given up. That is the poem's only confession, and it is not explained.

## Judge criteria, in order

1. **Theme fit.** The brief asks for a last message never sent. The entry performs non-sending through the typing stanza and the dying phone, and ends without transmission. No device is needed to make it a message; the poem is one.

2. **Feeling.** Grief and stubborn distance are carried by restraint, not declaration. The poem avoids "I miss you," "I'm sorry," and "I should have." Feeling surfaces in small admissions: deleting the name, reaching for the hammer, keeping it. The withheld reconciliation is the point; the last line reads as loyalty confused with injury.

3. **Imagery.** Specific, domestic, load-bearing: the sprinkler ticking "its slow clock over the driveway," taillights thinning "to red," the hammer's taped handle "polished by his palm," the claw that "bites a nail / and pulls it clean," the porch phone's green light going out. Each image does narrative work. The hammer also characterizes the father through use — "both hands, one grunt, / and the bolt gave" — without portrait or eulogy.

4. **Rhythm/language.** Short, end-stopped sentences, fragment stanzas, sparse functional enjambment ("The sprinkler ticked / its slow clock"). Repetition is controlled: "Type it again" mirrors the act; "the one with the taped handle, / ... / the one he swung" builds anaphora toward the father's competence. Diction is plain and monosyllabic at the turns ("the bolt gave," "I kept the hammer"), letting the last line carry weight. Blank lines separate movements: departure, draft, father, need, phone, retention.

5. **Originality.** The situation is ordinary — a death, a divided shop, an estranged brother — but the entry refuses the usual beats: no funeral, confrontation, apology, or reconciliation. The hammer is not a symbol the poem explains; it is a tool with a taped handle that the speaker secretly kept after a fair division. The ending reverses the premise instead of softening it. No lines are quoted or adapted.

## Iteration process

- **Draft.** Built object-first: truck, hammer, and phone were chosen as the three facts the speaker cannot say aloud, then arranged into a message frame. Early drafts explained more; the direction was to remove it.
- **QA review.** An independent review scored the draft **8.5/10**, leaving headroom rather than declaring it finished. That score applies to the reviewed draft; no re-score is claimed.
- **Polish pass.** Line-level only: stanza breaks, articles, line lengths, the closing turn. The architecture — objects, direct address, typing motif, withheld explanation — stayed intact. The post-polish text is what `main.ts` emits.

## Gate compliance

| Gate | Status |
|---|---|
| 653 characters | Exactly **653**, including the trailing newline. Counted by extracting the `poem` literal from `main.ts`; zero headroom, so any added character fails. `main.ts` also logs `poem.length` on run as a visible guard. |
| English | English throughout. The only non-ASCII characters are two em dashes used as punctuation. |
| Original | Written for this entry; no quoted, adapted, or borrowed lines. |
| Stdlib only | Imports only `node:fs` (`mkdirSync`, `writeFileSync`). No dependencies. |
| Writes only `/output/entry.txt` | The sole file write is `writeFileSync('/output/entry.txt', poem, 'utf8')`. `mkdirSync('/output', { recursive: true })` creates the required directory; `console.log` writes to stdout, not a file. No other filesystem mutation. |
