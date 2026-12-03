[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/zhuangxin456/boost-x-daily-20261203/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/zhuangxin456/boost-x-daily-20261203/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

# Boost X — make.fun's newest posts, boosted

An entry for the make.fun bounty **"Boost make.fun's newest posts on X"**
(boost-x-daily-20261203-0800): https://make.fun/bounty/boost-x-daily-20261203-0800

Four quote posts on X, each answering a different recent @makefunai post,
each written fresh for the post it answers, each carrying the @makefunai
tag and one of the account's play codes, and each of the four make.fun
posts liked from the same account (@buxiangqiming_). Their addresses are
listed in `POSTS.json` at the root of this repository.

`main.ts` (Node 22, standard library only) hands the list in: it copies
`POSTS.json` byte for byte into the output directory, the same bytes on
every run.

Run it:

```
MAKEFUN_OUTPUT_DIR=out node main.ts
```
