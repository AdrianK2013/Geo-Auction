---
name: Geo-Auction
description: A geography bluffing auction played as a loud neon arcade game.
colors:
  night-violet: "#14001F"
  violet-deep: "#2A0047"
  void-panel: "#0B0012"
  panel-raised: "#1E0730"
  rule: "#4A1A66"
  lilac-edge: "#B98CFF"
  ink: "#FFFFFF"
  ink-lilac: "#E9C6FF"
  placeholder-lilac: "#9A6BD0"
  arcade-black: "#000000"
  cyan-bid: "#00F0FF"
  cyan-bid-hover: "#7DF7FF"
  hot-pink-glow: "#FF2E88"
  hot-pink-fill: "#E0136F"
  hot-pink-text: "#FF6BAE"
  acid-yellow: "#F4FF3A"
  player-cyan: "#00F0FF"
  player-mint: "#7CFFB2"
  player-white: "#FFFFFF"
  player-periwinkle: "#6EA8FF"
  land-pink: "#FF2E88"
  land-rose: "#E33BB0"
  land-orchid: "#C83FD8"
  land-violet: "#A646F0"
  land-magenta: "#D93AC4"
  land-cerise: "#F2359E"
  land-amethyst: "#B843E6"
  land-dim: "#3A0F55"
typography:
  display:
    fontFamily: "Anton, Impact, Arial Narrow, sans-serif"
    fontSize: "clamp(64px, 11.5vw, 150px)"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Anton, Impact, Arial Narrow, sans-serif"
    fontSize: "clamp(24px, 2.9vw, 38px)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "0.01em"
  numeral:
    fontFamily: "Anton, Impact, Arial Narrow, sans-serif"
    fontSize: "60px"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "tnum"
  title:
    fontFamily: "Anton, Impact, Arial Narrow, sans-serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "0.02em"
  body:
    fontFamily: "Chakra Petch, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
  button:
    fontFamily: "Chakra Petch, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.04em"
  label:
    fontFamily: "Chakra Petch, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.18em"
rounded:
  none: "0px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "14px"
  lg: "22px"
  xl: "26px"
components:
  button:
    backgroundColor: "{colors.arcade-black}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
    height: "44px"
  button-hover:
    backgroundColor: "{colors.panel-raised}"
  button-bid:
    backgroundColor: "{colors.cyan-bid}"
    textColor: "{colors.night-violet}"
    typography: "{typography.numeral}"
    padding: "12px 0"
  button-bid-hover:
    backgroundColor: "{colors.cyan-bid-hover}"
  button-prove:
    backgroundColor: "{colors.hot-pink-fill}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "14px 28px"
  button-prove-hover:
    backgroundColor: "{colors.hot-pink-glow}"
    textColor: "{colors.night-violet}"
  button-play:
    backgroundColor: "{colors.acid-yellow}"
    textColor: "{colors.night-violet}"
    padding: "12px 20px 14px"
  lot-banner:
    backgroundColor: "{colors.acid-yellow}"
    textColor: "{colors.night-violet}"
    typography: "{typography.headline}"
  clock:
    backgroundColor: "{colors.acid-yellow}"
    textColor: "{colors.night-violet}"
    height: "44px"
  clock-hot:
    backgroundColor: "{colors.hot-pink-fill}"
    textColor: "{colors.ink}"
  roster-card:
    backgroundColor: "{colors.arcade-black}"
    textColor: "{colors.ink}"
    padding: "6px 12px 6px 8px"
    width: "290px"
  sold-banner:
    backgroundColor: "{colors.hot-pink-fill}"
    textColor: "{colors.ink}"
  input:
    backgroundColor: "{colors.arcade-black}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
    height: "44px"
  dock:
    backgroundColor: "{colors.void-panel}"
    textColor: "{colors.ink}"
    padding: "14px 16px 16px"
---

# Design System: Geo-Auction

## Overview

**Creative North Star: "The Midnight Arcade Cabinet"**

Geo-Auction is a cabinet left running in a dark room: the floor turns slowly under you, stripes slide past, and everything that matters leans forward and slams onto the screen. Every block is skewed nine degrees as if caught mid-dash, display lettering is tall condensed Anton stacked over hard pink and cyan echoes, and the world map glows hot pink against night violet. Moments are loud and short (the lot banner swings in, SOLD! slams across the map, the clock beats when time runs low) and then the screen settles back so players can read and type.

Three colours carry the game and each has one job: cyan is the bidding hand, hot pink is the challenge and the glow, acid yellow is whatever matters right now. Everything else is violet and black. The world refuses polite web UI, the earlier TV-broadcast scoreboard, Krillion-style pixel ocean art, dark blue paired with orange or warm accents, and anything that reads as childish. It is arcade-loud but grown-up: no mascots, no bubbly rounded shapes, no cartoon type.

**Key Characteristics:**
- Night violet ground with a slowly spinning purple/magenta conic background and sliding diagonal stripes.
- Square corners everywhere; blocks skewed -9deg; hard offset shadows in pink, cyan or black.
- Anton uppercase for every display word and number; Chakra Petch for reading and controls.
- Cyan to bid, pink to challenge, yellow for now; one job per colour.
- A pink-glowing patchwork map of magentas and violets as the playfield.

## Colors

A night-violet arcade with three saturated signals: cyan, hot pink and acid yellow.

### Primary
- **Cyan Bid** (#00F0FF): bid buttons, pressed/selected segmented options, the chat button and own chat messages, the ticker label, step numerals, the second stacked title shadow. Hover lifts to **Cyan Bid Hover** (#7DF7FF). Always with night-violet text.

### Secondary
- **Hot Pink Glow** (#FF2E88): glows, hard offset shadows, the Prove it pulse, the map drop-shadow, filled hearts, unnamed small-country dots. Never a fill under white text.
- **Hot Pink Fill** (#E0136F): Prove it, the SOLD! banner, the big call-outs, the hot clock: every pink surface that carries white text (4.67:1).
- **Hot Pink Text** (#FF6BAE): pink type on dark grounds (errors, muted chat notices, the bid holder line, menu captions).

### Tertiary
- **Acid Yellow** (#F4FF3A): whatever matters now. The lot banner, the top clock, the room code, the PLAY button, the focus ring, text selection, the answer timer bar, missed answers in the result chips and on the map, section headings in settings.

### Neutral
- **Night Violet** (#14001F): page ground, and the dark ink on every cyan, yellow and pink-hover surface.
- **Violet Deep** (#2A0047): the conic background's base stop (with #5B0A6E, #3B0066, #7A0A52 as its other stops).
- **Void Panel** (#0B0012): the control dock and dialogs, used translucent (#0B0012d9 / e6).
- **Panel Raised** (#1E0730): button hover, other players' chat bubbles.
- **Arcade Black** (#000000): resting buttons, inputs, roster cards (translucent #000d), the slogan slab, the lot number block on yellow.
- **Rule** (#4A1A66) for hairlines; **Lilac Edge** (#B98CFF) for resting button stripes, input borders, empty pips and hearts.
- **Ink** (#FFFFFF) for primary text; **Ink Lilac** (#E9C6FF) for secondary text; **Placeholder Lilac** (#9A6BD0) for input placeholders only.

### Player and map colours
- Players: **Player Cyan** (#00F0FF), **Player Mint** (#7CFFB2), **Player White** (#FFFFFF), **Player Periwinkle** (#6EA8FF), in seat order. They tint roster stripes, avatars, pips, named-country chips and named dots on the map.
- Land is a seven-colour patchwork (#FF2E88, #E33BB0, #C83FD8, #A646F0, #D93AC4, #F2359E, #B843E6) with night-violet borders; out-of-lot land drops to **Land Dim** (#3A0F55). Graticule lines are white at about 5% alpha.

### Named Rules
**The One Job Rule.** Cyan bids, pink challenges and glows, yellow marks now. If a new element needs colour, it takes the colour of the job it does, never one for decoration.

**The Pink Split Rule.** #FF2E88 glows and shadows; #E0136F fills under white text; #FF6BAE is pink type on dark. Never put white text on #FF2E88.

**The Missed Is Yellow Rule.** Countries a player failed to name flash acid yellow on the map and sit in yellow chips; misses are the thing that matters now, so they borrow the now colour, not an error red.

## Typography

**Display Font:** Anton (with Impact, Arial Narrow fallback), loaded from Google Fonts. Tall, condensed, always uppercase, used for every big word and every number a player watches.
**Body Font:** Chakra Petch 500/600/700 (with Arial fallback). Squared, techy, readable; carries buttons, inputs, captions and labels.

### Hierarchy
- **Display** (Anton 400, clamp(64px, 11.5vw, 150px), line-height 0.84): the home GEO / AUCTION title only, skewed, white over 6px pink and 12px cyan stacked shadows, second line in acid yellow.
- **Shout** (Anton 400, SOLD! clamp(54px, 7vw, 86px) or centered up to 124px; call-outs clamp(56px, 9vw, 120px)): one-word moments on pink fill with a dark 4 to 5px text shadow.
- **Headline** (Anton 400, clamp(24px, 2.9vw, 38px), line-height 1.02, balanced): the lot rule on the yellow banner; long lots step down to clamp(20px, 2.3vw, 29px).
- **Numeral** (Anton 400, 60px, tabular): the current bid; bid buttons 44px; clock 34px; roster bids 28px.
- **Title** (Anton 400, 28px, 0.02em): dock and chat headings, Prove it (30px), menu items (44px), dialog titles (40px), settings title (52px).
- **Body** (Chakra Petch 500, 16px/1.5): reading text; notes and summaries 15px in ink lilac.
- **Button** (Chakra Petch 700, 16px, 0.04em): ordinary buttons; small buttons 14px.
- **Label** (Chakra Petch 700, 11 to 12px, uppercase, 0.16 to 0.2em tracking): data labels that name a value (Lot, Current bid, Seconds left, roster header).

**The Anton For Numbers Rule.** Every number a player tracks in play (bid, clock, lot, room code, bid buttons) is Anton with tabular figures.

## Layout

A single-column app up to 1440px wide with 16px side padding (safe-area aware). In a round the order is fixed: top strip (logo, yellow clock, settings, Leave), the tilted lot banner, the map filling the remaining height (at least 230px, overall play area min(600px, 100dvh - 90px)), and the control dock below. On laptops the roster stacks as 290px cards bottom-left over the map; at 720px and below it becomes a horizontal strip across the top of the map. The dock is a three-column grid (current bid, main controls, Prove it) that collapses to two columns at 820px and one at 640px. Home is a two-column hero (title and slogan left, arcade menu right, 1.15fr / 0.85fr) over a faint map at 42% opacity, collapsing to one column at 1000px. Breakpoints in use: 1000px, 820px, 720px, 640px (plus a short-screen rule at 640px wide and 760px tall). Spacing steps are 6, 10, 14, 22 and 26px; controls are at least 44px tall (38px small, 36px segmented).

## Elevation & Depth

No soft shadows and no blur elevation. Depth comes from hard offset shadows that print a coloured echo of the block behind it, and from glow on the two owner-approved glowing objects.

**Shadow Vocabulary:**
- `4px 4px 0 #0008`: resting button.
- `6px 6px 0 #FF2E88`: button hover lift (block moves -2px, -2px); `1px 1px 0 #0008` when pressed.
- `5px 5px 0 #FF2E88`: clock, active roster card, focused input (4px).
- `7px 7px 0 #FF2E88, 14px 14px 0 #00F0FF`: the double echo for the biggest "now" blocks (lot banner, room code, toast).
- `0 7px 0 #00F0FF, 0 -7px 0 #F4FF3A`: cyan and yellow bars above and below the SOLD! banner and call-outs.
- `5px 5px 0 #000, 0 0 22px #FF2E88` pulsing to `0 0 42px`: the Prove it glow.
- `drop-shadow(0 0 10px #FF2E8866)`: the map glow; flashes to `brightness(1.6) drop-shadow(0 0 18px #F4FF3A)` when SOLD! lands centered.
- `8px 8px 0 #FF2E88`: dialogs.

**The Two Glows Rule.** Only Prove it and the map glow. Everything else gets a hard echo, never a blur.

## Shapes

Square corners (0px) on every block, button, input, chip, card and avatar. Blocks are skewed -9deg (the `--sk` token) so the interface leans forward; the lot banner tilts -1.2deg, the room code -2deg, SOLD! and call-outs -6 to -8deg when centered. Buttons and panels carry a thick left stripe (5 to 6px) instead of a full border: lilac on resting buttons, the player colour on roster cards, yellow on the play dock, cyan in the lobby and settings, pink on dialogs. The background is the only diagonal pattern: repeating stripes at -28deg, white at about 2% alpha.

**The Lean Forward Rule.** Interactive and status blocks skew -9deg; reading text inside them does not change angle relative to its block. Large rotated banners are for the lot, the room code and the shout moments only.

## Components

### Buttons
Black slabs leaning forward. Chakra Petch 700, 44px tall, square, skewed, 5px lilac left stripe, `4px 4px 0 #0008`. Hover lifts up-left onto a pink echo and goes panel-raised; active presses down-right; focus is a 3px acid-yellow outline offset 3px; disabled drops to 45% opacity. Selected (`aria-pressed`) and primary turn cyan with dark text.
- **Bid blocks:** cyan, Anton 44px tabular numbers, black echo, pink echo on hover; they share the row equally.
- **Prove it:** pink fill (#E0136F) with white Anton 30px, pulsing pink glow; hover becomes #FF2E88 with dark text.
- **PLAY:** the yellow home menu lead with a pink echo; hover turns white.
- **Menu items:** transparent Anton 44px with a black text shadow and a pink-text caption; hover gets a black slab and pink echo.

### Inputs
Black field, 2px lilac border, square, Chakra Petch 600 17px, 44px tall. Focus swaps the border to acid yellow and adds a pink 4px echo; the caret is yellow.

### Lot banner (signature)
A yellow banner tilted -1.2deg with the double pink/cyan echo: a black block holding "Lot" and the Anton number in yellow, the rule in Anton headline, and black tags with yellow text on the right. It swings in from the left with an overshoot. Golden lots turn the banner cyan.

### Clock
A skewed yellow block with a pink echo, a dark progress bar and Anton 34px seconds. Under five seconds it goes pink fill and beats white on a half-second step.

### Roster cards (signature)
Character-select cards: black, skewed, 6px player-colour stripe, square avatar in the player colour, uppercase name, win pips and the bid in Anton. The active card fills with the player colour, shifts 12px right and gains a pink echo; players who are out drop to 40%.

### Control dock
Translucent void panel with a 6px yellow left stripe (cyan in the lobby). Holds the current-bid coin (black skewed block, yellow label, Anton 60px number that bumps yellow when it changes), the main controls, and Prove it. The answer timer is a 6px yellow bar that turns pink when hot.

### SOLD! banner and call-outs (signature)
Pink fill, white Anton with a dark text shadow, cyan bar below and yellow bar above. SOLD! slams in from 2.6x scale, then slides to the map corner; centered, it spans the board at -8deg while the map flashes yellow and the board quakes.

### Chips
Skewed, square. Named answers fill with the player colour; other answers are outlined in lilac; missed answers are acid yellow with dark struck-through text.

### Dialogs and toasts
Dialogs are void panels with a 6px pink stripe and an 8px pink echo over a near-black scrim. Toasts are yellow with the double echo and drop in from the top.

### Chat
Cyan button with a pink count badge; the panel has a cyan stripe and black echo. Your messages sit on cyan, others on panel-raised, each name marked by a square in the player colour.

## Do's and Don'ts

### Do:
- **Do** keep the spinning conic background (26s per turn) and the sliding -28deg stripes on every screen; they are owner-approved signatures of this world.
- **Do** keep the pink glow on Prove it and the map, and only there.
- **Do** use #E0136F for any pink fill under white text, #FF2E88 for glows and shadows, and #FF6BAE for pink text on dark.
- **Do** flash missed countries acid yellow (#F4FF3A) on the map and in the result chips.
- **Do** skew blocks -9deg and give them hard offset echoes in pink, cyan or black.
- **Do** set every tracked number in Anton with tabular figures.
- **Do** keep controls at least 44px tall and the 3px acid-yellow focus ring.
- **Do** honour reduced motion and the in-game calm setting by stopping animations; under reduced motion the background spin and stripes stop too.

### Don't:
- **Don't** round corners; every block is square.
- **Don't** use dark blue with orange or warm accents anywhere.
- **Don't** make it childish: no mascots, bubbly shapes, cartoon type or pastel candy palettes.
- **Don't** bring back the TV-scoreboard broadcast look or drift toward Krillion-style pixel ocean art.
- **Don't** put white text on #FF2E88 (below 4.5:1).
- **Don't** add soft blurred drop shadows or a third glowing object.
- **Don't** use red for errors or misses; errors are pink text (#FF6BAE), misses are acid yellow.
- **Don't** add decorative labels above headings; small uppercase labels only name a value (Lot, Current bid, Seconds left).
- **Don't** use text glyphs (arrows, triangles, symbols) as icons; icons are inline SVG.
