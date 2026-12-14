---
name: Selfree
description: Trailhead signage for a self-sufficiency planner. Forest-green boards, posted waymarks, every figure with its condition plate.
colors:
  forest: "#183D32"
  forest-deep: "#0F2A21"
  forest-raised: "#22503F"
  leaf: "#5B8C65"
  leaf-pale: "#A9C7AE"
  leaf-mist: "#E2ECE2"
  sand: "#F4F1E8"
  sand-worn: "#EBE6D6"
  sand-edge: "#D9D1BA"
  white: "#FFFFFF"
  ink: "#292E2B"
  ink-muted: "#565D58"
  sponsor-amber: "#D99A2B"
typography:
  display:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "4.3rem"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "2.75rem"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "1.3rem"
    fontWeight: 400
    lineHeight: 1.15
  sign-label:
    fontFamily: "Barlow Semi Condensed, Barlow, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.01em"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
rounded:
  plate: "6px"
  control: "8px"
  sign: "10px"
  card: "12px"
spacing:
  section: "96px"
  board-inset: "8px"
  gap: "24px"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.sand}"
    typography: "{typography.sign-label}"
    rounded: "{rounded.control}"
    padding: "10px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.forest-raised}"
  button-light:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.forest}"
    typography: "{typography.sign-label}"
    rounded: "{rounded.control}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.forest}"
    typography: "{typography.sign-label}"
    rounded: "{rounded.control}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "44px"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.card}"
  sign-board:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.sand}"
    rounded: "{rounded.sign}"
---

# Design System: Selfree

## Overview

Selfree is a trailhead. Self-sufficiency is presented as a route walked in posted stages, and the site uses the language of rural trail waymarking to say so: forest-green sign boards with an inset beige keyline, round waymark discs joined by a dashed trail line, fingerpost arms pointing toward the four areas, and distance-board rows (label, dotted leader, figure). Every number carries a condition plate saying whether it is verified, an estimate, the visitor's own, or missing.

Key characteristics:
- Forest green is committed at page scale: header, page heads, the fingerpost band, report boards and footer.
- Young Serif for every heading (warm, carved-sign character); Barlow Semi Condensed as sign lettering for labels, nav and buttons; Barlow for reading.
- A layered landscape (far ridge, mid hill, meadow, a low sun) closes the home board, the page heads and the signpost band; a ridge line tops the footer.
- Flat painted surfaces, the way enamel and routed signs are flat. No gradients, glass or faked depth.

## Colors

### Primary
Forest (#183D32) is the board. Sand (#F4F1E8) is the lettering on it and the ground of quiet sections. Leaf (#5B8C65) marks waymarks, focus rings and underlines.

### Neutral
Ink (#292E2B) for body text, ink-muted (#565D58) for secondary text on white and sand. Sand-edge (#D9D1BA) draws card borders and input outlines.

### Named Rules
**The Posted Condition Rule.** Data status always ships as a plate with shape, icon and words: verified is a solid forest plate, estimate an amber plate, the visitor's value a blue plate, missing a dashed red outline. Colour never carries status alone.

**The Labelled Sponsor Rule.** Sponsor amber (#D99A2B) appears only on sponsor plates and sponsored-company borders, never as decoration.

## Typography

### Hierarchy
Young Serif has one weight (400) and synthetic bold is switched off, so hierarchy comes from size. Display at 4.3rem desktop, 2.6rem mobile, only for the home trailhead title. Headline (2.75rem) for section titles; title (1.3rem) for card and panel titles; sign-label (16px semibold semi-condensed) for buttons, nav, form labels and plates. Body at 17px with tabular numerals everywhere, so figures align on distance boards. No all-caps labels, no kickers above headings.

## Layout

Sections breathe at 96px vertically and alternate white, sand and forest grounds. The trail of seven calculator stages runs across the foot of the home board (four columns on mobile, seven on desktop) and down the calculator's side panel.

## Elevation & Depth

Elevation is declared once per surface: cards use a 1px sand-edge border; floating menus and the route-start panel use a soft offset shadow. Boards use the inset keyline (6px forest, 2px translucent sand) rather than a shadow.

## Shapes

Plates 6px, controls 8px, sign boards 10px, cards 12px. Waymark discs and toggles are fully round. Fingerpost arms keep one pointed end in the direction they point; on narrow screens every arm points right from a mast at the left edge.

## Components

- **Sign board** (`.sign-board`): forest ground, sand lettering, inset keyline. Home trailhead, page heads, report summary, newsletter.
- **Buttons**: rectangular sign plates in sign lettering, at least 44px tall. Primary forest on light grounds, light (sand) on boards, secondary white with a 2px forest ring, ghost with a sand ring on boards. No arrows appended to labels.
- **Waymark trail**: numbered discs on a dashed line; numbering is used only here, because the stages are a real sequence.
- **Fingerpost** (`.post-arm`): area links as sign arms on a mast; hover or focus slides the arm along its pointing direction.
- **Distance board** (`leader-row` + `leader`): label, dotted leader, value.
- **Data badge** (`DataBadge`): the condition plates from the Posted Condition Rule.

## Do's and Don'ts

- Do keep forest carrying whole regions; a forest accent on a white template is not this system.
- Do show where every figure comes from, and say "missing" rather than fill a gap.
- Do use real licensed photographs of the subject when the owner adds them; otherwise keep the flat brand illustrations.
- Don't add kickers or all-caps eyebrows above headings.
- Don't use unicode glyphs or emoji as icons; use the stroked SVG set.
- Don't append arrows to button labels or number things that are not a sequence.
- Don't invent prices, ratings, testimonials or partner logos to fill a section.
