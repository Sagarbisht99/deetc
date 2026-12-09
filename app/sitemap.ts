import type { MetadataRoute } from "next";
import { getCategories } from "../lib/catalog";
import { getPosts } from "../lib/posts";
import { SITE_URL } from "../lib/site";

const BASE = SITE_URL;
const TODAY = new Date("2026-12-09");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, posts] = await Promise.all([getCategories(), getPosts()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    "/",
    "/about",
    "/products",
    "/contact",
    "/blog",
    "/sitemap",
    "/privacy",
    "/terms",
    "/credits",
  ].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: TODAY,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${BASE}/products/${category.slug}`,
    lastModified: TODAY,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = categories.flatMap((category) =>
    category.products.map((product) => ({
      url: `${BASE}/products/${category.slug}/${product.slug}`,
      lastModified: TODAY,
      changeFrequency: "monthly",
      priority: 0.6,
    })),
  );

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    lastModified: new Date(post.date.replace(/(\d+)\/(\d+)\/(\d+)/, "20$3-$1-$2")),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...blogRoutes];
}
