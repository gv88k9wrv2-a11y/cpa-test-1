import { buildBreadcrumbJsonLd } from "../lib/meta";
import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "../assets/contact-office.webp";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { FloatingWhatsApp, SiteFooter, SiteHeader, WHATSAPP_URL } from "../components/site-chrome";
import { LeadForm } from "../components/lead-form";
import { ContactFormAnchor } from "../components/contact-form-anchor";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { topic?: "pte" } =>
    search["topic"] === "pte" ? { topic: "pte" } : {},
  head: () => ({
    meta: [
      { name: "twitter:title", content: "צור קשר עם נמרודי ושות׳ | רואי חשבון בהרצליה פיתוח" },
      { name: "twitter:description", content: "צרו קשר עם נמרודי ושות׳ רואי חשבון בהרצליה פיתוח בנושאי חשבונאות, מס, שכר, ביקורת וליווי פיננסי שוטף. בעמוד תמצאו טלפון, וואטסאפ, דוא״ל ופרטי הגעה. פנו אלינו." },
      { property: "og:locale", content: "he_IL" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "יצירת קשר | נמרודי ושות׳ רואי חשבון בהרצליה פיתוח" },
      {
        name: "description",
        content:
          "צרו קשר עם נמרודי ושות׳ רואי חשבון בהרצליה פיתוח בנושאי חשבונאות, מס, שכר, ביקורת וליווי פיננסי שוטף. בעמוד תמצאו טלפון, וואטסאפ, דוא״ל ופרטי הגעה. פנו אלינו.",
      },
      { property: "og:title", content: "צור קשר עם נמרודי ושות׳ | רואי חשבון בהרצליה פיתוח" },
      { property: "og:description", content: "צרו קשר עם נמרודי ושות׳ רואי חשבון בהרצליה פיתוח בנושאי חשבונאות, מס, שכר, ביקורת וליווי פיננסי שוטף. בעמוד תמצאו טלפון, וואטסאפ, דוא״ל ופרטי הגעה. פנו אלינו." },
      { property: "og:url", content: "https://nimrodi.co.il/contact" },
      { property: "og:image", content: "https://nimrodi.co.il/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "640" },
      { name: "twitter:image", content: "https://nimrodi.co.il/og-image.jpg" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(buildBreadcrumbJsonLd([{"name": "בית", "url": "https://nimrodi.co.il/"}, {"name": "צור קשר", "url": "https://nimrodi.co.il/contact"}])) }],
    links: [
      { rel: "canonical", href: "https://nimrodi.co.il/contact" },
      { rel: "alternate", hrefLang: "he-IL", href: "https://nimrodi.co.il/contact" },
      { rel: "alternate", hrefLang: "en-US", href: "https://nimrodi.co.il/en/contact" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { topic } = Route.useSearch();
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main id="main-content">
        <ContactFormAnchor />
        <section className="border-b border-border/60 bg-secondary/40">
          <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-20">
            <div className="text-sm font-semibold uppercase tracking-widest text-gold-text">
              צור קשר
            </div>
            <h1 className="mt-3 font-display text-4xl font-bold text-primary sm:text-5xl">
              פנו אלינו לבירור חשבונאי, מיסויי או פיננסי
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
              אפשר להשאיר פרטים ולתאר בקצרה את הנושא. ניתן לפנות גם בטלפון, בוואטסאפ או בדוא״ל
              באמצעות פרטי הקשר המופיעים בעמוד.
            </p>
          </div>
        </section>
        <section className="border-b border-border/60">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-2xl border border-border shadow-xl">
              <img
                src={heroImg}
                alt="קבלת אורחים במשרד רואי חשבון נמרודי ושות׳ בהרצליה פיתוח"
                width={1024}
                height={1024}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="space-y-4">
              <ContactCard icon={Phone} title="טלפון" value="09-958-2211" href="tel:099582211" />
              <ContactCard
                icon={MessageCircle}
                title="וואטסאפ"
                value="054-6688681"
                href={WHATSAPP_URL}
                accent
              />
              <ContactCard
                icon={Mail}
                title="דוא״ל"
                value="office@nimrodi.co.il"
                href="mailto:office@nimrodi.co.il"
              />
              <ContactCard
                icon={MapPin}
                title="כתובת המשרד בהרצליה פיתוח"
                value="גלגלי הפלדה 16, הרצליה פיתוח, 4672216, ישראל"
                href="https://maps.app.goo.gl/jxWz9287qp3QRVFg8"
              />
              <ContactCard
                icon={Clock}
                title="שעות מענה משרדיות"
                value="ימים א׳–ה׳ · 09:00–18:00"
              />
            </div>
            <p className="mt-8 text-center text-sm leading-relaxed text-muted-foreground">
              המשרד ממוקם בגלגלי הפלדה 16, הרצליה פיתוח. מחפשים{" "}
              <Link
                to="/cpa-herzliya"
                className="font-semibold text-primary underline decoration-gold/60 underline-offset-4 hover:decoration-gold"
              >
                המשרד בהרצליה פיתוח
              </Link>
              ? בעמוד השירות תמצאו את מלוא המידע על הליווי שלנו באזור.
            </p>
          </div>
        </section>

        <div id="contact-form" className="scroll-mt-24">
          <LeadForm lang="he" serviceName="יצירת קשר" {...(topic ? { topic } : {})} />
        </div>
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}

function ContactCard({
  icon: Icon,
  title,
  value,
  href,
  accent,
}: {
  icon: typeof Phone;
  title: string;
  value: string;
  href?: string;
  accent?: boolean;
}) {
  const inner = (
    <div
      className={`flex items-center gap-4 rounded-xl border p-5 transition ${
        accent
          ? "border-gold/40 bg-gold/10 hover:bg-gold/15"
          : "border-border bg-card hover:border-gold/40"
      }`}
    >
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Icon className="h-5 w-5" aria-hidden />
      </div>
      <div>
        <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {title}
        </div>
        <div className="mt-0.5 font-display text-lg font-semibold text-primary">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener">
      {inner}
    </a>
  ) : (
    inner
  );
}
