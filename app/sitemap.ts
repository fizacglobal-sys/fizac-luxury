import type { MetadataRoute } from "next";

const BASE_URL = "https://www.fizacglobal.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/ng",
    "/ng/shop/wrd-group-house",
    "/ng/shop/srv-group-appointment",
    "/ng/account",
    "/ng/bag",
    "/ng/wishlist",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/ng" ? "weekly" : "monthly",
    priority: route === "" || route === "/ng" ? 1.0 : 0.8,
  }));
}