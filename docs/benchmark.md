# Benchmark

Two measurements, run on 2026-11-21. Both can be re-run with the files in `evals/trigger/`.

## 1. Does the agent load the skill when it should? (trigger accuracy)

**Method.** A small Next.js + Tailwind demo project with `ui-ux-studio` installed as a project skill
(`.claude/skills/ui-ux-studio`). Each of 20 prompts was sent once with `claude -p` (max 3 turns),
and the runner recorded which skill the agent loaded. 10 prompts should load the skill (design,
motion, tokens, accessibility review, copy, RTL, type); 10 are near misses that should not (unit
tests, SQL, matplotlib charts, CI, SVG conversion, a Bauhaus blog post, a backend bug, a pitch deck,
a rename, a CSS question). A competing general design skill (`product-ui-ux`) was also installed
at user level, as in a real setup with older skills.

| Version of the description | Recall (should load) | False positives | Lost to competing skill |
|---|---|---|---|
| v1 (first SEO description) | 7 / 10 | 0 / 10 | 0 |
| v2 (adds "reviewing UI code for accessibility", "font pairing", "error messages and empty states") | **8 / 10** | **0 / 10** | 1 |

Remaining misses in v2: a landing-page hero prompt went to the competing skill (it disappears once
the old skill is uninstalled), and "rewrite our error messages" was answered without any skill
(the agent judged it simple).

**Limits.** One run per prompt, one model, one demo project: treat ±1 as noise. Run
`python3 evals/trigger/run_trigger_bench.py <project> evals/trigger/trigger-eval.json out.json`
with more runs before quoting it as a rate.

An earlier attempt with skill-creator's `run_eval.py` scored 0/10. That was a harness artefact:
in an empty folder the agent explored files with Bash first and the 45 s timeout ended each run
before any skill call. The demo-project runner above avoids that.

## 2. Can people and agents find it? (marketplace search)

**Method.** `npx skills find "<query>"` (the command the `find-skills` skill tells agents to run)
for 14 queries an agent would form for this skill's use cases. Top result shown.

| Query | Top result today | Installs |
|---|---|---|
| ui ux | nextlevelbuilder/ui-ux-pro-max-skill@ui-ux-pro-max | 463.5K |
| ui design | vercel-labs/agent-skills@web-design-guidelines | 887.6K |
| ux design | github/awesome-copilot@penpot-uiux-design | 13K |
| design system | arvindrk/extract-design-system@extract-design-system | 131.9K |
| design tokens | julianoczkowski/designer-skills@design-tokens | 6.3K |
| animation | heygen-com/hyperframes@hyperframes-animation | 1M |
| motion | remotion-dev/skills@remotion-create | 390.9K |
| ui animation | mblode/agent-skills@ui-animation | 11.2K |
| micro interactions | wondelai/skills@microinteractions | 7.6K |
| frontend design | anthropics/skills@frontend-design | 1.1M |
| accessibility | addyosmani/web-quality-skills@accessibility | 72.7K |
| wcag | wshobson/agents@wcag-audit-patterns | 13.3K |
| dark mode | owl-listener/designer-skills@dark-mode-design | 2.9K |
| studio | remotion-dev/skills@remotion-studio | 352.5K |

**What the results show.**
- In all 14 queries the top results contain the query words in the **skill name**. Search weighs
  the name most, then installs.
- Descriptions are searched too: "gsap presets" and "font pairings", words that appear only in
  ui-ux-pro-max's description, return it first.
- Re-packaged copies count as separate entries: "ui ux" returns 9 entries named `ui-ux-pro-max`
  from different collections, so being included in curated collections multiplies visibility.
- Authors with several focused skills in one repo (for example 4 animation skills from one
  author in the top 5 for "animation") occupy several result slots.
- The `find-skills` skill tells agents to prefer skills with **1K+ installs**, to be cautious under
  **100**, and to check that the source repo has **100+ stars**. A new skill will not be
  recommended automatically until it crosses those thresholds.

## Visual quality

The procedure below describes the 2.0 development comparisons. For future runs, the
proposed controlled protocol is in [Visual protocol](../evals/visual-protocol.md):
shared fixtures and artwork, an input hash lock, explicit evidence-based weighted
rubric, blind review, approved artwork provenance and premium-quality floors. Keep earlier observations separate; no new
candidate scores or release improvement have been established by adding the
protocol. Use the current preparation and capture filenames for new runs.
A separate real-product visual pilot is described in [Product pilot protocol](../evals/product-pilot-protocol.md).
Manual layout refinements on existing products are diagnostic examples.
Record first-look preference independently of weighted scores. A material visual
regression blocks acceptance, even when the action is higher on the screen.

### Historical 2.0 procedure

The eight briefs in the then-current `evals/visual.json` were intended to be run
against the original and revised skills in separate clean sessions. Keep the model, prompts, asset constraints, tool access, time
budget and viewport conditions comparable. Record revisions and any differences.
Give each builder the task and briefs only. Use the followups separately to check how
one change in audience or positioning affects composition while preserving pinned choices.

1. Exercise the interaction, keyboard focus, rapid input and reduced motion. Check
   375, 768, 1024 and 1440 CSS pixels, text scaling, font shaping and contrast. Log
   failures separately. Save settled PNGs at 375×850 and 1440×850 as
   `<id>-<width>.png` in each version's directory.
2. Run `node evals/blind.mjs baseline-dir candidate-dir fresh-output-dir` from the
   skill root. Keep the key private. Give a reviewer only the briefs and the
   `review/` copies. A/B order is random per brief and stable across widths.
3. Record A, B or tie and concrete evidence for each pair before opening
   `candidate.json`. Judge task clarity, identity, legibility, composition, media
   and responsive hierarchy. Inspect the set for repeated patterns without a
   task-based reason. Evaluate pacing and interruption in playback separately.
4. Target at least six candidate wins out of eight, counting ties as no win.
   Any critical regression in access or task completion blocks acceptance. Record
   untested risks and resolve observed failures before a fresh run. Keep all runs
   and distinguish model judgement from human feedback and actual usage.

The nine prompts in `evals/evals.json` cover functional behaviour. Evaluate against
the expected outcomes with compatible project fixtures. Record partial checks when
native tooling or a real project is missing. Neither suite measures trigger recall.

### Development runs for 2.0 (historical; not content-controlled)

The baseline used revision `988ddfd`. Separate agents built eight offline HTML
prototypes per version with CSS or SVG assets and illustrative content. A model
reviewed anonymised pairs at 375 and 1440 px. This is a small design exercise.
Different content and implementation choices can affect the result. There was
no participant study, native-device performance measurement or production integration.

- First comparison, four candidate wins (warehouse, transfer, linen, settings).
  The other four exposed weak subject detail, lost schedule context and hidden
  comparisons. We revised the creative and rendered review guidance.
- Second comparison with a fresh builder and reviewer, four candidate wins (event,
  warehouse, transfer, linen), one tie (Bangla learning) and three baseline wins
  (architecture, builds, settings). The six-win target remains unmet. The reviewers
  differed on settings, where the prototypes also offered different channel choices.
  Future comparisons should supply the same records, artwork and feature inventory
  to both builders. Final guidance on preserving comparisons and action visibility
  was added after this run and has not been scored.
- Followups on the first candidate kept event identity while switching to conflict
  resolution for staff, and retained the products while changing the clothing brand
  to focus on construction and repair. Both interactions worked at 320 and 1280 px.
- The nine functional prompts were exercised with design responses and isolated
  fixtures. Twelve Flutter colour pairs passed, Dart analysis passed, and the audit
  found both seeded defects. The transition fixture was checked in Chromium with
  normal and reduced motion. Native platforms, a live Next.js router and integration
  with an existing product were outside this fixture run.
