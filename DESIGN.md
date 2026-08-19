---
name: Geo-Visualizer
description: "A dark, map-first evidence atlas for guided historical exploration."
colors:
  bg-primary: "hsl(220, 25%, 6%)"
  bg-secondary: "hsl(220, 20%, 10%)"
  bg-tertiary: "hsl(220, 18%, 14%)"
  bg-glass: "hsla(220, 30%, 12%, 0.75)"
  bg-glass-hover: "hsla(220, 30%, 16%, 0.8)"
  text-primary: "hsl(45, 20%, 92%)"
  text-secondary: "hsl(45, 10%, 60%)"
  text-muted: "hsl(220, 15%, 40%)"
  text-accent: "hsl(38, 90%, 65%)"
  border-subtle: "hsla(220, 20%, 25%, 0.5)"
  border-glow: "hsla(38, 80%, 55%, 0.3)"
  border-empire: "hsla(211, 42%, 43%, 0.38)"
  route-conquest: "rgb(218, 91, 82)"
  route-administration: "rgb(234, 164, 71)"
  route-trade-exchange: "rgb(58, 181, 174)"
  route-religion-language: "rgb(160, 119, 211)"
  route-coerced-movement: "rgb(204, 105, 145)"
  route-extraction: "rgb(184, 132, 73)"
  route-successor-legacy: "rgb(91, 151, 217)"
  evidence-strong: "hsl(153, 52%, 65%)"
  evidence-moderate: "hsl(44, 72%, 67%)"
  evidence-contested: "hsl(21, 78%, 68%)"
typography:
  display:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "18px"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "2px"
  headline:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.22
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
  body-lead:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.58
    letterSpacing: "normal"
  label:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "9px"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "0.9px"
  control:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "10px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.25px"
rounded:
  sm: "6px"
  control: "8px"
  md: "10px"
  legend: "12px"
  lg: "16px"
  xl: "24px"
spacing:
  compact: "6px"
  control: "8px"
  inset: "12px"
  panel: "16px"
  panel-comfortable: "18px"
  panel-roomy: "22px"
components:
  mode-switch:
    backgroundColor: "hsla(220, 28%, 8%, 0.92)"
    textColor: "{colors.text-secondary}"
    rounded: "9px"
    padding: "3px"
  mode-switch-button:
    backgroundColor: "transparent"
    textColor: "hsl(45, 9%, 65%)"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "0 10px"
    height: "28px"
  mode-switch-button-active:
    backgroundColor: "hsl(220, 18%, 19%)"
    textColor: "hsl(45, 26%, 95%)"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "0 10px"
    height: "28px"
  guide-panel:
    backgroundColor: "hsla(220, 28%, 8%, 0.94)"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "18px"
    width: "356px"
  evidence-drawer:
    backgroundColor: "hsla(220, 30%, 7%, 0.97)"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "24px 22px 26px"
    width: "390px"
  icon-button:
    backgroundColor: "{colors.bg-tertiary}"
    textColor: "hsl(45, 11%, 70%)"
    rounded: "{rounded.control}"
    size: "34px"
  evidence-chip-strong:
    backgroundColor: "hsl(220, 18%, 15%)"
    textColor: "{colors.evidence-strong}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  evidence-chip-moderate:
    backgroundColor: "hsl(220, 18%, 15%)"
    textColor: "{colors.evidence-moderate}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  evidence-chip-contested:
    backgroundColor: "hsl(220, 18%, 15%)"
    textColor: "{colors.evidence-contested}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  route-key:
    backgroundColor: "hsla(220, 28%, 8%, 0.9)"
    textColor: "hsl(45, 10%, 67%)"
    rounded: "{rounded.legend}"
    padding: "12px"
    width: "186px"
  timeline:
    backgroundColor: "hsla(220, 28%, 8%, 0.95)"
    textColor: "{colors.text-primary}"
    padding: "14px 22px"
    height: "96px"
---

# Design System: Geo-Visualizer

## Overview

**Creative North Star: "The Illuminated Evidence Atlas"**

Geo-Visualizer treats the dark geopolitical map as its primary material. The interface recedes into compact, cool-black translucent instruments while warm type, fine borders, and selective glows make evidence legible without turning the atlas into a dashboard detached from geography.

The system feels scholarly, cinematic, and restrained: guided chronology supplies orientation, semantic color distinguishes mechanisms and confidence, and every overlay remains subordinate to the spatial story. New modules should look like added lenses within the same atlas, not separate branded products.

**Key Characteristics:**

- Full-viewport dark map with luminous nodes, labels, and softly glowing route layers.
- Compact glass evidence surfaces with warm text, fine borders, and 12–16px presentation corners.
- Dense but quiet Inter typography, with uppercase micro-labels and tabular dates supporting chronology.
- Semantic color reserved for routes, evidence status, active phases, and focus—not ornamental fill.
- Guided chapter navigation that adapts from persistent desktop instruments to collapsible mobile surfaces.

**The Map Is the Material Rule.** Let geography occupy the full viewport; every panel, legend, and control must support map reading and preserve meaningful map visibility.

## Colors

The palette combines blue-black map surfaces and warm parchment-like text with carefully scoped semantic color.

### Primary

- **Atlas Gold** (`text-accent`): Titles, current periods, focus outlines, and rare moments of emphasis.

### Secondary

- **Institution Blue** (`border-empire`, `route-successor-legacy`): Empire-module boundaries, afterlife states, and modern institutional routes.
- **Mechanism Spectrum** (`route-conquest` through `route-successor-legacy`): Seven fixed route meanings; each color remains attached to its mechanism across map, legend, and evidence detail.

### Tertiary

- **Evidence Green / Amber / Coral** (`evidence-strong`, `evidence-moderate`, `evidence-contested`): Confidence labels only. These colors communicate epistemic status, not importance or chronology.

### Neutral

- **Cartographic Night** (`bg-primary`): Full-viewport ground behind the map.
- **Instrument Surfaces** (`bg-secondary`, `bg-tertiary`, `bg-glass`, `bg-glass-hover`): Controls, cards, hover states, and translucent overlays.
- **Warm Paper** (`text-primary`): Main headings and high-priority reading text.
- **Warm Ash** (`text-secondary`): Body copy and secondary labels.
- **Slate Quiet** (`text-muted`): Metadata and low-priority supporting text.
- **Hairline / Glow Borders** (`border-subtle`, `border-glow`): Surface separation and restrained warm emphasis.

**The Semantic Color Rule.** Never reuse a route or evidence color decoratively; its meaning must remain stable wherever it appears.

**The Warm-on-Cool Rule.** Reading text stays warm against cool-black surfaces. Pure white and saturated full-surface fills are foreign to this system.

## Typography

**Display Font:** Inter (with system sans-serif fallbacks)  
**Body Font:** Inter (with system sans-serif fallbacks)  
**Label Font:** Inter (with system sans-serif fallbacks)

**Character:** A single utilitarian family keeps the map legible and the evidence dense. Personality comes from contrast between airy uppercase branding, compact uppercase metadata, and confident sentence-case chapter headings rather than from a decorative typeface.

### Hierarchy

- **Display** (`display`): Lightweight uppercase product title; the highlighted word may use the bold weight and Atlas Gold.
- **Headline** (`headline`): Evidence drawer and chapter titles, kept to short measures around 25–26 characters.
- **Title** (`title`): Guide headings and major panel introductions.
- **Body Lead** (`body-lead`): One-paragraph summaries that lead evidence detail.
- **Body** (`body`): Explanations, cautions, and source context with generous line height inside narrow panels.
- **Label** (`label`): Uppercase phase, section, and evidence metadata with tracked spacing and tabular numerals for dates.
- **Control** (`control`): Compact switch, chip, and button text.

**The Micro-Label Rule.** Uppercase tracking belongs to metadata and navigation cues; prose and chapter titles remain sentence case for readability.

## Layout

The map fills the viewport and never enters a boxed content container. On wide screens, the centered title and module switch float at the top; the guided analysis panel sits 16px from the left, the evidence drawer sits 16px from the right, and a full-width chronology anchors the bottom. The guide is 356px wide, narrows to 320px below 900px, and the evidence drawer is 390px wide. Both preserve a 112px clearance above the bottom chronology.

At 760px and below, outer gutters contract to 8px, the upper instrument stack begins at 104px, and the chronology becomes a two-row 104px composition. Guided analysis becomes collapsible and starts collapsed where the map needs room; when expanded it uses no more than half the viewport height. Evidence detail occupies the available width between 8px gutters, while the mechanism key becomes a compact horizontal grid above the chronology. Opening detail removes competing guide or legend surfaces from view.

Spacing is compact and additive: 6–8px within controls, 10–12px within compact cards and legends, 16–18px for panel rhythm, and 22–24px for reading surfaces. Preserve the established 760px and 900px breakpoints; the legend may withdraw at intermediate widths when it would compete with map evidence.

**The One Active Instrument Rule.** On small screens, do not stack the expanded guide, evidence drawer, and full legend over the map at once.

## Elevation & Depth

Depth is a hybrid of tonal layering, background blur, fine translucent borders, and low black shadows. The map remains visually flat and continuous; only evidence-bearing instruments lift above it. Large panels use the deepest ambient shadow and 22–24px blur, compact legends and switches use a lighter shadow with 16px blur, and route glow is rendered as a broad low-alpha path beneath a sharper semantic line.

### Shadow Vocabulary

- **Panel Ambient** (`0 18px 48px rgba(0, 0, 0, 0.46–0.48)`): Persistent guide panels and focus-managed evidence drawers.
- **Control Ambient** (`0 7px 18px rgba(0, 0, 0, 0.3)`): Module switch shell.
- **Legend Ambient** (`0 10px 26px rgba(0, 0, 0, 0.34)`): Compact route keys.
- **Surface Ambient** (`--shadow-lg`): Map controls, tooltips, and general elevated surfaces.
- **Route Glow** (`--shadow-glow` and low-alpha wide map paths): Emphasis that follows evidence geometry rather than decorating containers.

**The Flat Map, Lifted Evidence Rule.** Elevation belongs to inspectable controls and evidence surfaces; never add card shadows directly to the map or its geographic labels.

## Shapes

The system uses gently curved instruments rather than pills. Small chips and switch buttons use the 6px small corner, icon controls use the 8px control corner, route summaries use the 10px medium corner, legends use the 12px legend corner, and primary guide or drawer surfaces use the 16px large corner. The 24px radius is available for rare, more expansive surfaces but is not the default.

Borders are one-pixel, translucent, and functional. Circular geometry is reserved for map nodes and evidence marks; route swatches and chronology marks stay linear. Lines use rounded caps and joins so glow feels cartographic rather than technical.

**The Curved Instrument Rule.** Use 12–16px corners for floating surfaces and 6–10px corners for controls; avoid pill-shaped containers unless the content is genuinely status-like.

## Components

### Module Switch

A compact segmented instrument centered beneath the product title. The shell is dark glass with a fine border; buttons are transparent at rest, gain a quiet tertiary fill on hover, and use a slightly brighter raised surface when active. Focus is a two-pixel Atlas Gold outline offset from the control.

### Guided Analysis Panel

A persistent desktop guide that combines heading, phase navigation, chapter context, research anchors, evidence index, and methodology note. It uses the large corner, a cool near-opaque glass surface, an ambient shadow, and 18px internal padding. On mobile it can collapse to a 48px summary bar and must expose `aria-expanded` state.

### Phase Navigation

Five equal compact buttons combine a simple line icon with a micro-label. Inactive phases are slate; hover introduces a quiet surface; the active phase adopts the module or phase color without becoming a saturated tile. Mobile retains the icon and, where space permits, a shortened multiline label.

### Evidence Index Row

A full-width text button with a small node or route mark, evidence name, and right-aligned confidence label. The row is borderless at rest, uses a 6px corner, and reveals its interactive surface only on hover or focus. Activating a row opens the evidence drawer and records the trigger for focus restoration.

### Evidence Status Chip

A small dark rectangular chip whose text color carries strong, moderate, or contested meaning. Keep these labels compact, sentence case, and adjacent to the evidence header; do not turn them into large banners.

### Evidence Drawer

A focus-managed right-side reading surface with a sticky close control, headline, period, status, lead summary, caution, and source anchors. It moves in from the right on desktop, occupies the width between mobile gutters, accepts focus when opened, closes on Escape, and returns focus to the evidence trigger when possible.

### Mechanism Route Key

A compact legend that binds each line color to one stable route mechanism. On desktop it floats above the chronology; on mobile it becomes a four-column strip with abbreviated labels. The key explains the encoding but never competes with the guide for hierarchy.

### Chapter Timeline

A fixed bottom chronology with current period and title, a sequence of low-profile chapter marks, and square previous/next controls. Seen marks mix toward their chapter color; the active mark grows vertically and receives a restrained glow. Keyboard left/right navigation mirrors the visible controls.

### Map Marks

Routes use a broad translucent glow layer beneath a 3px semantic line, expanding to 5px when selected. Nodes use a dim outer glow plus a 6px core, expanding to 8px when selected, with a warm hairline stroke. Labels are compact, warm, outlined against the map, and offset from nodes to protect legibility.

**The Inspectable Claim Rule.** Every interactive map mark must resolve to evidence detail with date, confidence, caution, and source context; visual emphasis alone is never the explanation.

## Do's and Don'ts

### Do:

- **Do** keep the map full-viewport and let compact evidence instruments float over it.
- **Do** use warm primary text and quiet slate metadata on cool-black translucent surfaces.
- **Do** keep mechanism and evidence-status colors semantically stable across map, legend, timeline, and detail.
- **Do** use chapter-guided chronology for long historical spans and preserve tabular date alignment.
- **Do** pair every major interactive state with a visible hover treatment and a two-pixel focus outline.
- **Do** honor reduced-motion preferences by removing nonessential reveal motion.

### Don't:

- **Don't** replace the map-first composition with a conventional card dashboard or opaque page shell.
- **Don't** use route colors as decorative accents, gradients, or large filled surfaces.
- **Don't** present multiple competing overlays simultaneously on narrow screens.
- **Don't** use pure white, generic bright-blue actions, heavy borders, or high-gloss shadows.
- **Don't** turn panel corners into pills or mix unrelated radius styles.
- **Don't** let animation obscure evidence, delay navigation, or survive when reduced motion is requested.
