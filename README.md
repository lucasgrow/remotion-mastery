# remotion-mastery

AI-driven video production pipeline. From idea (or reference video) to rendered `.mp4` — powered by Claude Code skills + Remotion.

## How it works

```
Idea or Reference Video
        │
        ▼
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────────┐
│ reels-playbook  │────▶│  video-director   │────▶│ remotion-video-     │
│                 │     │                   │     │ toolkit             │
│ Extract frames  │     │ 6-phase pipeline: │     │                     │
│ Transcribe      │     │ Discovery         │     │ 29 rules covering   │
│ Analyze scenes  │     │ Storyboard        │     │ every Remotion API: │
│ Generate        │     │ Scene Builder     │     │ animations, timing, │
│ PLAYBOOK.md     │     │ Sound Design      │     │ transitions, audio, │
│                 │     │ Polish            │     │ fonts, rendering... │
│                 │     │ Render            │     │                     │
└─────────────────┘     └──────────────────┘     └─────────────────────┘
                                │
                                ▼
                            .mp4 out
```

## Claude Code Skills

Three skills in `.claude/skills/` that chain together:

### `/reels-playbook` — Video Deconstruction

Extracts any video (URL or local file) and generates a production playbook.

```
Video → frames (2fps) → audio → transcript → vision analysis → PLAYBOOK.md
```

- Downloads from Instagram Reels, TikTok, YouTube Shorts via HikerAPI + yt-dlp
- Extracts high-density frames for scene-by-scene analysis
- Transcribes audio via Groq/OpenAI Whisper
- Analyzes: shot composition, text overlays, transitions, color palette, audio sync
- Outputs a structured PLAYBOOK.md with editing metrics, frame-by-frame decupagem, and a replicable formula
- **Feeds directly into video-director** (skips Discovery phase)

### `/video-director` — Conversational Video Agent

Guides from "idea" to "rendered video" through 6 phases. The user doesn't need to know React.

| Phase | What happens | Output |
|-------|-------------|--------|
| 1. Discovery | Structured Q&A (one question at a time) | Brief with format, colors, fonts, animations, audio |
| 2. Storyboard | Scene-by-scene plan with timing + audio map | Approved roteiro |
| 3. Scene Builder | Generates React components one scene at a time | `.tsx` files, preview after each |
| 4. Sound Design | Synthesizes audio by code or uses royalty-free | 6 categories: ambient, riser, impact, whoosh, tick, typing |
| 5. Polish | TransitionSeries, timing adjustments, audio sync | Final composition |
| 6. Render | `npx remotion render` with codec/quality options | `.mp4` |

Key behaviors:
- One question at a time (never dumps 10 questions)
- Preview between scenes (`npm start` → check → iterate)
- Generates complete code (user doesn't edit JSX)
- Audio is iterative (render → listen → adjust → repeat)

### `/remotion-video-toolkit` — Remotion Reference

29 rule files covering the full Remotion API:

| Category | Rules |
|----------|-------|
| Motion | animations, timing (spring/easing), sequencing, transitions |
| Text | text-animations (typewriter, highlight), fonts, measuring-text |
| Media | audio, videos, images, assets, gifs, lottie |
| Data | charts, 3D, captions (transcribe, display, import SRT) |
| Build | compositions, rendering (CLI/Node/Lambda), calculate-metadata |
| Utils | tailwind, trimming, measuring-dom-nodes, can-decode |

All video-director code generation follows these rules — no invented patterns.

## Example: Contra Launch Video

The repo includes a complete 34.4s product launch video (1920x1080, 30fps) as a working example.

**13 scenes**, 4 reusable components, progress bar overlay:

```
0:00  LogoReveal ........... sparkle + pill animation
0:01  ContraProfile ........ profile sidebar zoom
0:03  SidebarZoom .......... "Create" dropdown overlay
0:05  ProductPage .......... product UI + share menu
0:07  AnywhereNetwork ...... 10-platform constellation
0:10  ASCIIFace ............ generative ASCII portrait
0:13  ContraFeedCursors .... multi-cursor feed interaction
0:17  AgencySite ........... agency mockup + client logos
0:19  AgentChaos ........... exploding label pills
0:20  AgentsAreToo ......... typewriter text reveal
0:21  SplitViewDemo ........ feed + iMessage split screen
0:27  CheckoutPayment ...... checkout → receipt flow
```

Components: `AnimatedCursor`, `MockBrowser`, `ChatBubble`, `ProgressBar`

## Getting Started

```bash
npm install
npm start          # opens Remotion Studio at localhost:3000
npm run render     # renders out/video.mp4
```

### Render with options

```bash
# High quality
npx remotion render src/index.ts ContraLaunchVideo out/video.mp4 --codec h264 --crf 18

# Quick preview
npx remotion render src/index.ts ContraLaunchVideo out/video.mp4 --crf 28 --concurrency 50%

# With different props
npx remotion render src/index.ts ContraLaunchVideo out/v2.mp4 --props '{"title": "New Title"}'
```

## Project Structure

```
src/
├── index.ts                    # registerRoot
├── Root.tsx                    # Composition registration
├── MainVideo.tsx               # Scene sequencing + audio + progress bar
├── fonts.ts                    # Inter font config (heading/body)
├── scenes/                     # 12 scene components
│   ├── LogoReveal.tsx
│   ├── ContraProfile.tsx
│   └── ...
└── components/                 # 4 reusable components
    ├── AnimatedCursor.tsx
    ├── MockBrowser.tsx
    ├── ChatBubble.tsx
    └── ProgressBar.tsx
public/
└── audio.wav                   # Background audio
.claude/skills/
├── reels-playbook/             # Video extraction + analysis
├── video-director/             # 6-phase production pipeline
└── remotion-video-toolkit/     # 29 Remotion API rules
```

## Stack

- [Remotion](https://remotion.dev) 4.0 — programmatic video in React
- React 19 + TypeScript
- Claude Code skills for AI-assisted production

## Requirements

- Node.js 18+
- ffmpeg (for rendering)
- Claude Code (for skills)
