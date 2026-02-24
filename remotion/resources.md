# Remotion Resources

## Official Templates

| Template | Use Case |
|----------|----------|
| Hello World | Default starter (TypeScript) |
| Blank | Minimal setup |
| JavaScript | JS instead of TS |
| React Three Fiber | 3D with @react-three/fiber |
| Stills | Single-frame image generation |
| Audiogram | Podcast waveform videos |
| Music Visualization | Audio-reactive visuals |
| Skia | @remotion/skia 2D graphics |
| TikTok | Vertical video format |
| Next.js App | Embedded in Next.js |
| React Router | React Router integration |
| Prompt to Video | AI-driven video generation |

```bash
npx create-video@latest --template <template-name>
```

## Key Packages (from 116 total)

### Core
- `remotion` — core library (Composition, Sequence, hooks)
- `@remotion/cli` — render from command line
- `@remotion/renderer` — Node.js render API
- `@remotion/player` — embed video in React apps
- `@remotion/bundler` — webpack bundling for SSR

### Media
- `@remotion/media-utils` — audio visualization, metadata
- `@remotion/media-parser` — parse media files
- `@remotion/captions` — transcription + caption display

### Animation & Effects
- `@remotion/transitions` — TransitionSeries, fade, slide, wipe, flip
- `@remotion/motion-blur` — motion blur effect
- `@remotion/noise` — Perlin noise generation
- `@remotion/light-leaks` — light leak overlays

### Integrations
- `@remotion/three` — React Three Fiber
- `@remotion/lottie` — Lottie animations
- `@remotion/rive` — Rive animations
- `@remotion/skia` — Skia 2D graphics
- `@remotion/gif` — GIF rendering
- `@remotion/google-fonts` — Google Fonts loader

### Deployment
- `@remotion/lambda` — AWS Lambda rendering
- `@remotion/cloudrun` — Google Cloud Run rendering
- `@remotion/vercel` — Vercel Functions
- `@remotion/serverless` — generic serverless

### Captions/TTS
- `@remotion/install-whisper-cpp` — local transcription (fast, free)
- `@remotion/whisper-web` — browser WASM transcription
- `@remotion/openai-whisper` — OpenAI cloud transcription

## Component Libraries

- **Remotion Bits** — ready-made blocks for agents and developers
- **Free Remotion Components** — community component collection

## SaaS Starter Kits

- React Router 7 template — build video SaaS
- Next.js template — video generation in Next.js

## Integrations

Figma, After Effects (Lottie export), spline.design, Rive, React Three Fiber, Google Fonts, Skia

## Notable Community Projects

- **GitHub Unwrapped** — year-in-review videos from GitHub data
- **Podcast Maker** — automated podcast video generation
- **Stargazer** — GitHub star history visualization
- **MapSnap** — animated map videos
- **Mockoops** — device mockup animations
- **Bar Race Charts** — animated data racing charts

## Learning

- Official docs: remotion.dev/docs
- AI docs: remotion.dev/docs/ai (prompts, skill installation)
- Tutorials: Spotify Wrapped clone, basketball tracking, F1 graphics, GreenScreen
- Skill: `remotion-video-toolkit` (29 rules + examples)
