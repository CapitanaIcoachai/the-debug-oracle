# Third-party notices

This project is released under the MIT License (see [LICENSE](LICENSE)), **except** for the files
listed below. Those were scaffolded from Reddit's official Devvit React starter template and remain
under the BSD-3-Clause licence of that template, whether or not they have since been modified here.

## Devvit React starter template

Copyright (c) 2025 Reddit Inc.
Licence: BSD-3-Clause (full text below)

Files derived from the template, including modified versions:

**Server plumbing**

- `src/server/index.ts` — Hono app and server bootstrap (modified: route wiring)
- `src/server/core/post.ts` — post creation helper (modified: post title)
- `src/server/routes/menu.ts` — subreddit menu action (unmodified)
- `src/server/routes/triggers.ts` — `onAppInstall` trigger (unmodified)

**Type declarations**

- `src/client/global.ts`
- `src/client/module.d.ts`
- `src/client/index.css` — Tailwind entry point

**Build and repository tooling**

- `vite.config.ts`
- `eslint.config.js`
- `tsconfig.json`, `tools/tsconfig.base.json`, `tools/tsconfig.client.json`,
  `tools/tsconfig.server.json`, `tools/tsconfig.vite.json`
- `.prettierrc`, `.gitignore`, `.vscode/settings.json`, `.github/dependabot.yml`
- `AGENTS.md`
- the `scripts` and `engines` sections of `package.json`

Everything else in this repository — in particular the card deck (`src/client/cards.ts`), the game
and its ON/OFF reading mechanic (`src/client/game.tsx`, `src/client/hooks/useOracle.ts`), the splash
screen (`src/client/splash.tsx`), the styling (`src/client/oracle.css`) and the documentation — is
original work, © 2026 Daniele Poerio, under the MIT Licence.

The template's `public/snoo.png` was removed in this repository: it was unused, and it is Reddit's
mascot rather than ours to redistribute.

---

## BSD-3-Clause — full text as shipped with the template

Copyright (c) 2025 Reddit Inc.

Redistribution and use in source and binary forms, with or without modification,
are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.
3. Neither the name of the copyright holder nor the names of its contributors
   may be used to endorse or promote products derived from this software without
   specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE AUTHOR AND CONTRIBUTORS ``AS IS'' AND ANY
EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE AUTHOR OR CONTRIBUTORS BE LIABLE FOR ANY
DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
(INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON
ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

---

## Runtime and build dependencies

Dependencies installed from npm (`@devvit/*`, `devvit`, `hono`, `@hono/node-server`, `react`,
`react-dom`, and the development toolchain) are **not** vendored into this repository. They are
fetched at install time and remain under their own licences, as declared in their own packages and
recorded in `package-lock.json`.
