# Remotion Transitions

Package: `@remotion/transitions`

## TransitionSeries

```tsx
import { TransitionSeries, linearTiming, springTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';

<TransitionSeries>
  <TransitionSeries.Sequence durationInFrames={60}>
    <SceneA />
  </TransitionSeries.Sequence>

  <TransitionSeries.Transition
    presentation={fade()}
    timing={linearTiming({ durationInFrames: 15 })}
  />

  <TransitionSeries.Sequence durationInFrames={60}>
    <SceneB />
  </TransitionSeries.Sequence>

  <TransitionSeries.Transition
    presentation={slide({ direction: 'from-left' })}
    timing={springTiming({ config: { damping: 200 } })}
  />

  <TransitionSeries.Sequence durationInFrames={60}>
    <SceneC />
  </TransitionSeries.Sequence>
</TransitionSeries>
```

## Built-in Presentations

Import each from `@remotion/transitions/<name>`:

| Presentation | Import | Options |
|-------------|--------|---------|
| `fade()` | `@remotion/transitions/fade` | — |
| `slide()` | `@remotion/transitions/slide` | `direction`: `'from-left'` \| `'from-right'` \| `'from-top'` \| `'from-bottom'` |
| `wipe()` | `@remotion/transitions/wipe` | `direction`: same as slide |
| `flip()` | `@remotion/transitions/flip` | `direction`: `'from-left'` \| `'from-right'` \| `'from-top'` \| `'from-bottom'` |
| `clockWipe()` | `@remotion/transitions/clock-wipe` | `width`, `height` |

## Timing Functions

### linearTiming

```tsx
linearTiming({
  durationInFrames: 20,
  easing: Easing.inOut(Easing.quad),  // optional
})
```

### springTiming

```tsx
springTiming({
  config: { damping: 200 },           // spring config
  durationInFrames: 30,               // optional, stretches physics
})
```

### Get duration programmatically

```tsx
const timing = springTiming({ config: { damping: 200 } });
const transitionDuration = timing.getDurationInFrames({ fps: 30 });
```

## Duration Math

Total duration = sum of scene durations - sum of transition durations.

Transitions **overlap** adjacent scenes:

```
Scene A (60f) + Scene B (60f) + Scene C (60f) = 180f
Minus: Transition 1 (15f) + Transition 2 (15f) = 30f
Total: 150f
```

## Custom Presentations

```tsx
import { TransitionPresentation } from '@remotion/transitions';

const customPresentation: TransitionPresentation = {
  setup({ entering, exiting, direction }) {
    return {
      entering: {
        style: {
          opacity: entering,
          transform: `scale(${entering})`,
        },
      },
      exiting: {
        style: {
          opacity: exiting,
        },
      },
    };
  },
};

// Usage:
<TransitionSeries.Transition
  presentation={customPresentation}
  timing={linearTiming({ durationInFrames: 20 })}
/>
```

## Patterns

### All scenes with same transition

```tsx
const scenes = [SceneA, SceneB, SceneC, SceneD];
const SCENE_DURATION = 90;
const TRANSITION_DURATION = 15;

<TransitionSeries>
  {scenes.map((Scene, i) => (
    <React.Fragment key={i}>
      {i > 0 && (
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />
      )}
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
        <Scene />
      </TransitionSeries.Sequence>
    </React.Fragment>
  ))}
</TransitionSeries>
```

### Mixed transitions

```tsx
const transitions = [
  { presentation: fade(), timing: linearTiming({ durationInFrames: 15 }) },
  { presentation: slide({ direction: 'from-right' }), timing: springTiming({ config: { damping: 200 } }) },
  { presentation: wipe({ direction: 'from-left' }), timing: linearTiming({ durationInFrames: 20 }) },
];
```
