import { describe, expect, it } from "bun:test";
import { ARTICLE_CTA_PLACEMENTS, PTE_CONTENT } from "../src/components/focused-conversion-cta";
import { PTE_TOPIC_COPY } from "../src/components/lead-form";

describe("PTE CTA + attribution", () => {
  it("places the PTE CTA after the eligibility-tests section in both languages", () => {
    expect(ARTICLE_CTA_PLACEMENTS.he["preferred-technological-enterprise"]).toEqual({ afterSection: 4, topic: "pte" });
    expect(ARTICLE_CTA_PLACEMENTS.en["preferred-technological-enterprise"]).toEqual({ afterSection: 4, topic: "pte" });
  });
  it("keeps relocation and company placements unchanged", () => {
    expect(ARTICLE_CTA_PLACEMENTS.he["relocation-tax-residency-israel"]).toEqual({ afterSection: 2, topic: "relocation" });
    expect(ARTICLE_CTA_PLACEMENTS.he["self-employed-vs-company-israel"]).toEqual({ afterSection: 3, topic: "company" });
    expect(ARTICLE_CTA_PLACEMENTS.en["relocation-tax-residency"]).toEqual({ afterSection: 2, topic: "relocation" });
  });
  it("uses the approved buttons and WhatsApp messages", () => {
    expect(PTE_CONTENT.he.ctaButtonLabel).toBe("לפנייה בנושא מפעל טכנולוגי מועדף");
    expect(PTE_CONTENT.en.ctaButtonLabel).toBe("Inquire About a PTE Eligibility Review");
    expect(PTE_CONTENT.he.whatsappMessage).toBe("שלום, אני מעוניין בשיחת היכרות בנושא מפעל טכנולוגי מועדף (PTE).");
    expect(PTE_CONTENT.en.whatsappMessage).toBe("Hello, I would like to inquire about a Preferred Technological Enterprise (PTE) eligibility review.");
  });
  it("uses the approved PTE email subjects and topic lines", () => {
    expect(PTE_TOPIC_COPY.he.subject).toBe("פנייה חדשה מהאתר | מפעל טכנולוגי מועדף (PTE)");
    expect(PTE_TOPIC_COPY.en.subject).toBe("New Website Inquiry | Preferred Technological Enterprise (PTE)");
    expect(`${PTE_TOPIC_COPY.he.label}: ${PTE_TOPIC_COPY.he.value}`).toBe("נושא הפנייה: מפעל טכנולוגי מועדף (PTE)");
    expect(`${PTE_TOPIC_COPY.en.label}: ${PTE_TOPIC_COPY.en.value}`).toBe("Inquiry Topic: Preferred Technological Enterprise (PTE)");
  });
});
