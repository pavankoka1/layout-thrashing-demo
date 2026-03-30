import { GLOBAL_KEYWORDS, SITE_NAME } from "@/lib/seo-config";
import type { Metadata } from "next";

const title = "API reference — what forces layout & reflow";
const description =
  "Exhaustive list of DOM properties and methods that can force layout or style recalculation: offsetWidth, getBoundingClientRect, scrollTop, and more.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    ...GLOBAL_KEYWORDS,
    "DOM API reflow",
    "properties that force layout",
    "getComputedStyle",
    "offsetParent",
    "scrollHeight",
    "clientRect",
  ],
  alternates: { canonical: "/apis" },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: "/apis",
    type: "article",
  },
  twitter: {
    title: `${title} | ${SITE_NAME}`,
    description,
  },
};

export default function ApisLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
