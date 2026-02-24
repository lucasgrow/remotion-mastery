import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { headingFont, bodyFont } from "./fonts";

type SceneNameProps = {
  title: string;
  subtitle?: string;
};

export const SceneName: React.FC<SceneNameProps> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fade in over 1 second
  const opacity = interpolate(frame, [0, fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Spring scale for title
  const scale = spring({
    frame,
    fps,
    config: { damping: 200 },
  });

  // Subtitle enters with delay
  const subtitleOpacity = interpolate(frame, [fps * 0.5, fps * 1.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f0f0f",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          fontFamily: headingFont,
          fontWeight: 800,
          color: "white",
          fontSize: 72,
          opacity,
          transform: `scale(${scale})`,
          margin: 0,
        }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          style={{
            fontFamily: bodyFont,
            fontWeight: 400,
            color: "rgba(255, 255, 255, 0.7)",
            fontSize: 28,
            opacity: subtitleOpacity,
            marginTop: 16,
          }}
        >
          {subtitle}
        </p>
      )}
    </AbsoluteFill>
  );
};
