import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/inter";
import "./globals.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { MotionProvider } from "../components/Motion";

export const metadata: Metadata = {
  metadataBase: new URL("https://bhumika955.github.io"),
  title: { default: "Bhumika Banke | MERN / Full Stack Developer", template: "%s | Bhumika Banke" },
  description:
    "Portfolio of Bhumika Banke, a MERN and Full Stack developer from Indore. React, Next.js, Node.js, FastAPI and AI-powered web apps.",
  openGraph: {
    title: "Bhumika Banke | MERN / Full Stack Developer",
    description: "React, Next.js, Node.js and AI-powered web apps. Case studies, experience and contact.",
    type: "website",
    url: "https://bhumika955.github.io/",
  },
};

export const viewport: Viewport = { themeColor: "#FBF8F2" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper">
            Skip to content
          </a>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
