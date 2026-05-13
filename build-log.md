# TownBuilder 2 — Build Log

**Project:** TownBuilder 2
**Spec Version at Start:** 1.0
**Total Phases:** 42
**Purpose:** Session record + dataset for deriving `claudebasedgamebuilding.md`

---

## Section 1 — How To Use This File

Fill in one phase block immediately after that phase's build session ends — while the session is still fresh. Do not fill in from memory days later.

**When to fill it out:** After the artifact for that phase is confirmed working (or confirmed stuck), before closing the conversation.

**How to fill it out:**

1. Copy the test criteria count (Y) from the pre-filled block — do not change it.
2. Run through your test list and count how many passed on the first generated output. Record as "X of Y passed on first try."
3. Fill every field. If a field doesn't apply, write "N/A — reason."
4. For **Prompt approach**: record the actual phrasing or strategy used — what context was pasted in, how the phase was framed. This is the most important field for methodology repeatability.
5. For **Spec gaps found**: note anything the spec left ambiguous or underspecified that caused Claude to guess. These feed directly into better spec-writing on future projects.
6. Add a row to the cross-phase pattern tracker in Section 3 using the same data.
7. For the **Recommendation** field: use the Category tag to assign it to a Section 4 heading, then paste the full insight into that section immediately — do not batch this for later.

**One rule:** This file is append-only. Do not edit completed phase blocks after they are filled in. Corrections go in the next phase's "Breakage introduced" field.

---

## Section 2 — Phase Log Blocks

---

### Phase 1 — Constants

---

#### Phase 1a — BLDG_DEF: Shape & Upgrades

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did all 8 BLDG_DEF entries match the spec's upgrade tables exactly?`
**Unprompted additions:** `Did Claude add any entries, fields, or upgrade keys not in the spec?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `N/A (first phase)`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about how Claude handles large constant objects or upgrade table definitions.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 1b — BLDG_DEF: Behavior + Supporting Constants

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did maxWorkers formulas and CRAFT_DESTINATION values match the spec exactly?`
**Unprompted additions:** `Did Claude add any constants or citizen names not specified?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did anything in Phase 1a change?`
**Test pass rate:** `X of 6 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about inline function definitions inside constants, or maxWorkers formula reliability.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 1c — INITIAL_STATE: People & Buildings

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did citizen stats, equipment nulls, building upgrade keys, and group inventory sub-keys match the spec exactly?`
**Unprompted additions:** `Did Claude add any citizens, buildings, or inventory keys not in the spec?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did anything in Phases 1a–1b change?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about nested state initialization or group inventory key naming.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 1d — INITIAL_STATE: Resources & Meta

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did all resource values, version number, and tracking field defaults match the spec?`
**Unprompted additions:** `Did Claude add any fields not in the spec?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did anything in Phases 1a–1c change?`
**Test pass rate:** `X of 6 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about complete state initialization or field default values.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 2 — Game State Factory & Validation

---

#### Phase 2a — createInitialState

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the deep copy preserve all nested objects and arrays without referencing INITIAL_STATE?`
**Unprompted additions:** `Did Claude add any logic beyond copying?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did anything in Phase 1 change?`
**Test pass rate:** `X of 4 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about deep copy strategies in single-file artifacts.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 2b — validateSave

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the validation checks match the spec's minimum field list exactly — no more, no less?`
**Unprompted additions:** `Did Claude add extra validation checks beyond the spec?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did anything in Phase 2a change?`
**Test pass rate:** `X of 4 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about validation function design or error message conventions in artifacts.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 3 — Pure Logic Functions

---

#### Phase 3a — calcMaxPop + scaledCost

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did both formulas match the spec exactly?`
**Unprompted additions:** `Did Claude add helper functions or extra logic?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did anything in Phases 1–2 change?`
**Test pass rate:** `X of 6 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about Math.pow/Math.ceil reliability or calcMaxPop filter patterns.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 3b — calcSpoilage + calcGuardStrength

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did spoilage use strict > threshold (not >=)? Did guard strength use the exact statScore formula?`
**Unprompted additions:** `Did Claude add any extra conditions or bonus types?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did anything in Phase 3a change?`
**Test pass rate:** `X of 6 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about conditional threshold logic or multi-factor reduce patterns.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 3c — calcProd: Farm, Lumberyard, Mine

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did each resource building formula match the spec? Were tool bonus checks correct?`
**Unprompted additions:** `Did Claude add any bonus types or conditions not in the spec?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did anything in Phases 3a–3b change?`
**Test pass rate:** `X of 6 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about per-worker reduce patterns, tool bonus checks, or Mine random gold reliability.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 3d — calcProd: Tavern, Market, {} Returns + calcAllProd

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did Tavern and Market formulas match the spec? Did calcAllProd handle {} returns without NaN?`
**Unprompted additions:** `Did Claude add any bonus types or aggregation logic not in the spec?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did anything in Phases 3a–3c change?`
**Test pass rate:** `X of 6 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about || 0 guard patterns in aggregation loops, or Tavern/Market formula accuracy.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 4 — Turn Resolution

---

#### Phase 4a — nextTurn: Immutability, Crafting, Production & Consumption

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did steps 1–5 and 10–11 match the spec order exactly? Was the event slot a clean no-op stub?`
**Unprompted additions:** `Did Claude add population logic, log writing, or event selection ahead of schedule?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did anything in Phases 1–3 change?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about immutability patterns, crafting queue decrement, or consumption calculation.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 4b — nextTurn: Population, Citizen Removal & Trade Reset

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did growth check run after food consumption? Did removal follow unassigned-first order? Were starveStreak/happyStreak left untouched?`
**Unprompted additions:** `Did Claude add win/loss conditions or streak tracking?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did anything in Phase 4a change?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about citizen removal order, equipment return logic, or food-then-growth sequencing.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 4c — nextTurn: Log Entry, Log Cap & pendingBuilt

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the log entry contain all required keys with correct names? Was pendingBuilt correctly read then reset?`
**Unprompted additions:** `Did Claude add extra log fields or auto-save logic?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did anything in Phases 4a–4b change?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about log entry shape reliability, slice(-40) cap behavior, or pendingBuilt reset patterns.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 5 — Events System v1

---

#### Phase 5a — Event Pool Definitions

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did all three pools match the spec event lists exactly — correct IDs, fx values, weights, and optional fields?`
**Unprompted additions:** `Did Claude invent any events not in the spec?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did anything in Phases 1–4 change?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about event object shape reliability or pool size accuracy.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 5b — pickEvent: Selection, Pool Merging, Cooldown & Requires Filter

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did pool merging use correct thresholds? Did requires filtering work as a hard exclude (not weight modifier)?`
**Unprompted additions:** `Did Claude add extra filtering logic not in the spec?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did anything in Phase 5a change?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about weighted random selection patterns or pool threshold logic.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 5c — applyEvent: fx, Flags & spawnCitizen

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did flag set/clear work correctly? Did spawnCitizen use the name pool and cap check as specified?`
**Unprompted additions:** `Did Claude add mitigation logic ahead of schedule?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did anything in Phases 5a–5b change?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about flag mutation patterns or citizen spawn name pool exhaustion handling.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 5d — Mitigation Stack + nextTurn Integration

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did mitigation apply vault → watchtower → guards in correct order? Did nextTurn integration preserve existing step order?`
**Unprompted additions:** `Did Claude add extra mitigation layers or conditions?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did integration alter any Phase 4 turn resolution behavior?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about chained mitigation logic or event integration into ordered turn resolution.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 6 — Navigation Shell

---

#### Phase 6a — Navigation Container & Page Routing

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did navigation match the 5-page spec exactly (correct names, correct order)?`
**Unprompted additions:** `Did Claude add the resource bar or any page content ahead of schedule?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase change any logic from Phases 1–5?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about scroll-snap behavior in artifacts, dot indicators, fallback tab patterns, or 700px max-width layout.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 6b — Resource Bar & Touch Targets

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the resource bar match the spec's 6 resource + turn layout exactly?`
**Unprompted additions:** `Did Claude add End Turn, a save button, or any page content?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter Phase 6a navigation behavior?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about resource bar layout patterns, touch target enforcement, or horizontal overflow at narrow widths.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 7 — Dashboard Page

---

#### Phase 7a — End Turn & State Connection

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the End Turn wiring match the spec's async state mutation pattern (single setState call)?`
**Unprompted additions:** `Did Claude add the Chronicle, turn summary panel, or AI narrator call?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter Phase 6 navigation or resource bar behavior?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about End Turn state wiring, busy state patterns, or post-turn navigation.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 7b — Turn Summary & Chronicle

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the turn summary and Chronicle match the log entry shape from the spec (all delta keys present)?`
**Unprompted additions:** `Did Claude add win/loss banners, alerts, or save UI?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter Phase 7a End Turn behavior?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about turn summary display, Chronicle rendering, or derived-value (calcMaxPop) display patterns.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 8 — Resource Buildings UI

---

#### Phase 8a — Build Section & Card Display

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the Build section and card layout match the spec's Construction UI description?`
**Unprompted additions:** `Did Claude add worker assignment, upgrade buttons, or detail links ahead of schedule?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter Dashboard or navigation behavior?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about building card components, construction UI placement, afford-check patterns, or multi-building rendering.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 8b — Worker Assignment UI

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the assignment UI match the spec's worker assignment description? Was the available list filter correct?`
**Unprompted additions:** `Did Claude add upgrade buttons, detail links, or group inventory actions?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter Phase 8a build or card display behavior?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about available-worker filtering, derived unassigned count patterns, or pendingBuilt update wiring.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 9a — Town Buildings UI

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the output match the spec without deviation? Note any fields, values, or structures that differed.`
**Unprompted additions:** `Did Claude add anything not in the spec or phase prompt? List them.`
**Corrections needed:** `How many rounds of back-and-forth fixes? Briefly describe what each round addressed.`
**Breakage introduced:** `Did this phase break anything established in Phases 1–8?`
**Test pass rate:** `X of 6 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly — prompt approach, output quality, specific wins.`
**What went wrong:** `Describe failures, mismatches, or unexpected behavior.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about Tavern/Market/House rendering, happiness display, or per-category page patterns.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 9b — People Page

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the output match the spec without deviation? Note any fields, values, or structures that differed.`
**Unprompted additions:** `Did Claude add anything not in the spec or phase prompt? List them.`
**Corrections needed:** `How many rounds of back-and-forth fixes? Briefly describe what each round addressed.`
**Breakage introduced:** `Did this phase break anything established in Phases 1–9a?`
**Test pass rate:** `X of 4 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly — prompt approach, output quality, specific wins.`
**What went wrong:** `Describe failures, mismatches, or unexpected behavior.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about citizen list rendering, assignment-status display, or guard/worker label consistency.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 10 — Upgrade System

---

#### Phase 10a — Upgrade UI & Disabled States

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did all 6 building types' upgrade keys, max values, and costs match the spec tables exactly?`
**Unprompted additions:** `Did Claude add Blacksmith/Barracks upgrades, tooltips, or confirmation dialogs?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter worker assignment or production display behavior?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about scaledCost reliability, max-level cap enforcement, or upgrade button disable-state patterns.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 10b — Upgrade Effects

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did all upgrade effects match the spec formulas — calcProd reading upgrade levels, calcMaxPop reading House rooms?`
**Unprompted additions:** `Did Claude add Blacksmith/Barracks upgrade effects or Market vault effects ahead of schedule?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter Phase 10a upgrade button or cost behavior?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about immediate production update patterns, calcMaxPop propagation to Dashboard, or happiness upgrade wiring.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 11 — Blacksmith + Crafting Queue

---

#### Phase 11a — Blacksmith Build, Card & Queue Display

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the Blacksmith card layout and craft button costs match the spec exactly?`
**Unprompted additions:** `Did Claude add queue resolution logic or Barracks ahead of schedule?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter Phase 10 upgrade behavior or page 1 content?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about craftingQueue initialization at build time, queue display patterns, or forge upgrade UI.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 11b — Queue Resolution & Worker/Upgrade Timing Effects

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did craft time reduction apply at queue-add time (not per decrement) as specified? Did CRAFT_DESTINATION routing match the spec?`
**Unprompted additions:** `Did Claude add a crafting history log or other unspecified UI?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter Phase 11a card display or turn resolution behavior from Phase 4?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about queue decrement integration, CRAFT_DESTINATION routing accuracy, or quench/worker timing.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 12 — Barracks + Equipment

---

#### Phase 12a — Barracks Build & Guard Assignment

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did guard assignment, slot display, and strength calculation match the spec?`
**Unprompted additions:** `Did Claude add equipment equip/unequip controls or auto-equip behavior ahead of schedule?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter Phase 11 Blacksmith card or page 2 build section behavior?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about calcGuardStrength display wiring, guard/worker labeling across pages, or strength formula accuracy.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 12b — Equipment Actions & Event Mitigation

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did equipment equip/unequip routing match the spec (barracks pool ↔ guard, never town inventory)? Did guard terminology stay consistent?`
**Unprompted additions:** `Did Claude add auto-equip behavior or combat simulation?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter Phase 12a guard assignment or guard strength display?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about equipment pool return-on-unassign logic, pool routing correctness, or end-to-end mitigation verification.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 13 — Building Detail Pages

---

#### Phase 13a — Two-Level Navigation Stack + Resource Building Detail

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the two-level stack match spec (back goes to Dashboard, not category page)? Did detail pages show correct content?`
**Unprompted additions:** `Did Claude add tool equip controls, Blacksmith/Barracks/Market detail pages, or purchase logic ahead of schedule?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did detail page navigation alter the main page navigation or any card behavior?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about two-level drill-down navigation, back-button behavior in artifact scroll containers, or selectedBuilding state management.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 13b — Tool Equip/Unequip on Resource Building Detail

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did purchase action appear on detail page as specified (not card)? Did tool equip/unequip route correctly (group pool ↔ worker, consuming iron_tools from town inventory)?`
**Unprompted additions:** `Did Claude add Blacksmith/Barracks/Market detail pages ahead of schedule?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did tool equip/unequip alter Phase 13a navigation behavior or Phase 12 barracks equipment?`
**Test pass rate:** `X of 6 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about group inventory purchase routing, tool pool management, or production display update after equip.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 13c — Building Detail Pages (Crafting + Market)

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did trade rates match spec exactly? Did Barracks equip panel match Phase 12 behavior?`
**Unprompted additions:** `Did Claude add price fluctuation, combat simulation, or other future features?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter Phase 13b navigation behavior or any card behavior?`
**Test pass rate:** `X of 6 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about trade UI implementation, Barracks equip panel consistency across card and detail page, or Blacksmith queue display in detail context.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 14 — AI Narrator + Chronicle

---

#### Phase 14a — getFlavor + Async State Mutation

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the async state mutation pattern match the spec's endTurn pattern exactly (single setGame call after API resolves)?`
**Unprompted additions:** `Did Claude add retry logic, error toasts, or Chronicle display ahead of schedule?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter turn resolution or Phase 7 End Turn behavior?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about Anthropic API call reliability in artifacts, single-setState async pattern enforcement, or model/token config accuracy.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 14b — Chronicle Display & Error Handling

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the Chronicle display and error boundary match the spec exactly?`
**Unprompted additions:** `Did Claude add retry logic, auto-dismiss alerts, or other unspecified UI?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter Phase 14a async mutation behavior or Phase 7b Chronicle rendering?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about flavor display in Chronicle, error boundary patterns in artifacts, or empty-response handling.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 15 — Events v2

---

#### Phase 15a — Pool Completeness & Flag Chains

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did all event pool entries match the spec list? Were any events missing or added?`
**Unprompted additions:** `Did Claude invent new events or flags?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter any prior event behavior from Phase 5?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about pool completeness verification, multi-condition flag chaining, or cooldown system accuracy.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

#### Phase 15b — Building Interactions & 20-Turn Stability

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did building interactions match the spec's mitigation stack order?`
**Unprompted additions:** `Did Claude add new mitigation layers or event types?`
**Corrections needed:** `How many rounds of fixes? Briefly describe each round.`
**Breakage introduced:** `Did this phase alter any prior event or mitigation behavior?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly.`
**What went wrong:** `Describe failures or mismatches.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about vault/watchtower/guard stacking accuracy, 20-turn stability edge cases, or late pool cooldown reliability.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 16a — Save / Load

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the output match the spec without deviation? Note any fields, values, or structures that differed.`
**Unprompted additions:** `Did Claude add anything not in the spec or phase prompt? List them.`
**Corrections needed:** `How many rounds of back-and-forth fixes? Briefly describe what each round addressed.`
**Breakage introduced:** `Did this phase break anything established in Phases 1–15?`
**Test pass rate:** `X of 5 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly — prompt approach, output quality, specific wins.`
**What went wrong:** `Describe failures, mismatches, or unexpected behavior.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about clipboard API reliability in artifacts, validateSave integration, or error boundary patterns.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*

---

### Phase 16b — Polish + Distribution

**Date completed:** `YYYY-MM-DD`
**Artifact status:** `working / partially working / broken`
**Spec adherence:** `Did the output match the spec without deviation? Note any fields, values, or structures that differed.`
**Unprompted additions:** `Did Claude add anything not in the spec or phase prompt? List them.`
**Corrections needed:** `How many rounds of back-and-forth fixes? Briefly describe what each round addressed.`
**Breakage introduced:** `Did this phase break anything established in Phases 1–16a?`
**Test pass rate:** `X of 6 passed on first try`
**Quality score:** `X/5 — one-line reason`
**Session length:** `Approximately N exchanges`
**Artifact size:** `Approximately N lines`
**Prompt approach:** `What context was provided to Claude? How was the phase prompt framed?`
**What worked well:** `Describe what went smoothly — prompt approach, output quality, specific wins.`
**What went wrong:** `Describe failures, mismatches, or unexpected behavior.`
**Spec gaps found:** `Was anything in the spec unclear or missing that caused confusion this phase? N/A if none.`
**Discoveries:** `Anything learned about responsive layout at 320px, share-link behavior, final file size limits, or touch target compliance at scale.`
**Recommendation for claudebasedgamebuilding.md:** `One actionable, reusable insight from this phase.`
*(Category: Spec Design Patterns / Prompt Patterns That Work / Prompt Patterns That Fail / State Shape Lessons / Logic + Formula Reliability / UI + Navigation Lessons / AI Narrator + API Integration / Testing Strategy / Distribution + Sharing)*
**Phase 17 addendum:** `Brief note on the SVG icon style used, any icons that needed revision, and whether the inline-SVG approach caused any rendering issues.`

---

## Section 3 — Cross-Phase Pattern Tracker

Update one row per phase immediately after filling in its log block above.

**Failure type shorthand:**
- `spec-drift` — Claude deviated from the spec without being asked
- `add-unsolicited` — Claude added features or code not in scope
- `formula-err` — Logic or math formula was incorrect
- `state-shape` — State shape didn't match spec
- `ui-layout` — Layout or mobile constraints broken
- `async-bug` — Async/setState sequencing error
- `nav-break` — Navigation or scroll behavior broke
- `prior-break` — This phase broke something from a prior phase
- `api-err` — Anthropic API call failed or returned unexpected shape

**Notes column:** Flag anything a future phase maintainer needs to know — a spec decision that differed from the plan, a known regression risk carried forward, or a pattern worth watching in later phases. Leave blank if nothing notable.

| Phase | Name | First-try pass rate | Correction rounds | Failure types | Notes |
|-------|------|--------------------:|------------------:|---------------|-------|
| 1a | BLDG_DEF: Shape & Upgrades | `/5` | | | |
| 1b | BLDG_DEF: Behavior + Supporting Constants | `/6` | | | |
| 1c | INITIAL_STATE: People & Buildings | `/5` | | | |
| 1d | INITIAL_STATE: Resources & Meta | `/6` | | | |
| 2a | createInitialState | `/4` | | | |
| 2b | validateSave | `/4` | | | |
| 3a | calcMaxPop + scaledCost | `/6` | | | |
| 3b | calcSpoilage + calcGuardStrength | `/6` | | | |
| 3c | calcProd: Farm, Lumberyard, Mine | `/6` | | | |
| 3d | calcProd: Tavern, Market, {} + calcAllProd | `/6` | | | |
| 4a | nextTurn: immutability, crafting, prod/cons | `/5` | | | |
| 4b | nextTurn: population, removal, trade reset | `/5` | | | |
| 4c | nextTurn: log entry, log cap, pendingBuilt | `/5` | | | |
| 5a | Event pool definitions | `/5` | | | |
| 5b | pickEvent: selection, cooldown, filtering | `/5` | | | |
| 5c | applyEvent: fx, flags, spawnCitizen | `/5` | | | |
| 5d | Mitigation stack + nextTurn integration | `/5` | | | |
| 6a | Navigation Container & Page Routing | `/5` | | | |
| 6b | Resource Bar & Touch Targets | `/5` | | | |
| 7a | End Turn & State Connection | `/5` | | | |
| 7b | Turn Summary & Chronicle | `/5` | | | |
| 8a | Build Section & Card Display | `/5` | | | |
| 8b | Worker Assignment UI | `/5` | | | |
| 9a | Town Buildings UI | `/6` | | | |
| 9b | People Page | `/4` | | | |
| 10a | Upgrade UI & Disabled States | `/5` | | | |
| 10b | Upgrade Effects | `/5` | | | |
| 11a | Blacksmith Build, Card & Queue Display | `/5` | | | |
| 11b | Queue Resolution & Timing Effects | `/5` | | | |
| 12a | Barracks Build & Guard Assignment | `/5` | | | |
| 12b | Equipment Actions & Event Mitigation | `/5` | | | |
| 13a | Two-Level Nav Stack + Resource Detail | `/5` | | | |
| 13b | Tool Equip/Unequip on Resource Detail | `/6` | | | |
| 13c | Building Detail Pages (Crafting + Market) | `/6` | | | |
| 14a | getFlavor + Async State Mutation | `/5` | | | |
| 14b | Chronicle Display & Error Handling | `/5` | | | |
| 15a | Pool Completeness & Flag Chains | `/5` | | | |
| 15b | Building Interactions & 20-Turn Stability | `/5` | | | |
| 16a | Save / Load | `/5` | | | |
| 16b | Polish + Distribution | `/6` | | | |
| **Total** | | **/207** | | | |

---

## Section 4 — claudebasedgamebuilding.md Seed

This section accumulates throughout the build. After Phase 16b it becomes the first draft of `claudebasedgamebuilding.md`. Add one bullet per phase under the appropriate heading as you go. Do not rewrite existing bullets — append only.

---

### Hard Constraints (Known Before Build Start)

These apply to every Claude artifact game without exception. They were established during TownBuilder 2 planning.

- **No `<form>` elements.** Use `onClick` and `onChange` exclusively. Forms cause silent failures or submission behavior that breaks artifact state.
- **No `localStorage`, `sessionStorage`, or `indexedDB`.** All three fail silently inside Claude artifacts. Any save system must use in-memory state only.
- **No `window.storage` for critical data.** Documented but unreliable in the artifact environment. Do not use for anything that must persist.
- **Single file output only.** All logic, styles, state, and UI must live in one `.jsx` file. Multi-file architectures are not supported.
- **No `Authorization` header in Anthropic API calls.** Artifacts inherit session authentication automatically. Adding an explicit auth header breaks the call.
- **Mobile-first layout.** Set max-width at 700px. Use `flexWrap` everywhere. Enforce 44px minimum touch targets on all interactive elements.
- **Async state + API mutation pattern.** Compute next state synchronously, make API calls, then write API results into the computed state object, then call `setState` exactly once. Never call `setState` before the API call completes if the API result needs to be stored in the same state update.
- **Export/import via clipboard as primary save mechanism.** `JSON.stringify` → `navigator.clipboard.writeText()` for export; paste → `JSON.parse` → validate → `setState` for import. No other persistence mechanism is available.
- **All derived values computed on render — never stored in state.** Population cap, unassigned citizen count, and similar values must be recalculated each render from source state. Storing derived values creates sync bugs.
- **Pure logic functions have no React dependencies.** `nextTurn`, `calcProd`, `calcAllProd`, and similar functions must be plain JS with no imports from React. This is required for testability and phase isolation.
- **Exponential upgrade costs — each level costs ~1.6× the previous.** Apply `scaledCost(baseCost, currentLevel)` using `Math.pow(1.6, currentLevel)` and `Math.ceil`. Base cost is always the 0→1 cost.
- **Schema versioned from day one.** Every save object must include `version: 2` (or the current major version). Import validation must check this field. Versioning enables future migration paths.
- **Fresh conversation per phase.** Starting each build phase in a new Claude conversation protects output quality. Long conversation contexts increase spec drift and unprompted additions.

---

### Spec Design Patterns

*Add phase-derived insights here as the build progresses.*

- [ ] To be populated from Phase Recommendation fields.

---

### Prompt Patterns That Work

*Add phase-derived insights here as the build progresses.*

- [ ] To be populated from Phase Recommendation fields.

---

### Prompt Patterns That Fail

*Add phase-derived insights here as the build progresses.*

- [ ] To be populated from Phase Recommendation fields.

---

### State Shape Lessons

*Add phase-derived insights here as the build progresses.*

- [ ] To be populated from Phase Recommendation fields.

---

### Logic + Formula Reliability

*Add phase-derived insights here as the build progresses.*

- [ ] To be populated from Phase Recommendation fields.

---

### UI + Navigation Lessons

*Add phase-derived insights here as the build progresses.*

- [ ] To be populated from Phase Recommendation fields.

---

### AI Narrator + API Integration

*Add phase-derived insights here as the build progresses.*

- [ ] To be populated from Phase Recommendation fields.

---

### Testing Strategy

*Add phase-derived insights here as the build progresses.*

- [ ] To be populated from Phase Recommendation fields.

---

### Distribution + Sharing

*Add phase-derived insights here as the build progresses.*

- [ ] To be populated from Phase Recommendation fields.
