import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { headingFont, bodyFont } from "../fonts";
import { AnimatedCursor } from "../components/AnimatedCursor";

// ── Icons ─────────────────────────────────────────────────────────────────────

const SparkleIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
    <path
      d="M30 0 C32 22, 38 28, 60 30 C38 32, 32 38, 30 60 C28 38, 22 32, 0 30 C22 28, 28 22, 30 0Z"
      fill="#000000"
    />
  </svg>
);

const HomeIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth={1.5}>
    <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
    <path d="M9 21V12h6v9" />
  </svg>
);

const ProfileIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth={1.5}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
);

const BellIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth={1.5}>
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 01-3.46 0" />
  </svg>
);

const MessageIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth={1.5}>
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
  </svg>
);

const PaymentsIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth={1.5}>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <path d="M2 10h20" />
  </svg>
);

const DiscoverIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth={1.5}>
    <circle cx="12" cy="12" r="10" />
    <path d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
  </svg>
);

const JobsIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth={1.5}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);

// Dropdown SVG icons (more detailed, outlined style)
const ProductDropIcon = () => (
  <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth={1.3}>
    <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const ServiceDropIcon = () => (
  <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth={1.3}>
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

const SubscriptionDropIcon = () => (
  <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth={1.3}>
    <circle cx="12" cy="12" r="8" />
    <path d="M9 12l2 2 4-4" />
    <path d="M12 4v2M12 18v2M4 12H2M22 12h-2" />
  </svg>
);

// ── Sidebar Item (zoomed) ─────────────────────────────────────────────────────

const SidebarItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  hasDropdown?: boolean;
}> = ({ label, icon, active, hasDropdown }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "11px 20px",
      borderRadius: 10,
      backgroundColor: "transparent",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      {icon}
      <span
        style={{
          fontFamily: bodyFont,
          fontSize: 16,
          fontWeight: 400,
          color: "#555",
        }}
      >
        {label}
      </span>
    </div>
    {hasDropdown && (
      <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth={2}>
        <path d="M6 9l6 6 6-6" />
      </svg>
    )}
  </div>
);

// ── Main Scene ────────────────────────────────────────────────────────────────

export const SidebarZoom: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // This scene continues the zoom from ContraProfile.
  // It shows a further-zoomed view, centered on the sidebar area.
  // We replicate the UI at a scale that matches frames 005-008.

  // The whole content is statically placed (already "zoomed in" by being large),
  // with a subtle spring entrance.
  const entranceSpring = spring({
    frame,
    fps,
    config: { damping: 26, stiffness: 180, mass: 1 },
    durationInFrames: 12,
  });
  const scale = interpolate(entranceSpring, [0, 1], [0.97, 1.0]);

  // Create modal appears at frame 10
  const modalAppearFrame = 10;
  const modalOpacity = interpolate(
    frame,
    [modalAppearFrame, modalAppearFrame + 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const modalScale = interpolate(
    frame,
    [modalAppearFrame, modalAppearFrame + 6],
    [0.95, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Dropdown panel appears at frame 18 (slides in from right)
  const dropAppearFrame = 18;
  const dropOpacity = interpolate(
    frame,
    [dropAppearFrame, dropAppearFrame + 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const dropTranslateX = interpolate(
    frame,
    [dropAppearFrame, dropAppearFrame + 6],
    [30, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Individual dropdown item stagger
  const itemDelays = [dropAppearFrame + 2, dropAppearFrame + 5, dropAppearFrame + 8];

  // Cursor: starts near sidebar, moves down to Create button
  // Coordinates in screen space (cursor is OUTSIDE transform, so absolute on 1920x1080)
  // Sidebar panel is on left side of the scene. Left edge ~= (1920 - totalWidth) / 2
  // Total rendered width is ~1400px. Left edge ~= 260. Sidebar ~= 260 + 300 = 560 center x
  // Create button is near bottom of sidebar, approx y = 700
  const cursorPath = [
    { x: 490, y: 380, frame: 0 },
    { x: 500, y: 480, frame: 6 },
    { x: 510, y: 580, frame: 12 },
    { x: 520, y: 635, frame: 20 },
    { x: 520, y: 645, frame: 29 },
  ];

  // Layout constants for the zoomed view
  // We render a 600px wide sidebar + 800px content area = 1400px total
  // Centered in 1920: offset = (1920 - 1400) / 2 = 260px
  const SIDEBAR_W = 300;
  const CONTENT_W = 800;
  const TOTAL_H = 780;
  const CONTAINER_LEFT = (1920 - SIDEBAR_W - CONTENT_W) / 2;
  const CONTAINER_TOP = (1080 - TOTAL_H) / 2;

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: "#f0f0f0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Zoomed UI */}
      <div
        style={{
          position: "absolute",
          left: CONTAINER_LEFT,
          top: CONTAINER_TOP,
          width: SIDEBAR_W + CONTENT_W,
          height: TOTAL_H,
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          display: "flex",
          backgroundColor: "#fff",
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 12px 60px rgba(0,0,0,0.15)",
          border: "1px solid #e0e0e0",
        }}
      >
        {/* ── Sidebar ──────────────────────────────────── */}
        <div
          style={{
            width: SIDEBAR_W,
            backgroundColor: "#fafafa",
            borderRight: "1px solid #ebebeb",
            padding: "18px 10px",
            display: "flex",
            flexDirection: "column",
            gap: 1,
            flexShrink: 0,
          }}
        >
          {/* Logo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "6px 20px 18px",
            }}
          >
            <SparkleIcon size={20} />
            <span
              style={{
                fontFamily: headingFont,
                fontSize: 22,
                fontWeight: 800,
                color: "#000",
                letterSpacing: -0.5,
              }}
            >
              contra
            </span>
          </div>

          {/* User workspace area */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 20px 16px",
              borderBottom: "1px solid #ebebeb",
              marginBottom: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)",
                  flexShrink: 0,
                }}
              />
              <div>
                <div style={{ fontFamily: bodyFont, fontSize: 11, color: "#999" }}>
                  Independent workspace
                </div>
                <div style={{ fontFamily: bodyFont, fontSize: 14, fontWeight: 500, color: "#1a1a1a" }}>
                  Gizem Akdag
                </div>
              </div>
            </div>
            <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth={2}>
              <path d="M9 6l6 6-6 6" />
            </svg>
          </div>

          {/* Nav */}
          <SidebarItem label="Home" icon={<HomeIcon />} />
          <SidebarItem label="Profile" icon={<ProfileIcon />} active />
          <SidebarItem label="Notifications" icon={<BellIcon />} />
          <SidebarItem label="Messages" icon={<MessageIcon />} />
          <SidebarItem label="Payments" icon={<PaymentsIcon />} hasDropdown />
          <SidebarItem label="Discover" icon={<DiscoverIcon />} />
          <SidebarItem label="Jobs" icon={<JobsIcon />} />

          <div style={{ flex: 1 }} />

          {/* Grow your career */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              marginBottom: 10,
            }}
          >
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                flexShrink: 0,
              }}
            />
            <span style={{ fontFamily: bodyFont, fontSize: 13, color: "#777" }}>
              Grow your career with Pro
            </span>
          </div>

          {/* Create button */}
          <div
            style={{
              margin: "0 16px 8px",
              padding: "13px 0",
              backgroundColor: "#1e1e2e",
              borderRadius: 28,
              textAlign: "center",
              fontFamily: bodyFont,
              fontSize: 16,
              fontWeight: 600,
              color: "#fff",
            }}
          >
            + Create
          </div>
        </div>

        {/* ── Main content (right side) ─────────────────── */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            position: "relative",
            backgroundColor: "#fff",
          }}
        >
          {/* Profile snippet visible at top right */}
          <div style={{ padding: "24px 32px" }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)",
                marginBottom: 14,
              }}
            />
            <div
              style={{
                fontFamily: headingFont,
                fontSize: 32,
                fontWeight: 800,
                color: "#0f0f0f",
                letterSpacing: -0.8,
              }}
            >
              Gizem Akdag
            </div>
            <div
              style={{
                fontFamily: bodyFont,
                fontSize: 15,
                color: "#888",
                marginTop: 4,
              }}
            >
              Creative Director, AI Explorer
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <div
                style={{
                  padding: "12px 28px",
                  backgroundColor: "#1e1e2e",
                  borderRadius: 10,
                  fontFamily: bodyFont,
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#fff",
                }}
              >
                Get in touch
              </div>
              <div
                style={{
                  padding: "12px 28px",
                  border: "1.5px solid #d0d0d0",
                  borderRadius: 10,
                  fontFamily: bodyFont,
                  fontSize: 15,
                  fontWeight: 500,
                  color: "#1a1a1a",
                }}
              >
                Follow
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div
            style={{
              display: "flex",
              gap: 32,
              padding: "0 32px",
              borderBottom: "1px solid #ebebeb",
            }}
          >
            <div
              style={{
                fontFamily: bodyFont,
                fontSize: 16,
                fontWeight: 600,
                color: "#0f0f0f",
                paddingBottom: 14,
                borderBottom: "2px solid #0f0f0f",
              }}
            >
              Products
            </div>
            <div
              style={{
                fontFamily: bodyFont,
                fontSize: 16,
                color: "#bbb",
                paddingBottom: 14,
              }}
            >
              About
            </div>
          </div>

          {/* Cards area glimpse */}
          <div style={{ padding: "20px 32px", display: "flex", gap: 16 }}>
            {/* BUNDLE card partial */}
            <div
              style={{
                width: 200,
                height: 160,
                borderRadius: 10,
                backgroundColor: "#c0392b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: headingFont,
                  fontSize: 22,
                  fontWeight: 900,
                  color: "#fff",
                }}
              >
                BUNDLE
              </span>
            </div>
          </div>
        </div>

        {/* ── Create Modal Overlay ─────────────────────── */}
        {frame >= modalAppearFrame && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(255,255,255,0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: modalOpacity,
              zIndex: 20,
            }}
          >
            {/* Modal card */}
            <div
              style={{
                backgroundColor: "#fff",
                borderRadius: 20,
                boxShadow: "0 4px 40px rgba(0,0,0,0.12)",
                border: "1px solid #ebebeb",
                width: 580,
                minHeight: 300,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${modalScale})`,
                position: "relative",
              }}
            >
              <span
                style={{
                  fontFamily: headingFont,
                  fontSize: 52,
                  fontWeight: 400,
                  color: "#0f0f0f",
                  letterSpacing: -1,
                }}
              >
                Create
              </span>

              {/* Dropdown panel - slides in from right */}
              {frame >= dropAppearFrame && (
                <div
                  style={{
                    position: "absolute",
                    right: -220,
                    top: "50%",
                    transform: `translateY(-50%) translateX(${dropTranslateX}px)`,
                    opacity: dropOpacity,
                    backgroundColor: "#fff",
                    borderRadius: 14,
                    boxShadow: "0 8px 40px rgba(0,0,0,0.13)",
                    border: "1px solid #ebebeb",
                    width: 200,
                    overflow: "hidden",
                    zIndex: 30,
                  }}
                >
                  {[
                    { label: "Product", icon: <ProductDropIcon />, delay: itemDelays[0] },
                    { label: "Service", icon: <ServiceDropIcon />, delay: itemDelays[1] },
                    { label: "Subscription", icon: <SubscriptionDropIcon />, delay: itemDelays[2] },
                  ].map((item, i) => {
                    const itemOpacity = interpolate(
                      frame,
                      [item.delay, item.delay + 3],
                      [0, 1],
                      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                    );
                    return (
                      <div
                        key={item.label}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                          padding: "16px 20px",
                          borderBottom: i < 2 ? "1px solid #f0f0f0" : "none",
                          opacity: itemOpacity,
                        }}
                      >
                        {item.icon}
                        <span
                          style={{
                            fontFamily: bodyFont,
                            fontSize: 16,
                            fontWeight: 400,
                            color: i === 2 ? "#ccc" : "#333",
                          }}
                        >
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Cursor in screen space (outside transform) */}
      <AnimatedCursor path={cursorPath} color="#000000" startFrame={0} />
    </div>
  );
};
