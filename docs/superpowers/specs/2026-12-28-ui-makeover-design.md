# Geo-Auction UI makeover: design

## Why
The person finds the current look "too kiddish" and wants a complete makeover. It should feel like a grown-up, well-made game, not a toy. They no longer want the dark blue + warm accent scheme.

## Goals
- A distinct, adult visual identity taken from the game's own world: an atlas plate crossed with an auction catalogue.
- Every screen restyled: home, game (bid, prove, result, over), Daily Blitz, settings, lobby, chat, leave dialog, easter egg toast.
- Fix the layout faults found on 28 Dec: phone results list clipped behind "Next lot", tiny home map under the sample caption, loose stats at the bottom of home, empty space in the bots card, paddles wrapping on phones, loose "I can't" button.

## Non-goals
- No change to rules, bots, lots, autocorrect, hearts, rooms, chat filter or easter eggs.

## Anti-goals (a failure even if it works)
- Cartoon cues: thick black outlines, hard offset shadows, bubbly display font, candy colours, idle bouncing or wiggling.
- Dark blue ground with a warm yellow/orange accent.
- Generic template look: identical rounded cards with soft grey shadows, all-caps eyebrow labels.

## Approaches considered
1. Atlas catalogue (picked): pale sea-glass paper, ink text, muted atlas land tints, one red for bids and SOLD. Fits geography + auction; calm enough for long play.
2. Night trading floor: graphite ground, ticker numerals, neon accent. Rejected: near-black + bright accent is a stock look and fights the map colours.
3. Red saleroom (tried 8 Dec): rejected then for not being "really good"; heavy gilt reads as costume.

## Decisions
- Colour tokens: paper #E3ECE6, panel #F4F7F4, ink #15211D, ink-2 #4D5C56, rule #B7C6BF, sea #BFD6D0, red #C2312A (live bid, Prove it, SOLD, errors), teal #1D5C57 (primary action, your answers). Land tints: #D3DCBC #E6DCC2 #E4D0CA #C9D2D9 #D9D3E2 #DCDDB9 #CFE0D4. Player colours: #1D5C57 #8A3B5E #3E5C8A #8C6B1F.
- Type: Fraunces (lot rules, headings, big numerals) + Instrument Sans (everything read). Sentence case, no all-caps labels.
- Shape: 8px radius on controls, 14px on panels, 1px rules, no hard shadows; one soft shadow only on the map plate and dialogs.
- Layout: map is the centrepiece; the lot reads like a catalogue line above it; a ledger bar below holds the bid, the action and Prove it. Home is a catalogue column beside a large map plate on laptops, stacked on phones.
- Motion only for moments: gavel strike, SOLD stamp, Prove-it callout, map camera flights, new-lot fade. Remove idle bob, wiggle, nudge and hover lifts.
- Single committed light palette (the map needs it); explicit backgrounds.

## Left to the builder
Exact spacing, the gavel's line drawing, icon details, copy tweaks that keep meaning.
