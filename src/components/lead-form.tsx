import { useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { storeVoluntaryInquiry } from "../lib/voluntary-inquiry.functions";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, Loader2, Mail, MessageCircle, Send, ShieldCheck } from "lucide-react";
import { sendAnalyticsEvent } from "../lib/analytics-consent";

type Lang = "he" | "en";

// Web3Forms public access key (linked to office@nimrodi.co.il). Safe to expose client-side.
const WEB3FORMS_ACCESS_KEY =
  (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined) ||
  "e3bc763c-3b72-486f-99a1-6d6bfb368d06";
const WHATSAPP_NUMBER = "972546688681";

const COPY = {
  he: {
    eyebrow: "פגישת ייעוץ דיסקרטית",
    title: "בואו נדבר בארבע עיניים",
    subtitle:
      "מלאו את הפרטים כדי לשלוח פנייה ישירה למשרד. הפניות מטופלות בהתאם לנהלי המשרד ולמדיניות הפרטיות.",
    name: "שם מלא",
    company: "שם החברה / הסטארט-אפ",
    email: "כתובת אימייל",
    phone: "מספר טלפון",
    phonePh: "לדוגמה: 050-1234567 או ‎+1 415 555 0100",
    message: "כיצד נוכל לסייע לך?",
    messagePh: "ספרו לנו בקצרה על הצורך – מס, ביקורת, CFO, בין־לאומי וכו׳.",
    messageNotice: "נא לא להזין או לצרף בטופס מידע פיננסי, אישי או מסמכים רגישים.",
    submit: "שליחת פנייה במייל",
    sending: "שולח את הפנייה…",
    sendError:
      "לא הצלחנו לשלוח את הפנייה כרגע. נסו שוב בעוד רגע, או פנו אלינו בטלפון 09-958-2211 או בוואטסאפ.",
    whatsapp: "מעדיפים WhatsApp? פתחו הודעה מוכנה בצ׳אט",
    privacy:
      "אנו מתייחסים לפניות בסודיות ומטפלים במידע שנמסר בהתאם למדיניות הפרטיות שלנו. ניצור עמכם קשר בהקדם האפשרי.",
    required: "*",
    successTitle: "פנייתך נשלחה בהצלחה",
    successText: "תודה! הפנייה התקבלה במשרד, וניצור עמכם קשר בהקדם האפשרי.",
    successCta: "לשליחת פנייה נוספת",
    successWhats: "המשך בוואטסאפ",
    errors: {
      name: "אנא הזינו שם מלא (לפחות 2 תווים).",
      email: "כתובת אימייל אינה תקינה – ודאו שהיא כוללת @ ודומיין חוקי.",
      phone: "מספר טלפון אינו תקין. הזינו מספר מקומי (למשל 050-1234567) או בין־לאומי החל ב-+.",
      message: "אנא פרטו בקצרה במה נוכל לסייע (לפחות 10 תווים).",
      consent: "עליכם לסמן את האישור לתנאי השימוש ולמדיניות הפרטיות כדי לשלוח את הפנייה.",
    },
  },
  en: {
    eyebrow: "Introductory Call",
    title: "Let's have a confidential conversation",
    subtitle:
      "Complete the details to send a direct inquiry to the office. Inquiries are handled in accordance with the firm’s procedures and privacy policy.",
    name: "Full Name",
    company: "Company / Startup Name",
    email: "Business Email Address",
    phone: "Direct Phone Number",
    phonePh: "e.g. +1 415 555 0100 or 050-1234567",
    message: "How can we assist your business?",
    messagePh: "Tell us briefly about your need – tax, audit, fractional CFO, cross-border, etc.",
    messageNotice:
      "Please do not enter or attach sensitive financial or personal information or documents in this form.",
    submit: "Send inquiry by email",
    sending: "Sending your inquiry…",
    sendError:
      "We couldn't send your inquiry right now. Please try again shortly, or call +972 9-958-2211 or message us on WhatsApp.",
    whatsapp: "Prefer WhatsApp? Chat with us directly",
    privacy:
      "We treat inquiries confidentially and handle submitted information in accordance with our privacy policy. We aim to respond as soon as possible, typically within one business day.",
    required: "*",
    successTitle: "Your inquiry has been sent",
    successText: "Thank you! Your inquiry has reached our office and we will get back to you shortly.",
    successCta: "Send another inquiry",
    successWhats: "Continue on WhatsApp",
    errors: {
      name: "Please enter your full name (at least 2 characters).",
      email: "Please enter a valid email address including @ and a valid domain.",
      phone:
        "Invalid phone number. Enter a local number (e.g. 050-1234567) or international starting with +.",
      message: "Please tell us briefly how we can help (at least 10 characters).",
      consent: "Please accept the Terms of Use and Privacy Policy to send your inquiry.",
    },
  },
} as const;

type FormState = { name: string; company: string; email: string; phone: string; message: string };
type FieldErrors = Partial<Record<keyof FormState, string>>;

// Strict email regex – requires local, @, domain with TLD >= 2
const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;

function isValidPhone(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  // International: starts with + followed by 8–15 digits (E.164-ish, tolerant of separators)
  if (trimmed.startsWith("+")) {
    const digits = trimmed.slice(1).replace(/\D/g, "");
    return digits.length >= 8 && digits.length <= 15;
  }
  // Local: only digits/separators; must contain 9–11 digits (covers IL 09/10 digits & most locales)
  if (!/^[\d\s().-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 11;
}

function validate(form: FormState, t: (typeof COPY)[Lang]): FieldErrors {
  const errors: FieldErrors = {};
  if (form.name.trim().length < 2) errors.name = t.errors.name;
  if (!EMAIL_RE.test(form.email.trim())) errors.email = t.errors.email;
  if (!isValidPhone(form.phone)) errors.phone = t.errors.phone;
  if (form.message.trim().length < 10) errors.message = t.errors.message;
  return errors;
}

// Friendly fallback page names when serviceName is not passed explicitly
const PAGE_NAMES: Record<Lang, Record<string, string>> = {
  he: {
    "/": "דף הבית",
    "/contact": "יצירת קשר",
    "/about": "אודות",
    "/services": "שירותים",
    "/blog": "מאמרים",
    "/team": "הצוות",
  },
  en: {
    "/en": "Home Page",
    "/en/contact": "Contact Us",
    "/en/about": "About",
    "/en/services": "Services",
    "/en/blog": "Articles",
    "/en/team": "Team",
  },
};

function deriveServiceName(lang: Lang): string {
  if (typeof window === "undefined") return lang === "he" ? "האתר" : "Website";
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const map = PAGE_NAMES[lang];
  if (map[path]) return map[path];
  const slug = path.split("/").filter(Boolean).pop() || "";
  const pretty = slug.replace(/[-_]+/g, " ").trim();
  return pretty || map["/"] || (lang === "he" ? "האתר" : "Website");
}

export const PTE_TOPIC_COPY = {
  he: { label: "נושא הפנייה", value: "מפעל טכנולוגי מועדף (PTE)", subject: "פנייה חדשה מהאתר | מפעל טכנולוגי מועדף (PTE)", field: "נושא_הפנייה" },
  en: { label: "Inquiry Topic", value: "Preferred Technological Enterprise (PTE)", subject: "New Website Inquiry | Preferred Technological Enterprise (PTE)", field: "Inquiry_Topic" },
} as const;

export function LeadForm({ lang = "he", serviceName, persistVoluntaryInquiry = false, topic }: { lang?: Lang; serviceName?: string; persistVoluntaryInquiry?: boolean; topic?: "pte" }) {
  const pte = topic === "pte" ? PTE_TOPIC_COPY[lang] : undefined;
  const storeInquiry = useServerFn(storeVoluntaryInquiry);
  const inquiryId = useRef<string | null>(null);
  const sending = useRef(false);
  const t = COPY[lang];
  const source = serviceName || deriveServiceName(lang);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [savedWithoutEmail, setSavedWithoutEmail] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string>(
    `https://wa.me/${WHATSAPP_NUMBER}`,
  );
  const [form, setForm] = useState<FormState>({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });

  const dir = lang === "he" ? "rtl" : "ltr";
  const align = lang === "he" ? "text-right" : "text-left";

  const pageUrl = () => (typeof window === "undefined" ? "" : `${window.location.origin}${window.location.pathname}`);

  const buildBody = () =>
    (pte ? `${pte.label}: ${pte.value}\n` : "") +
    (lang === "he"
      ? `תחום / שירות: ${source}\nכתובת עמוד: ${pageUrl()}\n\nפנייה חדשה מהאתר\n\nשם: ${form.name}\nחברה: ${form.company || "—"}\nאימייל: ${form.email}\nטלפון: ${form.phone}\n\nהודעה:\n${form.message}\n\nאישור תנאי שימוש ומדיניות פרטיות: כן\n`
      : `Service / Page: ${source}\nPage URL: ${pageUrl()}\n\nNew inquiry from the website\n\nName: ${form.name}\nCompany: ${form.company || "—"}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}\n\nTerms of Use & Privacy Policy consent: yes\n`);

  const buildSubject = () =>
    pte ? pte.subject : lang === "he" ? `פנייה [${source}] – ${form.name}` : `Inquiry [${source}] – ${form.name}`;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validate(form, t);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      const first = Object.keys(validation)[0];
      document.getElementById(`lf-${first}`)?.focus();
      return;
    }
    if (!consent) {
      setConsentError(true);
      document.getElementById("lf-consent")?.focus();
      return;
    }
    if (submitting || sending.current) return;
    // Honeypot: bots fill hidden field — silently pretend success
    const hp = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked;
    if (hp) {
      setSubmitted(true);
      return;
    }
    setSubmitting(true);
    sending.current = true;
    setSendError(false);
    setSavedWithoutEmail(false);
    let stored = false;

    const subject = buildSubject();
    const body = buildBody();
    setLastWhatsAppUrl(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`);

    try {
      if (persistVoluntaryInquiry) {
        inquiryId.current = inquiryId.current ?? crypto.randomUUID();
        await storeInquiry({ data: { id: inquiryId.current, ...form, language: lang, consent: true } });
        stored = true;
      }
      if (!WEB3FORMS_ACCESS_KEY) throw new Error("missing key");
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject,
          from_name: lang === "he" ? "אתר נמרודי ושות׳" : "Nimrodi CPA Website",
          replyto: form.email.trim(),
          email: form.email.trim(),
          name: form.name.trim(),
          company: form.company.trim() || "—",
          phone: form.phone.trim(),
          message: form.message.trim(),
          language: lang === "he" ? "עברית" : "English",
          [lang === "he" ? "שירות_או_עמוד" : "Service_or_Page"]: source,
          [lang === "he" ? "כתובת_עמוד" : "Page_URL"]: pageUrl(),
          page: pageUrl(),
          ...(pte ? { [pte.field]: pte.value } : {}),
          botcheck: false,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error(`send failed ${res.status}`);

      try {
        sendAnalyticsEvent("form_submission", { form_id: "lead_form", language: lang, ...(pte ? { topic: "pte" } : {}) });
      } catch {
        /* noop */
      }
      setSubmitted(true);
    } catch {
      if (stored) {
        setSavedWithoutEmail(true);
        setSubmitted(true);
      } else {
        setSendError(true);
      }
    } finally {
      sending.current = false;
      setSubmitting(false);
    }
  };

  const reset = () => {
    inquiryId.current = null;
    setSubmitted(false);
    setSavedWithoutEmail(false);
    setErrors({});
    setConsent(false);
    setConsentError(false);
    setForm({ name: "", company: "", email: "", phone: "", message: "" });
    setLastWhatsAppUrl(`https://wa.me/${WHATSAPP_NUMBER}`);
  };

  return (
    <section
      id="lead"
      dir={dir}
      className="border-t border-border/60 bg-gradient-to-b from-background to-secondary/40 py-16"
      aria-labelledby="lead-title"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className={`mb-8 ${align}`}>
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold-text">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
            {t.eyebrow}
          </div>
          <h2
            id="lead-title"
            className="mt-3 font-display text-3xl font-bold text-primary sm:text-4xl"
          >
            {t.title}
          </h2>
          <p className="mt-3 text-muted-foreground">{t.subtitle}</p>
        </div>

        {submitted ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-gold/40 bg-card p-8 text-center shadow-sm animate-in fade-in zoom-in-95 duration-500"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold">
              <CheckCircle2 className="h-8 w-8" aria-hidden />
            </div>
            <h3 className="font-display text-2xl font-bold text-primary">{savedWithoutEmail ? (lang === "he" ? "פנייתך נשמרה במערכת המשרד" : "Your inquiry has been saved") : t.successTitle}</h3>
            <p className="mt-3 text-muted-foreground">{savedWithoutEmail ? (lang === "he" ? "הפנייה נשמרה, אך שליחת הודעת הדוא״ל לא הושלמה. ניתן לפנות גם בטלפון או להמשיך בוואטסאפ." : "Your inquiry was saved, but the email notification could not be sent. You can also call or continue on WhatsApp.") : t.successText}</p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={lastWhatsAppUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-gold-foreground hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                {t.successWhats}
              </a>
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-input bg-background px-5 py-2.5 text-sm font-medium hover:bg-accent"
              >
                {t.successCta}
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-2xl border border-border bg-card p-6 shadow-lg sm:p-8"
            aria-busy={submitting}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <LFField
                id="lf-name"
                label={t.name}
                required
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                autoComplete="name"
                error={errors.name}
              />
              <LFField
                id="lf-company"
                label={t.company}
                value={form.company}
                onChange={(v) => setForm({ ...form, company: v })}
                autoComplete="organization"
              />
              <LFField
                id="lf-email"
                label={t.email}
                type="email"
                required
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                autoComplete="email"
                inputMode="email"
                error={errors.email}
              />
              <LFField
                id="lf-phone"
                label={t.phone}
                type="tel"
                required
                value={form.phone}
                onChange={(v) => setForm({ ...form, phone: v })}
                autoComplete="tel"
                inputMode="tel"
                placeholder={t.phonePh}
                dirAttr="ltr"
                error={errors.phone}
              />
            </div>

            <label htmlFor="lf-message" className="mt-4 block">
              <span className="text-sm font-medium text-foreground">
                {t.message}{" "}
                <span className="text-gold-text" aria-hidden="true">
                  {t.required}
                </span>
              </span>
              <textarea
                id="lf-message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder={t.messagePh}
                maxLength={1000}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "lf-message-error" : undefined}
                className={`mt-1.5 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 ${
                  errors.message
                    ? "border-destructive focus:border-destructive focus:ring-destructive/30"
                    : "border-input focus:border-gold focus:ring-gold/30"
                }`}
              />
              <p className="mt-1.5 text-xs text-muted-foreground">{t.messageNotice}</p>
              {errors.message && (
                <p
                  id="lf-message-error"
                  role="alert"
                  className="mt-1 text-xs font-medium text-destructive"
                >
                  {errors.message}
                </p>
              )}
            </label>

            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            {sendError && (
              <p role="alert" className="mt-4 text-sm font-medium text-destructive">
                {t.sendError}
              </p>
            )}

            <div className="mt-5">
              <div
                className={`flex items-start gap-3 rounded-md border p-3 ${
                  consentError ? "border-destructive" : "border-input"
                }`}
              >
                <input
                  id="lf-consent"
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    setConsentError(false);
                  }}
                  aria-invalid={consentError}
                  aria-describedby={consentError ? "lf-consent-error" : undefined}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-gold"
                />
                <label htmlFor="lf-consent" className="text-sm leading-relaxed text-foreground">
                  {lang === "he" ? (
                    <>
                      קראתי ואני מאשר/ת את{" "}
                      <Link to="/terms" className="text-gold-text underline underline-offset-2">
                        תנאי השימוש
                      </Link>{" "}
                      ואת{" "}
                      <Link to="/privacy-policy" className="text-gold-text underline underline-offset-2">
                        מדיניות הפרטיות
                      </Link>{" "}
                      של האתר.
                    </>
                  ) : (
                    <>
                      I have read and accept the site&rsquo;s{" "}
                      <Link to="/en/terms" className="text-gold-text underline underline-offset-2">
                        Terms of Use
                      </Link>{" "}
                      and{" "}
                      <Link to="/en/privacy-policy" className="text-gold-text underline underline-offset-2">
                        Privacy Policy
                      </Link>
                      .
                    </>
                  )}
                </label>
              </div>
              {consentError && (
                <p
                  id="lf-consent-error"
                  role="alert"
                  className="mt-1 text-xs font-medium text-destructive"
                >
                  {t.errors.consent}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-gold px-6 py-3.5 font-semibold text-gold-foreground shadow-sm transition hover:brightness-95 disabled:cursor-wait disabled:opacity-80"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  {t.sending}
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4" aria-hidden />
                  {t.submit}
                </>
              )}
            </button>

            <div className="mt-5 flex flex-col items-center gap-2 border-t border-border/60 pt-5 text-center">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener"
                aria-label={t.whatsapp}
                className="inline-flex items-center gap-2 rounded-md border border-gold/40 bg-gold/10 px-4 py-2 text-sm font-semibold text-primary hover:bg-gold/15"
              >
                <MessageCircle className="h-4 w-4 text-gold" aria-hidden />
                {t.whatsapp}
              </a>
              <p className="text-xs text-muted-foreground">{t.privacy}</p>
              <p className="text-xs text-muted-foreground">
                {lang === "he" ? (
                  <>
                    בשליחת הטופס אתם מאשרים כי קראתם את{" "}
                    <Link to="/privacy-policy" className="text-gold-text underline">
                      מדיניות הפרטיות
                    </Link>{" "}
                    ואת{" "}
                    <Link to="/terms" className="text-gold-text underline">
                      תנאי השימוש
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    By submitting this form, you acknowledge that you have read the{" "}
                    <Link to="/en/privacy-policy" className="text-gold-text underline">
                      Privacy Policy
                    </Link>{" "}
                    and{" "}
                    <Link to="/en/terms" className="text-gold-text underline">
                      Terms of Use
                    </Link>
                    .
                  </>
                )}
              </p>
            </div>
            <Send className="hidden" aria-hidden />
          </form>
        )}
      </div>
    </section>
  );
}

function LFField({
  id,
  label,
  value,
  onChange,
  type = "text",
  required,
  autoComplete,
  inputMode,
  placeholder,
  dirAttr,
  error,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "numeric" | "search" | "url" | "none" | "decimal";
  placeholder?: string;
  dirAttr?: "ltr" | "rtl";
  error?: string;
}) {
  return (
    <label htmlFor={id} className="block">
      <span className="text-sm font-medium text-foreground">
        {label}{" "}
        {required ? (
          <span className="text-gold-text" aria-hidden="true">
            *
          </span>
        ) : null}
      </span>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        dir={dirAttr}
        maxLength={200}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-1.5 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 ${
          error
            ? "border-destructive focus:border-destructive focus:ring-destructive/30"
            : "border-input focus:border-gold focus:ring-gold/30"
        }`}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </label>
  );
}
