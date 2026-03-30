import { GLOBAL_KEYWORDS, SITE_NAME } from "@/lib/seo-config";
import type { Metadata } from "next";

const title = "The problem — layout thrashing & interactive demo";
const description =
  "What layout thrashing looks like in code: read–write loops that force synchronous layout every iteration — with a live flame chart and FPS demo.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    ...GLOBAL_KEYWORDS,
    "layout thrashing example",
    "reflow loop",
    "performance demo",
    "flame chart",
    "FPS",
  ],
  alternates: { canonical: "/problem" },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: "/problem",
    type: "article",
  },
  twitter: {
    title: `${title} | ${SITE_NAME}`,
    description,
  },
};

export default function ProblemLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
