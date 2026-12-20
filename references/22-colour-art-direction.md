# 22. Colour, perception and art direction

## From an emotional goal to a testable choice

Name the audience, setting, task and risk of a wrong reading. Use evidence from the
brand, interviews, local conventions and the product itself. Keep inferred associations
tentative. A hue has no universal psychological guarantee. Distinguish a hoped-for feeling
from an observed behaviour and from a participant's own words.

For example, if people hesitate before committing, show what will happen and make the
amount, recipient and reversible choices easy to distinguish. Test whether a person can
identify those details and explain the consequence. Changing a hue alone cannot prove trust.

## Choose a palette from the brief

Look at the project in context. Sample candidate hues from a brand asset, a product
material or the setting in which the UI appears. Check whether an incidental colour
in a photograph deserves to become permanent. If no assets exist, start with a
lightness study of the actual content and introduce colour where it changes attention,
recognition or atmosphere.

Try the strongest colour in different roles. A large field can give an arrival screen
its character, while a small repeated mark may make a busy workspace easier to scan.
Hold the type and content fixed and compare where the eye goes. If the product
needs both, carry a recognisable cue between them while varying its area. Check that
success, warning and failure remain unambiguous when the brand is present.

When developing shades, adjust perceived lightness, chroma and hue separately
(for example in OKLCH). Inspect the final display colours after gamut mapping.
Build only steps that serve a role. Measure the resolved pairs again after export.

## Compose colour in context

- Start with any pinned colours and actual media. Place reading text, controls and important
  signals on their likely surroundings. Decide what should attract attention at normal size
  and at a glance. Compare candidates in the full layout with identical copy.
- Adjust lightness to separate planes and maintain edges. Change chroma and occupied area
  together. A small saturated mark can recede next to a large colourful photograph.
  Check neighbouring hues and temperature against both the brand and the image lighting.
  If several things shout, quiet the competition before making the target brighter.
- Give colours semantic roles (04). If brand and status coincide, distinguish them by
  location, label and shape. Keep a pinned brand colour in an appropriate role and derive
  accessible foregrounds or surfaces. Explain any necessary adaptation.
- Inspect grayscale hierarchy and colour-independent cues. Check links, focus, hover,
  selected, pressed, errors, subdued text and controls on every surface they actually use.
  Tune each supported theme separately. Look for disappearing boundaries and glare.
  Record foreground/background pairs with the appropriate kind, including state variants.

## Direct the background and imagery

Decide what the background contributes. A quiet field can support sustained reading,
a change in tone can group related work, a photograph can demonstrate material or scale.
Keep the simplest treatment that delivers the intended effect. Judge a texture, gradient,
illustration or shadow by what it contributes to this composition.

Inspect available assets before committing to the layout. Choose a subject, viewpoint,
lighting, crop and negative space that let the content breathe. Keep perspective, colour
treatment and illustration detail coherent across sections. Identify the focal point and
text-safe area at each crop. Recompose or use a separate mobile crop when they collide.
Reserve image dimensions, supply appropriate alt text and preserve the task if media
fails. Avoid presenting invented product imagery as evidence.

When artwork is central to premium positioning, select or commission assets for the
actual subject, viewing angles and useful detail, not an abstract decoration that can
stand in for any product. Inspect available fidelity at display size; when assets are
weak or unavailable, use a clearly labelled illustration or request better imagery
rather than inventing evidence. In a controlled comparison, use the identical asset
files and inventory; vary composition and appropriate crop only. Give each gallery
view a distinct reason to exist and retain the browsing action beside dominant media.

For custom artwork, identify the feature that makes this particular subject
recognisable. Compose around that feature, then inspect at final size. If depth
matters, check foreground overlap, scale cues, consistent light direction, contact
shadows and material differences. For graphic work, check silhouette, edge quality,
alignment and figure-ground separation. Remove detail that competes with the task.
For a gallery, verify each selected view reveals useful new information. Compare
the focal area across crops, including the parts lost behind controls and captions.

## Verify the final pixels

A token ratio cannot certify a translucent or changing surface. Inspect every relevant
crop, theme, state and scroll position, including image loading and failure. For text
over media, hide the glyphs without changing layout, sample the rendered background
under their footprint and compare against the effective foreground. Include both light
and dark extremes. Avoid sampling antialiased letter edges as the text colour.
For moving or unbounded user media, use a controlled backing with a provable contrast
bound or separate the text. A single frame is insufficient. Remeasure after changing
placement, overlay opacity or type. Report any untested combinations explicitly.
