# Remotion Fundamentals

## Composition

Register videos in `src/Root.tsx`:

```tsx
import { Composition } from 'remotion';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="MyVideo"
    component={MyComp}
    width={1920}
    height={1080}
    fps={30}
    durationInFrames={300}   // 10 seconds at 30fps
    defaultProps={{ title: 'Hello' }}
    schema={myZodSchema}     // optional, enables Studio prop editor
  />
);
```

Required: `id`, `component` (or `lazyComponent`), `fps`, `durationInFrames`, `width`, `height`.

- `id`: letters, numbers, hyphens only
- `defaultProps`: must be JSON-serializable (Date, Map, Set, `staticFile()` ok)
- Use `type` not `interface` for props
- `<Folder>` groups compositions in Studio sidebar
- `<Still>` for single-frame images (no fps/duration needed)

## Core Hooks

### useCurrentFrame()

```tsx
const frame = useCurrentFrame(); // 0-indexed, last = durationInFrames - 1
```

Inside `<Sequence from={10}>`: returns **local** frame (timeline frame minus 10).
To get absolute frame: call at top level, pass as prop.

### useVideoConfig()

```tsx
const { width, height, fps, durationInFrames, id } = useVideoConfig();
```

Inside `<Sequence>`: returns the Sequence's dimensions/duration.

## Sequence

Time-slice children within a composition:

```tsx
<Sequence from={30} durationInFrames={60} name="Title">
  <MyTitle />
</Sequence>
```

Props:
- `from` — start frame (absolute). Negative = trim start
- `durationInFrames` — how long visible. Omit = rest of composition
- `layout` — `"absolute-fill"` (default) or `"none"` (no wrapper div)
- `premountFor` — pre-mount N frames before `from` (warm up assets)
- `name` — label in Studio timeline
- `showInTimeline` — default true

Sequences nest. `useCurrentFrame()` inside returns local frame (0-based relative to Sequence start).

## Series

Sequential playback without manual frame math:

```tsx
import { Series } from 'remotion';

<Series>
  <Series.Sequence durationInFrames={90}><SceneA /></Series.Sequence>
  <Series.Sequence durationInFrames={60}><SceneB /></Series.Sequence>
  <Series.Sequence offset={-15} durationInFrames={60}><SceneC /></Series.Sequence>
</Series>
```

`offset` on a Sequence shifts it relative to where it would naturally start. Negative = overlap with previous.

## Async Data (delayRender)

Pause rendering until data loads:

```tsx
const [data, setData] = useState(null);
const [handle] = useState(() => delayRender('Loading data'));

useEffect(() => {
  fetch('/api/data')
    .then(res => res.json())
    .then(d => { setData(d); continueRender(handle); })
    .catch(e => cancelRender(e));
}, []);
```

- `delayRender(label?, { timeoutInMilliseconds?, retries? })` → returns handle
- `continueRender(handle)` — MUST call within timeout (default 30s)
- `cancelRender(error)` — irrecoverable failure
- Prefer `calculateMetadata()` for once-per-render data fetching

## calculateMetadata()

Dynamic config based on props (runs once before render):

```tsx
<Composition
  id="DynamicVideo"
  component={MyComp}
  width={1920} height={1080} fps={30} durationInFrames={300}
  calculateMetadata={async ({ props, abortSignal }) => {
    const duration = await getVideoDuration(props.videoSrc);
    return {
      durationInFrames: Math.ceil(duration * 30),
      props: { ...props, computedDuration: duration },
    };
  }}
/>
```

Can return: `durationInFrames`, `width`, `height`, `fps`, `props`, `defaultOutName`, `defaultCodec`.

## Player Component

Embed video in React apps (no rendering needed):

```tsx
import { Player } from '@remotion/player';

<Player
  component={MyComp}
  compositionWidth={1920}
  compositionHeight={1080}
  fps={30}
  durationInFrames={300}
  controls
  autoPlay
  loop
  inputProps={{ title: 'Hello' }}
  style={{ width: '100%' }}
/>
```

PlayerRef API: `play()`, `pause()`, `seekTo(frame)`, `getCurrentFrame()`, `isPlaying()`, `mute()`, `unmute()`, `getVolume()`, `setVolume()`, `requestFullscreen()`.

Events: `play`, `pause`, `ended`, `seeked`, `timeupdate`, `frameupdate`, `ratechange`, `error`.

## Rendering

### CLI
```bash
npx remotion render src/index.ts MyComp out/video.mp4
npx remotion render src/index.ts MyComp out/video.webm --codec vp9
npx remotion render src/index.ts MyComp out/video.gif --codec gif
npx remotion render src/index.ts MyComp --props '{"title":"Hello"}'
npx remotion render src/index.ts MyComp --frames 0-100
npx remotion render src/index.ts MyComp --crf 15        # lower = better quality
npx remotion still src/index.ts MyComp out/thumbnail.png
```

### Codecs
| Codec | Extension | Notes |
|-------|-----------|-------|
| h264 | .mp4 | Default, most compatible |
| h265 | .mp4 | Better compression |
| vp8 | .webm | Web |
| vp9 | .webm | Better compression |
| prores | .mov | Lossless, large |
| gif | .gif | Short clips |

### Node.js API
```ts
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';

const bundled = await bundle({ entryPoint: './src/index.ts' });
const comp = await selectComposition({ serveUrl: bundled, id: 'MyComp' });
await renderMedia({ composition: comp, serveUrl: bundled, codec: 'h264', outputLocation: 'out/video.mp4' });
```

### Lambda
```ts
import { renderMediaOnLambda } from '@remotion/lambda/client';
const { renderId, bucketName } = await renderMediaOnLambda({
  region: 'us-east-1',
  functionName: 'remotion-render-xxx',
  composition: 'MyComp',
  serveUrl: 'https://...',
  codec: 'h264',
});
```

### Performance Tips
- Bundle once at startup, reuse for multiple renders
- Use `calculateMetadata` for heavy data (runs once, not per frame)
- Avoid network calls inside components
- `concurrency` flag for parallel frame rendering
