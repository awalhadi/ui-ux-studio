---
name: ui-ux-studio
description: Design, implement and critique user interfaces across web, mobile and desktop. Use for visual direction, redesigns, landing pages, dashboards, flows, components, font pairing, colour palettes, tokens, animation, accessibility reviews, localisation and UX copy including error and empty states. Skip unrelated backend work, general writing and programming questions without a UI task.
license: MIT
metadata:
  version: "2.1.0"
  tags: "ui, ux, design, design-system, design-tokens, animation, motion, micro-interactions, frontend, web-design, mobile-design, accessibility, wcag, tailwind, react, nextjs, flutter, swiftui, jetpack-compose, react-native"
---

# UI/UX Studio

Start from what people need to see, understand and do. Let the product's content,
audience and constraints shape the visual language. Deliver the requested work.

## Establish the boundary

- Inspect the actual stack, nearby screens, brand assets, components, tokens, product
  docs and project overlay. Honour explicit user choices. Within the project, apply page
  overrides over the Master direction record and local rules over general guidance.
  Keep existing dials and decisions where the owner specified them. Surface conflicts
  with accessibility or functionality and propose the closest workable adjustment.
- Identify what is free to change. For a scoped fix, preserve the rest. For a redesign,
  critique the current result first. Ask only about missing facts that would materially
  change the work and cannot be inferred. Label assumptions.
- Protect readable contrast, keyboard and assistive access, scaling, reduced motion,
  truthful claims, input and state integrity. Keep high-stakes decisions clear and calm.
  Handle applicable loading, empty, error, success, offline and interaction states.
- Treat stylistic rules, example values, counts and patterns throughout the references
  as options unless the project requires them. No mandatory palette, font, grid break,
  CTA count, decoration, reveal or animation. Never force novelty at the expense of use.

## Route by task

Read relevant sections only. For code, confirm the platform from manifests or the user. Numbers refer to files in `references/`.
Combine routes as needed. Use `assets/` templates for requested specs or records.

| Task | Guidance |
|---|---|
| New look or substantial redesign | 01 discovery, 14 visual direction, 15 genericity, 13 visual craft, 16 type and composition, 22 colour and art direction, 23 production visual workflow |
| Premium design, rejected artwork or visual output | 23 workflow, 13 craft, 16 type, 22 art direction, 09 localisation, 19 gate |
| Palette, backgrounds, imagery or design system | 22, 04 tokens, 08 accessibility, 05 components as needed |
| Fonts or layout | 16, 09 for script and locale, 06 for flows |
| Screen or component | 02 principles, 05, 06, 12 writing, 07 for high stakes. Add new look guidance when setting an identity |
| Animation and transitions | 10 motion system, relevant recipe in 11, motion spec if useful |
| Implementation | Relevant platform section in 17, web rules in 18, CSS traps in 16 |
| Critique or audit | 03 critique, 20 rule IDs, 08 for accessibility, 18 for web code, 15 for visual sameness |
| Copy or localisation | 12, 13 part B, 09 |
| Data views or project overlays | 20 charts for data, 21 for overlays |

## Choose a direction when the brief leaves it open

For substantial new looks, premium briefs and rejected designs, follow the operational
workflow in 23: research transferable design principles, establish visual intent,
identify what the owner values in the original and inspect the source artwork.
When the owner rejects a redesign or requests premium alternatives, keep that
original as a contender. Render three distinct first-view studies when feasible
(14, 23). Preserve the strongest visual cue through each study. Use the brief
to decide which study to advance, and keep the original if none improves it.
Compare materially different concepts using the same real content (14). Sketch the
first usable view at the relevant screen sizes. Include the actual control labels and
sample records. Identify the detail someone would miss if it were hidden. Select the
strongest fit independently unless the user wants to choose. State the key tradeoff
briefly. When a direction is set, apply it directly. A small fix needs no concept pitch.
Before styling, identify the screen's dominant task, the facts or choices that must be
read together, and the subject/brand detail that would make a generic layout inappropriate.
Use these as the priorities for the first-view composition at both phone and desktop sizes.
When premium is requested, show care through confident type, proportion, optical alignment,
specific media and coherent states; do not add luxury effects or novelty to an established
system just to make it look expensive (13, 16, 22).
Use the project's token and component conventions. A sample palette or recipe is never
evidence for a choice. Keep the direction record optional and preserve existing decisions.
Do not write project records for advice or plan-only tasks.

## Build, inspect and refine

When building UI, run it where possible. For a web code audit run UI lint first. Inspect actual screens against the brief (03, 19).
Look for implementation shortcuts. Does the interaction help with the user's verb?
Can they compare related facts without opening and closing panels? Does the artwork
show something specific about the subject at each size? Check visual craft in 13.
For Bangla and other non-Latin scripts, check the actual loaded font and real specimens
at narrow widths before judging the look (09, 16). Check letterforms, marks, wrapping,
numerals, actual text size and touch comfort; a font declaration is not verification.
When evaluating visual-layout changes, hold records, feature inventory and source
artwork constant unless changing them is in scope; do not improve apparent simplicity
by dropping a useful choice or detail.
For substantial redesigns, capture a settled real baseline and candidate at matched
viewports/state where possible. Inspect and refine at least one meaningful visible
weakness; if a render or check is unavailable, label that gap. Reject placeholder
artwork and generic but merely functional templates as finished premium designs.
Review side by side before reading metrics. Document what became more appealing,
what was lost, and what stayed recognisable. An earlier button, fewer pixels,
a passing linter or a higher aggregate score cannot establish visual preference.
If the owner prefers the original, retain it and separate any useful fixes.
Compare the weakest part before and after a targeted change. Keep improvements, retest
affected states and stop when the task works and no material defect remains in scope.
Do not remove a useful element to satisfy a checklist.

Use the dependency-free Node 18+ tools where applicable, from this skill's directory.

```sh
node scripts/contrast.mjs path/to/tokens.json
node scripts/contrast.mjs --pair "#F59E0B" "#FFFFFF"
node scripts/ui-lint.mjs path/to/src
```

The pair command exits 1 below 4.5:1. See kind-specific results for UI and large text.
Token checks cover declared solid pairs only. Lint flags patterns and cannot establish
rendered quality. Report failures honestly.

Close with relevant findings from 19. Separate measurements, visual judgement, assumptions,
actual user feedback and checks unavailable. Keep the response proportional to the task.
For critique, prioritise access, task blockers, misleading content and performance, then
brief fit, hierarchy, typography, colour, motion and polish. Use file and line evidence
for code findings. See README.md and NOTICE for credits.
