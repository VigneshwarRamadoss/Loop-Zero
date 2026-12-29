# Loop Zero | GPT Astra working instructions

Read GDD.md, STORY.md, GAMEPLAY.md, ART_DIRECTION.md and IMPLEMENTATION.md before editing. Respect the user’s approved decisions. Keep proposed content labelled. Ask before resolving an open creative decision that affects the current gate.

## First task

Build only Gate 1. Use provisional text and simple local artwork for the test. Start from a clean save. Prove that inspecting two records and approving Kael’s file causes an understandable erasure, a fresh desk and a newly available action. Report the state before and after. Stop expansion if the proof fails.

## Engineering boundaries

Use React, TypeScript and Vite for a static desktop web game. Keep a single deterministic state transition function, separate story data, React presentation, CSS/SVG motion and local audio. No server, database, game engine or runtime AI calls.

Keep dialogue, conditions, consequences and clue IDs in story data. Avoid hardcoded branch screens. Make decisions work without animation callbacks. Derive choice visibility and validation from the same rules. Use semantic keyboard-operable controls from the first prototype.

Before each gate, inspect the existing project and preserve unrelated work. Test the smallest changed rule, then rerun prior checks. If a check fails, record a reproducible input sequence and fix it before advancing. Report unrun checks honestly. Resume from the last verified state.

## Workflow references supplied by the owner

- [Game Jam](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/workflows/game-jam/SKILL.md) for proving a small playable loop.
- [Dialogue Systems](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/dialogue-systems/SKILL.md) for data-driven branching.
- [Gameplay Invariants](https://github.com/abagames/agentic-gamedev-skills/blob/main/.agents/skills/implementing-gameplay-invariants/SKILL.md) for testable guarantees.

The stack is the owner’s choice. Use these references as workflow guidance.
