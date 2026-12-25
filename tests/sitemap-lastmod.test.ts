import { expect, test } from "bun:test";
import { BLOG_POSTS } from "../src/data/blog-posts";
import { BLOG_POSTS_EN } from "../src/data/blog-posts-en";
import { Route } from "../src/routes/sitemap[.]xml";

test("sitemap lastmod uses each article URL's own catalog date and leaves static pages undated", async () => {
  const get = Route.options.server?.handlers?.GET;
  if (typeof get !== "function") throw new Error("Missing sitemap GET handler");
  const response = await get({} as never);
  if (!(response instanceof Response)) throw new Error("Missing sitemap response");
  const xml = await response.text();
  const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)];
  expect(entries).toHaveLength(71);
  for (const entry of entries) {
    const body = entry[1] ?? "";
    const path = body.match(/<loc>https:\/\/nimrodi\.co\.il([^<]*)<\/loc>/)?.[1];
    expect(path).toBeDefined();
    const post = path?.startsWith("/en/blog/")
      ? BLOG_POSTS_EN.find(p => p.slug === path.slice("/en/blog/".length))
      : path?.startsWith("/blog/")
        ? BLOG_POSTS.find(p => p.slug === path.slice("/blog/".length))
        : undefined;
    const dates = [...body.matchAll(/<lastmod>([^<]*)<\/lastmod>/g)];
    if (post) {
      expect(dates).toHaveLength(1);
      expect(dates[0]?.[1]).toBe(post.modifiedDate ?? post.date);
      expect(dates[0]?.[1]).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    } else {
      expect(dates).toHaveLength(0);
    }
  }
});
