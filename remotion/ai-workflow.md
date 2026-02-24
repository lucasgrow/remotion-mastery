# Remotion AI/Agent Workflow

## Install Remotion Skill

The `remotion-video-toolkit` skill teaches an AI agent how to use Remotion (29 rules + 3 TSX examples).

In Claude Code:
```
/install-skill remotion-video-toolkit
```

The skill covers: animations, timing, sequencing, transitions, compositions, rendering, text animations, fonts, charts, 3D, Lottie, captions, Tailwind, media parsing, and more.

## AI-Friendly Documentation

Three ways to access Remotion docs for AI:

1. **Markdown URLs**: append `.md` to any doc URL
   ```
   remotion.dev/docs/player.md
   remotion.dev/docs/interpolate.md
   remotion.dev/docs/spring.md
   ```

2. **Copy button**: doc pages have a copy-as-markdown button

3. **Accept header**: `Accept: text/markdown` returns markdown instead of HTML

## Prompt Patterns

From remotion.dev/docs/ai — example prompts to give an agent:

- "Create a 30-second video with a title card, three content slides, and an outro"
- "Add a fade-in animation to the text over 1 second"
- "Make the logo bounce in using a spring animation"
- "Add background music that fades in over 2 seconds"
- "Create a bar chart that animates in with staggered bars"
- "Add a typewriter effect to this text"
- "Transition between scenes using a slide from the right"
- "Make this text highlight word by word"
- "Add a progress bar at the bottom of the video"
- "Create a countdown timer from 10 to 0"
- "Add particle effects in the background"
- "Make elements stagger in one by one with a 5-frame delay"

## @daumantasbanys Workflow (Figma MCP + Remotion)

Full production workflow from X thread (Feb 2026):

### 1. Ideate script with AI
Find product launch videos you like, analyze them with an AI that accepts video uploads. Get inspiration for structure and tone.

### 2. Design key scenes in Figma
Create visual direction and tone. **Important**: keep elements you want to animate in **separate frames** — one Figma frame per animation target.

### 3. Set up Remotion + agent
```bash
npx create-video@latest
# Open terminal in code editor
# Launch Claude Code or Codex CLI
# Install remotion-video-toolkit skill
```

### 4. Prompt scene by scene
Use Remotion's preview (`npm start`) to view outputs as you iterate.

### Tips from the thread
- **Animate one scene at a time** — reference only one Figma frame per prompt
- **Install framer-motion** for smoother animations (ask agent to use it)
- **Extract beats from music** and ask AI to match transitions to beats
- Start with the visual structure, then layer in animations, then audio

## Workflow: From Zero to Rendered Video

```
1. npx create-video@latest my-video
2. Design scenes (Figma, sketches, or describe in words)
3. For each scene:
   a. Create React component
   b. Add animations (interpolate/spring)
   c. Preview with npm start
4. Compose scenes with <Sequence> or <TransitionSeries>
5. Add audio (background + effects)
6. Render: npx remotion render src/index.ts MyComp out/video.mp4
```

## Agent Best Practices

- **One scene at a time**: don't try to build entire video in one prompt
- **Always specify duration**: "make this 3 seconds at 30fps" = 90 frames
- **Reference the skill**: the agent should follow remotion-video-toolkit rules
- **Use Composition defaults**: set fps/dimensions once, derive in components
- **Static assets in public/**: always access via `staticFile()`
- **Test in preview**: `npm start` opens Studio with hot reload
- **Props for variation**: use `defaultProps` + `--props` for parameterized renders
