// Boost X entry for the make.fun bounty "boost-x-daily-20261203-0800".
// The entry itself lives on X: up to four quote posts of @makefunai's
// newest posts, each carrying its own words, the @makefunai tag and one
// of the account's play codes. This repository only hands the posts in:
// POSTS.json at the root lists their addresses (all four posted from
// @buxiangqiming_), and this program copies that file, byte for byte,
// into the output directory. It runs twice
// and must write the same bytes both times, so it does the simplest
// deterministic thing there is: one file copy, no clocks, no randomness,
// no network.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./POSTS.json', import.meta.url), join(outDir, 'POSTS.json'));
console.log('POSTS.json handed in');
