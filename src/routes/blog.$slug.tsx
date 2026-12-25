import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Clock, MessageCircle } from "lucide-react";
import { FloatingWhatsApp, SiteFooter, SiteHeader, WHATSAPP_URL } from "../components/site-chrome";
import { BLOG_POSTS_BY_SLUG, BLOG_POSTS, type BlogPost } from "../data/blog-posts";
import { AUTHOR_PERSON_REF, buildBreadcrumbJsonLd, toMetaDescription } from "../lib/meta";
import { SummaryBox } from "../components/page-summary";
import { HE_TO_EN_SLUG } from "../data/blog-pairs";
import { ProfessionalDisclaimer } from "../components/professional-disclaimer";
import { BlogInlineContent } from "../components/blog-inline-content";
import { BlogFaqList } from "../components/blog-faq-list";
import { RELOCATION_CONTENT } from "../data/relocation-residency";
import { ARTICLE_CTA_PLACEMENTS, FocusedConversionCta } from "../components/focused-conversion-cta";
import { GovPortalLinks } from "../components/gov-portal-links";

const ORIGIN = "https://nimrodi.co.il";

// Permanent redirects for consolidated duplicate Hebrew articles.
const MERGED_SLUGS: Record<string, string> = {
  "relocation-tax-residency": "relocation-tax-residency-israel",
  "israeli-subsidiary-branch-of-foreign-company": "israeli-subsidiary-or-branch",
  "foreign-companies-operating-in-israel": "foreign-company-tax-liability-israel",
};

export const Route = createFileRoute("/blog/$slug")({
  beforeLoad: ({ params }) => {
    const target = MERGED_SLUGS[params.slug];
    if (target) {
      throw redirect({ href: `/blog/${target}`, statusCode: 301 });
    }
  },
  loader: ({ params }) => {
    const post = BLOG_POSTS_BY_SLUG[params.slug];
    if (!post) throw notFound();
    return { post, slug: params.slug };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "המאמר המבוקש לא נמצא | נמרודי ושות׳" },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }
    const { post } = loaderData;
    const socialTitle = post.slug === "relocation-tax-residency-israel" || post.slug === "self-employed-vs-company-israel" || post.slug === "preferred-technological-enterprise"
      ? post.metaTitle ?? post.title
      : post.title;
    return {
      meta: [
      { name: "twitter:title", content: socialTitle },
      { name: "twitter:description", content: toMetaDescription(post.metaDescription ?? post.excerpt) },
      { property: "og:locale", content: "he_IL" },
        { title: post.metaTitle?.includes("|") ? post.metaTitle : `${post.metaTitle ?? post.title} | נמרודי ושות׳` },
        { name: "description", content: toMetaDescription(post.metaDescription ?? post.excerpt) },
        { property: "og:title", content: socialTitle },
        { property: "og:description", content: toMetaDescription(post.metaDescription ?? post.excerpt) },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:image", content: "https://nimrodi.co.il/og-image.jpg" },
        { name: "twitter:image", content: "https://nimrodi.co.il/og-image.jpg" },
        { property: "og:url", content: `${ORIGIN}/blog/${params.slug}` },
        { property: "article:published_time", content: post.date },
        { property: "article:section", content: post.category },
      ],
      links: [
        { rel: "canonical", href: `${ORIGIN}/blog/${params.slug}` },
        ...(HE_TO_EN_SLUG[params.slug]
          ? [
              { rel: "alternate", hrefLang: "he-IL", href: `${ORIGIN}/blog/${params.slug}` },
              {
                rel: "alternate",
                hrefLang: "en-US",
                href: `${ORIGIN}/en/blog/${HE_TO_EN_SLUG[params.slug]}`,
              },
              { rel: "alternate", hrefLang: "x-default", href: `${ORIGIN}/blog/${params.slug}` },
            ]
          : []),
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "בית", url: ORIGIN },
              { name: "בלוג", url: `${ORIGIN}/blog` },
              { name: post.title, url: `${ORIGIN}/blog/${params.slug}` },
            ]),
          ),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.metaDescription ?? post.excerpt,
            image: `${ORIGIN}/og-image.jpg`,
            datePublished: post.date,
            ...(post.modifiedDate ? { dateModified: post.modifiedDate } : {}),
            inLanguage: "he-IL",
            author: AUTHOR_PERSON_REF,
            reviewedBy: AUTHOR_PERSON_REF,
            publisher: {
              "@type": "Organization",
              name: "נמרודי ושות׳ – רואי חשבון",
              url: ORIGIN,
              logo: {
                "@type": "ImageObject",
                url: `${ORIGIN}/og-image.jpg`,
              },
            },
            mainEntityOfPage: `${ORIGIN}/blog/${params.slug}`,
            articleSection: post.category,
            ...(post.tags?.length ? { keywords: post.tags.join(", ") } : {}),
          }),
        },
        ...(post.faqs?.length
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: post.faqs.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                }),
              },
            ]
          : []),
      ],
    };
  },
  component: BlogPostPage,
  notFoundComponent: PostNotFound,
});

function PostNotFound() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main id="main-content">
        <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
          <h1 className="font-display text-3xl font-bold text-primary">המאמר לא נמצא</h1>
          <p className="mt-3 text-muted-foreground">ייתכן שהקישור השתנה או שהמאמר הוסר.</p>
          <Link
            to="/blog"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            חזרה לבלוג
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function BlogPostPage() {
  const { post } = Route.useLoaderData() as { post: BlogPost; slug: string };
  const relocation = post.translationKey === "relocation-tax-residency" ? RELOCATION_CONTENT.he : undefined;
  const conversion = ARTICLE_CTA_PLACEMENTS.he[post.slug as keyof typeof ARTICLE_CTA_PLACEMENTS.he];

  const related = (post.relatedSlugs ?? [])
    .map((slug) => BLOG_POSTS.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => p !== undefined && p.slug !== post.slug);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main id="main-content">
        <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <nav className="mb-6 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              בית
            </Link>
            <span className="mx-2">/</span>
            <Link to="/blog" className="hover:text-primary">
              בלוג
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{post.category}</span>
          </nav>

          <div className="inline-flex items-center rounded-full bg-gold/15 px-2.5 py-0.5 text-xs font-medium text-gold-text">
            {post.category}
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-border pb-6 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden />
              {new Date(post.date).toLocaleDateString("he-IL", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span aria-hidden="true">·</span>
            {post.modifiedDate ? <span>{post.slug === "preferred-technological-enterprise" ? "עודכן לאחרונה: 25 בדצמבר 2026" : <>עודכן: {new Date(post.modifiedDate).toLocaleDateString("he-IL", { month: "long", year: "numeric" })}</>}</span> : null}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {post.readMin} דק׳ קריאה
            </span>
          </div>

          {post.image ? (
            <div className="mt-8 overflow-hidden rounded-2xl border border-border shadow-xl">
              <img
                src={post.image}
                alt={post.imageAlt ?? `תמונה נלווית למאמר: ${post.title}`}
                width={1024}
                height={1024}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </div>
          ) : null}

          {!relocation ? <div className="mt-8">
            <SummaryBox text={post.excerpt} lang="he" />
          </div> : null}

          <div className="mt-8 space-y-10">
            {post.sections.map((s, index) => (
              <section key={s.h}>
                <h2 className="font-display text-2xl font-bold text-primary">{s.h}</h2>
                <div className="mt-4 space-y-4">
                  {s.p.map((para, i) => (
                    <p key={i} className="whitespace-pre-line leading-relaxed text-muted-foreground">
                      <BlogInlineContent text={para} />
                    </p>
                  ))}
                </div>
                {s.table ? (
                  <div className="mt-5 overflow-x-auto" dir={s.table.dir}>
                    <table className="w-full min-w-[36rem] border-collapse text-right text-sm leading-relaxed">
                      <caption className="sr-only">{s.h}</caption>
                      <thead><tr>{s.table.headers.map(header => <th key={header} scope="col" className="border border-border bg-secondary p-3 font-semibold text-primary">{header}</th>)}</tr></thead>
                      <tbody>{s.table.rows.map((row, index) => <tr key={index}>{row.map((cell, column) => {
                        const cellDir = s.table?.numericColumns?.includes(column) ? "ltr" : undefined;
                        return column === 0 ? <th key={column} scope="row" dir={cellDir} className="border border-border p-3 font-semibold text-foreground"><BlogInlineContent text={cell} /></th> : <td key={column} dir={cellDir} className="border border-border p-3 text-muted-foreground"><BlogInlineContent text={cell} /></td>;
                      })}</tr>)}</tbody>
                    </table>
                  </div>
                ) : null}
                {s.afterTableHeading ? (
                  <h2 className="mt-8 font-display text-2xl font-bold text-primary">{s.afterTableHeading}</h2>
                ) : null}
                {s.afterTable?.map((para, index) => (
                  <p key={index} className="mt-4 whitespace-pre-line leading-relaxed text-muted-foreground">
                    <BlogInlineContent text={para} />
                  </p>
                ))}
                {s.faqs && post.faqs?.length ? <BlogFaqList faqs={post.faqs} lang="he" /> : null}
                {relocation && index === 0 ? <div className="mt-8"><SummaryBox text={post.excerpt} lang="he" /></div> : null}
                {!relocation && conversion?.afterSection === index ? (
                  <FocusedConversionCta lang="he" topic={conversion.topic} className="mt-8" />
                ) : null}
              </section>
            ))}
          </div>

          {post.faqs?.length && !post.sections.some((section) => section.faqs) ? (
            <section className="mt-14">
              <h2 className="font-display text-2xl font-bold text-primary">שאלות נפוצות</h2>
              <div className="mt-5 divide-y divide-border rounded-xl border border-border bg-card">
                {post.faqs.map((f) => (
                  <details
                    key={f.q}
                    className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden"
                  >
                    <summary className="flex cursor-pointer items-start justify-between gap-4 text-right font-semibold text-primary">
                      <span>{f.q}</span>
                      <span
                        className="mt-1 text-gold-text transition group-open:rotate-45"
                        aria-hidden
                      >
                        ＋
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          {post.officialSources ? (
            <GovPortalLinks
              title={post.officialSources.title}
              links={post.officialSources.links}
              lang="he"
            />
          ) : null}

          {post.relatedService ? (
            <aside className="mt-14 rounded-2xl border border-border bg-secondary/40 p-6">
              <h2 className="font-display text-xl font-bold text-primary">שירות מקצועי בנושא זה</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                <Link
                  to={post.relatedService.href}
                  className="font-semibold text-primary hover:text-gold-text hover:underline"
                >
                  {post.relatedService.label}
                </Link>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                לפגישה במשרד:{" "}
                <Link
                  to="/cpa-herzliya"
                  className="font-semibold text-primary hover:text-gold-text hover:underline"
                >
                  המשרד בהרצליה פיתוח
                </Link>
              </p>
            </aside>
          ) : null}

          {/* Professional disclaimer */}
          {/* Required on all professional-content pages. Do not remove or duplicate. */}
          {!relocation ? <ProfessionalDisclaimer lang="he" text={post.disclaimer} className="mt-10" /> : null}

          {conversion?.topic !== "pte" ? (
          <div className="mt-14 rounded-2xl bg-primary p-8 text-center text-primary-foreground">
            <h2 className="font-display text-2xl font-bold">{relocation?.ctaHeadline ?? "רוצים לשוחח על המצב הספציפי שלכם?"}</h2>
            <p className="mx-auto mt-3 max-w-xl text-primary-foreground/80">
              {relocation?.ctaText ?? "אפשר ליצור קשר לצורך שיחת היכרות ראשונית ובחינת הצרכים."}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={relocation ? `${WHATSAPP_URL.split("?")[0]}?text=${encodeURIComponent(relocation.whatsappMessage)}` : WHATSAPP_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 font-semibold text-gold-foreground hover:brightness-95"
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
                דברו איתנו
              </a>
              <Link
                to="/contact"
                hash={relocation ? "contact-form" : undefined}
                hashScrollIntoView={relocation ? { behavior: "instant", block: "start" } : undefined}
                className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/40 px-6 py-3 font-semibold text-primary-foreground hover:bg-primary-foreground/10"
              >
                {relocation?.ctaButtonLabel ?? "קבעו שיחת היכרות →"}
              </Link>
            </div>
          </div>
          ) : null}

          {relocation ? <ProfessionalDisclaimer lang="he" text={post.disclaimer} className="mt-10" /> : null}

          {related.length > 0 && (
            <aside className="mt-14 border-t border-border pt-10">
              <h2 className="font-display text-xl font-bold text-primary">
                מאמרים נוספים באותו נושא
              </h2>
              <ul className="mt-4 space-y-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      to="/blog/$slug"
                      params={{ slug: r.slug }}
                      className="text-primary hover:text-gold-text hover:underline"
                    >
                      {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <div className="mt-10">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-gold-text"
            >
              <ArrowRight className="h-4 w-4" aria-hidden />
              לכל המאמרים
            </Link>
          </div>
        </article>
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}
