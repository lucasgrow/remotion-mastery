import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

type Section = {
  label: string;
  color: string;
  startFrame: number;
  endFrame: number;
};

type ProgressBarProps = {
  sections: Section[];
  totalFrames: number;
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  sections,
  totalFrames,
}) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();

  const barWidth = width - 360;
  const barX = 180;
  const playheadX = barX + (frame / totalFrames) * barWidth;

  // Tick marks
  const ticks: number[] = [];
  for (let i = 0; i < totalFrames; i += 3) {
    ticks.push(i);
  }

  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 80,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        paddingBottom: 8,
      }}
    >
      {/* Section labels */}
      <div
        style={{
          display: "flex",
          gap: 4,
          marginLeft: barX,
          width: barWidth,
          height: 48,
        }}
      >
        {sections.map((section, i) => {
          const sectionWidth =
            ((section.endFrame - section.startFrame) / totalFrames) * barWidth;
          const isActive =
            frame >= section.startFrame && frame < section.endFrame;
          return (
            <div
              key={i}
              style={{
                width: sectionWidth,
                height: "100%",
                backgroundColor: isActive ? section.color : "#e8e8e8",
                borderRadius: 6,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Inter, sans-serif",
                fontSize: 14,
                fontWeight: 500,
                color: isActive ? "#333" : "#999",
                transition: "none",
              }}
            >
              {section.label}
            </div>
          );
        })}
      </div>

      {/* Tick marks bar */}
      <div
        style={{
          position: "relative",
          height: 12,
          marginLeft: barX,
          width: barWidth,
          display: "flex",
          alignItems: "center",
        }}
      >
        {ticks.map((t, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: (t / totalFrames) * barWidth,
              width: 1,
              height: t % 15 === 0 ? 8 : 4,
              backgroundColor: t < frame ? "#666" : "#ccc",
            }}
          />
        ))}
        {/* Playhead */}
        <div
          style={{
            position: "absolute",
            left: playheadX - barX,
            top: -20,
            width: 2,
            height: 28,
            backgroundColor: "#2563eb",
            borderRadius: 1,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: playheadX - barX - 3,
            top: 8,
            width: 8,
            height: 8,
            backgroundColor: "#2563eb",
            borderRadius: "50%",
          }}
        />
      </div>
    </div>
  );
};
