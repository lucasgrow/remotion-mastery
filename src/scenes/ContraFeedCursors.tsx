import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { headingFont, bodyFont } from "../fonts";
import { AnimatedCursor } from "../components/AnimatedCursor";
import { MockBrowser } from "../components/MockBrowser";

// --- Left Sidebar ---
const LeftSidebar: React.FC = () => (
  <div
    style={{
      width: 220,
      borderRight: "1px solid #f0f0f0",
      padding: "14px 12px",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      fontFamily: bodyFont,
      fontSize: 13,
      color: "#333",
      flexShrink: 0,
      backgroundColor: "#fff",
    }}
  >
    {/* Contra logo */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 16,
        paddingLeft: 4,
      }}
    >
      {/* Diamond logo */}
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 0L18 9L9 18L0 9L9 0Z" fill="#000" />
      </svg>
      <span style={{ fontWeight: 700, fontSize: 15, fontFamily: headingFont }}>contra</span>
      {/* Collapse icon */}
      <div style={{ marginLeft: "auto" }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <rect x="2" y="3" width="5" height="10" rx="1" stroke="#ccc" strokeWidth="1.2" />
          <rect x="9" y="3" width="5" height="10" rx="1" stroke="#ccc" strokeWidth="1.2" />
        </svg>
      </div>
    </div>

    {/* Workspace selector */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 8px",
        borderRadius: 8,
        marginBottom: 8,
        backgroundColor: "#f8f8f8",
      }}
    >
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: "50%",
          backgroundColor: "#a78bfa",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          color: "#fff",
          fontSize: 11,
          flexShrink: 0,
        }}
      >
        JA
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 12, color: "#000" }}>Independent workspace</div>
        <div style={{ fontSize: 11, color: "#888" }}>John Ashmont</div>
      </div>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M4 6l3 3 3-3" stroke="#bbb" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>

    {/* Nav items */}
    {[
      { label: "Home", icon: "⊞", active: true },
      { label: "Profile", icon: "○" },
      { label: "Notifications", icon: "🔔" },
      { label: "Messages", icon: "◻" },
      { label: "Payments", icon: "◈" },
    ].map((item) => (
      <div
        key={item.label}
        style={{
          padding: "7px 8px",
          borderRadius: 6,
          fontWeight: item.active ? 600 : 400,
          backgroundColor: item.active ? "#f3f3f3" : "transparent",
          color: item.active ? "#000" : "#666",
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontSize: 13,
        }}
      >
        <span style={{ fontSize: 14, opacity: 0.7 }}>{item.icon}</span>
        {item.label}
      </div>
    ))}

    <div style={{ borderBottom: "1px solid #f0f0f0", margin: "6px 0" }} />

    {[
      { label: "Discover", icon: "◎" },
      { label: "Jobs", icon: "◼" },
    ].map((item) => (
      <div
        key={item.label}
        style={{
          padding: "7px 8px",
          borderRadius: 6,
          fontWeight: 400,
          color: "#999",
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontSize: 13,
        }}
      >
        <span style={{ fontSize: 14, opacity: 0.5 }}>{item.icon}</span>
        {item.label}
      </div>
    ))}
  </div>
);

// --- Right Sidebar ---
const RightSidebar: React.FC = () => (
  <div
    style={{
      width: 260,
      borderLeft: "1px solid #f0f0f0",
      padding: "14px 16px",
      fontFamily: bodyFont,
      fontSize: 12,
      color: "#333",
      display: "flex",
      flexDirection: "column",
      gap: 20,
      flexShrink: 0,
      overflow: "hidden",
      backgroundColor: "#fff",
    }}
  >
    {/* Challenges */}
    <div>
      <div
        style={{
          fontWeight: 700,
          fontSize: 11,
          color: "#999",
          letterSpacing: 0.8,
          marginBottom: 10,
          textTransform: "uppercase",
        }}
      >
        Challenges
      </div>

      {[
        {
          name: "Bubble Builds Revenue",
          prize: "$10K",
          time: "8h 49m left",
          participants: "1.1K participants",
          color: "#e8f5e9",
          dotColor: "#22c55e",
        },
        {
          name: "Morphic Challenge",
          prize: "$5K",
          time: "2d left",
          participants: "674 participants",
          color: "#fce4ec",
          dotColor: "#ef4444",
        },
        {
          name: "Design with Spline Hana",
          prize: "$5K",
          time: "7d left",
          participants: "142 participants",
          color: "#e3f2fd",
          dotColor: "#3b82f6",
        },
      ].map((c) => (
        <div
          key={c.name}
          style={{
            padding: "8px 0",
            borderBottom: "1px solid #f5f5f5",
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 4,
                  backgroundColor: c.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: c.dotColor }} />
              </div>
              <span style={{ fontWeight: 600, fontSize: 12, color: "#111" }}>{c.name}</span>
            </div>
            {/* Avatar group placeholder */}
            <div style={{ display: "flex" }}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    backgroundColor: ["#fbbf24", "#a78bfa", "#34d399"][i],
                    border: "1.5px solid #fff",
                    marginLeft: i > 0 ? -6 : 0,
                  }}
                />
              ))}
            </div>
          </div>
          <div style={{ fontSize: 11, color: "#999", paddingLeft: 26 }}>
            {c.prize} · {c.time} · {c.participants}
          </div>
        </div>
      ))}
    </div>

    {/* Trending */}
    <div>
      <div
        style={{
          fontWeight: 700,
          fontSize: 11,
          color: "#999",
          letterSpacing: 0.8,
          marginBottom: 10,
          textTransform: "uppercase",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span>Trending</span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 10L10 2M10 2H5M10 2V7" stroke="#bbb" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {[
        { tag: "asciidreams", desc: "Early technology is resurfacing itself into visual language. What story is ASCII telling now..." },
        { tag: "yearofthefirehorse", desc: "The fire horse represents rapid change and new beginnings. What are you running toward in the year of the horse?" },
        { tag: "2016nostalgia", desc: "2000's-era nostalgia is surging. How do aesthetics feel now?" },
        { tag: "ditherfuture", desc: "What drives you to dither into the future" },
      ].map((t) => (
        <div key={t.tag} style={{ padding: "8px 0", borderBottom: "1px solid #f5f5f5" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
            <span style={{ color: "#999", fontSize: 11 }}>#</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#111" }}>{t.tag}</span>
          </div>
          <div style={{ fontSize: 11, color: "#aaa", lineHeight: 1.4 }}>
            {t.desc.length > 70 ? t.desc.slice(0, 70) + "..." : t.desc}
          </div>
        </div>
      ))}
    </div>
  </div>
);

// --- Main Feed ---
const MainFeed: React.FC<{ scrollY: number }> = ({ scrollY }) => (
  <div
    style={{
      flex: 1,
      fontFamily: bodyFont,
      overflow: "hidden",
      position: "relative",
      backgroundColor: "#fff",
    }}
  >
    {/* Feed tabs */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 24,
        padding: "0 20px",
        borderBottom: "1px solid #f0f0f0",
        height: 44,
      }}
    >
      {["For you", "Topics", "Profiles"].map((tab, i) => (
        <div
          key={tab}
          style={{
            fontSize: 13,
            fontWeight: i === 0 ? 600 : 400,
            color: i === 0 ? "#000" : "#bbb",
            paddingBottom: 12,
            borderBottom: i === 0 ? "2px solid #000" : "none",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {i === 1 && (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <circle cx="5" cy="5" r="4" stroke="#bbb" strokeWidth="1.2" />
              <path d="M8 8L11 11" stroke="#bbb" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          )}
          {tab}
        </div>
      ))}
    </div>

    <div style={{ transform: `translateY(${scrollY}px)` }}>
      {/* Compose area */}
      <div style={{ padding: "16px 20px", borderBottom: "1px solid #f5f5f5" }}>
        <div style={{ display: "flex", gap: 12 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              backgroundColor: "#a78bfa",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              color: "#fff",
              fontSize: 12,
              flexShrink: 0,
            }}
          >
            JA
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, color: "#bbb", marginBottom: 14, paddingTop: 6 }}>
              What are you working on, John?
            </div>
            {/* Upload area */}
            <div
              style={{
                border: "1px solid #eee",
                borderRadius: 8,
                padding: "18px",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
                marginBottom: 12,
                backgroundColor: "#fafafa",
              }}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <rect x="2" y="2" width="18" height="18" rx="3" stroke="#ccc" strokeWidth="1.2" />
                <path d="M7 14l3-3 2 2 3-4 3 5" stroke="#ccc" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="8" cy="8" r="1.5" fill="#ccc" />
              </svg>
              <div style={{ fontSize: 12, color: "#bbb" }}>Share progress, updates, or highlights</div>
              <div style={{ fontSize: 11, color: "#ccc" }}>Drop a file or Browse</div>
            </div>
            {/* Toolbar */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                {["🎥", "📷", "🔗", "📊"].map((icon) => (
                  <span
                    key={icon}
                    style={{
                      fontSize: 16,
                      opacity: 0.5,
                      padding: "4px",
                    }}
                  >
                    {icon}
                  </span>
                ))}
                <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "#bbb", marginLeft: 4 }}>
                  <span style={{ fontSize: 13 }}>#</span>
                  <span>Add tags</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#bbb" }}>
                  <div
                    style={{
                      width: 28,
                      height: 15,
                      borderRadius: 8,
                      backgroundColor: "#e0e0e0",
                      position: "relative",
                    }}
                  >
                    <div
                      style={{
                        width: 11,
                        height: 11,
                        borderRadius: "50%",
                        backgroundColor: "#fff",
                        position: "absolute",
                        top: 2,
                        left: 2,
                        boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
                      }}
                    />
                  </div>
                  <span>Feature work on profile</span>
                </div>
                <div
                  style={{
                    backgroundColor: "#000",
                    color: "#fff",
                    padding: "6px 16px",
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  Post
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Suggested Topics */}
      <div style={{ padding: "14px 20px", borderBottom: "1px solid #f5f5f5" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <div style={{ fontWeight: 700, fontSize: 11, color: "#999", letterSpacing: 0.8, textTransform: "uppercase" }}>
            Suggested Topics
          </div>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M4 6l3 3 3-3" stroke="#bbb" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {/* Dark card - Year of the Fire Horse */}
          <div
            style={{
              flex: 1,
              borderRadius: 10,
              padding: "14px 16px",
              backgroundColor: "#1a1a2e",
              color: "#fff",
              fontFamily: bodyFont,
              position: "relative",
              overflow: "hidden",
              minHeight: 120,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
                # Year of the Fire Horse →
              </div>
              <div style={{ fontSize: 11, color: "#bbb", lineHeight: 1.5 }}>
                The fire horse represents rapid change, fresh opportunities, new beginnings an.
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 12 }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>638</div>
                <div style={{ fontSize: 10, color: "#888" }}>Contributors</div>
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>61</div>
                <div style={{ fontSize: 10, color: "#888" }}>Posts</div>
              </div>
              {/* Avatar group */}
              <div style={{ display: "flex" }}>
                {[["#fbbf24", "A"], ["#a78bfa", "B"], ["#34d399", "C"]].map(([bg, letter], i) => (
                  <div
                    key={letter}
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      backgroundColor: bg,
                      border: "1.5px solid #1a1a2e",
                      marginLeft: i > 0 ? -8 : 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 9,
                      fontWeight: 700,
                      color: "#fff",
                    }}
                  >
                    {letter}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Light card - Design with Spline */}
          <div
            style={{
              flex: 1,
              borderRadius: 10,
              padding: "14px 16px",
              backgroundColor: "#f0f8ff",
              color: "#000",
              fontFamily: bodyFont,
              minHeight: 120,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                <div
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #667eea, #764ba2)",
                  }}
                />
                <span style={{ fontSize: 13, fontWeight: 700 }}># Design with Spline Hana</span>
              </div>
              <div style={{ fontSize: 11, color: "#666", lineHeight: 1.5 }}>
                Submit your design with Spline to join the challenge. See submission...
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 12 }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>142</div>
                <div style={{ fontSize: 10, color: "#888" }}>Participants</div>
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>3</div>
                <div style={{ fontSize: 10, color: "#888" }}>Posts</div>
              </div>
              <div style={{ display: "flex" }}>
                {[["#f87171", "D"], ["#60a5fa", "E"]].map(([bg, letter], i) => (
                  <div
                    key={letter}
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      backgroundColor: bg,
                      border: "1.5px solid #f0f8ff",
                      marginLeft: i > 0 ? -8 : 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 9,
                      fontWeight: 700,
                      color: "#fff",
                    }}
                  >
                    {letter}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Angel Ye post */}
      <div style={{ padding: "16px 20px", borderBottom: "1px solid #f5f5f5" }}>
        <div style={{ display: "flex", gap: 12 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              overflow: "hidden",
              flexShrink: 0,
              backgroundColor: "#fbbf24",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              color: "#fff",
              fontSize: 12,
            }}
          >
            AY
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
              <span style={{ fontWeight: 700, fontSize: 13 }}>Angel Ye</span>
              <span style={{ fontSize: 11, color: "#bbb" }}>· Jan 16</span>
              <div style={{ marginLeft: "auto" }}>
                <span style={{ fontSize: 18, color: "#ccc" }}>···</span>
              </div>
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.6, color: "#222", marginBottom: 10 }}>
              amazing &amp; awesome work by @lydia.ace!!
            </div>
            <div style={{ fontSize: 13, color: "#3b82f6", marginBottom: 10 }}>
              https://www.instagram.com/p/DS2tyzRDcyK/
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.6, color: "#222", marginBottom: 4 }}>
              am so so excited for{" "}
              <span style={{ color: "#6366f1" }}>#yearofthefirehorse</span>
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.6, color: "#222", marginBottom: 10 }}>
              what r u looking out for{" "}
              <span style={{ fontStyle: "italic", color: "#888" }}>this year?</span>
            </div>

            {/* Hashtag */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                fontSize: 12,
                color: "#6366f1",
                backgroundColor: "#f5f5ff",
                padding: "2px 10px",
                borderRadius: 12,
                marginBottom: 12,
              }}
            >
              # yearofthefirehorse
            </div>

            {/* Instagram embed */}
            <div
              style={{
                border: "1px solid #eee",
                borderRadius: 10,
                overflow: "hidden",
                backgroundColor: "#fff",
              }}
            >
              {/* Embed header */}
              <div
                style={{
                  padding: "10px 14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid #f0f0f0",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #667eea, #764ba2)",
                    }}
                  />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700 }}>lydia.ace oraz rossmariposaaaaa</div>
                    <div style={{ fontSize: 10, color: "#aaa" }}>2375 obserwujących</div>
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "#3b82f6",
                    color: "#fff",
                    padding: "5px 14px",
                    borderRadius: 14,
                    fontSize: 11,
                    fontWeight: 600,
                  }}
                >
                  Wyświetl profil
                </div>
              </div>
              {/* Dark video thumbnail */}
              <div
                style={{
                  height: 200,
                  background: "linear-gradient(180deg, #1a0a0a 0%, #2d1515 50%, #1a0a0a 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                {/* Glowing streaks */}
                {[20, 40, 60, 80].map((pct) => (
                  <div
                    key={pct}
                    style={{
                      position: "absolute",
                      left: `${pct}%`,
                      top: "30%",
                      width: 80,
                      height: 2,
                      backgroundColor: "rgba(255,200,200,0.3)",
                      borderRadius: 2,
                      transform: `rotate(-10deg)`,
                    }}
                  />
                ))}
                {/* Play button */}
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    backgroundColor: "rgba(255,255,255,0.85)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: 0,
                      height: 0,
                      borderTop: "8px solid transparent",
                      borderBottom: "8px solid transparent",
                      borderLeft: "14px solid #333",
                      marginLeft: 3,
                    }}
                  />
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: 10,
                    left: "50%",
                    transform: "translateX(-50%)",
                    fontSize: 10,
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  Obejrzyj na Inst...
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- Cursor paths (relative to browser content, 1200x680 browser) ---
// Based on reference frames: browser is centered in 1920x1080
// Cursors appear spread across the feed viewport
const CURSORS = [
  {
    label: "Oliver",
    color: "#3B82F6",
    path: [
      { x: 280, y: 240, frame: 0 },
      { x: 250, y: 220, frame: 15 },
      { x: 230, y: 200, frame: 30 },
      { x: 200, y: 190, frame: 50 },
      { x: 185, y: 175, frame: 70 },
      { x: 170, y: 165, frame: 90 },
      { x: 160, y: 158, frame: 110 },
      { x: 155, y: 155, frame: 120 },
    ],
  },
  {
    label: "Matteo",
    color: "#10B981",
    path: [
      { x: 880, y: 100, frame: 0 },
      { x: 900, y: 120, frame: 15 },
      { x: 920, y: 160, frame: 30 },
      { x: 920, y: 220, frame: 50 },
      { x: 910, y: 250, frame: 70 },
      { x: 900, y: 265, frame: 90 },
      { x: 900, y: 265, frame: 120 },
    ],
  },
  {
    label: "Daniella",
    color: "#B45309",
    path: [
      { x: 750, y: 440, frame: 0 },
      { x: 720, y: 430, frame: 15 },
      { x: 680, y: 420, frame: 30 },
      { x: 640, y: 415, frame: 50 },
      { x: 600, y: 395, frame: 70 },
      { x: 560, y: 375, frame: 90 },
      { x: 490, y: 345, frame: 110 },
      { x: 470, y: 335, frame: 120 },
    ],
  },
  {
    label: "Ben",
    color: "#EF4444",
    path: [
      { x: 700, y: 390, frame: 10 },
      { x: 690, y: 380, frame: 30 },
      { x: 700, y: 370, frame: 50 },
      { x: 720, y: 360, frame: 70 },
      { x: 750, y: 290, frame: 90 },
      { x: 770, y: 270, frame: 110 },
      { x: 790, y: 255, frame: 120 },
    ],
  },
  {
    label: "Amina",
    color: "#8B5CF6",
    path: [
      { x: 700, y: 500, frame: 20 },
      { x: 700, y: 500, frame: 50 },
      { x: 700, y: 490, frame: 70 },
      { x: 705, y: 480, frame: 90 },
      { x: 700, y: 520, frame: 110 },
      { x: 700, y: 540, frame: 120 },
    ],
  },
];

export const ContraFeedCursors: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slow scroll upward — enough to reveal the full post content
  const scrollY = interpolate(frame, [0, 120], [0, -220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // No scale-in — hard cut into scene (matching reference)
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
      <div
        style={{
          transform: `scale(${browserScale})`,
          position: "relative",
        }}
      >
        <MockBrowser width={1200} height={680}>
          {/* Content */}
          <div style={{ display: "flex", flex: 1, overflow: "hidden", height: "100%" }}>
            <LeftSidebar />
            <MainFeed scrollY={scrollY} />
            <RightSidebar />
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
