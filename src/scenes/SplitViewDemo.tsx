import { useCurrentFrame, spring, interpolate, useVideoConfig } from "remotion";
import { headingFont, bodyFont } from "../fonts";
import { AnimatedCursor } from "../components/AnimatedCursor";
import { ChatBubble } from "../components/ChatBubble";

const MESSAGES: Array<{
  text: string;
  isOutgoing: boolean;
  time: string;
  delayFrame: number;
}> = [
  {
    text: "Hey Ashley, I need you to find and buy an AI brand kit off Contra. Something that I can use to build out branding with the latest AI tools.",
    isOutgoing: true,
    time: "11:43",
    delayFrame: 5,
  },
  {
    text: "Certainly Matt, let me search for that now. Give me just a moment. 😊",
    isOutgoing: false,
    time: "11:43",
    delayFrame: 30,
  },
  {
    text: "Searching Contra marketplace for \"AI brand kit\"... ⏳",
    isOutgoing: false,
    time: "11:45",
    delayFrame: 55,
  },
  {
    text: "✅ Search complete — Filtering by portfolio quality, reviews, and availability.... ⏳",
    isOutgoing: false,
    time: "11:46",
    delayFrame: 80,
  },
  {
    text: "📋 Reviewing individual profiles, demo reels, and rate ranges... ⏳",
    isOutgoing: false,
    time: "11:47",
    delayFrame: 105,
  },
  {
    text: "Shortlisting top matches based on your criteria... ⏳",
    isOutgoing: false,
    time: "11:48",
    delayFrame: 130,
  },
];

export const SplitViewDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Container springs in from scale 0
  const containerScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  // Pink highlight on product card area appears around frame 90
  const highlightOpacity = interpolate(frame, [85, 105], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cursor path: navigates the Contra feed left panel
  // Starts bottom-left area, moves through product card toward Buy button
  // Then moves off-screen left (frame 50+)
  const cursorPath = [
    { x: 580, y: 520, frame: 0 },
    { x: 530, y: 470, frame: 20 },
    { x: 490, y: 440, frame: 40 },
    { x: 440, y: 390, frame: 60 },
    // hovers near product image area
    { x: 520, y: 350, frame: 80 },
    // moves toward Buy button (top-right of the product card)
    { x: 660, y: 245, frame: 105 },
    { x: 700, y: 230, frame: 120 },
    // Buy button hover
    { x: 705, y: 228, frame: 140 },
    // exits left (Matts AI agent pill drifts off)
    { x: 200, y: 440, frame: 160 },
    { x: 50, y: 460, frame: 175 },
  ];

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: "#f2f2f2",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 20,
          transform: `scale(${containerScale})`,
          transformOrigin: "center center",
          width: 1760,
          height: 940,
        }}
      >
        {/* LEFT: Contra feed - ~62% */}
        <div
          style={{
            flex: "0 0 62%",
            backgroundColor: "#ffffff",
            borderRadius: 16,
            overflow: "hidden",
            boxShadow: "0 4px 32px rgba(0,0,0,0.10)",
            display: "flex",
            flexDirection: "row",
            position: "relative",
          }}
        >
          {/* Sidebar nav */}
          <div
            style={{
              width: 220,
              borderRight: "1px solid #efefef",
              display: "flex",
              flexDirection: "column",
              padding: "20px 0",
              flexShrink: 0,
            }}
          >
            {/* Logo */}
            <div
              style={{
                padding: "0 20px 16px",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span
                style={{
                  fontFamily: headingFont,
                  fontSize: 18,
                  fontWeight: 800,
                  color: "#111",
                  letterSpacing: -0.5,
                }}
              >
                ✦ contra
              </span>
              <div
                style={{
                  marginLeft: "auto",
                  width: 20,
                  height: 20,
                  border: "1.5px solid #ccc",
                  borderRadius: 4,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 1.5,
                    backgroundColor: "#999",
                    boxShadow: "0 3px 0 #999, 0 -3px 0 #999",
                  }}
                />
              </div>
            </div>

            {/* User info */}
            <div
              style={{
                padding: "10px 20px 16px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                borderBottom: "1px solid #efefef",
                marginBottom: 8,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  backgroundColor: "#C4B5FD",
                  flexShrink: 0,
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    backgroundColor: "#8B5CF6",
                  }}
                />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#111",
                    lineHeight: 1.2,
                  }}
                >
                  Independent workspace
                </div>
                <div
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 10,
                    color: "#888",
                  }}
                >
                  Gizem Akdag
                </div>
              </div>
              <div style={{ marginLeft: "auto", fontSize: 10, color: "#bbb" }}>›</div>
            </div>

            {/* Nav items */}
            {[
              { icon: "⊞", label: "Home" },
              { icon: "◯", label: "Profile" },
              { icon: "◻", label: "Notifications" },
              { icon: "✉", label: "Messages" },
              { icon: "◈", label: "Payments", hasArrow: true },
              { icon: "⊕", label: "Discover" },
              { icon: "◎", label: "Jobs" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "9px 20px",
                  fontFamily: bodyFont,
                  fontSize: 13,
                  color: "#333",
                  cursor: "pointer",
                }}
              >
                <span style={{ fontSize: 14, color: "#555", width: 16, textAlign: "center" }}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {item.hasArrow && (
                  <span style={{ marginLeft: "auto", fontSize: 11, color: "#bbb" }}>∨</span>
                )}
              </div>
            ))}
          </div>

          {/* Main feed area */}
          <div
            style={{
              flex: 1,
              overflowY: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Feed content */}
            <div style={{ flex: 1, padding: "0 0 0 0", position: "relative" }}>
              {/* Mishaal MiMi comment */}
              <div
                style={{
                  padding: "16px 24px",
                  borderBottom: "1px solid #f0f0f0",
                }}
              >
                {/* Action row */}
                <div
                  style={{
                    display: "flex",
                    gap: 20,
                    marginBottom: 12,
                    fontFamily: bodyFont,
                    fontSize: 12,
                    color: "#888",
                  }}
                >
                  <span>☆3</span>
                  <span>○ 1</span>
                  <span>↺</span>
                  <span>♡ 2</span>
                  <span>↑↓ 869</span>
                  <span>🔖</span>
                  <span>↑</span>
                </div>

                {/* Mishaal MiMi post */}
                <div style={{ display: "flex", gap: 10 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      backgroundColor: "#FBBF24",
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        marginBottom: 4,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: headingFont,
                          fontSize: 13,
                          fontWeight: 700,
                          color: "#111",
                        }}
                      >
                        Mishaal MiMi
                      </span>
                      <span
                        style={{
                          backgroundColor: "#EF4444",
                          color: "#fff",
                          fontSize: 8,
                          fontWeight: 700,
                          fontFamily: headingFont,
                          padding: "1px 5px",
                          borderRadius: 3,
                        }}
                      >
                        PRO
                      </span>
                      <span style={{ fontFamily: bodyFont, fontSize: 11, color: "#aaa" }}>
                        · 10h
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: bodyFont,
                        fontSize: 13,
                        color: "#333",
                        lineHeight: 1.5,
                      }}
                    >
                      This is so Amazing Mont , also it is dreamy to a fan POV, feel like " Can I
                      get a New York Strawberry cheesecake ? lol " 🤤
                    </div>
                    <div
                      style={{
                        display: "flex",
                        gap: 16,
                        marginTop: 10,
                        fontFamily: bodyFont,
                        fontSize: 11,
                        color: "#aaa",
                      }}
                    >
                      <span>○ 1</span>
                      <span>↺</span>
                      <span>♡ 1</span>
                      <span>↑↓</span>
                      <span>🔖</span>
                      <span>↑</span>
                    </div>
                    <div
                      style={{
                        fontFamily: bodyFont,
                        fontSize: 12,
                        color: "#888",
                        marginTop: 8,
                      }}
                    >
                      Show 10 more replies
                    </div>
                  </div>
                </div>
              </div>

              {/* Gizem Akdag product post */}
              <div
                style={{
                  padding: "16px 24px",
                  borderBottom: "1px solid #f0f0f0",
                  position: "relative",
                }}
              >
                <div style={{ display: "flex", gap: 10 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      backgroundColor: "#DDD6FE",
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    {/* Post header */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 4,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span
                          style={{
                            fontFamily: headingFont,
                            fontSize: 13,
                            fontWeight: 700,
                            color: "#111",
                          }}
                        >
                          Gizem Akdag
                        </span>
                        <span
                          style={{
                            backgroundColor: "#EF4444",
                            color: "#fff",
                            fontSize: 8,
                            fontWeight: 700,
                            fontFamily: headingFont,
                            padding: "1px 5px",
                            borderRadius: 3,
                          }}
                        >
                          PRO
                        </span>
                        <span style={{ fontFamily: bodyFont, fontSize: 11, color: "#aaa" }}>
                          · 1d
                        </span>
                      </div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <div
                          style={{
                            backgroundColor: "#f5f5f5",
                            border: "1px solid #e0e0e0",
                            borderRadius: 20,
                            padding: "5px 16px",
                            fontFamily: headingFont,
                            fontSize: 12,
                            fontWeight: 700,
                            color: "#111",
                          }}
                        >
                          Buy
                        </div>
                        <div
                          style={{
                            fontFamily: bodyFont,
                            fontSize: 12,
                            color: "#555",
                            padding: "5px 0",
                          }}
                        >
                          Follow
                        </div>
                        <div style={{ fontFamily: bodyFont, fontSize: 12, color: "#aaa" }}>
                          ···
                        </div>
                      </div>
                    </div>

                    {/* Product name */}
                    <div
                      style={{
                        fontFamily: headingFont,
                        fontSize: 14,
                        fontWeight: 700,
                        color: "#111",
                        marginBottom: 8,
                      }}
                    >
                      SoloTech - AI Brand Kit
                    </div>

                    {/* Tags */}
                    <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
                      {["Tech", "For Designers", "Branding"].map((tag) => (
                        <span
                          key={tag}
                          style={{
                            fontFamily: bodyFont,
                            fontSize: 11,
                            color: "#555",
                            backgroundColor: "#f5f5f5",
                            padding: "3px 10px",
                            borderRadius: 20,
                            border: "1px solid #e8e8e8",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Product image grid with pink highlight */}
                    <div style={{ position: "relative" }}>
                      {/* Pink highlight overlay */}
                      <div
                        style={{
                          position: "absolute",
                          inset: -6,
                          backgroundColor: "#FFB3C1",
                          opacity: highlightOpacity,
                          borderRadius: 12,
                          zIndex: 5,
                          pointerEvents: "none",
                        }}
                      />

                      {/* Cursor coordinate debug badge (appears at top of highlight) */}
                      <div
                        style={{
                          position: "absolute",
                          top: -6,
                          left: -6,
                          backgroundColor: "#EF4444",
                          color: "#fff",
                          fontFamily: bodyFont,
                          fontSize: 9,
                          fontWeight: 600,
                          padding: "2px 7px",
                          borderRadius: "4px 4px 4px 0",
                          zIndex: 10,
                          opacity: highlightOpacity,
                        }}
                      >
                        CONTRA.A.1234.51
                      </div>

                      {/* Product image grid */}
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: 6,
                          borderRadius: 10,
                          overflow: "hidden",
                          position: "relative",
                          zIndex: 3,
                        }}
                      >
                        {/* Main blue AI BRAND KIT card */}
                        <div
                          style={{
                            backgroundColor: "#1D4ED8",
                            borderRadius: 8,
                            padding: 16,
                            aspectRatio: "1.2",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                            <div
                              style={{
                                fontFamily: headingFont,
                                fontSize: 11,
                                fontWeight: 800,
                                color: "#fff",
                                letterSpacing: 1,
                              }}
                            >
                              AI BRAND KIT
                            </div>
                            <div
                              style={{
                                fontFamily: bodyFont,
                                fontSize: 8,
                                color: "rgba(255,255,255,0.7)",
                                backgroundColor: "rgba(255,255,255,0.2)",
                                padding: "1px 4px",
                                borderRadius: 3,
                              }}
                            >
                              30+
                            </div>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                            <div
                              style={{
                                width: 12,
                                height: 12,
                                backgroundColor: "#fff",
                                borderRadius: 2,
                              }}
                            />
                            <span
                              style={{
                                fontFamily: headingFont,
                                fontSize: 16,
                                fontWeight: 800,
                                color: "#fff",
                              }}
                            >
                              SoloTech
                            </span>
                          </div>
                        </div>

                        {/* Right grid: two small cards */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                          <div
                            style={{
                              backgroundColor: "#1D4ED8",
                              borderRadius: 8,
                              padding: 10,
                              flex: 1,
                              display: "flex",
                              flexDirection: "column",
                              gap: 4,
                            }}
                          >
                            <div
                              style={{
                                fontFamily: headingFont,
                                fontSize: 9,
                                fontWeight: 700,
                                color: "#fff",
                              }}
                            >
                              ACTIVITY
                            </div>
                            <div
                              style={{ width: "80%", height: 3, backgroundColor: "rgba(255,255,255,0.4)", borderRadius: 2 }}
                            />
                            <div
                              style={{ width: "60%", height: 3, backgroundColor: "rgba(255,255,255,0.25)", borderRadius: 2 }}
                            />
                          </div>
                          <div
                            style={{
                              backgroundColor: "#1D4ED8",
                              borderRadius: 8,
                              padding: 10,
                              flex: 1,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <div
                              style={{
                                fontFamily: headingFont,
                                fontSize: 10,
                                fontWeight: 700,
                                color: "#fff",
                              }}
                            >
                              THANKS!
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action row */}
                    <div
                      style={{
                        display: "flex",
                        gap: 16,
                        marginTop: 12,
                        fontFamily: bodyFont,
                        fontSize: 11,
                        color: "#aaa",
                        alignItems: "center",
                      }}
                    >
                      <span>☆ 1</span>
                      <span>○ 8</span>
                      <span style={{ width: 10, height: 10, backgroundColor: "#111", borderRadius: 1, display: "inline-block" }} />
                      <span>♡ 3</span>
                      <span>↑↓ 58</span>
                      <span>🔖</span>
                      <span>↑</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* oxkim comment */}
              <div style={{ padding: "16px 24px" }}>
                <div style={{ display: "flex", gap: 10 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      backgroundColor: "#86EFAC",
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        marginBottom: 4,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: headingFont,
                          fontSize: 13,
                          fontWeight: 700,
                          color: "#111",
                        }}
                      >
                        oxkim — onc
                      </span>
                      <span style={{ fontFamily: bodyFont, fontSize: 11, color: "#aaa" }}>
                        · 12h
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: bodyFont,
                        fontSize: 13,
                        color: "#333",
                      }}
                    >
                      yoo ngl this is nice
                    </div>
                    <div
                      style={{
                        display: "flex",
                        gap: 16,
                        marginTop: 8,
                        fontFamily: bodyFont,
                        fontSize: 11,
                        color: "#aaa",
                      }}
                    >
                      <span>○ 1</span>
                      <span style={{ width: 10, height: 10, backgroundColor: "#111", borderRadius: 1, display: "inline-block" }} />
                      <span>♡ 1</span>
                      <span>↑↓</span>
                      <span>🔖</span>
                      <span>↑</span>
                    </div>
                    <div
                      style={{
                        fontFamily: bodyFont,
                        fontSize: 12,
                        color: "#888",
                        marginTop: 8,
                      }}
                    >
                      Show 7 more replies
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cursor - coordinates relative to left panel */}
          <AnimatedCursor
            path={cursorPath}
            color="#A855F7"
            label="Matts AI agent"
            startFrame={0}
          />
        </div>

        {/* RIGHT: iMessage-style chat panel ~35% */}
        <div
          style={{
            flex: "0 0 35%",
            backgroundColor: "#ffffff",
            borderRadius: 16,
            overflow: "hidden",
            boxShadow: "0 4px 32px rgba(0,0,0,0.10)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* iOS status bar */}
          <div
            style={{
              backgroundColor: "#ffffff",
              padding: "10px 20px 4px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: headingFont,
                fontSize: 13,
                fontWeight: 700,
                color: "#111",
              }}
            >
              9:41
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              {/* Signal bars */}
              <div style={{ display: "flex", alignItems: "flex-end", gap: 1.5 }}>
                {[4, 6, 8, 10].map((h, i) => (
                  <div
                    key={i}
                    style={{
                      width: 3,
                      height: h,
                      backgroundColor: "#111",
                      borderRadius: 1,
                    }}
                  />
                ))}
              </div>
              {/* WiFi */}
              <span style={{ fontSize: 12, color: "#111" }}>📶</span>
              {/* Battery */}
              <div
                style={{
                  width: 20,
                  height: 10,
                  border: "1.5px solid #111",
                  borderRadius: 2,
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 1,
                }}
              >
                <div
                  style={{
                    width: "80%",
                    height: "70%",
                    backgroundColor: "#111",
                    borderRadius: 1,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    right: -4,
                    width: 2,
                    height: 5,
                    backgroundColor: "#111",
                    borderRadius: "0 1px 1px 0",
                  }}
                />
              </div>
            </div>
          </div>

          {/* iMessage nav */}
          <div
            style={{
              padding: "4px 16px 10px",
              display: "flex",
              alignItems: "center",
              borderBottom: "1px solid #f0f0f0",
            }}
          >
            <span
              style={{
                fontFamily: bodyFont,
                fontSize: 14,
                color: "#007AFF",
                marginRight: 8,
              }}
            >
              ‹ Chats
            </span>
            <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", gap: 10 }}>
              {/* Ashley avatar */}
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    backgroundColor: "#E85D3A",
                  }}
                />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: headingFont,
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#111",
                    textAlign: "center",
                  }}
                >
                  Ashley SM Agent
                </div>
                <div
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 11,
                    color: "#22C55E",
                    textAlign: "center",
                  }}
                >
                  online
                </div>
              </div>
            </div>
          </div>

          {/* Chat messages area */}
          <div
            style={{
              flex: 1,
              padding: "12px 12px",
              overflowY: "hidden",
              display: "flex",
              flexDirection: "column",
              gap: 2,
              backgroundColor: "#ffffff",
            }}
          >
            {MESSAGES.map((msg, i) => (
              <ChatBubble
                key={i}
                message={msg.text}
                isOutgoing={msg.isOutgoing}
                delay={msg.delayFrame}
                time={msg.time}
              />
            ))}
          </div>

          {/* iMessage input bar */}
          <div
            style={{
              padding: "8px 12px 12px",
              borderTop: "1px solid #f0f0f0",
              display: "flex",
              alignItems: "center",
              gap: 8,
              backgroundColor: "#fff",
            }}
          >
            <div style={{ fontSize: 20, color: "#aaa" }}>📎</div>
            <div
              style={{
                flex: 1,
                border: "1.5px solid #e0e0e0",
                borderRadius: 20,
                padding: "8px 14px",
                fontFamily: bodyFont,
                fontSize: 13,
                color: "#bbb",
              }}
            >
              Message
            </div>
            <div style={{ fontSize: 18, color: "#aaa" }}>◎</div>
            <div style={{ fontSize: 18, color: "#007AFF" }}>▶</div>
          </div>
        </div>
      </div>
    </div>
  );
};
