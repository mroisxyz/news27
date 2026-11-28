// Tiny hand-off script for the make.fun news27 picture entry.
// Written for Node 22; it pulls in nothing beyond the runtime itself.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Derive the folder containing this file from the module URL.
const ownDir = fileURLToPath(new URL('.', import.meta.url));

// Allow an output override through MAKEFUN_OUTPUT_DIR; else use /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Ensure the destination exists, recursively creating missing parents.
mkdirSync(outDir, { recursive: true });

// Put entry.png from this folder into the output folder.
copyFileSync(join(ownDir, 'entry.png'), join(outDir, 'entry.png'));

// Inspect the written file and print its byte count to the build output.
const { size } = statSync(join(outDir, 'entry.png'));
console.log(`entry.png: ${size} bytes`);
