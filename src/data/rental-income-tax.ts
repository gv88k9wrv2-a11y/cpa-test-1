export const RENTAL_INCOME_EXEMPTION_THRESHOLDS = [
  { year: 2010, monthlyExemption: 4680 },
  { year: 2011, monthlyExemption: 4790 },
  { year: 2012, monthlyExemption: 4910 },
  { year: 2013, monthlyExemption: 4980 },
  { year: 2014, monthlyExemption: 5080 },
  { year: 2015, monthlyExemption: 5075 },
  { year: 2016, monthlyExemption: 5029 },
  { year: 2017, monthlyExemption: 5014 },
  { year: 2018, monthlyExemption: 5029 },
  { year: 2019, monthlyExemption: 5089 },
  { year: 2020, monthlyExemption: 5105 },
  { year: 2021, monthlyExemption: 5074 },
  { year: 2022, monthlyExemption: 5196 },
  { year: 2023, monthlyExemption: 5471 },
  { year: 2024, monthlyExemption: 5654 },
  { year: 2025, monthlyExemption: 5654 },
  { year: 2026, monthlyExemption: 5654 },
] as const;

const formatAmount = (amount: number) => amount.toLocaleString("en-US");

export const RENTAL_INCOME_EXEMPTION_TABLES = {
  he: {
    headers: ["שנת מס", "תקרת פטור חודשית"],
    rows: RENTAL_INCOME_EXEMPTION_THRESHOLDS.map(({ year, monthlyExemption }) => [
      String(year),
      `${formatAmount(monthlyExemption)} ₪`,
    ]),
    dir: "rtl" as const,
    numericColumns: [0, 1],
  },
  en: {
    headers: ["Tax Year", "Monthly Exemption Ceiling"],
    rows: RENTAL_INCOME_EXEMPTION_THRESHOLDS.map(({ year, monthlyExemption }) => [
      String(year),
      `NIS ${formatAmount(monthlyExemption)}`,
    ]),
    dir: "ltr" as const,
    numericColumns: [0, 1],
  },
};

export const RENTAL_INCOME_FAQS = {
  he: [
    {
      q: "איך מחושב הפטור החלקי על הכנסות משכר דירה?",
      a: "כאשר ההכנסה החודשית הכוללת עולה על תקרת הפטור אך אינה עולה על כפל התקרה, סכום החריגה מעל התקרה מפחית את סכום הפטור. ההכנסה החייבת היא ההפרש בין ההכנסה בפועל לבין הפטור המתואם, ולא רק הסכום העולה על התקרה המקורית. החישוב נעשה לפי התקרה התקפה בשנת המס.",
    },
    {
      q: "האם בני זוג או בעלים משותפים זכאים לתקרות פטור נפרדות?",
      a: "לא בהכרח. לצורך חישוב הפטור יש להביא בחשבון את הוראות החוק לגבי התא המשפחתי, לרבות הכנסות בן הזוג המתגורר עם המשכיר וילדים שטרם מלאו להם 18 שנים. בבעלות משותפת יש לבחון גם את שיעורי הבעלות וייחוס ההכנסה. אין להניח שכל בעלים זכאי אוטומטית לתקרה עצמאית.",
    },
    {
      q: "האם אפשר לנכות הוצאות שיפוץ בדירה מושכרת?",
      a: "במסלול הרגיל ניתן לבחון ניכוי של תיקונים ותחזוקה שוטפת שהוצאו בייצור ההכנסה, בכפוף לדין. לעומת זאת, שיפורים והשבחות מהותיים עשויים להיחשב הוצאה הונית ולא הוצאה שוטפת. יש לבחון את מהות העבודה, התיעוד והשלכות הפחת ומס השבח.",
    },
    {
      q: "האם במסלול 10% ניתן להפחית דמי שכירות שמשלמים עבור דירה אחרת?",
      a: "בתנאים מסוימים, כן. סעיף 122(ו) לפקודת מס הכנסה מאפשר ליחיד המשכיר את דירתו היחידה להפחית דמי שכירות מוטבים ששילם עבור דירת מגורים אחרת בישראל, בכפוף לתנאי החוק ולתקרה שנתית של 90,000 ₪ או לגובה ההכנסה הרלוונטית משכר דירה, לפי הנמוך. ההסדר עשוי לחול גם במצבים מסוימים של תשלום לבית אבות או לבית חולים גריאטרי.",
    },
  ],
  en: [
    {
      q: "How is the partial exemption for Israeli residential rental income calculated?",
      a: "When total monthly rental income exceeds the applicable exemption ceiling but does not exceed twice that ceiling, the amount exceeding the ceiling reduces the available exemption. The taxable amount is calculated using the adjusted exemption rather than simply taxing the excess above the original ceiling. The applicable tax-year threshold must be verified.",
    },
    {
      q: "Do spouses or co-owners receive separate rental-income exemption ceilings?",
      a: "Not automatically. The statutory rules may require rental income received by spouses living together and their minor children to be considered together. Shared ownership also requires a review of ownership interests and income attribution.",
    },
    {
      q: "Are renovation expenses deductible against rental income?",
      a: "Under the regular tax route, qualifying current repairs and maintenance may be deductible, subject to the applicable rules. Capital improvements and substantial enhancements require separate treatment. Depreciation and potential capital-gains implications should also be considered.",
    },
    {
      q: "Can rent paid for another home be deducted under the 10% rental-tax route?",
      a: "In certain circumstances, yes. Section 122(f) allows qualifying individuals renting out their only residential property to deduct eligible rent paid for another home in Israel, subject to statutory conditions and a limit of NIS 90,000 annually or the relevant rental income, whichever is lower. Certain qualifying nursing-home or geriatric-hospital payments may also be covered.",
    },
  ],
} as const;

const KNESSET_HISTORICAL_REPORT =
  "https://fs.knesset.gov.il/globaldocs/MMM/787f33ac-56d6-ee11-8162-005056aa4246/2_787f33ac-56d6-ee11-8162-005056aa4246_11_20517.pdf";

const KNESSET_HISTORICAL_THRESHOLDS_REPORT =
  "https://fs.knesset.gov.il/globaldocs/MMM/ecbdd856-8283-e511-80d6-00155d0204d4/2_ecbdd856-8283-e511-80d6-00155d0204d4_11_10093.pdf";

export const RENTAL_INCOME_OFFICIAL_SOURCES = {
  he: {
    title: "מקורות רשמיים למיסוי הכנסות משכר דירה",
    links: [
      {
        label: "רשות המסים – מדריך מסלולי המיסוי על הכנסות מהשכרת דירת מגורים",
        href: "https://www.gov.il/he/pages/detail-tracks-payment-tax-relief-rental-apartments",
      },
      {
        label: "רשות המסים – תיקון תקרות הפטור לשנים 2015–2021",
        href: "https://www.gov.il/he/pages/pa-091221",
      },
      {
        label: "רשות המסים – פתיחת תיק ודיווח על הכנסה מהשכרת נכסים",
        href: "https://www.gov.il/he/service/request-open-employee",
      },
      {
        label: "רשות המסים – הקפאת עדכוני סכומים בחוקי המס לשנים 2025–2027",
        href: "https://www.gov.il/he/pages/sa161224-4",
      },
      {
        label: "הכנסת, מרכז המחקר והמידע – מיסוי הכנסות משכר דירה והחלת חובת דיווח",
        href: KNESSET_HISTORICAL_REPORT,
      },
      {
        label:
          "הכנסת, מרכז המחקר והמידע – נתונים על תשלומי מס לרשות המסים בגין השכרת דירות במסלול 10% (2015)",
        href: KNESSET_HISTORICAL_THRESHOLDS_REPORT,
      },
    ],
  },
  en: {
    title: "Official Sources for Israeli Rental Income Tax",
    links: [
      {
        label: "Israel Tax Authority – Residential Rental Income Tax Guide",
        href: "https://www.gov.il/en/pages/detail-tracks-payment-tax-relief-rental-apartments",
      },
      {
        label: "Israel Tax Authority – Revised Exemption Thresholds for 2015–2021",
        href: "https://www.gov.il/he/pages/pa-091221",
      },
      {
        label: "Israel Tax Authority – Rental Income Reporting",
        href: "https://www.gov.il/he/service/request-open-employee",
      },
      {
        label: "Israel Tax Authority – Tax Threshold Freeze for 2025–2027",
        href: "https://www.gov.il/he/pages/sa161224-4",
      },
      {
        label: "Knesset Research and Information Center – Rental Income Taxation and Reporting",
        href: KNESSET_HISTORICAL_REPORT,
      },
      {
        label:
          "Knesset Research and Information Center – Data on Tax Payments for Apartment Rentals Under the 10% Track (2015)",
        href: KNESSET_HISTORICAL_THRESHOLDS_REPORT,
      },
    ],
  },
};
