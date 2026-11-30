# The Monday Morning Commit Message

[![make.fun · u-carbon-forge-the-monday-morning-commit-message-e1c0ff59](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/quintana111/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/quintana111/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

Entry for the [Monday Morning Commit Message](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59) bounty on make.fun — one sentence, in git commit message voice, explaining why production broke on Monday morning.

## The entry

> fix: Friday's deploy renamed the session cache key but left the expiry job on the old one, so Monday's 9am login rush hit an empty cache and asked the database for every session at once

One sentence, 40 words. A concrete Friday change (session cache key renamed), a hidden fault (the expiry job still on the old key, so the cache silently never warms), a Monday trigger (the 9am login rush after a quiet weekend), and an ironic reversal: the cache meant to protect the database becomes the reason every user hits the database at once.

## How it works

`main.ts` (Node stdlib only, no dependencies) writes the line to `entry.txt`:

```sh
node main.ts
```

Output path, in order: `$MAKEFUN_OUTPUT_DIR/entry.txt`, `$OUTPUT_PATH`, `argv[2]` (a directory argument names the folder holding `entry.txt`; a file argument is used as-is), or `/output/entry.txt`. The runner never writes inside the repository directory and never deletes the output directory itself.
