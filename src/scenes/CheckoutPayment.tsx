import { useCurrentFrame, spring, interpolate, useVideoConfig } from "remotion";
import { headingFont, bodyFont } from "../fonts";
import { AnimatedCursor } from "../components/AnimatedCursor";
import { ChatBubble } from "../components/ChatBubble";

// Autofill typing helper
const useTypedText = (
  text: string,
  startFrame: number,
  charsPerFrame: number,
  currentFrame: number
): string => {
  const elapsed = currentFrame - startFrame;
  if (elapsed < 0) return "";
  const chars = Math.min(Math.floor(elapsed * charsPerFrame), text.length);
  return text.slice(0, chars);
};

export const CheckoutPayment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPhase2 = frame >= 120;

  // Phase 1: page slides/springs in
  const pageSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  // Autofill fields
  const cardNumber = useTypedText("6412 2456 2543 1245", 10, 1.0, frame);
  const expDate = useTypedText("12/27", 30, 0.7, frame);
  const cvc = useTypedText("676", 42, 0.6, frame);
  const zip = useTypedText("94118", 50, 0.6, frame);

  // Chat messages that appear sequentially in the floating widget
  const chatMessages = [
    {
      text: "✅ Search complete — pulled up a solid list of candidates. Filtering by portfolio quality, reviews, and availability... ⏳",
      isOutgoing: false,
      delay: 5,
      time: "11:46",
    },
    {
      text: "📋 Reviewing individual profiles, demo reels, and rate ranges... ⏳",
      isOutgoing: false,
      delay: 30,
      time: "11:47",
    },
    {
      text: "Shortlisting top matches based on your criteria... ⏳",
      isOutgoing: false,
      delay: 55,
      time: "11:48",
    },
    {
      text: "🖥 On it, Matt! Locating your payment info and processing your order for the AI-Powered Brand Kit (PRO) by Gizem Akdag...",
      isOutgoing: false,
      delay: 80,
      time: "11:49",
    },
  ];

  // Cursor path in screen space — moves over the Stripe right panel toward Pay button
  // Right panel spans x 938-1510, Pay button centered ~x=1215, y~548
  const cursorPath = [
    { x: 1100, y: 220, frame: 0 },   // start in form area
    { x: 1120, y: 280, frame: 20 },  // moving through card fields
    { x: 1150, y: 340, frame: 40 },  // past exp/CVC
    { x: 1180, y: 400, frame: 60 },  // past Country/ZIP
    { x: 1200, y: 450, frame: 80 },  // approaching Pay button
    { x: 1210, y: 478, frame: 100 }, // on Pay button
    { x: 1215, y: 480, frame: 115 }, // settled on Pay
    { x: 1215, y: 480, frame: 119 }, // stays
  ];

  // Phase 2 receipt entrance
  const receiptSpring = spring({
    frame: frame - 120,
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  const receiptOpacity = interpolate(frame, [120, 132], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Chat widget spring-in for phase 2
  const chatWidgetSpring2 = spring({
    frame: frame - 124,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  if (isPhase2) {
    // PHASE 2: Receipt page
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
        }}
      >
        {/* Receipt card */}
        <div
          style={{
            opacity: receiptOpacity,
            transform: `scale(${receiptSpring})`,
            width: 420,
            backgroundColor: "#ffffff",
            borderRadius: 16,
            padding: "40px 36px 32px",
            boxShadow: "0 4px 32px rgba(0,0,0,0.08)",
            border: "1px solid #e8e8e8",
          }}
        >
          {/* Sparkle icon */}
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <svg
              width="40"
              height="40"
              viewBox="0 0 60 60"
              fill="none"
            >
              <path
                d="M30 0 C32 22, 38 28, 60 30 C38 32, 32 38, 30 60 C28 38, 22 32, 0 30 C22 28, 28 22, 30 0Z"
                fill="#E85D3A"
              />
            </svg>
          </div>

          <div
            style={{
              fontFamily: headingFont,
              fontSize: 26,
              fontWeight: 700,
              color: "#111",
              marginBottom: 28,
              textAlign: "center",
            }}
          >
            Thanks for your payment
          </div>

          {/* Receipt 2x2 grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 0,
              marginBottom: 0,
              border: "1px solid #efefef",
              borderRadius: 10,
              overflow: "hidden",
            }}
          >
            <ReceiptCell label="DATE PAID" value="Feb 05, 2026, 1:16 PM" border="right bottom" />
            <ReceiptCell label="PAID TO" value="Gizem Akdag" border="bottom" />
            <ReceiptCell label="PAYMENT #C-1234" value="$1,000.00" border="right" />
            <ReceiptCell label="PAYMENT METHOD" value="VISA...4242" border="" />
          </div>

          {/* Processing fee row */}
          <div
            style={{
              marginTop: 8,
              border: "1px solid #efefef",
              borderRadius: 10,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "14px 18px",
                backgroundColor: "#fafafa",
              }}
            >
              <span
                style={{
                  fontFamily: bodyFont,
                  fontSize: 10,
                  fontWeight: 600,
                  color: "#aaa",
                  letterSpacing: 0.8,
                  textTransform: "uppercase" as const,
                }}
              >
                PROCESSING FEE
              </span>
              <span
                style={{
                  fontFamily: headingFont,
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#111",
                }}
              >
                $29.00
              </span>
            </div>
          </div>

          {/* Download receipt button */}
          <div
            style={{
              marginTop: 12,
              border: "1px solid #e0e0e0",
              borderRadius: 10,
              padding: "12px 0",
              textAlign: "center",
              fontFamily: bodyFont,
              fontSize: 14,
              color: "#333",
              fontWeight: 500,
            }}
          >
            Download receipt
          </div>
        </div>

        {/* Floating chat widget - phase 2 */}
        <div
          style={{
            position: "absolute",
            right: 140,
            top: "50%",
            transform: `translateY(-50%) scale(${chatWidgetSpring2})`,
            transformOrigin: "right center",
            width: 300,
            backgroundColor: "#fff",
            borderRadius: 16,
            boxShadow: "0 4px 24px rgba(0,0,0,0.14)",
            overflow: "hidden",
            border: "1px solid #e8e8e8",
          }}
        >
          {/* Widget header */}
          <div
            style={{
              padding: "10px 14px",
              backgroundColor: "#fff",
              borderBottom: "1px solid #f0f0f0",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ fontSize: 14, color: "#007AFF" }}>‹</span>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                backgroundColor: "#E85D3A",
                flexShrink: 0,
              }}
            />
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: headingFont,
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#111",
                }}
              >
                Ashley SM Agent
              </div>
              <div style={{ fontFamily: bodyFont, fontSize: 10, color: "#22C55E" }}>
                online
              </div>
            </div>
            <div style={{ display: "flex", gap: 6, fontSize: 14, color: "#999" }}>
              <span>⤡</span>
              <span>✕</span>
            </div>
          </div>

          <div style={{ padding: "8px 10px", maxHeight: 200, overflowY: "hidden" }}>
            <ChatBubble
              message="Shortlisting top matches based on your criteria... ⏳"
              isOutgoing={false}
              delay={0}
              time="11:48"
            />
            <ChatBubble
              message="🖥 On it, Matt! Locating your payment info and processing your order for the AI-Powered Brand Kit (PRO) by Gizem Akdag..."
              isOutgoing={false}
              delay={10}
              time="11:49"
            />
            <ChatBubble
              message="✅ All set, Matt! Your AI-Powered Brand Kit by Gizem Akdag is confirmed — $1,000. Receipt and download link have been sent to your email. Let me know if you need anything else!"
              isOutgoing={false}
              delay={20}
              time="11:52"
            />
          </div>

          {/* Input bar */}
          <div
            style={{
              padding: "8px 12px",
              borderTop: "1px solid #f0f0f0",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div style={{ fontSize: 16, color: "#aaa" }}>📎</div>
            <div
              style={{
                flex: 1,
                border: "1px solid #e0e0e0",
                borderRadius: 16,
                padding: "5px 12px",
                fontFamily: bodyFont,
                fontSize: 11,
                color: "#bbb",
              }}
            >
              Message
            </div>
            <div style={{ fontSize: 14, color: "#aaa" }}>◎</div>
            <div style={{ fontSize: 14, color: "#007AFF" }}>▶</div>
          </div>
        </div>
      </div>
    );
  }

  // PHASE 1: Contra product page (left) + Stripe "Confirm and pay" modal (right) + floating chat widget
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
      {/* Main content area */}
      <div
        style={{
          display: "flex",
          width: 1100,
          height: 820,
          backgroundColor: "#ffffff",
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 8px 48px rgba(0,0,0,0.10)",
          transform: `scale(${pageSpring})`,
          transformOrigin: "center center",
        }}
      >
        {/* LEFT: Contra product page */}
        <div
          style={{
            flex: "0 0 48%",
            padding: "40px 36px",
            borderRight: "1px solid #f0f0f0",
            display: "flex",
            flexDirection: "column",
            gap: 0,
            overflowY: "hidden",
          }}
        >
          {/* Creator info */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                backgroundColor: "#DDD6FE",
                flexShrink: 0,
              }}
            />
            <div>
              <div
                style={{
                  fontFamily: headingFont,
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#111",
                }}
              >
                Gizem Akdag
              </div>
            </div>
          </div>

          {/* Price */}
          <div
            style={{
              fontFamily: headingFont,
              fontSize: 40,
              fontWeight: 800,
              color: "#111",
              marginBottom: 8,
            }}
          >
            $1,000.00
          </div>

          {/* Product name */}
          <div
            style={{
              fontFamily: headingFont,
              fontSize: 18,
              fontWeight: 700,
              color: "#111",
              marginBottom: 12,
            }}
          >
            SoloTech - AI Brand Kit
          </div>

          {/* Description */}
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: 12,
              color: "#666",
              lineHeight: 1.6,
              marginBottom: 24,
            }}
          >
            Introducing the SoloTech AI Brand Kit. Featuring 30 unique design items tailored for
            your creative needs. After extensive research and experimentation with various styles,
            I've handpicked the best elements to create this comprehensive collection.
          </div>

          {/* Divider */}
          <div style={{ borderTop: "1px solid #f0f0f0", marginBottom: 20 }} />

          {/* Gizem gets paid 100% */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                backgroundColor: "#22C55E",
              }}
            />
            <div>
              <span
                style={{
                  fontFamily: headingFont,
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#111",
                }}
              >
                Gizem gets paid{" "}
                <span style={{ color: "#22C55E" }}>100%</span>
              </span>
              <div
                style={{
                  fontFamily: bodyFont,
                  fontSize: 11,
                  color: "#888",
                }}
              >
                Contra takes $0 ···
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Stripe "Confirm and pay" modal */}
        <div
          style={{
            flex: "0 0 52%",
            backgroundColor: "#FDE8E8",
            display: "flex",
            flexDirection: "column",
            overflowY: "hidden",
          }}
        >
          {/* Modal header */}
          <div
            style={{
              padding: "20px 28px 16px",
              borderBottom: "1px solid rgba(0,0,0,0.06)",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            {/* Small red cursor coord badge */}
            <div
              style={{
                backgroundColor: "#EF4444",
                color: "#fff",
                fontFamily: bodyFont,
                fontSize: 9,
                fontWeight: 600,
                padding: "2px 7px",
                borderRadius: 4,
              }}
            >
              VISA DEBIT
            </div>
            <div
              style={{
                fontFamily: headingFont,
                fontSize: 16,
                fontWeight: 700,
                color: "#111",
                flex: 1,
                textAlign: "center",
              }}
            >
              Confirm and pay
            </div>
          </div>

          <div style={{ padding: "16px 28px", flex: 1, overflowY: "hidden" }}>
            {/* Payment method tabs */}
            <div
              style={{
                display: "flex",
                gap: 8,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  flex: 1,
                  padding: "10px 14px",
                  backgroundColor: "#fff",
                  border: "2px solid #2563EB",
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <div
                  style={{
                    width: 20,
                    height: 14,
                    backgroundColor: "#1D4ED8",
                    borderRadius: 3,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{ width: 10, height: 2, backgroundColor: "#fff", borderRadius: 1 }}
                  />
                </div>
                <span
                  style={{
                    fontFamily: headingFont,
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#111",
                  }}
                >
                  Card
                </span>
              </div>
              <div
                style={{
                  flex: 1,
                  padding: "10px 14px",
                  backgroundColor: "#fff",
                  border: "1px solid #e0e0e0",
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  opacity: 0.6,
                }}
              >
                <span style={{ fontFamily: bodyFont, fontSize: 10, color: "#666" }}>G Pay</span>
                <span
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 12,
                    color: "#666",
                  }}
                >
                  Google Pay
                </span>
              </div>
            </div>

            {/* Card number field */}
            <div style={{ marginBottom: 10 }}>
              <div
                style={{
                  fontFamily: bodyFont,
                  fontSize: 11,
                  color: "#666",
                  marginBottom: 4,
                }}
              >
                Card number
              </div>
              <div
                style={{
                  border: "1px solid #d0d0d0",
                  borderRadius: 6,
                  padding: "10px 12px",
                  backgroundColor: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 14,
                    color: cardNumber ? "#111" : "#bbb",
                  }}
                >
                  {cardNumber || "Card number"}
                </span>
                {/* Card logos */}
                <div style={{ display: "flex", gap: 3 }}>
                  {[
                    { bg: "#1A1F71", label: "V" },
                    { bg: "#EB001B", label: "M" },
                    { bg: "#2566AF", label: "A" },
                    { bg: "#FF6600", label: "J" },
                  ].map((c, i) => (
                    <div
                      key={i}
                      style={{
                        width: 24,
                        height: 16,
                        backgroundColor: c.bg,
                        borderRadius: 3,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 7,
                        color: "#fff",
                        fontWeight: 800,
                      }}
                    >
                      {c.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Expiration + CVC row */}
            <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 11,
                    color: "#666",
                    marginBottom: 4,
                  }}
                >
                  Expiration
                </div>
                <div
                  style={{
                    border: "1px solid #d0d0d0",
                    borderRadius: 6,
                    padding: "10px 12px",
                    backgroundColor: "#fff",
                    fontFamily: bodyFont,
                    fontSize: 14,
                    color: expDate ? "#111" : "#bbb",
                  }}
                >
                  {expDate || "MM/YY"}
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 11,
                    color: "#666",
                    marginBottom: 4,
                  }}
                >
                  CVC
                </div>
                <div
                  style={{
                    border: "1px solid #d0d0d0",
                    borderRadius: 6,
                    padding: "10px 12px",
                    backgroundColor: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontFamily: bodyFont,
                      fontSize: 14,
                      color: cvc ? "#111" : "#bbb",
                    }}
                  >
                    {cvc || "CVC"}
                  </span>
                  <div
                    style={{
                      width: 20,
                      height: 14,
                      border: "1.5px solid #ccc",
                      borderRadius: 2,
                      position: "relative",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        bottom: -1,
                        left: 2,
                        width: 6,
                        height: 6,
                        backgroundColor: "#ccc",
                        borderRadius: 1,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Country + ZIP row */}
            <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 11,
                    color: "#666",
                    marginBottom: 4,
                  }}
                >
                  Country
                </div>
                <div
                  style={{
                    border: "1px solid #d0d0d0",
                    borderRadius: 6,
                    padding: "10px 12px",
                    backgroundColor: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: bodyFont,
                    fontSize: 13,
                    color: "#111",
                  }}
                >
                  United States
                  <span style={{ color: "#aaa", fontSize: 11 }}>∨</span>
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 11,
                    color: "#666",
                    marginBottom: 4,
                  }}
                >
                  ZIP
                </div>
                <div
                  style={{
                    border: "1px solid #d0d0d0",
                    borderRadius: 6,
                    padding: "10px 12px",
                    backgroundColor: "#fff",
                    fontFamily: bodyFont,
                    fontSize: 14,
                    color: zip ? "#111" : "#bbb",
                  }}
                >
                  {zip || "ZIP"}
                </div>
              </div>
            </div>

            {/* Pay button */}
            <div
              style={{
                backgroundColor: "#1a0a2e",
                color: "#fff",
                fontFamily: headingFont,
                fontSize: 15,
                fontWeight: 700,
                padding: "14px 0",
                borderRadius: 8,
                textAlign: "center",
                marginBottom: 8,
              }}
            >
              Pay $1,000.00
            </div>

            {/* SSL note */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 5,
                marginBottom: 12,
                fontFamily: bodyFont,
                fontSize: 11,
                color: "#888",
              }}
            >
              🔒 SSL Secure Payment
            </div>

            {/* Subtotal breakdown */}
            <div
              style={{
                borderTop: "1px solid #e8e8e8",
                paddingTop: 10,
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: bodyFont,
                  fontSize: 12,
                  color: "#666",
                }}
              >
                <span>Subtotal</span>
                <span>$1000.00</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontFamily: bodyFont,
                  fontSize: 12,
                  color: "#666",
                }}
              >
                <span style={{ textDecoration: "underline" }}>Stripe processing fee</span>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span>$4.03</span>
                  {/* Avatar + COVERED badge */}
                  <div
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: "50%",
                      backgroundColor: "#DDD6FE",
                    }}
                  />
                  <span
                    style={{
                      backgroundColor: "#DCFCE7",
                      color: "#16A34A",
                      fontSize: 9,
                      fontWeight: 700,
                      fontFamily: headingFont,
                      padding: "2px 6px",
                      borderRadius: 4,
                    }}
                  >
                    COVERED
                  </span>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontFamily: bodyFont,
                  fontSize: 12,
                  color: "#111",
                  fontWeight: 600,
                  paddingTop: 4,
                  borderTop: "1px solid #f0f0f0",
                }}
              >
                <span>Due today</span>
                <span>
                  <span style={{ color: "#888", marginRight: 4 }}>USD</span>$1,000.00
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating iMessage chat widget */}
      <div
        style={{
          position: "absolute",
          right: 80,
          bottom: 100,
          width: 320,
          backgroundColor: "#fff",
          borderRadius: 16,
          boxShadow: "0 4px 32px rgba(0,0,0,0.16)",
          overflow: "hidden",
          border: "1px solid #e8e8e8",
          transform: `scale(${pageSpring})`,
          transformOrigin: "bottom right",
        }}
      >
        {/* Widget header */}
        <div
          style={{
            padding: "10px 14px",
            backgroundColor: "#fff",
            borderBottom: "1px solid #f0f0f0",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{ fontSize: 14, color: "#007AFF" }}>‹</span>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              backgroundColor: "#E85D3A",
              flexShrink: 0,
            }}
          />
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontFamily: headingFont,
                fontSize: 12,
                fontWeight: 700,
                color: "#111",
              }}
            >
              Ashley SM Agent
            </div>
            <div style={{ fontFamily: bodyFont, fontSize: 10, color: "#22C55E" }}>
              online
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, fontSize: 14, color: "#999" }}>
            <span>⤡</span>
            <span>✕</span>
          </div>
        </div>

        {/* Chat messages */}
        <div style={{ padding: "8px 10px", backgroundColor: "#f8f8f8", maxHeight: 220, overflowY: "hidden" }}>
          {chatMessages.map((msg, i) => (
            <ChatBubble
              key={i}
              message={msg.text}
              isOutgoing={msg.isOutgoing}
              delay={msg.delay}
              time={msg.time}
            />
          ))}
        </div>

        {/* Input bar */}
        <div
          style={{
            padding: "8px 12px",
            borderTop: "1px solid #f0f0f0",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div style={{ fontSize: 16, color: "#aaa" }}>📎</div>
          <div
            style={{
              flex: 1,
              border: "1px solid #e0e0e0",
              borderRadius: 16,
              padding: "5px 12px",
              fontFamily: bodyFont,
              fontSize: 11,
              color: "#bbb",
            }}
          >
            Message
          </div>
          <div style={{ fontSize: 14, color: "#aaa" }}>◎</div>
          <div style={{ fontSize: 14, color: "#007AFF" }}>▶</div>
        </div>
      </div>

      {/* Cursor - screen space coords */}
      <AnimatedCursor
        path={cursorPath}
        color="#A855F7"
        label="Matt's AI agent"
        startFrame={0}
      />
    </div>
  );
};

// Receipt cell for 2x2 grid
const ReceiptCell: React.FC<{
  label: string;
  value: string;
  border: string;
}> = ({ label, value, border }) => (
  <div
    style={{
      padding: "14px 18px",
      borderRight: border.includes("right") ? "1px solid #efefef" : "none",
      borderBottom: border.includes("bottom") ? "1px solid #efefef" : "none",
    }}
  >
    <div
      style={{
        fontFamily: bodyFont,
        fontSize: 9,
        fontWeight: 600,
        color: "#aaa",
        letterSpacing: 0.8,
        textTransform: "uppercase" as const,
        marginBottom: 4,
      }}
    >
      {label}
    </div>
    <div
      style={{
        fontFamily: headingFont,
        fontSize: 14,
        fontWeight: 600,
        color: "#111",
      }}
    >
      {value}
    </div>
  </div>
);
