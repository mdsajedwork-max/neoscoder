import type { MetadataRoute } from "next";
import { accessoriesData } from "@/data/accessoriesData";
import { softwareData } from "@/data/softwareData";
import { newsEventsData } from "@/data/newsEventsData";

const BASE_URL = "https://neoscoder.com";

const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/accessories", priority: 0.8, changeFrequency: "weekly" },
  { path: "/news-events", priority: 0.7, changeFrequency: "weekly" },
  { path: "/career", priority: 0.7, changeFrequency: "weekly" },
  { path: "/skybook", priority: 0.9, changeFrequency: "weekly" },
  { path: "/software", priority: 0.8, changeFrequency: "monthly" },
  { path: "/support", priority: 0.6, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = routes.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));

  const accessoryEntries: MetadataRoute.Sitemap = accessoriesData.products
    .filter((p) => p.id)
    .map((p) => ({
      url: `${BASE_URL}/accessories/${p.id}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.6,
    }));

  const softwareEntries: MetadataRoute.Sitemap = softwareData.products.map((p) => ({
    url: `${BASE_URL}/software/${p.id}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const newsEntries: MetadataRoute.Sitemap = newsEventsData.items.map((i) => ({
    url: `${BASE_URL}/news-events/${i.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticEntries, ...accessoryEntries, ...softwareEntries, ...newsEntries];
}
