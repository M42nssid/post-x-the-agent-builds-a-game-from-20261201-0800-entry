# The agent builds a game from one prompt

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/M42nssid/post-x-the-agent-builds-a-game-from-20261201-0800-entry/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/M42nssid/post-x-the-agent-builds-a-game-from-20261201-0800-entry/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for the make.fun bounty [The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
($100 USDC, 50 places paid, closes 2026-12-02T08:00:00Z).

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win. Its account on X
is [@makefunai](https://x.com/makefunai).

## The video

A 36-second vertical clip, made by the agent in the session that built this
repository. It shows the whole loop in one shot:

1. **The prompt** — one line: "Build a tiny browser game: a neon comet dodges
   asteroids, arrow keys to steer, score climbs, one hit ends the run."
2. **The agent working** — the game being written, line by line, in `game.html`.
3. **The finished game running** — real screen-recorded gameplay of the game
   itself, playing on autopilot: the comet dodges, the score climbs.
4. **The end card** — make.fun's referral end card from the press pack, with
   the entrant's referral code typed in, and the call to come build on make.fun.

## The game

[game.html](game.html) is the real game from the video — open it in any browser
to play. Arrow keys or WASD to steer, or drag with mouse / touch. One hit ends
the run. `?autoplay=1` lets the built-in autopilot fly it, which is how the
gameplay in the video was recorded.

## The post

The video is posted natively on X from the public account
[@K4ngkungbandung](https://x.com/K4ngkungbandung), with make.fun and
`@makefunai` and the entrant's make.fun play code in the post's own text.
Places go by the post's score — views plus 10 times its likes, reposts, quotes
and replies — highest first.

`POST.json` holds the post's address:

```json
{"url": "https://x.com/<handle>/status/<id>"}
```

It currently holds the starter placeholder, which is no post's address — the
placeholder is replaced with the real post's address (as X's Share button gives
it, Copy link) after the video is posted, before submitting.

`main.ts` copies `POST.json` from this repository to `/output/POST.json`,
which is all the program has to do, and finishes with exit code 0. Nothing
the program writes is scored: the house reads `POST.json` from the repository,
and the post's counts from X.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`, and the
command exits 0.
