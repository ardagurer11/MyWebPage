import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Arda Gürer · AI Engineer and Researcher",
  description: "Arda Gürer is an AI engineer and researcher in London building LLM applications and real-time video generation. Projects, research and experience.",
  // Site icons are the circuit-chip emblem: icon.svg, favicon.ico (browsers without SVG icons) and apple-icon.png
  // (iPhone home screen) in this folder, which Next links automatically; src/pages/_document.js links the same
  // files for the other pages.
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
