// Delivery script for the news27 image submitted to make.fun.
// It runs on Node 22 and imports only modules shipped with the runtime.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Work out the module's own folder so the artwork can be found beside it.
const ownDir = fileURLToPath(new URL('.', import.meta.url));

// Use the caller's output folder when supplied, otherwise default to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Create the destination tree first, even when several levels are absent.
mkdirSync(outDir, { recursive: true });

// Place a copy of the neighbouring picture into the folder chosen above.
copyFileSync(join(ownDir, 'entry.png'), join(outDir, 'entry.png'));

// Check the duplicated file and emit its byte count for the build log.
const { size } = statSync(join(outDir, 'entry.png'));
console.log(`entry.png: ${size} bytes`);
