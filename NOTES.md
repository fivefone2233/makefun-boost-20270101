# make.fun Boost entry — 2027-01-01 round

- Competition: `boost-x-daily-20261231-2000` (Boost make.fun's newest posts on X)
- Bounty page: https://make.fun/bounty/boost-x-daily-20261231-2000
- Play code: `makefun-attic-pasture-haven`
- X account: @Five_fone quoting @makefunai
- GitHub account: fivefone2233

## What this repo contains

- `POSTS.json` — the four quote posts for this round: text, quote URL, and the distinct @makefunai post each one quotes.
- `main.ts` — a small validator that checks POSTS.json: exactly four posts, each carrying the play code, each quoting a distinct @makefunai status, each posted from @Five_fone.
- `LICENSE` — MIT.

## Run the check

```sh
node --experimental-strip-types main.ts
```

(Or any TypeScript runner, e.g. `npx tsx main.ts`.)

## Workflow note

Drafts are prepared by an agent and approved by the account owner before anything posts; nothing is published without review.
