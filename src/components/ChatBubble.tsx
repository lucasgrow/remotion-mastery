import { useCurrentFrame, useVideoConfig, spring } from "remotion";

type ChatBubbleProps = {
  message: string;
  isOutgoing?: boolean;
  delay?: number;
  avatarColor?: string;
  time?: string;
};

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  isOutgoing = false,
  delay = 0,
  avatarColor = "#888",
  time = "",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  if (frame < delay) return null;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isOutgoing ? "flex-end" : "flex-start",
        padding: "2px 8px",
        opacity: progress,
        transform: `translateY(${(1 - progress) * 20}px)`,
      }}
    >
      <div
        style={{
          maxWidth: "85%",
          backgroundColor: isOutgoing ? "#dcf8c6" : "#ffffff",
          borderRadius: 12,
          padding: "8px 12px",
          fontSize: 12,
          fontFamily: "Inter, sans-serif",
          lineHeight: 1.4,
          color: "#1a1a1a",
          boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
          position: "relative",
        }}
      >
        {message}
        {time && (
          <span
            style={{
              fontSize: 9,
              color: "#999",
              marginLeft: 8,
              float: "right",
              marginTop: 4,
            }}
          >
            {time}
          </span>
        )}
      </div>
    </div>
  );
};
