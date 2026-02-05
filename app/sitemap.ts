import { getAllTools } from "@/lib/getTools";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const tools = getAllTools();

  const toolPages = tools.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    lastModified: new Date(),
  }));

  const categories = Array.from(
    new Set(tools.map((tool) => tool.category.toLowerCase()))
  );

  const categoryPages = categories.map((category) => ({
    url: `${baseUrl}/categories/${category}`,
    lastModified: new Date(),
  }));

  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/tools`, lastModified: new Date() },
    ...toolPages,
    ...categoryPages,
  ];
}
