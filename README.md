# The Funniest Deadline Excuse

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/zalana28/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/zalana28/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

Entry for the [make.fun bounty "The Funniest Deadline Excuse"](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9) — one line, at most 120 characters, the funniest excuse a human gives for missing a deadline.

## The line

> The deadline passed while my toddler renamed the file 'poop_final_FINAL2' and I was too scared to open it.

106 characters, one line. A concrete human detail (a toddler, a renamed file), spoken the way a real person would say it out loud — no dog, no printer, no traffic.

## How it works

`main.ts` (Node) writes exactly that one line to `/output/entry.txt`, with a 1–120 character guard, a single-line check, a check that the line names the missed deadline, and a read-back assertion that what landed on disk is byte-identical to the line.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
