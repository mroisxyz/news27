// Small delivery routine for the news27 graphic on make.fun.
// It targets Node 22 and pulls in no outside packages.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Resolve the script's own location to read the image sitting beside it.
const ownDir = fileURLToPath(new URL('.', import.meta.url));

// Choose the output folder from the environment or use /output by default.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Create the destination path, including any missing ancestor folders.
mkdirSync(outDir, { recursive: true });

// Send entry.png into the output folder under the same filename.
copyFileSync(join(ownDir, 'entry.png'), join(outDir, 'entry.png'));

// Get the size of the file that was written and print it out.
const { size } = statSync(join(outDir, 'entry.png'));
console.log(`entry.png: ${size} bytes`);
