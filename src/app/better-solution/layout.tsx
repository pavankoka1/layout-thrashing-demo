import { GLOBAL_KEYWORDS, SITE_NAME } from "@/lib/seo-config";
import type { Metadata } from "next";

const title = "Better solutions — FastDOM & virtual DOM";
const description =
  "Libraries and frameworks that batch layout work: FastDOM for automatic read/write scheduling, and how virtual DOM batching reduces reflow risk.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    ...GLOBAL_KEYWORDS,
    "FastDOM",
    "virtual DOM",
    "React reflow",
    "Vue batching",
    "DOM batching library",
  ],
  alternates: { canonical: "/better-solution" },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: "/better-solution",
    type: "article",
  },
  twitter: {
    title: `${title} | ${SITE_NAME}`,
    description,
  },
};

export default function BetterSolutionLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
