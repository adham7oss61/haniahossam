import type { MetadataRoute } from "next";
import { getPublicProjects } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const projects = await getPublicProjects();
  const now = new Date();

  return [
    ...[
      ["", 1],
      ["/about", 0.8],
      ["/work", 0.9],
      ["/services", 0.8],
      ["/reels", 0.8],
      ["/moodboards", 0.8],
      ["/clients", 0.7],
    ].map(([path, priority]) => ({
      url: `${siteUrl}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: priority as number,
    })),
    ...projects.map((project) => ({
      url: `${siteUrl}/work/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
