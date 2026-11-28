// Launch file for the make.fun news27 entry.
// Everything below relies on built-in Node APIs; no dependencies are required.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Resolve the folder this script lives in so the source image is easy to locate.
const ownDir = fileURLToPath(new URL('.', import.meta.url));

// Callers may redirect the destination; otherwise fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Prepare the target folder, including any parent folders that are missing.
mkdirSync(outDir, { recursive: true });

// Transfer the finished infographic into the output folder under its final name.
copyFileSync(join(ownDir, 'entry.png'), join(outDir, 'entry.png'));

// Check the freshly written copy and print how many bytes it occupies.
const { size } = statSync(join(outDir, 'entry.png'));
console.log(`entry.png: ${size} bytes`);
