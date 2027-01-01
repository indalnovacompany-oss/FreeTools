import type { MetadataRoute } from "next";
import {
  CATEGORIES,
  getLiveTools,
  getToolHref,
  getCategoryHref,
  isCategoryIndexable,
} from "@/config/tools";
import { COUNTRIES, COUNTRY_TOOLS, getCountryToolHref } from "@/config/countryTools";
import { BLOG_POSTS } from "@/config/blogPosts";
import { SEO_LANGUAGES, getHubLanguageAlternates } from "@/config/seoLocales";
import {
  getAllLocalizedToolParams,
  getToolHreflangAlternates,
} from "@/config/localizedTools";
import { absoluteUrl } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = "2027-01-01";

  const hubAlternates = getHubLanguageAlternates();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: hubAlternates },
    },
    ...SEO_LANGUAGES.map((item) => ({
      url: absoluteUrl(`/${item.lang}`),
      lastModified: updated,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      alternates: { languages: hubAlternates },
    })),
    { url: absoluteUrl("/country"), lastModified: updated, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/blog"), lastModified: updated, changeFrequency: "weekly", priority: 0.85 },
    { url: absoluteUrl("/about"), lastModified: updated, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/contact"), lastModified: updated, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/privacy-policy"), lastModified: updated, changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/terms"), lastModified: updated, changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/disclaimer"), lastModified: updated, changeFrequency: "monthly", priority: 0.5 },
  ];

  const categoryPages: MetadataRoute.Sitemap = CATEGORIES.filter((cat) =>
    isCategoryIndexable(cat.id)
  ).map((cat) => ({
    url: absoluteUrl(getCategoryHref(cat.id)),
    lastModified: cat.updatedAt,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const liveToolPages: MetadataRoute.Sitemap = getLiveTools().map((tool) => {
    const hreflangs = getToolHreflangAlternates(tool.category, tool.slug);
    return {
      url: absoluteUrl(getToolHref(tool)),
      lastModified: tool.updatedAt,
      changeFrequency: "monthly",
      priority: tool.popular ? 0.9 : 0.8,
      ...(hreflangs ? { alternates: { languages: hreflangs } } : {}),
    };
  });

  const localizedToolPages: MetadataRoute.Sitemap = getAllLocalizedToolParams().map((p) => {
    const hreflangs = getToolHreflangAlternates(p.category, p.slug);
    return {
      url: absoluteUrl(`/${p.lang}/tools/${p.category}/${p.slug}`),
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.85,
      ...(hreflangs ? { alternates: { languages: hreflangs } } : {}),
    };
  });

  const countryHubPages: MetadataRoute.Sitemap = COUNTRIES.map((c) => ({
    url: absoluteUrl(`/country/${c.slug}`),
    lastModified: updated,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const countryToolPages: MetadataRoute.Sitemap = COUNTRY_TOOLS.map((t) => ({
    url: absoluteUrl(getCountryToolHref(t)),
    lastModified: updated,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const blogPostPages: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: post.updatedAt,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticPages,
    ...categoryPages,
    ...liveToolPages,
    ...localizedToolPages,
    ...countryHubPages,
    ...countryToolPages,
    ...blogPostPages,
  ];
}
