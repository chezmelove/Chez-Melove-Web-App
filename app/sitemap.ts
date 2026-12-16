import type { MetadataRoute } from "next";
import { SERVICES_DATA } from "@/data/services";

const BASE_URL = "https://melove.co.za";

export default function sitemap(): MetadataRoute.Sitemap {
  const coreRoutes = [
    { path: "", priority: 1.0 },
    { path: "/services", priority: 0.9 },
    { path: "/gallery", priority: 0.8 },
    { path: "/about", priority: 0.7 },
    { path: "/contact", priority: 0.9 },
    { path: "/treatment", priority: 0.7 },
  ];

  const staticEntries: MetadataRoute.Sitemap = coreRoutes.map(
    ({ path, priority }) => ({
      url: `${BASE_URL}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority,
    })
  );

  const serviceEntries: MetadataRoute.Sitemap = SERVICES_DATA.map(
    (service) => ({
      url: `${BASE_URL}/services/${service.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.75,
    })
  );

  return [...staticEntries, ...serviceEntries];
}
