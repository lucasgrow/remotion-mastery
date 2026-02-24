import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { headingFont, bodyFont } from "../fonts";
import { MockBrowser } from "../components/MockBrowser";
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

// Thin outlined circle icons matching Contra sidebar style
const HomeIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth={1.5}>
    <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
    <path d="M9 21V12h6v9" />
  </svg>
);

const ProfileIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth={1.5}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
);

const BellIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth={1.5}>
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 01-3.46 0" />
  </svg>
);

const MessageIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth={1.5}>
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
  </svg>
);

const PaymentsIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth={1.5}>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <path d="M2 10h20" />
  </svg>
);

const DiscoverIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth={1.5}>
    <circle cx="12" cy="12" r="10" />
    <path d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
  </svg>
);

const JobsIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth={1.5}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);

// ── Sidebar Item ──────────────────────────────────────────────────────────────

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
      padding: "7px 14px",
      borderRadius: 8,
      backgroundColor: active ? "#f0f0f0" : "transparent",
      cursor: "pointer",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {icon}
      <span
        style={{
          fontFamily: bodyFont,
          fontSize: 13,
          fontWeight: active ? 600 : 400,
          color: active ? "#1a1a1a" : "#555",
        }}
      >
        {label}
      </span>
    </div>
    {hasDropdown && (
      <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth={2}>
        <path d="M6 9l6 6 6-6" />
      </svg>
    )}
  </div>
);

// ── Product Card ──────────────────────────────────────────────────────────────

const ProductCard: React.FC<{
  bgColor: string;
  badge: string;
  badgeLabel: string;
  collectionLabel: string;
  title: string;
  bottomTitle: string;
  price: string;
  cardContent: React.ReactNode;
}> = ({ bgColor, badge, badgeLabel, collectionLabel, title, bottomTitle, price, cardContent }) => (
  <div
    style={{
      width: 252,
      borderRadius: 12,
      overflow: "hidden",
      border: "1px solid #e8e8e8",
      backgroundColor: "#fff",
      display: "flex",
      flexDirection: "column",
      flexShrink: 0,
    }}
  >
    {/* Image area */}
    <div
      style={{
        height: 200,
        backgroundColor: bgColor,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        padding: 16,
      }}
    >
      {/* Top badge row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontFamily: headingFont,
            fontSize: 20,
            fontWeight: 900,
            color: "#fff",
            letterSpacing: -0.5,
          }}
        >
          {title}
        </span>
        <div
          style={{
            backgroundColor: "rgba(255,255,255,0.18)",
            borderRadius: 6,
            padding: "3px 7px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: headingFont,
              fontSize: 11,
              fontWeight: 800,
              color: "#fff",
              lineHeight: 1.2,
            }}
          >
            {badge}
          </span>
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 7,
              color: "rgba(255,255,255,0.85)",
              lineHeight: 1.2,
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            {badgeLabel}
          </span>
        </div>
      </div>
      {/* Collection label */}
      <span
        style={{
          fontFamily: bodyFont,
          fontSize: 9,
          color: "rgba(255,255,255,0.75)",
          marginTop: 2,
        }}
      >
        {collectionLabel}
      </span>
      {/* Card content (illustration area) */}
      <div style={{ flex: 1, display: "flex", alignItems: "flex-end" }}>
        {cardContent}
      </div>
    </div>
    {/* Bottom info */}
    <div style={{ padding: "10px 14px" }}>
      <div
        style={{
          fontFamily: bodyFont,
          fontSize: 12,
          fontWeight: 500,
          color: "#1a1a1a",
          lineHeight: 1.3,
        }}
      >
        {bottomTitle}
      </div>
      <div
        style={{
          fontFamily: bodyFont,
          fontSize: 12,
          color: "#888",
          marginTop: 2,
        }}
      >
        {price}
      </div>
    </div>
  </div>
);

// Illustrated placeholder content per card (geometric art approximations)
const BundleCardArt = () => (
  <div style={{ width: "100%", position: "relative", height: 110 }}>
    {/* People silhouettes in colorful outfits */}
    {[
      { left: 10, color: "#2ecc40", width: 28, height: 65 },
      { left: 45, color: "#fff", width: 26, height: 60 },
      { left: 80, color: "#fff", width: 26, height: 62 },
      { left: 114, color: "#1a3a6b", width: 28, height: 65 },
      { left: 150, color: "#1a3a6b", width: 26, height: 60 },
    ].map((p, i) => (
      <div key={i} style={{ position: "absolute", bottom: 0, left: p.left }}>
        {/* Head */}
        <div
          style={{
            width: p.width * 0.5,
            height: p.width * 0.5,
            borderRadius: "50%",
            backgroundColor: "#e8c49a",
            marginLeft: p.width * 0.25,
            marginBottom: 2,
          }}
        />
        {/* Body */}
        <div
          style={{
            width: p.width,
            height: p.height,
            backgroundColor: p.color,
            borderRadius: "4px 4px 0 0",
          }}
        />
      </div>
    ))}
    {/* Small text lines simulating card text */}
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        display: "flex",
        flexDirection: "column",
        gap: 3,
      }}
    >
      {["Illustration", "Photorealism", "For Designers", "Texture + Effects"].map((t, i) => (
        <div
          key={i}
          style={{
            fontFamily: bodyFont,
            fontSize: 7,
            color: "rgba(255,255,255,0.6)",
          }}
        >
          {t}
        </div>
      ))}
    </div>
  </div>
);

const SoloTechCardArt = () => (
  <div
    style={{
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      paddingBottom: 8,
    }}
  >
    {/* SoloTech logo approximation */}
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {/* Lightning bolt shape */}
      <svg width={32} height={32} viewBox="0 0 40 40" fill="none">
        <path d="M22 4L8 22h14l-4 14L36 18H22L26 4z" fill="rgba(255,255,255,0.9)" />
      </svg>
      <span
        style={{
          fontFamily: headingFont,
          fontSize: 22,
          fontWeight: 800,
          color: "#fff",
          letterSpacing: -0.5,
        }}
      >
        SoloTech
      </span>
    </div>
    {/* Dot carousel */}
    <div
      style={{
        position: "absolute",
        bottom: 12,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        gap: 4,
      }}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{
            width: i === 0 ? 8 : 6,
            height: 6,
            borderRadius: 3,
            backgroundColor: i === 0 ? "#fff" : "rgba(255,255,255,0.4)",
          }}
        />
      ))}
    </div>
  </div>
);

const IllustrationCardArt = () => (
  <div
    style={{
      width: "100%",
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "flex-end",
      paddingBottom: 4,
    }}
  >
    {/* Blue blob creature approximation */}
    <div style={{ position: "relative", width: 90, height: 90 }}>
      {/* Main blob */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: 80,
          height: 75,
          borderRadius: "50% 40% 50% 40%",
          backgroundColor: "#4fa8f5",
        }}
      />
      {/* Pink face element */}
      <div
        style={{
          position: "absolute",
          bottom: 20,
          right: 10,
          width: 36,
          height: 36,
          borderRadius: "50%",
          backgroundColor: "#ff8fa3",
        }}
      />
      {/* Eyes */}
      <div
        style={{
          position: "absolute",
          bottom: 38,
          right: 22,
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: "#fff",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 38,
          right: 34,
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: "#fff",
        }}
      />
    </div>
    {/* Small text */}
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <div style={{ fontFamily: bodyFont, fontSize: 7, color: "rgba(255,255,255,0.6)" }}>
        Midjourney
      </div>
      <div style={{ fontFamily: bodyFont, fontSize: 7, color: "rgba(255,255,255,0.6)" }}>
        SREF Collection
      </div>
    </div>
  </div>
);

// ── Social Icons ──────────────────────────────────────────────────────────────

const LinkedInIcon = () => (
  <svg width={14} height={14} viewBox="0 0 24 24" fill="#888">
    <rect x="2" y="9" width="4" height="13" rx="1" />
    <circle cx="4" cy="4" r="2" />
    <path d="M10 9h4v2h.1C15 9.3 16.5 9 18 9c3.3 0 4 2.2 4 5v7h-4v-6c0-1.5-.5-2.5-1.8-2.5S14 13.5 14 15v6h-4V9z" />
  </svg>
);

const XIcon = () => (
  <svg width={14} height={14} viewBox="0 0 24 24" fill="#888">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth={1.5}>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="#888" stroke="none" />
  </svg>
);

// ── Main Scene ────────────────────────────────────────────────────────────────

// Product/Service/Subscription icons for Create dropdown
const ProductBoxIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth={1.5}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18M9 3v18" />
  </svg>
);
const ServiceIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth={1.5}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v4l3 3" />
  </svg>
);
const SubscriptionIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth={1.5}>
    <path d="M4 4h16v16H4z" />
    <path d="M4 10h16M10 4v16" />
  </svg>
);

export const ContraProfile: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // No dropdown here — SidebarZoom scene handles the Create overlay
  const showDropdown = false;

  // Aggressive zoom toward Create button (reference goes to ~3x)
  // Two phases: gentle zoom (0-30), then fast zoom into Create (30-74)
  const scale = interpolate(
    frame,
    [0, 25, 74],
    [1.0, 1.4, 3.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // No manual pan needed — transformOrigin handles the zoom target
  const panX = 0;
  const panY = 0;

  // Cursor: plain black arrow (no label), zooms with content
  // In content-space: Create button center is at x≈120, y≈650 in browser coords
  // Cursor starts in product cards area, moves to Create button
  const cursorPath = [
    { x: 800, y: 380, frame: 0 },   // product cards area (right side)
    { x: 600, y: 500, frame: 15 },  // moving left and down
    { x: 300, y: 580, frame: 35 },  // entering sidebar area
    { x: 170, y: 630, frame: 50 },  // approaching Create button
    { x: 130, y: 648, frame: 62 },  // on Create button
    { x: 128, y: 648, frame: 74 },  // settled on Create
  ];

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
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "10% 90%",
          position: "relative",
        }}
      >
        <MockBrowser width={1200} height={700}>
          {/* Browser chrome */}
          <div
            style={{
              height: 36,
              backgroundColor: "#f5f5f5",
              borderBottom: "1px solid #e0e0e0",
              display: "flex",
              alignItems: "center",
              padding: "0 12px",
              gap: 6,
              flexShrink: 0,
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#ff5f57" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#febc2e" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#28c840" }} />
            <div
              style={{
                flex: 1,
                height: 22,
                backgroundColor: "#fff",
                borderRadius: 6,
                marginLeft: 12,
                display: "flex",
                alignItems: "center",
                paddingLeft: 10,
                fontFamily: bodyFont,
                fontSize: 11,
                color: "#999",
              }}
            >
              contra.com/gizem_akdag
            </div>
          </div>

          {/* Page layout */}
          <div
            style={{
              display: "flex",
              flex: 1,
              height: "calc(100% - 36px)",
              backgroundColor: "#fff",
            }}
          >
            {/* ── Sidebar ──────────────────────────────── */}
            <div
              style={{
                width: 240,
                backgroundColor: "#fafafa",
                borderRight: "1px solid #ebebeb",
                padding: "14px 8px",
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
                  gap: 8,
                  padding: "4px 14px 14px",
                }}
              >
                <SparkleIcon size={16} />
                <span
                  style={{
                    fontFamily: headingFont,
                    fontSize: 17,
                    fontWeight: 800,
                    color: "#000",
                    letterSpacing: -0.3,
                  }}
                >
                  contra
                </span>
              </div>

              {/* "Independent workspace" user area */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "7px 14px 12px",
                  borderBottom: "1px solid #ebebeb",
                  marginBottom: 6,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)",
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontFamily: bodyFont,
                        fontSize: 10,
                        color: "#888",
                        lineHeight: 1.2,
                      }}
                    >
                      Independent workspace
                    </div>
                    <div
                      style={{
                        fontFamily: bodyFont,
                        fontSize: 12,
                        fontWeight: 500,
                        color: "#1a1a1a",
                        lineHeight: 1.3,
                      }}
                    >
                      Gizem Akdag
                    </div>
                  </div>
                </div>
                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth={2}>
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </div>

              {/* Nav items */}
              <SidebarItem label="Home" icon={<HomeIcon />} />
              <SidebarItem label="Profile" icon={<ProfileIcon />} active />
              <SidebarItem label="Notifications" icon={<BellIcon />} />
              <SidebarItem label="Messages" icon={<MessageIcon />} />
              <SidebarItem label="Payments" icon={<PaymentsIcon />} hasDropdown />
              <SidebarItem label="Discover" icon={<DiscoverIcon />} />
              <SidebarItem label="Jobs" icon={<JobsIcon />} />

              <div style={{ flex: 1 }} />

              {/* Grow your career with Pro */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 14px",
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 11,
                    color: "#666",
                  }}
                >
                  Grow your career with Pro
                </span>
              </div>

              {/* Create button */}
              <div
                style={{
                  margin: "4px 12px 6px",
                  padding: "10px 0",
                  backgroundColor: "#1e1e2e",
                  borderRadius: 24,
                  textAlign: "center",
                  fontFamily: bodyFont,
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#fff",
                  letterSpacing: 0.1,
                }}
              >
                + Create
              </div>

              {/* Dropdown handled by SidebarZoom scene */}
            </div>

            {/* ── Main Content ──────────────────────────── */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              {/* Profile header area (no banner, just white with avatar) */}
              <div
                style={{
                  padding: "24px 32px 0",
                  display: "flex",
                  gap: 24,
                  alignItems: "flex-start",
                }}
              >
                {/* Left: avatar + name + buttons */}
                <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                  {/* Avatar */}
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)",
                      border: "3px solid #fff",
                      boxShadow: "0 0 0 1px #ebebeb",
                      marginBottom: 12,
                    }}
                  />
                  <div
                    style={{
                      fontFamily: headingFont,
                      fontSize: 26,
                      fontWeight: 800,
                      color: "#0f0f0f",
                      letterSpacing: -0.5,
                    }}
                  >
                    Gizem Akdag
                  </div>
                  <div
                    style={{
                      fontFamily: bodyFont,
                      fontSize: 13,
                      color: "#666",
                      marginTop: 3,
                    }}
                  >
                    Creative Director, AI Explorer
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      marginTop: 16,
                    }}
                  >
                    <div
                      style={{
                        padding: "9px 22px",
                        backgroundColor: "#1e1e2e",
                        borderRadius: 8,
                        fontFamily: bodyFont,
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#fff",
                      }}
                    >
                      Get in touch
                    </div>
                    <div
                      style={{
                        padding: "9px 22px",
                        backgroundColor: "transparent",
                        border: "1.5px solid #d0d0d0",
                        borderRadius: 8,
                        fontFamily: bodyFont,
                        fontSize: 13,
                        fontWeight: 500,
                        color: "#1a1a1a",
                      }}
                    >
                      Follow
                    </div>
                  </div>
                </div>

                {/* Right: banner photo area */}
                <div
                  style={{
                    flex: 1,
                    height: 200,
                    borderRadius: 12,
                    overflow: "hidden",
                    background: "linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 60%, #2d2d4e 100%)",
                    position: "relative",
                    flexShrink: 0,
                  }}
                >
                  {/* Abstract shapes simulating a photo */}
                  <div
                    style={{
                      position: "absolute",
                      right: -20,
                      top: -20,
                      width: 200,
                      height: 200,
                      borderRadius: "50%",
                      background: "radial-gradient(circle, rgba(120,80,200,0.3) 0%, transparent 70%)",
                    }}
                  />
                  {/* Simulated robot hand / artistic content */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 20,
                      left: "50%",
                      transform: "translateX(-50%)",
                      display: "flex",
                      gap: 6,
                    }}
                  >
                    {/* Fingers */}
                    {[40, 50, 55, 50, 42].map((h, i) => (
                      <div
                        key={i}
                        style={{
                          width: 14,
                          height: h,
                          borderRadius: 7,
                          backgroundColor: "rgba(180,160,220,0.6)",
                        }}
                      />
                    ))}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      bottom: 10,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 100,
                      height: 24,
                      borderRadius: 12,
                      backgroundColor: "rgba(180,160,220,0.4)",
                    }}
                  />
                  {/* Red sleeve hint */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 40,
                      width: 60,
                      height: 60,
                      background: "linear-gradient(to top, #8b0000 0%, transparent 100%)",
                      borderRadius: "0 0 0 8px",
                    }}
                  />
                </div>
              </div>

              {/* Tabs + social icons row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 32px 0",
                  borderBottom: "1px solid #ebebeb",
                  marginTop: 16,
                }}
              >
                <div style={{ display: "flex", gap: 28 }}>
                  <div
                    style={{
                      fontFamily: bodyFont,
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#0f0f0f",
                      paddingBottom: 12,
                      borderBottom: "2px solid #0f0f0f",
                    }}
                  >
                    Products
                  </div>
                  <div
                    style={{
                      fontFamily: bodyFont,
                      fontSize: 14,
                      fontWeight: 400,
                      color: "#aaa",
                      paddingBottom: 12,
                    }}
                  >
                    About
                  </div>
                </div>

                {/* Right side: location + social */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    paddingBottom: 12,
                  }}
                >
                  <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth={2}>
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                  <span style={{ fontFamily: bodyFont, fontSize: 11, color: "#888" }}>
                    Ankara, Turkey
                  </span>
                  <LinkedInIcon />
                  <XIcon />
                  <InstagramIcon />
                </div>
              </div>

              {/* Product cards */}
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  padding: "20px 32px",
                  overflow: "hidden",
                }}
              >
                <ProductCard
                  bgColor="#c0392b"
                  title="BUNDLE"
                  badge="300+"
                  badgeLabel="SREF CODES"
                  collectionLabel="Midjourney SREF Collection"
                  bottomTitle="BUNDLE - Midjourney SREF Collection"
                  price="$200.00"
                  cardContent={<BundleCardArt />}
                />
                <ProductCard
                  bgColor="#1a56db"
                  title="AI BRAND KIT"
                  badge="30+"
                  badgeLabel="DESIGN ITEMS"
                  collectionLabel="SoloTech"
                  bottomTitle="SoloTech - AI Brand Kit"
                  price="$1,000.00"
                  cardContent={<SoloTechCardArt />}
                />
                <ProductCard
                  bgColor="#2563eb"
                  title="Illustration"
                  badge="70+"
                  badgeLabel="SREF CODES"
                  collectionLabel="Midjourney SREF Collection"
                  bottomTitle="Midjourney SREF Collection - Illustration"
                  price="$55.00"
                  cardContent={<IllustrationCardArt />}
                />
              </div>
            </div>
          </div>
        </MockBrowser>

        {/* Cursor inside transform div = zooms with content */}
        <AnimatedCursor path={cursorPath} color="#000000" startFrame={0} />
      </div>
    </div>
  );
};
