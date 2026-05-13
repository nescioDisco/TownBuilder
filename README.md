# TownBuilder 2

> **Status: In Development** — This project is not yet playable. The build is in pre-phase planning; no game code has been written yet.

---

A turn-based medieval town-building game that runs entirely inside a Claude artifact as a single `.jsx` file. Manage resources, construct buildings, assign named citizens to work, craft items, equip your guards, and receive AI-narrated summaries of each turn — all without installation, accounts, or a server.

---

## How to Play (once released)

1. Open any Claude conversation at [claude.ai](https://claude.ai)
2. Paste the contents of `TownBuilder2.jsx` into the chat
3. Claude renders the game as an interactive artifact — no setup required
4. Progress is saved by exporting game state to your clipboard and re-importing it next session

---

## How This Project Is Built

TownBuilder 2 is constructed using a spec-driven, phase-by-phase methodology inside **Claude Code**. Each build session implements exactly one phase from the plan, outputs a complete updated `TownBuilder2.jsx`, and logs results before closing. No phase is started until the previous one is confirmed working.

The build is governed by three documents:

| File | Purpose |
|------|---------|
| `TownBuilder2.md` | Living spec — single source of truth for game design, state shape, formulas, and architecture rules. Updated after every phase to reflect actual implemented behavior. |
| `build-plan.md` | Phase reference — 42 sub-phases with goals, scope, dependencies, and test criteria. Read-only once building begins. |
| `build-log.md` | Append-only session record — tracks spec adherence, corrections, test pass rates, and discoveries for every phase. Feeds into a future methodology guide. |

`TownBuilder-v1.jsx` is included as a read-only reference for the completed first version of the game. It is not a starting point for v2.

---

## Current Status

| Phase | Focus | Status |
|-------|-------|--------|
| 0 | Design system (claude.ai/design) | Not started |
| 1a–1d | Constants & initial state | Not started |
| 2a–2b | Game state factory & validation | Not started |
| 3a–3d | Pure logic functions | Not started |
| 4a–4c | Turn resolution | Not started |
| 5a–5d | Events system | Not started |
| 6–16b | UI, narrator, save/load, polish | Not started |
| 17 | Custom icons | Not started |

---

## Technology

- **React JSX** — single file, no build step, no external dependencies
- **Claude artifact environment** — runs directly in any Claude conversation
- **Anthropic API** — used in-artifact for AI turn narration (session auth, no key required)
