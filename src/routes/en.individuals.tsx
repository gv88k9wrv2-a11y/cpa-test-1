import { buildBreadcrumbJsonLd } from "../lib/meta";
import { createFileRoute } from "@tanstack/react-router";
import { GatewayPage } from "../components/gateway-page";
import { INDIVIDUALS_GROUPS_EN } from "../data/nav-content";

const BASE = "https://nimrodi.co.il";
const DESCRIPTION =
  "Israeli tax and reporting services for individuals and self-employed clients, including annual returns, crypto, rental income and relocation. Contact our firm.";

export const Route = createFileRoute("/en/individuals")({
  head: () => ({
    meta: [
      { name: "twitter:title", content: "Tax Services for Individuals | Nimrodi & Co. CPA" },
      { name: "twitter:description", content: DESCRIPTION },
      { property: "og:locale", content: "en_US" },
      { title: "Tax Services for Individuals | Nimrodi & Co. CPA" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Tax Services for Individuals | Nimrodi & Co. CPA" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${BASE}/en/individuals` },
      { property: "og:image", content: `${BASE}/og-image.jpg` },
      { name: "twitter:image", content: `${BASE}/og-image.jpg` },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(buildBreadcrumbJsonLd([{"name": "Home", "url": "https://nimrodi.co.il/en"}, {"name": "Individuals & Self-Employed", "url": "https://nimrodi.co.il/en/individuals"}])) }],
    links: [
      { rel: "canonical", href: `${BASE}/en/individuals` },
      { rel: "alternate", hrefLang: "he-IL", href: `${BASE}/individuals` },
      { rel: "alternate", hrefLang: "en-US", href: `${BASE}/en/individuals` },
    ],
  }),
  component: () => (
    <GatewayPage
      lang="en"
      h1="Individuals & Self-Employed"
      intro="Israeli tax and reporting services for individuals and self-employed clients, including annual returns, capital declarations, crypto, rental income, relocation, voluntary disclosure and employee tax refunds."
      instruction="Choose the topic that best matches your needs to reach the relevant service page."
      groups={INDIVIDUALS_GROUPS_EN.map((group) => group.title === "Assets & Income" ? {
        ...group,
        items: group.items.flatMap((item) => item.hash === "real-estate-tax-israel" && item.label === "Rental Income in Israel" ? [
          item,
          { label: "Israeli Rental Income Tax Guide", to: "/en/blog/israeli-rental-income-tax-reporting" },
        ] : [item]),
      } : group)}
      ctaLabel="Contact Us →"
      ctaTo="/en/contact"
    />
  ),
});
