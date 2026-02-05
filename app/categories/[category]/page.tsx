import { getAllTools } from "@/lib/getTools";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  return {
    title: `${category} AI Tools – AI Tools Directory`,
    description: `Explore the best AI tools for ${category}.`,
  };
}


export const revalidate = 86400;

export async function generateStaticParams() {
  const tools = getAllTools();
  const categories = Array.from(new Set(tools.map((t) => t.category)));

  return categories.map((category) => ({
    category: category.toLowerCase(),
  }));
}

type PageProps = {
  params: Promise<{
    category: string;
  }>;
};

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;

  const tools = getAllTools().filter(
    (tool) => tool.category.toLowerCase() === category
  );

  if (tools.length === 0) {
    notFound();
  }

  const categoryName = tools[0].category;

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <Link href="/tools" className="hover:text-foreground transition-colors">
          Tools
        </Link>
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-foreground capitalize">{categoryName}</span>
      </nav>

      {/* Header */}
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl capitalize">
          {categoryName} AI Tools
        </h1>
        <p className="text-muted-foreground">
          Discover {tools.length} {categoryName.toLowerCase()} tools to enhance your workflow
        </p>
      </div>

      {/* Tools Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <Link
            key={tool.id}
            href={`/tools/${tool.slug}`}
            className="group rounded-lg border bg-card p-6 shadow-sm card-hover"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-xl font-semibold group-hover:text-primary transition-colors line-clamp-1">
                  {tool.name}
                </h2>
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary shrink-0">
                  {tool.pricing}
                </span>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-3">
                {tool.description}
              </p>
              <div className="flex items-center gap-2 pt-2">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  {tool.category}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Back to all tools */}
      <div className="mt-12 text-center">
        <Link
          href="/tools"
          className="inline-flex items-center text-sm font-medium text-primary hover:underline"
        >
          <svg className="mr-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          View all tools
        </Link>
      </div>
    </div>
  );
}