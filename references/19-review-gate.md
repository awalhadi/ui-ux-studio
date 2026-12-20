# 19. Review gate and usability testing

## Pre-delivery checklist

Use the relevant checks for the changed behaviour. Record pass, fail or not checked
with evidence. Mark inapplicable items separately when a full report is requested.
For plans, list verification still needed. For a build, compare the rendered result
using 03 before reporting. Separate measurements, visual judgement and user research.

```
PROCESS
[ ] Project design source, overlay skill and direction record read first; no competing system added
[ ] Direction plan written; genericity test run; changes noted (looks only)
[ ] Screenshots reviewed: target widths, supported themes, reduced motion
[ ] Animations played at full speed and in slow motion
[ ] scripts/contrast.mjs and (web) scripts/ui-lint.mjs run; output attached
[ ] Relevant fixes compared against the prior render
[ ] Approved direction record respected

DIRECTION
[ ] First impression and reading order fit the task and identity
[ ] Conventions support the task and details fit this product (15)
[ ] Structure is information: numbering only for sequences; every label and border means something
[ ] Real content for this subject (no lorem ipsum, no generic filler)
[ ] Human-touch check (13, part C) passed

VISUAL
[ ] Project token conventions followed and lint findings reviewed
[ ] Actual typefaces, fallback, line breaks and script shaping checked
[ ] Background and image crops preserve the subject and text at every size (22)
[ ] One SVG icon set, one stroke width and style per level; no emoji as icons
[ ] Official brand and logo assets used with correct proportions and clear space
[ ] Brand and status remain distinguishable
[ ] One elevation scale; shadows and blur used for meaning, not decoration

INTERACTION
[ ] Action hierarchy fits the task and labels describe outcomes
[ ] First glance reveals the context and relevant options
[ ] All states: default, hover/pressed, focus, disabled, loading, empty, error, offline, limit
[ ] Pressed or hover feedback within 100 ms; not colour alone; no layout shift on press
[ ] Touch targets >= 48 dp / 44 pt / 44 px, with at least 8 px between targets
[ ] No conflicting gestures in one region; every gesture has a button and keyboard path

MOTION
[ ] Each animation has a clear interaction or expressive purpose
[ ] Durations and easing come from motion tokens; timing fits distance and repetition
[ ] Frame pacing checked, no unintended transitions
[ ] Interruptible; never blocks input; correct final state after rapid repeats
[ ] Movement supports attention and continuity
[ ] Reduced motion: fades or no motion; loops, parallax, shimmer and autoplay stop
[ ] Frame budget checked on target hardware; off-screen animations paused

THEME
[ ] Theme follows the system
[ ] Dark mode contrast measured on its own (never assumed from light)
[ ] Borders, dividers and every interaction state visible in supported themes
[ ] Scrims and modals measured against the real background in supported themes

LAYOUT
[ ] Every width the product supports checked: phones at 375 px and landscape; 768 / 1024 / 1440 px
    for web and tablet; mark the rest n/a with the reason
[ ] No unintended horizontal page scroll; text, chips and badges reflow without clipping
[ ] Safe areas respected (notch, home indicator, system bars); fixed bars do not hide content
[ ] Gutters adapt by width and orientation; long text keeps a readable measure on large screens
[ ] Zoom not disabled; font scaling to 200% with no clipping or overlap

ACCESSIBILITY
[ ] Contrast measured: text >= 4.5:1, qualifying large text and essential UI >= 3:1, supported themes (tool output attached)
[ ] Never colour alone: icon/shape + word on every status
[ ] Screen reader: labels, roles, state changes and results announced; order matches the visual order
[ ] Decorative icons beside visible text hidden from assistive tech
[ ] Keyboard (web): full task completes; focus visible and not obscured; dialogs trap and return focus
[ ] Failed forms keep input and inline errors; several errors focus a linked summary
[ ] Sign-in allows password managers and paste
[ ] Auto-rotating content can be paused and stops on focus and reduced motion

COPY
[ ] Actions keep one name through the flow; buttons say what happens
[ ] Errors state what happened, what is safe and what to do; no apology, no vagueness
[ ] No hype verbs or invented specifics (13, part B)

TRUTH
[ ] Every number bound to data; hidden-below thresholds applied
[ ] Copy passes the banned-claims list (12); no invented urgency
[ ] Saved / offline / verified marks shown only when true

PERFORMANCE
[ ] Page or frame budget met on the low-end device
[ ] Images sized (no layout shift); heavy parts and animation libraries lazy-loaded
[ ] Localised rendering checked (scripts, numerals, one numeral system, RTL mirroring)
```

## Evidence before a visual-quality claim

For new looks and substantial redesigns, review settled narrow and wide screenshots
side by side at actual size, and inspect the task's changed state. For a visual-only
comparison keep copy, records, feature inventory, viewport and source artwork fixed;
record intentional content or asset changes separately when they are in scope.
Record the exact view/state, observable defect, targeted change and recapture. Verify
one or two highest-impact problems before claiming an improvement; stop once the
scope is met rather than endlessly decorating. Check the first-view action, critical
co-visible comparisons and media detail, then optical composition and typography.
Before measuring layout, compare which screen you would keep for its appearance
and identify any lost visual strength. Record owner preference separately. Retain
the owner-preferred version when a redesign loses that comparison.
A premium claim requires specific visible craftsmanship, not checklist totals.
Apply the workflow in 23: judge art direction and product identity independently
from functional cleanliness. Record at least one rendered critique/refinement for
a substantial redesign. Human preference and independent skill A/B are distinct
from a manual implementation comparison.
For Bangla, capture the longest question/option and conjuncts in the actual loaded
font; review 320/375 px where supported and text scaling. Note whether a fluent reader
and real device checked them. Treat a task, truth, accessibility or pinned-design
failure as a blocker regardless of artistic score. Distinguish evidence unavailable
from pass. For controlled skill development see the separate visual benchmark protocol
in the source repository at `evals/visual-protocol.md`.

## Usability testing protocol

Example protocol for research when available. Choose sample and targets for the project.

- **Participants:** at least 8 target users per round, on the realistic low-end device, including
  the hardest context (for example late at night in dark mode).
- **Methods**
  - *3-second test:* show the screen for 3 seconds, hide it, ask "where do you stand, what would
    you do next?"
  - *First-click test:* "You want to do X. Where do you tap?" Target: at least 80% correct within 3 seconds.
  - *Task success:* the main journeys end to end (for example take an exam, review mistakes, pay).
    Record success, time and errors.
  - *Trust interview:* show badges, paywalls and claims. Ask "what does this mean?" and "do you
    believe it?" Misreadings are bugs.
- **Record** results and decisions for each round. Fix every issue that blocks a task before release.

## Reporting a design deliverable

End with:
1. What was designed (files, screens, tokens).
2. What was measured (contrast output, budgets, screenshots) and what was judged by eye.
   Say which advice came from this skill's general defaults rather than the project's sources.
3. Relevant findings, fixes, retests and remaining gaps.
4. Open questions for the product owner.
