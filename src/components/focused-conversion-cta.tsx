import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { RELOCATION_CONTENT } from "../data/relocation-residency";
import { WHATSAPP_URL } from "./site-chrome";
import { WHATSAPP_URL_EN } from "./site-chrome-en";
import { sendAnalyticsEvent } from "../lib/analytics-consent";

type Lang = "he" | "en";
type Topic = "relocation" | "company" | "pte";

const COMPANY_CONTENT = {
  he: {
    ctaHeadline: "בוחנים התאגדות או שינוי במבנה הפעילות?",
    ctaText: "אפשר לפנות למשרד לשיחת היכרות דיסקרטית ובחינת הנתונים והצרכים, בכפוף לסודיות המקצועית החלה על רואה חשבון ולהיקף ההתקשרות. אין הבטחה לתוצא מסוים.",
    ctaButtonLabel: "לטופס הפנייה",
    whatsappMessage: "שלום רו״ח נמרודי, אני מעוניין/ת לבחון התאגדות או שינוי במבנה הפעילות.",
  },
  en: {
    ctaHeadline: "Considering incorporation or a change to your business structure?",
    ctaText: "Contact the firm for a discreet introductory discussion and a review of your circumstances, subject to applicable CPA professional confidentiality and the agreed scope. No particular outcome is guaranteed.",
    ctaButtonLabel: "Go to the inquiry form",
    whatsappMessage: "Hello, I would like to discuss incorporation or a change to my business structure.",
  },
} as const;

export const PTE_CONTENT = {
  he: {
    ctaHeadline: "האם החברה שלכם עשויה להתאים למסלול מפעל טכנולוגי מועדף?",
    ctaParagraphs: [
      "חברות תוכנה, SaaS ומו״פ עשויות להיות זכאיות להטבות מס במסגרת מסלול מפעל טכנולוגי מועדף, בכפוף לתנאים הקבועים בדין.",
      "נמרודי ושות׳ מסייע בבחינת מאפייני הפעילות, הוצאות המחקר והפיתוח, הקניין הרוחני, מבנה החברה ודרישות הדיווח.",
      "שיחת היכרות ראשונית נועדה לבחון אם נדרשת בדיקת זכאות מקצועית מעמיקה. היא אינה מהווה קביעת זכאות או הבטחה להטבת מס.",
    ],
    ctaButtonLabel: "לפנייה בנושא מפעל טכנולוגי מועדף",
    whatsappLabel: "פנייה בוואטסאפ",
    whatsappMessage: "שלום, אני מעוניין בשיחת היכרות בנושא מפעל טכנולוגי מועדף (PTE).",
  },
  en: {
    ctaHeadline: "Could Your Company Qualify for Preferred Technological Enterprise Tax Incentives?",
    ctaParagraphs: [
      "Israeli software, SaaS and R&D companies may qualify for tax incentives under the Preferred Technological Enterprise (PTE) regime, subject to applicable statutory requirements.",
      "Nimrodi & Co. assists companies in reviewing their operations, R&D expenditure, intellectual property, corporate structure and reporting obligations.",
      "An initial discussion helps determine whether a detailed professional eligibility review may be appropriate. It does not establish eligibility or guarantee any tax benefit.",
    ],
    ctaButtonLabel: "Inquire About a PTE Eligibility Review",
    whatsappLabel: "WhatsApp inquiry",
    whatsappMessage: "Hello, I would like to inquire about a Preferred Technological Enterprise (PTE) eligibility review.",
  },
} as const;

export const ARTICLE_CTA_PLACEMENTS = {
  he: {
    "relocation-tax-residency-israel": { afterSection: 2, topic: "relocation" },
    "self-employed-vs-company-israel": { afterSection: 3, topic: "company" },
    "preferred-technological-enterprise": { afterSection: 4, topic: "pte" },
  },
  en: {
    "relocation-tax-residency": { afterSection: 2, topic: "relocation" },
    "preferred-technological-enterprise": { afterSection: 4, topic: "pte" },
  },
} as const satisfies Record<Lang, Record<string, { afterSection: number; topic: Topic }>>;

export function FocusedConversionCta({
  lang,
  topic,
  className = "",
}: {
  lang: Lang;
  topic: Topic;
  className?: string;
}) {
  if (topic === "pte") return <PteConversionCta lang={lang} className={className} />;
  const content = topic === "relocation" ? RELOCATION_CONTENT[lang] : COMPANY_CONTENT[lang];
  const whatsappBase = lang === "he" ? WHATSAPP_URL.split("?")[0] : WHATSAPP_URL_EN.split("?")[0];
  const whatsappUrl = `${whatsappBase}?text=${encodeURIComponent(content.whatsappMessage)}`;

  return (
    <aside
      aria-label={lang === "he" ? "פנייה למשרד" : "Contact the firm"}
      className={`rounded-2xl border border-gold/30 bg-secondary/40 p-5 sm:p-6 ${className}`}
    >
      <h2 className="font-display text-xl font-bold text-primary">{content.ctaHeadline}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{content.ctaText}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-gold-foreground transition hover:brightness-95"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          {lang === "he" ? "פנייה דיסקרטית בוואטסאפ" : "Discreet WhatsApp inquiry"}
        </a>
        <Link
          to={lang === "he" ? "/contact" : "/en/contact"}
          hash="contact-form"
          hashScrollIntoView={{ behavior: "instant", block: "start" }}
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
        >
          {lang === "he" && topic === "relocation" ? "לטופס הפנייה" : content.ctaButtonLabel}
        </Link>
      </div>
    </aside>
  );
}

function PteConversionCta({ lang, className }: { lang: Lang; className: string }) {
  const content = PTE_CONTENT[lang];
  const whatsappBase = lang === "he" ? WHATSAPP_URL.split("?")[0] : WHATSAPP_URL_EN.split("?")[0];
  const whatsappUrl = `${whatsappBase}?text=${encodeURIComponent(content.whatsappMessage)}`;
  const track = (ctaType: "form" | "whatsapp") =>
    sendAnalyticsEvent("pte_cta_click", { topic: "pte", language: lang, cta_location: "article", cta_type: ctaType });

  return (
    <aside
      aria-label={lang === "he" ? "פנייה למשרד" : "Contact the firm"}
      data-testid="pte-cta"
      className={`rounded-2xl border border-gold/30 bg-secondary/40 p-5 sm:p-6 ${className}`}
    >
      <h2 className="font-display text-xl font-bold text-primary">{content.ctaHeadline}</h2>
      {content.ctaParagraphs.map((text) => (
        <p key={text} className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
      ))}
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          to={lang === "he" ? "/contact" : "/en/contact"}
          search={{ topic: "pte" }}
          hash="contact-form"
          hashScrollIntoView={{ behavior: "instant", block: "start" }}
          onClick={() => track("form")}
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-gold-foreground transition hover:brightness-95"
        >
          {content.ctaButtonLabel}
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp")}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          {content.whatsappLabel}
        </a>
      </div>
    </aside>
  );
}
