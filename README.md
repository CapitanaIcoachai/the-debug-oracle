# The Debug Oracle

**Draw five cards. Each one lands positive or negative. Together they tell the story of how your
build is going to go.**

▶ **[Play it here](https://www.reddit.com/r/TheDebugOracle/comments/1vien1k/the_debug_oracle_draw_your_stack_trace/)** — it runs inside the Reddit post, no download, about a minute.

The Debug Oracle takes the old fortune-teller card spread and points it at software. A moderator
installs the app and creates a post; anyone who opens that post draws a reading. It takes about a
minute, and it is a joke about work every developer recognises.

## How a reading works

**1. You draw five cards, one at a time.** The post shows five face-down cards. You tap them in
order. There is no skill and no choice — the deck is shuffled fresh for every reading.

**2. Every card lands one of two ways: positive or negative.** Each card is a piece of developer
vocabulary — `INFERENCE`, `SOLDER JOINT`, `ROLLBACK`, `SINGLE POINT OF FAILURE`. The same word has
a good face and a bad face, and which one you get is luck:

| Card | Positive (**ON**) | Negative (**OFF**) |
|---|---|---|
| `ROLLBACK` | "Clean, fast — the safety net that actually caught you." | "No rollback plan — a fix that made things worse, with no way back." |
| `SOLDER JOINT` | "A clean joint — a connection that holds for years." | "A cold joint, a bridge you didn't mean to make, smoke that shouldn't be there." |

There are 72 cards, each with a positive and a negative face: **144 possible outcomes**, and no
card repeats inside one reading. The vocabulary covers local AI models and tooling, embedded
hardware and ESP32, self-hosting and sysadmin life, git, and debugging.

**3. The five cards land on five fixed stages, in order:** BOOT (where you start) → BUILD (first
trial) → DEPLOY (the turning point) → PROD (final trial) → RELEASE (where you arrive). That order
is what turns five random cards into a story with a beginning and an end.

**4. When the fifth card is down, the app narrates how the process will go.** Not just a list of
what you drew — a short passage: whether you start from strength or from a problem, whether the
three middle cards read as a clean build (all positive), brace-yourself (all negative), or mixed
signal, what you ship with at the end, and one line of advice taken from the final card.

### A real reading, exactly as the app writes it

> » **BOOT** — you start ON: fine-tune. Your starting strength: specialization — a model shaped
> for exactly your problem.
>
> ◆ **THE PATH** — mixed signal, ON and OFF. BUILD: debugger (OFF). DEPLOY: api key (OFF). PROD:
> root cause (ON).
>
> ● **RELEASE** — you ship OFF: single point of failure. the one server nobody backed up.
>
> \> **FINAL ADVICE:** Name your single point of failure out loud, today.

Read as a story: you begin with the one thing you have genuinely nailed, you lose the middle of
the run to a bug that hides when you look at it and a key that fails at the worst moment, you find
the real cause just in time — and you still ship resting on something only one machine, or one
person, is holding up.

The advice lines are the point of the whole app. They are ordinary debugging hygiene, and they
work precisely because they are obvious: *"Write the rollback plan before you deploy, not after."*
*"Verify the one fact you were about to trust blindly."*

**NEW READING** reshuffles the full deck and starts over, as many times as you want.

## Who it is for

Subreddit moderators who run developer, homelab, self-hosting, electronics, or local-AI
communities and want a light recurring post that their members can play with. It reads as a joke
about shared professional pain — no knowledge of the app is needed to enjoy a post, and no account
setup is needed to use it.

It is **entertainment only**. The "reading" is randomly generated. Nothing in the app predicts
anything, and the advice lines are ordinary debugging hygiene written to be funny, not
personalised guidance of any kind.

## Critical operational notes

Please read these before installing — they are short, and they are the whole operational story.

- **No configuration.** There are no settings, no API keys, no accounts to link. Install and it
  works.
- **Nothing is stored.** Each reading is shuffled and generated inside the viewer's own browser
  and disappears when they leave or start a new reading. The app saves no readings, keeps no
  scores or leaderboards, and builds no profile of anyone.
- **No data leaves Reddit.** The app calls no external service, loads no third-party analytics,
  and contains no advertising or tracking.
- **The only personal data touched is a display name.** The post's preview greets the logged-in
  viewer by their Reddit username ("Hey u/example — draw 5 cards"). That name is shown to that
  one person on their own screen and is never stored or sent anywhere.
- **Readings are private and unique.** Two people opening the same post get different cards.
  Nobody sees anyone else's reading.
- **The app never acts on your community's behalf.** It does not comment, vote, send messages,
  modify subreddit settings, or moderate anything. The only thing it ever creates is its own post,
  and only when a moderator asks for one (see below).
- **Content rating.** All card text is in English and is workplace-safe: no profanity, no NSFW
  content, no politics, no medical, legal, or financial claims.
- **Accessibility and size.** The post works on mobile and desktop, in portrait and landscape. It
  is text-and-colour only — there are no images, no sound, and no animation beyond a slow
  background gradient.

## How to install and use it

### 1. Install

Install The Debug Oracle on your subreddit from its Reddit developer page. You need to be a
moderator of that subreddit with permission to manage apps.

**On installation the app immediately creates one Debug Oracle post in your subreddit**, so that
there is something to try straight away. If you do not want that post to stay up, remove it like
any other post — it will not be recreated.

### 2. Create a post (any time after that)

Open your subreddit, open the moderator menu (the three dots **⋯** in the subreddit's top bar on
desktop, or the moderation tools on mobile), and choose:

> **Create a new post — the-debug-oracle**

The app creates a fresh Debug Oracle post and takes you straight to it. Create as many as you
like; each post is independent. This menu entry is visible to moderators only, so regular members
cannot fill the subreddit with them.

There is nothing to configure on a post. Posts do not expire and need no maintenance.

### 3. What a member does with the post

**In the feed**, the post shows the title, a one-line greeting, and a single button:
**DRAW YOUR STACK TRACE**. Tapping it opens the full reading.

**In the full view:**

1. Five face-down cards sit in a row, each marked `>_`. Tap one to draw.
2. The drawn card appears below, showing its position (BOOT, BUILD, DEPLOY, PROD, or RELEASE), the
   keyword, whether it landed **ON** or **OFF**, the text for that side, and a one-line piece of
   advice.
3. Repeat until all five are drawn. The counter under the deck tracks progress
   ("Card 3/5 — tap to draw").
4. After the fifth card, a **— READING —** panel appears: a short summary of how the five cards
   fit together, ending with the final card's advice.
5. **NEW READING** reshuffles the whole deck and starts over, as many times as they want.

That is the entire feature set. There is no other screen, no login step, no scoring, and nothing
to pay for.

### Removing the app

Uninstall it from your subreddit's app settings. Existing Debug Oracle posts stop working and can
be deleted as normal posts. Because the app stores nothing, there is no data to clean up
afterwards.

---

## For developers

The rest of this file is only needed if you want to build or modify the app.

### Stack

- [Devvit](https://developers.reddit.com/) — Reddit's developer platform (Devvit Web)
- React 19 + TypeScript, Vite
- A Hono server for Devvit's server-side hooks (post creation on install and from the mod menu)
- Custom CSS, namespaced under `.debug-oracle` — no UI framework for the card engine

### Structure

```
src/client/
  cards.ts             the 72 cards (keyword, ON text, OFF text, advice) and the 5 positions
  hooks/useOracle.ts   deck shuffling and draw state — 144 entries, drawn without repeats
  game.tsx             the expanded view: the deck, the five cards, the reading
  splash.tsx           the lightweight in-feed preview and its button
  oracle.css           visual design (nebula background, ON/OFF card states)
src/server/
  routes/menu.ts       the moderator "Create a new post" menu action
  routes/triggers.ts   creates the first post when the app is installed
```

The shuffle and the reading run entirely on the client; the server exists only to create posts.

### Commands

- `npm run dev` — `devvit playtest`, live development against a test subreddit
- `npm run build` — build client and server
- `npm run deploy` — type-check, lint, and upload a new version
- `npm run launch` — deploy and submit for Reddit review

### Credits and licence

Card content, game design, and the ON/OFF reading mechanic: **Daniele Poerio**, 2026 — part of the
[Capitan AI](https://capitan-ai.com) ecosystem.

**Licence: MIT** — see [LICENSE](LICENSE). That covers the card deck, the game and its ON/OFF
reading mechanic, the client UI (`src/client/`), and the documentation.

One exception, and it is a real one rather than a formality. This project was scaffolded from
Reddit's official Devvit React starter template, and the parts still standing on that template —
the `src/server` plumbing, the type declarations, and the build and repository tooling — remain
under the template's BSD-3-Clause licence, © Reddit Inc. Those files are listed one by one in
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md), together with the full licence text, so you can
tell which is which without reading the diff.
