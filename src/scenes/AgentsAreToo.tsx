import { useCurrentFrame, interpolate, useVideoConfig } from "remotion";
import { headingFont } from "../fonts";

const FULL_TEXT = "Agents are too";

export const AgentsAreToo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps: _fps } = useVideoConfig();

  // Character-by-character typewriter
  // 45 frames total = ~1.5s
  // Characters reveal over first ~20 frames, then hold, then fade to gray
  const charsVisible = interpolate(frame, [0, 20], [0, FULL_TEXT.length], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const visibleCount = Math.min(Math.ceil(charsVisible), FULL_TEXT.length);

  // Text color: starts black (#111), fades to gray (#999) after full reveal
  const fadeStart = 25;
  const fadeEnd = 42;
  const grayAmount = interpolate(frame, [fadeStart, fadeEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Black (#111) to gray (#999)
  const rVal = Math.round(17 + grayAmount * (153 - 17));
  const gVal = Math.round(17 + grayAmount * (153 - 17));
  const bVal = Math.round(17 + grayAmount * (153 - 17));
  const textColor = `rgb(${rVal},${gVal},${bVal})`;

  // Scene fade in
  const sceneOpacity = interpolate(frame, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Render characters one by one with the last one having a slight fade-in
  const chars = FULL_TEXT.split("");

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
        opacity: sceneOpacity,
      }}
    >
      {/* Centered text — single line, thin weight, large size */}
      <div
        style={{
          fontFamily: headingFont,
          fontSize: 120,
          fontWeight: 300,
          color: textColor,
          letterSpacing: -1,
          whiteSpace: "nowrap",
          display: "flex",
        }}
      >
        {chars.map((char, i) => {
          const isVisible = i < visibleCount;
          // Last visible char gets a slight opacity flicker as it "types in"
          const isLastVisible = i === visibleCount - 1;
          const lastCharProgress = charsVisible - Math.floor(charsVisible);
          const charOpacity = isVisible
            ? isLastVisible
              ? interpolate(lastCharProgress, [0, 0.4], [0.5, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              : 1
            : 0;

          return (
            <span
              key={i}
              style={{
                opacity: charOpacity,
                display: "inline-block",
                // Spaces need explicit width
                minWidth: char === " " ? "0.28em" : undefined,
              }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          );
        })}
      </div>
    </div>
  );
};
