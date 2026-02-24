# Remotion — Agent Reference

> Frame-based React video creation. All animation driven by `useCurrentFrame()`. No CSS transitions.

## Quick Start

```bash
npx create-video@latest my-video
cd my-video
npm start          # preview (Studio)
npx remotion render src/index.ts MyComposition out/video.mp4
```

Project structure after scaffold:
```
src/
  Root.tsx          # register <Composition> components here
  MyComp.tsx        # your video component
  index.ts          # entry point
public/             # static assets (use staticFile())
```

## Key Constraints

- **Frame-based only**: all animation from `useCurrentFrame()` + `interpolate()`/`spring()`
- **No CSS transitions**: `transition-*`, `animate-*`, `requestAnimationFrame`, `setTimeout` all FORBIDDEN
- **React components**: each video = React component receiving props
- **Node 16+ or Bun 1.0.3+**
- **TypeScript**: use `type` not `interface` for component props

## Decision Tree

| Need | File |
|------|------|
| Core concepts, Composition, hooks, Sequence, rendering | [fundamentals.md](fundamentals.md) |
| interpolate(), spring(), easing, timing patterns | [animation.md](animation.md) |
| Audio/video components, volume, formats | [audio.md](audio.md) |
| Scene transitions (fade, slide, wipe, flip) | [transitions.md](transitions.md) |
| AI/agent workflow, prompts, skills, Figma MCP | [ai-workflow.md](ai-workflow.md) |
| Templates, packages, community resources | [resources.md](resources.md) |

## Skill Reference

Install the `remotion-video-toolkit` skill for 29 in-depth rules covering every topic above plus: text animations, fonts, charts, 3D, Lottie, captions, Tailwind, media parsing.

## Common Patterns

### Fade-in text
```tsx
const frame = useCurrentFrame();
const { fps } = useVideoConfig();
const opacity = interpolate(frame, [0, 1 * fps], [0, 1], { extrapolateRight: 'clamp' });
return <h1 style={{ opacity }}>Hello</h1>;
```

### Spring scale
```tsx
const scale = spring({ frame, fps, config: { damping: 200 } });
return <div style={{ transform: `scale(${scale})` }}>Pop</div>;
```

### Sequenced scenes
```tsx
<Sequence from={0} durationInFrames={90}><SceneA /></Sequence>
<Sequence from={90} durationInFrames={90}><SceneB /></Sequence>
```
