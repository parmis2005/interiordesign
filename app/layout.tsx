import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header, Footer } from "@/components/chrome";
import { ScrollEffects } from "@/components/scroll-effects";
import "./globals.css";
const serif = localFont({
  src: [
    {
      path: "../public/fonts/cormorant-normal-400.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/cormorant-italic-400.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});
const sans = localFont({
  src: [
    {
      path: "../public/fonts/manrope-normal-400.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/manrope-normal-600.ttf",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "Persian Interior — Räume, die sich nach dir anfühlen.",
    template: "%s · Persian Interior",
  },
  description:
    "Ein eigenständiger Interior-Design-Entwurf: warme Materialien, zeitlose Räume und persönliche Wohnkonzepte. Entdecke Persian Interior.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Persian Interior — Interior Atelier",
    description: "Ein Zuhause. Ganz bei dir.",
    locale: "de_DE",
    type: "website",
    images: [{ url: "/images/hero.webp", width: 1536, height: 1024 }],
  },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f4ef",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="de"
      data-scroll-behavior="smooth"
      className={`${serif.variable} ${sans.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          Zum Inhalt springen
        </a>
        <Header />
        <ScrollEffects />
        {children}
        <Footer />
      </body>
    </html>
  );
}
