import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { headingFont } from "../fonts";

// All 10 platforms arranged evenly around a circle
// Angles start at top (-90°) and go clockwise
const PLATFORMS = [
  { name: "Instagram", angle: -90, color: "#E1306C" },
  { name: "Discord", angle: -54, color: "#5865F2" },
  { name: "Telegram", angle: -18, color: "#0088CC" },
  { name: "Figma", angle: 18, color: "#A259FF" },
  { name: "LinkedIn", angle: 54, color: "#0A66C2" },
  { name: "Behance", angle: 90, color: "#1769FF" },
  { name: "Notion", angle: 126, color: "#000000" },
  { name: "X", angle: 162, color: "#000000" },
  { name: "WhatsApp", angle: 198, color: "#25D366" },
  { name: "Web", angle: 234, color: "#555555" },
];

// Orbit radius for icons — all on same circle
const ORBIT_RADIUS = 380;

// Constellation lines: connect each platform to 3-4 others (star polygon pattern)
// Connect i to i+2, i+3, i+4 (mod 10) to create dense star
const LINE_PAIRS: [number, number][] = [];
for (let i = 0; i < 10; i++) {
  LINE_PAIRS.push([i, (i + 2) % 10]);
  LINE_PAIRS.push([i, (i + 3) % 10]);
}
// Deduplicate
const LINES: [number, number][] = [];
const seen = new Set<string>();
for (const [a, b] of LINE_PAIRS) {
  const key = a < b ? `${a}-${b}` : `${b}-${a}`;
  if (!seen.has(key)) {
    seen.add(key);
    LINES.push([a, b]);
  }
}

// Platform SVG logos
const PlatformIcon: React.FC<{ name: string; size: number }> = ({ name, size }) => {
  const s = size * 0.55;
  switch (name) {
    case "Instagram":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="5" stroke="#E1306C" strokeWidth="2" fill="none" />
          <circle cx="12" cy="12" r="5" stroke="#E1306C" strokeWidth="2" fill="none" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="#E1306C" />
        </svg>
      );
    case "Discord":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#5865F2">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.03.056a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      );
    case "Telegram":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#0088CC">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.17 13.367l-2.96-.924c-.643-.204-.658-.643.136-.953l11.57-4.461c.537-.194 1.006.131.978.192z" />
        </svg>
      );
    case "Figma":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24">
          <path d="M8 24c2.208 0 4-1.792 4-4v-4H8c-2.208 0-4 1.792-4 4s1.792 4 4 4z" fill="#0ACF83" />
          <path d="M4 12c0-2.208 1.792-4 4-4h4v8H8c-2.208 0-4-1.792-4-4z" fill="#A259FF" />
          <path d="M4 4c0-2.208 1.792-4 4-4h4v8H8C5.792 8 4 6.208 4 4z" fill="#F24E1E" />
          <path d="M12 0h4c2.208 0 4 1.792 4 4s-1.792 4-4 4h-4V0z" fill="#FF7262" />
          <path d="M20 12c0 2.208-1.792 4-4 4s-4-1.792-4-4 1.792-4 4-4 4 1.792 4 4z" fill="#1ABCFE" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#0A66C2">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "Behance":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#1769FF">
          <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.65.673 1.43.673 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.7.758-.63.156-1.3.235-2.003.235H0V4.504h6.938zm-.34 5.63c.584 0 1.056-.14 1.415-.42.36-.28.54-.72.54-1.31 0-.33-.06-.6-.18-.82-.12-.22-.29-.39-.5-.51-.21-.12-.45-.2-.72-.25-.27-.04-.55-.06-.84-.06H3.5v3.37h3.1zm.16 5.87c.32 0 .616-.03.89-.09s.51-.16.716-.31c.21-.14.37-.34.49-.58.12-.24.18-.55.18-.92 0-.73-.2-1.26-.602-1.56-.4-.3-.93-.45-1.59-.45H3.5v3.91h3.258zm8.938-1.49c.34.33.82.5 1.44.5.45 0 .84-.11 1.16-.34.32-.23.52-.48.6-.74h2.56c-.41 1.28-1.04 2.19-1.89 2.73-.84.54-1.86.82-3.05.82-.83 0-1.57-.13-2.24-.4-.67-.27-1.24-.65-1.71-1.14-.46-.5-.82-1.09-1.07-1.77-.24-.68-.37-1.43-.37-2.26 0-.8.13-1.54.38-2.22.26-.68.62-1.27 1.09-1.76.47-.5 1.03-.88 1.69-1.16.66-.28 1.39-.42 2.19-.42.9 0 1.69.17 2.37.51.68.34 1.24.8 1.67 1.38.44.58.75 1.25.94 2 .19.75.26 1.54.22 2.37h-7.63c.04.73.28 1.28.62 1.61zm2.98-4.37c-.27-.3-.69-.46-1.26-.46-.37 0-.68.06-.93.19-.25.12-.45.28-.61.47-.15.19-.26.39-.33.61-.07.22-.11.42-.13.62h3.76c-.09-.61-.24-1.13-.5-1.43zM15.68 4.5h5.51v1.36h-5.51z" />
        </svg>
      );
    case "Notion":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#000">
          <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.14c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" />
        </svg>
      );
    case "X":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#000">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.736l7.73-8.835L1.254 2.25H8.08l4.259 5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "WhatsApp":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#25D366">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
        </svg>
      );
    case "Web":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 1 0 20M12 2a14.5 14.5 0 0 0 0 20M2 12h20" />
        </svg>
      );
    default:
      return null;
  }
};

const FULL_TEXT = "Anywhere";

export const AnywhereNetwork: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cx = 960;
  const cy = 540;

  // Zoom out: starts zoomed in, quickly reveals full circle
  const zoomScale = interpolate(frame, [0, 20], [2.0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });

  // Fade out near end of scene (75 frames)
  const sceneOpacity = interpolate(frame, [60, 74], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Typewriter for "Anywhere" — character by character
  const charsVisible = interpolate(frame, [5, 30], [0, FULL_TEXT.length], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Constellation lines draw in
  const linesProgress = interpolate(frame, [5, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Circle visible immediately — zoom-out handles the reveal
  const circleScale = 1;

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
      {/* Zoom container */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${zoomScale})`,
          transformOrigin: "center center",
        }}
      >
        {/* Single large outer circle */}
        <div
          style={{
            position: "absolute",
            left: cx - ORBIT_RADIUS - 60,
            top: cy - ORBIT_RADIUS - 60,
            width: (ORBIT_RADIUS + 60) * 2,
            height: (ORBIT_RADIUS + 60) * 2,
            borderRadius: "50%",
            border: "2px solid rgba(0,0,0,0.25)",
            transform: `scale(${circleScale})`,
          }}
        />

        {/* Constellation lines — star polygon pattern */}
        <svg
          width={1920}
          height={1080}
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          {LINES.map(([a, b], idx) => {
            const pA = PLATFORMS[a];
            const pB = PLATFORMS[b];
            const x1 = cx + Math.cos((pA.angle * Math.PI) / 180) * ORBIT_RADIUS;
            const y1 = cy + Math.sin((pA.angle * Math.PI) / 180) * ORBIT_RADIUS;
            const x2 = cx + Math.cos((pB.angle * Math.PI) / 180) * ORBIT_RADIUS;
            const y2 = cy + Math.sin((pB.angle * Math.PI) / 180) * ORBIT_RADIUS;

            const lineT = interpolate(
              linesProgress,
              [idx / LINES.length, Math.min((idx + 1) / LINES.length + 0.15, 1)],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );

            return (
              <line
                key={`line-${idx}`}
                x1={x1}
                y1={y1}
                x2={x1 + (x2 - x1) * lineT}
                y2={y1 + (y2 - y1) * lineT}
                stroke="rgba(0,0,0,0.18)"
                strokeWidth={1.5}
              />
            );
          })}
        </svg>

        {/* Platform icon circles */}
        {PLATFORMS.map((p, i) => {
          const x = cx + Math.cos((p.angle * Math.PI) / 180) * ORBIT_RADIUS;
          const y = cy + Math.sin((p.angle * Math.PI) / 180) * ORBIT_RADIUS;
          const iconSize = 72;

          const iconSpring = spring({
            frame: frame - 3 - i * 0.8,
            fps,
            config: { damping: 12, stiffness: 160, mass: 0.7 },
          });

          return (
            <div
              key={`icon-${i}`}
              style={{
                position: "absolute",
                left: x - iconSize / 2,
                top: y - iconSize / 2,
                width: iconSize,
                height: iconSize,
                borderRadius: "50%",
                backgroundColor: "#ffffff",
                border: "1.5px solid rgba(0,0,0,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${iconSpring})`,
                boxShadow: "0 2px 10px rgba(0,0,0,0.10)",
              }}
            >
              <PlatformIcon name={p.name} size={iconSize} />
            </div>
          );
        })}

        {/* Center "Anywhere" text — typewriter reveal */}
        <div
          style={{
            position: "absolute",
            left: cx - 300,
            top: cy - 50,
            width: 600,
            textAlign: "center",
            fontFamily: headingFont,
            fontSize: 96,
            fontWeight: 400,
            color: "#111111",
            letterSpacing: -1,
            whiteSpace: "nowrap",
          }}
        >
          {FULL_TEXT.slice(0, Math.floor(charsVisible))}
          {/* Blinking cursor during typewriter */}
          {charsVisible < FULL_TEXT.length && (
            <span
              style={{
                opacity: Math.floor(frame / 6) % 2 === 0 ? 1 : 0,
                color: "#111",
              }}
            >
              |
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
