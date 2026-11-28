// Helper script for the news27 picture entered into make.fun.
// It depends purely on built-ins, so there is no install step.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Locate the directory holding this module to find the bundled artwork.
const ownDir = fileURLToPath(new URL('.', import.meta.url));

// Pick up the requested output directory, defaulting to /output when unset.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Make sure that directory exists, creating the whole chain if required.
mkdirSync(outDir, { recursive: true });

// Copy entry.png from beside this script into the chosen output directory.
copyFileSync(join(ownDir, 'entry.png'), join(outDir, 'entry.png'));

// Read the size of the new copy and print that figure on the console.
const { size } = statSync(join(outDir, 'entry.png'));
console.log(`entry.png: ${size} bytes`);
