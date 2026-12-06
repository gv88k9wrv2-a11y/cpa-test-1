import { expect, test } from "bun:test";
import { BLOG_POSTS } from "../src/data/blog-posts";
import { BLOG_POSTS_EN } from "../src/data/blog-posts-en";
import { INDIVIDUALS_GROUPS_EN, INDIVIDUALS_GROUPS_HE } from "../src/data/nav-content";
import {
  RENTAL_INCOME_EXEMPTION_TABLES,
  RENTAL_INCOME_EXEMPTION_THRESHOLDS,
  RENTAL_INCOME_FAQS,
  RENTAL_INCOME_OFFICIAL_SOURCES,
} from "../src/data/rental-income-tax";

const EXPECTED_THRESHOLDS = [
  4680, 4790, 4910, 4980, 5080, 5075, 5029, 5014, 5029,
  5089, 5105, 5074, 5196, 5471, 5654, 5654, 5654,
] as const;

const he = BLOG_POSTS.find((post) => post.slug === "rental-income-taxation-israel");
const en = BLOG_POSTS_EN.find((post) => post.slug === "israeli-rental-income-tax-reporting");

test("the shared rental exemption source contains exactly the 17 approved years and values", () => {
  expect(RENTAL_INCOME_EXEMPTION_THRESHOLDS).toHaveLength(17);
  expect(RENTAL_INCOME_EXEMPTION_THRESHOLDS.map((row) => row.year)).toEqual(
    Array.from({ length: 17 }, (_, index) => 2010 + index),
  );
  expect(RENTAL_INCOME_EXEMPTION_THRESHOLDS.map((row) => row.monthlyExemption)).toEqual(EXPECTED_THRESHOLDS);
});

test("2015–2021 use the revised thresholds and 2023–2026 use the approved amounts", () => {
  const byYear = new Map(RENTAL_INCOME_EXEMPTION_THRESHOLDS.map((row) => [row.year, row.monthlyExemption]));
  expect([2015, 2016, 2017, 2018, 2019, 2020, 2021].map((year) => byYear.get(year))).toEqual([
    5075, 5029, 5014, 5029, 5089, 5105, 5074,
  ]);
  expect(byYear.get(2023)).toBe(5471);
  expect([2024, 2025, 2026].map((year) => byYear.get(year))).toEqual([5654, 5654, 5654]);
});

test("HE and EN tables derive identical values from the shared source with locale formatting", () => {
  for (const [index, row] of RENTAL_INCOME_EXEMPTION_THRESHOLDS.entries()) {
    const amount = row.monthlyExemption.toLocaleString("en-US");
    expect(RENTAL_INCOME_EXEMPTION_TABLES.he.rows[index]).toEqual([String(row.year), `${amount} ₪`]);
    expect(RENTAL_INCOME_EXEMPTION_TABLES.en.rows[index]).toEqual([String(row.year), `NIS ${amount}`]);
  }
  expect(RENTAL_INCOME_EXEMPTION_TABLES.he.dir).toBe("rtl");
  expect(RENTAL_INCOME_EXEMPTION_TABLES.en.dir).toBe("ltr");
  expect(RENTAL_INCOME_EXEMPTION_TABLES.he.numericColumns).toEqual([0, 1]);
  expect(RENTAL_INCOME_EXEMPTION_TABLES.en.numericColumns).toEqual([0, 1]);
});

test("each rental article uses exactly the same four visible and schema FAQ entries", () => {
  expect(he?.faqs).toEqual([...RENTAL_INCOME_FAQS.he]);
  expect(en?.faqs).toEqual([...RENTAL_INCOME_FAQS.en]);
  expect(he?.faqs).toHaveLength(4);
  expect(en?.faqs).toHaveLength(4);
  expect(he?.sections.filter((section) => section.faqs)).toHaveLength(1);
  expect(en?.sections.filter((section) => section.faqs)).toHaveLength(1);
});

test("the historical table is immediately after the exemption section in both articles", () => {
  expect(he?.sections[1]?.h).toBe("מסלול א׳ – פטור על שכר דירה נמוך");
  expect(he?.sections[2]?.table).toBe(RENTAL_INCOME_EXEMPTION_TABLES.he);
  expect(he?.sections[3]?.h).toBe("מסלול ב׳ – מס מחזור מופחת של 10%");
  expect(en?.sections[1]?.h).toBe("The exemption framework");
  expect(en?.sections[2]?.table).toBe(RENTAL_INCOME_EXEMPTION_TABLES.en);
  expect(en?.sections[3]?.h).toBe("The reduced-rate route");
});

test("obsolete partial-exemption and automatic separate-ownership claims are removed", () => {
  const heText = he?.sections.flatMap((section) => section.p).join(" ") ?? "";
  expect(heText).not.toContain('כאשר שכר הדירה בפועל גבוה מהתקרה אך לא בהרבה');
  expect(heText).not.toContain("התקרה לפטור מחושבת לכל בעל דירה בנפרד");
  expect(heText).toContain("סכום החריגה מעל התקרה מופחת מתקרת הפטור");
  expect(heText).toContain("אין להניח שכל בעלים זכאי אוטומטית לתקרת פטור עצמאית");
  expect(en?.sections.flatMap((section) => section.p).join(" ")).toContain(
    "Shared ownership does not automatically entitle each owner to a separate full exemption ceiling.",
  );
});

test("repairs, capital improvements and the only-home exception remain distinct", () => {
  const heText = he?.sections.flatMap((section) => section.p).join(" ") ?? "";
  const enText = en?.sections.flatMap((section) => section.p).join(" ") ?? "";
  expect(heText).toContain("יש להבחין בין הוצאה שוטפת להוצאה הונית");
  expect(heText).toContain("סעיף 122(ו)");
  expect(heText).toContain("90,000 ₪");
  expect(enText).toContain("Capital improvements and substantial enhancements must be distinguished");
  expect(enText).toContain("Section 122(f)");
  expect(enText).toContain("NIS 90,000 annually");
});

test("both articles expose the four supplied authority links and both Knesset reports", () => {
  const historicalThresholdsUrl =
    "https://fs.knesset.gov.il/globaldocs/MMM/ecbdd856-8283-e511-80d6-00155d0204d4/2_ecbdd856-8283-e511-80d6-00155d0204d4_11_10093.pdf";
  for (const locale of ["he", "en"] as const) {
    const links = RENTAL_INCOME_OFFICIAL_SOURCES[locale].links;
    expect(links).toHaveLength(6);
    expect(links.filter((link) => link.href.startsWith("https://www.gov.il/"))).toHaveLength(4);
    expect(links.filter((link) => link.href.startsWith("https://fs.knesset.gov.il/"))).toHaveLength(2);
    expect(links.filter((link) => link.href === historicalThresholdsUrl)).toHaveLength(1);
    expect(new Set(links.map((link) => link.href)).size).toBe(links.length);
  }
  expect(he?.officialSources).toBe(RENTAL_INCOME_OFFICIAL_SOURCES.he);
  expect(en?.officialSources).toBe(RENTAL_INCOME_OFFICIAL_SOURCES.en);
});

test("the existing rental service links remain in the shared Individuals groups", () => {
  expect(INDIVIDUALS_GROUPS_HE.flatMap((group) => group.items)).toContainEqual({
    label: "הכנסות משכר דירה בישראל",
    to: "/tax-consulting",
    hash: "real-estate-tax-israel",
  });
  expect(INDIVIDUALS_GROUPS_EN.flatMap((group) => group.items)).toContainEqual({
    label: "Rental Income in Israel",
    to: "/en/tax-consulting",
    hash: "real-estate-tax-israel",
  });
});

test("rental article metadata, URLs and original publication dates are unchanged", () => {
  expect(he?.title).toBe("מיסוי הכנסות משכר דירה בישראל – שלושת המסלולים ואיך בוחרים");
  expect(he?.date).toBe("2026-01-18");
  expect(he?.modifiedDate).toBeUndefined();
  expect(en?.title).toBe("Israeli Rental Income Tax: Choosing a Reporting Route");
  expect(en?.date).toBe("2026-08-14");
  expect(en?.modifiedDate).toBeUndefined();
  expect(he?.translationKey).toBe("rental-income-israel");
  expect(en?.translationKey).toBe("rental-income-israel");
});
