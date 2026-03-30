import { DEFAULT_DESCRIPTION, SITE_NAME } from "@/lib/seo-config";
import { getSiteUrl } from "@/lib/site-url";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  const base = getSiteUrl();

  return {
    name: SITE_NAME,
    short_name: "LayoutThrashing",
    description: DEFAULT_DESCRIPTION,
    start_url: "/",
    scope: "/",
    id: base,
    display: "browser",
    background_color: "#0f0f14",
    theme_color: "#0f0f14",
    lang: "en",
    orientation: "any",
    categories: ["education", "developer tools", "productivity"],
  };
}
