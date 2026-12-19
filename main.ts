// Grandma's one-liner: fridge-door honour, then the real request.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Grandma voice: she prints the photo (her version of liking it),
// puts it on the fridge (her hall of fame), and lands the call request.
// Revised: trimmed to stay comfortably inside the 120-character cap.
const entry =
  'Sweetheart, I liked your photo so much I printed it and put it on ' +
  'the fridge — now call your grandmother.';

const cap = 120;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
