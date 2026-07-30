import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/constants/site";
import { CATEGORIES } from "@/constants/categories";
import { getAllProducts } from "@/services/product-service";
import { getAllPosts } from "@/services/blog-service";

const STATIC_ROUTES = [
  "",
  "/shop",
  "/about",
  "/contact",
  "/faq",
  "/privacy-policy",
  "/terms",
  "/shipping-policy",
  "/returns",
  "/blog",
  "/track-order",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.7,
  }));

  const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.flatMap((category) => [
    {
      url: `${SITE_CONFIG.url}/categories/${category.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...category.subcategories.map((sub) => ({
      url: `${SITE_CONFIG.url}/categories/${category.slug}/${sub.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ]);

  const productEntries: MetadataRoute.Sitemap = getAllProducts().map((product) => ({
    url: `${SITE_CONFIG.url}/products/${product.slug}`,
    lastModified: product.createdAt,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const blogEntries: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE_CONFIG.url}/blog/${post.slug}`,
    lastModified: post.publishedAt,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticEntries, ...categoryEntries, ...productEntries, ...blogEntries];
}
