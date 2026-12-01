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
// POST.json currently holds the starter placeholder address. Replace it with
// the post's address (https://x.com/<handle>/status/<id>) after posting the
// video from the public X account, before submitting.
//
// The game in the video is real: game.html in this repository is the tiny
// browser game the agent built from the one prompt in the video — a neon comet
// dodging asteroids, arrow keys to steer, score climbs, one hit ends the run.
// Open it in any browser to play; ?autoplay=1 lets it play itself.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
