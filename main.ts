// Main entry script for the make.fun news image bounty. Say hello to Node's stdlib.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Find this script's own directory; no relative-path orders are needed.
const ownDir = fileURLToPath(new URL('.', import.meta.url));

// Destination that receives the whole batch of generated files.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Ensure the destination exists, creating every missing parent directory.
mkdirSync(outDir, { recursive: true });

// Place the single image into its dedicated output slot.
copyFileSync(join(ownDir, 'entry.png'), join(outDir, 'entry.png'));

// Log the copied image's byte size exactly once.
const { size } = statSync(join(outDir, 'entry.png'));
console.log(`entry.png: ${size} bytes`);
