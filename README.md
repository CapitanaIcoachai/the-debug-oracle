# The Debug Oracle

A card oracle for developers, built for Reddit's Developer Platform (Devvit).

Draw 5 cards from a deck of 72 — each one lands **ON** (working) or **OFF** (broken) — across a
five-stage reading: **BOOT → BUILD → DEPLOY → PROD → RELEASE**. 144 responses total, all original,
covering local LLMs, embedded/ESP32 hardware, self-hosting, git, and sysadmin life. Every card ends
with a one-line piece of advice.

Try it live: https://www.reddit.com/r/the_debug_oracle_dev

## Stack

- [Devvit](https://developers.reddit.com/) — Reddit's developer platform (Devvit Web)
- React 19 + TypeScript, Vite
- Custom CSS (namespaced under `.debug-oracle`, no external UI framework for the card engine)

## Structure

```
src/client/
  cards.ts        72 cards: keyword, ON text, OFF text, advice
  hooks/useOracle.ts   deck shuffling + draw state
  game.tsx        main expanded-view app (the reading)
  splash.tsx       lightweight inline-feed preview
  oracle.css       visual design (nebula background, ON/OFF card states)
src/server/        Devvit backend (Hono) — unused by the oracle itself, kept from the starter template
```

## Commands

- `npm run dev` — `devvit playtest`, live dev on a test subreddit
- `npm run build` — build client + server
- `npm run deploy` — type-check, lint, upload a new version
- `npm run launch` — deploy + submit for Reddit review

## Credits

Card content, game design, and the ON/OFF reading mechanic: **Daniele Poerio**, 2026 — part of the
[Capitan AI](https://capitan-ai.com) ecosystem.

Scaffolded from Reddit's official Devvit React starter template (`src/server`, build tooling,
`.github/`, base `LICENSE`) — see [LICENSE](LICENSE) (BSD-3-Clause, © Reddit Inc.) for that portion.
The card deck, game design, and client UI (`src/client/`) are original work © Daniele Poerio.
