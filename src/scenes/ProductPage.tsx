import { useCurrentFrame, interpolate, useVideoConfig } from "remotion";
import { headingFont, bodyFont } from "../fonts";
import { MockBrowser } from "../components/MockBrowser";
import { AnimatedCursor } from "../components/AnimatedCursor";

// Hex/diamond pattern for blue card background
const HexPattern: React.FC = () => (
  <svg
    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.18 }}
    viewBox="0 0 340 260"
    preserveAspectRatio="xMidYMid slice"
  >
    {/* Diagonal diamond/hex grid pattern */}
    {[...Array(6)].map((_, row) =>
      [...Array(8)].map((_, col) => {
        const x = col * 48 + (row % 2 === 0 ? 0 : 24);
        const y = row * 42;
        return (
          <rect
            key={`${row}-${col}`}
            x={x}
            y={y}
            width={32}
            height={32}
            rx={4}
            transform={`rotate(45 ${x + 16} ${y + 16})`}
            fill="none"
            stroke="white"
            strokeWidth={1.5}
          />
        );
      })
    )}
  </svg>
);

// SoloTech logo (stylized S with cross shape)
const SoloTechLogo: React.FC<{ size?: number }> = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <path
      d="M12 8 L20 8 L20 20 L32 20 L32 12 L40 12 L40 28 L28 28 L28 40 L20 40 L20 28 L8 28 L8 20 L20 20"
      stroke="white"
      strokeWidth="3"
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M8 20 L20 20 L20 8"
      stroke="white"
      strokeWidth="3"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

// Chain link icon
const LinkIcon: React.FC<{ size?: number; color?: string }> = ({ size = 16, color = "#555" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

// Three dots icon
const DotsIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#555">
    <circle cx="5" cy="12" r="2" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="19" cy="12" r="2" />
  </svg>
);

// Star icon
const StarIcon: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#1a1a1a">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

// Tag pill
const TagPill: React.FC<{ label: string }> = ({ label }) => (
  <div
    style={{
      padding: "5px 14px",
      backgroundColor: "#f4f4f4",
      borderRadius: 20,
      border: "1px solid #e8e8e8",
      fontFamily: bodyFont,
      fontSize: 12,
      fontWeight: 500,
      color: "#444",
      whiteSpace: "nowrap",
    }}
  >
    {label}
  </div>
);

// Creator avatar placeholder (gradient circle matching reference brown/warm tones)
const CreatorAvatar: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: "linear-gradient(135deg, #c8956c 0%, #a0714f 50%, #8b5e3c 100%)",
      flexShrink: 0,
      overflow: "hidden",
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
    }}
  >
    {/* Simple silhouette */}
    <div
      style={{
        width: size * 0.55,
        height: size * 0.55,
        borderRadius: "50%",
        backgroundColor: "rgba(255,255,255,0.3)",
        marginBottom: -size * 0.05,
      }}
    />
  </div>
);

// Small creator avatar for title row
const TitleAvatar: React.FC<{ size?: number }> = ({ size = 28 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: "linear-gradient(135deg, #c8956c 0%, #a0714f 50%, #8b5e3c 100%)",
      flexShrink: 0,
    }}
  />
);

export const ProductPage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slight zoom over 75 frames (2.5s at 30fps)
  const scale = interpolate(frame, [0, 74], [1, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const entryOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cursor: plain black arrow, moves to "..." button (top-right of title row)
  // Left col: padding-left 32, width 370. Dots btn (30px) at right edge.
  // Dots center x ≈ 32 + 370 - 15 = 387
  // Dots center y ≈ 38(chrome) + 24(padding) + 15(btn center) = 77
  const cursorPath = [
    { x: 600, y: 300, frame: 0 },    // start mid-page
    { x: 480, y: 200, frame: 10 },   // moving toward title row
    { x: 400, y: 110, frame: 22 },   // approaching share icons
    { x: 393, y: 77, frame: 32 },    // on "..." button
    { x: 393, y: 77, frame: 74 },    // stays on button
  ];

  // Dropdown appears after cursor reaches share icon (~frame 35)
  const dropdownFrame = 36;
  const dropdownOpacity = interpolate(
    frame,
    [dropdownFrame, dropdownFrame + 6],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const dropdownTranslateY = interpolate(
    frame,
    [dropdownFrame, dropdownFrame + 7],
    [-8, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const showDropdown = frame >= dropdownFrame;

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: "#ebebeb",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        opacity: entryOpacity,
      }}
    >
      {/* Subtle dot grid pattern on background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle, #ccc 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          opacity: 0.5,
        }}
      />

      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          position: "relative",
        }}
      >
        <MockBrowser width={1100} height={650}>
          {/* Browser chrome */}
          <div
            style={{
              height: 38,
              backgroundColor: "#f7f7f7",
              borderBottom: "1px solid #e2e2e2",
              display: "flex",
              alignItems: "center",
              padding: "0 14px",
              gap: 7,
              flexShrink: 0,
            }}
          >
            <div style={{ width: 11, height: 11, borderRadius: "50%", backgroundColor: "#ff5f57" }} />
            <div style={{ width: 11, height: 11, borderRadius: "50%", backgroundColor: "#febc2e" }} />
            <div style={{ width: 11, height: 11, borderRadius: "50%", backgroundColor: "#28c840" }} />
            <div
              style={{
                flex: 1,
                height: 22,
                backgroundColor: "#fff",
                borderRadius: 6,
                marginLeft: 10,
                display: "flex",
                alignItems: "center",
                paddingLeft: 10,
                fontFamily: bodyFont,
                fontSize: 11,
                color: "#aaa",
              }}
            >
              contra.com/gizem_akdag/solotech-ai-brand-kit
            </div>
          </div>

          {/* Page content */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#fff",
              display: "flex",
              padding: "24px 32px",
              gap: 40,
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* LEFT COLUMN */}
            <div
              style={{
                width: 370,
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                gap: 0,
              }}
            >
              {/* Title row: avatar + title/subtitle + share icons */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  marginBottom: 14,
                  position: "relative",
                }}
              >
                <TitleAvatar size={36} />
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: bodyFont,
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#1a1a1a",
                      lineHeight: 1.3,
                    }}
                  >
                    SoloTech - AI Brand Kit
                  </div>
                  <div
                    style={{
                      fontFamily: bodyFont,
                      fontSize: 11,
                      fontWeight: 400,
                      color: "#888",
                      marginTop: 1,
                    }}
                  >
                    Gizem Akdag
                  </div>
                </div>
                {/* Share icon + dots — top right of title row */}
                <div style={{ display: "flex", alignItems: "center", gap: 6, position: "relative" }}>
                  {/* Chain link button */}
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      border: "1px solid #e0e0e0",
                      backgroundColor: "#fafafa",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                    }}
                  >
                    <LinkIcon size={14} color="#666" />

                    {/* Dropdown — appears below this button */}
                    {showDropdown && (
                      <div
                        style={{
                          position: "absolute",
                          top: "calc(100% + 6px)",
                          left: -8,
                          opacity: dropdownOpacity,
                          transform: `translateY(${dropdownTranslateY}px)`,
                          backgroundColor: "#fff",
                          borderRadius: 10,
                          boxShadow: "0 6px 20px rgba(0,0,0,0.14)",
                          border: "1px solid #e8e8e8",
                          width: 190,
                          overflow: "hidden",
                          zIndex: 50,
                        }}
                      >
                        <div
                          style={{
                            padding: "10px 14px",
                            fontFamily: bodyFont,
                            fontSize: 13,
                            fontWeight: 500,
                            color: "#1a1a1a",
                            borderBottom: "1px solid #f2f2f2",
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                          }}
                        >
                          <LinkIcon size={13} color="#555" />
                          Copy product link
                        </div>
                        <div
                          style={{
                            padding: "10px 14px",
                            fontFamily: bodyFont,
                            fontSize: 13,
                            fontWeight: 500,
                            color: "#1a1a1a",
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                          }}
                        >
                          <LinkIcon size={13} color="#555" />
                          Copy checkout link
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Three dots button */}
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      border: "1px solid #e0e0e0",
                      backgroundColor: "#fafafa",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <DotsIcon size={14} />
                  </div>
                </div>
              </div>

              {/* Blue product card */}
              <div
                style={{
                  width: 370,
                  height: 270,
                  backgroundColor: "#3B82F6",
                  borderRadius: 12,
                  position: "relative",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <HexPattern />

                {/* Top row: AI BRAND KIT + 30+ DESIGN ITEMS pill */}
                <div
                  style={{
                    position: "absolute",
                    top: 18,
                    left: 18,
                    right: 18,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      fontFamily: headingFont,
                      fontSize: 13,
                      fontWeight: 800,
                      color: "#fff",
                      letterSpacing: 1.5,
                      textTransform: "uppercase",
                    }}
                  >
                    AI BRAND KIT
                  </div>
                  <div
                    style={{
                      padding: "4px 10px",
                      backgroundColor: "rgba(255,255,255,0.2)",
                      borderRadius: 20,
                      border: "1px solid rgba(255,255,255,0.4)",
                      display: "flex",
                      alignItems: "center",
                      gap: 3,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: headingFont,
                        fontSize: 14,
                        fontWeight: 900,
                        color: "#fff",
                      }}
                    >
                      30+
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
                      <span
                        style={{
                          fontFamily: bodyFont,
                          fontSize: 8,
                          fontWeight: 700,
                          color: "rgba(255,255,255,0.9)",
                          letterSpacing: 0.5,
                          textTransform: "uppercase",
                        }}
                      >
                        DESIGN
                      </span>
                      <span
                        style={{
                          fontFamily: bodyFont,
                          fontSize: 8,
                          fontWeight: 700,
                          color: "rgba(255,255,255,0.9)",
                          letterSpacing: 0.5,
                          textTransform: "uppercase",
                        }}
                      >
                        ITEMS
                      </span>
                    </div>
                  </div>
                </div>

                {/* Center: SoloTech logo mark + text */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 28,
                    left: 18,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  {/* Logo mark: stylized cross/S shape */}
                  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                    {/* Stylized angular logo matching reference */}
                    <path
                      d="M6 16 L16 16 L16 6 L28 6 L28 16 L38 16 L38 28 L28 28 L28 38 L16 38 L16 28 L6 28 Z"
                      stroke="white"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    <path d="M16 16 L28 16 L28 28 L16 28 Z" fill="white" opacity="0.15" />
                  </svg>
                  <span
                    style={{
                      fontFamily: headingFont,
                      fontSize: 32,
                      fontWeight: 900,
                      color: "#fff",
                      fontStyle: "italic",
                      letterSpacing: -0.5,
                    }}
                  >
                    SoloTech
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                paddingTop: 50,
                gap: 0,
              }}
            >
              {/* GET IT FOR + price */}
              <div style={{ marginBottom: 16 }}>
                <div
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 10,
                    fontWeight: 600,
                    color: "#aaa",
                    letterSpacing: 1.2,
                    textTransform: "uppercase",
                    marginBottom: 4,
                    textAlign: "center",
                  }}
                >
                  GET IT FOR
                </div>
                <div
                  style={{
                    fontFamily: headingFont,
                    fontSize: 32,
                    fontWeight: 800,
                    color: "#1a1a1a",
                    letterSpacing: -0.5,
                    textAlign: "center",
                  }}
                >
                  $1,000.00
                </div>
              </div>

              {/* Buy button */}
              <div
                style={{
                  padding: "13px 0",
                  backgroundColor: "#1a1a2e",
                  borderRadius: 40,
                  textAlign: "center",
                  fontFamily: bodyFont,
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#fff",
                  marginBottom: 22,
                }}
              >
                Buy
              </div>

              {/* TAGS */}
              <div style={{ marginBottom: 22 }}>
                <div
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 10,
                    fontWeight: 600,
                    color: "#bbb",
                    letterSpacing: 1.2,
                    textTransform: "uppercase",
                    textAlign: "center",
                    marginBottom: 10,
                  }}
                >
                  TAGS
                </div>
                <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
                  <TagPill label="Tech" />
                  <TagPill label="For Designers" />
                  <TagPill label="Branding" />
                </div>
              </div>

              {/* Divider */}
              <div style={{ height: 1, backgroundColor: "#f0f0f0", marginBottom: 22 }} />

              {/* PRODUCT CREATED BY */}
              <div>
                <div
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 10,
                    fontWeight: 600,
                    color: "#bbb",
                    letterSpacing: 1.2,
                    textTransform: "uppercase",
                    marginBottom: 14,
                  }}
                >
                  PRODUCT CREATED BY
                </div>

                {/* Creator row */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 20,
                  }}
                >
                  <CreatorAvatar size={44} />
                  <div>
                    <div
                      style={{
                        fontFamily: bodyFont,
                        fontSize: 14,
                        fontWeight: 600,
                        color: "#1a1a1a",
                        marginBottom: 2,
                      }}
                    >
                      Gizem Akdag
                    </div>
                    <div
                      style={{
                        fontFamily: bodyFont,
                        fontSize: 12,
                        color: "#888",
                      }}
                    >
                      Ankara, Turkey
                    </div>
                  </div>
                </div>

                {/* Rating + Followers */}
                <div style={{ display: "flex", gap: 32 }}>
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                        marginBottom: 2,
                      }}
                    >
                      <StarIcon size={13} />
                      <span
                        style={{
                          fontFamily: headingFont,
                          fontSize: 16,
                          fontWeight: 700,
                          color: "#1a1a1a",
                        }}
                      >
                        5.00
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: bodyFont,
                        fontSize: 10,
                        fontWeight: 500,
                        color: "#aaa",
                        letterSpacing: 0.5,
                      }}
                    >
                      Rating
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: headingFont,
                        fontSize: 16,
                        fontWeight: 700,
                        color: "#1a1a1a",
                        marginBottom: 2,
                      }}
                    >
                      35
                    </div>
                    <div
                      style={{
                        fontFamily: bodyFont,
                        fontSize: 10,
                        fontWeight: 500,
                        color: "#aaa",
                        letterSpacing: 0.5,
                      }}
                    >
                      Followers
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MockBrowser>

        {/* Cursor inside transform so it scales with content */}
        <AnimatedCursor path={cursorPath} color="#000000" startFrame={0} />
      </div>
    </div>
  );
};
