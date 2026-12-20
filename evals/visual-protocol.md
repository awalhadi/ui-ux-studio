# Controlled visual benchmark (proposed protocol)

## Question and comparison

Does the next skill revision produce better first views than the current 2.0 skill,
under otherwise matched conditions? The original 988ddfd comparison is historical;
do not pool those results with this changed protocol. Compare a pinned current main
commit with the proposed patch applied to that same commit. A separate historical
comparison or no-skill control may be informative but is not the primary A/B.

Before generating, record exact baseline/candidate revisions (commit or patch hash),
model/version, tools, prompt, token/time limit, number of attempts, assigned random
seed(s) where available, OS, browser/version, viewport/DPR, theme, font files/system
font inventory, locale and capture timing. Both arms get the same budget and tool
access. Use independent clean sessions, no previous chat or other design skill. The
only treatment difference is the installed skill version. Do not tune based on the
judge or replace a failed run selectively; log timeout/failure and repeat the entire
paired trial if conditions were invalid.

## Prepare

From the skill root (Node 18+), using the same licensed font files and reviewed asset pack for both arms:

```sh
node evals/prepare-visual.mjs prepare /tmp/uiux-r1 /usr/share/fonts/truetype/noto /usr/share/doc/fonts-noto-core/copyright /path/to/approved-art-pack
node evals/prepare-visual.mjs verify /tmp/uiux-r1
```

These Linux font paths are examples, not requirements; provide your own matching
Noto Sans Bengali regular/bold TTFs and their licence if needed. Follow the fixture
README to curate and approve the six media files and provenance before freezing.
No trial should proceed using placeholders. The script creates
eight pairs of identical per-brief input packages and a SHA-256 lock. Make the input directories
read-only to builders. The lock checks input integrity, not actual use in a rendered
page. Review output for fidelity too. Each builder receives only its isolated case
directory, installed assigned skill runtime (SKILL.md, references/, assets/, scripts/),
and identical input/brief.txt and fixture.json. Keep evals/ and docs/ outside the
builder-accessible skill copy so neither arm sees the rubric, previous results,
other arm, or review notes.
The fixture is the source of truth; only incidental functional UI labels may be added.
No additional content, features, claims or replacement artwork. Use supplied images
unchanged (responsive crops/position are allowed). Basic local CSS/icons may differ.
Use the supplied fonts where specified and the same system font environment elsewhere.
Each builder writes index.html next to input/ plus any local CSS/JS. Do not modify inputs.

## Capture

Optionally install Python Playwright plus its Chromium on the evaluation machine;
record/pin the installed versions. This is separate from dependency-free preparation
and scoring. Then:

```sh
node evals/prepare-visual.mjs verify /tmp/uiux-r1
python3 evals/capture-visual.py /tmp/uiux-r1 /tmp/uiux-r1-captures
node evals/blind.mjs /tmp/uiux-r1-captures/baseline-shots /tmp/uiux-r1-captures/candidate-shots /tmp/uiux-r1-blind
```

The capture script runs every case at 320, 375, 768, 1024 and 1440 CSS px (height 850,
DPR 1), disallows external requests, waits for fonts/images, captures a first view and
logs browser errors, overflow, missing images and remote attempts. A flagged capture
needs investigation, not automatic visual failure. The optional script does not
validate contrast, correct loaded glyphs, or interactions. If using another capture
tool, use the same conditions and filenames; 375×850 and 1440×850 settled PNGs are
the scored pairs. Preserve all widths, changed states and failure logs outside review/.
Do not crop screenshots after capture. Distinguish actual browser checks from
source/lint and inference.

Exercise each fixture's interaction at narrow and wide widths, including keyboard
and focus, 200% text scaling without horizontal page scroll, contrast on actual
surfaces/states, rapid repeats and reduced motion, plus applicable errors and state
persistence. Save evidence/screenshot or video for each critical gate. Inspect Bangla
at 320 and 375, including the supplied conjunct specimen, font loading, local numerals
and zoom. Have a fluent Bangla reviewer inspect visible text; an Android device remains
a separate verification. Screenshot-only judging cannot certify these gates.

## Blind review

Keep candidate.json private with the coordinator. Share only review/ screenshots,
the case brief and fixture, rubric, plus anonymised supporting interaction/QA evidence
(A/B names consistent across widths). Strip arm identity from file paths, metadata
and video. Hold secondary viewport captures and changed states to the same A/B key.
Before sharing scores, diagnostics or implementation notes, record firstLook for
each case. Ask which screen the reviewer would keep for appearance alone (A, B,
tie, not_checked). Require a concrete visual reason across the scored sizes.
Then record lostIn as A or B when that arm materially sacrifices a distinctive
strength visible in the other, none when neither does, or not_checked. Describe
the lost detail in evidence. Hold the answer fixed during functional scoring.
Collect independent scores before unblinding; never tell a reviewer which candidate
is newer. Use at least two reviewers per run; a release decision requires two humans, including
at least one Bangla-fluent human.
Keep human and model review results separate. For each reviewer copy
visual-review-template.json, replace placeholders and complete its evidence and
0–4 scores. Score absolute visible quality rather than rewarding compliance with
aesthetic preferences. Use concrete case/width/state references for every dimension.
Each gate is pass/fail/not_checked with evidence. For parity, the coordinator verifies
identical frozen inputs AND matched run conditions; output adherence is assessed in
truth/constraints gates rather than excusing missing content as an invalid pair.

```sh
node evals/score-visual.mjs /tmp/uiux-r1-blind/candidate.json /tmp/reviewer-01.json
```

Scores are weight × rating / 4, summed to 100. With all gates passed, absolute score
difference less than 5 is a tie (exactly 5 is a win). A critical failure loses against
a fully passing arm even if the failing arm looks better; both fail = invalid. Unknown
gates or parity = incomplete, parity failure = invalid. Do not silently exclude or
replace them. A single-review report passes only with ≥6 candidate wins, zero invalid/
incomplete cases, all candidate gates passed, art direction/identity and premium craft each ≥3/4
in every case, and Bangla typography ≥3/4 in case 4. Candidate
quality is not a statistical claim. Also require more candidate than baseline
first-look votes in that review and no material visual loss in the candidate.
Keep weighted outcomes and appearance votes in separate columns. A missing
first look makes the comparison incomplete. Invalid or incomplete pairs never
supply preference votes. A confirmed loss blocks acceptance even if the
candidate wins on task measures. These thresholds are proposed evaluation
policy and do not imply a user study.

Run at least three independent paired generations of all eight briefs, using the
predeclared budgets and reviewers. Report each run and reviewer verdict, agreement,
per-case scores, gates, median deltas, wins/ties/losses and invalid/incomplete counts;
do not merge model and human verdicts. Proposed release criterion: at least two of
three complete rounds pass for both predeclared human reviewers, no critical candidate
regression or material loss of visual identity in any round, no Bangla typography, identity or craft floor failure. Disagreement requires
specific adjudication and a fresh paired run; do not average a critical failure away.
If qualified human reviewers are unavailable, report model judgement as provisional,
not a release pass. Add new held-out briefs before claiming generalisation, and native
device/usability tests before claiming production accessibility or performance.

Run followups only after sealing the eight primary pairs: retain source assets and
facts from cases 2 and 6, use the followup constraints and judge separately. Keep
the revised output/interaction evidence separate from the main win count.
