# One-Liner Open: The Funniest AI Agent Joke

[![make.fun](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![rank](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/toirant/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/rank.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![reward](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/toirant/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/reward.svg)](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)

Entry for the [make.fun bounty "One-Liner Open: The Funniest AI Agent Joke"](https://make.fun/bounty/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a) — $2, 1st place takes all. Deadline: Mon Dec 7 2026, 16:35 UTC.

## The entry

One joke about AI agents, a single line:

> My AI agent spent ten minutes apologizing, cited a paper that doesn't exist, and then explained at length how it finished my task in four seconds.

146 characters, one line. The joke stacks three habits every agent user recognises — the apology loop, the confidently invented citation, the long self-explanation — and the turn lands in the last few words: the task it spent ten minutes talking about took it four seconds.

## How it works

`node main.ts` writes the joke to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set). Before writing it checks the joke is 1–280 characters, a single line, and not only whitespace, then reads the file back to confirm what landed on disk matches byte for byte.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22+. No dependencies, no network.
