import { GLOBAL_KEYWORDS, SITE_NAME } from "@/lib/seo-config";
import type { Metadata } from "next";

const title = "The concept — rendering pipeline & layout";
const description =
  "How the browser rendering pipeline works: style, layout (reflow), paint, composite — and why layout runs on demand when you read geometry.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    ...GLOBAL_KEYWORDS,
    "rendering pipeline",
    "layout phase",
    "on-demand layout",
    "style invalidation",
  ],
  alternates: { canonical: "/concept" },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: "/concept",
    type: "article",
  },
  twitter: {
    title: `${title} | ${SITE_NAME}`,
    description,
  },
};

export default function ConceptLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
