import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { headingFont } from "../fonts";
import { AnimatedCursor } from "../components/AnimatedCursor";

export const LogoReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Card expands from a small icon-sized square to a wide pill
  const cardWidth = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 160, mass: 0.6 },
    from: 180,
    to: 680,
  });

  const cardHeight = 160;

  // Logo scale-in: pops in from 0 at start
  const iconScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.4 },
    from: 0,
    to: 1,
  });

  // Text reveal: letters fade in one by one starting at frame 8
  const letters = "contra".split("");
  const letterStartFrame = 8;
  const letterInterval = 2.5;

  // Cursor: starts at bottom-right of small card, moves down-left as card expands
  // frame_001 (0s): cursor at bottom-right of small card → roughly (1020, 570) in 1920x1080
  // frame_002 (0.5s=15f): cursor below and left of logo → roughly (920, 600)
  const cursorPath = [
    { x: 1020, y: 572, frame: 0 },
    { x: 980, y: 585, frame: 8 },
    { x: 930, y: 600, frame: 15 },
    { x: 910, y: 608, frame: 29 },
  ];

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: "#f5f5f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Expanding card */}
      <div
        style={{
          width: cardWidth,
          height: cardHeight,
          backgroundColor: "#ffffff",
          borderRadius: 28,
          boxShadow:
            "0 4px 24px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)",
          display: "flex",
          alignItems: "center",
          paddingLeft: 32,
          paddingRight: 40,
          gap: 24,
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Sparkle / 4-pointed star icon */}
        <div
          style={{
            transform: `scale(${iconScale})`,
            transformOrigin: "center center",
            flexShrink: 0,
            width: 80,
            height: 80,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            {/* 4-pointed sparkle: thin elongated diamond arms */}
            <path
              d="M40 2 C42.5 28, 52 38, 78 40 C52 42, 42.5 52, 40 78 C37.5 52, 28 42, 2 40 C28 38, 37.5 28, 40 2Z"
              fill="#111111"
            />
          </svg>
        </div>

        {/* "contra" text — letter by letter */}
        <div
          style={{
            display: "flex",
            fontFamily: headingFont,
            fontSize: 72,
            fontWeight: 800,
            color: "#111111",
            letterSpacing: -2,
            lineHeight: 1,
            alignItems: "center",
          }}
        >
          {letters.map((letter, i) => {
            const startAt = letterStartFrame + i * letterInterval;
            const opacity = interpolate(frame, [startAt, startAt + 3], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const translateY = interpolate(
              frame,
              [startAt, startAt + 4],
              [10, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            );
            return (
              <span
                key={i}
                style={{
                  opacity,
                  transform: `translateY(${translateY}px)`,
                  display: "inline-block",
                }}
              >
                {letter}
              </span>
            );
          })}
        </div>
      </div>

      <AnimatedCursor path={cursorPath} color="#000000" startFrame={0} />
    </div>
  );
};
