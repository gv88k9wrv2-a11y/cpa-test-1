import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://nimrodi.co.il";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
  /** matching EN path for hreflang alternate; omit for HE-only pages (e.g. blog) */
  en?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const [{ BLOG_POSTS }, { BLOG_POSTS_EN }] = await Promise.all([
          import("../data/blog-posts"),
          import("../data/blog-posts-en"),
        ]);
        const entries: SitemapEntry[] = [
          { path: "/", en: "/en", changefreq: "weekly", priority: "1.0" },
          { path: "/services", en: "/en/services", changefreq: "monthly", priority: "0.9" },
          { path: "/companies", en: "/en/companies", changefreq: "monthly", priority: "0.9" },
          { path: "/individuals", en: "/en/individuals", changefreq: "monthly", priority: "0.9" },
          { path: "/cpa-herzliya", en: "/en/cpa-herzliya", changefreq: "monthly", priority: "0.9" },
          { path: "/cpa-startups", en: "/en/cpa-startups", changefreq: "monthly", priority: "0.9" },
          {
            path: "/cpa-freelancers",
            en: "/en/cpa-freelancers",
            changefreq: "monthly",
            priority: "0.9",
          },
          {
            path: "/cpa-international",
            en: "/en/cpa-international",
            changefreq: "monthly",
            priority: "0.9",
          },
          {
            path: "/cpa-foreign-companies",
            en: "/en/cpa-foreign-companies",
            changefreq: "monthly",
            priority: "0.9",
          },
          {
            path: "/tax-consulting",
            en: "/en/tax-consulting",
            changefreq: "monthly",
            priority: "0.9",
          },
          { path: "/audit", en: "/en/audit", changefreq: "monthly", priority: "0.9" },
          { path: "/bookkeeping", en: "/en/bookkeeping", changefreq: "monthly", priority: "0.9" },
          { path: "/payroll", en: "/en/payroll", changefreq: "monthly", priority: "0.9" },
          {
            path: "/fractional-cfo",
            en: "/en/fractional-cfo",
            changefreq: "monthly",
            priority: "0.9",
          },

          { path: "/team", en: "/en/team", changefreq: "monthly", priority: "0.7" },
          { path: "/voluntary-disclosure", en: "/en/voluntary-disclosure", changefreq: "monthly", priority: "0.8" },
          { path: "/faq", en: "/en/faq", changefreq: "monthly", priority: "0.8" },
          { path: "/blog", changefreq: "weekly", priority: "0.8" },
          { path: "/en/blog", changefreq: "weekly", priority: "0.8" },
          { path: "/blog/self-employed-vs-company-israel", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/crypto-funds-bank-israel", changefreq: "monthly", priority: "0.7" },
          { path: "/blog/center-of-life-tax-residency", changefreq: "monthly", priority: "0.7" },
          {
            path: "/blog/undistributed-profits-closely-held-company-israel",
            changefreq: "monthly",
            priority: "0.7",
          },
          {
            path: "/blog/wallet-companies-section-62a-profitability-israel",
            changefreq: "monthly",
            priority: "0.7",
          },
          {
            path: "/blog/dividend-salary-retained-profits-company-israel",
            changefreq: "monthly",
            priority: "0.7",
          },
          { path: "/blog/startup-equity-102", changefreq: "monthly", priority: "0.7" },
          {
            path: "/blog/israeli-subsidiary-or-branch",
            en: "/en/blog/israeli-subsidiary-vs-branch",
            changefreq: "monthly",
            priority: "0.7",
          },
          {
            path: "/blog/foreign-company-tax-liability-israel",
            en: "/en/blog/foreign-companies-operating-in-israel",
            changefreq: "monthly",
            priority: "0.7",
          },
          {
            path: "/blog/relocation-tax-residency-israel",
            en: "/en/blog/relocation-tax-residency",
            changefreq: "monthly",
            priority: "0.7",
          },
          {
            path: "/blog/rental-income-taxation-israel",
            en: "/en/blog/israeli-rental-income-tax-reporting",
            changefreq: "monthly",
            priority: "0.7",
          },
          {
            path: "/blog/multiple-rental-properties-taxation",
            en: "/en/blog/multiple-rental-properties-business-classification-israel",
            changefreq: "monthly",
            priority: "0.7",
          },
          {
            path: "/blog/crypto-reporting",
            en: "/en/blog/digital-assets-tax-reporting-israel",
            changefreq: "monthly",
            priority: "0.7",
          },
          {
            path: "/blog/us-israel-tax-considerations",
            en: "/en/blog/israeli-tax-reporting-us-citizens",
            changefreq: "monthly",
            priority: "0.7",
          },
          {
            path: "/blog/startup-taxation-overview",
            en: "/en/blog/startup-accounting-tax-israel",
            changefreq: "monthly",
            priority: "0.7",
          },
          {
            path: "/blog/preferred-technological-enterprise",
            en: "/en/blog/preferred-technological-enterprise",
            changefreq: "monthly",
            priority: "0.7",
          },
          { path: "/about", en: "/en/about", changefreq: "monthly", priority: "0.7" },
          { path: "/contact", en: "/en/contact", changefreq: "yearly", priority: "0.6" },
          {
            path: "/privacy-policy",
            en: "/en/privacy-policy",
            changefreq: "yearly",
            priority: "0.3",
          },
          {
            path: "/terms",
            en: "/en/terms",
            changefreq: "yearly",
            priority: "0.3",
          },
          {
            path: "/accessibility",
            en: "/en/accessibility",
            changefreq: "yearly",
            priority: "0.3",
          },
        ];

        const buildUrl = (loc: string, e: SitemapEntry) => {
          const alt = e.en
            ? [
                `    <xhtml:link rel="alternate" hreflang="he-IL" href="${BASE_URL}${e.path}"/>`,
                `    <xhtml:link rel="alternate" hreflang="en-US" href="${BASE_URL}${e.en}"/>`,
                `    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}${e.path}"/>`,
              ]
            : [];
          const post = loc.startsWith("/en/blog/")
            ? BLOG_POSTS_EN.find((post) => post.slug === loc.slice("/en/blog/".length))
            : loc.startsWith("/blog/")
              ? BLOG_POSTS.find((post) => post.slug === loc.slice("/blog/".length))
              : undefined;
          const lastmod = post ? post.modifiedDate ?? post.date : undefined;
          return [
            `  <url>`,
            `    <loc>${BASE_URL}${loc}</loc>`,
            lastmod && /^\d{4}-\d{2}-\d{2}$/.test(lastmod) ? `    <lastmod>${lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            ...alt,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n");
        };

        const urls: string[] = [];
        for (const e of entries) {
          urls.push(buildUrl(e.path, e));
          if (e.en) urls.push(buildUrl(e.en, e));
        }

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
