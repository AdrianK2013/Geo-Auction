# Geo-Auction UI Makeover Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace Geo-Auction's cartoon styling with the atlas-catalogue identity on every screen, without changing game behaviour.

**Architecture:** One self-contained `index.html` (artifact). Replace the head `<style>` block and the view-layer markup/classes; change map colour constants and canvas label styling; leave engine, lots, autocorrect, moderation, rooms untouched.

**Tech Stack:** HTML/CSS/vanilla JS, Google Fonts (Fraunces, Instrument Sans), Playwright for checks.

**Spec:** docs/superpowers/specs/2026-12-28-ui-makeover-design.md

## Global Constraints
- Colours, fonts and shapes exactly as in the spec's Decisions.
- No change to functions in the engine (`startGame`, `startLot`, `act`, `settle`, `botTick`), `buildLots`, `fix`, `bad`, networking.
- Works at 390px, 720px and 1280px wide with no sideways scroll.
- `prefers-reduced-motion` and the in-game "Animations" setting turn off all motion.

## Review Focus
- Long lot rules (up to ~110 characters) on a phone: wrap without pushing the ledger off screen.
- Result screen with 30+ missed countries on a phone: list scrolls, Next button always visible.
- Four players in a room on a phone: paddles stay on one row (scroll sideways inside the row).
- Room chat docked on a 1000px+ screen: game still fits beside it.
- Calm mode: SOLD stamp and gavel appear in their final state with no animation.

---

### Task 1: Tokens, fonts and base styles
**Files:** Modify `index.html` (head `<style>`, font `<link>`)
- [ ] Replace the font link with Fraunces (opsz 9..144, wght 400..700) + Instrument Sans (400..700).
- [ ] Replace the stylesheet: tokens from the spec, buttons (`.btn`, `.btn.primary`, `.btn.red`, `.btn.quiet`), inputs, panels, top bar, paddles, lot line, board, ledger, chips, dialogs, chat, toast, settings, home layout, phone rules, reduced motion.
- [ ] Check: `node tests/shots.js 1280` renders home with no console errors.

### Task 2: Home screen
**Files:** Modify `renderHome`, `startDemo` ticker markup.
- [ ] Laptop: catalogue column (headline, line, Play now, three mode rows, record row) beside the map plate with its caption; how-it-works as a 4-step row beneath (it is a sequence).
- [ ] Phone: headline, map plate (min 220px tall, caption below the map not over it), Play now, modes, record, steps.
- [ ] Check: screenshots at 1280/720/390; no overflow.

### Task 3: Game screen (bid, prove, result, over), blitz, lobby
**Files:** Modify `mountPlay`, `paddles`, `updatePlay`, `buildCtl`, `renderBlitz`, `slam`, `callout`, `GAVEL_BIG`, hearts markup.
- [ ] Lot line, board, ledger layout; paddles as compact tags in one scrollable row.
- [ ] Result: verdict + missed list in a scroll box (max-height) and Next as its own row.
- [ ] Gavel redrawn as a line-drawn wooden gavel; SOLD stamp in red ink; Prove-it callout as a red slab.
- [ ] Check: `node tests/game.js` plays bid → prove → result → over; screenshots each phase at 390 and 1280.

### Task 4: Map palette
**Files:** Modify `EDGE`, `DIMC`, `GOLD`, `LAND`, silhouette shadow, grid lines, small-country dots, name tags in `drawMap`.
- [ ] Sea from CSS token, land tints, ink borders; named answers in the player colour, missed answers in a red-ink wash (#C2312A at ~45%).
- [ ] Check: result screenshot shows named (player colour) vs missed (red wash) clearly.

### Task 5: Settings, chat, dialogs, toasts
**Files:** Modify `renderSettings`, `mountChat`, `askLeave`, `egg`.
- [ ] Restyle with panels and segmented options; keep every control and id.
- [ ] Check: `node tests/room.js` (host, guest, chat, filter, mute, kick, rename) passes; screenshots.

### Task 6: Verify and ship
- [ ] Run all checks; independent review of the diff; publish to artifact 2fc97b7c…; push repo; Vercel.
