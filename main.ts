import { mkdirSync, writeFileSync } from 'node:fs';

const poem = `Brother —

we split Dad's tools.
You took the truck.
The grass has closed over the tire tracks.

That August. The sprinkler ticked
its slow clock over the driveway.
Your taillights thinned to red.

I type your name.
Delete it.
Type it again.

The hammer hangs on its nail
in the shed that still smells of kerosene —
the one with the taped handle,
polished by his palm,
the one he swung at frozen bolts:
both hands, one grunt,
and the bolt gave.

Some nights, when the house won't hold its shape,
I reach for it.
The claw bites a nail
and pulls it clean.

The phone lies face-down
on the porch step,
its little green light
going out.

I kept the hammer.
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', poem, 'utf8');
console.log(poem);
console.log(poem.length);
