# Loop Zero • Gate 1
29 December 2026. Local technical proof passed. Await first-time observation and owner review. Gates 2–7 UNRUN. No public build. Submission target 31 December 2026 at 18:00 IST.

Desktop recommended. Node 22.17 and npm 10 tested. Run npm ci, then npm run dev and open the printed local URL. For verification run npm test, npm run build, then npm run browser with installed Google Chrome. The browser test starts a temporary preview on 127.0.0.1 port 4191. Static output lives in dist. No backend.

- src/story.ts owns provisional records, scene text, actions and effects. src/game.ts filters eligible rules and applies a pure transition. Temporary desk tracks scene, inspections and stamp. Memory stores facts and consequential approvals.
- src/save.ts restores the versioned lz.g1.v1 event list by replaying only legal transitions. Empty list means begun, absent means new. Continue restores the checkpoint. A single approval event commits stamp, fact and history together. Retain rule compatibility or migrate saves before changing the script. lz.options survives New Game.
- src/main.tsx presents the scenes and native controls, manages focus, audio and preferences. src/Art.tsx and src/style.css supply two fixed views. tools/sound.mjs generates the five local WAV files. Tests use Node and Playwright Core.
- Tab, Shift+Tab, arrow keys between choices, Enter, Escape to pause or close. Click works throughout. The earlier-copy acknowledgement is the test boundary.
- Read the six owner documents and DECISIONS.md before further work. See VERIFICATION.md for the last passing revision and pending evidence.

## Current Gate 1 review build
The illustrated revision supersedes the SVG test. See ART_PROMPTS.md and evidence/gate1-illustrated.zip. Engine, story and storage unchanged. Await visual approval.
