# 06. Screens, navigation and flows

## Designing a screen

1. Identify the task and the information people need to do it.
2. Group related decisions and identify what must remain comparable.
3. Name actions by their outcomes. Emphasise a next step only where one exists.
4. Arrange zones for the intended reading and focus order at each size (16).
5. **Bind every number to data.** For each number, name its source and the rule for when it is
   hidden (too little data, a cohort that is too small, not yet validated).
6. **Design every state:** first-time user with no data, loading, empty, error, offline, a
   limit reached (free quota), and the "done for today" state.
7. **Write acceptance criteria** as "Given … then …", including at least one edge case.

Use `assets/screen-spec.template.md`.

### Example zone layout: a home "command center"

```
┌──────────────────────────────────┐
│ [Target v]   [flame] 12  [Pro] o │  header: context switcher, streak, plan, avatar
├──────────────────────────────────┤
│ Readiness 62 (estimated)       ^ │  zone 1: where do I stand + one computed insight
│ "You can gain 4 more marks       │
│  in Literature: early era"       │
├──────────────────────────────────┤
│ Today's target: 25 min           │  zone 2: what to do now
│ 1. Review 16 mistakes  10m [>]   │  <- the only primary button sits on the
│ 2. Topic set: Geography 10m      │     first unfinished task
│ 3. Mini mock           5m        │
├──────────────────────────────────┤
│ (o) LIVE  Weekly mock, 18:00     │  zone 3: time-bound and secondary items
│ [Mistakes: 84] [Heatmap: new]    │
└──────────────────────────────────┘
```

A brand-new user sees a "first 20 questions" path where the readiness value would be, rather
than a fake zero.

## Navigation patterns

Start with the project's navigation model. Consider how often users switch areas,
the number and length of labels, available space and platform conventions. Keep
frequent destinations discoverable, the current location clear without colour and
back navigation safe for drafts. Avoid duplicate controls for the same hierarchy.

Test whether navigation crowds out the content with long translations or zoom.
Switch patterns where space runs out, preserving focus, selection and scroll context.
Provide keyboard access to search and a table alternative for charts.

## Flow design

Write each core journey as one line, then design the transitions:

```
First 3 minutes  Pick a goal → 5-question check (no login) → first result unlocked
                 → save progress (OTP) → offer, with a visible free option
Daily loop       Home → status and 3 tasks → 10-minute review → next best set → streak
```

Rules:
- **Value before sign-up.** Let users feel the product before asking for a phone number or email.
- **Ask at the moment of need.** Ask for login when there is something to save; ask for push
  permission after the user sees what push is for.
- **The free option is visible** in every offer. Hiding it destroys trust.
- **Every dead end has an exit:** empty states, errors and limits each offer one next action.

## Layout patterns by platform

- Reading and answering: single column on mobile; on the web a two-pane split (question fixed on
  the left, detail on the right), or 70/30 with a side panel for tools.
- Long forms: one topic per step, a visible progress indicator, saved drafts.
- Form validation: on blur, not on each keystroke; once an error shows, re-check as the user types
  so it clears promptly. After a failed submit with several errors, move focus to a summary that
  links to each field. Never clear what the user typed.
- Dashboards: identify the decisions being made. Align comparable values, keep units
  and active filters visible, and distinguish exceptions from routine status. Choose a
  table, timeline, chart or summary by what the user needs to compare.
