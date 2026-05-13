# TownBuilder 2 — Build Plan

**Linked spec:** `TownBuilder2.md`
**Linked log:** `build-log.md`
**Phase count:** 42
**Rule:** One phase per session. Do not combine phases.

---

## How to Use This File

1. Read the current phase block to confirm goal, scope, and test criteria
2. Read the relevant sections of `TownBuilder2.md` for spec context
3. Read `TownBuilder2.jsx` for what has already been built
4. Build the phase — output the complete updated `TownBuilder2.jsx`
5. Draft the build-log entry, show it to the user for confirmation, then write it
6. Propose `TownBuilder2.md` updates, show for confirmation, then write
7. Repeat for the next phase

Phases 1–5 are logic only — no UI, no rendering, no React component. Phases 6+ build progressively on top.

---

# Part 1 — Phase Reference Sections

---

## Phase 0 — Design System

### Goal
Establish a visual design system and wireframe all 5 pages in claude.ai/design before any code is written. Outputs are recorded in `TownBuilder2.md` as the source of truth for all visual decisions made in Phases 6–16b.

### This phase happens entirely in claude.ai/design — not in Claude Code.

---

### First-time claude.ai/design guide

**Step 1 — Open claude.ai/design**
Go to [claude.ai/design](https://claude.ai/design) and start a new conversation.

**Step 2 — Set up a Design System**
Look for the "Set up a Design System" option, or just start with this prompt:

> "I'm building a medieval town-building mobile game UI. Create a design system with: a dark medieval color palette (deep blues, stone grays, warm golds, earthy greens), a readable font pairing that fits a game context, card styles for building cards, button styles (default, disabled, destructive), and a compact resource bar layout. Max width 700px. Mobile-first."

Review what it generates. Ask for adjustments until the palette feels right — medieval, readable, not too dark to distinguish card layers.

**Step 3 — Wireframe the Dashboard (Page 0)**
Prompt:

> "Wireframe the Dashboard page of my game using the design system we just created. It contains: town name at top, a resource bar showing Food / Wood / Stone / Metal / Gold / Happiness and a turn counter, a population display (current / max), a turn summary panel showing what changed last turn with delta values like +3 Food -2 Happiness, a prominent End Turn button, and a Chronicle section — a scrollable list of past turns."

**Step 4 — Wireframe Resource Buildings (Page 1)**
Prompt:

> "Wireframe the Resource Buildings page. At the top is a Build section showing Farm, Lumberyard, and Mine as buildable options with icon, name, and cost. Below are building cards for existing buildings. Each card shows: icon, name, worker count, current production output, assigned workers with unassign buttons, and an assign button for available workers."

**Step 5 — Wireframe Crafting Buildings (Page 2)**
Prompt:

> "Wireframe the Crafting Buildings page using the same card layout. Buildable options are Blacksmith and Barracks. Blacksmith card shows a crafting queue (item name and turns remaining) and craft buttons for Iron Tools, Iron Sword, Iron Armor with costs. Barracks card shows guards with weapon and armor slots and equip/unequip buttons per slot."

**Step 6 — Wireframe Town Buildings (Page 3)**
Prompt:

> "Wireframe the Town Buildings page. Buildable options: House, Tavern, Market. House card has no worker slots. Tavern and Market have worker assignment. Market card shows a Trade status indicator — either 'Trade available' or 'Trade used this turn'."

**Step 7 — Wireframe People Page (Page 4)**
Prompt:

> "Wireframe the People page. It lists all citizens. Each citizen row shows: name, assignment (building name or Unassigned), role label (worker or guard), and three equipment slots — weapon, armor, tool — showing the item name or a dash when empty."

**Step 8 — Wireframe the Building Detail Page**
Prompt:

> "Wireframe a Building Detail page — a drill-down from a building card. Back button at top returns to the Dashboard. Shows: building name and icon, assigned workers with an equip/unequip tool button next to each worker, current production output, upgrade options (name, current level / max, cost, description, upgrade button), and a group inventory purchase button."

**Step 9 — Collect your design system values**
In the same conversation, ask:

> "List all the design system values we used: exact hex color codes for every color, font sizes, border radius values, card padding, spacing scale, card shadow, and button styles. Format as a clean reference table I can copy."

Copy that output carefully — you will paste it into `TownBuilder2.md` in Claude Code in the next step.

---

### Outputs to bring back to Claude Code

After your claude.ai/design session, open Claude Code and do the following:

1. Fill in the "Visual Design System" section of `TownBuilder2.md` with all hex colors, font sizes, spacing, and card styles from Step 9
2. Save screenshots of all 6 wireframes somewhere accessible for your own reference during Phase 6+
3. If any wireframe showed a layout that differs from the Navigation Structure section of `TownBuilder2.md`, note it — Claude Code can update the spec to match

### Scope
- Design system: color palette, typography, card styles, button styles, resource bar layout
- Wireframes for all 5 pages and the building detail page
- Recording outputs in `TownBuilder2.md`

### Out of scope
- Custom building icons (Phase 17 — after the game is functional)
- Any code or JSX output — nothing from this phase goes into a file directly
- Pixel-perfect mockups — wireframes only; fidelity will be achieved during the build phases

### Dependencies
None — this is the first phase. Complete it before Phase 1.

### This phase is complete when
- All 5 page wireframes exist and you understand what each page should look like
- The building detail wireframe exists
- All design system values (colors, fonts, spacing) are recorded in the "Visual Design System" section of `TownBuilder2.md`

### Build report instructions
No build-log entry is needed for Phase 0 — it is a design activity, not a code phase. However, before starting Phase 1, confirm that `TownBuilder2.md` has been updated with the Visual Design System values. That is the only required output from this phase.

---

## Phase 1 — Constants

---

### Phase 1a — BLDG_DEF: Shape & Upgrades

#### Goal
Define `BLDG_DEF` with all 8 building types — correct entry shape, upgrade key/max/cost definitions, and `calcProd` stubs. No logic functions yet.

#### Scope
- `BLDG_DEF` object with all 8 building type keys: `farm`, `lumberyard`, `mine`, `blacksmith`, `barracks`, `house`, `tavern`, `market`
- Each entry: `name`, `icon`, `category`, `buildCost`, `maxWorkers` (real implementation per maxWorkers Reference table in `TownBuilder2.md`), `calcProd` stub returning `{}`, `upgrades` object with all keys, `max`, `cost`, and `desc` per spec

#### Out of scope
- `CRAFT_DESTINATION`, `CITIZEN_NAMES`, `INITIAL_STATE` (Phases 1b–1d)
- Any real logic functions
- Any React or JSX
- Any event pool data

#### Dependencies
None — this is the first phase.

#### Test criteria
- PASS: `BLDG_DEF` has exactly 8 keys: `farm`, `lumberyard`, `mine`, `blacksmith`, `barracks`, `house`, `tavern`, `market`
- PASS: Each entry has `name`, `icon`, `category`, `buildCost`, `maxWorkers`, `calcProd`, and `upgrades`
- PASS: `BLDG_DEF.blacksmith.upgrades` has keys `forge` (max 2), `quench` (max 1), `anvil` (max 2)
- PASS: `BLDG_DEF.farm.upgrades` has keys `plots` (max 3), `fertilizer` (max 2), `workforce` (max 2) with correct costs matching spec
- PASS: `calcProd` stub on every entry returns `{}` when called with any arguments

#### Build report instructions
Record in `build-log.md` — Phase 1a:
- **Spec adherence:** Did all 8 entries match the spec's upgrade tables exactly (keys, max values, costs)?
- **Unprompted additions:** Did Claude add any entries, fields, or upgrade keys not in the spec?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** N/A (first phase)
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Note any upgrade key names, max values, or costs that differed from the spec tables. Update the relevant building definition sections in `TownBuilder2.md`.

---

### Phase 1b — BLDG_DEF: Behavior + Supporting Constants

#### Goal
Verify `maxWorkers` functions return correct values; add `CRAFT_DESTINATION` and `CITIZEN_NAMES`.

#### Scope
- Confirm `maxWorkers` functions on all 8 `BLDG_DEF` entries are real implementations (not stubs) and return correct values per the maxWorkers Reference table
- `CRAFT_DESTINATION` constant
- `CITIZEN_NAMES` array (20 names)

#### Out of scope
- `INITIAL_STATE` (Phases 1c–1d)
- Any logic functions
- Any React or JSX

#### Dependencies
- Phase 1a complete and passing

#### Test criteria
- PASS: `BLDG_DEF.farm.maxWorkers({ upgrades: { workforce: 0 } })` returns `2`
- PASS: `BLDG_DEF.farm.maxWorkers({ upgrades: { workforce: 1 } })` returns `3`
- PASS: `BLDG_DEF.barracks.maxWorkers({ upgrades: { garrison: 0 } })` returns `3`
- PASS: `BLDG_DEF.house.maxWorkers({ upgrades: {} })` returns `0`
- PASS: `CRAFT_DESTINATION` has exactly 3 keys: `iron_tools → "town"`, `iron_sword → "barracks"`, `iron_armor → "barracks"`
- PASS: `CITIZEN_NAMES` has exactly 20 entries matching the spec list in order

#### Build report instructions
Record in `build-log.md` — Phase 1b:
- **Spec adherence:** Did all maxWorkers formulas match the spec table exactly? Did CRAFT_DESTINATION values match?
- **Unprompted additions:** Did Claude add any constants or names not specified?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did anything in Phase 1a change?
- **Test pass rate:** X of 6 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Note any maxWorkers formula deviations. Update the maxWorkers Reference table in `TownBuilder2.md` if needed.

---

### Phase 1c — INITIAL_STATE: People & Buildings

#### Goal
Add `INITIAL_STATE` with correct citizen and building starting data, group inventory, and town inventory.

#### Scope
- `INITIAL_STATE.citizens` — 5 starting citizens with correct names, IDs, stats, and equipment
- `INITIAL_STATE.buildings` — 2 starting buildings (farm b1 with Aldric assigned, house b2 empty)
- `INITIAL_STATE.groupInventory` — all building type pools at 0
- `INITIAL_STATE.inventory` — town inventory with `iron_tools: 0`
- `INITIAL_STATE.nextCitizenId` and `nextBuildingId`

#### Out of scope
- Resource values, event flags, turn-tracking fields (Phase 1d)
- Any logic functions
- Any React or JSX

#### Dependencies
- Phase 1b complete and passing

#### Test criteria
- PASS: `INITIAL_STATE.citizens` has 5 citizens with correct names (Aldric, Mira, Brennan, Sable, Thorne) and IDs (`c1`–`c5`)
- PASS: Each citizen has `equipment: { weapon: null, armor: null, tool: null }` and `stats: { hp: 10, defense: 5, dexterity: 5, strength: 5 }`
- PASS: `INITIAL_STATE.buildings` has 2 entries: farm (`id: "b1"`, `workerIds: ["c1"]`) and house (`id: "b2"`, `workerIds: []`) with correct `upgrades` objects
- PASS: `INITIAL_STATE.groupInventory` has `farm.farm_tools: 0`, `lumberyard.woodcutter_axe: 0`, `mine.iron_picks: 0`, `barracks.iron_sword: 0`, `barracks.iron_armor: 0`
- PASS: `INITIAL_STATE.inventory` is `{ iron_tools: 0 }`; `nextCitizenId` is `6`; `nextBuildingId` is `3`

#### Build report instructions
Record in `build-log.md` — Phase 1c:
- **Spec adherence:** Did citizen stats, equipment nulls, building upgrade keys, and group inventory sub-keys all match the spec exactly?
- **Unprompted additions:** Did Claude add any citizens, buildings, or inventory keys not in the spec?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did anything in Phases 1a–1b change?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Note any starting citizen names, building upgrade key sets, or groupInventory sub-key names that differed. Update "Starting Conditions" and "Game State Shape" in `TownBuilder2.md`.

---

### Phase 1d — INITIAL_STATE: Resources & Meta

#### Goal
Complete `INITIAL_STATE` with starting resource values, event flags, and all turn-tracking fields. Validate the full file.

#### Scope
- All resource fields: `gold`, `wood`, `food`, `stone`, `metal`, `happiness`, `turn`
- Identity fields: `version`, `townName`
- Event tracking: `eventFlags`, `lastEventId`
- Turn tracking: `tradeUsedThisTurn`, `pendingBuilt`, `log`
- Win/loss structure: `starveStreak`, `happyStreak`, `gameOver`, `gameWon`

#### Out of scope
- Any logic functions
- Any React or JSX

#### Dependencies
- Phase 1c complete and passing

#### Test criteria
- PASS: Starting resources match spec: `gold: 80`, `wood: 60`, `food: 50`, `stone: 20`, `metal: 10`, `happiness: 70`, `turn: 1`
- PASS: `version: 2`; `townName: "Ashford"`
- PASS: `eventFlags: { droughtActive: false, plagueRumor: false }`
- PASS: `starveStreak: 0`, `happyStreak: 0`, `gameOver: false`, `gameWon: false` are all present
- PASS: `tradeUsedThisTurn: false`, `lastEventId: null`, `pendingBuilt: []`, `log: []` are all present
- PASS: File is valid JS — no syntax errors when pasted into a browser console

#### Build report instructions
Record in `build-log.md` — Phase 1d:
- **Spec adherence:** Did all resource starting values, version number, and tracking field defaults match the spec exactly?
- **Unprompted additions:** Did Claude add any fields not in the spec?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did anything in Phases 1a–1c change?
- **Test pass rate:** X of 6 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Note any starting resource values or meta field defaults that differed. Update "Starting Conditions" and "Game State Shape" in `TownBuilder2.md`.

---

## Phase 2 — Game State Factory & Validation

---

### Phase 2a — createInitialState

#### Goal
Implement `createInitialState()` — a factory function that returns a deep copy of `INITIAL_STATE` ready to use as React state, without mutating the constant.

#### Scope
- `createInitialState()` — returns a deep copy of `INITIAL_STATE`; no mutation of the original constant
- Plain JS only — no React imports

#### Out of scope
- `validateSave` (Phase 2b)
- Any logic beyond copying
- Any React component or JSX

#### Dependencies
- Phases 1a–1d complete and passing

#### Test criteria
- PASS: `createInitialState()` returns an object with all top-level keys present in `INITIAL_STATE`
- PASS: Returned object is a deep copy — mutating `createInitialState().citizens` does not affect `INITIAL_STATE.citizens`
- PASS: `createInitialState().log` is an empty array
- PASS: `createInitialState().nextBuildingId` equals `3`; `createInitialState().nextCitizenId` equals `6`

#### Build report instructions
Record in `build-log.md` — Phase 2a:
- **Spec adherence:** Did the deep copy strategy preserve all nested objects and arrays correctly?
- **Unprompted additions:** Did Claude add any logic beyond copying?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did anything in Phase 1 change?
- **Test pass rate:** X of 4 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Note the deep copy strategy used (e.g. `JSON.parse(JSON.stringify(...))` or structured clone). Record in "Save / Load System" section of `TownBuilder2.md` if relevant.

---

### Phase 2b — validateSave

#### Goal
Implement `validateSave(parsed)` — a guard function that throws on any save object missing required fields or containing wrong types.

#### Scope
- `validateSave(parsed)` — checks minimum required fields per spec; throws `Error("Invalid save")` on failure
- Plain JS only — no React imports

#### Out of scope
- Any logic beyond validation
- Migration between save versions
- Any React component or JSX

#### Dependencies
- Phase 2a complete and passing

#### Test criteria
- PASS: `validateSave({ version: 2, turn: 1, citizens: [], buildings: [], inventory: {} })` does not throw
- PASS: `validateSave({})` throws with a message containing `"Invalid save"`
- PASS: `validateSave({ version: "2", turn: 1, citizens: [], buildings: [], inventory: {} })` throws — `version` must be a number, not a string
- PASS: `validateSave({ version: 2, turn: 1, buildings: [], inventory: {} })` throws — missing `citizens` array

#### Build report instructions
Record in `build-log.md` — Phase 2b:
- **Spec adherence:** Did the validation checks match the spec's minimum field list exactly?
- **Unprompted additions:** Did Claude add extra validation checks beyond the spec (e.g. checking `groupInventory`, `eventFlags`)?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did anything in Phase 2a change?
- **Test pass rate:** X of 4 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record the exact fields validated. Update "Save / Load System — Import validation" in `TownBuilder2.md` to match what was actually implemented.

---

## Phase 3 — Pure Logic Functions

---

### Phase 3a — calcMaxPop + scaledCost

#### Goal
Implement the two simplest pure utility functions: population cap derivation and exponential upgrade cost scaling.

#### Scope
- `calcMaxPop(buildings)` — returns base 5 + House contributions per spec formula
- `scaledCost(baseCost, currentLevel)` — returns cost object with each value scaled by `Math.pow(1.6, currentLevel)` and ceiled
- Both are plain JS — no React imports, no state access

#### Out of scope
- All other logic functions (Phases 3b–3d)
- Any React or JSX

#### Dependencies
- Phases 1a–1d complete and passing

#### Test criteria
- PASS: `calcMaxPop([])` returns `5`
- PASS: `calcMaxPop([{ type: "house", upgrades: { rooms: 0 } }])` returns `15`
- PASS: `calcMaxPop([{ type: "house", upgrades: { rooms: 2 } }])` returns `25`
- PASS: `scaledCost({ wood: 10 }, 0)` returns `{ wood: 10 }`
- PASS: `scaledCost({ wood: 10 }, 1)` returns `{ wood: 16 }` (`Math.ceil(10 × 1.6)`)
- PASS: `scaledCost({ wood: 10, gold: 5 }, 2)` returns `{ wood: 26, gold: 13 }` (`Math.ceil` × 2.56)

#### Build report instructions
Record in `build-log.md` — Phase 3a:
- **Spec adherence:** Did both formulas match the spec exactly?
- **Unprompted additions:** Did Claude add helper functions or extra logic?
- **Corrections needed:** How many rounds of fixes?
- **Breakage introduced:** Did anything in Phases 1–2 change?
- **Test pass rate:** X of 6 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Note any formula deviations. Update `calcMaxPop` formula and `scaledCost` formula in `TownBuilder2.md` if adjusted.

---

### Phase 3b — calcSpoilage + calcGuardStrength

#### Goal
Implement food spoilage calculation and guard strength calculation — both involve conditional logic and multi-factor formulas.

#### Scope
- `calcSpoilage(foodProduced, storedFood, population)` — returns spoilage amount per spec formula; 0 if below threshold
- `calcGuardStrength(guards, barracksUpgrades)` — returns total guard strength; applies weapon, armor, stat, and training bonuses per spec
- Both are plain JS — no React imports, no state access

#### Out of scope
- `calcProd` (Phases 3c–3d)
- `calcAllProd` (Phase 3d)
- Any React or JSX

#### Dependencies
- Phase 3a complete and passing

#### Test criteria
- PASS: `calcSpoilage(10, 5, 5)` returns `0` — storedFood 5 is below threshold of 20
- PASS: `calcSpoilage(10, 20, 5)` returns `0` — storedFood at exactly the threshold does not trigger spoilage
- PASS: `calcSpoilage(10, 30, 5)` returns `1` — storedFood 30 exceeds threshold 20; `Math.floor(10 × 0.15) = 1`
- PASS: `calcGuardStrength([], {})` returns `0`
- PASS: `calcGuardStrength([{ equipment: { weapon: "iron_sword", armor: "iron_armor" }, stats: { strength: 5, dexterity: 5 } }], { training: 0 })` returns `4.4` (1 + 1 + 1.5 + 0.9)
- PASS: `calcGuardStrength([{ equipment: { weapon: null, armor: null }, stats: { strength: 5, dexterity: 5 } }], { training: 1 })` returns `2.5` (1 + 1 + 0.5 training bonus)

#### Build report instructions
Record in `build-log.md` — Phase 3b:
- **Spec adherence:** Did the spoilage threshold check use `>` (not `>=`)? Did guard strength use `statScore = (strength + dexterity) / 10` exactly?
- **Unprompted additions:** Did Claude add any extra conditions or bonus types?
- **Corrections needed:** How many rounds of fixes?
- **Breakage introduced:** Did anything in Phases 3a change?
- **Test pass rate:** X of 6 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any edge case decisions (spoilage at-threshold behavior). Update "Food Spoilage" and `calcGuardStrength` sections in `TownBuilder2.md` if adjusted.

---

### Phase 3c — calcProd: Farm, Lumberyard, Mine

#### Goal
Implement the full `calcProd` formula for the three resource buildings. Each has a distinct multi-factor formula with per-worker tool bonuses.

#### Scope
- `calcProd(building, workers)` — Farm, Lumberyard, and Mine implementations only
- Mine includes the random gold roll per worker per spec
- Tool bonus checks use `worker.equipment.tool` comparison
- Plain JS — no React imports, no state access

#### Out of scope
- calcProd for Blacksmith, Barracks, House, Tavern, Market (Phase 3d)
- `calcAllProd` (Phase 3d)
- Any React or JSX

#### Dependencies
- Phase 3b complete and passing

#### Test criteria
- PASS: Farm, no workers, no upgrades: returns `{ food: 1 }`
- PASS: Farm, 1 worker, no tool, no upgrades: returns `{ food: 3 }` (base 1 + worker 2)
- PASS: Farm, 1 worker with `farm_tools` equipped: returns `{ food: 7 }` (1 + 2 + 4)
- PASS: Lumberyard, 1 worker, no tool, no upgrades: returns `{ wood: 3 }` (base 1 + worker 2)
- PASS: Mine, 1 worker, no tool, no upgrades: result has `stone >= 4` and `metal >= 2` (base + worker contribution; gold >= 0)
- PASS: Mine, 1 worker with `iron_picks`: `stone` is exactly 2 higher and `metal` exactly 1 higher than the same worker without picks

#### Build report instructions
Record in `build-log.md` — Phase 3c:
- **Spec adherence:** Did each formula match the spec's building definition exactly, including base values and upgrade multipliers?
- **Unprompted additions:** Did Claude add any bonus types or conditions not in the spec?
- **Corrections needed:** How many rounds of fixes?
- **Breakage introduced:** Did anything in Phases 3a–3b change?
- **Test pass rate:** X of 6 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any formula adjustments for Farm, Lumberyard, or Mine. Update those building definition sections in `TownBuilder2.md`.

---

### Phase 3d — calcProd: Tavern, Market, {} Returns + calcAllProd

#### Goal
Complete `calcProd` for the remaining building types and implement `calcAllProd` to aggregate production across all buildings.

#### Scope
- `calcProd` for Blacksmith, Barracks, House — each returns `{}`
- `calcProd` for Tavern — returns `{ gold, happiness }` per spec formula
- `calcProd` for Market — returns `{ gold }` per spec formula (passive only; trade actions are separate)
- `calcAllProd(buildings, citizens)` — iterates all buildings, resolves workers by ID, sums all production by resource key

#### Out of scope
- Any React or JSX
- Trade action logic (Phase 13c)

#### Dependencies
- Phase 3c complete and passing

#### Test criteria
- PASS: `calcProd` with `type: "blacksmith"`, `type: "barracks"`, and `type: "house"` each return `{}`
- PASS: Tavern, 1 worker, no upgrades: returns `{ gold: 4, happiness: 8 }` (gold: 2+2; happiness: 5+3)
- PASS: Market, 1 worker, no upgrades: returns `{ gold: 6 }` (3 + 3)
- PASS: Tavern, 0 workers, no upgrades: returns `{ gold: 2, happiness: 5 }` (base values only)
- PASS: `calcAllProd` with a Farm (1 worker) and a Lumberyard (1 worker) returns `{ food: 3, wood: 3, stone: 0, metal: 0, gold: 0 }` (or equivalent with correct values)
- PASS: `calcAllProd` handles `{}` returns from non-producing buildings without crashing or adding `NaN`

#### Build report instructions
Record in `build-log.md` — Phase 3d:
- **Spec adherence:** Did Tavern and Market formulas match the spec exactly? Did `calcAllProd` use `|| 0` guards to handle missing keys safely?
- **Unprompted additions:** Did Claude add any bonus types or aggregation logic not in the spec?
- **Corrections needed:** How many rounds of fixes?
- **Breakage introduced:** Did anything in Phases 3a–3c change?
- **Test pass rate:** X of 6 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any Tavern or Market formula adjustments. Update those building definition sections and the `calcAllProd` section in `TownBuilder2.md`.

---

## Phase 4 — Turn Resolution

---

### Phase 4a — nextTurn: Immutability, Crafting, Production & Consumption

#### Goal
Implement the skeleton of `nextTurn(game)` covering immutability, crafting queue resolution, production calculation, and resource/happiness consumption.

#### Scope
- `nextTurn(game)` — returns a new state object without mutating input
- Turn resolution steps 1–5 and 10–11 from spec:
  1. Decrement all crafting queue entries
  2. Resolve completed crafts via `CRAFT_DESTINATION` (turnsRemaining hits 0 → item to correct inventory)
  3. `calcAllProd`
  4. Consumption: food per capita (`Math.ceil(pop × 0.4)`), happiness decay (−3)
  5. `calcSpoilage`
  10. Net deltas computed
  11. Happiness clamped 0–100
- Steps 6–9 (event pick, flags, mitigation, spawnCitizen) are no-op stubs (Phase 5 wires these in)
- `starveStreak` and `happyStreak` must NOT be updated — reserved fields

#### Out of scope
- Population growth/loss (Phase 4b)
- Log entry (Phase 4c)
- Event selection and application (Phase 5)
- Any React or JSX

#### Dependencies
- Phases 2a–2b and 3a–3d complete and passing

#### Test criteria
- PASS: `nextTurn(createInitialState())` returns a new object — mutating the result does not affect the input
- PASS: After one turn with Aldric assigned to the Farm: `food` increases by 1 (production 3 − consumption 2)
- PASS: `turn` increments from 1 to 2
- PASS: Happiness decays by 3 from base value when no happiness-producing buildings exist
- PASS: A crafting queue entry with `turnsRemaining: 1` is resolved and removed; the item appears in the correct inventory per `CRAFT_DESTINATION`

#### Build report instructions
Record in `build-log.md` — Phase 4a:
- **Spec adherence:** Did turn resolution steps 1–5, 10–11 match the spec's numbered order exactly?
- **Unprompted additions:** Did Claude add event selection, population logic, or log writing ahead of schedule?
- **Corrections needed:** How many rounds of fixes?
- **Breakage introduced:** Did anything in Phases 1–3 change?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Note any adjustments to the turn resolution order for steps 1–5 and 10–11. Update "Turn Resolution Order" in `TownBuilder2.md`.

---

### Phase 4b — nextTurn: Population, Citizen Removal & Trade Reset

#### Goal
Extend `nextTurn` with population growth/loss logic, citizen removal rules (equipment return on starvation), spoilage delta, and turn cleanup fields.

#### Scope
- Turn resolution steps 12–13 and 15 from spec:
  12. Population growth (+1 if food > 0 after consumption and pop < cap)
  13. Population loss (−1 if food = 0; unassigned removed first, then most recently assigned)
  — Strip assignments, return tool to building group pool, return weapon/armor to Barracks group inventory on removal
  15. `tradeUsedThisTurn` reset to `false`
- Verify `turn` is not double-incremented (already handled in 4a)
- `starveStreak` and `happyStreak` must NOT be updated

#### Out of scope
- Log entry (Phase 4c)
- Event selection and application (Phase 5)
- Any React or JSX

#### Dependencies
- Phase 4a complete and passing

#### Test criteria
- PASS: Population grows by 1 when food > 0 after consumption and population < cap
- PASS: Population does not grow when food reaches exactly 0 after consumption
- PASS: When a citizen is removed due to starvation, their equipped tool returns to the building type's group pool and weapon/armor return to Barracks group inventory
- PASS: Spoilage reduces the food delta correctly when the threshold is exceeded — food stored does not include spoiled units
- PASS: `tradeUsedThisTurn` is `false` in the returned state

#### Build report instructions
Record in `build-log.md` — Phase 4b:
- **Spec adherence:** Did growth check run after food consumption (not before)? Did removal order match spec (unassigned first)?
- **Unprompted additions:** Did Claude add win/loss logic or starveStreak updates?
- **Corrections needed:** How many rounds of fixes?
- **Breakage introduced:** Did anything in Phase 4a change?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Note any citizen removal order decisions or spoilage delta calculation details. Update "Citizen Removal Rules" and "Turn Resolution Order" steps 12–13 in `TownBuilder2.md`.

---

### Phase 4c — nextTurn: Log Entry, Log Cap & pendingBuilt

#### Goal
Complete `nextTurn` by appending a fully-shaped log entry each turn, reading `pendingBuilt` into it, capping the log at 40 entries, and verifying the full function end-to-end.

#### Scope
- Turn resolution step 14 from spec:
  14. Log entry appended with all required fields; `flavor: ""` (narrator not yet wired); `built` populated from `game.pendingBuilt`; `pendingBuilt` reset to `[]` in returned state; log capped at 40 entries (`.slice(-40)`)
- All turn resolution steps now complete — run a full end-to-end check

#### Out of scope
- AI narrator call (Phase 14)
- Event selection (Phase 5)
- Any React or JSX

#### Dependencies
- Phase 4b complete and passing

#### Test criteria
- PASS: Log has exactly 1 entry after the first turn
- PASS: Log entry contains all required keys: `turn`, `msgs`, `prod`, `cons`, `evFx`, `built`, `spoilage`, `Δg`, `Δw`, `Δs`, `Δm`, `Δf`, `Δh`, `Δpop`, `totals`, `flavor`
- PASS: `flavor` is `""` in the returned state
- PASS: `pendingBuilt` is read into the log entry's `built` field, then reset to `[]` in the new state
- PASS: Log is capped at 40 entries — calling `nextTurn` 41 times sequentially produces a log of length 40

#### Build report instructions
Record in `build-log.md` — Phase 4c:
- **Spec adherence:** Did the log entry shape match the spec's "Log Entry Shape" section exactly — all delta keys present, correct field names?
- **Unprompted additions:** Did Claude add any extra log fields or auto-save logic?
- **Corrections needed:** How many rounds of fixes?
- **Breakage introduced:** Did anything in Phases 4a–4b change?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record the exact log entry shape implemented. Update "Log Entry Shape" in `TownBuilder2.md` to reflect actual field names and types.

---

## Phase 5 — Events System v1

---

### Phase 5a — Event Pool Definitions

#### Goal
Define all three event pools as constant arrays with every event object correctly shaped per the spec. No selection or application logic yet.

#### Scope
- `EVENTS_EARLY`, `EVENTS_MID`, `EVENTS_LATE` arrays (or equivalent naming) — all events from the spec's Early, Mid, and Late pool lists
- Each event object has the full shape: `id`, `msg`, `fx`, `w`, and any applicable optional fields (`sets`, `requires`, `clears`, `spawnCitizen`, `guardMitigation`, `vaultMitigated`)
- Plain JS constants — no logic, no React

#### Out of scope
- `pickEvent`, `applyEvent`, mitigation logic (Phases 5b–5d)
- Any React or JSX

#### Dependencies
- Phases 4a–4c complete and passing

#### Test criteria
- PASS: Early pool has exactly the events listed in the spec (count matches; verify by listing IDs)
- PASS: Mid pool has exactly the events listed in the spec
- PASS: Late pool has exactly the events listed in the spec
- PASS: Every event object has `id`, `msg`, `fx`, and `w` fields; no required field is missing on any event
- PASS: Events with `guardMitigation`, `vaultMitigated`, `spawnCitizen`, `sets`, `requires`, or `clears` have those fields set correctly per the spec (spot-check: drought event sets `droughtActive`, raid event has `guardMitigation: true`)

#### Build report instructions
Record in `build-log.md` — Phase 5a:
- **Spec adherence:** Did all three pools match the spec event lists exactly — correct IDs, fx values, weights, and optional fields?
- **Unprompted additions:** Did Claude invent any events not in the spec?
- **Corrections needed:** How many rounds of fixes?
- **Breakage introduced:** Did anything in Phases 1–4 change?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any event fx values, weights, or field names that differed from the spec. Update "Events System — Early/Mid/Late Pool" in `TownBuilder2.md`.

---

### Phase 5b — pickEvent: Selection, Pool Merging, Cooldown & Requires Filter

#### Goal
Implement `pickEvent(game)` — weighted random selection from the correct pool(s) for the current turn, with cooldown and flag-based filtering.

#### Scope
- `pickEvent(game)` function — returns one event object
- Pool merging by turn: Early only (turns 1–9), Early + Mid (turns 10–19), all three (turn 20+)
- Cooldown: exclude the event whose `id` matches `game.lastEventId`
- Requires filter: exclude events whose `requires` conditions are not satisfied by current `eventFlags`
- Weighted selection: use event `w` values to weight the random draw
- Plain JS — no React

#### Out of scope
- `applyEvent` and mitigation (Phases 5c–5d)
- Integration into `nextTurn` (Phase 5d)

#### Dependencies
- Phase 5a complete and passing

#### Test criteria
- PASS: On turn 1, only Early pool events can be selected
- PASS: On turn 10, Mid pool events can be selected alongside Early pool events
- PASS: On turn 20, Late pool events can be selected alongside Early and Mid events
- PASS: The same event `id` cannot be returned on two consecutive calls when passed as `lastEventId`
- PASS: An event with `requires: { droughtActive: true }` is excluded from selection when `eventFlags.droughtActive` is `false`

#### Build report instructions
Record in `build-log.md` — Phase 5b:
- **Spec adherence:** Did pool merging use the correct turn thresholds (10, 20)? Did requires filtering exclude events as a hard filter (not a weight modifier)?
- **Unprompted additions:** Did Claude add extra filtering logic not in the spec?
- **Corrections needed:** How many rounds of fixes?
- **Breakage introduced:** Did anything in Phase 5a change?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any pool threshold or weighted selection implementation decisions. Update "Events System — v2 Event Architecture" in `TownBuilder2.md`.

---

### Phase 5c — applyEvent: fx, Flags & spawnCitizen

#### Goal
Implement `applyEvent(game, event)` covering resource effect application, flag set/clear, and citizen spawning — without mitigation logic (Phase 5d).

#### Scope
- `applyEvent(game, event)` — applies `event.fx` to game state, sets flags from `event.sets`, clears flags from `event.clears`, handles `spawnCitizen`
- `spawnCitizen` logic: if `population < popCap`, create citizen with base stats and next unused name from `CITIZEN_NAMES`; fall back to `"Settler {nextCitizenId}"` if pool exhausted; if at cap, log a note instead; increment `nextCitizenId`
- `lastEventId` updated to the applied event's `id`
- No mitigation applied yet — mitigation is added in Phase 5d

#### Out of scope
- Vault, Watchtower, and guard mitigation (Phase 5d)
- Integration into `nextTurn` (Phase 5d)
- Any React or JSX

#### Dependencies
- Phase 5b complete and passing

#### Test criteria
- PASS: An event with `fx: { food: -15 }` reduces `game.food` by 15
- PASS: An event with `sets: { droughtActive: true }` causes `eventFlags.droughtActive` to be `true` in the returned state
- PASS: An event with `clears: { droughtActive: true }` sets `eventFlags.droughtActive` to `false`
- PASS: `spawnCitizen: true` adds a new citizen with base stats and the next unused name when `population < popCap`; `nextCitizenId` increments
- PASS: `spawnCitizen: true` does not add a citizen when `population === popCap` — a note is added to `msgs` instead

#### Build report instructions
Record in `build-log.md` — Phase 5c:
- **Spec adherence:** Did flag set/clear work correctly for both `sets` and `clears` fields? Did spawnCitizen use the name pool correctly?
- **Unprompted additions:** Did Claude add mitigation logic ahead of schedule?
- **Corrections needed:** How many rounds of fixes?
- **Breakage introduced:** Did anything in Phases 5a–5b change?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any spawnCitizen name-selection logic or flag behavior decisions. Update "Events System — Flag system" and "spawnCitizen" in `TownBuilder2.md`.

---

### Phase 5d — Mitigation Stack + nextTurn Integration

#### Goal
Add the full 3-layer mitigation stack to `applyEvent` and wire `pickEvent` + `applyEvent` into `nextTurn` at step 6 of the resolution order.

#### Scope
- Mitigation applied in this order inside `applyEvent` when `event.guardMitigation` is true:
  1. If `event.vaultMitigated` and any Market has `upgrades.vault >= 1`: halve `fx.gold`
  2. If any Barracks has `upgrades.watchtower >= 1`: multiply all `fx` values by `0.75`
  3. Apply `calcGuardStrength` result: strength ≥ 5 → zero fx; strength 2–4 → halve fx; strength < 2 → full fx
- Integration: `nextTurn` calls `pickEvent`, then `applyEvent`, at step 6 of the resolution order
- `lastEventId` set correctly in returned state

#### Out of scope
- Any React or JSX
- Events v2 content additions (Phase 15)

#### Dependencies
- Phase 5c complete and passing

#### Test criteria
- PASS: A `guardMitigation: true` event with no guards applies full `fx`
- PASS: A `guardMitigation: true` event with `guardStrength >= 5` applies zero `fx`
- PASS: A `guardMitigation: true` event with `guardStrength` between 2–4 halves `fx`
- PASS: Watchtower (level ≥ 1) reduces `fx` by 25% before guard mitigation is applied
- PASS: `vaultMitigated: true` with a Market having `upgrades.vault >= 1` halves `fx.gold` before Watchtower and guard mitigation

#### Build report instructions
Record in `build-log.md` — Phase 5d:
- **Spec adherence:** Did mitigation apply in the correct order — vault first, then Watchtower, then guards? Did integration place the event call at the correct step in nextTurn?
- **Unprompted additions:** Did Claude add any extra mitigation layers or conditions?
- **Corrections needed:** How many rounds of fixes?
- **Breakage introduced:** Did integration alter any Phase 4 turn resolution behavior?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any mitigation stack implementation decisions or edge cases. Update "Events System — Guard interception" and "Turn Resolution Order step 8" in `TownBuilder2.md`.

---

## Phase 6 — Navigation Shell

---

### Phase 6a — Navigation Container & Page Routing

#### Goal
Render a working React component with a 5-page navigation container and dot indicator nav — no resource bar or page content yet.

#### Scope
- Single React functional component (`TownBuilder`) as the default export
- `game` state initialized from `createInitialState()`
- `page` state (0–4) controlling which page is visible
- Scroll-snap horizontal container (5 pages) with dot indicator nav
- Fallback tab buttons if scroll-snap is unreliable in the artifact environment
- Each page renders its name as a placeholder heading only (Dashboard, Resource Buildings, Crafting Buildings, Town Buildings, People)
- Max-width 700px outer container, mobile-first layout

#### Out of scope
- Resource bar (Phase 6b)
- End Turn button (Phase 7)
- Building cards or lists
- Any game logic calls from the UI layer
- Save/load UI

#### Dependencies
- Phases 1–5 complete and passing

#### Test criteria
- PASS: App renders without errors
- PASS: Clicking dot indicator 2 navigates to page index 2
- PASS: All 5 page headings are visible when navigating through pages
- PASS: Layout does not exceed 700px on desktop
- PASS: No console errors on initial render

#### Build report instructions
Record in `build-log.md` — Phase 6a:
- **Spec adherence:** Did navigation match the 5-page spec exactly (correct names, correct order)?
- **Unprompted additions:** Did Claude add the resource bar or any page content ahead of schedule?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase change any logic from Phases 1–5?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any navigation layout decisions (scroll-snap vs. tab fallback, dot indicator placement). Update "Navigation Structure" in `TownBuilder2.md`.

---

### Phase 6b — Resource Bar & Touch Targets

#### Goal
Add the persistent resource bar to the navigation shell and verify touch compliance and mobile layout.

#### Scope
- Persistent resource bar visible on all pages: food, wood, stone, metal, gold, happiness, turn counter
- 44px minimum touch targets on all interactive nav elements

#### Out of scope
- End Turn button (Phase 7)
- Any page content beyond placeholder headings

#### Dependencies
- Phase 6a complete and passing

#### Test criteria
- PASS: Resource bar shows all 6 resource values and the turn counter
- PASS: Resource bar is visible on all 5 pages
- PASS: Resource bar values correctly reflect the current game state
- PASS: Touch targets (nav buttons) are at least 44px in height
- PASS: Layout does not cause horizontal overflow at narrow widths (320px)

#### Build report instructions
Record in `build-log.md` — Phase 6b:
- **Spec adherence:** Did the resource bar match the spec's 6 resource + turn layout exactly?
- **Unprompted additions:** Did Claude add End Turn, a save button, or any page content?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter Phase 6a navigation behavior?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record resource bar layout decisions (order of resources, turn counter placement). Update "Navigation Structure" in `TownBuilder2.md`.

---

## Phase 7 — Dashboard Page

---

### Phase 7a — End Turn & State Connection

#### Goal
Wire the End Turn button to `nextTurn`, display the town name, and implement the `busy` state and post-turn navigation.

#### Scope
- End Turn button on Dashboard that calls `nextTurn` and updates `game` state
- Town name (`game.townName`) displayed at the top of the Dashboard page
- `busy` state: End Turn button disabled and shows loading state while turn is processing
- After End Turn: navigate to page 0 and scroll to top

#### Out of scope
- Turn summary panel (Phase 7b)
- Chronicle section (Phase 7b)
- Population display (Phase 7b)
- AI narrator call (Phase 14)
- Save/load UI

#### Dependencies
- Phase 6b complete and passing

#### Test criteria
- PASS: Town name "Ashford" displays at the top of the Dashboard
- PASS: Clicking End Turn updates `game.turn` in UI (turn counter increments)
- PASS: Resource bar updates after End Turn
- PASS: End Turn button is disabled while `busy` is true
- PASS: Dashboard navigates to page 0 after End Turn completes

#### Build report instructions
Record in `build-log.md` — Phase 7a:
- **Spec adherence:** Did the End Turn wiring match the spec's async state mutation pattern (single `setState` call)?
- **Unprompted additions:** Did Claude add the Chronicle, turn summary panel, or AI narrator call?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter Phase 6 navigation or resource bar behavior?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any End Turn button placement or busy-state implementation decisions. Update "Navigation Structure — Dashboard" in `TownBuilder2.md`.

---

### Phase 7b — Turn Summary & Chronicle

#### Goal
Build the Dashboard's information panels: population display, turn summary, and the Chronicle log.

#### Scope
- Population display (current / max, derived via `calcMaxPop`)
- Turn summary panel showing the last log entry's `msgs`, `Δ` values, and `totals`
- Chronicle section: scrollable list of past log entries (most recent first), showing turn number, `msgs`, and `Δ` values; `flavor` field displayed as italic text if non-empty

#### Out of scope
- AI narrator call (Phase 14)
- Save/load UI
- Any other page content

#### Dependencies
- Phase 7a complete and passing

#### Test criteria
- PASS: Population display shows correct current / max values, derived on render via `calcMaxPop`
- PASS: Turn summary panel shows the last log entry's `msgs` and `Δ` values
- PASS: Chronicle shows at least the most recent turn entry with turn number
- PASS: `Δ` values display with correct sign (+ or −)
- PASS: Empty `flavor` field does not render a blank element

#### Build report instructions
Record in `build-log.md` — Phase 7b:
- **Spec adherence:** Did the turn summary and Chronicle match the log entry shape from the spec (all delta keys present)?
- **Unprompted additions:** Did Claude add win/loss banners, alerts, or save UI?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter Phase 7a End Turn behavior?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Note any dashboard layout decisions or Chronicle display choices. Update "Navigation Structure — Dashboard" and "Log Entry Shape" sections accordingly.

---

## Phase 8 — Resource Buildings UI

---

### Phase 8a — Build Section & Card Display

#### Goal
Render the Build section and building cards for Farm, Lumberyard, and Mine on the Resource Buildings page — no worker assignment yet.

#### Scope
- Resource Buildings page (page 1) content only
- Build section at top: Farm, Lumberyard, Mine options with icon, name, cost; buttons disabled if player cannot afford; clicking builds a building (deducts resources, adds to `game.buildings`, increments `nextBuildingId`)
- Building construction adds the building's display name to `pendingBuilt` in game state
- Building cards for existing Farm, Lumberyard, Mine buildings: icon, name, current production output (via `calcProd`)
- Multiple buildings of the same type rendered separately

#### Out of scope
- Worker assignment controls (Phase 8b)
- Upgrade UI (Phase 10)
- Building detail drill-down (Phase 13)
- Group inventory purchase action

#### Dependencies
- Phase 7b complete and passing

#### Test criteria
- PASS: Build section shows Farm, Lumberyard, Mine with correct costs
- PASS: Build button is disabled when player cannot afford a building
- PASS: Building a Farm adds it to `game.buildings` and deducts cost from resources
- PASS: Two Farms render as two separate cards
- PASS: Production display shows correct `calcProd` values on each card

#### Build report instructions
Record in `build-log.md` — Phase 8a:
- **Spec adherence:** Did the Build section and card layout match the spec's Construction UI description?
- **Unprompted additions:** Did Claude add worker assignment, upgrade buttons, or detail links ahead of schedule?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter Dashboard or navigation behavior?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any Build section layout decisions. Update "Navigation Structure — Resource Buildings" and "Construction UI" sections in `TownBuilder2.md`.

---

### Phase 8b — Worker Assignment UI

#### Goal
Add worker assignment and unassignment controls to the Resource Buildings building cards.

#### Scope
- Worker assignment UI on each card: list of assigned workers with unassign button; assign button for available workers
- Available worker list excludes citizens already assigned to any building
- Unassigned citizen count derived on render from `game.citizens` and `game.buildings`, not stored in state

#### Out of scope
- Building detail drill-down (Phase 13)
- Upgrade UI (Phase 10)
- Group inventory purchase action

#### Dependencies
- Phase 8a complete and passing

#### Test criteria
- PASS: Assigning a worker updates `workerIds` and updates the production display
- PASS: Unassigning a worker updates `workerIds` and updates the production display
- PASS: Workers already assigned to another building do not appear in the available list
- PASS: Unassigned citizen count is computed on render from `game.citizens` and `game.buildings`, not stored in state
- PASS: Build action adds the building's display name to the `pendingBuilt` array in game state

#### Build report instructions
Record in `build-log.md` — Phase 8b:
- **Spec adherence:** Did the assignment UI match the spec's worker assignment description? Was the available list filter correct?
- **Unprompted additions:** Did Claude add upgrade buttons, detail links, or group inventory actions?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter Phase 8a build or card display behavior?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any assignment UI decisions. Update "Navigation Structure — Resource Buildings" in `TownBuilder2.md`.

---

## Phase 9a — Town Buildings UI

### Goal
Render House, Tavern, and Market building cards on the Town Buildings page with worker assignment and the Build section.

### Scope
- Town Buildings page (page 3) content only
- Build section at top: House, Tavern, Market options with costs; disabled if unaffordable
- Building cards for existing Houses, Taverns, Markets: icon, name, worker count (0 for House), production display
- Worker assignment UI for Tavern and Market cards (House has `maxWorkers = 0`)
- `tradeUsedThisTurn` flag visible on Market card (e.g., "Trade available" / "Trade used this turn") — trade action itself is on detail page (Phase 13b)

### Out of scope
- People page (Phase 9b)
- Upgrade UI (Phase 10)
- Building detail drill-down (Phase 13a/13b)
- Trade action UI (Phase 13c)
- Crafting Buildings page (Phase 11)

### Dependencies
- Phase 8 complete and passing

### Test criteria
- PASS: Town Buildings page shows Build section for House, Tavern, Market
- PASS: House card shows no worker assignment controls
- PASS: Tavern card allows up to `maxWorkers` assignments
- PASS: Market card shows `tradeUsedThisTurn` status correctly
- PASS: Building a House updates `calcMaxPop` result reflected on Dashboard
- PASS: Production display on Tavern card updates when workers are assigned

### Build report instructions
Record in `build-log.md` — Phase 9a:
- **Spec adherence:** Did the Town Buildings layout match the Construction UI spec?
- **Unprompted additions:** Did Claude add trade UI, People page content, or upgrade buttons ahead of schedule?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter Resource Buildings page behavior?
- **Test pass rate:** How many of the 6 test criteria passed without correction?
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any Town Buildings layout decisions. Update "Navigation Structure — Town Buildings" section.

---

## Phase 9b — People Page

### Goal
Render the People page showing all citizens with name, assignment status, and equipment slots.

### Scope
- People page (page 4) content only
- List of all citizens: name, assignment status (building name or "Unassigned"), and equipment slots (weapon, armor, tool — null displayed as "—")
- Citizens assigned to Barracks labeled "guard" in the assignment column; all others labeled "worker"

### Out of scope
- Equip/unequip actions (those belong on Barracks cards in Phase 12, not the People page — People page is read-only for equipment in all phases)
- Assignment changes from the People page (assignment is managed on building cards)
- Any other page content

### Dependencies
- Phase 9a complete and passing

### Test criteria
- PASS: People page lists all 5 starting citizens with name and correct assignment status
- PASS: People page shows equipment slots (weapon, armor, tool) for each citizen; null displayed as "—"
- PASS: Citizens assigned to Barracks display "guard" label; all others display "worker"
- PASS: Unassigned citizens display "Unassigned"

### Build report instructions
Record in `build-log.md` — Phase 9b:
- **Spec adherence:** Did the citizen display match the spec's citizen state shape exactly?
- **Unprompted additions:** Did Claude add equip buttons or assignment controls to the People page?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter Town Buildings page or any prior behavior?
- **Test pass rate:** How many of the 4 test criteria passed without correction?
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any People page display decisions. Update "Navigation Structure — People" section.

---

## Phase 10 — Upgrade System

---

### Phase 10a — Upgrade UI & Disabled States

#### Goal
Add upgrade purchase buttons to all building cards on pages 1 and 3, with correct costs, descriptions, and disabled states.

#### Scope
- Upgrade UI added to all currently visible building cards: Farm, Lumberyard, Mine (page 1) and House, Tavern, Market (page 3)
- Each upgrade option shows name, current level / max, description, and next-level cost (via `scaledCost`)
- Upgrade button is disabled if: player cannot afford, or upgrade is already at max level
- Clicking upgrade deducts cost and increments the upgrade level on the building

#### Out of scope
- Upgrade effects on production or population (Phase 10b)
- Blacksmith and Barracks upgrade UI (Phases 11 and 12)
- Building detail drill-down (Phase 13)

#### Dependencies
- Phases 8 and 9 complete and passing

#### Test criteria
- PASS: Upgrading Farm's `plots` to level 1 deducts Wood 15, Gold 10
- PASS: Upgrade button is disabled when already at max level
- PASS: Upgrade button is disabled when player cannot afford
- PASS: `scaledCost` is applied for level 1→2 upgrades (cost is 1.6× base)
- PASS: All upgrade descriptions render correctly for all 6 building types on pages 1 and 3

#### Build report instructions
Record in `build-log.md` — Phase 10a:
- **Spec adherence:** Did all 6 building types' upgrade keys, max values, and costs match the spec tables exactly?
- **Unprompted additions:** Did Claude add Blacksmith/Barracks upgrades, tooltips, or confirmation dialogs?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter worker assignment or production display behavior?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any upgrade cost or max level adjustments. Update each building's upgrade table in `TownBuilder2.md`.

---

### Phase 10b — Upgrade Effects

#### Goal
Wire upgrade effects into production calculations and population cap so cards and the Dashboard reflect actual upgrade values immediately.

#### Scope
- Production display on all building cards updates immediately to reflect new upgrade level (already computed via `calcProd` which reads upgrades)
- `calcMaxPop` updates reflected on Dashboard after House `rooms` upgrades
- House `comfort` upgrade generates happiness in `calcAllProd`

#### Out of scope
- Blacksmith and Barracks upgrade effects (Phases 11 and 12)
- Building detail pages (Phase 13)

#### Dependencies
- Phase 10a complete and passing

#### Test criteria
- PASS: Farm production display increases immediately after `plots` upgrade
- PASS: House `rooms` upgrade increases `calcMaxPop` result by 5
- PASS: House `comfort` upgrade causes happiness production to appear in `calcAllProd`
- PASS: Production display on any building card updates immediately after any upgrade purchase
- PASS: Upgrade levels persist correctly in game state (level increments from 0 → 1 → 2)

#### Build report instructions
Record in `build-log.md` — Phase 10b:
- **Spec adherence:** Did all upgrade effects match the spec formulas — `calcProd` reading upgrade levels, `calcMaxPop` reading House rooms?
- **Unprompted additions:** Did Claude add Blacksmith/Barracks upgrade effects or Market vault effects ahead of schedule?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter Phase 10a upgrade button or cost behavior?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any upgrade effect formula deviations. Update relevant building definition sections in `TownBuilder2.md`.

---

## Phase 11 — Blacksmith + Crafting Queue

---

### Phase 11a — Blacksmith Build, Card & Queue Display

#### Goal
Implement the Blacksmith build action and its card with crafting queue display and craft item buttons.

#### Scope
- Crafting Buildings page (page 2) content: Build section (Blacksmith only in this phase) and Blacksmith card
- Blacksmith card shows current crafting queue with item name and turns remaining
- Blacksmith upgrade UI on its card: `forge`, `quench`, `anvil` upgrades (`anvil` is display-only, no active v2 effect)
- Craft item buttons (Iron Tools, Iron Sword, Iron Armor) with costs and base turns displayed
- Clicking a craft button deducts resources, creates a queue entry with correct `turnsRemaining`, and adds to `game.buildings[blacksmithIndex].craftingQueue`
- New Blacksmith building objects must include `craftingQueue: []`
- Town inventory (`iron_tools` count) displayed on Blacksmith card

#### Out of scope
- Barracks on page 2 (Phase 12)
- Queue resolution across turns (Phase 11b)
- Worker and `quench` timing effects on `turnsRemaining` (Phase 11b)

#### Dependencies
- Phase 10b complete and passing

#### Test criteria
- PASS: Building a Blacksmith deducts Wood 25, Stone 15, Gold 20 and adds it to `game.buildings` with `craftingQueue: []`
- PASS: Crafting Iron Tools deducts Metal 2, Wood 1 and adds a queue entry with `turnsRemaining: 2` (no workers, no quench)
- PASS: Crafting is disabled if player cannot afford the item
- PASS: Queue entries display with correct item name and turns remaining
- PASS: `forge` upgrade at level 1 increases max workers on the Blacksmith card

#### Build report instructions
Record in `build-log.md` — Phase 11a:
- **Spec adherence:** Did the Blacksmith card layout and craft button costs match the spec exactly?
- **Unprompted additions:** Did Claude add queue resolution logic or Barracks ahead of schedule?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter Phase 10 upgrade behavior or page 1 content?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any crafting queue entry shape decisions or card layout choices. Update "Blacksmith" section in `TownBuilder2.md`.

---

### Phase 11b — Queue Resolution & Worker/Upgrade Timing Effects

#### Goal
Verify crafting queue resolution across turns and confirm worker count and `quench` upgrade reduce craft time correctly.

#### Scope
- Queue entries decrement each turn (already in Phase 4 `nextTurn`) and resolve to correct inventory via `CRAFT_DESTINATION`
- Worker count reduces `turnsRemaining` at queue-add time (not per decrement)
- `quench` upgrade at level 1 reduces `turnsRemaining` by 1 at queue-add time (minimum 1)

#### Out of scope
- `anvil` upgrade future-tier unlocks (display only; no active v2 effect)

#### Dependencies
- Phase 11a complete and passing

#### Test criteria
- PASS: With 1 worker assigned, Iron Tools queue entry has `turnsRemaining: 1`
- PASS: After 2 turns, resolved Iron Tools appear in `game.inventory.iron_tools`
- PASS: Iron Sword resolves to `game.groupInventory.barracks.iron_sword`
- PASS: Iron Armor resolves to `game.groupInventory.barracks.iron_armor`
- PASS: `quench` upgrade at level 1 reduces `turnsRemaining` by 1 (minimum 1)

#### Build report instructions
Record in `build-log.md` — Phase 11b:
- **Spec adherence:** Did craft time reduction apply at queue-add time (not per decrement) as specified? Did CRAFT_DESTINATION routing match the spec?
- **Unprompted additions:** Did Claude add a crafting history log or other unspecified UI?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter Phase 11a card display or turn resolution behavior from Phase 4?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any queue timing implementation decisions. Update "Item Model" and "Blacksmith" sections in `TownBuilder2.md`.

---

## Phase 12 — Barracks + Equipment

---

### Phase 12a — Barracks Build & Guard Assignment

#### Goal
Implement the Barracks build action, guard assignment UI, and guard strength display on the Crafting Buildings page.

#### Scope
- Barracks added to the Build section on the Crafting Buildings page (page 2), alongside Blacksmith — with correct build cost display and afford-check
- Barracks building card on Crafting Buildings page (page 2)
- Guard assignment UI (citizens assigned to Barracks displayed as "guards" in the UI — data stored in `barracks.workerIds` like any other building)
- Guard strength display (computed via `calcGuardStrength`) on Barracks card
- Each guard's weapon and armor slot displayed (equipped item name or "—")

#### Out of scope
- Equipment equip/unequip actions (Phase 12b)
- Barracks detail page (Phase 13)
- Any combat simulation
- v3 stat usage (hp, defense)

#### Dependencies
- Phase 11b complete and passing

#### Test criteria
- PASS: Build section on page 2 shows both Blacksmith and Barracks with correct costs; building a Barracks deducts Wood 30, Stone 20, Gold 25 and adds it to `game.buildings`
- PASS: Assigning a citizen to Barracks labels them "guard" on the People page
- PASS: Guards display weapon and armor slot status (equipped item or "—")
- PASS: Guard strength display appears on Barracks card, computed via `calcGuardStrength`
- PASS: `calcGuardStrength` result matches expected value for equipped guards

#### Build report instructions
Record in `build-log.md` — Phase 12a:
- **Spec adherence:** Did guard assignment, slot display, and strength calculation match the spec?
- **Unprompted additions:** Did Claude add equipment equip/unequip controls or auto-equip behavior ahead of schedule?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter Phase 11 Blacksmith card or page 2 build section behavior?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any guard display or strength calculation decisions. Update "Barracks" section in `TownBuilder2.md`.

---

### Phase 12b — Equipment Actions & Event Mitigation

#### Goal
Add equip/unequip controls for Iron Sword and Iron Armor on the Barracks card, and verify end-to-end guard mitigation.

#### Scope
- Equipment panel per guard: weapon slot, armor slot; buttons to equip/unequip Iron Sword and Iron Armor from `groupInventory.barracks`
- Equip button disabled when no items available in Barracks group pool
- Unequip returns item to Barracks group pool (not town inventory)
- Guard terminology: "guard" in all Barracks-related UI; "worker" everywhere else
- Unassigning a guard returns their equipped weapon and armor to the Barracks group pool

#### Out of scope
- Barracks detail page (Phase 13)
- Any combat simulation

#### Dependencies
- Phase 12a complete and passing

#### Test criteria
- PASS: Equipping Iron Sword decrements `groupInventory.barracks.iron_sword` by 1
- PASS: Unequipping Iron Sword returns it to `groupInventory.barracks.iron_sword`
- PASS: Equip button is disabled when `groupInventory.barracks.iron_sword` is 0
- PASS: Security event mitigation still works correctly end-to-end (guard strength reduces event fx)
- PASS: Unassigning a guard returns their equipped weapon and armor to the Barracks group pool

#### Build report instructions
Record in `build-log.md` — Phase 12b:
- **Spec adherence:** Did equipment equip/unequip routing match the spec (barracks pool ↔ guard, never town inventory)? Did guard terminology stay consistent?
- **Unprompted additions:** Did Claude add auto-equip behavior or combat simulation?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter Phase 12a guard assignment or guard strength display?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any equipment UI decisions. Update "Barracks" and "Citizen Model — Equipment Rules" sections in `TownBuilder2.md`.

---

## Phase 13 — Building Detail Pages

---

### Phase 13a — Two-Level Navigation Stack + Resource Building Detail

#### Goal
Implement the two-level navigation stack and the Resource Building detail pages — content and upgrades only, no tool equip actions yet.

#### Scope
- Two-level navigation stack: tapping a building card opens a detail page; Back button returns to Dashboard (page 0)
- `selectedBuilding` state (building id or null) controlling which detail page is visible
- Detail pages for Farm, Lumberyard, and Mine: building name and icon, assigned workers, current production output, upgrade options (same as card-level)
- Group inventory purchase button visible on detail page (purchase action is Phase 13b)
- Back navigation returns to Dashboard (page 0) and scrolls to top

#### Out of scope
- Tool equip/unequip controls (Phase 13b)
- Group inventory purchase action logic (Phase 13b)
- Blacksmith, Barracks, and Market detail pages (Phase 13c)

#### Dependencies
- Phase 12b complete and passing

#### Test criteria
- PASS: Tapping a Farm card opens the Farm detail page
- PASS: Back button returns to page 0 (Dashboard)
- PASS: Farm detail page shows current production output and assigned workers
- PASS: Building detail upgrade buttons function the same as card-level upgrade buttons
- PASS: Farm detail page shows the group inventory purchase button (purchase logic added in Phase 13b)

#### Build report instructions
Record in `build-log.md` — Phase 13a:
- **Spec adherence:** Did the two-level stack match spec (back goes to Dashboard, not category page)? Did detail pages show correct content?
- **Unprompted additions:** Did Claude add tool equip controls, Blacksmith/Barracks/Market detail pages, or purchase logic ahead of schedule?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did detail page navigation alter the main page navigation or any card behavior?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record navigation stack implementation decisions. Update "Navigation Structure — Drill-Down" section in `TownBuilder2.md`.

---

### Phase 13b — Tool Equip/Unequip on Resource Building Detail

#### Goal
Add the group inventory purchase action and per-worker tool equip/unequip controls to the Resource Building detail pages.

#### Scope
- Group inventory purchase action: costs 1 `iron_tools` from town inventory, adds 1 to that building type's group pool; disabled when `inventory.iron_tools` is 0
- Tool equip/unequip controls per assigned worker on the detail page: equip button assigns a tool from the building type's group pool to that worker's `equipment.tool` (disabled when pool is empty); unequip returns the tool to the group pool and sets `equipment.tool` to null; panel appears directly alongside the worker assignment list
- All three resource building types (Farm, Lumberyard, Mine) support this pattern

#### Out of scope
- Blacksmith, Barracks, and Market detail pages (Phase 13c)
- Three-level navigation stack (future)

#### Dependencies
- Phase 13a complete and passing

#### Test criteria
- PASS: Purchasing Farm Tools from the Farm detail page costs 1 `iron_tools` and increments `groupInventory.farm.farm_tools`
- PASS: Group inventory purchase button is disabled when `inventory.iron_tools` is 0
- PASS: Equipping a farm_tool sets `worker.equipment.tool` to `"farm_tools"` and decrements `groupInventory.farm.farm_tools` by 1; Farm production display updates immediately
- PASS: Unequipping a farm_tool sets `worker.equipment.tool` to null and returns 1 to `groupInventory.farm.farm_tools`
- PASS: Equip tool button is disabled when the building type's group pool has 0 tools available
- PASS: Lumberyard and Mine detail pages show the same equip/unequip tool controls as Farm

#### Build report instructions
Record in `build-log.md` — Phase 13b:
- **Spec adherence:** Did purchase action appear on detail page as specified (not card)? Did tool equip/unequip route correctly (group pool ↔ worker, consuming iron_tools from town inventory)?
- **Unprompted additions:** Did Claude add Blacksmith/Barracks/Market detail pages ahead of schedule?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did tool equip/unequip alter Phase 13a navigation behavior or Phase 12 barracks equipment?
- **Test pass rate:** X of 6 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record tool equip/unequip UI choices and group inventory purchase placement. Update "Navigation Structure — Drill-Down" in `TownBuilder2.md`.

---

### Phase 13c — Building Detail Pages (Crafting + Market)

#### Goal
Implement detail pages for Blacksmith, Barracks, and Market, completing the full building detail drill-down system.

#### Scope
- Blacksmith detail page: crafting queue displayed, craft item buttons (Iron Tools, Iron Sword, Iron Armor) with costs and base turns, upgrade options
- Barracks detail page: guard equipment panel — equip/unequip Iron Sword and Iron Armor per guard (same logic as Phase 12 card-level panel, now also accessible from detail page)
- Market detail page: buy/sell buttons for each resource at fixed rates from spec; `tradeUsedThisTurn` enforced (action disabled after first trade each turn)

#### Out of scope
- Three-level navigation stack (future)
- Any new game logic

#### Dependencies
- Phase 13b complete and passing

#### Test criteria
- PASS: Blacksmith detail page shows crafting queue and craft buttons
- PASS: Market detail page shows buy/sell buttons for all 4 resources at correct fixed rates
- PASS: Executing a trade deducts resources/gold correctly
- PASS: Second trade action button is disabled after first trade in a turn
- PASS: `tradeUsedThisTurn` resets after End Turn
- PASS: Barracks detail page shows guard equipment panel with equip/unequip buttons per guard

#### Build report instructions
Record in `build-log.md` — Phase 13c:
- **Spec adherence:** Did trade rates match spec exactly? Did Barracks equip panel match Phase 12 behavior?
- **Unprompted additions:** Did Claude add price fluctuation, combat simulation, or other future features?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter Phase 13b navigation behavior or any card behavior?
- **Test pass rate:** X of 6 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record trade UI decisions (button layout, rate display). Update "Market" section in `TownBuilder2.md`.

---

## Phase 14 — AI Narrator + Chronicle

---

### Phase 14a — getFlavor + Async State Mutation

#### Goal
Implement `getFlavor` and wire it into the End Turn handler using the correct single-`setGame` async mutation pattern.

#### Scope
- `getFlavor(logEntry)` async function — constructs prompt from log entry data, calls Anthropic API using the model and system prompt specified in the spec, returns trimmed text
- `endTurn` handler: `nextTurn` runs synchronously first; then `getFlavor` is called; then the returned text is written into `log[last].flavor` in a single `setGame` call
- `busy` state: true during API call, End Turn button disabled
- System prompt and user prompt content must match spec exactly
- No Authorization header in the fetch call

#### Out of scope
- Chronicle `flavor` display (Phase 14b)
- Error handling (Phase 14b)
- System prompt iteration (testing activity, not a build task)

#### Dependencies
- Phases 1–13 complete and passing

#### Test criteria
- PASS: End Turn calls the API after `nextTurn` runs
- PASS: `flavor` is written into the last log entry in a single `setGame` call (not two setState calls)
- PASS: End Turn button is disabled while `busy` is true
- PASS: API response uses `claude-sonnet-4-6` model
- PASS: `max_tokens` is set to 120

#### Build report instructions
Record in `build-log.md` — Phase 14a:
- **Spec adherence:** Did the async state mutation pattern match the spec's `endTurn` pattern exactly (single `setGame` call after API resolves)?
- **Unprompted additions:** Did Claude add retry logic, error toasts, or Chronicle display ahead of schedule?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter turn resolution or Phase 7 End Turn behavior?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record model confirmed and any async pattern deviations. Update "AI Narrator" section in `TownBuilder2.md`.

---

### Phase 14b — Chronicle Display & Error Handling

#### Goal
Display `flavor` in the Chronicle and add an error boundary so API failures do not crash End Turn.

#### Scope
- Chronicle: displays `flavor` as italic text under each log entry when non-empty
- Error boundary or try/catch around the API call so an API failure does not crash the app — show an error indicator; turn state still resolves
- No Authorization header in the fetch call (verified here if not confirmed in 14a)

#### Out of scope
- System prompt iteration (testing activity)
- Narrator creativity improvements (v2 testing priority, not a build phase)
- Save/load UI

#### Dependencies
- Phase 14a complete and passing

#### Test criteria
- PASS: Chronicle displays `flavor` in italics when non-empty
- PASS: A turn with no API response (empty content) does not crash — `flavor` remains `""`
- PASS: No Authorization header is present in the request
- PASS: API failure during End Turn shows an error indicator and does not crash; turn still resolves
- PASS: System prompt matches spec text exactly (or deviations are recorded in the build log)

#### Build report instructions
Record in `build-log.md` — Phase 14b:
- **Spec adherence:** Did the Chronicle display and error boundary match the spec exactly?
- **Unprompted additions:** Did Claude add retry logic, auto-dismiss alerts, or other unspecified UI?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter Phase 14a async mutation behavior or Phase 7b Chronicle rendering?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record the actual system prompt used (paste verbatim if adjusted during testing). Update "AI Narrator" section in `TownBuilder2.md`.

---

## Phase 15 — Events v2

---

### Phase 15a — Pool Completeness & Flag Chains

#### Goal
Verify all three event pools are fully populated, confirm flag chain behavior, and check the cooldown system.

#### Scope
- Verify all three event pools are fully populated per the spec (no missing events from Early, Mid, or Late)
- Verify the drought → famine flag chain fires and clears correctly
- Verify the plague rumor → traveling bard clearing chain
- `lastEventId` cooldown confirmed working

#### Out of scope
- Building mitigation interactions (Phase 15b)
- New event types or flags not in the spec

#### Dependencies
- Phase 5 (Events v1) complete; all phases up to 14 complete and passing

#### Test criteria
- PASS: All events in all three pools have `id`, `msg`, `fx`, and `w` fields; no required field is missing
- PASS: Same event does not fire on back-to-back turns (`lastEventId` cooldown working)
- PASS: Drought sets flag; next eligible turn famine event fires and clears flag
- PASS: Traveling bard event clears `plagueRumor` flag when active
- PASS: Bandit Warlord event (Late pool) applies correct `fx` values

#### Build report instructions
Record in `build-log.md` — Phase 15a:
- **Spec adherence:** Did all event pool entries match the spec list? Were any events missing or added?
- **Unprompted additions:** Did Claude invent new events or flags?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter any prior event behavior from Phase 5?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any event pool corrections or flag chain behavior decisions. Update "Events System" section in `TownBuilder2.md`.

---

### Phase 15b — Building Interactions & 20-Turn Stability

#### Goal
Verify building mitigation interactions (Vault, Watchtower, guards) and confirm the system is stable across 20+ turns.

#### Scope
- Verify Stone Vault interaction: if Market has `upgrades.vault >= 1`, halve gold loss on theft events
- Verify Watchtower + guard strength stacking for raid/bandit events
- Run 20+ turns and verify no crashes, no missing event fields, no infinite loops

#### Out of scope
- New event types not in the spec
- Any changes to Phase 4–5 logic that have not been flagged as corrections

#### Dependencies
- Phase 15a complete and passing

#### Test criteria
- PASS: Stone Vault halves gold loss on theft events when Market has `upgrades.vault >= 1`
- PASS: Guard mitigation on bandit event reduces fx correctly at all three strength thresholds
- PASS: Watchtower + guard strength stacking verified for raid events
- PASS: `lastEventId` cooldown confirmed working for Late pool events
- PASS: Running 20 consecutive End Turns without crashing

#### Build report instructions
Record in `build-log.md` — Phase 15b:
- **Spec adherence:** Did building interactions match the spec's mitigation stack order?
- **Unprompted additions:** Did Claude add new mitigation layers or event types?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did this phase alter any prior event or mitigation behavior?
- **Test pass rate:** X of 5 passed on first try
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record any mitigation interaction edge cases or 20-turn stability issues. Update "Events System" section in `TownBuilder2.md`.

---

## Phase 16a — Save / Load

### Goal
Wire export-to-clipboard and import-by-paste save/load on the Dashboard, and add an error boundary around End Turn.

### Scope
- Export button: `JSON.stringify(game)` → `navigator.clipboard.writeText()`; show brief confirmation on success
- Import: text area for JSON paste → `JSON.parse` → `validateSave` → `setGame`; show error message on invalid input or version mismatch
- Save/load UI placed on Dashboard (below Chronicle)
- Error boundary or try/catch around `endTurn` so an API failure does not crash the app — show an error indicator; turn state still resolves

### Out of scope
- Visual polish (Phase 16b)
- Any new gameplay features
- Any changes to game logic

### Dependencies
- All phases 1–15 complete and passing

### Test criteria
- PASS: Clicking Export copies valid JSON to clipboard
- PASS: Pasting valid JSON into Import field loads game state correctly
- PASS: Pasting invalid JSON shows an error message and does not crash
- PASS: Save/load UI is visible on Dashboard page
- PASS: API failure during End Turn shows an error indicator and does not crash; turn still resolves

### Build report instructions
Record in `build-log.md` — Phase 16a:
- **Spec adherence:** Did save/load match the spec's export/import and validation pattern exactly?
- **Unprompted additions:** Did Claude add features (auto-save, version migration) not in scope?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did save/load UI alter Dashboard layout or Chronicle behavior?
- **Test pass rate:** How many of the 5 test criteria passed without correction?
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Spec update:** Record save/load UI placement, error message copy, and error boundary approach. Update "Save / Load System" section in `TownBuilder2.md`.

---

## Phase 16b — Polish + Distribution

### Goal
Final visual polish, responsive layout verification, and distribution readiness audit.

### Scope
- Visual polish: consistent card styling, disabled state styling, resource icons, building icons verified for all 8 types, 44px touch targets confirmed across all interactive elements
- Responsive layout verified at narrow width (320px) and at 700px max width — no horizontal overflow
- Empty states: message when no buildings of a type exist on a page
- Final single-file `.jsx` audit — no external dependencies, no CDN imports beyond artifact environment, no `localStorage`, no `<form>` elements, no Authorization headers

### Out of scope
- Any new gameplay features
- Win/lose conditions (structure present, not activated in v2)
- Any changes to game logic

### Dependencies
- Phase 16a complete and passing

### Test criteria
- PASS: Game runs at 320px viewport without horizontal overflow
- PASS: All 8 building icons render correctly
- PASS: Empty Resource Buildings page shows a message when no resource buildings have been built
- PASS: File is a single self-contained `.jsx` with no `localStorage`, no `<form>` elements, no Authorization header
- PASS: Sharing the conversation link loads the game for a new viewer with a fresh state
- PASS: All card styles, disabled states, and interactive elements meet 44px minimum touch target across all pages

### Build report instructions
Record in `build-log.md` — Phase 16b:
- **Spec adherence:** Did the polish pass cover all 8 building types and all 5 pages?
- **Unprompted additions:** Did Claude add features (sound, animations, win screens) not in scope?
- **Corrections needed:** How many rounds of fixes were required?
- **Breakage introduced:** Did visual changes alter any game logic or Phase 16a save/load behavior?
- **Test pass rate:** How many of the 6 test criteria passed without correction?
- **Quality score:** 1–5
- **Session length:** Approximate exchanges
- **Narrator tuning:** Iterate on the AI narrator system prompt and word limit during this session; paste the final system prompt verbatim into this log entry. Update the "AI Narrator" section in `TownBuilder2.md` to reflect any changes.
- **Spec update:** Record final visual decisions. Mark all 42 phases as "Complete" in the Build Phase Status table in `TownBuilder2.md`.

---

## Phase 17 — Custom Icons

### Goal
Replace the emoji building icons in `BLDG_DEF` with custom SVG icons created in claude.ai/design, inlined directly into the JSX with no external dependencies.

### This phase begins in claude.ai/design, then finishes in Claude Code.

---

### First, create the icons in claude.ai/design

**Step 1 — Open claude.ai/design and reference your design system**
Go to [claude.ai/design](https://claude.ai/design) and start a new conversation. Paste in your color palette from the Visual Design System section of `TownBuilder2.md` so the icons match the game's visual style:

> "I have a medieval town-building game with this color palette: [paste your hex values]. I need flat SVG icons for 8 building types, sized 32×32. They should be simple, readable at small sizes, and fit the dark medieval theme."

**Step 2 — Generate icons in two batches**
First batch:

> "Create simple flat SVG icons for: Farm (wheat stalks or crop rows), Lumberyard (axe with logs), Mine (pickaxe over a cave opening), Blacksmith (hammer over an anvil). 32×32, flat style, use the palette we discussed."

Second batch:

> "Now create icons for: Barracks (crossed swords with a shield), House (simple house silhouette), Tavern (drinking mug or barrel), Market (merchant scales or stall awning). Same size and style."

Adjust any icons that don't look right — ask for a simpler version, different symbol, or color tweak.

**Step 3 — Get the raw SVG markup**
For each icon you're happy with, ask:

> "Give me the raw SVG markup for the [Building Name] icon so I can paste it into my code."

Copy each SVG string into a plain text document. You will need all 8 when you come to Claude Code.

---

### Then, finish in Claude Code

**Step 4 — Start a new Claude Code session**
Open a new session and say:

> "Start Phase 17. Here are my SVG strings for all 8 building icons: [paste them all, labeled by building type]."

Claude Code will:
- Create a `BUILDING_ICONS` object constant keyed by building type (e.g. `farm`, `house`)
- Update each `BLDG_DEF` entry's `icon` field to reference the SVG component
- Render icons as inline SVG in all places that currently render the emoji string

### Scope
- `BUILDING_ICONS` constant added to `TownBuilder2.jsx` with one SVG entry per building type
- `BLDG_DEF` icon fields updated from emoji strings to SVG references
- Icon rendered in: building cards, build section, building detail pages

### Out of scope
- Animated icons
- Icon hover or active states
- Any gameplay changes
- Any changes to game logic or state

### Dependencies
- Phase 16b complete and passing

### Test criteria
- PASS: All 8 building types display custom SVG icons (not emoji) on all pages where icons appear
- PASS: Icons are legible at card size (approximately 32px)
- PASS: No external image URLs — all SVG is inlined in the JSX
- PASS: File still has no external dependencies, no `<form>` elements, no localStorage
- PASS: No game logic was changed — End Turn, assignments, crafting, and save/load all work as before

### Build report instructions
No formal build-log entry is required. Add a brief note to the Phase 16b log entry (or a new addendum line) recording that icons were replaced in Phase 17 and noting the visual style used.

---

# Part 2 — End-of-Phase Workflow

## After Each Phase

Claude Code builds the `.jsx`. The user pastes `TownBuilder2.jsx` into a claude.ai artifact conversation for gameplay testing only. All logging and spec updates happen here in Claude Code.

1. **Test**: User pastes `TownBuilder2.jsx` into claude.ai to test gameplay and reports findings back to Claude Code
2. **Log**: Claude Code drafts the build-log entry per the phase's Build report instructions, shows it to the user for review, and writes it to `build-log.md` only after confirmation
3. **Spec update**: Claude Code proposes any changes to `TownBuilder2.md` reflecting deviations, decisions, or corrections; shows them for confirmation before writing
4. **Close the session**: The phase is now complete. Do not begin the next phase in this session.

## Starting a New Phase

Open a **new Claude Code session** for each phase. No prompt preparation is needed — CLAUDE.md loads automatically as project instructions, and Claude Code reads `build-plan.md`, `TownBuilder2.md`, and `TownBuilder2.jsx` directly. To begin, simply tell Claude Code which phase to start:

> "Start Phase N."

Claude Code will read the phase block, read the current spec and `.jsx`, and begin.
