import Link from "next/link";
import { getAllTools } from "@/lib/getTools";

export const metadata = {
  title: "AI Tools Directory – Discover the Best AI Tools",
  description:
    "Explore a curated directory of AI tools by category, pricing, and use case.",
};


export default function Home() {
  const tools = getAllTools();
  const categories = Array.from(new Set(tools.map((t) => t.category)));
  const featuredTools = tools.slice(0, 6);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24 animate-fade-in">
        <div className="mx-auto max-w-3xl text-center space-y-6">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Discover the Best{" "}
            <span className="gradient-text">AI Tools</span>
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            A curated directory of cutting-edge AI tools by category, pricing, and use case.
            Find the perfect solution for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/tools"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow transition-all hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5"
            >
              Explore All Tools
              <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="#categories"
              className="inline-flex items-center justify-center rounded-lg border border-input bg-background px-8 py-3 text-sm font-medium shadow-sm transition-all hover:bg-accent hover:text-accent-foreground hover:shadow-md"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y bg-muted/50">
        <div className="container mx-auto px-4 py-12">
          <div className="grid gap-8 md:grid-cols-3 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold gradient-text">{tools.length}+</div>
              <div className="text-sm text-muted-foreground">AI Tools Listed</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold gradient-text">{categories.length}</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold gradient-text">100%</div>
              <div className="text-sm text-muted-foreground">Free to Use</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tools */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Featured AI Tools
            </h2>
            <p className="text-muted-foreground">
              Handpicked selection of the most popular AI tools
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredTools.map((tool) => (
              <Link
                key={tool.id}
                href={`/tools/${tool.slug}`}
                className="group rounded-lg border bg-card p-6 shadow-sm card-hover"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                      {tool.name}
                    </h3>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      {tool.pricing}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {tool.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="rounded-md bg-secondary px-2 py-1">{tool.category}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/tools"
              className="inline-flex items-center text-sm font-medium text-primary hover:underline"
            >
              View all {tools.length} tools
              <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="bg-muted/50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Browse by Category
              </h2>
              <p className="text-muted-foreground">
                Explore AI tools organized by their primary use case
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => {
                const count = tools.filter((t) => t.category === category).length;
                return (
                  <Link
                    key={category}
                    href={`/categories/${category.toLowerCase()}`}
                    className="group rounded-lg border bg-card p-6 shadow-sm card-hover"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold capitalize group-hover:text-primary transition-colors">
                          {category}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {count} {count === 1 ? 'tool' : 'tools'}
                        </p>
                      </div>
                      <svg 
                        className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}