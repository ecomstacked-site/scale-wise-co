import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

// Affiliate links
const LINKS = {
  wetracked: "https://www.wetracked.io/?ref=ddf2eabf-bf17-4363-aaef-585e9c4e763a",
  holo: "https://tryholo.ai/?utm_medium=affiliate&utm_source=4988344&utm_campaign=41932&im_ref=VR4UEcxOMxyZW1iwCnQUZz87Uku1QdzxZTtOR00&utm_ad_id=3273895&irgwc=1&afsrc=1",
  manychat: "https://manychat.com/?irclickid=VnSTflW-KxycRDrzAA0SXwH3Ukpy-iUnJQllWI0&irgwc=1&utm_source=Affiliate&utm_content=LETHUY&utm_medium=Impact&utm_campaign=Online%20Tracking%20Link",
  evebee: "https://www.everbee.io/?via=EcomStack",
  easyship: "https://www.easyship.com/?utm_campaign=4988344&utm_term=10435&utm_content=666308&utm_medium=affiliate&irclickid=1Sd0JU24pxyZWXzxnEWLWz28Uku1lr3BZTtIxE0&irgwc=1&afsrc=1&utm_source=LETHUY",
  systeme: "https://systeme.io/?sa=sa0246910810ba30b29294f24dd70d00c490781e19",
  gohighlevel: "https://www.gohighlevel.com/?fp_ref=ecomstack",
  weshop: "https://www.weshop.ai/?fpr=ecomstack",
};

function ToolCTA({ href, label = "Visit Website" }: { href: string; label?: string }) {
  return (
    <div className="my-6">
      <a href={href} target="_blank" rel="noopener noreferrer nofollow">
        <Button variant="brand" size="sm" className="gap-1.5">
          {label} <ArrowUpRight className="h-3.5 w-3.5" />
        </Button>
      </a>
    </div>
  );
}

function ProTip({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-xl border border-brand/20 bg-brand/5 p-5">
      <h4 className="font-display text-sm font-bold text-foreground">💡 Pro Tip</h4>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}

// ---------- shared building blocks (content structure only; no affiliate data here) ----------
function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-xl font-bold text-foreground">{children}</h2>;
}

function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="mt-5 font-display text-base font-bold text-foreground">{children}</h3>;
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{children}</p>;
}

function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-foreground">
          <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Steps({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="mt-4 space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-sm text-foreground">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand">{i + 1}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-2">
      {children}
    </a>
  );
}

function Note({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-xl border border-border bg-surface p-5">
      <h4 className="font-display text-sm font-bold text-foreground">{title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}

function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-surface">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-3 py-2 font-display text-xs font-bold text-foreground">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-border align-top">
              {r.map((c, j) => (
                <td key={j} className="px-3 py-2 text-xs leading-relaxed text-muted-foreground">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Figure({ label, caption, children }: { label: string; caption: string; children: React.ReactNode }) {
  return (
    <figure className="my-6 rounded-xl border border-border bg-card p-3 sm:p-4">
      <svg viewBox="0 0 640 260" role="img" aria-label={label} className="h-auto w-full text-foreground" xmlns="http://www.w3.org/2000/svg">
        {children}
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

function Faq({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <section>
      <H2>Frequently asked questions</H2>
      {items.map((it) => (
        <div key={it.q}>
          <H3>{it.q}</H3>
          <P>{it.a}</P>
        </div>
      ))}
    </section>
  );
}

function Sources({ items }: { items: { href: string; label: string }[] }) {
  return (
    <section>
      <H2>Sources</H2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Claims about how the platforms work come from the documentation below. Statements about what a vendor's product does come from the vendor's own pages or app listings and are described as vendor claims, because we have not independently tested them.
      </p>
      <ol className="mt-4 list-decimal space-y-1.5 pl-5">
        {items.map((s) => (
          <li key={s.href} className="text-xs leading-relaxed text-muted-foreground">
            <Ext href={s.href}>{s.label}</Ext>
          </li>
        ))}
      </ol>
    </section>
  );
}

export interface ArticleMeta {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  updated?: string;
  readTime: string;
  slug: string;
  featured?: boolean;
  toc: string[];
  image?: string;
}

const UPDATED = "December 21, 2026";

export const articlesMeta: ArticleMeta[] = [
  {
    title: "Best AI Tools for Dropshipping in 2026",
    excerpt: "Four AI tools for ad creative, product images, research and DMs, with what each does, who it suits, and what to verify before you pay.",
    category: "AI Tools",
    date: "April 10, 2026",
    updated: UPDATED,
    readTime: "8 min read",
    slug: "best-ai-tools-dropshipping",
    image: "/img/ai.svg",
    featured: true,
   
    toc: ["Start with the bottleneck, not the tool", "Holo AI: ad creative drafts", "WeShop AI: product and model images", "Everbee: product research (mainly for Etsy)", "ManyChat: automated DMs", "Side-by-side comparison", "How to test a tool in two weeks", "Frequently asked questions", "Sources"],
  },
  {
    title: "Fix Ecommerce Tracking: Pixel vs Server-Side (CAPI) Guide",
    excerpt: "Why browser pixels lose data, how Meta's Conversions API and deduplication work, and how to check your setup, with sources from Meta, Google, Apple and WebKit.",
    category: "Tracking",
    date: "April 8, 2026",
    updated: UPDATED,
    readTime: "9 min read",
    slug: "improve-ecommerce-tracking",
    image: "/img/tracking.svg",
   
    toc: ["Why browser-only tracking loses data", "How server-side tracking works", "Deduplication: the step most setups get wrong", "Consent and modelled conversions", "Three ways to set it up on Shopify", "Where WeTracked fits", "How to check it worked", "Conclusion", "Frequently asked questions", "Sources"],
  },
  {
    title: "Best Chat Automation Tools for Shopify Stores",
    excerpt: "ManyChat vs GoHighLevel for Shopify: how comment-to-DM flows work, the Meta and WhatsApp messaging rules to design around, and how to choose.",
    category: "Automation",
    date: "April 5, 2026",
    updated: UPDATED,
    readTime: "8 min read",
    slug: "chat-automation-shopify",
    image: "/img/chat.svg",
   
    toc: ["Why unanswered DMs cost sales", "How a comment-to-DM flow works", "The rules you must design around", "ManyChat: focused DM automation", "GoHighLevel: automation inside a full CRM", "Which one should you choose?", "Implementation tips", "Frequently asked questions", "Sources"],
  },
  {
    title: "How to Scale Ecommerce Ads with Better Attribution",
    excerpt: "Which number to trust for which decision: store revenue, platform ROAS or lift tests, plus a step-by-step framework for raising ad spend safely.",
    category: "Tracking",
    date: "April 2, 2026",
    updated: UPDATED,
    readTime: "9 min read",
    slug: "scale-ads-attribution",
    image: "/img/bars.svg",
   
    toc: ["The scaling problem", "Why platform numbers do not add up", "Attribution models, in plain terms", "What your ad platforms actually count", "A scaling framework that does not rely on one dashboard", "Where WeTracked fits", "Where Holo AI fits", "Common mistakes", "Conclusion", "Frequently asked questions", "Sources"],
  },
  {
    title: "Tools That Help Ecommerce Brands Work Faster and Smarter",
    excerpt: "How to audit your week, decide what to automate, and when Systeme, Easyship, Holo AI or Everbee are worth their cost.",
    category: "Productivity",
    date: "March 30, 2026",
    updated: UPDATED,
    readTime: "7 min read",
    slug: "ecommerce-productivity-tools",
    image: "/img/check.svg",
   
    toc: ["The hidden cost of manual work", "Audit first: which tasks to automate", "Systeme: one platform for funnels and email", "Easyship: comparing couriers and handling customs", "Holo AI: faster creative drafts", "Everbee: product research for Etsy sellers", "Building a stack without overbuying", "Frequently asked questions", "Sources"],
  },
];

export function getArticleContent(slug: string): React.ReactNode | null {
  switch (slug) {
    case "best-ai-tools-dropshipping":
      return <Article1 />;
    case "improve-ecommerce-tracking":
      return <Article2 />;
    case "chat-automation-shopify":
      return <Article3 />;
    case "scale-ads-attribution":
      return <Article4 />;
    case "ecommerce-productivity-tools":
      return <Article5 />;
    default:
      return null;
  }
}

function Article1() {
  return (
    <div className="space-y-8">
      <section>
        <H2>Start with the bottleneck, not the tool</H2>
        <P>
          There is no shortage of AI tools aimed at dropshippers. The risk is the opposite problem: paying for four subscriptions that each solve something you did not need solved. A more reliable way to choose is to find the one task that is slowing your store down, then try the tool built for that task.
        </P>
        <Figure
          label="Decision diagram matching four common dropshipping bottlenecks to a type of AI tool"
          caption="Original diagram: match the tool category to the bottleneck, not the other way round."
        >
          <defs>
            <marker id="arr1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity="0.6" />
            </marker>
          </defs>
          <rect x="20" y="95" width="150" height="60" rx="10" fill="none" className="stroke-brand" strokeWidth="2" />
          <text x="95" y="120" fontSize="12" textAnchor="middle" fill="currentColor" fontWeight="700">What is slowing</text>
          <text x="95" y="138" fontSize="12" textAnchor="middle" fill="currentColor" fontWeight="700">you down most?</text>

          <line x1="170" y1="115" x2="250" y2="40" stroke="currentColor" strokeOpacity="0.6" markerEnd="url(#arr1)" />
          <line x1="170" y1="120" x2="250" y2="100" stroke="currentColor" strokeOpacity="0.6" markerEnd="url(#arr1)" />
          <line x1="170" y1="130" x2="250" y2="165" stroke="currentColor" strokeOpacity="0.6" markerEnd="url(#arr1)" />
          <line x1="170" y1="140" x2="250" y2="225" stroke="currentColor" strokeOpacity="0.6" markerEnd="url(#arr1)" />

          <text x="255" y="38" fontSize="12" fill="currentColor">Not enough ad creative to test</text>
          <text x="470" y="38" fontSize="12" fill="currentColor" fontWeight="700">Holo AI</text>
          <text x="255" y="104" fontSize="12" fill="currentColor">Weak product photos</text>
          <text x="470" y="104" fontSize="12" fill="currentColor" fontWeight="700">WeShop AI</text>
          <text x="255" y="169" fontSize="12" fill="currentColor">Guessing which product to sell</text>
          <text x="470" y="169" fontSize="12" fill="currentColor" fontWeight="700">Research tool (Everbee for Etsy)</text>
          <text x="255" y="229" fontSize="12" fill="currentColor">Unanswered DMs and comments</text>
          <text x="470" y="229" fontSize="12" fill="currentColor" fontWeight="700">ManyChat</text>
        </Figure>
        <P>
          We have not run hands-on tests of the tools below. What follows is based on each vendor's own description and on independent listings, with the limits we could find. Where a claim comes only from the vendor, we say so.
        </P>
      </section>

      <section>
        <H2>Holo AI: ad creative drafts</H2>
        <H3>What it does</H3>
        <P>
          Holo describes itself as an AI marketing content tool. According to its listings and site, you provide a website link, it builds a profile of the brand (tone, style, audience), and it generates ads, social posts, emails and UGC-style or short-form videos from that profile.
        </P>
        <H3>Good fit if</H3>
        <P>
          You need many variations to test and do not have a designer or video editor. Fast drafts can speed up the testing loop, because the number of creatives you can test is often the limit.
        </P>
        <H3>Limits and what to check</H3>
        <Bullets
          items={[
            'AI-generated video and copy can contain wrong claims or odd visuals. Someone has to review each asset before it runs.',
            'Ads must still follow Meta, TikTok and Google ad policies, including rules on health, income and before-and-after claims.',
            'The product changes quickly, and independent write-ups differ on which features are finished. Check the current feature list and what you can edit after generation before you commit.',
          ]}
        />
        <ToolCTA href={LINKS.holo} label="Explore Holo AI" />
      </section>

      <section>
        <H2>WeShop AI: product and model images</H2>
        <H3>What it does</H3>
        <P>
          WeShop AI's Shopify app listing describes tools for generating AI model photos, placing a product in new scenes, removing backgrounds, relighting and enhancing images, and creating short videos from a photo. The app is listed as free to install, with paid usage.
        </P>
        <H3>Good fit if</H3>
        <P>
          Your supplier's photos are plain and you sell products where lifestyle or on-model images matter, such as apparel and accessories.
        </P>
        <H3>Limits and what to check</H3>
        <Bullets
          items={[
            'Compare every generated image with the real product. Colour, fit, proportions and small details can drift, and misleading images lead to returns and complaints.',
            'Check the rules of the marketplace or ad platform you sell on for how AI-generated images must be handled.',
            'Independent descriptions say the tool suits routine catalogue work and rapid creative testing but does not replace every studio capability.',
          ]}
        />
        <ToolCTA href={LINKS.weshop} label="Try WeShop AI" />
      </section>

      <section>
        <H2>Everbee: product research (mainly for Etsy)</H2>
        <P>
          A correction to an earlier version of this article: the tool is called Everbee (sometimes written EverBee), not "Evebee". Everbee's own help center describes it as a research tool designed for Etsy sellers, with product analytics, a shop analyzer and keyword research, and it works through a Chrome extension plus a web app.
        </P>
        <Bullets
          items={[
            <><strong>Good fit:</strong> sellers who list on Etsy, or who want to see what is selling on Etsy to inform a product idea.</>,
            <><strong>Less direct fit:</strong> a typical Shopify dropshipping store. Everbee's documentation is Etsy-focused, so confirm what it covers for your marketplace before paying.</>,
            <><strong>Read the numbers carefully:</strong> independent reviewers point out that no third-party tool sees Etsy's private sales data, so sales and revenue figures are estimates. Use them to compare listings and spot trends, not as exact numbers.</>,
          ]}
        />
        <ToolCTA href={LINKS.evebee} label="Explore Everbee" />
      </section>

      <section>
        <H2>ManyChat: automated DMs</H2>
        <P>
          ManyChat automates conversations from a visual flow builder. Its pricing page lists Instagram, WhatsApp, Messenger, TikTok, Telegram, email and SMS as supported channels. It has a free plan with a small number of active contacts (25 at the time of writing, so confirm current limits), and paid plans scale with the number of active contacts per month.
        </P>
        <Bullets
          items={[
            <><strong>Good fit:</strong> stores with real social engagement, where questions arrive in comments and DMs and are answered too slowly.</>,
            <><strong>Limits:</strong> automation must follow each platform's messaging rules, and sales results depend on your offer and audience. We cannot quote a revenue share that automation will produce; treat any such figure as unverified until you measure your own.</>,
          ]}
        />
        <P>
          We cover the rules and a full setup in our guide to <Link to="/blog/$slug" params={{ slug: 'chat-automation-shopify' }} className="text-brand underline underline-offset-2">chat automation for Shopify</Link>.
        </P>
        <ToolCTA href={LINKS.manychat} label="Try ManyChat" />
      </section>

      <section>
        <H2>Side-by-side comparison</H2>
        <Table
          head={['Tool', 'Solves', 'Best for', 'Verify before buying']}
          rows={[
            ['Holo AI', 'Ad and content drafts', 'Teams that need many variations fast', 'Output quality, editing options, ad-policy compliance'],
            ['WeShop AI', 'Product and model images', 'Apparel, accessories, plain supplier photos', 'Accuracy against the real product'],
            ['Everbee', 'Etsy product and keyword research', 'Etsy sellers', 'Marketplace coverage; treat sales numbers as estimates'],
            ['ManyChat', 'DM and comment automation', 'Social-led stores', 'Platform messaging rules, active-contact pricing'],
          ]}
        />
      </section>

      <section>
        <H2>How to test a tool in two weeks</H2>
        <P>Looking specifically for product research? See our <a href="/blog/best-shopify-spy-tools/" className="text-brand underline underline-offset-2">Shopify spy tools compared</a> guide, which compares pricing and limits from each vendor's official page.</P>
        <Steps
          items={[
            'Write down the one metric the tool should move before you start (for example, creatives tested per week, or DMs answered within an hour).',
            'Record your current number for two weeks if you do not already have it.',
            'Turn on one tool only. If you add several at once you will not know which one helped.',
            'Run it for at least two weeks, then compare against the baseline.',
            'Keep the tool only if the improvement is worth more than its cost. If you cannot measure a difference, cancel.',
          ]}
        />
        <Note title="Disclosure">
          EcomStack earns a commission if you buy through the links in this article. We have not tested these products ourselves, so we describe them only from vendor and independent sources listed below, and we do not rank them.
        </Note>
      </section>

      <Faq
        items={[
          { q: 'Do I need all four tools?', a: 'No. Most stores have one clear bottleneck. Pick the tool aimed at that, measure it for two weeks, and only add another if the first one paid for itself.' },
          { q: 'Can I use AI-generated images and ads on every platform?', a: 'Rules differ by marketplace and ad platform and change over time, so check the current policy of each place you sell or advertise. We have not found one universal rule, and this article does not claim one.' },
          { q: 'Is Everbee useful for Shopify dropshipping?', a: 'Its help center describes it as a tool for Etsy sellers. It can still show what sells on Etsy, but if you do not sell there, confirm what it covers for your marketplace before paying.' },
          { q: 'How do I know a tool is worth the subscription?', a: 'Set one measurable goal first, record a baseline, and compare after a fixed trial. If you cannot show a difference, cancel.' },
        ]}
      />

      <Sources
        items={[
          { href: 'https://www.tryholo.ai/', label: 'Holo website (vendor description)' },
          { href: 'https://apps.shopify.com/weshop-ai-1', label: 'Shopify App Store: WeShop AI listing' },
          { href: 'https://help.everbee.io/article/1-welcome-to-everbee', label: 'Everbee Help Center: Welcome to EverBee' },
          { href: 'https://manychat.com/pricing', label: 'ManyChat: pricing and supported channels' },
        ]}
      />
    </div>
  );
}

function Article2() {
  return (
    <div className="space-y-8">
      <section>
        <H2>Why browser-only tracking loses data</H2>
        <P>
          A browser pixel is a small script that runs on your visitor's device and reports what they do to an ad platform. That makes it dependent on things you do not control: the browser, its privacy rules, and whatever extensions the visitor installed. When any of those interfere, the event never arrives and the ad platform sees fewer sales than you actually made.
        </P>
        <P>Three documented causes are worth separating, because they have different fixes:</P>
        <Bullets
          items={[
            <>
              <strong>Safari's tracking prevention.</strong> WebKit states that Intelligent Tracking Prevention deletes a site's script-writable storage (including cookies set by JavaScript) after seven days of Safari use without the person interacting with that site. Pixel cookies are written by script, so a click that converts on day eight can lose its link to the ad. See WebKit's <Ext href="https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/">announcement</Ext>.
            </>,
            <>
              <strong>Apple's App Tracking Transparency.</strong> Since iOS 14.5, apps must ask permission before tracking people across other companies' apps and websites (<Ext href="https://developer.apple.com/support/user-privacy-and-data-use/">Apple developer documentation</Ext>). This changed how Meta and others can match app activity to ads.
            </>,
            <>
              <strong>Blocked or failed scripts.</strong> Content blockers and some browsers can stop tracking scripts from loading at all. How often this happens depends on your audience, and we have not found a reliable universal figure.
            </>,
          ]}
        />
        <Note title="About the 'you are losing 20-40%' claim">
          You will see numbers like this repeated in marketing for tracking tools. We could not find a neutral source that applies to every store, and this article does not repeat one. Your own gap depends on your traffic mix (iPhone share, countries, ad formats) and on attribution settings. Measure it instead: compare orders in your store with purchases in Ads Manager for the same dates, and remember that some orders legitimately come from other channels, so the two numbers should not match exactly.
        </Note>
      </section>

      <section>
        <H2>How server-side tracking works</H2>
        <P>
          Server-side tracking sends the same events from a server instead of from the visitor's browser. For Meta, this is the <strong>Conversions API</strong> (CAPI). Meta describes server events as being processed the same way as browser pixel events once they arrive; the difference is the route they take. In Meta's words from its platform guide, browser events are like airmail and server events are like freight: two ways to deliver the same package to the same pixel ID.
        </P>
        <Figure
          label="Diagram comparing the browser pixel path and the server-side Conversions API path from a purchase to Meta"
          caption="Original diagram: the same purchase reaches Meta by two routes. Matching event_id values let Meta count it once."
        >
          <defs>
            <marker id="arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity="0.6" />
            </marker>
          </defs>
          <text x="20" y="28" fontSize="13" fontWeight="700" fill="currentColor">Route 1: browser pixel</text>
          <rect x="20" y="40" width="130" height="46" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.5" />
          <text x="85" y="68" fontSize="12" textAnchor="middle" fill="currentColor">Visitor buys</text>
          <rect x="240" y="40" width="150" height="46" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.5" />
          <text x="315" y="60" fontSize="12" textAnchor="middle" fill="currentColor">Pixel script in</text>
          <text x="315" y="76" fontSize="12" textAnchor="middle" fill="currentColor">the browser</text>
          <rect x="480" y="40" width="140" height="46" rx="8" fill="none" className="stroke-brand" strokeWidth="2" />
          <text x="550" y="68" fontSize="12" textAnchor="middle" fill="currentColor">Meta</text>
          <line x1="150" y1="63" x2="238" y2="63" stroke="currentColor" strokeOpacity="0.6" markerEnd="url(#arr2)" />
          <line x1="390" y1="63" x2="478" y2="63" stroke="currentColor" strokeOpacity="0.6" strokeDasharray="5 4" markerEnd="url(#arr2)" />
          <text x="434" y="100" fontSize="11" textAnchor="middle" fill="currentColor" opacity="0.75">can be blocked, shortened or expired</text>

          <text x="20" y="150" fontSize="13" fontWeight="700" fill="currentColor">Route 2: server (Conversions API)</text>
          <rect x="20" y="162" width="130" height="46" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.5" />
          <text x="85" y="190" fontSize="12" textAnchor="middle" fill="currentColor">Order placed</text>
          <rect x="240" y="162" width="150" height="46" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.5" />
          <text x="315" y="182" fontSize="12" textAnchor="middle" fill="currentColor">Your server or</text>
          <text x="315" y="198" fontSize="12" textAnchor="middle" fill="currentColor">tracking tool</text>
          <rect x="480" y="162" width="140" height="46" rx="8" fill="none" className="stroke-brand" strokeWidth="2" />
          <text x="550" y="190" fontSize="12" textAnchor="middle" fill="currentColor">Meta</text>
          <line x1="150" y1="185" x2="238" y2="185" stroke="currentColor" strokeOpacity="0.6" markerEnd="url(#arr2)" />
          <line x1="390" y1="185" x2="478" y2="185" stroke="currentColor" strokeOpacity="0.6" markerEnd="url(#arr2)" />
          <text x="434" y="222" fontSize="11" textAnchor="middle" fill="currentColor" opacity="0.75">does not pass through the visitor's browser</text>
          <text x="320" y="250" fontSize="12" textAnchor="middle" fill="currentColor" fontWeight="700">Same event_name + same event_id on both routes = one counted purchase</text>
        </Figure>
        <P>
          Server-side tracking does not make the data perfect. It can only send what your server knows: an order, an email address, a value. It still needs good customer information to match the event to a person, and it still has to respect the visitor's consent choices.
        </P>
      </section>

      <section>
        <H2>Deduplication: the step most setups get wrong</H2>
        <P>
          If you send a purchase from the browser and from the server, Meta must recognise that it is one purchase. Meta's documentation says it deduplicates events when the browser <code>eventID</code> matches the server <code>event_id</code> and the event names match. If it finds a match within 48 hours, it keeps the first event and discards the later one. Meta also notes that when a browser event and a server event arrive within about five minutes, it favours the browser event.
        </P>
        <Steps
          items={[
            <>Generate one unique ID per real-world action (for a purchase, the order ID works well) and send it as <code>event_id</code> from the server and <code>eventID</code> from the pixel.</>,
            <>Use identical event names on both routes (for example <code>Purchase</code> on both, not <code>Purchase</code> and <code>purchase</code>).</>,
            <>Send both to the <strong>same pixel ID</strong>. Meta's implementation guide recommends this.</>,
            <>If you cannot share an ID, Meta's fallback is matching on <code>event_name</code> plus <code>fbp</code> and/or <code>external_id</code>, which is less reliable than an event ID.</>,
          ]}
        />
        <P>
          If you only send an event through one route, you do not need deduplication for it. The risk appears when both routes send the same event with different or missing IDs: Meta can count the sale twice, which inflates your ROAS and misleads your budget decisions.
        </P>
      </section>

      <section>
        <H2>Consent and modelled conversions</H2>
        <P>
          Sending data from a server does not remove your obligation to respect privacy choices. If you serve visitors in regions with consent requirements, your setup should pass their choices on. Google's Consent Mode does this for Google tags: it passes consent choices from your banner to Google, and when analytics or ad storage is denied the tags send limited, cookieless pings instead of storing cookies. Google then uses modelling to estimate some of the conversions it cannot observe directly (<Ext href="https://support.google.com/analytics/answer/9976101">Google's explanation</Ext>).
        </P>
        <P>
          For Google Ads, <strong>enhanced conversions</strong> add another layer: first-party data such as an email address is hashed (SHA256) and sent with the conversion, then matched against signed-in Google accounts that interacted with your ads (<Ext href="https://support.google.com/google-ads/answer/15712870">Google Ads Help</Ext>). Meta has a similar concept through customer information parameters in CAPI events. Both need a lawful basis and an accurate privacy policy. This is general information, not legal advice; ask a qualified professional about your specific obligations.
        </P>
      </section>

      <section>
        <H2>Three ways to set it up on Shopify</H2>
        <Table
          head={['Option', 'What you do', 'Trade-offs']}
          rows={[
            [
              'Shopify\'s Facebook & Instagram app',
              'Install the channel, connect your pixel, and choose a data-sharing level. Shopify documents three levels (Standard, Enhanced, Maximum); Enhanced and Maximum also use the Conversions API.',
              'Lowest effort and no extra subscription. Less control over event mapping and extra parameters.',
            ],
            [
              'Server-side tag manager',
              'Run a server container (for example in Google Tag Manager) and forward events to Meta and Google.',
              'Maximum control and one place for many platforms. Needs technical skill and a hosting cost, and mistakes in deduplication are easy to make.',
            ],
            [
              'Third-party tracking tool',
              'Install an app that captures events and sends them to your ad platforms for you (WeTracked is one example).',
              'Faster than building your own and usually adds a dashboard. Adds a monthly cost and gives another company access to customer data.',
            ],
          ]}
        />
        <P>
          Start with the cheapest option that fixes your actual problem. If your Shopify channel already sends purchases through CAPI with deduplication working, a paid tool should have to prove it adds something measurable on top.
        </P>
      </section>

      <section>
        <H2>Where WeTracked fits</H2>
        <P>For a side-by-side look at pricing and approach, see our <a href="/blog/wetracked-vs-triple-whale/" className="text-brand underline underline-offset-2">WeTracked vs Triple Whale comparison</a>.</P>
        <P>
          WeTracked is a tracking product aimed at Shopify and WooCommerce stores. According to its own website, it captures events server-side, enriches the data, and sends it to ad platforms including Meta, Google, TikTok, Pinterest and Snapchat, with attribution reporting in a dashboard. The company also states that it is not meant to replace the reporting inside Meta Ads Manager.
        </P>
        <P>
          The website makes stronger claims, such as near-100% accuracy and a money-back guarantee if the data does not match. Those are vendor claims. We have not tested the product, and we cannot verify them. Before paying for any tool like this, run it alongside your existing setup for a short period and compare its numbers with your store's order data.
        </P>
        <Note title="Disclosure">
          EcomStack earns a commission if you sign up through our WeTracked link. That is a financial interest in the recommendation, which is why we include the free and lower-cost options above and describe only what the vendor states.
        </Note>
        <ToolCTA href={LINKS.wetracked} label="See WeTracked" />
      </section>

      <section>
        <H2>How to check it worked</H2>
        <Steps
          items={[
            <>Open <strong>Events Manager</strong> and use <strong>Test Events</strong> to place a test order. You should see the same event arrive from both the browser and the server, and it should show as deduplicated.</>,
            <>Check <strong>Event Match Quality</strong> for your server events. Meta shows this score in Events Manager for events sent through CAPI.</>,
            <>Compare seven days of store orders with Ads Manager purchases before and after the change. Expect the gap to move, not to disappear.</>,
            <>Review after one to two weeks, not one day. Learning and attribution take time to settle, and a single day of data is mostly noise.</>,
          ]}
        />
      </section>

      <section>
        <H2>Conclusion</H2>
        <P>
          Better tracking comes from three things: sending events from a server, deduplicating them correctly, and respecting consent. A paid tool can speed that up, but the underlying fix is available through Shopify's own channel and the platforms' documentation. Measure your own gap first, change one thing at a time, and judge the result against your store's order data, not against a vendor's promise.
        </P>
      </section>

      <Faq
        items={[
          { q: 'Does server-side tracking get around ad blockers?', a: 'Server events do not pass through the visitor\'s browser, so browser extensions cannot intercept that request. It does not remove the need for consent, and it can only send data your server actually has.' },
          { q: 'Do I need the Conversions API if I use Shopify?', a: 'Shopify\'s Facebook & Instagram app documents Enhanced and Maximum data-sharing levels that use the Conversions API alongside the pixel. Check which level your store is on before adding another tool.' },
          { q: 'Why do Ads Manager and my store still show different numbers?', a: 'Reasons include attribution windows, orders that came from other channels, consent choices, and modelled conversions. A gap is normal; a gap that suddenly changes is worth investigating.' },
          { q: 'What happens if I do not deduplicate?', a: 'If the same purchase arrives from both the pixel and the server without matching event IDs and names, Meta may count it twice, which inflates reported ROAS.' },
        ]}
      />

      <Sources
        items={[
          { href: 'https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events', label: 'Meta: Handling duplicate Pixel and Conversions API events' },
          { href: 'https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices', label: 'Meta: Conversions API best practices' },
          { href: 'https://developers.facebook.com/docs/marketing-api/conversions-api/guides/end-to-end-implementation', label: 'Meta: Conversions API end-to-end implementation' },
          { href: 'https://developers.facebook.com/docs/marketing-api/conversions-api/set-up-conversions-api-as-a-platform', label: 'Meta: Set up Conversions API as a platform (server vs browser events)' },
          { href: 'https://support.google.com/analytics/answer/9976101', label: 'Google Analytics Help: Consent Mode' },
          { href: 'https://support.google.com/google-ads/answer/15712870', label: 'Google Ads Help: About enhanced conversions for web' },
          { href: 'https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/', label: 'WebKit: Full third-party cookie blocking and more (7-day cap)' },
          { href: 'https://developer.apple.com/support/user-privacy-and-data-use/', label: 'Apple: User privacy and data use (App Tracking Transparency)' },
          { href: 'https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing', label: 'Shopify Help Center: Facebook data sharing levels' },
          { href: 'https://www.wetracked.io/', label: 'WeTracked website (vendor claims)' },
        ]}
      />
    </div>
  );
}

function Article3() {
  return (
    <div className="space-y-8">
      <section>
        <H2>Why unanswered DMs cost sales</H2>
        <P>
          If your Shopify store has an Instagram, Facebook or TikTok presence, people will message you and comment on your posts. They ask about sizing, stock, shipping times and discount codes. Someone who asks a question about a product they just saw is usually close to buying, so a slow or missing reply is a lost opportunity. We do not have a neutral statistic for how fast customers expect an answer, so we will not quote one; look at your own inbox instead and count how many messages wait more than a day.
        </P>
        <P>
          Chat automation handles the repetitive part of this: instant first replies, answers to common questions, and handing the buyer a link. It works best when it takes care of the routine and leaves real conversations to a person.
        </P>
      </section>

      <section>
        <H2>How a comment-to-DM flow works</H2>
        <Figure
          label="Flow diagram: a follower comments a keyword, an automated DM replies, the buyer is qualified, receives a product link, and can reach a human at any step"
          caption="Original diagram: a typical comment-to-DM flow, with a human handoff available at every step."
        >
          <defs>
            <marker id="arr3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity="0.6" />
            </marker>
          </defs>
          <rect x="15" y="50" width="120" height="56" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.5" />
          <text x="75" y="74" fontSize="12" textAnchor="middle" fill="currentColor">Follower</text>
          <text x="75" y="90" fontSize="12" textAnchor="middle" fill="currentColor">comments keyword</text>
          <rect x="175" y="50" width="120" height="56" rx="8" fill="none" className="stroke-brand" strokeWidth="2" />
          <text x="235" y="74" fontSize="12" textAnchor="middle" fill="currentColor">Automated DM</text>
          <text x="235" y="90" fontSize="12" textAnchor="middle" fill="currentColor">opens the chat</text>
          <rect x="335" y="50" width="120" height="56" rx="8" fill="none" className="stroke-brand" strokeWidth="2" />
          <text x="395" y="74" fontSize="12" textAnchor="middle" fill="currentColor">Quick question</text>
          <text x="395" y="90" fontSize="12" textAnchor="middle" fill="currentColor">(size, need)</text>
          <rect x="495" y="50" width="130" height="56" rx="8" fill="none" className="stroke-brand" strokeWidth="2" />
          <text x="560" y="74" fontSize="12" textAnchor="middle" fill="currentColor">Product link or</text>
          <text x="560" y="90" fontSize="12" textAnchor="middle" fill="currentColor">discount code</text>
          <line x1="135" y1="78" x2="173" y2="78" stroke="currentColor" strokeOpacity="0.6" markerEnd="url(#arr3)" />
          <line x1="295" y1="78" x2="333" y2="78" stroke="currentColor" strokeOpacity="0.6" markerEnd="url(#arr3)" />
          <line x1="455" y1="78" x2="493" y2="78" stroke="currentColor" strokeOpacity="0.6" markerEnd="url(#arr3)" />
          <rect x="175" y="170" width="450" height="46" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeDasharray="5 4" />
          <text x="400" y="198" fontSize="12" textAnchor="middle" fill="currentColor">Human handoff: the buyer can ask for a real person at any point</text>
          <line x1="235" y1="106" x2="235" y2="168" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="4 4" />
          <line x1="395" y1="106" x2="395" y2="168" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="4 4" />
          <line x1="560" y1="106" x2="560" y2="168" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="4 4" />
        </Figure>
        <P>
          This pattern is the usual way stores use automation on Instagram and Messenger: a keyword in a comment or Story reply triggers a DM sequence, which asks one or two questions and then sends a link. Whether it produces revenue for you depends on your product, offer and audience, so judge it by your own results.
        </P>
      </section>

      <section>
        <H2>The rules you must design around</H2>
        <P>
          Automation tools sit on top of the messaging platforms' rules, and breaking those rules can get messaging limited. The key ones, from Meta's and WhatsApp's own documentation:
        </P>
        <Bullets
          items={[
            <>
              <strong>24-hour window on Messenger and Instagram.</strong> Meta's policy says a business has up to 24 hours to respond to a user, and promotional content is allowed inside that window. Outside it, only specific tagged, non-promotional messages are allowed. A Human Agent tag extends the window to seven days for manual replies (<Ext href="https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy">Meta messaging policy</Ext>).
            </>,
            <>
              <strong>Human escalation on Instagram.</strong> Meta states that apps using the Instagram Messaging API must provide an escalation path to a human agent (<Ext href="https://developers.facebook.com/docs/instagram-messaging/overview">Meta documentation</Ext>).
            </>,
            <>
              <strong>WhatsApp opt-in and templates.</strong> Businesses must have opt-in before sending proactive messages outside the 24-hour customer service window, and outside that window only approved message templates may be sent. WhatsApp's business policy also expects automation to come with a clear path to a human (<Ext href="https://developers.facebook.com/docs/whatsapp/overview/getting-opt-in">WhatsApp opt-in guidance</Ext>).
            </>,
            <>
              <strong>Texting and email consent.</strong> SMS and email marketing carry consent rules that differ by country. Check the law where your customers live, or ask a qualified professional.
            </>,
          ]}
        />
      </section>

      <section>
        <H2>ManyChat: focused DM automation</H2>
        <P>
          ManyChat is built around conversation flows. Its pricing page lists Instagram, WhatsApp, Messenger, TikTok, Telegram, email and SMS as channels, and it positions itself as a Meta-approved partner for Instagram automation (a vendor statement). It uses a visual builder, so you can set up keyword triggers and reply sequences without code. It has a free plan with a small active-contact allowance (25 when we checked, so confirm current limits), and paid plans are priced by the number of active contacts per month.
        </P>
        <Bullets
          items={[
            <><strong>Good fit:</strong> stores whose customers arrive through social media and who mainly need fast first replies and link delivery.</>,
            <><strong>Check:</strong> how pricing grows as your active contacts grow, and which channels are included in your plan.</>,
          ]}
        />
        <ToolCTA href={LINKS.manychat} label="Try ManyChat" />
      </section>

      <section>
        <H2>GoHighLevel: automation inside a full CRM</H2>
        <P>
          GoHighLevel is an all-in-one platform that combines a CRM and pipelines, funnels and websites, email and SMS, calendars, and workflow automation. Reviews on G2 describe a unified inbox that brings together phone, SMS, Messenger, Instagram and WhatsApp conversations. It was built with agencies and service businesses in mind, so some of its features, such as sub-accounts and white-labelling, may be more than a single store needs.
        </P>
        <Bullets
          items={[
            <><strong>Good fit:</strong> stores that already need CRM, email, SMS and booking in one place, or agencies managing several brands.</>,
            <><strong>Check:</strong> the setup effort, and whether email and SMS usage is billed separately from the plan. Both add to the real monthly cost.</>,
          ]}
        />
        <ToolCTA href={LINKS.gohighlevel} label="Explore GoHighLevel" />
      </section>

      <section>
        <H2>Which one should you choose?</H2>
        <Table
          head={['Question', 'ManyChat', 'GoHighLevel']}
          rows={[
            ['Main job', 'Social DM and comment automation', 'CRM plus multi-channel marketing automation'],
            ['Setup effort', 'Lower: flow builder around social channels', 'Higher: many modules to configure'],
            ['Beyond chat', 'Email and SMS channels', 'Funnels, calendars, pipelines, reputation tools'],
            ['Best starting point for', 'A store testing DM automation for the first time', 'A business managing the whole customer lifecycle in one system'],
          ]}
        />
        <P>
          A reasonable path for most single-store owners is to start with the simpler tool, prove the flow brings sales, and only move to a larger system if you actually need its extra features.
        </P>
      </section>

      <section>
        <H2>Implementation tips</H2>
        <Steps
          items={[
            'Start with one flow, such as a keyword that sends a discount code or a size guide, and measure it for two weeks.',
            'Write messages the way a person would. Short, specific and helpful beats long and salesy.',
            'Always offer a way to reach a real person, which both Meta and WhatsApp policies expect.',
            'Test every flow yourself, on each platform, before you announce the keyword publicly.',
            'Track clicks and orders from the flow with a tagged link, so you know whether it earns its cost.',
          ]}
        />
        <Note title="Disclosure">
          EcomStack earns a commission if you sign up through the ManyChat or GoHighLevel links on this page. We have not tested either product ourselves, so descriptions come from the vendors' pages, independent reviews and the platform policies linked below.
        </Note>
      </section>

      <Faq
        items={[
          { q: 'Can I send promotional messages after 24 hours?', a: 'On Messenger and Instagram, Meta\'s policy gives businesses a 24-hour standard messaging window. Outside it, only specific tagged, non-promotional messages are allowed, and a Human Agent tag extends manual replies to seven days. Read the current policy before building a flow around timing.' },
          { q: 'Do I need permission before messaging on WhatsApp?', a: 'Meta states businesses must obtain opt-in before sending proactive messages outside the 24-hour window, and only approved templates may be used there.' },
          { q: 'Is ManyChat free?', a: 'It has a free plan with a small active-contact allowance (25 when we checked). Paid plans scale with active contacts, so confirm current limits and prices on its pricing page.' },
          { q: 'Will automation get my account restricted?', a: 'We cannot promise either way. Staying inside each platform\'s messaging policy, offering a path to a human, and not spamming are the best protection.' },
        ]}
      />

      <Sources
        items={[
          { href: 'https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy', label: 'Meta: Messenger Platform and Instagram Messaging API policy' },
          { href: 'https://developers.facebook.com/docs/instagram-messaging/overview', label: 'Meta: Instagram Messaging API overview (human agent escalation)' },
          { href: 'https://developers.facebook.com/docs/whatsapp/overview/getting-opt-in', label: 'Meta: Get opt-in for WhatsApp' },
          { href: 'https://whatsappbusiness.com/policy/', label: 'WhatsApp Business Messaging Policy' },
          { href: 'https://manychat.com/pricing', label: 'ManyChat: pricing and channels (vendor claims)' },
          { href: 'https://www.gohighlevel.com/', label: 'GoHighLevel website (vendor claims)' },
          { href: 'https://www.g2.com/products/highlevel/reviews', label: 'G2: HighLevel user reviews' },
        ]}
      />
    </div>
  );
}

function Article4() {
  return (
    <div className="space-y-8">
      <section>
        <H2>The scaling problem</H2>
        <P>
          Most stores hit the same wall: an ad set works at one budget, you raise spend, and the numbers stop making sense. Meta says one thing, Google says another, and the store's order list says a third. Before changing budgets, it helps to be clear about what each number actually measures.
        </P>
        <P>
          This guide is about decisions, not dashboards: which number to trust for which choice, how to raise spend without breaking delivery, and how to check that an ad is genuinely adding sales rather than claiming sales that would have happened anyway.
        </P>
      </section>

      <section>
        <H2>Why platform numbers do not add up</H2>
        <P>
          Every ad platform reports conversions it can link to its own ads, using its own rules. If a shopper sees a Meta ad, clicks a Google ad two days later, and buys after an email, each platform may count the order. Add the platform numbers together and you can exceed your real order count. That is not necessarily a tracking bug; it is what happens when each system measures itself.
        </P>
        <P>
          The most useful first step is to separate three kinds of numbers:
        </P>
        <Bullets
          items={[
            <><strong>Store numbers</strong> (orders, net revenue, refunds): what actually happened. This is your source of truth.</>,
            <><strong>Platform numbers</strong> (Meta, Google, TikTok): useful for comparing ads against each other inside one platform, but each uses its own attribution rules.</>,
            <><strong>Experiment numbers</strong> (holdouts, lift tests): the only kind that can tell you whether ads caused extra sales.</>,
          ]}
        />
      </section>

      <section>
        <H2>Attribution models, in plain terms</H2>
        <P>
          An attribution model is a rule for splitting credit for a sale across the touchpoints that came before it. Rule-based models are simple to explain; data-driven models use your own data to estimate each touchpoint's contribution.
        </P>
        <Figure
          label="Bar chart showing how first click, last click and linear models split credit across three touchpoints in an example journey"
          caption="Original illustration: the same three-step journey, credited three different ways. The journey is an example, not real data."
        >
          <text x="20" y="26" fontSize="13" fontWeight="700" fill="currentColor">Example journey: Meta ad (day 1) → Google search (day 3) → Email click (day 5) → Purchase</text>
          <text x="20" y="70" fontSize="12" fill="currentColor">First click</text>
          <rect x="130" y="56" width="400" height="20" rx="4" className="fill-brand" />
          <text x="540" y="71" fontSize="11" fill="currentColor">Meta 100%</text>

          <text x="20" y="120" fontSize="12" fill="currentColor">Last click</text>
          <rect x="130" y="106" width="400" height="20" rx="4" fill="currentColor" opacity="0.35" />
          <text x="540" y="121" fontSize="11" fill="currentColor">Email 100%</text>

          <text x="20" y="170" fontSize="12" fill="currentColor">Linear</text>
          <rect x="130" y="156" width="133" height="20" rx="4" className="fill-brand" />
          <rect x="263" y="156" width="134" height="20" rx="0" fill="currentColor" opacity="0.2" />
          <rect x="397" y="156" width="133" height="20" rx="4" fill="currentColor" opacity="0.35" />
          <text x="540" y="171" fontSize="11" fill="currentColor">33% each</text>

          <text x="20" y="225" fontSize="12" fill="currentColor">Data-driven: credit estimated from your own conversion paths, so the split changes by account.</text>
        </Figure>
        <P>
          Google Analytics 4 currently offers data-driven attribution, paid and organic last click, and Google paid channels last click in its attribution reports. Google's documentation notes that the older first-click, linear, time-decay and position-based models are no longer available (<Ext href="https://support.google.com/analytics/answer/10596866">Google Analytics Help</Ext>). So if you read advice that tells you to compare those models inside GA4, it may be out of date.
        </P>
        <P>
          No model reveals the truth. Last click flatters the channel closest to the sale; first click flatters the channel that introduced the shopper. Treat each as a lens, and use experiments when you need an answer about causation.
        </P>
      </section>

      <section>
        <H2>What your ad platforms actually count</H2>
        <P>
          Meta's default attribution setting for website conversions has been seven-day click plus one-day view: a purchase counts if it happens within seven days of a click on your ad, or one day of someone seeing it without clicking (<Ext href="https://www.jonloomer.com/meta-ads-attribution-setting-a-complete-guide/">explained in detail by Meta ads practitioner Jon Loomer</Ext>). The setting also affects delivery, because Meta optimises toward people likely to convert inside that window. Check the setting on your own ad sets, because it can be changed and older ad sets may use different windows.
        </P>
        <P>
          Google Ads and GA4 use their own models and windows, and GA4 applies last click to Google Ads conversions based on key events (see the Google link above). The practical consequence: do not compare a Meta ROAS and a Google ROAS as if they were measured the same way.
        </P>
      </section>

      <section>
        <H2>A scaling framework that does not rely on one dashboard</H2>
        <Steps
          items={[
            <>
              <strong>Pick your source of truth.</strong> Use store revenue and orders, net of refunds, for the same dates as your ad spend.
            </>,
            <>
              <strong>Track a blended number.</strong> Marketing efficiency ratio (MER) is total store revenue divided by total ad spend across all platforms. It ignores attribution disputes. Example with made-up numbers: $10,000 of revenue on $2,500 of spend is a MER of 4.0. If platform dashboards claim a combined ROAS of 5.5 for the same period, the dashboards are overlapping.
            </>,
            <>
              <strong>Use platform ROAS only to rank ads within a platform.</strong> It is good for deciding which creative beats another on the same account.
            </>,
            <>
              <strong>Raise budgets in steps and protect delivery.</strong> Meta says an ad set generally needs about 50 optimisation events within seven days of its last significant edit to leave the learning phase (<Ext href="https://ppc.land/meta-says-ad-sets-under-50-weekly-conversions-cost-28-more-per-purchase/">summary of Meta's guidance</Ext>). Large budget changes, new creative and audience changes can restart learning. Many media buyers keep budget increases to around 20% at a time; that is a community rule of thumb, not a figure we verified in Meta's documentation, so treat it as a starting point and watch your own results.
            </>,
            <>
              <strong>Check incrementality before big jumps.</strong> A holdout test compares a group that sees your ads with a similar group that does not. Meta offers conversion lift studies, and Meta Open Source publishes <Ext href="https://facebookincubator.github.io/GeoLift/docs/intro/">GeoLift</Ext>, an open-source method for measuring lift by geography. Platform-run lift studies are measured by the platform selling the ads, so geo experiments you control are a useful cross-check.
            </>,
            <>
              <strong>Review weekly, decide on a rule.</strong> Daily numbers swing too much to steer by. Write down the metric and threshold that triggers a budget change before you look at the data.
            </>,
          ]}
        />
      </section>

      <section>
        <H2>Where WeTracked fits</H2>
        <P>For a side-by-side look at pricing and approach, see our <a href="/blog/wetracked-vs-triple-whale/" className="text-brand underline underline-offset-2">WeTracked vs Triple Whale comparison</a>.</P>
        <P>
          Better scaling decisions start with cleaner conversion data. WeTracked is a server-side tracking and attribution product for Shopify and WooCommerce stores; its site says it sends enriched conversion data to platforms such as Meta, Google and TikTok and reports ROAS in a dashboard. These are vendor claims and we have not tested the product. If you are already sending purchases through Shopify's Conversions API setup, compare any paid tool against that baseline before switching. Our{' '}
          <Link to="/blog/$slug" params={{ slug: 'improve-ecommerce-tracking' }} className="text-brand underline underline-offset-2">tracking accuracy guide</Link>{' '}
          explains deduplication and consent in detail.
        </P>
        <ToolCTA href={LINKS.wetracked} label="Explore WeTracked" />
      </section>

      <section>
        <H2>Where Holo AI fits</H2>
        <P>
          Scaling spend usually means needing more creative, because audiences tire of the same ad. Holo AI is an AI marketing content tool. Its site says it takes a website link, learns the brand's tone and style, and generates ads, social posts, emails and UGC-style videos from that. That can speed up producing variations to test, but generated creative still needs a person to check facts, claims and platform ad policies before anything goes live, and we have not tested the quality of its output.
        </P>
        <ToolCTA href={LINKS.holo} label="Explore Holo AI" />
        <Note title="Disclosure">
          EcomStack earns a commission if you sign up through the WeTracked or Holo AI links on this page. We describe both only from the vendors' own materials and independent documentation, and we have not run hands-on tests of either.
        </Note>
      </section>

      <section>
        <H2>Common mistakes</H2>
        <Bullets
          items={[
            'Adding up platform-reported revenue and treating it as total revenue.',
            'Changing budget, audience and creative on the same day, so you cannot tell which change moved results.',
            'Judging a new ad set after one or two days, before it has enough conversions to be stable.',
            'Comparing channels with different attribution windows as if they were equivalent.',
            'Cutting a channel based only on last-click reports, when it may be doing the introducing work.',
          ]}
        />
      </section>

      <section>
        <H2>Conclusion</H2>
        <P>
          Scaling safely is less about finding a perfect attribution model and more about using the right number for each decision: store revenue for the truth, platform numbers for ranking ads, and experiments for cause and effect. Raise spend in steps, write your rules down first, and let the order data have the final say.
        </P>
      </section>

      <Faq
        items={[
          { q: 'What is MER?', a: 'Marketing efficiency ratio: total store revenue divided by total ad spend across all channels. It avoids attribution arguments because it uses the store\'s own totals.' },
          { q: 'What ROAS do I need to be profitable?', a: 'It depends on your margin. Break-even ROAS is 1 divided by your gross margin after product and shipping costs; for example, a 40% margin gives a break-even of 2.5. That is an example, not a target for your store.' },
          { q: 'How quickly can I raise a budget?', a: 'There is no universal safe number. Meta says significant edits can restart learning, so many buyers raise budgets in modest steps and wait for stable results between changes. Test what works for your account.' },
          { q: 'Is last-click attribution wrong?', a: 'It is not wrong, just partial: it credits the final touchpoint. Use it alongside other views and, for big spending decisions, a holdout test.' },
        ]}
      />

      <Sources
        items={[
          { href: 'https://support.google.com/analytics/answer/10596866', label: 'Google Analytics Help: Advertising and attribution (GA4 attribution models)' },
          { href: 'https://www.jonloomer.com/meta-ads-attribution-setting-a-complete-guide/', label: 'Jon Loomer Digital: Meta Ads attribution setting guide' },
          { href: 'https://ppc.land/meta-says-ad-sets-under-50-weekly-conversions-cost-28-more-per-purchase/', label: 'PPC Land: Meta guidance on the 50-event learning threshold' },
          { href: 'https://facebookincubator.github.io/GeoLift/docs/intro/', label: 'Meta Open Source: GeoLift documentation' },
          { href: 'https://www.wetracked.io/', label: 'WeTracked website (vendor claims)' },
          { href: 'https://www.tryholo.ai/', label: 'Holo website (vendor claims)' },
        ]}
      />
    </div>
  );
}

function Article5() {
  return (
    <div className="space-y-8">
      <section>
        <H2>The hidden cost of manual work</H2>
        <P>
          Most store owners can list tasks they repeat every week: printing shipping labels, answering the same customer questions, resizing ad creative, rebuilding landing pages. None of these tasks is hard, but together they eat the time you would otherwise spend on products, offers and customers.
        </P>
        <P>
          The question is not "which productivity tool is best?" but "which of my repeated tasks costs the most hours, and is there a tool that removes it for less than those hours are worth?" This guide gives you a way to answer that, then looks at four tools aimed at common bottlenecks. We have not tested them, so descriptions come from the vendors and independent listings, and we flag that throughout.
        </P>
      </section>

      <section>
        <H2>Audit first: which tasks to automate</H2>
        <Figure
          label="Two-by-two matrix with time spent per week on one axis and revenue impact on the other, showing which tasks to automate first"
          caption="Original diagram: automate the top-right first; question or delete the bottom-left."
        >
          <line x1="90" y1="20" x2="90" y2="215" stroke="currentColor" strokeOpacity="0.5" />
          <line x1="90" y1="215" x2="620" y2="215" stroke="currentColor" strokeOpacity="0.5" />
          <line x1="355" y1="20" x2="355" y2="215" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="4 4" />
          <line x1="90" y1="118" x2="620" y2="118" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="4 4" />
          <text x="355" y="240" fontSize="12" textAnchor="middle" fill="currentColor">Hours spent per week →</text>
          <text x="28" y="118" fontSize="12" textAnchor="middle" fill="currentColor" transform="rotate(-90 28 118)">Impact on sales or customers →</text>
          <rect x="360" y="24" width="255" height="88" rx="8" className="fill-brand" opacity="0.15" />
          <text x="487" y="62" fontSize="13" textAnchor="middle" fill="currentColor" fontWeight="700">Automate first</text>
          <text x="487" y="82" fontSize="11" textAnchor="middle" fill="currentColor">high hours, high impact</text>
          <text x="222" y="62" fontSize="12" textAnchor="middle" fill="currentColor" fontWeight="700">Protect or improve</text>
          <text x="222" y="82" fontSize="11" textAnchor="middle" fill="currentColor">low hours, high impact</text>
          <text x="487" y="165" fontSize="12" textAnchor="middle" fill="currentColor" fontWeight="700">Batch or outsource</text>
          <text x="487" y="185" fontSize="11" textAnchor="middle" fill="currentColor">high hours, low impact</text>
          <text x="222" y="165" fontSize="12" textAnchor="middle" fill="currentColor" fontWeight="700">Question or drop</text>
          <text x="222" y="185" fontSize="11" textAnchor="middle" fill="currentColor">low hours, low impact</text>
        </Figure>
        <Steps
          items={[
            'Track your time for one normal week. List each repeated task and roughly how long it takes.',
            'Place each task in the matrix above. Start with the top-right box.',
            'Estimate the value of your time honestly. A tool that costs more per month than the hours it saves are worth is not a saving.',
            'Pick one task, try one tool, and measure the hours before and after.',
          ]}
        />
        <Note title="Quick payback check (example numbers, not data)">
          If a tool saves you 4 hours a month and your time is worth $25 an hour, it saves the equivalent of $100 a month. A $30 plan pays back; a $150 plan does not, unless it also improves sales. Replace these numbers with your own.
        </Note>
      </section>

      <section>
        <H2>Systeme: one platform for funnels and email</H2>
        <P>
          Systeme.io's site lists sales funnels, email marketing, a website builder, an online courses builder, marketing automation, affiliate management and more, in one account. It says payments run through Stripe or PayPal. Its pricing page describes a free plan, and at the time we checked it listed limits such as 2,000 contacts, unlimited emails, three funnels, one course and one custom domain, with a note about a lifetime sales limit on the free plan. Plans change, so confirm the current limits before you rely on them.
        </P>
        <Bullets
          items={[
            <><strong>Good fit:</strong> solo founders who pay for separate landing-page and email tools and want to consolidate.</>,
            <><strong>Check:</strong> whether it can replace your current email platform for your flows, whether your store checkout stays on Shopify, and what exporting your data looks like if you leave.</>,
          ]}
        />
        <ToolCTA href={LINKS.systeme} label="Try Systeme" />
      </section>

      <section>
        <H2>Easyship: comparing couriers and handling customs</H2>
        <P>
          Easyship is a shipping platform with a Shopify app. Its app listing describes comparing rates across couriers, printing labels in batches, shipping rules, tracking, returns, insurance, and showing taxes and duties at checkout for international orders. The company's pages cite different courier counts (250+ in the Shopify listing, 550+ on another page), so ask which couriers are available for the routes you actually ship.
        </P>
        <Bullets
          items={[
            <><strong>Good fit:</strong> stores that ship internationally, where rate comparison and duties handling take real time.</>,
            <><strong>Check:</strong> discounted rates depend on your volume, destinations and plan. Run a few real orders through the rate calculator and compare against your current carrier before you move.</>,
          ]}
        />
        <ToolCTA href={LINKS.easyship} label="Explore Easyship" />
      </section>

      <section>
        <H2>Holo AI: faster creative drafts</H2>
        <P>
          If making ad creative is the task that eats your week, Holo AI is built for it. Its site says it learns your brand from a website link and generates ads, social posts, emails and UGC-style videos. Speed is the promise; quality is the question, so test it on a real campaign and review everything for accuracy and ad-policy compliance before it runs.
        </P>
        <ToolCTA href={LINKS.holo} label="Try Holo AI" />
      </section>

      <section>
        <H2>Everbee: product research for Etsy sellers</H2>
        <P>If you sell on Shopify rather than Etsy, our <a href="/blog/best-shopify-spy-tools/" className="text-brand underline underline-offset-2">Shopify spy tools compared</a> guide covers research tools built for that platform.</P>
        <P>
          Everbee (not "Evebee") is a research and analytics tool built for Etsy sellers, according to its help center, covering product analytics, shop analysis and keyword research. If you list on Etsy it can shorten the research step; if you sell elsewhere, confirm coverage first. Its sales figures are estimates because outside tools cannot see Etsy's private data, so use them to compare ideas, not as guarantees.
        </P>
        <ToolCTA href={LINKS.evebee} label="Explore Everbee" />
      </section>

      <section>
        <H2>Building a stack without overbuying</H2>
        <Steps
          items={[
            'Add one tool at a time and give it a few weeks, so you can see what changed.',
            'Write down the hours or dollars you expect it to save before you start, then check afterwards.',
            'Cancel tools you are not using. Unused subscriptions are the quietest way a stack costs money.',
            'Keep a plain list of what each tool is for. If you cannot say what a tool does for you in one sentence, it probably should go.',
          ]}
        />
        <Note title="Disclosure">
          EcomStack earns a commission if you buy through the links in this article. We have not tested these tools ourselves; descriptions come from the vendors and listings linked below.
        </Note>
      </section>

      <Faq
        items={[
          { q: 'How do I decide what to automate first?', a: 'List your repeated tasks for one week, estimate hours for each, and start with the task that costs the most time and affects sales or customers most.' },
          { q: 'Is Systeme.io really free?', a: 'Its pricing page describes a free plan with limits when we checked. Limits and plans change, so read the current terms, especially any cap on sales.' },
          { q: 'Does Easyship replace my existing carriers?', a: 'It is a platform that compares and books many couriers. Its Shopify listing also mentions linking your own courier accounts on some plans, so check what your plan allows.' },
          { q: 'How many tools is too many?', a: 'When you cannot say in one sentence what a tool does for you, or you are paying for overlapping features, you probably have too many.' },
        ]}
      />

      <Sources
        items={[
          { href: 'https://systeme.io/', label: 'Systeme.io website and pricing (vendor claims)' },
          { href: 'https://apps.shopify.com/easyship', label: 'Shopify App Store: Easyship listing' },
          { href: 'https://www.easyship.com/integrations/shopify-shipping', label: 'Easyship: Shopify shipping integration page' },
          { href: 'https://www.tryholo.ai/', label: 'Holo website (vendor claims)' },
          { href: 'https://help.everbee.io/article/1-welcome-to-everbee', label: 'Everbee Help Center: Welcome to EverBee' },
        ]}
      />
    </div>
  );
}
