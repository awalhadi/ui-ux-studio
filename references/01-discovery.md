# 01. Discovery: design for the real person, not the demo

Most bad UI is designed for the designer's own conditions: a new laptop, fast Wi-Fi, a calm
afternoon, perfect eyesight. Discovery replaces those assumptions with the user's.

## Select relevant questions from the brief

Inspect the project before asking. Use available evidence, flag important unknowns
and state only assumptions that affect the outcome. Skip irrelevant fields.

```
Product / feature:
Primary users (who, how many hours a day, why they are here):
Their emotional state when using it (calm, anxious, rushed, bored, tired):
Devices (lowest realistic: RAM, screen size, OS version, browser):
Network (always on, patchy, metered, offline for hours):
Physical context (one hand on a bus, desk, dark room at 1 a.m., outdoors in sunlight):
Languages and scripts; numerals; reading direction:
Accessibility needs known in this audience (low vision, older users, colour blindness):
Tasks people need to complete:
What failure costs the user (lost money, lost exam, embarrassment, lost time):
Hard constraints (app size, page weight budget, legal rules, platform policies):
What success looks like, measurably (task success, time, first-click accuracy, retention):
Subject's materials, artefacts and vernacular (objects, places, words, symbols the audience knows):
Known conventions and competitor patterns worth keeping or questioning:
Stack and platform (detected from the repo, never assumed):
```

## Questions that change designs

- **What is the worst device?** It sets the animation budget, the image strategy, and whether
  blur and shadows are affordable at 60 fps.
- **What happens offline?** Decide per screen: works fully, works read-only, or explains clearly.
  Never let a screen reload and lose input when the network drops.
- **What is at stake?** The higher the stakes (money, exams, health, legal), the calmer and
  more explicit the UI must be, and the less you can rely on gestures and hidden affordances.
- **When do they use it?** Late at night means dark mode quality matters, but follow the system
  setting rather than forcing it.
- **What would make them distrust us?** Fake numbers, hidden prices, a close button that is
  hard to find, an AI answer labelled as expert-reviewed. Design those risks out early.

## Personas: keep them short and true

One paragraph each, built from real research or real support tickets, not stock photos. Include
the device, the context, the fear and the goal. Example: "A job seeker studying 3–5 hours a day
on a 2 GB Android phone in a shared room, often after midnight, worried about wasting the last
months before an exam and suspicious of apps that promise guaranteed success."

## Outputs of discovery

Keep only facts and unknowns that affect the assignment. For new identities capture
the current and desired emotional state, positioning, cultural context, available
media and observable success signals. Distinguish research from assumptions.
Include personas or journey maps when supported by evidence and useful for the task.
