# 03. Critique method: Proposal → Problem → Change

World-class design teams do not just add ideas. They test every idea against evidence and keep
the intent while fixing the flaw. Use this table for any design direction, brief, moodboard,
competitor copy or stakeholder request.

| Proposal | Problem (with evidence) | Change |
|---|---|---|
| What was asked or shown | Why it fails: measured, cited or reasoned | What to do instead, keeping the intent |

**Rules for a good row**
- The problem has evidence: a measured contrast ratio, a platform guideline, a gesture conflict,
  a byte budget, a legal or policy rule, a research finding, or a clear logical consequence.
- The change keeps what the requester actually wanted (urgency, delight, brand feel) and removes
  the harm.
- "It looks dated" or "I don't like it" is not a problem. Find the functional reason or drop the row.

## Common traps to check every time

These are the issues most often found in real reviews. Each line is a possible table row.

**Colour and contrast**
- Low contrast on actual backgrounds, including layered media, focus, errors and
  text over controls. Measure the pair before changing a brand colour (22).
- Group boundaries that disappear on the target display. Check whether alignment
  or space already communicates the relationship before adding edges.
- Brand and status confused because hue is the only signal.

**Theme**
- Dark mode forced on at a set time. It overrides the user's choice. Follow the system and offer
  an optional schedule.
- Health claims for dark mode or "blue light" without evidence.

**Typography**
- Font changes with no perceptible hierarchy benefit, missing glyphs or disruptive reflow.
- `tabular-nums` assumed to work for non-Latin digits. Many scripts' fonts have no tabular
  figures. Put each timer or score digit in a fixed-width box and test it.
- Captions below 12 px.

**Interaction**
- Swipe navigation in high-stakes flows: accidental swipes and conflicts with Android's back
  gesture. Allow swipe only in low-stakes browsing; use buttons in exams and payments.
- "Double-tap to confirm" or short undo windows for important answers. They add errors and stress.
- Space bar as "next" on the web. It conflicts with scrolling and screen readers. Use number keys
  and arrows instead.
- Haptics that "punish" (double buzz on wrong). Use a light tap for success and a soft single tick
  for an error, only where appropriate, and follow the system setting.
- Spinners for loading content instead of skeletons.

**Truthfulness**
- Invented counts ("4,892 people taking this now"), invented urgency, unvalidated percentages
  ("92% chance"), "Safe zone" or "pass chance" labels without a validated model.
- "Verified by experts" on content that was only sampled or AI-generated.
- "Offline protected" when only some content is cached.
- Share cards with real names or phone numbers by default. Use an alias by default.

**Genericity and identity** (see `15-generic-tells.md`)
- The same hierarchy applied to unrelated tasks with no justification.
- Visual cues that imply a sequence or action where none exists.
- Effects or competing focal points that obscure content or delay use.
- Placeholder copy that could belong to any product.

**Layout and CSS**
- A section wrapper class named after its content type, sharing rules with the list inside.
- Two owners for the space between sections (doubled or cancelled margins).
- Clipping, one-word lines or sideways scroll at 375 px.

**Feature fit**
- Tools that break the simulation, such as a calculator in an exam whose real rules do not allow
  one. Make such tools a per-context setting.

## Writing up a critique

1. One-line verdict: what is strong and what blocks quality.
2. The table, ordered by the priority list in SKILL.md: accessibility, touch, truthfulness and
   performance first, then fit to subject, layout, type and colour, motion, forms, navigation,
   charts. Tag rows with rule IDs from `20-rule-quick-reference.md` where one applies.
3. The three changes with the biggest effect.
4. What you could not check (for example "not tested with a screen reader").

## Critique from screenshots, not from the source

Use the rendered UI to verify what the source suggests:

1. Capture the main task at narrow and wide target sizes, near layout changes and
   in supported themes. Wait for fonts and media. Also inspect fallback and failure states.
2. Compare first-glance attention with what the brief needs. Inspect hierarchy at a
   thumbnail, then type, crop, contrast and alignment at actual size. Try grayscale.
3. Use the interface. Exercise long content, zoom, focus, common errors, rapid reversals
   and reduced motion. Watch normal playback and slow down suspect transitions.
4. Name the most consequential mismatch and its visible effect. Change the cause,
   recapture with identical content and dimensions and compare. Retain a change only
   when it improves the task or identity without a regression elsewhere. Repeat for
   remaining material issues. Report anything blocked instead of guessing.

Say in the report which captures were taken and which were not possible.
