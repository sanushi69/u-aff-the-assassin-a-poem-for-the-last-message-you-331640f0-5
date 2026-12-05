// A Poem for the Last Message You Never Sent
// Writes ONE poem, in plain text, to /output/entry.txt.
// No network, no extra files, no input read: the poem is the program's own work.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `Your light's been off three nights.
I typed it Tuesday, standing at my own window,
thumb over send, and did not send it.

Knocking felt like trespassing.
We had never spoken — only the nod
over bins, the wave through glass,
two people keeping the street lit for each other.

Thursday the ambulance came without its siren.
They carried you out under a blanket,
and your porch light stayed on all night,
burning for no one.

I still have the message.
Your light's been off three nights.
Are you alright?
The cursor blinks. The window stays dark.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
// The sealed gate accepts 1–1000 characters of UTF-8 text, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
const trimmed = POEM.trim();
if (trimmed.length < 1 || trimmed.length > 1000) {
  throw new Error(`poem is ${trimmed.length} characters; gate needs 1–1000`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), POEM + "\n", "utf8");
