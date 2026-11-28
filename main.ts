// Hand-off utility for the news27 graphic entered on make.fun.
// It is written for Node 22 and imports nothing external.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Determine where this module sits so entry.png can be located next to it.
const ownDir = fileURLToPath(new URL('.', import.meta.url));

// Read MAKEFUN_OUTPUT_DIR, falling back to the standard /output location.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Create the target directory tree before attempting the copy.
mkdirSync(outDir, { recursive: true });

// Copy the image from this folder into the prepared destination.
copyFileSync(join(ownDir, 'entry.png'), join(outDir, 'entry.png'));

// Read the metadata of the copy and print its size in bytes.
const { size } = statSync(join(outDir, 'entry.png'));
console.log(`entry.png: ${size} bytes`);
