# TownBuilder 2 — Living Design Specification

**Version:** 1.0 (Pre-build planning complete)
**Last Updated:** Phase 0a — Design System Complete (2026-05-11)
**Status:** Phase 0 in progress — design system done, wireframes pending

---

## Purpose of This Document

This is the single source of truth for TownBuilder 2. It is updated after every build phase to reflect **actual implemented state** — not intended behavior. If a formula was adjusted, a field was renamed, or a scope item was skipped, it is recorded here so future phases have accurate context.

**How it is used during builds:** No manual paste is needed. Each build phase runs in a new Claude Code session. Claude Code reads this file, `build-plan.md`, and the current `TownBuilder2.jsx` directly from the project directory. To start a phase, simply say "Start Phase N." — Claude Code handles the rest.

---

## Project Overview

A turn-based medieval town building game that runs entirely inside a Claude artifact as a single `.jsx` file. The player manages resources, constructs buildings, assigns named citizens to work, crafts items, equips citizens, and receives AI-narrated summaries each turn. Progress is saved via manual JSON export/import (clipboard).

**Platform:** Claude.ai artifact (React JSX, single file)
**Distribution:** Share conversation link or paste `.jsx` file into any Claude chat
**Save system:** Manual export to clipboard, import by paste
**Codebase:** Built from scratch — `TownBuilder-v1.jsx` exists in the project directory as read-only reference; do not copy from it or treat it as a starting point

---

## Visual Design System

*Filled in from Phase 0 (claude.ai/design session, 2026-05-11). Source file: `design/Design System.html`.*

### Color Palette

#### Ink — Base & Surfaces

| Token | Hex | Used For |
|-------|-----|----------|
| ink-900 | `#0C1422` | Page background |
| ink-800 | `#14213A` | Card / panel background |
| ink-700 | `#1D2C4A` | Raised surface, secondary button bg |
| ink-600 | `#2A3A5C` | Borders, dividers |

#### Stone — Text & Chrome

| Token | Hex | Used For |
|-------|-----|----------|
| stone-50 | `#F1ECE1` | Primary text (parchment) |
| stone-200 | `#C8C0AD` | Secondary text, descriptions |
| stone-400 | `#8A8270` | Muted / disabled text |
| stone-600 | `#4A4738` | Stone surface |

#### Accents

| Token | Hex | Used For |
|-------|-----|----------|
| gold-500 | `#D4A64A` | Primary CTAs, level badges, headers, gold resource |
| gold-400 | `#E8C478` | Button hover / highlight |
| gold-700 | `#8A6420` | Button border / pressed |
| moss-500 | `#6B8A3A` | "New" ribbon, confirmations, available state |
| moss-400 | `#8AA852` | Moss hover |
| moss-700 | `#3F5520` | Moss border |
| rust-500 | `#B04A2A` | Destructive actions, low-resource warning |
| rust-400 | `#C8623D` | Rust hover, low-value text |
| rust-700 | `#6B2510` | Rust border |

#### Resource Colors

| Resource | Hex |
|----------|-----|
| Wood | `#A16B3A` |
| Stone | `#9A9388` |
| Food | `#C47A3D` |
| Metal | *(not yet defined — use stone color as placeholder)* |
| Gold | `#D4A64A` (= gold-500) |

### Typography

| Role | Font | Size | Weight | Letter-spacing | Line-height |
|------|------|------|--------|----------------|-------------|
| Display XL | Cinzel | 32px | 700 | +2% | 1.2 |
| Display LG | Cinzel | 22px | 600 | +4% | 1.2 |
| Display MD | Cinzel (CAPS) | 16px | 600 | +6% | 1.2 |
| Body LG | Inter | 16px | 400 | — | 1.5 |
| Body | Inter | 14px | 400 | — | 1.5 |
| Caption | Inter | 12px | 400 | — | 1.4 |
| Mono / Resource values | JetBrains Mono | 12–13px | 400–600 | +8% | — |

**Font stack declarations:**
```css
--font-display: "Cinzel", "Trajan Pro", Georgia, serif;
--font-body:    "Inter", -apple-system, system-ui, sans-serif;
--font-mono:    "JetBrains Mono", ui-monospace, Menlo, monospace;
```

- **Cinzel** — display font for all headings, card titles, button labels (Roman inscription feel)
- **Inter** — body and UI text (clean at small mobile sizes)
- **JetBrains Mono** — numeric values, level badges, cost pills, all mono labels

### Spacing & Sizing

| Token | Value | Used For |
|-------|-------|----------|
| Page max width | 700px | Outer container |
| Touch target min | 44px | All interactive elements |
| Spacing scale | 4 · 8 · 10 · 12 · 18 · 28 px | 4-pt grid |
| Card padding | 12px | Inner padding on building cards |
| Card gap | 12px | Space between cards |
| Card border-radius | 12px (r-lg) | Building card rounded corners |
| Button border-radius | 8px (r-md) | Standard buttons |
| Small radius | 4px (r-sm) | Ribbons, cost pills |
| Card shadow | `0 2px 0 #00000055, 0 8px 18px #00000077` | Drop shadow on cards |
| Button shadow | `0 2px 0 #00000077` | 2px hard bottom shadow |
| Card thumbnail height | 96px | Building card image area |
| Resource bar icon | 18px × 18px | Default resource icon size |
| Resource bar icon (compact) | 14px × 14px | Compact bar variant |

### Button Styles

| Variant | Background | Text Color | Border |
|---------|------------|------------|--------|
| Primary | `linear-gradient(180deg, #E8C478 0%, #D4A64A 100%)` | `#2A1F08` | `#8A6420` |
| Secondary | `linear-gradient(180deg, #1D2C4A 0%, #14213A 100%)` | `#F1ECE1` | `#2A3A5C` |
| Destructive | `linear-gradient(180deg, #C8623D 0%, #B04A2A 100%)` | `#FBE9DF` | `#6B2510` |
| Disabled | `#1D2C4A` (flat) | `#8A8270` | `#2A3A5C` |

- All buttons: min-height 44px, Cinzel 600, 13px, `letter-spacing: 0.08em`, `text-transform: uppercase`
- Active/pressed: `transform: translateY(1px)`, shadow collapses to 1px
- Hover: `filter: brightness(1.06–1.15)` depending on variant
- Disabled: `filter: grayscale(0.4)`, no shadow, `cursor: not-allowed`
- Small variant: min-height 36px, padding `0 12px`, 11px font

### Building Card Anatomy

```
┌──────────────────────────────────┐  border: 1px solid ink-600
│  [THUMBNAIL 96px — hatched bg]   │  border-radius: 12px
│                           [RIBBON]│  padding: 12px
│  TITLE                  LVL 01   │  background: gradient ink-800→#101a30
│  Description text…               │  shadow: card shadow
│ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─  │
│  🟤50  🪨20  💛100              │  (cost pills)
└──────────────────────────────────┘
```

- Card grid: 1 column (< 520px), 2 columns (≥ 520px), gap 12px
- Title: Cinzel 600, 15px, stone-50
- Level badge: JetBrains Mono 10px, gold-500 text, `#00000044` bg, 4px radius
- Description: 12px Inter, stone-200
- Cost area: top border `1px dashed ink-600`
- Cost pill: JetBrains Mono 11px + 10px color dot
- `ribbon-new`: moss-500 bg, `#0D1404` text
- `ribbon-locked`: ink-700 bg, stone-400 text, ink-600 border
- Locked card: `opacity: 0.6`

### Resource Bar Layout

- Order: Food · Wood · Stone · Metal · Gold · Happiness · Pop · Housing *(Chronicle log only — resource bar shows first 5 + Happiness)*
- Background: gradient ink-700→ink-800, ink-600 border, 8px radius, padding 6px 4px
- Each cell: icon + mono value; cells separated by `1px solid #00000044`
- Low state: value turns rust-400
- Default variant: shows value + cap (e.g. `1,240 / 2k`)
- Compact variant: value only (no cap), used on nested/detail screens

### End Turn Button

- Anchored to bottom-right of screen
- Left corners: pill-rounded (28px); right corners: squared (6px)
- Computed border-radius: `28px 6px 6px 28px`
- Style: btn-primary (gold gradient)

### Chronicle Log Cell Format

Each resource row in the Chronicle turn summary is a single line in a 2-column grid:

```
[icon] NAME   total  +net  (produced/lost)
```

- 8 cells total: Food · Wood · Stone · Metal · Gold · Happiness · Pop · Housing
- Zero-change entries shown in muted gray (stone-400) to hold position
- Net change: gold-500 if positive, rust-400 if negative, stone-400 if zero
- Sort toggle: ↕ newest / oldest
- Last turn: pinned at top with gold underline + "PINNED · LAST TURN" label; subsequent turns scroll below

### Notes

- Metal color not defined in the design session — use `#9A9388` (stone) as placeholder until Phase 17
- End Turn button shape (half-pill left, square right) is a confirmed design decision
- Population and Housing are Chronicle-only cells — they do not appear in the top resource bar
- Dashboard design is final; wireframes for remaining pages (Resource Buildings, Crafting, Town, People, Building Detail) are pending

---

## Architecture Principles

These rules apply to every phase. Fresh Claude must follow them without exception.

- **No `<form>` elements** — use `onClick` and `onChange` only
- **No `localStorage`, `sessionStorage`, `indexedDB`** — all fail silently in artifacts
- **No `window.storage`** — documented but unreliable, do not use
- **Single file output only** — all logic, styles, and UI in one `.jsx`
- **No Authorization header** in API calls — artifact inherits session auth automatically
- **All derived values computed on render** — never stored in state (maxPop, unassigned count, etc.)
- **Pure logic functions have no React dependencies** — nextTurn, calcProd, etc. are plain JS
- **Mobile-first layout** — max width 700px, flexWrap everywhere, 44px min touch targets
- **Exponential upgrade costs** — each level costs ~1.6x the previous level
- **Schema versioned from day one** — `version: 2` in every save

---

## Navigation Structure

### Top-Level Pages (Scroll-Snap Horizontal)

Scroll-snap container with dot indicators. Fallback: tab buttons if scroll-snap is unreliable in artifact environment.

| Page Index | Page Name          | Content                                                               |
|------------|--------------------|-----------------------------------------------------------------------|
| 0          | Dashboard          | **Town name** at top, resource bar, population, turn counter, turn summary, End Turn button |
| 1          | Resource Buildings | Farm, Lumberyard, Mine cards + **Build Resource Building** buttons    |
| 2          | Crafting Buildings | Blacksmith, Barracks cards + **Build Crafting Building** buttons      |
| 3          | Town Buildings     | House, Tavern, Market cards + **Build Town Building** buttons         |
| 4          | People             | All citizens, assignment status, equipment                            |

### Construction UI

Each category page (Resource, Crafting, Town) has a **"Build" section at the top** showing only building types that belong to that category. Each option displays its icon, name, and cost. Buttons are disabled (grayed) if the player cannot afford them. Clicking a buildable option immediately deducts resources and adds the building below existing buildings of that type on the same page.

Multiple buildings of the same type are permitted. Group inventory is shared across all buildings of that type (e.g., two Farms share one Farm Tools pool).

### Drill-Down (Two-Level Stack)

Tap any building card → opens Building Detail page
Back button → returns to Dashboard (two-level; upgrade to three-level in future)

Building Detail page contains:

- Workers/guards assigned / available
- **Tool equip/unequip controls per worker** (resource buildings only) — equip button assigns a tool from the building type's group pool to that worker's `equipment.tool` slot (disabled when pool is empty); unequip returns the tool to the group pool and sets `equipment.tool` to null. This panel appears directly alongside the worker assignment list on the same detail page.
- Crafting queue (Blacksmith only in v2)
- Upgrade options
- Current production output
- Group Inventory purchase action (resource buildings and Barracks only — see each building definition)
- Trade action (Market only)

### Building Sort Order

Within each page, buildings are sorted:

1. By category (hardcoded page assignment)
2. By order of construction (earlier built = appears first)

---

## Resource Model

### Primary Resources (stored in game state)

| Resource  | Key         | Source              | Notes                                           |
|-----------|-------------|---------------------|-------------------------------------------------|
| Food      | `food`      | Farm                | Consumed by population each turn. Subject to spoilage (see below). No hard cap. |
| Wood      | `wood`      | Lumberyard          | Used in build costs and crafting                |
| Stone     | `stone`     | Mine                | Used in build costs and upgrades                |
| Metal     | `metal`     | Mine                | Used in crafting at Blacksmith                  |
| Gold      | `gold`      | Mine (rare), Tavern, Market | Primary currency                        |
| Happiness | `happiness` | Tavern, House (comfort upgrade) | Clamped 0–100. Decays 3/turn base.  |

### Resource Rules

- Food consumption: `Math.ceil(population * 0.4)` per turn
- Happiness decay: 3 per turn (offset by Tavern production)
- Gold is currency for building and buying; metal/stone are materials for crafting and upgrades
- Mine output: Stone and Metal every turn; Gold is occasional (weighted random per turn, not guaranteed)

### Food Spoilage

Food has no hard cap but spoils naturally once surplus grows beyond what the town can reasonably consume.

**Logic:** Spoilage only activates when stored food exceeds 10 turns of consumption. Once active, a portion of that turn's production spoils in storage before it can be eaten — the warehouse is simply too full to cycle stock fast enough.

```js
function calcSpoilage(foodProduced, storedFood, population) {
  const dailyConsumption = Math.ceil(population * 0.4);
  const threshold = dailyConsumption * 10;
  if (storedFood <= threshold) return 0;
  const BASE_SPOILAGE_RATE = 0.15; // 15% of production spoils in storage
  return Math.floor(foodProduced * BASE_SPOILAGE_RATE);
}
```

- Base spoilage rate: **15% of food produced that turn**
- Activates only when `storedFood > population × 0.4 × 10`
- Spoilage rate improvable later via Storage building upgrade
- Spoilage is recorded as a dedicated `spoilage` field on the log entry and displayed to the player as: *"Due to a surplus of food stored in the warehouse, X food has spoiled."* This is a subtle hint to sell excess food at the Market.
- **Narrative framing:** Always present spoilage as food that rotted inside storage — never as food lost in transit or production.

---

## Item Model

Items are crafted at the Blacksmith and sit in the town inventory. When a building type **purchases** a tool using Iron Tools from town inventory, the tool moves into that building type's group inventory and becomes a specialized item. It is no longer a generic Iron Tool.

### Town Inventory Items (crafted at Blacksmith)

| Item       | Key          | Craft Cost         | Craft Time (turns) | Use                                                                        |
|------------|--------------|--------------------|--------------------|----------------------------------------------------------------------------|
| Iron Tools | `iron_tools` | Metal: 2, Wood: 1  | 2                  | Purchased by a building type → becomes specialized tool in group inventory |
| Iron Sword | `iron_sword` | Metal: 3           | 3                  | Crafted directly to Barracks group inventory                               |
| Iron Armor | `iron_armor` | Metal: 4, Stone: 2 | 3                  | Crafted directly to Barracks group inventory                               |

### Craft Destination Constant

The destination for each craftable item is defined once as a constant and referenced during turn resolution. Do not infer destination from item name.

```js
const CRAFT_DESTINATION = {
  iron_tools: "town",      // → inventory.iron_tools
  iron_sword: "barracks",  // → groupInventory.barracks.iron_sword
  iron_armor: "barracks",  // → groupInventory.barracks.iron_armor
};
```

### Building-Group Inventory (specialized tools)

When a building type purchases an Iron Tool, it is consumed from town inventory and added to that building type's shared pool as a specialized tool. All buildings of the same type draw from this shared pool.

| Building Type | Specialized Tool  | Key              | Worker Bonus When Equipped    |
|---------------|-------------------|------------------|-------------------------------|
| Farm          | Farm Tools        | `farm_tools`     | +4 food per worker            |
| Lumberyard    | Woodcutter's Axe  | `woodcutter_axe` | +3 wood per worker            |
| Mine          | Iron Picks        | `iron_picks`     | +2 stone, +1 metal per worker |

**Rules:**

- One Iron Tool from town inventory = one specialized tool added to the building group's pool
- Equipping a tool is a manual player action, not automatic on assignment
- Worker equips a tool → tool is reserved from the pool (unavailable to others)
- Worker unassigned from building → tool returns to the building group's pool automatically
- Tools do NOT return to town inventory when unequipped — they stay in the building group pool
- Pool is shared across ALL buildings of that type (e.g. two Farms share one Farm Tools pool)
- Purchase action is available on the building type's detail page, not per individual building

### Barracks Group Inventory

Barracks combat equipment is crafted at the Blacksmith and lands **directly** in the Barracks group inventory — it never passes through town inventory. Guards equip from this pool; unequipping returns items to the pool. Equipping is a manual player action.

Citizens assigned to the Barracks are called **guards** throughout the codebase and UI. Citizens assigned to all other building types are called **workers**. The People page displays both.

- Iron Sword → crafted directly to Barracks group inventory
- Iron Armor → crafted directly to Barracks group inventory
- Unequipped on reassignment → returns to Barracks group inventory

### Town Inventory State Shape

```js
inventory: {
  iron_tools: 0,  // only item that passes through town inventory
}
```

### Building-Group Inventory State Shape

```js
groupInventory: {
  farm:       { farm_tools: 0 },
  lumberyard: { woodcutter_axe: 0 },
  mine:       { iron_picks: 0 },
  barracks:   { iron_sword: 0, iron_armor: 0 },
}
```

### Crafting Queue Shape

```js
craftingQueue: [
  {
    id: "cq1",
    item: "iron_tools",
    turnsRemaining: 2,
  }
]
```

Each turn, all queue entries on all buildings with a `craftingQueue` array are decremented. When `turnsRemaining` hits 0, the item is added to the appropriate inventory using `CRAFT_DESTINATION` and the entry is removed.

**ID generation:** When a craft job is added to the queue, its `id` is set to `` `cq${game.nextCraftId}` `` and `game.nextCraftId` is incremented by 1.

### Future Expansion Hooks

- [ ] Farm produces specific crops (wheat, vegetables) — consumed by Cook building
- [ ] Paper Mill produces paper — consumed by Library
- [ ] Blacksmith tiers: Bronze → Iron → Steel (upgrade unlocks higher tier tools)
- [ ] Item durability (specialized tools degrade over turns of use)
- [ ] Building-specific tool tiers (Steel Picks outperform Iron Picks)

---

## Citizen Model

### Citizen State Shape

```js
{
  id: "c1",
  name: "Aldric",
  equipment: {
    weapon: null,   // item key or null, e.g. "iron_sword" (from Barracks group inventory)
    armor: null,    // item key or null, e.g. "iron_armor" (from Barracks group inventory)
    tool: null,     // specialized tool key or null, e.g. "farm_tools" (from building group inventory)
  },
  stats: {
    hp: 10,        // present in schema; not used in v2 calculations — reserved for v3 combat
    defense: 5,    // present in schema; not used in v2 calculations — reserved for v3 combat
    dexterity: 5,  // used in calcGuardStrength via statScore
    strength: 5,   // used in calcGuardStrength via statScore
  },
  // Future expansion:
  // skills: { farming: 0, smithing: 0, combat: 0, research: 0 }
  // assignedBuilding: "b1" (derived, not stored)
}
```

### Stat Rules

- All citizens start with identical base stats: HP 10, Defense 5, Dexterity 5, Strength 5
- Stats are present on all citizens but only `strength` and `dexterity` are actively used in v2, via `calcGuardStrength`
- `hp` and `defense` are in the schema for v3 — they are not read in any v2 calculation
- In v2, equipment effects are computed on the fly inside `calcGuardStrength` rather than modifying stored stat values — no stat fields are mutated when a citizen equips or unequips an item
- Stats persist when a citizen leaves the Barracks — experience is not lost
- Stats will improve through experience in v3

### Equipment Rules

- Tool slot: specialized tools come from and return to the building group pool for that building type
- Weapon/armor slots: items come from and return to Barracks group inventory
- No equipped item ever returns to town inventory
- Equipping is always a manual player action — assignment alone does not auto-equip

### Population Rules

- Base population cap: 5 (no houses built)
- Each House adds 10 to cap (+ upgrades)
- Growth: +1 citizen/turn if food > 0 AND population < cap (checked **after** food consumption is deducted)
- Loss: -1 citizen/turn if food = 0 (unassigned citizens leave first)
- Citizens are named individuals, never anonymous counts

### Population Cap Formula

```js
function calcMaxPop(buildings) {
  return 5 + buildings
    .filter(b => b.type === "house")
    .reduce((sum, h) => sum + 10 + (h.upgrades.rooms || 0) * 5, 0);
}
```

This is a pure derived function — never stored in state.

### Unassigned Citizens

A citizen is **unassigned** if their `id` does not appear in any building's `workerIds` array. This is always derived on render — never stored in state.

### Citizen Removal Rules

When a citizen is removed due to starvation or an event:

- **Starvation removal order:** Unassigned citizens are removed first. If all remaining citizens are assigned, the most recently assigned citizen is removed (last element in the relevant `workerIds` array).
- Equipped tool returns to that building type's group pool
- Equipped weapon returns to Barracks group inventory
- Equipped armor returns to Barracks group inventory
- Citizen is removed from any `workerIds` array they appear in

Death outside town walls → v3.

---

## Starting Conditions

| Field              | Value                                                    |
|--------------------|----------------------------------------------------------|
| Citizens           | Aldric, Mira, Brennan, Sable, Thorne                     |
| `nextCitizenId`    | 6                                                        |
| Buildings          | Farm (b1), House (b2)                                    |
| `nextBuildingId`   | 3                                                        |
| Starting pop cap   | 15 (base 5 + House 10)                                   |
| Worker assignments | Aldric (c1) assigned to Farm (b1); all others unassigned |

With Aldric assigned, Farm produces 3 food/turn against consumption of 2 — a +1 surplus from turn 1. This gives the player an immediate working example of how assignment affects production.

---

## Building System

### BLDG_DEF Structure

`BLDG_DEF` is a plain JS object keyed by building type string (e.g. `"farm"`, `"house"`). It is defined as a module-level constant before the component. Each entry has this shape:

```js
BLDG_DEF = {
  [type]: {
    name: string,
    icon: string,
    category: "resource" | "crafting" | "town",
    buildCost: { wood?: number, stone?: number, gold?: number },
    maxWorkers: (building) => number,  // real implementation — see maxWorkers Reference table below
    calcProd: (building, workers) => object,  // returns {} for Blacksmith and Barracks
    upgrades: {
      [key]: {
        name: string,
        max: number,
        cost: { wood?: number, stone?: number, gold?: number },
        desc: string,
      }
    }
  }
}
```

### maxWorkers Reference

All `maxWorkers` functions are defined inline on `BLDG_DEF` entries as real implementations from Phase 1 — not stubs.

| Building   | Base | Upgrade key | Formula                                    |
|------------|------|-------------|--------------------------------------------|
| Farm       | 2    | `workforce` | `(b) => 2 + (b.upgrades.workforce \|\| 0)` |
| Lumberyard | 2    | `workforce` | `(b) => 2 + (b.upgrades.workforce \|\| 0)` |
| Mine       | 2    | `workforce` | `(b) => 2 + (b.upgrades.workforce \|\| 0)` |
| Blacksmith | 1    | `forge`     | `(b) => 1 + (b.upgrades.forge \|\| 0)`     |
| Barracks   | 3    | `garrison`  | `(b) => 3 + (b.upgrades.garrison \|\| 0)`  |
| House      | 0    | —           | `() => 0`                                  |
| Tavern     | 2    | `hall`      | `(b) => 2 + (b.upgrades.hall \|\| 0)`      |
| Market     | 1    | `stalls`    | `(b) => 1 + (b.upgrades.stalls \|\| 0)`    |

---

### Building State Shape

```js
{
  id: "b1",
  type: "farm",           // key into BLDG_DEF
  category: "resource",   // "resource" | "crafting" | "town"
  workerIds: ["c1"],      // citizen IDs assigned here
  upgrades: {
    plots: 0,
    fertilizer: 0,
    workforce: 0,         // shared max-worker upgrade key across all building types
  },
  // Blacksmith only:
  craftingQueue: [],
}
```

### calcProd Signature

All production functions take both the building object and the array of assigned worker citizen objects. This is required to check each worker's equipped tool.

```js
// Correct signature — used everywhere
function calcProd(building, workers) { ... }

// Called as:
const workerObjs = building.workerIds.map(id => citizens.find(c => c.id === id));
const prod = calcProd(building, workerObjs);
```

**Non-producing buildings:** Blacksmith and Barracks return `{}` from `calcProd`. `calcAllProd` handles missing keys with `|| 0`, so no special casing is needed in the aggregation loop.

### calcAllProd

Iterates all buildings, calls `calcProd` for each, and sums results by resource type.

```js
function calcAllProd(buildings, citizens) {
  const totals = { food: 0, wood: 0, stone: 0, metal: 0, gold: 0 };
  buildings.forEach(b => {
    const workers = b.workerIds.map(id => citizens.find(c => c.id === id));
    const prod = calcProd(b, workers);
    for (const k in prod) totals[k] = (totals[k] || 0) + (prod[k] || 0);
  });
  return totals;
}
```

### Upgrade Cost Scaling

All base costs in building definition tables represent the **level 0→1 cost**. `scaledCost` is applied for all subsequent levels.

```js
function scaledCost(baseCost, currentLevel) {
  const multiplier = Math.pow(1.6, currentLevel);
  const result = {};
  for (const k in baseCost) result[k] = Math.ceil(baseCost[k] * multiplier);
  return result;
}
```

Level 0→1: base cost. Level 1→2: 1.6×. Level 2→3: 2.56×.

---

## Building Definitions

### FARM 🌾

**Category:** Resource
**Build Cost:** Wood: 20, Gold: 5
**Max Workers:** 2 base + Expand Workforce upgrade
**Production:** `calcProd(building, workers)` — per-worker contribution checked individually

```js
// Farm production formula
food = 1 + (upgrades.plots * 3) +
  workers.reduce((sum, w) =>
    sum + 2 + upgrades.fertilizer + (w.equipment.tool === "farm_tools" ? 4 : 0), 0)
```

| Upgrade          | Key          | Max | Base Cost          | Requirement | Effect                       |
|------------------|--------------|-----|--------------------|-------------|------------------------------|
| Field Plots      | `plots`      | 3   | Wood: 15, Gold: 10 | —           | +3 food/turn per level       |
| Fertilizer       | `fertilizer` | 2   | Gold: 15           | —           | +1 food per worker per level |
| Expand Workforce | `workforce`  | 2   | Wood: 20, Stone: 5 | —           | +1 max worker per level      |

**Group Inventory Action (on Building Detail page):** Purchase Farm Tools — costs 1 Iron Tool from town inventory, adds 1 `farm_tools` to Farm group pool.

---

### LUMBERYARD 🪵

**Category:** Resource
**Build Cost:** Wood: 10, Gold: 5
**Max Workers:** 2 base + Expand Workforce upgrade
**Production:** `calcProd(building, workers)` — per-worker contribution checked individually

```js
// Lumberyard production formula
wood = 1 + (upgrades.grove * 2) +
  workers.reduce((sum, w) =>
    sum + 2 + (w.equipment.tool === "woodcutter_axe" ? 3 : 0) +
    (upgrades.sawmill * 1), 0)
```

| Upgrade          | Key         | Max | Base Cost                    | Requirement | Effect                  |
|------------------|-------------|-----|------------------------------|-------------|-------------------------|
| Expand Grove     | `grove`     | 3   | Wood: 10, Gold: 8            | —           | +2 wood/turn per level  |
| Sawmill          | `sawmill`   | 1   | Wood: 20, Stone: 5, Gold: 30 | —           | +1 wood per worker      |
| Expand Workforce | `workforce` | 2   | Wood: 20, Stone: 5           | —           | +1 max worker per level |

**Group Inventory Action (on Building Detail page):** Purchase Woodcutter's Axe — costs 1 Iron Tool, adds 1 `woodcutter_axe` to Lumberyard group pool.

---

### MINE ⛏️

**Category:** Resource
**Build Cost:** Wood: 20, Stone: 10, Gold: 15
**Max Workers:** 2 base + Expand Workforce upgrade
**Production:** `calcProd(building, workers)` — per-worker contribution checked individually

```js
// Mine production formula
const baseStone = 2 + (upgrades.depth * 2);
const baseMetal = 1 + (upgrades.smelter * 1);
let stone = baseStone;
let metal = baseMetal;
workers.forEach(w => {
  const hasPick = w.equipment.tool === "iron_picks";
  stone += 2 + (hasPick ? 2 : 0);
  metal += 1 + (hasPick ? 1 : 0);
});
// Gold: rolled per worker each turn
const goldChance = 0.30 + (upgrades.depth * 0.05);
let gold = 0;
workers.forEach(() => {
  if (Math.random() < goldChance) gold += 1;
  if (Math.random() < 0.05) gold += 2; // lucky strike
});
```

| Upgrade          | Key         | Max | Base Cost                    | Effect                                            |
|------------------|-------------|-----|------------------------------|---------------------------------------------------|
| Deeper Shaft     | `depth`     | 3   | Wood: 15, Stone: 5, Gold: 10 | +2 stone/turn + improves gold roll odds per level |
| Smelter          | `smelter`   | 2   | Stone: 10, Gold: 25          | +1 metal/turn per level                           |
| Expand Workforce | `workforce` | 2   | Wood: 20, Stone: 5           | +1 max worker per level                           |

**Group Inventory Action (on Building Detail page):** Purchase Iron Picks — costs 1 Iron Tool, adds 1 `iron_picks` to Mine group pool.

---

### BLACKSMITH 🔨

**Category:** Crafting
**Build Cost:** Wood: 25, Stone: 15, Gold: 20
**Max Workers:** 1 base + forge upgrade
**Production:** `calcProd` returns `{}` — output is crafted items, not resources
**Special:** Has crafting queue. Workers reduce craft time.

**Craft time reduction is applied at queue-add time, not per-decrement:**

```js
turnsRemaining = Math.max(1, baseTurns - building.workerIds.length - (upgrades.quench * 1));
```

| Upgrade       | Key      | Max | Base Cost                     | Effect                              |
|---------------|----------|-----|-------------------------------|-------------------------------------|
| Larger Forge  | `forge`  | 2   | Stone: 15, Gold: 20           | +1 max worker per level             |
| Quench Tank   | `quench` | 1   | Stone: 10, Metal: 5, Gold: 30 | −1 turn on all crafting (min 1)     |
| Anvil Quality | `anvil`  | 2   | Metal: 5, Gold: 20            | Unlocks higher tier items (future)  |

**Craftable Items (v2):**

| Item       | Metal Cost | Wood Cost | Stone Cost | Base Turns | Destination             |
|------------|------------|-----------|------------|------------|-------------------------|
| Iron Tools | 2          | 1         | —          | 2          | Town inventory          |
| Iron Sword | 3          | —         | —          | 3          | Barracks group inventory|
| Iron Armor | 4          | —         | 2          | 3          | Barracks group inventory|

---

### BARRACKS ⚔️

**Category:** Crafting
**Build Cost:** Wood: 30, Stone: 20, Gold: 25
**Max Workers:** 3 base + garrison upgrade (workers = guards)
**Production:** `calcProd` returns `{}` — output is security, which affects event resolution
**Special:** Guards can be equipped with sword and/or armor as a manual player action. Guard strength is calculated each turn and used to resolve security events.

**Guard Strength Formula:**

In v2, equipment effects are applied directly inside this function. `hp` and `defense` are not used in v2.

```js
function calcGuardStrength(guards, barracksUpgrades) {
  const trainingBonus = (barracksUpgrades?.training || 0) * 0.5;
  return guards.reduce((total, guard) => {
    const weaponBonus = guard.equipment.weapon === "iron_sword" ? 1.5 : 0;
    const armorBonus  = guard.equipment.armor  === "iron_armor" ? 0.9 : 0;
    const statScore   = (guard.stats.strength + guard.stats.dexterity) / 10;
    return total + 1 + statScore + weaponBonus + armorBonus + trainingBonus;
  }, 0);
}
// guardStrength >= 5: raid fully blocked
// guardStrength 2–4: losses halved
// guardStrength < 2: full effect applies
```

**Group Inventory Action (on Building Detail page):** Equip guards with Iron Sword or Iron Armor from the Barracks group inventory pool.

| Upgrade          | Key          | Max | Base Cost                     | Effect                                                              |
|------------------|--------------|-----|-------------------------------|---------------------------------------------------------------------|
| Garrison         | `garrison`   | 2   | Wood: 20, Stone: 10, Gold: 20 | +1 max guard per level                                              |
| Watchtower       | `watchtower` | 1   | Wood: 15, Stone: 20, Gold: 15 | Security event fx reduced by 25% before guard mitigation is applied |
| Training Grounds | `training`   | 2   | Gold: 25                      | +0.5 guard strength per guard per level                             |

---

### HOUSE 🏠

**Category:** Town
**Build Cost:** Wood: 25, Stone: 5, Gold: 8
**Max Workers:** 0
**Production:** +10 population cap per house (derived via `calcMaxPop`, not via `calcAllProd`)

A House produces no happiness, gold, or resources by default. The `comfort` upgrade grants happiness per turn; an unupgraded House produces nothing. This is consistent with game mechanics — every citizen already has shelter, so base housing generates no morale bonus.

`calcProd` for House returns `{}`.

| Upgrade     | Key       | Max | Base Cost                    | Effect                       |
|-------------|-----------|-----|------------------------------|------------------------------|
| Extra Rooms | `rooms`   | 2   | Wood: 20, Stone: 5, Gold: 10 | +5 max pop per level         |
| Furnishings | `comfort` | 2   | Wood: 10, Gold: 15           | +3 happiness/turn per level  |

---

### TAVERN 🍺

**Category:** Town
**Build Cost:** Wood: 20, Stone: 5, Gold: 25
**Max Workers:** 2 base + hall upgrade

```js
// Tavern production formula
const gold      = 2 + (upgrades.hall * 2) + (upgrades.drinks * 3) + (workers.length * 2);
const happiness = 5 + (upgrades.drinks * 3) + (workers.length * 3);
return { gold, happiness };
```

| Upgrade      | Key      | Max | Base Cost                    | Effect                                |
|--------------|----------|-----|------------------------------|---------------------------------------|
| Larger Hall  | `hall`   | 2   | Wood: 15, Stone: 5, Gold: 18 | +1 max worker, +2 gold/turn per level |
| Fine Spirits | `drinks` | 2   | Gold: 20                     | +3 gold & +3 happiness/turn per level |

---

### MARKET ⚖️

**Category:** Town
**Build Cost:** Wood: 20, Stone: 10, Gold: 30
**Max Workers:** 1 base + stalls upgrade

```js
// Market passive production formula (gold per turn)
const gold = 3 + (workers.length * 3) + (upgrades.routes * 4);
return { gold };
// Trade actions are separate — one buy or sell per turn, tracked by tradeUsedThisTurn
```

**Special:** Player can initiate trades (sell resources for gold at fixed rates). One trade action per turn (tracked by `tradeUsedThisTurn`, reset at end of each turn). The buy/sell UI and the `tradeUsedThisTurn` flag are displayed on the **Market building detail page**. The action button is disabled after the first trade each turn.

**Fixed Trade Rates (v2) — same rate for buying and selling:**

| Resource | Sell for Gold | Buy with Gold |
|----------|---------------|---------------|
| Food ×5  | Gold ×1       | Gold ×1       |
| Wood ×3  | Gold ×1       | Gold ×1       |
| Stone ×4 | Gold ×1       | Gold ×1       |
| Metal ×2 | Gold ×1       | Gold ×1       |

One trade action per turn (buy OR sell one resource type). Rates are fixed in v2; fluctuation algorithm planned for v3.

| Upgrade      | Key      | Max | Base Cost                    | Effect                   |
|--------------|----------|-----|------------------------------|--------------------------|
| More Stalls  | `stalls` | 2   | Wood: 15, Stone: 5, Gold: 18 | +1 max worker per level  |
| Trade Routes | `routes` | 3   | Wood: 10, Stone: 5, Gold: 25 | +4 gold/turn per level   |
| Stone Vault  | `vault`  | 1   | Stone: 20, Gold: 40          | Halve theft event losses |

---

## Future Buildings (Designed, Not Built in v2)

| Building  | Category | Purpose                                                     |
|-----------|----------|-------------------------------------------------------------|
| Storage   | Town     | Increases resource caps, reduces food decay, prevents theft |
| Paper Mill| Crafting | Converts wood to paper (Library resource)                   |
| Library   | Town     | Happiness + education, assign citizens to study skills      |
| Chapel    | Town     | Happiness + future story events (weddings, ceremonies)      |

---

## Events System

### v2 Event Architecture

**Pool selection by turn:**

- Turns 1–9: Early pool only
- Turns 10–19: Early + Mid pool
- Turn 20+: Early + Mid + Late pool

**Cooldown:** `lastEventId` stored in state. Same event cannot fire twice in a row (filtered from pool before selection).

**Flag system:** Events can set boolean flags on game state. Subsequent events can require or be weighted by those flags.

**Requires semantics:** Events with a `requires` field are **excluded from pool selection entirely** if any required flag condition is not met. This is a hard filter, not a weight modifier.

**spawnCitizen:** Events may include `spawnCitizen: true`. When this fires during Turn Resolution, if `population < popCap`, a new citizen is created with base stats and the next unused name from `CITIZEN_NAMES`. If the town is already at cap, the spawn is silently skipped and a note is added to the log entry instead. `nextCitizenId` is incremented after creation.

**Citizen name pool constant:**

```js
const CITIZEN_NAMES = [
  "Aldric", "Mira", "Brennan", "Sable", "Thorne",
  "Edda", "Gareth", "Isolde", "Lewin", "Nara",
  "Oswin", "Petra", "Quill", "Rowena", "Stellan",
  "Tilda", "Uric", "Vessa", "Wren", "Yorick",
];
// Pick the first name not already used by an existing citizen.
// If all names are exhausted, generate "Settler {nextCitizenId}".
```

New citizen shape when spawned by event:

```js
{
  id: `c${nextCitizenId}`,
  name: // next unused name from CITIZEN_NAMES
  equipment: { weapon: null, armor: null, tool: null },
  stats: { hp: 10, defense: 5, dexterity: 5, strength: 5 },
}
```

```js
// Full event shape (all optional fields shown)
{
  id: "e_drought",
  msg: "A dry spell grips the land. Wells run low.",
  fx: { food: -15 },
  w: 2,
  sets: { droughtActive: true },
  requires: null,
  clears: null,
  spawnCitizen: false,   // omit or false on most events
  guardMitigation: false, // omit or false on most events
  vaultMitigated: false, // omit or false on most events; true on theft-type events where Stone Vault halves gold loss
}

// Follow-up event
{
  id: "e_famine",
  msg: "The drought worsens. Crops fail across the valley.",
  fx: { food: -30, happiness: -10 },
  w: 3,
  requires: { droughtActive: true },
  clears: { droughtActive: true },
}
```

**Guard interception:** Security events set `guardMitigation: true`. During Turn Resolution, `calcGuardStrength` is called and the result determines effect reduction before the event's `fx` are applied.

**Vault mitigation:** Events with `vaultMitigated: true` have their `fx.gold` halved if any Market building has `upgrades.vault >= 1`. This is applied before Watchtower and guard mitigation.

**Watchtower interception:** If the Barracks has `upgrades.watchtower >= 1` and the event has `guardMitigation: true`, apply a flat 25% reduction to the event's `fx` *before* guard strength mitigation runs. Vault mitigation has already been applied at this point.

Stacking logic (applied in this order):

1. If event has `vaultMitigated: true` AND any Market has `upgrades.vault >= 1`: halve `fx.gold`
2. If Watchtower built: multiply all `fx` values by `0.75`
3. Then apply guard strength mitigation:
   - guardStrength ≥ 5: remaining fx not applied (raid fully blocked)
   - guardStrength 2–4: remaining fx halved
   - guardStrength < 2: remaining fx applied in full

```js
// Example raid event
{
  id: "e_raid",
  msg: "Raiders strike at the edge of town.",
  fx: { food: -20, gold: -15 },
  guardMitigation: true,
  w: 2,
}
// No watchtower, no guards:        food -20, gold -15 (full)
// Watchtower only:                 food -15, gold -11 (75%)
// Guards 2–4, no watchtower:       food -10, gold -7  (50%)
// Watchtower + guards 2–4:         food -8,  gold -6  (37.5%)
// Guards ≥ 5 (with or without):    no effect (fully blocked)
```

### Event Flags State Shape

```js
eventFlags: {
  droughtActive: false,
  plagueRumor: false,
}
```

### Early Pool (Turns 1–9)

- Nothing unusual (weight 8)
- Merchant trades grain (food +15, gold −5)
- Heavy rain, bountiful harvest (food +20)
- Blight strikes fields (food −15)
- Timber prices surge (wood +15)
- Town festival (happiness +10, gold +5)
- Petty thieves (gold −10) — guardMitigation, vaultMitigated; Stone Vault halves `fx.gold` if vault upgrade ≥ 1
- New family arrives (spawnCitizen: true, happiness +5)
- Mild winter (wood +10)
- Local dispute (happiness −8)

### Mid Pool (Turns 10–19)

- Raiders test borders (food −20, wood −10) — guard mitigated
- Harsh winter (wood −20, happiness −10)
- Master craftsman settles (gold +20)
- Drought begins (food −15, sets droughtActive)
- Famine follows drought (food −30, happiness −10, requires droughtActive, clears droughtActive)
- Plague rumors (happiness −15, sets plagueRumor)
- Traveling bard (happiness +20, clears plagueRumor if active)

### Late Pool (Turn 20+)

- Bandit warlord demands tribute (gold −40, food −15) — guard mitigated
- Great storm reveals gold vein (wood −30, gold +30)
- Refugee flood (food −30, happiness −10)
- Noble gift (gold +50)

---

## Turn Resolution Order

1. Iterate over all buildings with a `craftingQueue` array and decrement each entry's `turnsRemaining`
2. Resolve completed crafts → use `CRAFT_DESTINATION` to route to appropriate inventory (town inventory for Iron Tools; Barracks group inventory for Iron Sword and Iron Armor)
3. Calculate production from all buildings (`calcAllProd`)
4. Calculate consumption (food per capita, happiness decay)
5. Calculate food spoilage (`calcSpoilage`); record result in log entry `spoilage` field; if spoilage > 0, append spoilage message to `msgs` ("Due to a surplus of food stored in the warehouse, X food has spoiled.")
6. Pick event from weighted pool (respecting cooldown and flags)
7. Apply event flags (set/clear)
8. If event has `guardMitigation: true`:
   - If event has `vaultMitigated: true` AND any Market building has `upgrades.vault >= 1`: halve `fx.gold` first
   - If Barracks has `upgrades.watchtower >= 1`: multiply all event `fx` values by `0.75`
   - Then call `calcGuardStrength(guardWorkers, barracksUpgrades)` and apply strength-based mitigation to the (already reduced) fx
9. If event has `spawnCitizen: true`: if `population < popCap`, create a new citizen (next unused name from `CITIZEN_NAMES`, base stats, increment `nextCitizenId`); otherwise log "No room for new arrivals"
10. Compute net deltas (Δgold, Δwood, Δstone, Δmetal, Δfood, Δhappiness)
11. Clamp happiness: `happiness = Math.max(0, Math.min(100, happiness))`
12. Resolve population change. Growth check (+1 citizen) runs **after food consumption is deducted** — population only grows if food remains > 0 after the turn's consumption is applied.
13. If population shrinks, remove citizen and strip assignments/equipment per Citizen Removal Rules
14. Record log entry — read `pendingBuilt` into the log entry's `built` field, then reset `pendingBuilt` to `[]` in the new state (see Log Entry Shape below)
15. Reset `tradeUsedThisTurn` to `false`
16. **Do not update `starveStreak` or `happyStreak` in v2 — these are reserved fields, not active**
17. After state set: call Anthropic API for narrator text
18. Write narrator text into last log entry (`log[last].flavor`)
19. Navigate to Dashboard (Page 0) and scroll container to top

---

## Log Entry Shape

Every turn appends one entry to `game.log`. The `flavor` field is written asynchronously after the state is set.

```js
{
  turn: 1,              // turn number this entry represents
  msgs: [],             // string[]: event messages + population change strings
  prod: {},             // calcAllProd result: { food, wood, stone, metal, gold }
  cons: {},             // consumption: { food: number, happiness: number }
  evFx: {},             // event fx as applied (post-mitigation): { food?, wood?, gold?, happiness? }
  built: [],            // string[]: display names of buildings constructed this turn; populated from game.pendingBuilt during nextTurn, then pendingBuilt is reset to []
  spoilage: 0,          // food units that spoiled in storage this turn (0 if threshold not exceeded)
  Δg: 0,               // net gold delta (production + event fx)
  Δw: 0,               // net wood delta
  Δs: 0,               // net stone delta
  Δm: 0,               // net metal delta
  Δf: 0,               // net food delta (production - spoilage - consumption + event fx)
  Δh: 0,               // net happiness delta (production - decay + event fx)
  Δpop: 0,             // population change this turn (+1, -1, or 0)
  totals: {             // final resource totals after all deltas applied
    gold: 0,
    wood: 0,
    stone: 0,
    metal: 0,
    food: 0,
    happiness: 0,
  },
  flavor: "",           // AI narrator text — written async after state set, initially ""
}
```

Log is capped at 40 entries (`.slice(-40)`).

---

## AI Narrator

**Model:** `claude-sonnet-4-6`
**Max tokens:** 120 (safety ceiling only — do not lower)
**When called:** After every End Turn, after state is set
**Stored:** In the log entry (`log[last].flavor`), never in global state
**System prompt:**

```
You are a narrator for a medieval town-building game.
Write exactly 1–2 short evocative sentences in past tense describing what happened this turn.
Be specific to the data provided. Tone: warm but occasionally foreboding.
Hard limit: 40 words. No markdown, no quotes, no preamble.
Never start with the town name.
```

Narrator creativity is a v2 testing priority. The 40-word limit and system prompt wording should be iterated on during testing to improve output quality beyond v1 results. System prompt iteration happens during Phase 16b polish — any changes to the system prompt or word limit made during that session should be recorded verbatim in the Phase 16b build-log entry.

**API call pattern (no auth header needed in artifacts):**

```js
const res = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    model: "claude-sonnet-4-6",
    max_tokens: 120,
    system: "...",
    messages: [{ role: "user", content: prompt }],
  }),
});
const data = await res.json();
const text = data.content?.[0]?.text?.trim() || "";
```

**Async state mutation pattern (critical):**

```js
const endTurn = async () => {
  setBusy(true);
  const nx = nextTurn(game);           // synchronous
  const flavor = await getFlavor(...); // async API call
  nx.log[nx.log.length - 1] = { ...nx.log[nx.log.length - 1], flavor };
  setGame({ ...nx });                  // single setState call
  setBusy(false);
};
```

---

## Save / Load System

**Export:** `JSON.stringify(game)` → `navigator.clipboard.writeText()`
**Import:** Paste JSON → validate shape → `setGame(parsed)`

**Import validation (minimum checks):**

```js
if (
  typeof parsed.version !== "number" ||
  typeof parsed.turn !== "number" ||
  !Array.isArray(parsed.citizens) ||
  !Array.isArray(parsed.buildings) ||
  typeof parsed.inventory !== "object"
) throw new Error("Invalid save");
```

**Sharing:** Share conversation URL (each viewer gets independent save state) or paste `.jsx` file into any Claude chat.

---

## Game State Shape (Complete)

```js
{
  version: 2,
  townName: "Ashford",
  turn: 1,

  // Resources (no hard caps except happiness 0–100)
  gold: 80,
  wood: 60,
  food: 50,
  stone: 20,
  metal: 10,
  happiness: 70,

  // People
  citizens: [
    { id: "c1", name: "Aldric",  equipment: { weapon: null, armor: null, tool: null }, stats: { hp: 10, defense: 5, dexterity: 5, strength: 5 } },
    { id: "c2", name: "Mira",    equipment: { weapon: null, armor: null, tool: null }, stats: { hp: 10, defense: 5, dexterity: 5, strength: 5 } },
    { id: "c3", name: "Brennan", equipment: { weapon: null, armor: null, tool: null }, stats: { hp: 10, defense: 5, dexterity: 5, strength: 5 } },
    { id: "c4", name: "Sable",   equipment: { weapon: null, armor: null, tool: null }, stats: { hp: 10, defense: 5, dexterity: 5, strength: 5 } },
    { id: "c5", name: "Thorne",  equipment: { weapon: null, armor: null, tool: null }, stats: { hp: 10, defense: 5, dexterity: 5, strength: 5 } },
  ],
  nextCitizenId: 6,

  // Buildings
  buildings: [
    {
      id: "b1",
      type: "farm",
      category: "resource",
      workerIds: ["c1"],
      upgrades: { plots: 0, fertilizer: 0, workforce: 0 },
    },
    {
      id: "b2",
      type: "house",
      category: "town",
      workerIds: [],
      upgrades: { rooms: 0, comfort: 0 },
    },
  ],
  nextBuildingId: 3,

  // Crafting
  inventory: {
    iron_tools: 0,
  },
  groupInventory: {
    farm:       { farm_tools: 0 },
    lumberyard: { woodcutter_axe: 0 },
    mine:       { iron_picks: 0 },
    barracks:   { iron_sword: 0, iron_armor: 0 },
  },
  nextCraftId: 1,

  // Turn tracking
  tradeUsedThisTurn: false,
  lastEventId: null,
  pendingBuilt: [],   // display names of buildings constructed since last End Turn; read into log entry's built[] then reset to [] each turn
  eventFlags: {
    droughtActive: false,
    plagueRumor: false,
  },

  // Win/Lose (inactive in v2, structure present for future activation)
  // starveStreak: tracks consecutive turns where food hit 0 — for future starvation loss condition
  // happyStreak: tracks consecutive turns of high happiness — for future prosperity win condition
  starveStreak: 0,
  happyStreak: 0,
  gameOver: false,
  gameWon: false,

  // Chronicle
  log: [],
}
```

---

## Known Future Work (Out of Scope for v2)

- [ ] Win/lose conditions (structure present, not activated)
- [ ] Trade caravan entities with travel events
- [ ] Weather delay events for caravans
- [ ] Citizen skill leveling (combat, farming, smithing, research)
- [ ] Library study assignment UI
- [ ] Paper Mill and Library buildings
- [ ] Storage building with resource caps and spoilage rate improvement
- [ ] Chapel and story events
- [ ] Market price fluctuation algorithm (v3)
- [ ] Three-level navigation stack (back to category page, not Dashboard)
- [ ] Item durability
- [ ] Personal citizen inventory (carrying items)
- [ ] Blacksmith upgrade tiers (Bronze → Iron → Steel)
- [ ] Produce-to-recipe chain (Farm crops → Cook → Meals)
- [ ] Citizen death outside town walls (equipment handling)
- [ ] v3 combat using `hp` and `defense` citizen stats
- [ ] v3 adventuring: citizens carry equipped weapons/armor on expeditions outside the Barracks — the `citizen.equipment.weapon` and `citizen.equipment.armor` fields are already designed to support this; equipping is not Barracks-exclusive in the data model
- [ ] claudebasedgamebuilding.md (distilled after v2 complete)
- [ ] AI narrator system prompt iteration for improved creativity (v2 testing priority)

---

## Build Effectiveness Tracking

Each phase session is logged in `build-log.md` with the following metrics, used to improve `claudebasedgamebuilding.md`:

| Metric               | Description                                               |
|----------------------|-----------------------------------------------------------|
| Spec adherence       | Did the output match this spec without deviation?         |
| Unprompted additions | Did Claude add things not asked for?                      |
| Corrections needed   | How many rounds of fixes were required?                   |
| Breakage introduced  | Did the phase break anything from a prior phase?          |
| Test pass rate       | What % of stated test criteria passed first try?          |
| Quality score        | 1–5 subjective rating of output quality                   |
| Session length       | Approximate number of exchanges before phase was complete |

---

## Pre-Build Planning Status

**Activity:** Splitting all build phases in `build-plan.md` into smaller sub-phases before any code is written.

**Why:** Original phases had up to 17 test criteria each. Target is 5–6 tests per sub-phase for high first-try reliability.

**Convention:**
- Related sub-phases share a number and use letters: 1a, 1b, 1c, 1d
- If an original phase splits into fundamentally different categories of work, it can become separate numbered phases with their own sub-phases
- Each sub-phase block in `build-plan.md` has its own goal, scope, out-of-scope, dependencies, test criteria, and build report instructions
- `build-log.md` and the Build Phase Status table below are updated for every sub-phase

**Progress:** All phases 0–17 restructured. Pre-build planning complete.

**To continue this activity in a new session, use this prompt:**
> "We are splitting build phases into smaller sub-phases before starting the TownBuilder 2 build. The convention is lettered sub-phases (e.g. 1a, 1b) with 5–6 test criteria each. Read the Pre-Build Planning Status section of TownBuilder2.md, then read the current Phase 5 block in build-plan.md, and continue the restructuring from there — proposing the split, then updating build-plan.md, TownBuilder2.md, and build-log.md."

---

## Build Phase Status

| Phase | Focus                                     | Status      |
|-------|-------------------------------------------|-------------|
| 0a    | Design system tokens & components         | Complete    |
| 0b    | Dashboard wireframe                       | In progress |
| 0c    | Resource Buildings wireframe              | In progress |
| 0d    | Crafting Buildings wireframe              | Not started |
| 0e    | Town Buildings wireframe                  | Not started |
| 0f    | People page wireframe                     | Not started |
| 0g    | Building Detail wireframe                 | Not started |
| 1a    | BLDG_DEF: shape & upgrades                | Not started |
| 1b    | BLDG_DEF: behavior + supporting constants | Not started |
| 1c    | INITIAL_STATE: people & buildings         | Not started |
| 1d    | INITIAL_STATE: resources & meta           | Not started |
| 2a    | createInitialState                        | Not started |
| 2b    | validateSave                              | Not started |
| 3a    | calcMaxPop + scaledCost                   | Not started |
| 3b    | calcSpoilage + calcGuardStrength          | Not started |
| 3c    | calcProd: Farm, Lumberyard, Mine          | Not started |
| 3d    | calcProd: Tavern, Market, {} + calcAllProd| Not started |
| 4a    | nextTurn: immutability, crafting, prod/cons | Not started |
| 4b    | nextTurn: population, removal, trade reset| Not started |
| 4c    | nextTurn: log entry, log cap, pendingBuilt| Not started |
| 5a    | Event pool definitions                    | Not started |
| 5b    | pickEvent: selection, cooldown, filtering | Not started |
| 5c    | applyEvent: fx, flags, spawnCitizen       | Not started |
| 5d    | Mitigation stack + nextTurn integration   | Not started |
| 6a    | Navigation container & page routing       | Not started |
| 6b    | Resource bar & touch targets              | Not started |
| 7a    | End Turn & state connection               | Not started |
| 7b    | Turn summary & Chronicle                  | Not started |
| 8a    | Resource buildings: build section & cards | Not started |
| 8b    | Resource buildings: worker assignment     | Not started |
| 9a    | Town buildings UI                         | Not started |
| 9b    | People page                               | Not started |
| 10a   | Upgrade UI & disabled states              | Not started |
| 10b   | Upgrade effects                           | Not started |
| 11a   | Blacksmith build, card & queue display    | Not started |
| 11b   | Queue resolution & timing effects         | Not started |
| 12a   | Barracks build & guard assignment         | Not started |
| 12b   | Equipment actions & event mitigation      | Not started |
| 13a   | Two-level nav stack + resource detail     | Not started |
| 13b   | Tool equip/unequip on resource detail     | Not started |
| 13c   | Building detail pages (crafting + market) | Not started |
| 14a   | getFlavor + async state mutation          | Not started |
| 14b   | Chronicle display & error handling        | Not started |
| 15a   | Pool completeness & flag chains           | Not started |
| 15b   | Building interactions & 20-turn stability | Not started |
| 16a   | Save / Load                               | Not started |
| 16b   | Polish + distribution                     | Not started |
| 17    | Custom icons (claude.ai/design → JSX)     | Not started |

---

## Changelog

| Version | Changes |
|---------|---------|
| 0.5 | Initial spec, pre-build corrections applied |
| 0.6 | Added: `calcMaxPop` formula; log entry shape; `BLDG_DEF` structure definition; `CRAFT_DESTINATION` constant; narrator system prompt draft; explicit multi-building permission statement; guards/workers terminology standardized; trade UI location (Market detail page); "scroll to top" clarified to "navigate to Dashboard (Page 0)"; `calcProd` returns `{}` for Blacksmith, Barracks, and House; Houses removed from happiness source table (no base production; comfort upgrade only); construction UI moved to per-category pages |
| 0.7 | Added: `vaultMitigated` event field and vault mitigation as step 1 in stacking logic and Turn Resolution step 8; `Δs` and `Δm` to Log Entry shape; stone and metal to `totals` in Log Entry; `maxWorkers` reference table with real formulas for all 8 building types; Build Phase Status table updated to 19 phases (9 → 9a/9b, 13 → 13a/13b, 16 → 16a/16b) |
| 0.8 | Design decisions finalized: town name displayed at top of Dashboard (Phase 7); tool equip/unequip UI lives on resource building detail pages alongside worker assignment (Phase 13a); `spoilage` added as dedicated field on log entry; food spoilage narrative reframed as "food spoiled in storage" (not in transit); `nextCraftId` increment logic documented; unassigned-first starvation removal added to Citizen Removal Rules; v3 adventuring note added to future work |
| 0.9 | Added claude.ai/design integration: Phase 0 (Design System, before Phase 1) and Phase 17 (Custom Icons, after Phase 16b) added to build plan; Visual Design System section added (placeholder, filled in after Phase 0); AI narrator model updated from `claude-sonnet-4-20250514` to `claude-sonnet-4-6`; narrator system prompt iteration assigned to Phase 16b; Build Phase Status table updated to 21 phases |
| 1.0 | Pre-build planning complete: Phases 6–17 split into 5–6-test sub-phases; Phase 6→6a/6b, Phase 7→7a/7b, Phase 8→8a/8b, Phase 10→10a/10b, Phase 11→11a/11b, Phase 12→12a/12b, Phase 13a→13a/13b (new), Phase 13b renamed→13c, Phase 14→14a/14b, Phase 15→15a/15b; total sub-phase count: 42; Build Phase Status table updated; build-plan.md and build-log.md updated to match |
| 1.1 | Phase 0a complete: Visual Design System section filled in — full color palette (ink/stone/gold/moss/rust + resource colors), typography (Cinzel/Inter/JetBrains Mono type scale), spacing tokens, button styles, card anatomy, resource bar layout, Chronicle log cell format, End Turn button shape; design files saved to `design/` folder; Phase 0 split into 0a–0g sub-steps in Build Phase Status table; 0a marked Complete, 0b–0c In progress (Dashboard finalized, Resource Buildings started but incomplete), 0d–0g Not started; Metal resource color noted as placeholder (#9A9388) pending Phase 17 |
