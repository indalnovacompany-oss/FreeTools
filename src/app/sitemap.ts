import type { MetadataRoute } from "next";
import {
  CATEGORIES,
  getLiveTools,
  getToolHref,
  getCategoryHref,
  isCategoryIndexable,
} from "@/config/tools";
import { absoluteUrl } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const homeDate = "2026-12-29";

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: homeDate,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          en: absoluteUrl("/"),
          hi: absoluteUrl("/hi"),
        },
      },
    },
    {
      url: absoluteUrl("/hi"),
      lastModified: homeDate,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          en: absoluteUrl("/"),
          hi: absoluteUrl("/hi"),
        },
      },
    },
  ];

  const categoryPages: MetadataRoute.Sitemap = CATEGORIES.filter((cat) =>
    isCategoryIndexable(cat.id)
  ).map((cat) => ({
    url: absoluteUrl(getCategoryHref(cat.id)),
    lastModified: cat.updatedAt,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const liveToolPages: MetadataRoute.Sitemap = getLiveTools().map((tool) => ({
    url: absoluteUrl(getToolHref(tool)),
    lastModified: tool.updatedAt,
    changeFrequency: "monthly",
    priority: tool.popular ? 0.9 : 0.8,
  }));

  return [...staticPages, ...categoryPages, ...liveToolPages];
}
