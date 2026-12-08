import { buildBreadcrumbJsonLd } from "../lib/meta";
import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "../assets/contact-office.webp";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  FloatingWhatsAppEn,
  SiteFooterEn,
  SiteHeaderEn,
  WHATSAPP_URL_EN,
} from "../components/site-chrome-en";
import { LeadForm } from "../components/lead-form";
import { ContactFormAnchor } from "../components/contact-form-anchor";

const BASE = "https://nimrodi.co.il";

export const Route = createFileRoute("/en/contact")({
  validateSearch: (search: Record<string, unknown>): { topic?: "pte" } =>
    search["topic"] === "pte" ? { topic: "pte" } : {},
  head: () => ({
    meta: [
      { name: "twitter:title", content: "Contact Nimrodi & Co." },
      { name: "twitter:description", content: "Contact Nimrodi & Co. in Herzliya Pituach for an introductory discussion about accounting, tax, payroll, audit and ongoing financial services in Israel today." },
      { property: "og:locale", content: "en_US" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Contact Nimrodi & Co. | CPA Firm in Herzliya Pituach" },
      {
        name: "description",
        content:
          "Contact Nimrodi & Co. in Herzliya Pituach for an introductory discussion about accounting, tax, payroll, audit and ongoing financial services in Israel today.",
      },
      { property: "og:title", content: "Contact Nimrodi & Co." },
      { property: "og:description", content: "Contact Nimrodi & Co. in Herzliya Pituach for an introductory discussion about accounting, tax, payroll, audit and ongoing financial services in Israel today." },
      { property: "og:url", content: `${BASE}/en/contact` },
      { property: "og:image", content: `${BASE}/og-image.jpg` },
      { name: "twitter:image", content: `${BASE}/og-image.jpg` },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(buildBreadcrumbJsonLd([{"name": "Home", "url": "https://nimrodi.co.il/en"}, {"name": "Contact", "url": "https://nimrodi.co.il/en/contact"}])) }],
    links: [
      { rel: "canonical", href: `${BASE}/en/contact` },
      { rel: "alternate", hrefLang: "he-IL", href: `${BASE}/contact` },
      { rel: "alternate", hrefLang: "en-US", href: `${BASE}/en/contact` },
    ],
  }),
  component: ContactEn,
});

function ContactEn() {
  const { topic } = Route.useSearch();
  return (
    <div className="min-h-screen bg-background">
      <SiteHeaderEn />
      <main id="main-content">
        <ContactFormAnchor />
        <section className="border-b border-border/60 bg-gradient-to-b from-secondary/60 to-background">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 text-center">
            <h1 className="font-display text-4xl font-bold text-primary sm:text-5xl">
              Contact Our CPA Firm in Herzliya Pituach
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
              Contact Nimrodi & Co. for an introductory discussion about accounting, tax, payroll,
              audit, and financial reporting services in Israel.
            </p>
          </div>
        </section>
        <section className="border-b border-border/60">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-2xl border border-border shadow-xl">
              <img
                src={heroImg}
                alt="Reception area at the Nimrodi & Co. CPA office in Herzliya Pituach"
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
          <div className="mx-auto grid max-w-4xl gap-4 px-4 sm:grid-cols-2 sm:px-6">
            <InfoCard icon={Phone} label="Phone" value="+972 9-958-2211" href="tel:+97299582211" />
            <InfoCard
              icon={MessageCircle}
              label="WhatsApp"
              value="+972-54-6688681"
              href={WHATSAPP_URL_EN}
            />
            <InfoCard
              icon={Mail}
              label="Email"
              value="office@nimrodi.co.il"
              href="mailto:office@nimrodi.co.il"
            />
            <InfoCard
              icon={MapPin}
              label="Office"
              value="16 Galgalei HaPlada St., Herzliya Pituach 4672216, Israel"
              href="https://maps.app.goo.gl/jxWz9287qp3QRVFg8"
            />
            <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-6">
              <Clock className="mt-1 h-5 w-5 text-gold-text" aria-hidden />
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Business Hours
                </div>
                <div className="mt-1 text-lg font-semibold text-primary">
                  Sun–Thu · 9:00 AM–6:00 PM
                </div>
              </div>
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-4xl px-4 text-center text-sm leading-relaxed text-muted-foreground sm:px-6">
            Our office is located at 16 Galgalei HaPlada St., Herzliya Pituach. Looking for a{" "}
            <Link
              to="/en/cpa-herzliya"
              className="font-semibold text-primary underline decoration-gold/60 underline-offset-4 hover:decoration-gold"
            >
              CPA in Herzliya
            </Link>
            ? Visit the service page for full details about our work in the area.
          </p>
        </section>

        <div id="contact-form" className="scroll-mt-24">
          <LeadForm lang="en" serviceName="Contact Us" {...(topic ? { topic } : {})} />
        </div>
      </main>
      <SiteFooterEn />
      <FloatingWhatsAppEn />
    </div>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener"
      className="flex items-start gap-3 rounded-xl border border-border bg-card p-6 transition hover:border-gold/40"
    >
      <Icon className="mt-1 h-5 w-5 text-gold-text" aria-hidden />
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
        <div className="mt-1 text-lg font-semibold text-primary">{value}</div>
      </div>
    </a>
  );
}
