import type { MetadataRoute } from "next";
import { getBlogs } from "@/lib/blogs";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const staticRoutes = [
  { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
  { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${SITE_URL}/products`, changeFrequency: "weekly", priority: 0.8 },
  { url: `${SITE_URL}/gallery`, changeFrequency: "weekly", priority: 0.7 },
  { url: `${SITE_URL}/blogs`, changeFrequency: "daily", priority: 0.8 },
  { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.7 },
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = await getBlogs();
  const blogRoutes: MetadataRoute.Sitemap = blogs
    .filter((blog) => blog.status === "published" && blog.slug)
    .map((blog) => ({
      url: `${SITE_URL}/blogs/${blog.slug}`,
      lastModified: blog.updatedAt || blog.publishedAt || blog.createdAt,
      changeFrequency: "weekly",
      priority: 0.6,
    }));

  return [...staticRoutes, ...blogRoutes];
}