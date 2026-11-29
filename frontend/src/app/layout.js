import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Arda Gürer · AI Engineer and Researcher",
  description: "Arda Gürer is an AI engineer and researcher in London building LLM applications and real-time video generation. Projects, research and experience.",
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
