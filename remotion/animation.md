# Remotion Animation

> ALL animations MUST be driven by `useCurrentFrame()`. CSS transitions/animations FORBIDDEN. Tailwind animate-* FORBIDDEN.

## interpolate()

Maps input value to output range:

```ts
import { interpolate, Easing } from 'remotion';

interpolate(
  input,          // typically useCurrentFrame()
  inputRange,     // e.g. [0, 30]
  outputRange,    // e.g. [0, 1]
  options?        // extrapolation, easing
)
```

### Basic examples

```tsx
const frame = useCurrentFrame();
const { fps } = useVideoConfig();

// Fade in over 1 second
const opacity = interpolate(frame, [0, 1 * fps], [0, 1], { extrapolateRight: 'clamp' });

// Slide from left
const translateX = interpolate(frame, [0, 30], [-100, 0], { extrapolateRight: 'clamp' });

// Fade in then out
const opacity = interpolate(
  frame,
  [0, 20, durationInFrames - 20, durationInFrames],
  [0, 1, 1, 0]
);
```

### Extrapolation

Default is `'extend'` (continues the curve beyond range). Options:

| Value | Behavior |
|-------|----------|
| `'clamp'` | Stops at boundary value |
| `'extend'` | Continues linearly (default) |
| `'wrap'` | Wraps around |
| `'identity'` | Returns input value |

**Always use `extrapolateRight: 'clamp'`** unless you specifically want values beyond output range.

```tsx
const scale = interpolate(frame, [0, 20], [0, 1], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
```

### Easing

```tsx
import { Easing } from 'remotion';

// Built-in curves (mildest to strongest): quad, sin, exp, circle
const opacity = interpolate(frame, [0, 30], [0, 1], {
  easing: Easing.inOut(Easing.quad),
  extrapolateRight: 'clamp',
});

// Bezier curve
const x = interpolate(frame, [0, 30], [0, 100], {
  easing: Easing.bezier(0.8, 0.22, 0.96, 0.65),
  extrapolateRight: 'clamp',
});
```

## spring()

Physics-based animation:

```ts
import { spring } from 'remotion';

spring({
  frame,                     // useCurrentFrame()
  fps,                       // from useVideoConfig()
  from: 0,                   // default 0
  to: 1,                     // default 1 (may overshoot!)
  durationInFrames: 40,      // stretches physics to fit
  delay: 10,                 // frames before starting
  reverse: false,
  config: {
    mass: 1,                 // lower = faster
    damping: 10,             // deceleration force
    stiffness: 100,          // bounciness
    overshootClamping: false, // true = never exceed `to`
  },
})
```

Order of operations: duration stretching → reversal → delay.

### Common Configs

```tsx
// Smooth (no bounce)
spring({ frame, fps, config: { damping: 200 } })

// Snappy
spring({ frame, fps, config: { damping: 20, stiffness: 200 } })

// Bouncy
spring({ frame, fps, config: { damping: 8 } })

// Heavy/slow
spring({ frame, fps, config: { damping: 15, stiffness: 80, mass: 2 } })
```

### Spring + interpolate

Map spring output to any range:

```tsx
const progress = spring({ frame, fps, config: { damping: 200 } });
const rotation = interpolate(progress, [0, 1], [0, 360]);
const scale = interpolate(progress, [0, 1], [0.5, 1]);
```

### In/Out Pattern

```tsx
const enterProgress = spring({ frame, fps, config: { damping: 200 } });
const exitProgress = spring({ frame, fps, delay: exitFrame, config: { damping: 200 } });
const scale = enterProgress - exitProgress; // 0 → 1 → 0
```

## Timing Patterns

### Write in seconds, convert to frames

```tsx
const { fps } = useVideoConfig();
const opacity = interpolate(frame, [0, 2 * fps], [0, 1]); // 2 seconds
```

### Stagger

```tsx
const items = ['A', 'B', 'C', 'D'];
const STAGGER_DELAY = 5; // frames between each

{items.map((item, i) => {
  const progress = spring({ frame, fps, delay: i * STAGGER_DELAY, config: { damping: 200 } });
  return <div key={item} style={{ opacity: progress, transform: `translateY(${interpolate(progress, [0, 1], [20, 0])}px)` }}>{item}</div>;
})}
```

### Sequence-based timing

```tsx
<Sequence from={0} durationInFrames={60}><FadeInTitle /></Sequence>
<Sequence from={45} durationInFrames={90}><SlideInContent /></Sequence>
<Sequence from={120}><FinalScene /></Sequence>
```

## Anti-Patterns

| DON'T | DO |
|-------|-----|
| `transition: opacity 0.5s` | `interpolate(frame, ...)` |
| `@keyframes fadeIn` | `interpolate(frame, [0, 30], [0, 1])` |
| `requestAnimationFrame()` | `useCurrentFrame()` |
| `setTimeout()` | `<Sequence from={delay}>` |
| Tailwind `animate-spin` | `interpolate(frame, [0, fps], [0, 360])` |
| `useState` for animation | Derive everything from `frame` |

## Text Animations

### Typewriter

```tsx
const frame = useCurrentFrame();
const { fps } = useVideoConfig();
const CHAR_FRAMES = 2;
const charsToShow = Math.floor(frame / CHAR_FRAMES);
const displayText = fullText.slice(0, charsToShow);
```

See `remotion-video-toolkit` skill rule 9 for full typewriter + cursor component.

### Word Highlight

Spring-driven `scaleX` wipe on a background span:

```tsx
const scaleX = spring({ frame, fps, delay: highlightStartFrame, config: { damping: 200 }, durationInFrames: 18 });
<span style={{ position: 'absolute', background: '#ffd700', transform: `scaleX(${scaleX})`, transformOrigin: 'left center' }} />
```

See skill rule 9 for full component.

## Charts

All chart libraries must have their built-in animations disabled. Drive everything from `useCurrentFrame()`:

```tsx
// Staggered bar chart
const barHeight = spring({
  frame: frame - i * STAGGER_DELAY - 10,
  fps,
  config: { damping: 18, stiffness: 80 },
});
const height = ((value - min) / range) * maxHeight * barHeight;
```

Pie charts: animate `stroke-dashoffset` from 12 o'clock position.

See skill rule 20 + `charts-bar-chart.tsx` asset for full example.
