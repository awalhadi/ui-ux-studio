# 23. Production visual workflow — substantial new design or redesign

Use this workflow when the owner asks for a premium/modern visual identity, an
important first view or improvement after rejecting a design. For a small fix, use
only relevant steps. A premium result is deliberate, original, appropriate and
visually compelling at actual device size; it is not a universal theme, a collection
of effects, a design-system checklist or an excuse to remove useful content.

## 1. Establish the visual contract before implementation

- Record product, audience, environment, dominant job, associated information and
  action, key secondary choices, essential states, locale/script, and pinned
  identity. Inspect existing UI on the intended device; identify the actual
  defects rather than saying only "dated". Capture the unmodified baseline when
  available. Separate user feedback, observations and hypothesis.
- Classify intent: repeated operations favour rapid scanning, stable controls and
  concise context; learning favours a legible question, calm answer choices and
  immediate progress/feedback; marketing favours a memorable promise and credible
  evidence; high-stakes or dense data favours accurate co-visible facts and
  unambiguous decisions. Mixed products can need different compositions.
- Freeze real copy, data, asset bytes, supported actions, initial state, viewport
  and render conditions for a visual-only comparison. If commissioned new media
  or content is part of the scope, report that separately from layout-only tests.
- Research two or three relevant, current products or editorial art directions
  where access permits. Identify concrete transferable principles (type scale,
  density, image crop, control organization, hierarchy), not screenshots to copy.
  Make an original composition and respect licensing and established system rules.
  Disclose if research or real assets are unavailable.

## 2. Explore genuinely different first views

For a premium redesign or a rejected previous attempt, work from the last
owner-preferred baseline. Pin an actual visible relationship such as a subject
in its landscape beside the greeting, a strong typographic silhouette, or a
product illustration at meaningful scale. Capture where the subject, headline
and primary action sit at each size. If those relationships change, explain why.

Try three directions at equal fidelity, where the brief permits exploration.

1. Preserve the central relationship and repair its weakest detail. For example,
   keep a landscape edge to edge and move the task onto a light curved surface.
2. Give the same subject a new visual emphasis. Change foreground/background,
   negative space and focal contrast. Recheck that secondary controls still read.
3. Change the composition or narrative. For example, reframe a portrait beside
   the title, or put an illustration between the headline and its supporting copy.
   Test whether the new path remains understandable and keeps the action reachable.

These are starting points. Avoid copying the examples into unrelated products.
On a constrained system explore order, grouping or states inside its rules.
For ordinary open briefs the two sketches in 14 suffice. Keep the same rendering
budget across trial arms. Render the studies, inspect them with the original and
show a contact sheet or equivalent comparison when visual choice matters.
Do this before a full redesign rollout. In a benchmark, submit exactly one
preselected result per arm. Never select a winner after viewing judge scores.

Use identical real content and asset candidates. Sketch at phone and desktop
sizes as appropriate, not merely two palettes: vary the priority, geometry,
content grouping, contrast and composition. Decide what the eye sees first,
second and third. Identify a product-specific focal point/signature that remains
recognisable without the logo. Consider the most frequent task, distinctive brand
detail and reading load. Choose the stronger direction based on the brief, record
the trade-off, then implement. A known pinned direction can skip the pitch.

Define a compact visual system:
- Type: display/headline/section/body/control/meta roles, a coherent scale, optical
  weight and spacing for the loaded scripts, tabular figures only where useful.
  Inspect real labels and longest content, not lorem ipsum or English placeholders.
- Composition: intentional alignment axes, consistent gutters, readable line
  length, proportion, rhythm and responsive density. Use asymmetry or editorial
  treatment only when it strengthens the hierarchy. Cards should group related
  information, not surround every line. Make primary controls visibly purposeful.
- Colour and material: coherent neutrals, characterful accent used in appropriate
  area and independently tested semantic states. Depth and texture should clarify
  planes or create a deliberate atmosphere. Avoid generic gradients, repeated
  ornament, fake glass, gratuitous 3D, cartoony illustration and excessive pill
  containers by default. Excellent flat or complex expressive design can both pass.
- State continuity: loading/empty/error/success, pressed/selected/focus, disabled,
  offline where applicable, and dark mode if supported. A visual system must adapt
  rather than just make the default screenshot attractive.

## 3. Art direct assets instead of drawing filler

Ask what imagery demonstrates: a real product/material, location, subject, mood or
brand story. Where relevant, prefer sufficiently detailed original/user-approved,
licensed photography, professionally commissioned illustration or generated
visuals suitable for the product. Specify subject, angle, composition, lighting,
texture, palette, background and text-safe crop; request or source assets accordingly.
Inspect actual pixels at intended displayed sizes and both responsive crops:
legibility, fidelity to subject, resolution, focus, asset-to-asset consistency,
image/foreground contrast, and distracting details. Reject blurry, generic,
incorrect, mismatched, overly simplistic or obviously placeholder artwork. Do not
call low-detail hand-drawn SVG subject approximations premium artwork. SVG is
excellent for purposeful icons, diagrams, technical plans or intentional original
vector art; do not ban the format itself. Image-free compositions also qualify.

Use only assets whose use is permitted; record origin, creator/source, rights,
role, alt text and approval. Label generated imagery as conceptual when its
authenticity matters. No invented product features, evidence or fabricated
photography claims. Support responsive crop, reserved dimensions, fallback, and
appropriate compression. If adequate artwork is not available, simplify the
composition honestly or request the material; do not present filler as finished.

## 4. Bangla-first is a distinct design task

Follow 09 and 16. Use a properly licensed, actually loaded Bangla typeface with
coherent Latin and digit companions when needed. Check real shaped glyphs, vowel
marks, conjuncts, punctuation, Bangla numeral policy, prices and dates. Allow
script-specific line-height and optical sizing; never apply Latin uppercase or
letter-spacing recipes indiscriminately. Align text visually, allow multi-line
labels without clipping, and test realistic Bangla headings/body, buttons and
long options. At 320/360/375/390 CSS px as supported, inspect the longest
specimen; check 200% scaling/reflow and assistive labels as appropriate. Confirm
the actual font (loading and screenshot), not just CSS. Do not claim native
language validation without a fluent reader or claim device verification from
desktop emulation. If density and type comfort conflict, redesign the grouping
and allow natural scrolling, not tiny text or hidden facts.

## 5. Real render, critique, refine, retest

Implement with the actual project's stack and token/component system. Run the
UI; inspect settled screenshots at intended sizes, including the compact width
and wide layout where supported. Check actual assets, visual focus, reading
order, whitespace, alignment, crops, boundaries, label comfort, and primary
task visibility. Compare baseline and candidate at matched viewport and state.
Measure useful evidence (e.g., primary action position, content visible before
scroll, overflow, touch target dimensions); numbers are not aesthetic scores.
Review the highest-impact observable shortcoming, revise at least once on a
substantial redesign, then recapture the affected views. If rendering is
available, do not stop at code or imagined screenshots. Fix new regressions
before delivery; if a user rejects the look, explore a genuinely different
composition, not just colours or effects.

Exercise real flows, changed state, keyboard/focus, touch comfort, contrast on
actual surfaces, 200% scaling, reduced motion, supported themes and applicable
loading/empty/error/offline cases. Check responsive overflow, fixed bars and
safe areas, image/JS cost on target hardware where possible. Do not invent
backends, interactions or results. Use 19 for gate specifics.

## 6. Review gate: visible quality AND task quality

First look at the screens without metrics or version labels. Which would you
keep for its appearance? What specific detail earned that preference? Is any
recognisable strength of either version lost in the other? Inspect again after
using the primary task. Record comparative visual preference, task evidence and
scope limitations separately. If unavailable, mark external judgement pending.
Keep the baseline eligible. When results conflict, preserve the preferred look
and test the useful functional change in isolation. Never infer a user vote.

For each substantial design, check task/context co-visibility, composition,
typography/localisation, art direction/identity, craft, responsive continuity.
Name visible evidence for each weakness and strength. Clean but generic,
uninspiring or template-like design is not sufficient for a premium brief.
Do not conflate measured compactness, lint, accessibility or perfect contrast
with aesthetic success, nor aesthetic approval with usability. A failed task,
truth, accessibility or pinned constraint blocks an otherwise attractive result.
Keep quantitative observations, human preference, model judgement and unmet
checks separate. Obtain owner feedback and independent reviews before claiming
superiority. Deliver actual artifacts/screens and known limitations. Do not
claim a release win, accessibility compliance or production readiness merely
because an HTML demo rendered.

## Research basis and further reading

Transfer principles, do not reproduce another product's artwork or interface.
- Tuch et al., visual complexity and first impressions in two website studies
  https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/
  (motivation to review first impressions separately, no universal timing rule).
- Duolingo design team, https://blog.duolingo.com/shape-language-duolingos-art-style/
  (illustration and controls can share a distinctive shape vocabulary).
- Nielsen Norman Group, Visual Hierarchy in UX: https://www.nngroup.com/articles/visual-hierarchy-ux/
  (scale, placement and contrast to communicate priorities).
- Nielsen Norman Group, Aesthetic-Usability Effect: https://www.nngroup.com/articles/aesthetic-usability-effect/
  (test practical usability independently of perceived attractiveness).
- Apple HIG, Layout: https://developer.apple.com/design/human-interface-guidelines/layout
  and Typography: https://developer.apple.com/design/human-interface-guidelines/typography
  (adapt to context; support text scaling).
- Material Design 3, Typography: https://m3.material.io/styles/typography/overview
  (functional roles; not mandatory type metrics).
- W3C Bengali Layout Requirements: https://www.w3.org/TR/beng-lreq/
  (script-specific layout guidance; note evolving document status).
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
  (normative web accessibility requirements; platform guidance can go beyond minima).
- web.dev, Responsive images: https://web.dev/learn/design/responsive-images
  (appropriate resolution, art direction and crop).
