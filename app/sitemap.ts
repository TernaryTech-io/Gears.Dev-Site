import type { MetadataRoute } from "next"

import { changelog } from "@/content/changelog"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    { url: `${site.url}/changelog`, lastModified: changelog[0].date },
    { url: `${site.url}/roadmap` },
  ]
}
