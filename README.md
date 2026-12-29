<div align="center">

# LOOP ZERO

**The world resets. What you remember doesn't.**

A cinematic time-loop mystery built for the **Astra 6.3 Game Builders Challenge**.

`Gate 1 Playable Prototype` · `8 Scenes · 1 Reset Loop` · `Browser-Only (No Backend / No API Keys)`

</div>

![Loop Zero archive office — Gate 1 prototype](evidence/office.png)

## The premise

Kael Vance begins another shift at the Civil Archive. A sealed citizen record arrives at his desk. The photograph inside is his own.

Every choice leaves a trace, even when the shift resets. The desk clears and the archive forgets—only what Kael has learned carries forward.

## Core mechanic

LOOP ZERO is built around **knowledge-gated progression** inside a deterministic time loop. Players don't unlock stats or inventory; they unlock new actions by carrying discoveries across resets:

1. **Inspect** official records to uncover hidden details.
2. **Compare** documents to surface meaningful connections.
3. **Decide** whether to follow the archive's instructions.
4. **Remember** verified discoveries across resets to open new paths.

![Document comparison in the playable prototype](evidence/compare.png)

## Gate 1 scope & next phase

| Phase | Scope |
| --- | --- |
| **Gate 1 (Playable now)** | Playable proof of the core time-loop mechanic: **8 scenes**, **1 full reset loop**, **10 scripted actions**, **2 persistent memory flags** and **1 prototype ending**. Includes a deterministic state engine, replay-based local autosave, keyboard navigation and reduced-motion support. Runs entirely in the browser with no backend or API keys (local build only; not yet deployed). |
| **Next phase (Planned)** | Third-person movement, animated anime characters and an interactive 3D archive environment—built directly on top of the existing game-state engine without rewriting core logic. |

## Run locally

Tested with **Node.js 22.17** and **npm 10**. Desktop is recommended.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite to play.

| Control | Action |
| --- | --- |
| Mouse | Inspect, compare and select |
| Tab / Shift + Tab | Navigate controls |
| Arrow keys | Move between choices |
| Enter | Confirm selection |
| Escape | Pause or close menu |

## Verification

Full Gate 1 logs are recorded in [VERIFICATION.md](VERIFICATION.md).

```bash
npm test
npm run build
npm run browser
```

| Check | Result | Notes |
| --- | --- | --- |
| Automated state tests | **5/5 passed** | Deterministic state transitions |
| Production build | **Passed** | Clean Vite bundle |
| Chrome end-to-end test | **Passed** | Requires Google Chrome |
| Independent human playtest | **Pending** | Scheduled next |
| Public deployment check | **Pending** | Local build only for Gate 1 |

## Architecture

**Stack:** React · TypeScript · Vite · CSS · Web Storage

| Module | Responsibility |
| --- | --- |
| `src/story.ts` | Narrative, records and action rules |
| `src/game.ts` | Deterministic state transitions |
| `src/save.ts` | Replay-based local persistence |
| `src/main.tsx` | Gameplay interface and accessibility |
| `src/Art.tsx` | Visual presentation |

## Credits & asset disclosure

Created by [Vigneshwar Ramadoss](https://github.com/VigneshwarRamadoss).

- **AI-assisted assets:** Original project artwork and procedural sound effects were produced with AI-assisted tools and are documented in [ART_PROMPTS.md](ART_PROMPTS.md) and [VERIFICATION.md](VERIFICATION.md).
- **Fonts:** Font notices are included in `public/` under SIL OFL 1.1.
- **Licence:** No repository-wide licence has been declared.

---

<div align="center">

**LOOP ZERO** · A game about memory, choice and consequence.

</div>
