import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Newsletter } from "@/components/Newsletter";
import { Shield, Eye, Target, Users, BookOpen, TrendingUp, CheckCircle2, FileSearch, ArrowRight, Package, Layers, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — EcomStack" },
      { name: "description", content: "EcomStack is a publisher of ecommerce tool guides and comparisons, with sources and affiliate disclosure." },
      { property: "og:title", content: "About — EcomStack" },
      { property: "og:description", content: "Tool guides and comparisons for ecommerce operators." },
    ],
    links: [{ rel: "canonical", href: "https://www.ecomstacked.io/about/" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="bg-card py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">About Us</p>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-foreground sm:text-4xl lg:text-5xl">We Help Ecommerce Brands Find Better Tools</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            EcomStack is an editorial publication dedicated to helping ecommerce founders, dropshippers, and online business operators discover, compare, and understand software tools for growth.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-20">

          {/* Mission */}
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand">Our Mission</p>
              <h2 className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">Cut Through the Noise</h2>
            </div>
            <div className="lg:col-span-3">
              <p className="text-sm leading-relaxed text-muted-foreground">
                The ecommerce software landscape is overwhelming. Hundreds of tools launch every year, each claiming to be the solution to your growth problems. For busy operators running stores, managing ads, and handling fulfillment, there simply isn't time to test everything.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                EcomStack exists to solve that problem. We take a research-driven, editorial approach to identifying tools that can help ecommerce businesses grow. We research tools from official documentation and vendor pages, compare alternatives side by side, and publish what we find in clear, practical content designed for operators — not software reviewers. We do not claim hands-on testing unless an article says so.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                We are not a marketplace or a lead generation platform. We are a publication. Our goal is to be the most trustworthy resource for ecommerce software recommendations on the internet.
              </p>
            </div>
          </div>

          {/* What We Cover */}
          <div>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand">Coverage Areas</p>
              <h2 className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">What We Cover</h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
                We focus on the software categories that have the biggest impact on ecommerce growth and daily operations.
              </p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Target, label: "Tracking & Attribution", desc: "Server-side tracking, conversion recovery, and ad attribution tools that give you accurate data" },
                { icon: Eye, label: "AI Content & Ad Creation", desc: "AI-powered platforms for generating ad creatives, product photos, and marketing copy at scale" },
                { icon: MessageSquare, label: "Chat Automation & CRM", desc: "Automated messaging, lead capture, and customer relationship tools for DM-driven sales" },
                { icon: TrendingUp, label: "Product Research & Optimization", desc: "Tools for finding winning products, analyzing competitors, and optimizing store performance" },
                { icon: Package, label: "Shipping & Fulfillment", desc: "Platforms that streamline shipping, reduce costs, and improve delivery speed across global markets" },
                { icon: Layers, label: "Funnels & Marketing Systems", desc: "All-in-one platforms for building sales funnels, email campaigns, and marketing automation" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-border bg-card p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface">
                      <item.icon className="h-4 w-4 text-brand" />
                    </div>
                    <h3 className="font-display text-sm font-bold text-foreground">{item.label}</h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Who This Site Is For */}
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand">Our Audience</p>
              <h2 className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">Who This Site Helps</h2>
            </div>
            <div className="lg:col-span-3">
              <p className="text-sm leading-relaxed text-muted-foreground">
                EcomStack is built for people who run online businesses and want practical, trustworthy guidance on what software to use. Whether you're just starting your first store or scaling an established brand, our content is designed to help you make better tool decisions.
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  "Dropshippers building and scaling their first or next store",
                  "Shopify store owners looking to optimize operations and increase profitability",
                  "Ecommerce founders evaluating new tools for tracking, automation, and growth",
                  "Media buyers improving ad attribution, creative production, and ROAS",
                  "Performance marketers testing new platforms for content and analytics",
                  "Small online business owners automating workflows to save time and resources"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* How We Evaluate Tools */}
          <div>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand">Our Process</p>
              <h2 className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">How We Evaluate Tools</h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
                We take a structured approach to researching software. Each tool we feature is checked against the criteria below before it appears on EcomStack. These criteria describe what we research; they are not a claim that we have tested every product ourselves.
              </p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { title: "Real-World Use Cases", desc: "We look at which ecommerce workflows a tool is built for, using the vendor's own documentation, and we label vendor claims as vendor claims." },
                { title: "Ease of Setup & Use", desc: "We read the vendor's setup and onboarding documentation to judge how complex implementation is likely to be. Complex onboarding is a real cost." },
                { title: "Value for Money", desc: "We compare published pricing with what the tool does and who it suits, and we tell you to confirm current prices with the vendor." },
                { title: "Integration & Compatibility", desc: "We check the integrations the vendor documents with platforms like Shopify, Meta Ads, Google Ads, and TikTok." },
                { title: "Support & Documentation", desc: "We review the support channels and documentation the vendor publishes. We have not tested support response times unless an article says so." },
                { title: "Competitive Landscape", desc: "We compare alternatives and note where each tool has a documented advantage or limitation." },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-border bg-card p-5">
                  <h3 className="font-display text-sm font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Editorial Values */}
          <div className="rounded-2xl border border-border bg-card p-8 sm:p-10">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand">Editorial Values</p>
              <h2 className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">Transparent and Reader-First</h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
                EcomStack is an editorial publication. We aim to give honest, useful guidance. Because we earn commissions from some links, we show our sources and label vendor claims so you can check them yourself.
              </p>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {[
                { icon: Shield, title: "Commission Disclosure", desc: "Some links are affiliate links, so we may earn a commission when you buy. That is a financial interest, and we say so on the page. Check pricing and terms with each vendor." },
                { icon: Eye, title: "Full Disclosure", desc: "When we use affiliate links, we label them clearly. We believe transparency builds trust, and we never hide our partnerships." },
                { icon: FileSearch, title: "Research-Driven", desc: "Recommendations are based on official documentation and published sources, with vendor claims labeled. We do not claim hands-on testing unless an article says so." },
              ].map((item) => (
                <div key={item.title} className="text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-surface">
                    <item.icon className="h-5 w-5 text-brand" />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h2 className="font-display text-lg font-bold text-foreground">Ready to find the right tools?</h2>
            <p className="mt-2 text-sm text-muted-foreground">Browse our curated directory of ecommerce software.</p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/tools">
                <Button variant="brand" className="gap-2">Explore Tools <ArrowRight className="h-4 w-4" /></Button>
              </Link>
              <Link to="/blog">
                <Button variant="outline">Read the Blog</Button>
              </Link>
            </div>
          </div>

        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
}
