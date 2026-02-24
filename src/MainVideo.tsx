import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ProgressBar } from "./components/ProgressBar";
import { LogoReveal } from "./scenes/LogoReveal";
import { ContraProfile } from "./scenes/ContraProfile";
import { SidebarZoom } from "./scenes/SidebarZoom";
import { ProductPage } from "./scenes/ProductPage";
import { AnywhereNetwork } from "./scenes/AnywhereNetwork";
import { ASCIIFace } from "./scenes/ASCIIFace";
import { ContraFeedCursors } from "./scenes/ContraFeedCursors";
import { AgencySite } from "./scenes/AgencySite";
import { AgentChaos } from "./scenes/AgentChaos";
import { AgentsAreToo } from "./scenes/AgentsAreToo";
import { SplitViewDemo } from "./scenes/SplitViewDemo";
import { CheckoutPayment } from "./scenes/CheckoutPayment";

const TOTAL_FRAMES = 1032;

// Progress bar: Intro → Problem → Solution → Features
const SECTIONS = [
  { label: "Intro", color: "#bfdbfe", startFrame: 0, endFrame: 390 },    // Logo→Profile→Product→Anywhere→ASCII
  { label: "Problem", color: "#fef08a", startFrame: 390, endFrame: 570 }, // Feed cursors→Agency
  { label: "Solution", color: "#fbcfe8", startFrame: 570, endFrame: 810 },// Chaos→Text→SplitView
  { label: "Features", color: "#ddd6fe", startFrame: 810, endFrame: 1032 },// Checkout→Receipt
];

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#ffffff" }}>
      {/* Timing from PLAYBOOK Remotion guide + frame evidence at 2fps */}

      {/* 0:00-0:01 (frames 0-30) — Logo sparkle + "co" text */}
      <Sequence from={0} durationInFrames={30} name="LogoReveal">
        <LogoReveal />
      </Sequence>

      {/* 0:01-0:03.5 (frames 30-105) — Profile page zoom into sidebar */}
      <Sequence from={30} durationInFrames={75} name="ContraProfile">
        <ContraProfile />
      </Sequence>

      {/* 0:03.5-0:05 (frames 105-150) — "Create" overlay + Product/Service/Subscription dropdown */}
      <Sequence from={105} durationInFrames={45} name="SidebarZoom">
        <SidebarZoom />
      </Sequence>

      {/* 0:05-0:07.5 (frames 150-225) — Product page with share dropdown */}
      <Sequence from={150} durationInFrames={75} name="ProductPage">
        <ProductPage />
      </Sequence>

      {/* 0:07.5-0:10 (frames 225-300) — "Anywhere" network visualization */}
      <Sequence from={225} durationInFrames={75} name="AnywhereNetwork">
        <AnywhereNetwork />
      </Sequence>

      {/* 0:10-0:13 (frames 300-390) — ASCII face + grid */}
      <Sequence from={300} durationInFrames={90} name="ASCIIFace">
        <ASCIIFace />
      </Sequence>

      {/* 0:13-0:17 (frames 390-510) — Feed with multiple cursors */}
      <Sequence from={390} durationInFrames={120} name="ContraFeedCursors">
        <ContraFeedCursors />
      </Sequence>

      {/* 0:17-0:19 (frames 510-570) — MovingFrames agency site */}
      <Sequence from={510} durationInFrames={60} name="AgencySite">
        <AgencySite />
      </Sequence>

      {/* 0:19-0:20 (frames 570-600) — Agent labels explosion */}
      <Sequence from={570} durationInFrames={30} name="AgentChaos">
        <AgentChaos />
      </Sequence>

      {/* 0:20-0:21.5 (frames 600-645) — "Agents are too" typewriter */}
      <Sequence from={600} durationInFrames={45} name="AgentsAreToo">
        <AgentsAreToo />
      </Sequence>

      {/* 0:21.5-0:27 (frames 645-810) — Split: feed + iMessage chat */}
      <Sequence from={645} durationInFrames={165} name="SplitViewDemo">
        <SplitViewDemo />
      </Sequence>

      {/* 0:27-0:34.4 (frames 810-1032) — Checkout + receipt */}
      <Sequence from={810} durationInFrames={222} name="CheckoutPayment">
        <CheckoutPayment />
      </Sequence>

      {/* Background audio from original video */}
      <Audio src={staticFile("audio.wav")} />

      {/* Progress bar overlay — always visible */}
      <ProgressBar sections={SECTIONS} totalFrames={TOTAL_FRAMES} />
    </AbsoluteFill>
  );
};
