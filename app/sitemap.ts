import type { MetadataRoute } from "next";
import { NAVIGATION_TREE } from "../data/navigationTree";

const BASE_URL = "https://www.fizacglobal.com";
const DEFAULT_LOCALE = "ng";

type NavPillar = {
  sections: {
    slug: string;
    subSubCategories: { slug: string }[];
  }[];
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // 1. Core public pages
  const coreEntries: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/${DEFAULT_LOCALE}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/${DEFAULT_LOCALE}/shop/wrd-group-house`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/${DEFAULT_LOCALE}/shop/srv-group-appointment`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  // 2. Automatically collect all unique category & sub-category slugs from NAVIGATION_TREE
  const seenUrls = new Set(coreEntries.map((entry) => entry.url));
  const categoryEntries: MetadataRoute.Sitemap = [];

  (Object.values(NAVIGATION_TREE) as NavPillar[]).forEach((pillar) => {
    pillar.sections.forEach((subCat) => {
      const parentUrl = `${BASE_URL}/${DEFAULT_LOCALE}/shop/${subCat.slug}`;
      if (!seenUrls.has(parentUrl)) {
        seenUrls.add(parentUrl);
        categoryEntries.push({
          url: parentUrl,
          lastModified: now,
          changeFrequency: "weekly",
          priority: 0.9,
        });
      }

      subCat.subSubCategories.forEach((leaf) => {
        const leafUrl = `${BASE_URL}/${DEFAULT_LOCALE}/shop/${leaf.slug}`;
        if (!seenUrls.has(leafUrl)) {
          seenUrls.add(leafUrl);
          categoryEntries.push({
            url: leafUrl,
            lastModified: now,
            changeFrequency: "weekly",
            priority: 0.8,
          });
        }
      });
    });
  });

  return [...coreEntries, ...categoryEntries];
}