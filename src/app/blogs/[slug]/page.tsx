import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogBySlug } from "@/lib/blogs";
import { adminDb } from "@/lib/firebaseAdminApp";
import { FieldValue } from "firebase-admin/firestore";
import BlogImage from "@/components/BlogImage";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface PageProps {
  params: Promise<{ slug: string }> | { slug: string };
}

// Generate dynamic metadata for search engines
export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const resolvedParams = await props.params;
  const blog = await getBlogBySlug(resolvedParams.slug);

  if (!blog || blog.status !== "published") {
    return {
      title: "Article Not Found | Kovai Fastners Company",
      description: "The requested blog article could not be found.",
    };
  }

  const cleanDescription = blog.excerpt || 
    blog.content.replace(/<[^>]*>/g, "").substring(0, 160);

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://kovaifastners.com";

  return {
    title: `${blog.title} | Kovai Fastners Blog`,
    description: cleanDescription,
    keywords: `${blog.category}, Kovai Fasteners, ${blog.title.split(" ").slice(0, 5).join(", ")}, industrial fasteners`,
    openGraph: {
      title: blog.title,
      description: cleanDescription,
      type: "article",
      url: `${appUrl}/blogs/${blog.slug}`,
      publishedTime: blog.publishedAt || blog.createdAt,
      modifiedTime: blog.updatedAt,
      authors: [blog.author],
      images: blog.coverImage ? [{ url: blog.coverImage, alt: blog.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: cleanDescription,
      images: blog.coverImage ? [blog.coverImage] : undefined,
    },
  };
}

export default async function BlogDetailPage(props: PageProps) {
  const resolvedParams = await props.params;
  const blog = await getBlogBySlug(resolvedParams.slug);

  // If blog doesn't exist or is a draft, return 404
  if (!blog || blog.status !== "published") {
    notFound();
  }

  // Increment views count in Firestore (Server side)
  if (adminDb && blog.id && !blog.id.startsWith("mock-")) {
    try {
      await adminDb.collection("blogs").doc(blog.id).update({
        views: FieldValue.increment(1)
      });
    } catch (err) {
      console.error("Failed to increment blog view count:", err);
    }
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://kovaifastners.com";

  // JSON-LD structured data for article SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blog.title,
    "description": blog.excerpt || blog.content.replace(/<[^>]*>/g, "").substring(0, 160),
    "datePublished": blog.publishedAt || blog.createdAt,
    "dateModified": blog.updatedAt,
    "author": {
      "@type": "Person",
      "name": blog.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "Kovai Fastners Company",
      "logo": {
        "@type": "ImageObject",
        "url": `${appUrl}/img/logo.jpg`
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${appUrl}/blogs/${blog.slug}`
    },
    "image": blog.coverImage || `${appUrl}/img/logo.jpg`
  };

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container-xxl py-5 bg-white">
        <div className="container py-4">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              {/* Back Link */}
              <Link
                href="/blogs"
                className="text-primary fw-medium text-decoration-none d-inline-flex align-items-center mb-4 transition-all hover-back"
              >
                <i className="bi bi-arrow-left me-2"></i> Back to Blogs
              </Link>

              {/* Category & Date */}
              <div className="d-flex align-items-center gap-3 mb-3 text-muted small">
                <span className="badge bg-secondary-subtle text-secondary px-3 py-2 text-uppercase fw-bold" style={{ letterSpacing: "0.05em" }}>
                  {blog.category}
                </span>
                <span>•</span>
                <time dateTime={blog.publishedAt || blog.createdAt}>
                  {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </div>

              {/* Title */}
              <h1 className="display-5 text-dark fw-bold mb-4" style={{ lineHeight: "1.25", fontSize: "2.5rem" }}>
                {blog.title}
              </h1>

              {/* Author Info */}
              <div className="d-flex align-items-center mb-5 pb-4 border-bottom">
                <div className="bg-light-subtle rounded-circle d-flex align-items-center justify-content-center text-primary fw-bold" style={{ width: "45px", height: "45px", border: "1px solid #e2e8f0" }}>
                  <i className="bi bi-person text-secondary fs-4"></i>
                </div>
                <div className="ms-3">
                  <p className="mb-0 fw-bold text-dark text-sm">{blog.author}</p>
                  <p className="mb-0 text-muted small">Technical Contributor</p>
                </div>
              </div>

              {/* Cover Image */}
              {blog.coverImage && (
                <div className="mb-5 rounded-4 overflow-hidden bg-light" style={{ maxHeight: "480px" }}>
                  <BlogImage
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-100 h-100 object-fit-cover"
                    style={{ maxHeight: "480px" }}
                  />
                </div>
              )}

              {/* Article Body */}
              <article 
                className="blog-content text-dark mb-5"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />

              {/* Post Footer / Call to Action */}
              <div className="bg-light rounded-4 p-4 p-md-5 mt-5" style={{ border: "1px solid #e2e8f0" }}>
                <h4 className="fw-bold text-dark mb-3">Looking for High-Quality Fastening Solutions?</h4>
                <p className="text-muted mb-4">
                  Kovai Fastners Company is a leading manufacturer of stainless steel rivets, specialized bolts, 
                  metal screws, and custom fabrication parts. Let us assist you with your industrial requirements.
                </p>
                <Link href="/contact" className="btn btn-primary px-4 py-3 rounded-3">
                  Get in Touch / Request Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
