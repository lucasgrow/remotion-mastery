import { useCurrentFrame, interpolate, useVideoConfig } from "remotion";

// Characters used — mix of dense and light symbols
const CHARS = "01$@#%&*+=-:. ".split("");
const DENSE_CHARS = "01$@#%&*+=-".split("");

// Seeded pseudo-random
const hash = (n: number): number => {
  let x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

// Face silhouette mask — roughly a human head+shoulders bust
// Returns brightness 0-1 for position (0=outside, 1=inside face)
const getFaceMask = (
  normX: number, // 0-1 across
  normY: number  // 0-1 down
): number => {
  // Center the face
  const x = normX - 0.5; // -0.5 to 0.5
  const y = normY - 0.1; // shift up slightly

  // Head: roughly elliptical, taller than wide
  const headRx = 0.22;
  const headRy = 0.28;
  const headCY = 0.1;

  // Neck
  const neckW = 0.08;
  const neckTop = headCY + headRy;
  const neckBot = neckTop + 0.1;

  // Shoulders: trapezoid below neck
  const shoulderTop = neckBot;
  const shoulderBot = shoulderTop + 0.1;
  const shoulderW = 0.28;

  // Inside head?
  const headDist = Math.sqrt((x / headRx) ** 2 + ((y - headCY) / headRy) ** 2);
  if (headDist < 1) {
    // Brightness varies — brighter in center, darker at edges
    return Math.max(0.3, 1 - headDist * 0.7);
  }

  // Neck
  if (y > neckTop && y < neckBot && Math.abs(x) < neckW) {
    return 0.6;
  }

  // Shoulders
  if (y > shoulderTop && y < shoulderBot) {
    const maxW = neckW + ((y - shoulderTop) / (shoulderBot - shoulderTop)) * (shoulderW - neckW);
    if (Math.abs(x) < maxW) {
      return 0.4;
    }
  }

  return 0;
};

// Brightness to display character — denser chars = brighter area
const brightnessToChar = (brightness: number, rainVal: number): string => {
  if (brightness <= 0) return " ";
  const idx = Math.floor(brightness * (DENSE_CHARS.length - 1));
  // Add noise variation
  const noiseIdx = Math.floor(((idx + Math.floor(rainVal * 3)) % DENSE_CHARS.length + DENSE_CHARS.length) % DENSE_CHARS.length);
  return DENSE_CHARS[noiseIdx];
};

// Single face rendered as vertical columns of characters
const FaceBust: React.FC<{
  cellW: number;
  cellH: number;
  cols: number;
  rows: number;
  revealProgress: number; // 0-1 top to bottom
  rainSeed: number;
  charOpacity: number;
}> = ({ cellW, cellH, cols, rows, revealProgress, rainSeed, charOpacity }) => {
  const elements: React.ReactNode[] = [];

  for (let col = 0; col < cols; col++) {
    const normX = col / cols;
    const colElements: React.ReactNode[] = [];

    for (let row = 0; row < rows; row++) {
      const normY = row / rows;
      const brightness = getFaceMask(normX, normY);

      if (brightness <= 0) {
        colElements.push(
          <div
            key={row}
            style={{ height: cellH, width: cellW, display: "block" }}
          />
        );
        continue;
      }

      // Reveal top-to-bottom
      const revealThreshold = normY;
      const isRevealed = revealProgress >= revealThreshold;

      const rainVal = hash(col * 1000 + row + rainSeed * 37);
      const char = brightnessToChar(brightness, rainVal);

      // Character color — brighter = more white, dimmer = more gray
      const lightness = Math.round(brightness * 200 + 30);
      const color = `rgb(${lightness},${lightness},${lightness})`;

      colElements.push(
        <div
          key={row}
          style={{
            height: cellH,
            width: cellW,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color,
            opacity: isRevealed ? charOpacity : 0,
            fontSize: cellW * 0.85,
            fontFamily: "'Courier New', monospace",
            fontWeight: "normal",
            lineHeight: 1,
            userSelect: "none",
          }}
        >
          {char}
        </div>
      );
    }

    elements.push(
      <div
        key={col}
        style={{
          display: "flex",
          flexDirection: "column",
          width: cellW,
        }}
      >
        {colElements}
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        width: cols * cellW,
        height: rows * cellH,
      }}
    >
      {elements}
    </div>
  );
};

export const ASCIIFace: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps: _fps } = useVideoConfig();

  // Phase 1: 0-12 — single face reveals top to bottom
  const revealProgress = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 2: 25-50 — full face with rain
  const rainSeed = frame > 25 ? Math.floor((frame - 25) / 2) : 0;

  // Phase 3: 15-30 — transition to grid
  const singleOpacity = interpolate(frame, [15, 25], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const gridOpacity = interpolate(frame, [17, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Grid parameters — tiles fill entire 1920x1080
  // Based on reference: ~5 cols visible, ~3.5 rows visible, circles are large
  const circleSize = 340; // diameter of each circle cell
  const gridCols = 6; // extra cols to bleed off screen
  const gridRows = 4; // extra rows to bleed off screen
  const gap = 12;
  const totalW = gridCols * (circleSize + gap);
  const totalH = gridRows * (circleSize + gap);

  // Face char grid size inside single centered face
  const singleCols = 48;
  const singleRows = 60;
  const singleW = 420;
  const singleH = 520;
  const sCellW = singleW / singleCols;
  const sCellH = singleH / singleRows;

  // Face char grid inside each circle cell
  const gridFaceCols = 32;
  const gridFaceRows = 40;
  const gridFaceW = circleSize * 0.88;
  const gridFaceH = circleSize * 0.88;
  const gCellW = gridFaceW / gridFaceCols;
  const gCellH = gridFaceH / gridFaceRows;

  // Slight pan for the grid (slow drift)
  const panX = interpolate(frame, [50, 90], [0, -20], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panY = interpolate(frame, [50, 90], [0, -15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: "#000000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Phase 1+2: Single large centered face */}
      {frame < 30 && (
        <div
          style={{
            position: "absolute",
            opacity: singleOpacity,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FaceBust
            cellW={sCellW}
            cellH={sCellH}
            cols={singleCols}
            rows={singleRows}
            revealProgress={revealProgress}
            rainSeed={rainSeed}
            charOpacity={1}
          />
        </div>
      )}

      {/* Phase 3: Grid of faces filling full screen */}
      {frame > 15 && (
        <div
          style={{
            position: "absolute",
            top: -(totalH - 1080) / 2 + panY,
            left: -(totalW - 1920) / 2 + panX,
            width: totalW,
            height: totalH,
            display: "flex",
            flexWrap: "wrap",
            opacity: gridOpacity,
          }}
        >
          {Array.from({ length: gridCols * gridRows }).map((_, i) => {
            const col = i % gridCols;
            const row = Math.floor(i / gridCols);
            // Offset every other row for slight stagger feel
            const staggerDelay = col * 0.5 + row * 0.8;

            const cellRainSeed = rainSeed + i * 7;

            return (
              <div
                key={i}
                style={{
                  width: circleSize,
                  height: circleSize,
                  margin: gap / 2,
                  borderRadius: "50%",
                  backgroundColor: "#0a0a0a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  flexShrink: 0,
                  opacity: interpolate(
                    frame,
                    [17 + staggerDelay, 30 + staggerDelay],
                    [0, 1],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                  ),
                }}
              >
                <FaceBust
                  cellW={gCellW}
                  cellH={gCellH}
                  cols={gridFaceCols}
                  rows={gridFaceRows}
                  revealProgress={1}
                  rainSeed={cellRainSeed}
                  charOpacity={0.9}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
