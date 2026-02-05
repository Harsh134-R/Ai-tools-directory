import tools from "@/data/tools.json";

export type Tool = {
  id: string;
  name: string;
  slug: string;
  category: string;
  pricing: string;
  description: string;
  website: string;
  tags: string[];
};

export function getAllTools(): Tool[] {
  return tools as Tool[];
}

export function getToolBySlug(slug: string): Tool | undefined {
  return getAllTools().find((tool) => tool.slug === slug);
}
