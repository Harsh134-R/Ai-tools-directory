"use client";

import { useState } from "react";
import Link from "next/link";
import { getAllTools, Tool } from "@/lib/getTools";

export default function ToolsPage() {
  const tools = getAllTools();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [pricing, setPricing] = useState("All");

  // State for custom dropdown toggles
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);

  const categories = ["All", ...new Set(tools.map((t) => t.category))];
  const pricingOptions = ["All", ...new Set(tools.map((t) => t.pricing))];

  const filteredTools = tools.filter((tool) => {
    const matchesSearch = 
      tool.name.toLowerCase().includes(search.toLowerCase()) ||
      tool.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = category === "All" || tool.category === category;
    const matchesPricing = pricing === "All" || tool.pricing === pricing;

    return matchesSearch && matchesCategory && matchesPricing;
  });

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      {/* Header */}
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">All AI Tools</h1>
        <p className="text-muted-foreground">
          Browse {tools.length} curated AI tools. Use filters to find exactly what you need.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search tools..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-10 py-2.5 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
          </div>

          {/* Custom Category Dropdown */}
          <div className="relative w-full md:w-[220px]">
            <button
              onClick={() => setCategoryOpen(!categoryOpen)}
              className="flex w-full items-center justify-between rounded-lg border border-input bg-background px-4 py-2.5 text-sm shadow-sm hover:bg-accent transition-all"
            >
              <span className="truncate">{category === "All" ? "All Categories" : category}</span>
              <svg className={`h-4 w-4 transition-transform ${categoryOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {categoryOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setCategoryOpen(false)} />
                <div className="absolute top-full z-50 mt-2 w-full overflow-hidden rounded-lg border bg-background shadow-xl animate-in fade-in zoom-in-95 duration-200">
                  <div className="max-h-60 overflow-y-auto py-1">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => { setCategory(cat); setCategoryOpen(false); }}
                        className={`flex w-full items-center px-4 py-2 text-sm hover:bg-primary/10 ${category === cat ? "text-primary font-bold bg-primary/5" : ""}`}
                      >
                        {cat === "All" ? "All Categories" : cat}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Custom Pricing Dropdown */}
          <div className="relative w-full md:w-[200px]">
            <button
              onClick={() => setPricingOpen(!pricingOpen)}
              className="flex w-full items-center justify-between rounded-lg border border-input bg-background px-4 py-2.5 text-sm shadow-sm hover:bg-accent transition-all"
            >
              <span className="truncate">{pricing === "All" ? "All Pricing" : pricing}</span>
              <svg className={`h-4 w-4 transition-transform ${pricingOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {pricingOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setPricingOpen(false)} />
                <div className="absolute top-full z-50 mt-2 w-full overflow-hidden rounded-lg border bg-background shadow-xl animate-in fade-in zoom-in-95 duration-200">
                  <div className="py-1">
                    {pricingOptions.map((price) => (
                      <button
                        key={price}
                        onClick={() => { setPricing(price); setPricingOpen(false); }}
                        className={`flex w-full items-center px-4 py-2 text-sm hover:bg-primary/10 ${pricing === price ? "text-primary font-bold bg-primary/5" : ""}`}
                      >
                        {price === "All" ? "All Pricing" : price}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Active Filters Tokens */}
        {(category !== "All" || pricing !== "All" || search) && (
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {category !== "All" && (
              <FilterChip label={category} onClear={() => setCategory("All")} />
            )}
            {pricing !== "All" && (
              <FilterChip label={pricing} onClear={() => setPricing("All")} />
            )}
            {search && (
              <FilterChip label={`"${search}"`} onClear={() => setSearch("")} />
            )}
            <button onClick={() => {setCategory("All"); setPricing("All"); setSearch("");}} className="text-xs text-muted-foreground hover:text-foreground">
              Clear all
            </button>
          </div>
        )}
      </div>

      <div className="mb-6 text-sm text-muted-foreground">
        Showing {filteredTools.length} of {tools.length} tools
      </div>

      {/* Tools Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool: Tool) => (
            <Link key={tool.id} href={`/tools/${tool.slug}`} className="group rounded-lg border bg-card p-6 shadow-sm hover:shadow-md transition-all">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-xl font-semibold group-hover:text-primary transition-colors">{tool.name}</h2>
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">{tool.pricing}</span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-3">{tool.description}</p>
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium">{tool.category}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <NoResults onClear={() => {setCategory("All"); setPricing("All"); setSearch("");}} />
      )}
    </div>
  );
}

// Helper Components for cleaner code
function FilterChip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
      {label}
      <button onClick={onClear} className="hover:text-primary/80">
        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </span>
  );
}

function NoResults({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <h3 className="text-lg font-semibold mb-2">No tools found</h3>
      <p className="text-sm text-muted-foreground mb-4">Try adjusting your filters</p>
      <button onClick={onClear} className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90">
        Clear filters
      </button>
    </div>
  );
}