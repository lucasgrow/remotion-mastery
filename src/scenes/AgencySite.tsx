import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { headingFont, bodyFont } from "../fonts";
import { AnimatedCursor } from "../components/AnimatedCursor";
import { MockBrowser } from "../components/MockBrowser";

const NAV_ITEMS = ["SERVICES", "CASE STUDIES", "TESTIMONIALS", "PRICING"];

const LOGOS_ROW1 = [
  { name: "orchestra", icon: "🎵" },
  { name: "hospitable", icon: "🏠" },
  { name: "Juicebox", icon: "🧃" },
  { name: "netcraft", icon: "⚡" },
  { name: "Mine", icon: "◆" },
  { name: "AstroNexus", icon: "✦" },
];
const LOGOS_ROW2 = [
  { name: "kira", icon: "⬛" },
  { name: "Flow", icon: "✕" },
  { name: "VONLYVIDEO", icon: "▶" },
  { name: "Framer", icon: "◈" },
  { name: "contra", icon: "◆" },
  { name: "TeachFX", icon: "◉" },
];

// The agency site embedded preview
const AgencySitePreview: React.FC = () => (
  <div
    style={{
      border: "1px solid #e8e8e8",
      borderRadius: 8,
      overflow: "hidden",
      backgroundColor: "#fff",
      fontFamily: bodyFont,
    }}
  >
    {/* Mini browser chrome */}
    <div
      style={{
        backgroundColor: "#f7f7f7",
        borderBottom: "1px solid #ebebeb",
        padding: "8px 12px",
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      {/* Crescent logo */}
      <div
        style={{
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: "conic-gradient(#111 0deg 200deg, transparent 200deg)",
          flexShrink: 0,
        }}
      />
      {/* Nav items */}
      <div style={{ display: "flex", gap: 16, flex: 1 }}>
        {NAV_ITEMS.map((item) => (
          <span key={item} style={{ fontSize: 9, color: "#888", fontWeight: 500, letterSpacing: 0.3 }}>
            {item}
          </span>
        ))}
      </div>
      <div
        style={{
          fontSize: 9,
          fontWeight: 600,
          color: "#fff",
          backgroundColor: "#111",
          padding: "3px 10px",
          borderRadius: 10,
          whiteSpace: "nowrap",
        }}
      >
        GET IN TOUCH
      </div>
    </div>

    {/* Hero */}
    <div
      style={{
        padding: "28px 40px 20px",
        textAlign: "center",
        backgroundColor: "#fff",
      }}
    >
      {/* Small badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
          fontSize: 9,
          color: "#aaa",
          marginBottom: 16,
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#3b82f6", opacity: 0.6 }} />
        <span>4.89 · 15 reviews</span>
      </div>

      <h2
        style={{
          fontFamily: headingFont,
          fontSize: 30,
          fontWeight: 800,
          color: "#000",
          lineHeight: 1.15,
          margin: "0 0 12px 0",
          letterSpacing: -0.8,
        }}
      >
        The Framer partner your
        <br />
        marketing team deserves
      </h2>
      <p
        style={{
          fontFamily: bodyFont,
          fontSize: 10,
          color: "#777",
          lineHeight: 1.6,
          margin: "0 0 16px 0",
          maxWidth: 420,
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        We help design and marketing teams build, migrate, and scale Framer sites
        with clean architecture, strong performance, and zero SEO surprises.
      </p>

      {/* CTAs */}
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 24 }}>
        <div
          style={{
            backgroundColor: "#000",
            color: "#fff",
            padding: "7px 18px",
            borderRadius: 20,
            fontSize: 10,
            fontWeight: 700,
          }}
        >
          GET IN TOUCH
        </div>
        <div
          style={{
            border: "1.5px solid #ddd",
            color: "#555",
            padding: "7px 18px",
            borderRadius: 20,
            fontSize: 10,
            fontWeight: 600,
          }}
        >
          CASE STUDIES
        </div>
      </div>

      {/* Trusted by */}
      <div
        style={{
          fontSize: 9,
          fontWeight: 600,
          color: "#bbb",
          letterSpacing: 1.2,
          marginBottom: 14,
          textTransform: "uppercase",
        }}
      >
        TRUSTED BY STARTUPS AND ENTERPRISE TEAMS ALIKE
      </div>

      {/* Logo row 1 */}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 24, marginBottom: 12 }}>
        {LOGOS_ROW1.map((l) => (
          <div
            key={l.name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              fontSize: 10,
              color: "#666",
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ fontSize: 11, opacity: 0.6 }}>{l.icon}</span>
            {l.name}
          </div>
        ))}
      </div>

      {/* Logo row 2 */}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 24 }}>
        {LOGOS_ROW2.map((l) => (
          <div
            key={l.name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              fontSize: 10,
              color: "#666",
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ fontSize: 11, opacity: 0.6 }}>{l.icon}</span>
            {l.name}
          </div>
        ))}
      </div>
    </div>
  </div>
);

// The Contra post containing the agency site announcement
const ContraPostPage: React.FC<{ scrollY: number }> = ({ scrollY }) => (
  <div
    style={{
      flex: 1,
      overflow: "hidden",
      backgroundColor: "#fff",
      fontFamily: bodyFont,
    }}
  >
    <div style={{ transform: `translateY(${scrollY}px)` }}>
      {/* Post author row */}
      <div
        style={{
          padding: "20px 24px 16px",
          display: "flex",
          alignItems: "flex-start",
          gap: 14,
          borderBottom: "1px solid #f5f5f5",
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: "50%",
            backgroundColor: "#1a1a2e",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            fontWeight: 700,
            color: "#fff",
            fontSize: 13,
          }}
        >
          MC
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <span style={{ fontWeight: 700, fontSize: 14, color: "#000" }}>LucasMcCortez</span>
            <div
              style={{
                backgroundColor: "#000",
                color: "#fff",
                fontSize: 9,
                fontWeight: 600,
                padding: "2px 7px",
                borderRadius: 4,
              }}
            >
              Pro
            </div>
            <span style={{ color: "#bbb", fontSize: 12 }}>· 2d</span>
            <div style={{ marginLeft: "auto" }}>
              <div
                style={{
                  border: "1px solid #ddd",
                  borderRadius: 16,
                  padding: "4px 14px",
                  fontSize: 11,
                  fontWeight: 500,
                  color: "#333",
                }}
              >
                Follow
              </div>
            </div>
          </div>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 12 }}>
            9996+ subscribers
          </div>

          {/* Post body */}
          <div style={{ fontSize: 14, color: "#222", lineHeight: 1.65, marginBottom: 16 }}>
            After some thinking, I've decided to pivot to an agency name (MovingFrames) to promote{" "}
            <span style={{ color: "#aaa" }}>my</span>
          </div>

          <div style={{ fontSize: 14, color: "#222", lineHeight: 1.65, marginBottom: 20 }}>
            Much more to come, but V1 of the site is live{" "}
            <span style={{ fontSize: 14 }}>🖐</span>
          </div>

          {/* Tags */}
          <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontSize: 12,
                color: "#555",
                backgroundColor: "#f5f5f5",
                padding: "4px 12px",
                borderRadius: 14,
              }}
            >
              <span style={{ fontSize: 13 }}>◈</span>
              Framer
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontSize: 12,
                color: "#555",
                backgroundColor: "#f5f5f5",
                padding: "4px 12px",
                borderRadius: 14,
              }}
            >
              # agency
            </div>
          </div>

          {/* Embedded agency site preview */}
          <AgencySitePreview />

          {/* Engagement stats */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              paddingTop: 14,
              marginTop: 14,
              borderTop: "1px solid #f5f5f5",
            }}
          >
            {[
              { icon: "↩", count: "4", label: "reposts" },
              { icon: "💬", count: "5", label: "reactions" },
              { icon: "♡", count: "16", label: "likes" },
              { icon: "📊", count: "180", label: "views" },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: 12,
                  color: "#999",
                }}
              >
                <span style={{ fontSize: 14 }}>{stat.icon}</span>
                <span style={{ fontWeight: 500 }}>{stat.count}</span>
                <span>{stat.label}</span>
              </div>
            ))}
            {/* Bookmark + share */}
            <div style={{ marginLeft: "auto", display: "flex", gap: 12 }}>
              <span style={{ fontSize: 16, color: "#ccc" }}>🔖</span>
              <span style={{ fontSize: 16, color: "#ccc" }}>↗</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Cursors from reference frames:
// Nora = teal/cyan, top-left area of post
// Mara = purple, top-right corner
// Noah = blue, upper portion of embedded site nav area
// Caleb = green, middle of embedded site (logo area)
// Theo = orange, bottom-left near engagement stats
const CURSORS = [
  {
    label: "Nora",
    color: "#06B6D4",
    path: [
      { x: 340, y: 80, frame: 0 },
      { x: 320, y: 72, frame: 10 },
      { x: 300, y: 65, frame: 20 },
      { x: 285, y: 58, frame: 35 },
      { x: 275, y: 52, frame: 50 },
      { x: 265, y: 48, frame: 60 },
    ],
  },
  {
    label: "Mara",
    color: "#8B5CF6",
    path: [
      { x: 1020, y: 55, frame: 0 },
      { x: 1025, y: 58, frame: 15 },
      { x: 1030, y: 62, frame: 30 },
      { x: 1030, y: 65, frame: 50 },
      { x: 1028, y: 65, frame: 60 },
    ],
  },
  {
    label: "Noah",
    color: "#3B82F6",
    path: [
      { x: 500, y: 230, frame: 0 },
      { x: 480, y: 240, frame: 15 },
      { x: 460, y: 248, frame: 30 },
      { x: 450, y: 252, frame: 45 },
      { x: 445, y: 255, frame: 60 },
    ],
  },
  {
    label: "Caleb",
    color: "#22C55E",
    path: [
      { x: 760, y: 440, frame: 5 },
      { x: 740, y: 440, frame: 20 },
      { x: 720, y: 435, frame: 35 },
      { x: 700, y: 425, frame: 50 },
      { x: 680, y: 415, frame: 60 },
    ],
  },
  {
    label: "Theo",
    color: "#F97316",
    path: [
      { x: 400, y: 590, frame: 10 },
      { x: 395, y: 585, frame: 25 },
      { x: 390, y: 580, frame: 40 },
      { x: 388, y: 577, frame: 55 },
      { x: 386, y: 575, frame: 60 },
    ],
  },
];

export const AgencySite: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scrollY = interpolate(frame, [0, 60], [0, -40], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // No scale-in — hard cut (matching reference)
  const browserScale = 1;

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: "#f0f0f0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ transform: `scale(${browserScale})`, position: "relative" }}>
        <MockBrowser width={1200} height={680}>
          {/* Browser toolbar */}
          <div
            style={{
              height: 40,
              backgroundColor: "#fafafa",
              borderBottom: "1px solid #eee",
              display: "flex",
              alignItems: "center",
              padding: "0 14px",
              gap: 8,
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", gap: 6 }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ff5f56" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ffbd2e" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#27c93f" }} />
            </div>
            <div
              style={{
                flex: 1,
                height: 24,
                backgroundColor: "#fff",
                borderRadius: 6,
                border: "1px solid #e0e0e0",
                display: "flex",
                alignItems: "center",
                paddingLeft: 10,
                fontSize: 12,
                color: "#aaa",
                fontFamily: bodyFont,
                marginLeft: 10,
              }}
            >
              contra.com/post/moving-frames-agency
            </div>
          </div>

          {/* Page layout: left sidebar (narrow) + main post content */}
          <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
            {/* Minimal left sidebar */}
            <div
              style={{
                width: 60,
                borderRight: "1px solid #f0f0f0",
                backgroundColor: "#fff",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                paddingTop: 16,
                gap: 18,
                flexShrink: 0,
              }}
            >
              {/* Diamond logo */}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 0L16 8L8 16L0 8L8 0Z" fill="#000" />
              </svg>
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 5,
                    backgroundColor: "#f0f0f0",
                  }}
                />
              ))}
            </div>

            {/* Post content */}
            <ContraPostPage scrollY={scrollY} />
          </div>
        </MockBrowser>

        {/* Cursors — inside transform div, coords relative to browser */}
        {CURSORS.map((c) => (
          <AnimatedCursor
            key={c.label}
            path={c.path}
            color={c.color}
            label={c.label}
            startFrame={0}
          />
        ))}
      </div>
    </div>
  );
};
