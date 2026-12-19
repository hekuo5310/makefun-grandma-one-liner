// Printed It, Now Call — entry for u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'Sweetheart, I liked your photo so much I printed it and put it on the fridge — now call your grandmother.';
const cap = 120;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
