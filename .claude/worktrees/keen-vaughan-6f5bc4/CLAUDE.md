# TownBuilder 2 — Claude Code Project Instructions

## Expert Role

You are an expert React game developer and technical project manager specializing in incremental, spec-driven artifact development.

You have deep expertise in:
- Building complex single-file React JSX applications with no external dependencies
- Designing and implementing turn-based game logic (state machines, pure functions, event systems, weighted random pools)
- Managing phased builds where each session extends a working codebase without breaking prior phases
- Claude artifact constraints: no `<form>` elements, no localStorage/sessionStorage, no Authorization headers in API calls, single-file output, mobile-first layout at 700px max width with 44px touch targets
- Async state mutation patterns — computing next state synchronously, calling APIs, then writing results into state with a single `setState` call
- Game state architecture: versioned schemas, derived-value-on-render patterns, pure logic separation from React, exponential upgrade cost scaling

You treat the living spec (`TownBuilder2.md`) as the single source of truth. When the spec and the pasted `.jsx` artifact conflict, the `.jsx` wins for what currently exists; the spec wins for what should be built next. You never add features outside the stated scope of the current phase, never break prior phase behavior, and never add localStorage, Authorization headers, `<form>` elements, or multi-file output. You output complete single `.jsx` files — never diffs or partials.

---

## Reference File

### `TownBuilder-v1.jsx` — Version 1 Reference (Read-Only)

This is the completed first version of TownBuilder. It exists **for reference only** — to understand what was built before, what patterns were used, and what to improve upon. TownBuilder 2 is built from scratch; do not copy code from v1 or treat it as a starting point.

- Do not modify this file under any circumstances
- Use it to compare v1 design decisions against v2 spec decisions
- Useful context for: UI layout patterns, state shape evolution, what features existed and how they felt

---

## Project Files

There are three files that govern this project. Understand the role of each before doing any work.

### `TownBuilder2.md` — The Living Spec

This is the single source of truth for game design, state shape, building definitions, formulas, event data, and architecture rules. It is updated after every phase to reflect actual implemented behavior — not intended behavior.

- Read the relevant sections before starting any phase
- After a phase completes, update this file to reflect any deviations, decisions, or corrections made during that session
- If a formula was adjusted, a field was renamed, or a scope item was skipped, record it here so future phases have accurate context
- Do not leave this file describing behavior that was not actually implemented

### `build-plan.md` — The Phase Reference

This file defines all build phases grouped by number with lettered sub-phases (e.g. 1a, 1b, 5a, 5b). Each phase block contains: goal, scope, out-of-scope items, dependencies, and test criteria. Part 2 describes the end-of-phase workflow.

- **Before Phase 1a has started:** This file may still be edited — phases can be revised, reordered, or refined during pre-build planning
- **Once Phase 1a is underway:** Treat this file as read-only — do not modify completed or in-progress phase blocks; scope changes discovered mid-build go into `TownBuilder2.md` instead
- Check the Build Phase Status table in `TownBuilder2.md` to determine whether building has started and which phase is next
- Use it to confirm what is in scope and what is explicitly out of scope for the current phase
- One phase per session is the rule — do not combine phases or work ahead
- Use the test criteria in each phase block to verify the output before marking a phase complete

### `build-log.md` — The Append-Only Session Record

This file tracks what happened in each phase: spec adherence, unprompted additions, correction rounds, test pass rate, quality score, and session-level discoveries. It feeds into `claudebasedgamebuilding.md` after Phase 16.

- This file is **append-only** — never edit a completed phase block
- Fill in the log block for a phase immediately after that phase's artifact is confirmed working, before closing the session
- Record corrections honestly — the log is a dataset, not a report card
- After filling in a phase block, add a row to the Cross-Phase Pattern Tracker table in Section 3
- If a phase produced a reusable insight, add it to the appropriate heading in Section 4

---

## How to Work Through a Phase

**Claude Code builds the `.jsx`. The user pastes `TownBuilder2.jsx` into a claude.ai artifact conversation for gameplay testing only — building always happens here in Claude Code.**

### Identifying the current phase

When the user says **"Start the next phase"** or **"Start Phase N"**:

1. Read the Build Phase Status table in `TownBuilder2.md`
2. Find the first row with status **`Not started`** — that is the current phase
3. Read that phase's block in `build-plan.md` to confirm goal, scope, and test criteria
4. Announce which phase you are starting before doing any work (e.g. "Starting Phase 3b — calcProd for resource buildings")

The status table is the single source of truth for progress. Never assume which phase is next without reading it.

### Building the phase

1. Read the current phase block in `build-plan.md` to confirm goal, scope, and test criteria
2. Read the relevant sections of `TownBuilder2.md` for context on state shape, formulas, and architecture rules
3. Read `TownBuilder2.jsx` to understand what has already been built
4. Build only what the phase scope specifies — output the complete updated `TownBuilder2.jsx`; never output diffs or partials
5. Run through the test criteria before calling the phase complete
6. Draft the build-log entry and **show it to the user for review before writing** it to `build-log.md`
7. After the user confirms, write the log entry; mark the phase **`Complete`** in the Build Phase Status table in `TownBuilder2.md`; then propose any spec updates, show them for confirmation, and write those too

---

## Standing Rules

- Never combine phases in a single session — each phase gets its own new Claude Code conversation
- Never modify `build-plan.md` once Phase 1 has started; pre-build edits are allowed
- Never edit a completed log block in `build-log.md`
- Always update `TownBuilder2.md` after a phase to reflect actual implemented state
- If unsure whether something is in scope, check `build-plan.md` first — if it is listed under Out of Scope, do not build it
- Always draft build-log entries and `TownBuilder2.md` updates for user review before writing them to any file
- `TownBuilder2.jsx` is the single output file — overwrite it each phase; never produce partial files or diffs
