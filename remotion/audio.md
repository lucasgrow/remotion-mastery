# Remotion Audio & Video

## Audio Component

```tsx
import { Audio, staticFile } from 'remotion';

<Audio
  src={staticFile('music.mp3')}
  volume={0.5}                    // static or (frame) => number
  startFrom={30}                  // skip first 30 frames of audio
  endAt={150}                     // stop at frame 150
  playbackRate={1}                // 0.0625 to 16
  loop
/>
```

### Props

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `src` | string | required | Use `staticFile()` for local, URL for remote |
| `volume` | number \| (frame) => number | 1 | 0-1 range |
| `playbackRate` | number | 1 | Speed multiplier |
| `muted` | boolean | false | Can change per frame |
| `loop` | boolean | false | Repeats continuously |
| `startFrom` | number | — | Skip N frames from start |
| `endAt` | number | — | Stop at frame N |
| `toneFrequency` | number | — | 0.01-2, render only (not preview) |
| `name` | string | — | Studio timeline label |
| `loopVolumeCurveBehavior` | string | — | `"repeat"` or `"extend"` |

### Volume Curves

```tsx
// Fade in audio over 30 frames
<Audio src={src} volume={(f) => interpolate(f, [0, 30], [0, 1], { extrapolateRight: 'clamp' })} />

// Fade out at end
<Audio src={src} volume={(f) => interpolate(f, [duration - 30, duration], [1, 0], { extrapolateLeft: 'clamp' })} />
```

### Patterns

```tsx
// Background music (low volume, full duration)
<Audio src={staticFile('bg-music.mp3')} volume={0.15} loop />

// Sound effect at specific moment
<Sequence from={60} durationInFrames={30}>
  <Audio src={staticFile('whoosh.mp3')} volume={0.8} />
</Sequence>

// Voice narration synced to visuals
<Audio src={staticFile('narration.mp3')} />
<Sequence from={0} durationInFrames={90}><IntroScene /></Sequence>
<Sequence from={90} durationInFrames={120}><MainScene /></Sequence>
```

## Video Component

```tsx
import { Video, staticFile } from 'remotion';

<Video src={staticFile('clip.mp4')} />
```

Same props as Audio plus visual rendering. Use `<Sequence>` to time video clips.

## OffthreadVideo

Extracts frames via FFmpeg (not browser). Better for SSR:

```tsx
import { OffthreadVideo } from 'remotion';

<OffthreadVideo
  src={staticFile('clip.mp4')}
  transparent          // PNG extraction (slower)
  playbackRate={1.5}
  volume={0.5}
/>
```

- No native `loop` (wrap in `<Loop>`)
- Not supported in client-side rendering
- Supports: H.264, H.265, VP8, VP9, AV1, ProRes
- Use when: SSR, transparency needed, frame manipulation

## Audio Visualization

```tsx
import { getAudioData, useAudioData, visualizeAudio } from '@remotion/media-utils';

// In component:
const audioData = useAudioData(staticFile('music.mp3'));
if (!audioData) return null;

const visualization = visualizeAudio({
  fps,
  frame,
  audioData,
  numberOfSamples: 256,
});
// visualization = array of amplitude values [0, 1]
```

## Supported Formats

Audio: MP3, WAV, AAC, OGG, FLAC, M4A
Video: MP4 (H.264), WebM (VP8/VP9), MOV (ProRes), AV1

## Getting Durations

```ts
// Video duration (mediabunny)
import { createMediaInput } from 'mediabunny';
const input = createMediaInput(staticFile('video.mp4'));
const duration = await input.computeDuration(); // seconds

// Audio duration (same API)
const input = createMediaInput(staticFile('audio.mp3'));
const duration = await input.computeDuration();
```

## Images

MUST use `<Img>` from remotion (ensures loaded before render):

```tsx
import { Img, staticFile } from 'remotion';

<Img src={staticFile('photo.png')} style={{ width: 400 }} />
```

Never use native `<img>`, Next.js `<Image>`, or CSS `background-image`.

## GIFs

```tsx
import { AnimatedImage } from 'remotion';

<AnimatedImage
  src={staticFile('animation.gif')}
  width={400}
  height={300}
  fit="contain"              // "fill" | "contain" | "cover"
  loopBehavior="loop"        // "loop" | "pause-after-finish" | "clear-after-finish"
/>
```

Fallback for older versions: `<Gif>` from `@remotion/gif`.

## Static Assets

Place files in `public/`. Always access via `staticFile()`:

```tsx
import { staticFile } from 'remotion';

staticFile('logo.png')      // → public/logo.png
staticFile('fonts/Inter.woff2')
staticFile('audio/bgm.mp3')
```

Works with `<Img>`, `<Video>`, `<Audio>`, font loading. Special chars auto-encoded.
