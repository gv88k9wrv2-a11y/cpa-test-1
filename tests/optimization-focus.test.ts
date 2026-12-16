import { describe, expect, test } from "bun:test";
import { BLOG_POSTS } from "../src/data/blog-posts";
import { BLOG_POSTS_EN } from "../src/data/blog-posts-en";
import { ARTICLE_CTA_PLACEMENTS } from "../src/components/focused-conversion-cta";

function articleText(slug: string, english = false) {
  const post = english
    ? BLOG_POSTS_EN.find((item) => item.slug === slug)
    : BLOG_POSTS.find((item) => item.slug === slug);
  if (!post) throw new Error(`Missing article: ${slug}`);
  return post.sections.flatMap((section) => section.p).join("\n");
}

describe("approved local-search and conversion optimization", () => {
  test("relevant Hebrew articles link to the Hebrew Fractional CFO page", () => {
    for (const slug of ["self-employed-vs-company-israel", "startup-taxation-overview"]) {
      expect(articleText(slug)).toContain("](/fractional-cfo)");
    }
  });

  test("relevant English articles link to the English Fractional CFO page", () => {
    for (const slug of ["startup-accounting-tax-israel", "preferred-technological-enterprise"]) {
      expect(articleText(slug, true)).toContain("](/en/fractional-cfo)");
    }
  });

  test("in-body conversion prompts are limited to the approved anchor articles", () => {
    expect(Object.keys(ARTICLE_CTA_PLACEMENTS.he)).toEqual([
      "relocation-tax-residency-israel",
      "self-employed-vs-company-israel",
      "preferred-technological-enterprise",
    ]);
    expect(Object.keys(ARTICLE_CTA_PLACEMENTS.en)).toEqual(["relocation-tax-residency", "preferred-technological-enterprise"]);
  });
});
