import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Newsletter } from "@/components/Newsletter";
import { ArticleCard } from "@/components/ArticleCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { articlesMeta } from "@/lib/articles";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — EcomStack" },
      { name: "description", content: "Guides, strategies, and tool breakdowns for ecommerce founders, dropshippers, and media buyers." },
      { property: "og:title", content: "Blog — EcomStack" },
      { property: "og:description", content: "Practical guides and tool reviews for ecommerce growth." },
    ],
    links: [{ rel: "canonical", href: "https://www.ecomstacked.io/blog/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "EcomStack Blog",
          url: "https://www.ecomstacked.io/blog/",
          description: "Guides, strategies, and tool breakdowns for ecommerce founders, dropshippers, and media buyers.",
          isPartOf: { "@type": "WebSite", name: "EcomStack", url: "https://www.ecomstacked.io/" },
        }),
      },
    ],
  }),
  component: BlogPage,
});

const blogCategories = ["All", "AI Tools", "Tracking", "Automation", "Productivity"];

function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const featured = articlesMeta.find((a) => a.featured);
  const filtered = articlesMeta.filter((a) => {
    const matchesCategory = activeCategory === "All" || a.category === activeCategory;
    const matchesSearch = !searchQuery || a.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      <Header />

      <section className="bg-card py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">Editorial Content</p>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl">Blog</h1>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
            Practical guides, tool reviews, and growth strategies for ecommerce founders and operators.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-display text-xl font-bold text-foreground">What you will find here</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            EcomStack publishes guides for people who run online stores: how to fix tracking so ad reports can be trusted, how to automate customer conversations without breaking platform rules, how to choose research and creative tools, and how to decide what is worth paying for. Each article links to the official documentation it relies on, so you can check the claims yourself.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Some articles contain affiliate links. If you buy through one, we may earn a commission at no extra cost to you. We do not claim to have tested a product unless the article says so, and statements about what a tool does are labeled as coming from the vendor. Read more on our <Link to="/about" className="text-brand underline underline-offset-2">About page</Link> and in the <Link to="/disclaimer" className="text-brand underline underline-offset-2">disclaimer</Link>.
          </p>
          <h3 className="mt-6 font-display text-base font-bold text-foreground">Topics we cover</h3>
          <ul className="mt-3 grid gap-2 text-sm text-foreground sm:grid-cols-2">
            <li><span className="font-semibold">Tracking and attribution:</span> pixels, the Conversions API, consent, and reading ad reports.</li>
            <li><span className="font-semibold">Automation:</span> comment-to-DM flows, messaging windows, and CRMs.</li>
            <li><span className="font-semibold">AI and research tools:</span> creative drafts, product images, and market research.</li>
            <li><span className="font-semibold">Operations:</span> funnels, shipping, and building a stack without overbuying.</li>
          </ul>
        </div>
      </section>

      {featured && (
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand">Featured Article</p>
            <ArticleCard {...featured} featured />
          </div>
        </section>
      )}

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {blogCategories.map((cat) => (
                <Button
                  key={cat}
                  variant={activeCategory === cat ? "default" : "secondary"}
                  size="sm"
                  onClick={() => setActiveCategory(cat)}
                  className="rounded-full text-xs"
                >
                  {cat}
                </Button>
              ))}
            </div>
            <div className="relative sm:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => (
              <ArticleCard key={article.slug} {...article} />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="py-12 text-center text-sm text-muted-foreground">No articles found matching your criteria.</p>
          )}
        </div>
      </section>

      <section className="pb-10 sm:pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-xl font-bold text-foreground">In-depth comparisons</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <a href="/blog/best-shopify-spy-tools/" className="block rounded-xl border border-border bg-card p-5 transition-all hover:border-brand/30 hover:shadow-md">
              <h3 className="font-display text-base font-bold text-foreground">Best Shopify Spy Tools (2026): Pricing and Features Compared</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">WinningHunter, PPSpy, Koala Inspector, Sell The Trend and Dropispy compared from their official pages: pricing, free options, limits and fit.</p>
            </a>
            <a href="/blog/wetracked-vs-triple-whale/" className="block rounded-xl border border-border bg-card p-5 transition-all hover:border-brand/30 hover:shadow-md">
              <h3 className="font-display text-base font-bold text-foreground">WeTracked vs Triple Whale (2026): Pricing, Features, Fit</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Two attribution tools compared on tracking approach, pricing and the kind of store each suits.</p>
            </a>
          </div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
}
