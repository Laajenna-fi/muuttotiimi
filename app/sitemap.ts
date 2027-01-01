import type { MetadataRoute } from "next";
import { areas } from "./lib/areas";
import { SITE_URL } from "./lib/site";

// Only real pages belong here: Google ignores #fragment URLs.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    ...areas.map((a) => ({ url: `${SITE_URL}/${a.slug}` })),
  ];
}
