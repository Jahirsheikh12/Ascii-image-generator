---
name: Fanfold
description: A line printer for ASCII art, shown on clean paper; the print is the only texture.
colors:
  paper: "oklch(0.985 0.006 145)"
  ink: "oklch(0.24 0.014 150)"
  card-paper: "oklch(0.99 0.004 145)"
  form-green: "oklch(0.48 0.09 152)"
  primary: "oklch(0.45 0.09 152)"
  primary-foreground: "oklch(0.985 0.006 145)"
  ring: "oklch(0.55 0.11 152)"
  mint-bar: "oklch(0.94 0.04 150)"
  secondary: "oklch(0.935 0.035 150)"
  secondary-foreground: "oklch(0.3 0.06 152)"
  muted: "oklch(0.955 0.014 148)"
  muted-foreground: "oklch(0.46 0.03 152)"
  border: "oklch(0.86 0.03 150)"
  input: "oklch(0.82 0.035 150)"
  housing: "oklch(0.925 0.01 150)"
  destructive: "oklch(0.53 0.19 27)"
  dark-paper: "oklch(0.19 0.012 155)"
  dark-ink: "oklch(0.93 0.012 140)"
  dark-primary: "oklch(0.8 0.1 152)"
  dark-form-green: "oklch(0.74 0.08 152)"
  dark-bar: "oklch(0.235 0.026 152)"
  dark-housing: "oklch(0.16 0.01 155)"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(2.75rem, 7vw, 5.75rem)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  body:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
  ui:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
  printout:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.2
    fontFeature: "'liga' 0"
  readout:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "'tnum' 1"
rounded:
  none: "0px"
  hairline: "1.8px"
  control: "3px"
  button: "8px"
  button-xs: "6px"
spacing:
  line: "20px"
  line-loose: "24px"
  control-height: "32px"
  bar-height: "44px"
  gutter-sm: "20px"
  gutter-md: "32px"
  measure: "72rem"
  section: "80px"
  section-lg: "112px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.button}"
    padding: "0 10px"
    height: "32px"
    typography: "{typography.ui}"
  button-primary-lg:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.button}"
    padding: "0 16px"
    height: "40px"
    typography: "{typography.label}"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0 10px"
    height: "32px"
  button-outline-hover:
    backgroundColor: "{colors.muted}"
  button-ghost-hover:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.ink}"
  choice-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.button}"
    height: "32px"
    padding: "0 12px"
  choice-chip-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
  text-input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.hairline}"
    height: "32px"
    padding: "0 10px"
    typography: "{typography.readout}"
  kbd:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.hairline}"
    padding: "2px 6px"
---

# Design System: Fanfold

## Overview

**Creative North Star: "The Clean Printout"**

Fanfold is a line printer for ASCII art, shown on clean paper. The printed output is the only texture in the system. Surfaces are plain cool paper in light mode and carbon in dark. The printer's character lives in four places: the wide, form-printed headings; form-green mono annotations (the studio's line numbers and readouts, the landing's step numbers and file name); a line printer that feeds sheets out row by row; and thin perforated tear lines between landing sections. Ink is a near-black foreground with a green cast. Form furniture (line numbers, step numbers, counts, sizes, file names) is printed in form green, the colour of a pre-printed form.

The look is quiet and premium. The landing page is distilled to a few sections on one measure, with generous spacing, one heavy anchor, hairline rulings, and a single soft shadow under the sheets that hold a print. Each landing section makes one point; full control lives in the studio. The studio is an operator console on the same paper. The text editor carries a line-number gutter on a 20px rhythm, the preview sits in a slightly darker printer housing, and settings sit on card stock. Dark mode is the machine room after hours: sage form ink on carbon.

The world rejects the neon terminal (green-on-black glow, glowing edges) and the generic SaaS page (purple gradients, glass cards, a centred hero over three feature boxes). It also no longer uses decorative paper texture: no green-bar stripes, no sprocket margins, no desk border, no page counters.

**Key Characteristics:**
- Plain paper surfaces; the print is the only texture.
- Form green mono for every machine-printed annotation: line and step numbers, counts, readouts, file names.
- Wide (125% width) Archivo for headings, bold at 700, with only the page h1 at 800; JetBrains Mono for anything printed.
- One landing measure (72rem); thin, unlabelled dashed perforations between sections.
- Soft 8px corners on every button and button-like control; square corners on sheets and cards; near-square hairline corners on text inputs.
- Motion is a line printer at work: output feeds or prints in steps, never fades in.
- Vector illustrations share the wordmark's hand: 1.5px form-green strokes, mint, card and housing fills.

## Colors

One green family: hue 145 to 155 runs through paper, ink, form and accent, with a single red reserved for destructive actions.

### Primary
- **Form Press Green** (primary): filled actions, selected chips, the active slider range, the switch track, drag-target and active-preset rings. Lighter in dark mode (dark-primary) so it reads as sage ink on carbon.
- **Form Ink** (form-green): pre-printed form furniture. The studio line-number gutter (80% opacity), banner lettering (60% opacity), step numbers, numeric readouts, the hero file name, the privacy shield icon, the 404 footer sign-off, section icons in the studio settings, the wordmark glyph strokes. Its job is to annotate, not to act.

### Secondary
- **Mint Bar** (mint-bar): kept only as the fill of the fanfold glyph's outer panels in the wordmark and favicon. It is not a surface colour.
- **Pale Mint Wash** (secondary): hover fill on dashed drop zones and secondary buttons.

### Neutral
- **Cool Paper** (paper): the page, the sticky header and the footer.
- **Foreground Ink** (ink): all body text and printed ASCII output, and the 1px top rules (at 80%) over the step list and the format row.
- **Card Stock** (card-paper): sheets that hold a print (the printer's sheet, the folded sheet, the studio empty state and drop overlay), the studio header and the settings panel.
- **Muted Ink** (muted-foreground): supporting copy, nav links, field labels.
- **Ruling** (border) and **Field Edge** (input): hairline dividers and ring outlines (border); control strokes, dashed gutter edges and the scrollbar thumb (input).
- **Printer Housing** (housing): the studio preview stage, the finish-picker panel, image thumbnails.
- **Fault Red** (destructive): destructive actions and invalid states only.

### Named Rules
**The Form Ink Rule.** Anything a machine would print onto the form (line and step numbers, counts, dimensions, file names, the banner) is form green in mono with tabular figures. Content the user made is foreground ink. Never swap them.

**The Only Texture Rule.** Surfaces are flat paper, card or housing. Pattern exists only in the printed ASCII and the perforated tear line. No stripes, punched margins or decorative fills.

## Typography

**Display Font:** Archivo at 125% width (with sans-serif fallback)
**Body Font:** Archivo at normal width (with sans-serif fallback)
**Label/Mono Font:** JetBrains Mono

**Character:** the expanded Archivo is the pre-printed form header, broad and mechanical. JetBrains Mono is the print head: every character cell is 0.6em wide on a 1.2em line.

### Hierarchy
- **Display** (800, 125% width, clamp(2.75rem, 7vw, 5.75rem), 0.94, max 13ch): the landing h1 only, left-aligned.
- **Headline** (700, 125% width, clamp(2rem, 3.6vw, 3rem), 1.02): landing section headings, short declaratives ending in a full stop. The 404 h1 uses a near-identical size (clamp(1.9rem, 3.4vw, 3rem)) at 800. The closing heading uses clamp(2.25rem, 5vw, 4rem) at 0.98.
- **Title** (700, 125% width, 1.125 to 1.5rem): step titles, format names, "Release to print", "Nothing to print yet".
- **Body** (400, 1.125rem, 1.625): lead paragraphs in muted ink, capped at 40 to 46ch. The hero lead steps up to 1.25rem from sm.
- **Label** (500, 0.875rem): nav links, field legends, list terms. Studio controls drop to 0.75rem.
- **Printout** (JetBrains Mono, 1.2 line height, ligatures off): all ASCII output. On the hero, the size is computed from the column count and capped at 16px.
- **Readout** (JetBrains Mono, 10 to 12px, tabular figures, form green): values, dimensions, zoom, step numbers, file names.

### Named Rules
**The One Anchor Rule.** Only the page's h1 sets the display cut at 800. Every other display heading stays at 700, and body, labels and controls stay at normal width.

**The Line Grid Rule.** Printed output sits at 1.2 line height. The studio editor's line-number gutter shares its text's exact 20px line height, so numbers and rows stay in phase.

## Layout

The landing page is plain paper with one measure. A full-bleed sticky header (64px, 1px ruling under it) and every section share a centred container 72rem wide (`max-w-6xl`) with 20px gutters, rising to 32px from sm, so everything aligns to one left edge. Sections have vertical padding of 80px, rising to 112px at lg, and are separated by thin, unlabelled dashed perforations set inside the same measure. The footer sits under a 1px ruling.

Landing sequence:
- **Hero:** copy on the left (5 of 12 columns): the display h1 on three set lines, the lead and the action pair. The Fanfold printer stands on the right (7 columns). The section fills the first screen from lg; below that the printer follows the copy.
- **Three steps:** an ordered list, three columns from sm, one vector scene per step.
- **Try a finish:** heading and copy (4 of 12 columns) above the preset swatches and a Columns slider, with the canvas panel on the right (8 columns, spanning both rows). On phones the order is heading, canvas, controls.
- **Take it anywhere:** heading and sentence (5 columns) beside a row of four illustrated formats and the privacy line (7 columns).
- **Close:** the closing heading and one primary action (5 columns) beside the folded sheet (7 columns).
- **Footer:** the muted FANFOLD banner across the measure, then the wordmark and the Studio link.

Banner lettering is five rows tall, each letter set in itself, in form ink at 60%. It appears in the landing footer and, at full strength, on the 404 page's sheet ("404"). The 404 page uses the same 72rem measure under a non-sticky header (wordmark and theme toggle): a headline-size h1, a lead line and an action pair on the left, the jammed printer on the right, and an "End of job." footer.

The studio is a full-height console: a 48px header, then three panes (text at 28%, preview, settings at 300px) with resizable dividers that turn primary on hover. On mobile it switches to tabs (Text, Preview, Style). Toolbars are 44px tall. Controls are 32px tall.

## Elevation & Depth

The system is flat and tonal (paper, card, housing). It adds one soft, downward shadow only where a sheet holding a print rests above the page or stage. There is no glow and no coloured shadow. The shadow colour is a tokenised green-black, heavier in dark mode.

### Shadow Vocabulary
- **Drop sheet** (`box-shadow: 0 24px 60px -30px var(--shadow)`): the sheet in the printer and the studio drop overlay card.
- **Print on stage** (`filter: drop-shadow(0 18px 28px var(--shadow))`): a rendered canvas in a housing (studio preview, landing finish picker).
- **Empty sheet** (`box-shadow: 0 18px 28px var(--shadow)`): the blank "Nothing to print yet" sheet on the studio stage.
- **Header and footer rule** (`box-shadow: 0 1px 0 var(--border)`, and `0 -1px 0` above the landing footer): 1px rules, not depth.

### Named Rules
**The Paper Lift Rule.** A shadow means a sheet with a print on it resting above the surface. It is soft, it falls downward, and it uses a negative spread where the sheet sits on the page. Buttons, chips, panels and controls never cast one.

## Shapes

Buttons are soft: every button and button-like control (the Button component in all sizes, select triggers and their menus, choice chips, colour swatches and pickers, template tiles and the "Convert a photo" card) takes an 8px corner, 6px on the extra-small sizes. Everything else stays square: sheets, cards, tabs, slider tracks and panels use 0 radius. Text and hex inputs, kbd keys and nav link hit areas take a hairline 1.8px corner. The switch takes 3px, and its thumb and the slider thumb take 2px. Nothing is pill-shaped. Edges are rulings: 1px rings in the border tone, dashed field-edge lines on the editor gutter and drop zones, and the perforation, which is 6px dashes with 4px gaps at 55% form green.

## Components

### Buttons
Soft form-press buttons: flat fills, 8px corners, no lift.
- **Shape:** 8px corners (6px on the extra-small sizes).
- **Pairing:** where two actions sit together, the primary is paired with an outline secondary. On the landing hero, "Choose a photo" is primary and "Open in studio" is outline. On the 404 page, "Open the studio" is primary and "Back to home" is outline.
- **Primary:** form-press green fill with paper text, 32px tall with 10px padding at 0.75rem medium. The large size is 40px tall with 16px padding at 0.875rem. A trailing arrow icon marks forward navigation.
- **Hover / Focus:** the fill drops to 88% (80% when pressed). A press sinks the button 1px and scales it to 0.98; a trailing arrow moves 3px on hover. Focus shows a 2px ring-colour outline with a 2px offset.
- **Outline:** paper fill with a ruling stroke, filling muted on hover. Used for the secondary action and the empty-state actions.
- **Ghost:** no fill until hover (muted). Used for toolbar icons, the theme toggle (28px, 8px corners) and Reset style.

### Chips
- **Style:** 32px choice buttons in a row or grid, 8px corners, field-edge stroke on paper, muted ink.
- **State:** hover turns the stroke primary and the text to ink. Selected is a solid primary fill with paper text and `aria-pressed`.

### Cards / Containers
- **Corner Style:** square.
- **Background:** card stock for print sheets, housing for render panels.
- **Shadow Strategy:** only the sheet lifts in Elevation.
- **Border:** a 1px ruling ring. The hero sheet ring turns primary (50%) on hover, and becomes a 2px primary ring while a file is dragged over it.
- **Internal Padding:** 28px, rising to 36px from sm, on the hero sheet. 24 to 48px around the finish canvas.

### Inputs / Fields
- **Style:** 32px tall, hairline corners, field-edge stroke, paper fill, mono 0.75rem text (hex values in uppercase).
- **Focus:** the stroke shifts to the ring colour.
- **Sliders:** a 4px square track in muted with a primary range, and a 14px square thumb (2px corner) with a primary border on paper.
- **Switch:** 32 by 18px (24 by 14px small), 3px corner, field-edge track that turns primary when on.

### Wordmark
A folded fanfold glyph (three panels: mint-bar fills, form-green strokes, foreground-ink print lines) beside "Fanfold" in the display cut at 15px. The favicon is the same glyph on a paper tile.

### Labelled Setting Controls
Labelled rows used across the studio settings, so each control reads the same everywhere. Each has a 0.75rem muted-ink label. The landing page uses only the preset swatches.
- **Slider row:** the label on the left and a form-green mono readout on the right, above a slider named through aria-labelledby.
- **Switch row:** the label on the left and a small switch on the right. The visible switch is named through aria-labelledby.
- **Select row:** the label above a 32px trigger on paper.
- **Segmented:** a one-of grid of 32px choice chips in equal columns.
- **Color row:** a 32px square swatch with a 1px ruling ring (2px ring colour on focus) beside an uppercase mono hex field.
- **Preset swatches:** a grid of 36px tiles: five columns in the studio. On the landing page: four columns on phones, six from sm where the panel spans the full width (11 presets as 6 + 5), and four again from lg where it sits in a narrow column, so every name fits. Each shows "#@" in the preset's own ink on its own paper, with a stripe for gradient ink. The tile has a 1px ruling ring, 2px ring colour on hover and 2px primary when active, with an 11px name below.

### Navigation
The landing header is full-bleed and sticky, 64px tall on paper, with a 1px ruling under it. It holds the wordmark, then muted 0.875rem text links that turn ink and draw a 1px underline on hover (How it works, Finishes, Export; hidden below md), the theme toggle, and a primary "Open studio" button. The landing footer holds the FANFOLD banner, the wordmark and a muted Studio link. The studio header is 48px on card stock with a ruling underneath: wordmark, a 1px divider, the current file name in muted ink, then ghost actions including a Commands button with a kbd hint. Studio mobile uses bottom tabs. Tabs elsewhere use a square muted track; the line variant has a 2px primary underline.

### The Printer (signature)
`components/printer.tsx`. A front view of a line printer: knurled platen knobs, an ink-black output lip, a print head on a rail over a ten-column ruler, and a control panel with a status light, a row counter, the file name and a Reprint button. The sheet rises from behind the lip, so the first row of the picture comes out first. The print is set in mono at a size computed to fit any photo to the sheet by width or height, so the page never shifts. The sample prints at 48 columns on phones and 76 on desktop. The whole sheet is the button that opens the file picker; dragging a file shows "Release to print". A new photo tears the old sheet off and feeds the next. The same photo then prints in the finish picker and on the closing sheet.

On the 404 page the same machine jams: the sheet sticks at an angle over crumpled folds and the light turns fault red. The error pages (`app/error.tsx`, `app/global-error.tsx`) use the same page with "ERR" on the sheet and a Try again button; both come from `JamPage`.

The share image (`app/opengraph-image.png`, 1200 by 630) is a capture of the real hero: wordmark, headline, lead and the printer at rest.

### Folded Sheet
The landing close: four hinged panels of fanfold paper in real CSS 3D, carrying the page's current picture. Scrolling opens it from flat (native `view()` timeline). Where that is unsupported, or under reduced motion, it stands open.

The studio editor is the other printed surface: a textarea on a 20px line rhythm with a scroll-synced form-green line-number gutter, divided off by a dashed edge.

### Step List
An ordered list of three. Each item has a 1px foreground rule (80%) above it, a form-green mono number (01, 02, 03), a vector scene, a title-size heading and one muted sentence (max 34ch).

### Format Row
Four formats in a row (two columns on phones) under a 1px foreground rule (80%). Each cell has a small illustration of what the format is good at (kept pixels, a quality slider, a smaller box, a drawn curve), a title-size name over a 0.875rem muted note, with rulings between rows. A single privacy line follows, with a form-green shield icon and a foreground lead-in sentence.

### Finish Picker
The landing "Try a finish" section runs the real export engine on one live canvas. The canvas sits in the printer housing panel with a 1px ruling ring and the print-on-stage shadow. The heading, copy, the 11 preset swatches and a Columns slider (12 to 160) sit on the left. The picture starts at 12 columns and sharpens to 88 the first time the panel is on screen. Picking a preset prints the new finish over the old one, top to bottom. It opens on the Classic preset (light ink on deep navy) with no effects. Fanfold is one swatch away.

### Studio Stage
- **Zoom:** in fit mode the preview scales to fit the stage, up to 2×. A form-green mono readout in the toolbar shows "Fit · N%" or "100%".
- **Empty state:** with no text, the stage shows a blank card-stock sheet with a small printer drawing: "Nothing to print yet" in title type, a muted line, and small outline actions (Type, Templates, Photo).
- **Drop overlay:** a card-stock sheet with a 2px primary ring, the Drop scene and "Release to print".
- **Templates:** a native disclosure with a muted 0.75rem summary and a caret that rotates when it opens.
- **Export sizes:** a plain mono list divided by rulings inside a 1px ring.
- **Reset style:** a full-width ghost button at the foot of the settings. Its toast offers Undo.

### Motion
All keyframes live in `app/motion.css`; there is no motion library.
- **Printer feed:** the sheet, head, knobs, status and row counter share one clock (`--rows`, `--print-duration`: about 0.08s per row, 0.9 to 2.6s), in `steps(rows)`.
- **Print reveal:** a canvas is uncovered top to bottom in 26 steps over 0.65s (`printReveal`). Used when a landing finish changes and when whole new art arrives in the studio (template, photo, file). Typing and sliders redraw in place.
- **Hero entrance:** once on load, the h1 lines rise out of masks, then the lead and buttons settle.
- **Scenes:** the step and format illustrations play once when on screen, in turn, and replay under the pointer (`InView`, `data-replay`). Each keyframe starts and ends on the finished picture.
- **Theme switch:** the new theme prints down over the old page (View Transitions, where supported).
- **Studio feedback:** a successful export or copy swaps the button's icon for a check for 1.6s. The phone and tablet tab bar slides to the active tab.
- **Easing:** `--settle`, cubic-bezier(0.22, 1, 0.36, 1), for anything that lands; `steps()` for anything printed.
- **Reduced motion:** everything shows its finished state at once.

## Do's and Don'ts

### Do:
- **Do** keep surfaces plain paper, card or housing, and let the printed ASCII be the texture.
- **Do** print machine annotations (line numbers, counts, sizes, captions) in form-green JetBrains Mono with tabular figures.
- **Do** set every landing section on the one 72rem measure, separated by a thin, unlabelled perforated tear line.
- **Do** keep the editor line-number gutter on the same line height as its text.
- **Do** give every button and button-like control 8px corners (6px when extra small), and keep sheets and cards square (0px).
- **Do** show real rendered output from the engine on every surface. Never show a picture of ASCII.
- **Do** reveal new output with the printer feed or the stepped print reveal, and drop both under reduced motion.
- **Do** keep both modes: cool paper in light, sage form ink on carbon in dark.

### Don't:
- **Don't** add green-bar stripes, sprocket-hole margins, a desk border or page counters. They were removed for a cleaner look.
- **Don't** add glow, neon green-on-black, or glowing edges to the interface.
- **Don't** use purple gradients, glass cards, or a centred hero above three feature boxes.
- **Don't** use gradients as decoration. The perforation and the transparency checkerboard are the only interface patterns.
- **Don't** give buttons, chips or panels a shadow. Shadows belong to sheets holding a print.
- **Don't** set any heading other than the page h1 at 800, or use the wide display cut for body, labels or controls.
- **Don't** fade output in. The printer advances in steps.
- **Don't** loop an animation forever, or hide content until an animation runs.
