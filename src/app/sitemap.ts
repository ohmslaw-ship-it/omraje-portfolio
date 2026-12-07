import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";

const BASE_URL = "https://omraje-portfolio-tau.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: BASE_URL,
      lastModified,
    },
    ...projects.map((project) => ({
      url: `${BASE_URL}/work/${project.slug}`,
      lastModified,
    })),
  ];
}