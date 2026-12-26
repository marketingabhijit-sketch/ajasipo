import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadNotoBengali } from "@remotion/google-fonts/NotoSansBengali";

const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const notoBengali = loadNotoBengali("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["bengali"],
});

export const FONT_STACK = `${inter.fontFamily}, ${notoBengali.fontFamily}, system-ui, sans-serif`;
export const FONT_ASSAMESE = `${notoBengali.fontFamily}, ${inter.fontFamily}, system-ui, sans-serif`;
