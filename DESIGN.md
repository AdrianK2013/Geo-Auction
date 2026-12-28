---
name: Geo-Auction
description: A geography bluffing auction staged as a live TV sports broadcast.
colors:
  indigo-night: "#0B0D2E"
  cobalt-stage: "#2B2F8E"
  navy-bar: "#0E1033"
  panel: "#12154A"
  panel-raised: "#1B1F5C"
  rule: "#2F3486"
  edge: "#7A80D6"
  ink: "#FFFFFF"
  ink-muted: "#B8BCEB"
  caption: "#FFFFFF"
  caption-muted: "#4E5390"
  lime: "#C6F432"
  lime-hover: "#D6FA5E"
  sold-red: "#E5243B"
  sold-red-pressed: "#C91A2F"
  alert-red: "#FF6B6B"
  player-lime: "#C6F432"
  player-cyan: "#34D1FF"
  player-yellow: "#FFD60A"
  player-violet: "#B88CFF"
  land-1: "#EEF0FA"
  land-dim: "#4D52B0"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(34px, 4.2vw, 58px)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "0.005em"
  scoreboard:
    fontFamily: "Barlow Condensed, Arial Narrow, Arial, sans-serif"
    fontSize: "58px"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "tnum"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(23px, 2.5vw, 32px)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "0.005em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.01em"
  name:
    fontFamily: "Barlow Condensed, Arial Narrow, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.03em"
  body:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.3
rounded:
  tag: "5px"
  caption: "6px"
  control: "8px"
  lower-third: "10px"
  panel: "12px"
  stage: "16px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "14px"
  lg: "18px"
  xl: "22px"
  xxl: "26px"
components:
  button:
    backgroundColor: "{colors.panel-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
    height: "44px"
  button-hover:
    backgroundColor: "#252A73"
  button-lime:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.navy-bar}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
    height: "44px"
  button-lime-hover:
    backgroundColor: "{colors.lime-hover}"
  button-prove:
    backgroundColor: "{colors.sold-red}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.control}"
    padding: "12px 22px"
  button-prove-hover:
    backgroundColor: "{colors.sold-red-pressed}"
  bid-paddle:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.navy-bar}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
    width: "68px"
  input:
    backgroundColor: "{colors.indigo-night}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 12px"
    height: "44px"
  lot-caption:
    backgroundColor: "{colors.caption}"
    textColor: "{colors.navy-bar}"
    typography: "{typography.headline}"
    padding: "10px 18px"
  lot-tab:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.navy-bar}"
    padding: "8px 14px"
    width: "76px"
  control-bar:
    backgroundColor: "{colors.navy-bar}"
    textColor: "{colors.ink}"
    padding: "14px 18px 16px"
  tower:
    backgroundColor: "{colors.navy-bar}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    width: "272px"
  tower-row-active:
    backgroundColor: "{colors.caption}"
    textColor: "{colors.navy-bar}"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
---

# Design System: Geo-Auction

## Overview

**Creative North Star: "The Live Broadcast"**

Every lot is a live sports broadcast. The world map is the field, lit on a cobalt stage; the players sit in a leaderboard tower like a race timing graphic; the lot arrives as a white lower-third caption that wipes in from the left; the decision moment is a navy control bar under it. The result lands as a broadcast graphic: a red SOLD bar stacked on a white caption strip, while the map reveals what fit. The whole game reads as one graphics package seen on television, not as a stack of quiz cards.

The world is grown-up and loud in the way a scoreboard is loud: saturated cobalt and indigo carry the field, white carries the text you must read, and a single electric lime marks what you can act on. Red is held back for the three moments that matter: Prove it, SOLD, and something going wrong. Numbers are condensed, heavy and tabular, because bids, clocks and scores are the drama. This replaces an earlier pale atlas-catalogue look that the owner rejected as plain and flat; pale paper backgrounds and the dark-blue-with-orange scheme are both off the table.

**Key Characteristics:**
- Cobalt map stage inside an indigo night frame, rounded 16px, with one soft drop shadow.
- Broadcast graphics anatomy: timing tower, lower-third caption with a lime tab, navy control bar.
- White caption panels with navy text sitting on dark surfaces.
- Lime for your moves, red for Prove it and SOLD, four player colours for identity.
- Barlow Condensed for anything a commentator would shout; Barlow for anything you read.
- Square-ish radii (5 to 12px) and tabular numerals everywhere a number changes.

## Colors

A night-broadcast palette: deep indigo and cobalt for the field, white captions for reading, and one lime and one red doing all the signalling.

### Primary
- **Broadcast Lime** (#C6F432): The colour of your moves. Bid paddles, the primary button, the LOT tab, the timer bar, the on-air clock bar, focus rings, the text caret, your own chat bubbles, tower header totals, record numbers. Text on it is always Navy Bar. Hover lightens to #D6FA5E.

### Secondary
- **SOLD Red** (#E5243B): Fills only: the Prove it button, the SOLD and callout bars, full hearts, the hot timer, unread chat badge. White text on it holds 4.5:1; the brighter #FF3B3B from the mockup does not and must not return. Pressed/hover is #C91A2F.
- **Alert Red** (#FF6B6B): Red as text or a mark on dark: error messages, the hot clock numerals, muted-player tags, and countries the map reveals as missed answers.

### Tertiary: player tabs
- **Player Lime** (#C6F432), **Player Cyan** (#34D1FF), **Player Yellow** (#FFD60A), **Player Violet** (#B88CFF): Seat colours in order (the `COL` array). They fill the tower row stripe and avatar tile, named-answer chips, chat name dots and the countries a player named on the map. Text on them is Navy Bar. Yellow doubles as the Golden lot tab.

### Neutral
- **Indigo Night** (#0B0D2E): Page background and input wells.
- **Cobalt Stage** (#2B2F8E): The map sea and the stage frame; also the country border colour drawn into the map.
- **Navy Bar** (#0E1033): Control bar, tower, record card, on-map controls, and the text colour on every light or lime surface.
- **Panel** (#12154A) and **Panel Raised** (#1B1F5C): Card panels, lobby dock, dialogs; raised is the default button fill and chat bubble.
- **Rule** (#2F3486): 1px hairlines and panel borders. Inner row dividers inside navy surfaces use #1D2060.
- **Edge** (#7A80D6): Input borders and outlined chips; chosen for 3:1 non-text contrast on Indigo Night.
- **Ink** (#FFFFFF) and **Ink Muted** (#B8BCEB): Text on dark. Placeholders use #9196DC.
- **Caption** (#FFFFFF) and **Caption Muted** (#4E5390): The white lower-third and its secondary text; tags on captions sit on #F1F2FB with a #CFD2EC border.
- **Land ramp** (#EEF0FA, #E2E6F5, #D6DCF0, #E8E3F7, #DDE4F2, #F1F2F8, #D9DFF1): Seven near-white tints so neighbouring countries separate without colour noise. Dimmed land is #4D52B0; the raised-land silhouette under the map is #06072A; the graticule is white at 7% (#ffffff12).

### Named Rules
**The One Lime Rule.** Lime means "you can act here or this is yours". It never decorates; if a lime element cannot be tapped and is not your own state or the live clock, it should not be lime.

**The Red Is a Fill Rule.** Red as a background is #E5243B with white text; red as text or a mark on dark is #FF6B6B. Never swap them: white on #FF6B6B and #E5243B text on navy both fail contrast.

**The White Caption Rule.** Anything the player must read to make a decision (the lot, the SOLD sub-line, the map tooltip, the active tower row) is navy text on a white caption. Dark surfaces carry controls and supporting text.

## Typography

**Display Font:** Barlow Condensed (fallback Arial Narrow, Arial), weights 500 to 800. Condensed broadcast lettering for names, numbers, headlines and buttons that call an action.
**Body Font:** Barlow (fallback Helvetica Neue, Arial), weights 400 to 700. The reading face for notes, descriptions, chat, inputs and ordinary buttons.

Both load from Google Fonts with `display=swap`. Every number that changes (bids, clocks, scores, lot numbers, room codes, records) uses tabular numerals.

### Hierarchy
- **Display** (800, clamp(34px, 4.2vw, 58px), 0.98): The home lower-third headline only. Settings title uses 800 at 40px.
- **Scoreboard** (800, 58px, tabular; 40px on phones): The current bid. Its cousins: lot number 34px, record figures 36px, room code 76px with 0.14em tracking.
- **Headline** (700, clamp(23px, 2.5vw, 32px), 1.05, balanced): The lot text in the caption; long lots (over 58 characters) step down to clamp(19px, 2vw, 25px).
- **Title** (700, 24px, 1.15): Control-bar prompts ("Raise the bid to"), mode titles at 25px/800, dialog titles 30px/800.
- **Name** (700, 17px, uppercase, 0.03em): Player names in the tower and the logo (800, 26px).
- **Body** (400, 16px, 1.5): Default reading text; notes and summaries 15px in Ink Muted.
- **Label** (600, 13px): Tags, map hint, small button sub-lines. Condensed tab labels (LOT, Current bid, tower header) are 700 at 13px, uppercase, 0.06 to 0.08em tracking.

### Named Rules
**The Shout and Read Rule.** Condensed is for what a commentator would say out loud: names, numbers, calls, headlines. Sentences a player reads at their own pace are set in Barlow, never condensed and never uppercase.

## Layout

A single centred column, max 1440px, with 16px side gutters (or the safe-area inset if larger) and 10px/20px vertical padding. The game screen is one stage filling the viewport (min height min(560px, 100dvh minus 90px)): a top strip (logo, on-air clock, settings, Leave), then the stage with the map filling it, the tower and lower third floating over it inset 14px.

- **Tower placement:** On laptops the tower stands bottom-left at 272px wide, over the empty South Pacific; top-left would cover Alaska and Canada, which are answers. At 720px and below it becomes a full-width strip across the top of the stage, one column per seat (each 25%), with the seat stripe moved to the top edge.
- **Lower third:** A caption row (lime tab, lot text, tags) over the control bar, inset 14px from the stage edges (8px on phones). The control bar is a three-column grid (bid coin, prompt and actions, call button) that collapses to two columns at 820px and one at 640px, where Prove it spans the full width.
- **Home:** The same stage with the map (height clamp(260px, 48vw, 560px)) and the lower third pulled up over it by 64px (40px under 820px), a ticker strip, then a two-column grid (modes 1.25fr, side 1fr) that stacks under 1000px.
- **Chat:** A floating button bottom-right; docked as a 356px side column at 1000px and wider when open.
- **Rhythm:** Gaps of 6 and 8px inside clusters, 14px for overlay insets, 18 to 22px for panel padding and grid gaps, 26px for lobby and settings panels.
- **Breakpoints:** 1000px, 820px, 720px, 640px, 480px, plus a short-phone rule (640px wide and 760px tall) that shrinks the map on the result screen.

## Elevation & Depth

Depth comes from tonal layering (indigo night under cobalt stage under navy graphics under white captions) plus one shadow. Broadcast graphics float over the field; nothing else is lifted.

**Shadow Vocabulary:**
- `0 14px 36px -14px rgba(0,0,8,.7)` (`--sh`): The single soft drop under the stage, tower, lower third, SOLD stamp, callout, map tooltip, dialogs, chat and toasts.
- `0 6px 16px -8px rgba(0,0,8,.7)`: The phone tower strip, a shorter version of the same drop.
- `0 0 0 3px #c6f43233`: Input focus glow in lime.

The map itself gets depth by drawing a dark silhouette (#06072A) of the land under the pale countries, so the land reads as raised off the sea.

### Named Rules
**The One Shadow Rule.** There is one soft drop shadow, used only on things that float over the field. Cards inside a page do not get shadows; they get a 1px Rule border.

## Shapes

Square-ish and graphic. Radii are small and stepped by scale: 5px for tags, chips and avatar tiles; 6px for the map tooltip and hint; 8px for buttons, inputs, the tower and the clock; 10px for the lower third, room code and toasts; 12px for panels and the phone stage; 16px for the stage and home hero. Circles appear only for user avatars, score pips (8px) and hearts.

Colour stripes are a recurring form: a 4px player-colour stripe at the left of each tower row (3px across the top on phones), and the lime or yellow tab block at the left of the lot caption. Panels clip their children (`overflow:hidden`) so stacked bars share one outline.

## Components

### Buttons
Solid, chunky, 44px tall minimum. Default is Panel Raised with a Rule border and Ink text in Barlow 600 16px; hover moves to #252A73 with an Edge border; active nudges down 1px; disabled drops to 45% opacity.
- **Lime** (`.btn.gold`, and any `aria-pressed=true`): lime fill, Navy Bar text, hover #D6FA5E. Disabled lime becomes a transparent button with an Edge border and muted text, never a faded lime.
- **Prove it** (`.btn.cor`, `.call`): SOLD Red fill, white Barlow Condensed 800 22px uppercase, 12px 22px padding, a gavel icon and a Barlow sub-line ("Make Rookie name 4").
- **Small** 38px tall; **icon** 44px square; on-map zoom buttons 38px square on translucent navy (#0E1033 at 85%).
- **Play now** CTA: 60px tall, Barlow Condensed 800 24px uppercase; full width on phones.

### Bid paddles
Lime tiles with the bid number in Barlow Condensed 800 28px tabular, at least 68px wide. They are the loudest interactive objects on screen.

### Lower third (signature)
The lot caption: white, three columns (tab, text, tags). The **LOT tab** is a lime block with "LOT" at 13px condensed uppercase over the number at 34px; Daily Blitz and Golden lot reuse it (Golden turns it Player Yellow). The lot text wipes in from the left over 0.55s. Tags are small Barlow chips on #F1F2FB. Under it, the **control bar** in Navy Bar holds a 5px lime timer bar (turns red when hot), the bid coin (Panel, "Current bid" tab label, Scoreboard number), the prompt and actions, and the call button.

### Leaderboard tower (signature)
A navy stack of player rows: colour stripe, 26px avatar tile in the seat colour, condensed uppercase name, five score pips, score in condensed 22px tabular. A header row on #15184A shows the lot number and target. The active player's row flips to a white caption with navy text. Players who are out sit at 45% opacity. The lobby seat list reuses the same rows with dashed empty seats.

### On-air clock
A navy pill (8px radius, Rule border) with a 70px lime progress bar and condensed 24px tabular seconds; both turn red when time is short. The bar hides under 480px.

### SOLD stamp and callouts
A two-part broadcast graphic: a SOLD Red bar with white condensed 800 lettering (clamp(30px, 4vw, 46px)) stacked over a white caption strip. It clips in from the left after the gavel lands and can centre itself on the stage. The Prove it callout is the same anatomy, larger (up to 92px). The gavel swing animation with a lime ring and tick is the signature motion.

### Inputs
Indigo Night well, Edge border, Barlow 500 17px, 44px tall, 8px radius. Focus turns the border lime with a 3px lime glow. Messages under the input are Ink Muted, or Alert Red when wrong.

### Chips
Answer chips are 5px-radius blocks in Barlow 600 15px: named answers fill with the player colour and navy text; still-hidden ones are outlined in Edge; missed ones sit on #3A1630 with #FFB3B3 struck-through text.

### Panels, home and settings
Panels are Panel with a 1px Rule border and 12px radius, no shadow. The home ticker is a Navy Bar strip with a lime tab label and the sample lot in condensed 18px. Mode rows, the record card (lime 36px numbers) and the how-to steps (lime step numbers) are stacked rows divided by Rule hairlines. Settings toggles show a state pill that turns navy with lime text when on.

### Chat
A white floating button with navy text and a red unread badge. Bubbles are Panel Raised with a 10/10/10/3px tail radius; your own are lime with navy text and the tail on the right. System lines are centred muted text.

## Do's and Don'ts

### Do:
- **Do** keep the map as the field: cobalt sea (#2B2F8E), near-white land ramp, cobalt borders, and nothing permanent covering North America, Europe or Asia.
- **Do** put the tower bottom-left over the South Pacific on laptops and as a top strip on phones (720px and below).
- **Do** set every lot as navy text on the white lower-third caption with the lime LOT tab.
- **Do** use #E5243B for any red fill with white text and #FF6B6B for red text or marks on dark.
- **Do** use Edge (#7A80D6) for input and outline borders so they keep 3:1 against Indigo Night.
- **Do** use Barlow Condensed with tabular numerals for every changing number.
- **Do** keep buttons and paddles at 44px minimum height.
- **Do** honour reduced motion: the system setting and the in-game calm setting both switch off every animation and confetti.

### Don't:
- **Don't** return to pale paper backgrounds or the atlas-catalogue card look this world replaced.
- **Don't** use the dark-blue plus orange or warm-accent scheme; the owner ruled it out.
- **Don't** use #FF3B3B as a fill; white text on it fails 4.5:1.
- **Don't** use lime for decoration, illustration or inactive labels.
- **Don't** add shadows to cards inside a page; only floating broadcast graphics get the drop shadow.
- **Don't** set reading sentences in condensed uppercase.
- **Don't** make it childish: no rounded bubbly shapes, cartoon icons or radii above 16px.
