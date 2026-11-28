# news27

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/mroisxyz/news27/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/mroisxyz/news27/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

## The front page

`entry.png` is an original vector-style front page for 27 November 2026. It gathers 42 stories into one glanceable sheet: a world map carries numbered pins that connect each headline to a place, the reports are grouped into 7 regions, and 10 fields give the page its structure. A date check confirms the edition is the 27 Nov 2026 one before the artwork is drawn, so the finished image always matches the intended day.

Use the numbered pins as a legend: find a numeral on the map, then look up the matching numeral in the list to see where the report came from. The map and the lists are generated together from one fixed dataset, which keeps the pins, regions, and field labels consistent on every rebuild.

## Run it

```sh
node main.ts
```

When `/output` does not exist yet the script makes it, then places `entry.png` inside and reports how large the copied file is. Set `MAKEFUN_OUTPUT_DIR` to send the image somewhere else.

---

<sub>Entered on [make.fun](https://make.fun/?ref=jhbwqchj&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>
