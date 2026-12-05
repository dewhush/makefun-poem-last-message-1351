import { mkdirSync, writeFileSync } from 'node:fs';

const poem = `A message I composed to my brother
and never sent, one August evening
while the sprinkler ticked its slow clock:

"I kept the hammer."

The grass has closed over the tire tracks
where we split the tools on the driveway,
your truck already loaded,
and I have not told you that I took it —
the one with the taped handle, the one
our father swung at frozen bolts,
both hands, one grunt, and the bolt gave.

I wrote that sentence, deleted the rest:
how I hung it on a nail that still smells
of kerosene, how I reach for it
when nothing else will hold,
how the claw still bites a nail and pulls it clean.

The paint has worn through to the wood
where the phone lies face-down on the porch step.`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', poem, 'utf8');
console.log(poem);
console.log(poem.length);
