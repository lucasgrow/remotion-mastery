import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

export const { fontFamily: headingFont } = loadInter("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin"],
});

export const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["300", "400", "500", "600"],
  subsets: ["latin"],
});
