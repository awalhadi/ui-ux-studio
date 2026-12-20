# 16. Typography and layout craft

Typography carries the personality of the page. Layout decides what is read first. Both are
choices, not settings.

## Test type with real specimens

Set the same headline, paragraph, smallest useful label, price or time and longest
localised control in each plausible face. Include the existing family and fallback.
Judge at actual display size, on the target surface, with the requested scripts (09).

- Compare personality through letterforms, rhythm, stroke contrast and width. Check
  x-height, open counters, apertures and confusable characters at reading sizes.
  Equal CSS sizes can look very different. Match optical size before comparing fit.
- Give families and weights clear jobs. Add a face only if it contributes useful
  distinction, coverage or readability. Verify licensing, files, actual loaded faces,
  supported weights and variable axes. Inspect rendered fonts, including per-glyph
  fallback. A CSS family declaration alone proves little.
- Start with the longest reading task. Build a hierarchy using size, weight, space,
  colour and alignment. A modular ratio is optional. Adjust line length and leading
  together. Inspect actual wrapping, isolated words, clipping and baseline alignment.
  Check Bengali conjuncts, marks, Latin runs and currency together where applicable.
  Avoid tracking that disrupts joining. Use aligned figures for changing data.
- Load only the resources used. Compare before and after web font loading and with
  the font blocked. Tune fallback metrics if lines jump. Test zoom and user font scaling.

## Build composition from relationships

Map each content group to the question it answers. Mark what needs comparison,
sequence, close inspection or uninterrupted reading. Lay out those relationships
first. Pick alignment anchors and gutters from the actual content. Check that spacing
within groups reads tighter than spacing between them. Use surfaces, rules or negative
space where they clarify ownership. A regular grid can be the strongest solution.

Trace the eye path through the entire page at thumbnail size and again at reading size.
Compare the visual mass of headlines, imagery, controls and empty space. Correct optical
alignment, accidental tangents, ambiguous gaps and abrupt changes in section rhythm.
Use 22 for art direction. Test short, long, sparse and overflowing states.

For the first usable viewport, write a small information inventory: the task verb,
current selection/context, evidence needed for the decision, comparison axes and
available actions. Map it to a narrow and wide sketch before choosing a shell.
Prioritise co-visible evidence over a decorative hero or an arbitrary number of cards.
For inspect/filter tasks, preserve context when a selection changes; if narrow width
requires a detail panel, keep the selected record and a reliable way back visible.
For independent settings dimensions, favour an explicit labelled association, not
ambiguous switches or a hidden channel. Do not compress critical text just to fit
everything above the fold; make natural continuation and the next action apparent.

Before simplifying, check what information the layout preserves. When a decision
depends on two values, show their relationship explicitly, with units and the
meaning of each value. When settings have multiple independent dimensions, preserve
those choices and their labels as the layout changes. Verify the available options
from the brief or existing product before adding controls. Match the emphasis of an
action to how easy it is to discover, especially beside large imagery.

Resize continuously and place breakpoints where relationships fail. On narrow screens,
preserve task context and critical comparisons, reconsider order and collapse secondary
details before shrinking type. Keep DOM, focus and visual order coherent. Allow local
scroll for intrinsically wide content with a clear affordance. Prevent page overflow.
Check intermediate widths, landscape, wide screens, 200% scaling and safe areas.

## CSS specificity traps

Generated CSS often contains classes that cancel each other out.

- **Do not name a section wrapper after its content type** when the content inside uses the same
  word. A band with class `facts` and a list inside with class `facts` share every rule, so the
  list's `padding: 0` and grid hit the band. Use an attribute for the band
  (`section[data-section="facts"]`) and keep classes for components.
- **Spacing between sections belongs to one owner.** Either the layout (a `gap` or
  `* + *` rule on the parent) or the section, never both. Two owners give doubled or cancelled
  margins that differ by page.
- Keep selectors flat (one class) and avoid mixing element selectors (`section`, `h2`) with
  component classes at the same level. Prefer `:where()` for base styles so components can override
  them without a specificity fight.
- Check the result in the browser's computed styles, not the source, when spacing looks wrong.
