import { GLOBAL_KEYWORDS, SITE_NAME } from "@/lib/seo-config";
import type { Metadata } from "next";

const title = "The solution — batch reads & writes, rAF";
const description =
  "Fix layout thrashing by separating read and write phases: batch DOM reads, then writes; use requestAnimationFrame; measure once and apply many times.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    ...GLOBAL_KEYWORDS,
    "batch DOM reads",
    "read write separation",
    "avoid layout thrashing",
    "optimize reflow",
  ],
  alternates: { canonical: "/solution" },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: "/solution",
    type: "article",
  },
  twitter: {
    title: `${title} | ${SITE_NAME}`,
    description,
  },
};

export default function SolutionLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
