import { Geist, Fraunces } from "next/font/google";

export const geistSans = Geist({ 
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  // Latin-only subsets leave CJK to the system: without these the Japanese, Korean
  // and Chinese names on /aussie-english render as tofu boxes.
  fallback: [
    "system-ui",
    "Noto Sans KR",
    "Noto Sans JP",
    "Noto Sans SC",
    "Apple SD Gothic Neo",
    "Malgun Gothic",
    "Hiragino Sans",
    "PingFang SC",
    "Microsoft YaHei",
    "sans-serif",
  ],
});

export const fraunces = Fraunces({ 
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  fallback: ["Georgia", "Noto Serif KR", "Noto Serif JP", "Noto Serif SC", "serif"],
  axes: ["opsz", "SOFT"],
});
