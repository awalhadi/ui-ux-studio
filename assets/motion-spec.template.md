# Motion: <name of the animation or interaction>

**Where:** <screen / component>   **Trigger:** <tap, hover, route change, data arrives, scroll position, none (load)>
**Purpose:** feedback / orientation / state change / attention / continuity / expression / other
**Why it is needed:** <one sentence; if you cannot write it, cut the animation>

## What moves
| Element | Property | From | To | Token (duration, easing or spring) |
|---|---|---|---|---|
| | | | | |

Origin: <transform-origin, the trigger it grows from>
Direction: <forward / back; mirrored in RTL?>

## Choreography
<sequence, overlap, total duration and rationale from distance, mass and frequency>

## Interruption and repeats
- A new action mid-animation: <reverses from the current value / jumps to the final state>
- Rapid repeats: <final state set explicitly; no reliance on animation-end events>
- Input during the animation: never blocked

## Gestures (if any)
- Tracks the finger 1:1; release continues with velocity into <spring token>
- Threshold to start: ___ px   Dismiss when: <distance or velocity>
- Button and keyboard alternative: <control>

## Reduced motion
<what replaces it: a fade at duration.fast, or the final state instantly; which loops stop>

## Platform notes
<web: CSS / View Transitions / library · iOS · Android · desktop; haptics, if any, and the system setting they follow>

## Performance
- Target: <frame budget and observed pacing on target device>
- Playback: <normal, slowed, rapid reversal, reduced motion and any unchecked paths>
- `will-change` only during the animation; paused when off screen; cleaned up on unmount
- Asset budget (Lottie or Rive): ___ KB

## Acceptance criteria
- **AC:** Given <trigger>, then <element> reaches <final state> within <duration> using <token>.
- **AC:** Given reduced motion is on, then <fallback>.
- **AC:** Given the user acts again mid-animation, then <result>, with no input lost.
