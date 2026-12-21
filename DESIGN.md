---
name: Launch Safe on Solana (LSOS)
description: Clean, dark Solana launchpad site where motion diagrams explain each protection.
colors:
  ink-950: "#050507"
  ink-900: "#0a0b0f"
  ink-850: "#0f1016"
  ink-800: "#15161e"
  ink-700: "#1f2029"
  foreground: "#f4f4f6"
  white: "#ffffff"
  solana-cyan: "#00f4fd"
  solana-blue: "#0569ff"
  solana-violet: "#5922f6"
  solana-magenta: "#db15f2"
  safe: "#3ee8a6"
  risk: "#ff5d6c"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(3rem, 8.4vw, 5.2rem)"
    fontWeight: 800
    fontStretch: "125%"
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  display-md:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(1.7rem, 3vw, 2.5rem)"
    fontWeight: 700
    fontStretch: "112%"
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  lede:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.7
  figure:
    fontFamily: "Geist Mono, monospace"
    fontVariantNumeric: "tabular-nums"
  wordmark:
    fontFamily: "LSOS Tech"
    usage: "Logo wordmark only"
rounded:
  panel: "20px"
  card: "16px"
  pill: "9999px"
spacing:
  section-y: "6rem / 9rem (mobile / md+)"
  container: "1320px, padding 20px / 32px"
---

# Design System: Launch Safe on Solana (LSOS)

## Overview

**North Star: "The usual, done very well."** LSOS looks like a clean, dark Solana launchpad in the league of Jupiter, Phantom, Uniswap and Arbitrum, finished with the care of an agency site. The site is not trying to be strange. It wins on precision: heavy expanded headlines, generous dark space, white pill buttons, and diagrams that move to show how each protection works.

Motion carries the explanation. The hero diagram sends a launch through a private Jito bundle while sniper bots get no signal. The "Five locks on every launch" section pins a stage that changes scene as each protection scrolls past. Numbers count up, headlines reveal line by line, and the launch window fills Q3 and Q4. Every animation shows a mechanism or a figure; none is decoration for its own sake.

**Rejected directions:** meme-coin casino (rockets, mascots, confetti, hype) and bank / corporate (navy and gold, stock photos). Also retired from the previous site: the LSOS Tech font in headlines, gradient headline text and glass panels.

**Key characteristics**
- Near-black `ink-950` page with a faint film-grain overlay. Drifting Solana aurora fields (cyan, violet, magenta) light the hero, the Genesis offer and the footer; a perspective grid floor sits under the hero.
- Archivo, expanded to 125% and weight 800, sets every headline in white. No gradient text.
- Solana's four colours own the graphics: rotating conic gradient frames on the hero diagram, the scene stage and the Genesis ledger; gradient beams, isometric blocks and liquid pools in the diagrams; the progress rail and the Genesis total row. Headline type stays white.
- Real chain marks (Solana, USDC, Base, BNB Chain) from `ChainLogos.tsx` identify the four pools wherever they appear.
- `safe` green and `risk` red mark protected and exposed states in checks, scenes and tables.
- Mono (Geist Mono) is used only for figures, tickers and contract output.

## Colors

### Neutral
- **Ink 950 `#050507`:** page background.
- **Ink 900 `#0a0b0f`:** panels, scene stages, the calculator inputs.
- **Ink 850 / 800 / 700:** raised rows, hover states, empty meter cells.
- **Foreground `#f4f4f6`:** body text, used at 65–70% white for paragraphs and 40–50% for notes.
- **White `#ffffff`:** headlines, primary buttons, and the "answer" surfaces (the savings result panel, the LSOS column header, the $7,500 total row).
- **Lines:** `rgba(255,255,255,0.08)` hairlines divide everything.

### Signal (Solana)
Cyan `#00f4fd` → blue `#0569ff` → violet `#5922f6` → magenta `#db15f2`. This is the brand's main colour voice, used generously in graphics and surfaces:
- `.sol-frame` / `.sol-frame-spin`: a 1px conic gradient border that slowly rotates around key panels.
- `.aurora`: three blurred colour bodies that drift behind big sections.
- `.floor-grid`: a cyan/violet perspective grid under the hero.
- `.sol-fill`, `.sol-rule`, `.sol-chip`: gradient fills, dividers and bordered chips.
- Inside SVGs: glowing beams, the Block 0 cube, liquid pool cylinders, the 70% donut, the vesting area, the 60-day presale bar.
- The Genesis total row is a deep blue-to-violet gradient with white type; the giant footer wordmark is a 25%-opacity gradient.

Cyan alone marks focus rings, step labels and the live dot in the status strip. Brand chain colours (Solana green-to-purple, USDC blue, Base blue, BNB yellow) appear only inside their own logos.

### Semantic
- **Safe `#3ee8a6`:** checks, "Locked", "Softcap met", the fee-lock note.
- **Risk `#ff5d6c`:** crosses, "Softcap missed", rejected copycat ticker, the typical 1% fee bar.

## Typography

- **Display (Archivo 800, 125% wide):** hero and section headlines, set in two short lines that reveal one at a time.
- **Display-md (Archivo 700, 112% wide):** step titles, marquee items, card titles, the mobile menu.
- **Lede and body (Geist):** 17–18px ledes, 15–16px body at 1.6–1.7 line height.
- **Figure (Geist Mono, tabular numbers):** prices, percentages, counters, tickers, `ERR_DUPLICATE_TICKER_COLLISION`.
- **LSOS Tech:** the logo wordmark in the navbar and footer, and the giant faint footer "LSOS". Never for text that needs symbols, numbers or punctuation.

No eyebrow labels in caps above headings. Section headings carry the meaning by themselves.

## Layout

- Container max 1320px, side padding 20px (mobile) / 32px (sm+).
- Sections are separated by hairline borders with 96px (mobile) to 144px (md+) vertical padding.
- 12-column grids on desktop: the hero is 7/5 (copy / diagram); "How it works" is 6/6 with the steps on the left and a sticky scene stage on the right.
- On mobile, every scene sits inline under its step; wide diagrams scroll sideways inside their own box instead of shrinking past legibility. Grid children use `min-w-0` so nothing pushes the page wider than the screen.

## Elevation & Depth

Depth comes from surface steps (ink 950 → 900 → 850), gradient frames and coloured light. Featured panels carry a long, soft violet drop shadow (`0 40px 120px -40px`), and aurora fields sit behind them. Inside diagrams, SVG blur filters give beams and blocks a glow. The grain overlay (5% opacity) gives the black a printed texture.

## Shapes

- Panels and scene stages: 20px radius.
- Inner cards, rows, pool tiles: 12–16px.
- Buttons, toggles, chips, status pills: fully round.
- Icons come from lucide-react; brand marks (X, Telegram) are inline SVGs in `currentColor`. No unicode or emoji icons.

## Components

### Buttons
- **Primary (`.btn-primary`):** white pill, black 15px semibold text, arrow that slides 3px right on hover, 0.97 scale on press. One main action per view: applying for a Genesis slot.
- **Ghost (`.btn-ghost`):** 15%-white outline pill that brightens on hover.
- **Text links (`.link-line`):** an underline draws in from the left on hover.

### Hero
A full-width two-line headline ("Launch [pill] safe / on Solana.") with the second line indented. The inline pill is a rotating gradient-framed capsule where a glowing packet runs toward the Solana mark. Below the headline: a lede, CTAs and a row of the four launch pools with their chain logos on the left, and the route diagram on the right.

### Footer wordmark
The giant "LSOS" is an SVG text filled with a 25% Solana gradient. On hover, a full-strength Solana spotlight follows the pointer across the letters. (Built as SVG fills, because CSS `background-clip: text` failed to paint reliably here.)

### Navigation
A thin status strip ("Devnet sandbox · … · Mainnet Q3 / Q4 2027" and "0 / 10 Genesis slots") above a bar with the wordmark, text links, X and Telegram icons and the apply button. On mobile, a full-screen menu with large display-md links that stagger in; Escape closes it.

### Diagrams and scenes
SVG graphics built in code (`HeroDiagram`, `ProtocolScenes`, `LaunchWindow`): nodes are rounded rectangles with mono labels, routes are dashed lines that flow, Solana gradients use per-instance IDs (`useId`). Every illustrative value is labelled as an example.

### Data panels
- Ledger rows (Genesis offer): label and description left, mono value right, white total row.
- Fact lists (`dl`) under each protocol step: three cells split by hairlines.
- Safety check: a sliding pill toggle between "LSOS launch" and "Typical launch", with rows that animate in.
- Comparison table: real `<table>` with caption and scoped headers; LSOS column header in white; scrolls sideways on phones.

### Calculator
Range sliders with a Solana-gradient fill and a white result panel whose total tweens to the new value.

### FAQ
Accordion rows with a rotating plus icon and a height animation; closed answers are `inert`.

### Modal
An accessible dialog (focus trap, Escape, focus restore) that becomes a bottom sheet on mobile.

### Motion
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` everywhere.
- GSAP + ScrollTrigger: hero intro timeline, masked line reveals (`data-reveal="lines"`), batched fades (`data-reveal="fade"`), count-ups (`data-count`), meter fills (`data-fill`), light parallax.
- CSS loops: dash flow on routes, bot scan pulses, the marquee (40s).
- Reduced motion: GSAP exits early, CSS loops stop, and content renders in place. Pre-hide classes apply only when JS has opted in (`js-motion`), so nothing stays hidden if scripts fail.

## Do's and Don'ts

### Do
- Explain a mechanism with a moving diagram before describing it in a paragraph.
- Keep every number identical across hero, scenes, tables, FAQ and JSON-LD.
- Label illustrative tickers and values as examples; the protocol is not live yet.
- Use white surfaces for the one answer a section gives (the total, the LSOS column, the saving).
- Lead with Solana colour in graphics, frames and light; keep type white for legibility.

### Don't
- Don't set headlines or numbers in LSOS Tech.
- Don't use gradient fills on readable headlines or body text, or glass panels. Colour light belongs to auroras and frames, not to random blobs.
- Don't redraw or recolour the chain logos.
- Don't add eyebrow labels, emoji or unicode icons.
- Don't invent partners, audits, testimonials, volume or on-chain stats.
- Don't animate anything that has no meaning, and never block content behind animation.
