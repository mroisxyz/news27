# news27

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/mroisxyz/news27/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/mroisxyz/news27/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

## What this entry is

`entry.png` is a deterministic, original vector infographic covering the news of 27 November 2026. It condenses 42 stories from 8 regions into 10 fields, giving a single-image overview of the day's headlines across politics, diplomacy, business, science, climate, and culture. The artwork is generated from a fixed dataset, so repeating the build produces the same image every time.

The `main.ts` script takes the finished picture and drops it into the output folder the make.fun runner looks at. The target is `/output` unless the `MAKEFUN_OUTPUT_DIR` environment variable points somewhere else, and no external packages are needed.

## Run it

```sh
node main.ts
```

If the target folder does not exist yet, it is created; afterward `entry.png` is copied and its byte count is printed.

---

<sub>Entered on [make.fun](https://make.fun/?ref=jhbwqchj&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>
