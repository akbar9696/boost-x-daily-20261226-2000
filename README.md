# Lemonade Cushion Chime

[![make.fun · boost-x-daily-20261226-2000](https://make.fun/badge/boost-x-daily-20261226-2000.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261226-2000/akbar9696/boost-x-daily-20261226-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261226-2000/akbar9696/boost-x-daily-20261226-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000)

Entry for make.fun's Boost-X round `boost-x-daily-20261226-2000` ($100 pot, 50 paid places, entries close 28 December 2026 03:00 WIB).

Four quote posts from the public X account [@dioowryyy](https://x.com/dioowryyy), each quoting a different recent [@makefunai](https://x.com/makefunai) post, each in its own words carrying `@makefunai`, the bounty link and the play code `makefun-lemonade-cushion-chime`. The same account likes every make.fun post quoted, kept until results are out.

`POSTS.json` names the four quote addresses. `main.ts` (Node 22, standard library only, no network) validates that list — at most four unique `x.com/dioowryyy/status/<id>` addresses — and copies it to the output directory:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Score is what the posts gain after entry: 2 points per repost and per quote (quotes capped at a quarter of likes gained) plus 1 per like, summed over the four posts.

MIT licensed. Built with an AI coding agent; transcripts are uploaded with the submission.
