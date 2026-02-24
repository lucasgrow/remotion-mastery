import { useCurrentFrame, spring, interpolate, useVideoConfig } from "remotion";
import { headingFont } from "../fonts";

// Positions and properties match reference frame layout exactly
// Reference shows: large pills, solid chevron arrows, colors are saturated/bold
// Pills blast in from offscreen/center with spring physics
const AGENTS = [
  // Top area - large pills
  { label: "Liam's Agent",   color: "#5B9BD5", x: 240,   y: 45,   rot: -2,  size: 64, fromX: -400, fromY: -200 },
  { label: "Olivia's Agent", color: "#E8920A", x: 310,   y: 135,  rot: 1,   size: 60, fromX: -200, fromY: -300 },
  { label: "Oliver's Agent", color: "#4CAF50", x: 570,   y: 180,  rot: -1,  size: 56, fromX: 0,    fromY: -400 },
  // Center-left large pill
  { label: "Milo's Agent",   color: "#9B7D2E", x: 600,   y: 275,  rot: 3,   size: 72, fromX: 500,  fromY: 300 },
  // Left side
  { label: "Agent",          color: "#CC3333", x: 140,   y: 240,  rot: 0,   size: 52, fromX: -500, fromY: 0 },
  { label: "Milo's Agent",   color: "#9B5C0F", x: 155,   y: 355,  rot: 2,   size: 56, fromX: -500, fromY: 100 },
  // Center
  { label: "Agent",          color: "#7B5EA7", x: 395,   y: 315,  rot: -2,  size: 60, fromX: 0,    fromY: 400 },
  { label: "Tina's Agent",   color: "#CC3333", x: 390,   y: 430,  rot: 1,   size: 60, fromX: 200,  fromY: 500 },
  { label: "Zara's Agent",   color: "#9B7D2E", x: 235,   y: 520,  rot: -1,  size: 64, fromX: -300, fromY: 500 },
  // Right side — partially visible
  { label: "Oliver's Agen",  color: "#4CAF50", x: 750,   y: 150,  rot: 2,   size: 56, fromX: 800,  fromY: -300 },
  // Extra fillers bleeding off edges
  { label: "Agent",          color: "#CC3333", x: -60,   y: 160,  rot: 0,   size: 52, fromX: -600, fromY: 0 },
  { label: "Agent",          color: "#CC3333", x: -80,   y: 270,  rot: 2,   size: 48, fromX: -600, fromY: 200 },
  { label: "Agent",          color: "#7B5EA7", x: -50,   y: 380,  rot: -2,  size: 52, fromX: -600, fromY: 300 },
  // Right area (partially clipped)
  { label: "Maya's Agent",   color: "#9B7D2E", x: 770,   y: 280,  rot: 1,   size: 68, fromX: 900,  fromY: 0 },
  { label: "Agent",          color: "#E8920A", x: 790,   y: 380,  rot: -1,  size: 52, fromX: 900,  fromY: 200 },
];

// Solid filled chevron (arrow pointing right)
const Arrow: React.FC<{ size: number; color: string }> = ({ size, color }) => {
  const arrowSize = size * 0.55;
  return (
    <svg
      width={arrowSize}
      height={arrowSize}
      viewBox="0 0 24 24"
      style={{ marginLeft: size * 0.15, flexShrink: 0 }}
    >
      <path d="M5 4L19 12L5 20" fill={color} stroke={color} strokeWidth="1" strokeLinejoin="round" />
    </svg>
  );
};

export const AgentChaos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene overall opacity — fades out at end
  const sceneOpacity = interpolate(frame, [22, 30], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: "#f5f5f5",
        position: "relative",
        overflow: "hidden",
        opacity: sceneOpacity,
      }}
    >
      {/* Scale the whole layout to fit 1920x1080 — reference shows left half of frame */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1920,
          height: 1080,
          transform: "scale(2.2)",
          transformOrigin: "0 0",
        }}
      >
        {AGENTS.map((agent, i) => {
          const staggerDelay = i * 1.5;
          const scale = spring({
            frame: frame - staggerDelay,
            fps,
            config: { damping: 9, stiffness: 180, mass: 0.6 },
          });

          // Spring from offscreen position
          const xOffset = interpolate(
            spring({
              frame: frame - staggerDelay,
              fps,
              config: { damping: 10, stiffness: 150, mass: 0.7 },
            }),
            [0, 1],
            [agent.fromX, 0]
          );
          const yOffset = interpolate(
            spring({
              frame: frame - staggerDelay,
              fps,
              config: { damping: 10, stiffness: 150, mass: 0.7 },
            }),
            [0, 1],
            [agent.fromY, 0]
          );

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: agent.x,
                top: agent.y,
                transform: `translate(${xOffset}px, ${yOffset}px) rotate(${agent.rot}deg) scale(${scale})`,
                transformOrigin: "left center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: agent.color,
                  borderRadius: 999,
                  paddingTop: agent.size * 0.22,
                  paddingBottom: agent.size * 0.22,
                  paddingLeft: agent.size * 0.5,
                  paddingRight: agent.size * 0.3,
                  gap: agent.size * 0.15,
                }}
              >
                <span
                  style={{
                    fontFamily: headingFont,
                    fontSize: agent.size,
                    fontWeight: 700,
                    color: "#ffffff",
                    whiteSpace: "nowrap",
                    lineHeight: 1,
                  }}
                >
                  {agent.label}
                </span>
                <Arrow size={agent.size} color="#ffffff" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
