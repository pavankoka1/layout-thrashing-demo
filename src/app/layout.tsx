import { ClientLayout } from "@/components/ClientLayout/ClientLayout";
import { ConcentricGlow } from "@/components/ConcentricGlow/ConcentricGlow";
import { WaterBubbleBackground } from "@/components/WaterBubbleBackground/WaterBubbleBackground";
import { VercelMetrics } from "@/components/layout/VercelMetrics";
import { getSiteUrl } from "@/lib/site-url";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default:
      "Layout Thrashing Deep Dive — Forced synchronous layout & batching",
    template: "%s | Layout Thrashing",
  },
  description:
    "Deep guide to layout thrashing: invalidation, forced synchronous layout (Document::UpdateStyleAndLayout), read–write batching, Chrome Performance Layout bars — with 3D pipeline context, interactive demos, and a full API reference.",
  keywords: [
    "layout thrashing",
    "forced reflow",
    "forced synchronous layout",
    "UpdateStyleAndLayout",
    "browser rendering",
    "Chrome Performance",
  ],
  openGraph: {
    type: "website",
    title: "Layout Thrashing Deep Dive",
    description:
      "Interactive guide to interleaved layout reads and writes, batching, and frame budgets.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} relative min-h-screen overflow-x-hidden bg-[var(--bg-primary)] font-sans text-[var(--text-primary)] antialiased`}
      >
        <ConcentricGlow />
        <WaterBubbleBackground />
        <ClientLayout>{children}</ClientLayout>
        <VercelMetrics />
      </body>
    </html>
  );
}
