// news-image-20261205 — "Sum up 5 December's world news in one image".
//
// Node 22, standard library only. The finished picture sits next to this file;
// the program copies it byte for byte into the output folder the grader gives
// it ($MAKEFUN_OUTPUT_DIR, or /output). Two runs, same bytes, every time.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), resolve(outDir, 'entry.png'));