import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

type CursorPosition = { x: number; y: number; frame: number };

type AnimatedCursorProps = {
  path: CursorPosition[];
  color?: string;
  label?: string;
  startFrame?: number;
};

export const AnimatedCursor: React.FC<AnimatedCursorProps> = ({
  path,
  color = "#000000",
  label,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - startFrame;

  if (localFrame < 0 || path.length === 0) return null;

  const frames = path.map((p) => p.frame);
  const xs = path.map((p) => p.x);
  const ys = path.map((p) => p.y);

  const x = interpolate(localFrame, frames, xs, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(localFrame, frames, ys, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(localFrame, [0, fps * 0.2], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity,
        zIndex: 1000,
        pointerEvents: "none",
      }}
    >
      {/* Cursor arrow SVG */}
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        style={{ filter: "drop-shadow(1px 2px 2px rgba(0,0,0,0.3))" }}
      >
        <path
          d="M5 3L19 12L12 13L9 20L5 3Z"
          fill={color}
          stroke="white"
          strokeWidth="1.5"
        />
      </svg>
      {/* Label pill */}
      {label && (
        <div
          style={{
            position: "absolute",
            left: 16,
            top: 16,
            backgroundColor: color,
            color: "white",
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
            fontSize: 13,
            padding: "4px 12px",
            borderRadius: 20,
            whiteSpace: "nowrap",
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};
