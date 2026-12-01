// Entry program for the make.fun bounty "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261201-0800), Node 22, standard library only.
// It copies POST.json from the repository root to /output/POST.json and exits 0.
// That is all it has to do: the entry is the post itself — a short video on X
// about an AI coding agent building a tiny browser game from one prompt while
// you watch, ending with make.fun's referral end card and the entrant's referral
// code. The house reads POST.json from the repository, then reads the post's
// views, likes, reposts, quotes and replies from X. Nothing this program writes
// about the post is scored.
//
// POST.json names the live post (https://x.com/K4ngkungbandung/status/2127687961743646845).
// Before copying, the program reads POST.json back and checks that it parses
// as JSON and carries a non-empty string "url": a malformed post file fails
// here with a clear message instead of reaching the gate as a broken copy.
// The copy itself stays a byte-for-byte copyFileSync, so a valid POST.json
// produces exactly the same /output bytes as a plain copy would.
//
// The game in the video is real: game.html in this repository is the tiny
// browser game the agent built from the one prompt in the video — a neon comet
// dodging asteroids, arrow keys to steer, score climbs, one hit ends the run.
// Open it in any browser to play; ?autoplay=1 lets it play itself.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

const POST_PATH = join(BOT_DIR, 'POST.json');
let postText: string;
try {
  postText = readFileSync(POST_PATH, 'utf8');
} catch (err) {
  console.error(`POST.json could not be read from ${POST_PATH}: ${(err as Error).message}`);
  process.exit(1);
}
let postData: unknown;
try {
  postData = JSON.parse(postText);
} catch {
  console.error(`POST.json in ${BOT_DIR} is not valid JSON; refusing to copy it to the output`);
  process.exit(1);
}
const postUrl = (postData as { url?: unknown } | null)?.url;
if (typeof postUrl !== 'string' || postUrl.length === 0) {
  console.error(`POST.json in ${BOT_DIR} carries no non-empty string "url"; refusing to copy it to the output`);
  process.exit(1);
}

try {
  copyFileSync(POST_PATH, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
