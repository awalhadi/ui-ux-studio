# 04. Design tokens

Use tokens to share decisions across components. Respect local tooling and ownership.
Check which files are generated before editing values.

## Architecture

Follow the existing token format. For a new system, derive semantic roles from real
content and the chosen direction (22, 16, 10). Record where each role applies.
`assets/tokens.template.json` is a runnable fixture. Reuse its shape only. Its colours,
fonts, spacing, radius and timings belong to the example. Replace the values as a set.

- Separate canvas, grouped surfaces, text, actions, focus and status as needed.
  Use space, tone, edges or elevation to make boundaries clear. Do not add shadows
  mechanically. Choose the spacing steps and shape language from the composition.
- Map type roles to actual font resources, weights, fallback and measured line boxes.
  Respect script shaping and scaling. Define reusable motion tokens after prototyping.
- Include supported themes only. A shared colour can be a hex string. A themed
  colour maps theme names to hex values. Check dark and light independently when both ship.
- Declare every used foreground/background combination in `pairs`. Each entry names
  `fg`, a `bg` name or list, and an optional `kind`. Ordinary `text` defaults to 4.5:1,
  qualifying `large-text` and essential `ui` need 3:1. Only `decorative` is exempt.
  Use 08 for eligibility. Include states and focus on neighbouring surfaces.
- Run `scripts/contrast.mjs` on the compatible token file or a resolved export.
  Empty checks and invalid kinds fail. The checker accepts opaque #RGB and #RRGGBB.
  Inspect layered surfaces separately (22). Recheck consumers when a token changes.

## Adding a token

Follow the project's extension process. Add a missing reusable role at its source,
declare relevant pairs, verify contrast and regenerate only outputs used by the project.
