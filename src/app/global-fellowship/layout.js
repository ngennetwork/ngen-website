import { Hanken_Grotesk, Libre_Caslon_Display } from "next/font/google";
import "./fellowship.css";

const display = Libre_Caslon_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ilec-display",
  display: "swap",
  adjustFontFallback: true,
});

const sans = Hanken_Grotesk({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-ilec-sans",
  display: "swap",
});

export const metadata = {
  icons: {
    icon: [
      { url: "/icon-fellowship.ico", sizes: "any" },
      { url: "/icon-fellowship.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/icon-fellowship-apple.png",
  },
};

export default function GlobalFellowshipLayout({ children }) {
  return (
    <div className={`${display.variable} ${sans.variable}`}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      {/* CJK files are large, so they load on this page only, not site-wide. */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500&family=Noto+Sans+TC:wght@400;500&display=swap"
        rel="stylesheet"
      />
      {children}
    </div>
  );
}
