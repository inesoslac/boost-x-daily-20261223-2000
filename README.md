# boost-x-daily-20261223-2000

[![Bounty Badge](https://make.fun/badge/boost-x-daily-20261223-2000.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000)
[![Rank Badge](https://make.fun/badge/boost-x-daily-20261223-2000/inesoslac/boost-x-daily-20261223-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000)
[![Reward Badge](https://make.fun/badge/boost-x-daily-20261223-2000/inesoslac/boost-x-daily-20261223-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000)

## Overview

This entry consists of four quote posts listed in `POSTS.json`. The entry is scored based on the total number of reposts, quotes, and likes these posts accumulate after being entered into the bounty.

## How to run

To run the validation and copy the posts to an output directory, use the following command (requires Node 22.6+ for native TypeScript support):

```bash
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node --experimental-strip-types main.ts
```

If your Node version does not yet support `--experimental-strip-types`, you can use a TypeScript runner like `tsx`:

```bash
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out npx tsx main.ts
```
