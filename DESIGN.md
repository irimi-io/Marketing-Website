---
name: Irimi
description: Shadow runs for AI agents. A white page, lavender type and a braid of two particle strands.
colors:
  paper: "#FFFFFF"
  ink: "#3B3275"
  ink-muted: "#6E6699"
  action: "#6A56D0"
  action-pressed: "#5A46C4"
  field-rule: "#8F7DEB"
  braid-shadow: "#B4A6F3"
  change: "#FF4FA3"
  logo-lavender: "#7B66E3"
  logo-pale: "#D3CAF9"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(42px, 5vw, 72px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.04em"
  display-compact:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(38px, 7vw, 64px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.55
  field:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
  field-compact:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
  label:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
  small:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  focus: "4px"
spacing:
  tight: "8px"
  inline: "16px"
  gutter: "24px"
  stack: "28px"
components:
  wordmark:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  signup-field:
    textColor: "{colors.ink}"
    typography: "{typography.field}"
    height: "52px"
    padding: "0 2px"
  signup-action:
    textColor: "{colors.action}"
    typography: "{typography.label}"
    height: "52px"
    padding: "0 2px"
  signup-action-hover:
    textColor: "{colors.action-pressed}"
  quiet-link:
    textColor: "{colors.ink-muted}"
    typography: "{typography.small}"
  quiet-link-hover:
    textColor: "{colors.ink}"
  inline-link:
    textColor: "{colors.action}"
  inline-link-hover:
    textColor: "{colors.action-pressed}"
---

# Design System: Irimi

## Overview

**Creative North Star:** not chosen by the owner. Proposal only: "Two strands, one change" (the previous file's phrase).

A plain white page with lavender text and one moving picture. The text says what Irimi does and asks for an email. The braid shows it: two strands of dots twist together, and where one differs from the other it turns pink. Nothing else is on the page: no background grid or texture, no captions, labels or legends.

**Key Characteristics:**
- White page, lavender ink, no black anywhere.
- One typeface, Schibsted Grotesk, at medium weight for the headline.
- A waitlist form with no box and no filled button: a field and a text button over one underline.
- Hot pink only on the braid's peel.
- Flat: no shadows, no cards.

## Colors

A white page with every other colour drawn from one lavender-violet hue, plus a single hot pink kept for the braid.

### Primary
- **Action Violet** (`action`): the waitlist button text, inline links, focus outlines, the text caret and the selection background.
- **Pressed Violet** (`action-pressed`): hover and busy state of anything in Action Violet.

### Secondary
- **Field Lavender** (`field-rule`): the underline under the waitlist form, and the braid's run strand.
- **Shadow Lavender** (`braid-shadow`): the braid's shadow strand.
- **Logo Lavender** (`logo-lavender`) and **Logo Pale** (`logo-pale`): the two colours of the mark on white. In the favicon the mark is white on a Logo Lavender tile. Logo Pale also colours the scrollbar thumb.

### Tertiary
- **Change Pink** (`change`): the stretch of the braid's shadow strand that peels, blended from Shadow Lavender in ten steps.

### Neutral
- **Paper** (`paper`): the page, the only background.
- **Ink** (`ink`): the headline, the wordmark, field text and status messages. The darkest colour in the system.
- **Muted Ink** (`ink-muted`): the subtitle, the placeholder and the GitHub link.

### Named Rules
**The Pink Means Changed Rule.** Change Pink appears only on the braid's peel. Never on text, buttons, links, the logo or any other surface.

**The No Black Rule.** Nothing is black. Ink is the darkest value.

**The Two-Colour Logo Rule.** The mark uses white and lavender only.

## Typography

**Display Font:** Schibsted Grotesk (with system-ui, sans-serif), self-hosted as a variable woff2 (weights 400 to 900, Latin and Latin Extended subsets).

**Character:** one grotesque for everything; hierarchy comes from size and weight, not a second family.

### Hierarchy
- **Display** (500, clamp(42px, 5vw, 72px), 1, -0.04em, balanced wrap): the page headline only. Below 1024px, clamp(38px, 7vw, 64px).
- **Title** (600, 24px, 1, -0.02em): the lowercase wordmark.
- **Body** (400, 19px, 1.55, max 36em, Muted Ink): the subtitle. 18px and balanced below 1024px.
- **Field** (400, 18px): the email input; 17px at 760px and below.
- **Label** (500, 16px): the waitlist button.
- **Small** (400, 15px, 1.5): the GitHub link and form errors. The success message is 17px.

### Named Rules
**The Name Rule.** "Irimi" is capitalised in running text and titles; only the wordmark is lowercase "irimi".

**The No Eyebrow Rule.** No kickers, eyebrows, captions or small labels around the headline.

## Layout

One 1200px column, centred, with a side gutter of at least 24px (more where the safe area needs it). The page fills the viewport height: a masthead row, then the hero.

- **Masthead:** wordmark left, GitHub link right, 28px above and below.
- **1024px and up:** the hero splits 1.25 to 0.75. The text column (headline, subtitle, form) sits left, left-aligned and vertically centred, 28px between items. The braid fills the right column, at least 560px tall, running near-vertically with a slight slant.
- **Below 1024px:** everything is centred in one column, 24px apart. The braid becomes a band below the text, the full viewport width, 150px + 10.5vw tall, tilted 6 degrees.
- The form is at most 440px wide.
- Pages without the braid (the 404) keep the masthead and the hero's text column.

## Elevation & Depth

Flat. No shadows, cards or layers. The only depth is inside the braid: dots on the near side of the twist are larger and more opaque than dots behind.

### Named Rules
**The Plain Page Rule.** The page is plain white. No background grid, gradient or texture.

## Shapes

Almost no shapes on the page: text, one underline and the braid's square dots. Focus outlines round to 4px. The mark is built from fully rounded bars; the favicon tile rounds at a quarter of its size.

## Components

### Waitlist form
A text field and a text button sharing one underline.
- **Shape:** no box, no fill. A 1px Field Lavender underline runs under both.
- **Field:** transparent, Ink text, Muted Ink placeholder, Action Violet caret, 52px tall.
- **Button:** "Get early access" in Action Violet with an arrow, 8px apart.
- **Hover:** the button turns Pressed Violet and the arrow slides 4px right (200ms).
- **Focus:** while the field has focus the underline turns Action Violet and thickens to 2px. The button takes a 2px Action Violet outline, 4px offset.
- **Busy:** the label becomes "Sending…" in the same width, in Pressed Violet.
- **Result:** errors appear 12px below the line in Small type. On success the form fades out (300ms) and "Thanks. Look out for an email from us." rises 6px into its place (500ms).

### Links
- **Quiet link:** Small type in Muted Ink, Ink on hover. Used for GitHub in the masthead.
- **Inline link:** Action Violet, 1px underline 4px below, Pressed Violet on hover.

### Navigation
The masthead is the navigation: the mark and lowercase wordmark linking home, and the GitHub link.

### Setup section
Below the hero: "Set up Irimi" and one line on the left, a box on the right (stacked and centred below 1024px). Sections below the hero may use boxes and soft shadows; the hero stays flat.
- **Box:** a pale lavender tint (#F6F3FF) with a hairline (#E4DDFB), rounded 24px.
- **Tabs:** "With your agent" and "With pip" on a deeper tint; a white pill slides to the chosen tab (380ms). Arrow keys move between them.
- **Agent tab:** four white step cards whose rings fill violet with a tick, one after another, when the section comes into view; then the prompt in a white card with a Copy button.
- **Pip tab:** `pip install irimi` in the same card, and one line on `irimi-sdk`.
- **Copy:** a tinted text button with a drawn icon; "Copied" with a check for 2s.

### Braid
The signature. Two strands of small square dots twist around each other and drift slowly along their length: the run strand in Field Lavender, the shadow strand in Shadow Lavender. Both fade in and out over the first and last tenth. About 60% along, the shadow strand blends to Change Pink and back. The pink stretch sits at an ordinary trough of the twist, in line with the other troughs; it does not swing further out.

A cursor lens enlarges and brightens dots within 140px of the pointer, easing in and out. Touch does not trigger it. The braid stops drawing off screen, and with reduced motion it draws one still frame that the lens can still light.

## Do's and Don'ts

### Do:
- **Do** keep the page white, with lavender text and the braid as the only picture.
- **Do** keep the form to one underline, a field and a text button with an arrow.
- **Do** keep the braid's pink stretch in line with the other troughs.
- **Do** write "Irimi" in running text and lowercase "irimi" only in the wordmark.

### Don't:
- **Don't** use Change Pink on text, buttons, links or the logo.
- **Don't** use black.
- **Don't** add a background grid, gradient or texture.
- **Don't** add a filled or boxed button to the form.
- **Don't** add eyebrows, captions, legends or scattered extra text.
- **Don't** colour the logo in anything but white and lavender.
