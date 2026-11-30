---
name: Irimi
description: Shadow runs for AI agents. A white hero with lavender type and a braid of two particle strands, then lavender boxes, a lavender band that fades in from white, and a violet closing section.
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
  wash: "#F5F2FF"
  wash-deep: "#EFEBFF"
  hairline: "#E4DDFC"
  pass: "#1F9D55"
  fail: "#E5484D"
  gold: "#E9B949"
  gold-ink: "#4A3500"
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
  section-heading:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(34px, 3.6vw, 48px)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  code:
    fontFamily: "Fira Code, ui-monospace, monospace"
    fontSize: "15px"
    fontWeight: 400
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

The first screen is a plain white page with lavender text and one moving picture. The text says what Irimi does and asks for an email. The braid shows it: two strands of dots twist together, and where one differs from the other it turns pink. No background grid or texture, no captions, labels or legends.

Below the hero the page gets busier on purpose, because visitors do not stay long: boxes, small diagrams and short animations show how Irimi works, how to set it up, and ask again for an email.

**Key Characteristics:**
- White page, lavender ink, no black anywhere.
- One typeface, Schibsted Grotesk, at medium weight for the headline.
- A waitlist form with no box and no filled button: a field and a text button over one underline.
- Hot pink means "changed": the braid's peel and the changed lines in How it works.
- The hero is flat. Below it come lavender boxes, a lavender band that fades in from white, and a violet closing section.

## Colors

A white page with every other colour drawn from one lavender-violet hue, plus a single hot pink kept for the braid.

### Primary
- **Action Violet** (`action`): the waitlist button text, inline links, focus outlines, the text caret and the selection background.
- **Pressed Violet** (`action-pressed`): hover and busy state of anything in Action Violet.

### Secondary
- **Field Lavender** (`field-rule`): the underline under the waitlist form, and the braid's run strand.
- **Shadow Lavender** (`braid-shadow`): the braid's shadow strand.
- **Logo Lavender** (`logo-lavender`) and **Logo Pale** (`logo-pale`): the two colours of the mark on white. The favicon is the mark as it appears on white; only the Apple touch icon puts it in white on a Logo Lavender tile. Logo Pale also colours the scrollbar thumb.

### Tertiary
- **Change Pink** (`change`): the stretch of the braid's shadow strand that peels, blended from Shadow Lavender in ten steps, the changed lines in the Compare box, and the changed requests, lines and dots in the Services diagrams.

### Replay demo
- **Gold** (`gold`, text `gold-ink`): the second model's pill in the Replay box and in the Services laptop diagram.
- **Pass Green** (`pass`) and **Fail Red** (`fail`): the check and cross marks in the Replay box; Pass Green also marks matching requests in the Services diagrams. Used nowhere else.

### Washes
- **Wash** (`wash`): the How it works boxes, the Services tab bar and panels, and the Get started band.
- **Deep Wash** (`wash-deep`): the tiles behind the Replay box's icons.
- **Hairline** (`hairline`): box borders and the setup step rings.

### Neutral
- **Paper** (`paper`): the page background, the items inside boxes, the prompt box, and text and the mark on the violet closing section.
- **Ink** (`ink`): the headline, the wordmark, field text and status messages. The darkest colour in the system.
- **Muted Ink** (`ink-muted`): the subtitle, the placeholder and the GitHub link.

### Named Rules
**The Pink Means Changed Rule.** Change Pink marks only what changed: the braid's peel, the changed lines in the Compare box, and the changed requests in the Services diagrams. Never on text, buttons, links or the logo.

**The No Black Rule.** Nothing is black. Ink is the darkest value.

**The Two-Colour Logo Rule.** The mark uses white and lavender only. In How it works it builds across the box titles: Record shows only the top bars (the recording), Replay adds the same bars mirrored below in Logo Pale (the replay), Compare shows the whole mark with its long Logo Lavender bar (the change).

## Typography

**Display Font:** Schibsted Grotesk (with system-ui, sans-serif), self-hosted as a variable woff2 (weights 400 to 900, Latin and Latin Extended subsets).

**Character:** one grotesque for everything; hierarchy comes from size and weight, not a second family. The one exception is the setup prompt and the `pip install irimi` chip, set in Fira Code (self-hosted, 400) so they read as something to paste.

### Hierarchy
- **Display** (500, clamp(42px, 5vw, 72px), 1, -0.04em, balanced wrap): the page headline only. Below 1024px, clamp(38px, 7vw, 64px).
- **Title** (600, 24px, 1, -0.02em): the lowercase wordmark.
- **Body** (400, 19px, 1.55, max 36em, Muted Ink): the subtitle. 18px and balanced below 1024px.
- **Field** (400, 18px): the email input; 17px at 760px and below.
- **Label** (500, 16px): the waitlist button.
- **Small** (400, 15px, 1.5): the GitHub link and form errors. The success message is 17px.
- **Section heading** (500, clamp(34px, 3.6vw, 48px), 1.05, -0.035em): How it works and Get started; Get started's heading is larger, clamp(44px, 5vw, 64px), and the closing section's is clamp(38px, 4vw, 52px).
- **Code** (Fira Code 400, 15px; 14px below 640px): the setup prompt.

### Named Rules
**The Name Rule.** "Irimi" is capitalised in running text and titles; only the wordmark is lowercase "irimi".

**The No Eyebrow Rule.** No kickers, eyebrows, captions or small labels around the headline.

## Layout

One 1200px column, centred, with a side gutter of at least 24px (more where the safe area needs it). On desktop the hero stops 32px short of the first screen (never under 560px), so the launch video starts just below the fold; below the hero come the launch video, How it works, Services, Get started (a full-width band), the closing panel and the footer.

- **Masthead:** wordmark left, GitHub link right, 28px above and below.
- **1024px and up:** the hero splits 1.25 to 0.75. The text column (headline, subtitle, form) sits left, left-aligned and vertically centred, 28px between items. The braid fills the right column, at least 560px tall, running near-vertically with a slight slant, and bleeds 240px past the hero beside the launch video without moving it.
- **Below 1024px:** everything is centred in one column, 24px apart. The braid becomes a band below the text, the full viewport width, 150px + 10.5vw tall, tilted 6 degrees.
- The form is at most 440px wide.
- Pages without the braid (the 404) keep the masthead and the hero's text column.
- **Launch video:** in the hero's left column on desktop, under the text, so the braid fades out beside it; full width below 1024px.
- **How it works:** heading and one line, then three boxes in a row joined by short lines with travelling dots; below 900px the boxes stack and the lines turn vertical.
- **Services:** heading and one line, a tab bar, then one panel: copy left (at most 300px) and its diagram right; below 1100px the diagram drops under the copy, below 900px the diagram stacks vertically, and below 640px the tabs fill the width without icons.
- **Get started:** a Wash band across the full width, its content centred at most 880px wide.
- **Closing:** a full-width Action Violet section, copy left and drifting dots right in the column; below 900px the dots are hidden. The footer sits on the same violet.
- **Colour changes:** the Get started band fades in from white over 160px (96px below 640px), with nothing inside the fade. It meets the violet closing section with a straight edge.

## Elevation & Depth

The hero is flat. The only depth there is inside the braid: dots on the near side of the twist are larger and more opaque than dots behind. Below the hero, boxes are tinted and bordered rather than shadowed.

### Named Rules
**The Plain Page Rule.** The hero is plain white. No background grid or texture anywhere; the only gradient is the white-to-lavender fade into Get started.

## Shapes

The hero has almost no shapes: text, one underline and the braid's square dots. Below it, boxes round to 20px and the prompt box to 18px. Focus outlines round to 4px. The mark is built from fully rounded bars; the Apple touch icon tile rounds at a quarter of its size.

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

### How it works
Three Wash boxes with a Hairline border: Record, Replay, Compare. Each has a title with its stage of the mark, a picture centred in the middle, and one Muted Ink line at the bottom.
- **Record:** three white rows (Refund request, Support ticket, Checkout). A Logo Lavender dot steps down them, holds on the third for 3 seconds, and starts again.
- **Replay:** three calls (Refund issued, Email sent, Ticket updated), each with a Deep Wash icon tile. A violet "gpt-4.1" pill and marks (one pass, two fails) give way to a gold "opus 5.5" pill, and the fails pop into passes one after another. 8-second loop.
- **Compare:** six lines, two of them Change Pink, growing and shrinking.
- **Between boxes:** a Logo Pale line with two Action Violet dots travelling along it.

### Services
"Services we provide": three tabs (On your laptop, In CI, In production) over one Wash panel each. The tab bar is a Wash pill holding three text tabs with icons; the selected one is white with a Hairline border. Arrow keys, Home and End move between tabs.
- **Panel:** an h3, one Muted Ink paragraph, and a tag: "Free and open source" (white) or "Early access" (Action Violet, white text), since the hosted services are not built yet.
- **Diagram:** white nodes joined by Logo Pale lines. The part Irimi would host sits in a dashed Field Lavender box on Deep Wash, labelled "Hosted by Irimi" with the mark.
- **Laptop:** Production → Recordings (hosted) → Your branch (gpt-4.1 struck out, opus 5.5 in Gold) → What changed (diff lines, two in Change Pink).
- **CI:** pull request #142 → 50 recent requests as a 10 by 5 grid, two cells Change Pink (hosted) → Irimi check: 48 unchanged, 2 changed, needs your review.
- **Production:** Production's three requests → Staging (hosted), one request marked changed, two matching → an alert.
- **Motion:** plays once, when the panels first come into view, and again on each tab switch: a violet dot crosses each link in turn, the grid wipes in, the diff lines grow, and the pink marks pulse once. With reduced motion nothing moves.

### Launch video
The launch video in a Wash frame with a Hairline border, 20px radius (14px below 1024px) and a soft violet shadow, with no heading or caption. The poster is the frame where Irimi finds the problem. A round Action Violet play button sits in the middle (Pressed Violet and slightly larger on hover); clicking it plays the video with sound and hands over to the browser's own controls. It never autoplays or loops. Without JavaScript the browser's controls show from the start.

### Get started
The Wash band. "Get started", a Muted Ink line, then the prompt in a white box at most 640px wide with a Hairline border: Fira Code text and a Copy text button (icon and label in Action Violet, "Copied" for 2 seconds). Below it, the `pip install irimi` chip and a link to the setup guide. At the bottom, three white step circles joined by dotted lines; a violet dot travels from the first to the second, pauses, then to the third, and each circle turns violet and pulses once as it arrives.

### Closing section
Full-width Action Violet. "Stay up to date", one line in pale lavender, the waitlist form in white, and an email link. Drifting square dots fill the right side, two of them Change Pink.

### Footer
On the same violet, under a faint white rule: the wordmark at 20px with the mark in white and Logo Pale, then GitHub and the licence in pale lavender.

### Braid
The signature. Two strands of small square dots twist around each other and drift slowly along their length: the run strand in Field Lavender, the shadow strand in Shadow Lavender. Both fade in and out at their ends, easing all the way to invisible: over the first and last quarter in the column (which starts and ends at the frame's top and bottom edges, so nothing is cut off) and the first and last tenth in the band. About 60% along, the shadow strand blends to Change Pink and back. The pink stretch sits at an ordinary trough of the twist, in line with the other troughs; it does not swing further out.

A cursor lens enlarges and brightens dots within 140px of the pointer, easing in and out. Touch does not trigger it. The braid stops drawing off screen, and with reduced motion it draws one still frame that the lens can still light.

## Do's and Don'ts

### Do:
- **Do** keep the hero white, with lavender text and the braid as its only picture.
- **Do** keep the form to one underline, a field and a text button with an arrow.
- **Do** keep the braid's pink stretch in line with the other troughs.
- **Do** write "Irimi" in running text and lowercase "irimi" only in the wordmark.

### Don't:
- **Don't** use Change Pink on text, buttons, links or the logo, or for anything that did not change.
- **Don't** use black.
- **Don't** add a background grid or texture, or a gradient other than the white-to-lavender fade into Get started.
- **Don't** add a filled or boxed button to the form.
- **Don't** add eyebrows, captions, legends or scattered extra text.
- **Don't** imitate a terminal or command output.
- **Don't** colour the logo in anything but white and lavender.
