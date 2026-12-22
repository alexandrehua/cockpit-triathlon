import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cockpit Triathlon · ton entraînement en une phrase chaque matin",
  description:
    "Cockpit Triathlon lit ta montre et te dit chaque matin quoi faire : récupérer ou foncer. Séances claires, récupération et nutrition reliées. Liste d'attente ouverte.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Cockpit Triathlon",
    description: "Ton entraînement de triathlon en une phrase chaque matin.",
    images: ["/captures/auj-v2.webp"],
    locale: "fr_FR",
    type: "website",
  },
};
export const viewport: Viewport = { themeColor: "#10151D", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
