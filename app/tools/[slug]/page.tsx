import { getAllTools, getToolBySlug } from "@/lib/getTools";
import { notFound } from "next/navigation";
import Link from "next/link";


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {
      title: "Tool Not Found – AI Tools Directory",
    };
  }

  return {
    title: `${tool.name} – AI Tool`,
    description: tool.description,
  };
}


export const revalidate = 86400;

export async function generateStaticParams() {
  const tools = getAllTools();

  return tools.map((tool) => ({
    slug: tool.slug,
  }));
}

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ToolDetailPage({ params }: PageProps) {
  const { slug } = await params;

  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const allTools = getAllTools();
  const relatedTools = allTools
    .filter(
      (t) => t.category === tool.category && t.id !== tool.id
    )
    .slice(0, 3);

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <div className="max-w-4xl mx-auto">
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
          <span className="text-foreground">{tool.name}</span>
        </nav>

        {/* Tool Header */}
        <div className="mb-8 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight">{tool.name}</h1>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/categories/${tool.category.toLowerCase()}`}
                  className="rounded-md bg-secondary px-3 py-1 text-sm font-medium hover:bg-secondary/80 transition-colors"
                >
                  {tool.category}
                </Link>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  {tool.pricing}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tool Description */}
        <div className="mb-8 rounded-lg border bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-3">About {tool.name}</h2>
          <p className="text-muted-foreground leading-relaxed">{tool.description}</p>
        </div>

        {/* CTA Button */}
        <div className="mb-12">
          <a
            href={tool.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow transition-all hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5"
          >
            Visit {tool.name}
            <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>

        {/* Tool Details */}
        <div className="mb-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              <h3 className="font-semibold">Category</h3>
            </div>
            <p className="text-muted-foreground capitalize">{tool.category}</p>
          </div>

          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="font-semibold">Pricing</h3>
            </div>
            <p className="text-muted-foreground">{tool.pricing}</p>
          </div>
        </div>

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight">
                Related {tool.category} Tools
              </h2>
              <Link
                href={`/categories/${tool.category.toLowerCase()}`}
                className="text-sm font-medium text-primary hover:underline"
              >
                View all
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {relatedTools.map((relatedTool) => (
                <Link
                  key={relatedTool.id}
                  href={`/tools/${relatedTool.slug}`}
                  className="group rounded-lg border bg-card p-4 shadow-sm card-hover"
                >
                  <div className="space-y-2">
                    <h3 className="font-semibold group-hover:text-primary transition-colors line-clamp-1">
                      {relatedTool.name}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {relatedTool.description}
                    </p>
                    <span className="inline-block rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                      {relatedTool.pricing}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
