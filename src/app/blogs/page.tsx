import { Metadata } from "next";
import Link from "next/link";
import { getBlogs } from "@/lib/blogs";
import BlogImage from "@/components/BlogImage";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Insights & Technical Guides | Kovai Fastners Company",
  description:
    "Explore Kovai Fastners technical blog and industry insights. Read about industrial fastener specifications, cold forging technology, preventing thread galling, and quality standards.",
  keywords:
    "Fasteners blog, industrial bolts, cold forging manufacturing, metal screws, thread galling, engineering guides, Coimbatore fasteners, Kovai Fastners updates",
};

interface SearchParams {
  category?: string;
}

interface PageProps {
  searchParams: Promise<SearchParams> | SearchParams;
}

export default async function BlogsPage(props: PageProps) {
  const resolvedParams = await props.searchParams;
  const activeCategory = resolvedParams.category || "";
  
  const allBlogs = await getBlogs();
  
  // Filter blogs to only published ones (utility already filters, but double check status just in case)
  const publishedBlogs = allBlogs.filter((b) => b.status === "published");
  
  // Get all unique categories for filtering
  const categories = ["All", ...Array.from(new Set(publishedBlogs.map((b) => b.category)))];
  
  // Filter by selected category
  const filteredBlogs = activeCategory && activeCategory !== "All"
    ? publishedBlogs.filter(
        (b) => b.category.toLowerCase() === activeCategory.toLowerCase()
      )
    : publishedBlogs;

  // JSON-LD structured data for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Kovai Fastners Company Blog",
    "description": "Insights, technical guides, and announcements regarding industrial fasteners manufacturing, engineering, and metallurgy.",
    "url": `${process.env.NEXT_PUBLIC_APP_URL || "https://kovaifastners.com"}/blogs`,
    "publisher": {
      "@type": "Organization",
      "name": "Kovai Fastners Company",
      "logo": {
        "@type": "ImageObject",
        "url": `${process.env.NEXT_PUBLIC_APP_URL || "https://kovaifastners.com"}/img/logo.jpg`
      }
    },
    "blogPost": filteredBlogs.map((blog) => ({
      "@type": "BlogPosting",
      "headline": blog.title,
      "description": blog.excerpt,
      "datePublished": blog.publishedAt || blog.createdAt,
      "dateModified": blog.updatedAt,
      "author": {
        "@type": "Person",
        "name": blog.author
      },
      "url": `${process.env.NEXT_PUBLIC_APP_URL || "https://kovaifastners.com"}/blogs/${blog.slug}`
    }))
  };

  return (
    <>
      {/* JSON-LD for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Page Header */}
      <div className="container-fluid page-header header mb-5">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center">
              <h1 className="display-3 text-white animated slideInDown">Blogs & Insights</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Main Section */}
      <div className="container-xxl py-5 bg-white">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: "700px" }}>
            <h2 className="mb-3 text-dark fw-bold">Technical Guides & Industry Updates</h2>
            <p className="text-muted">
              Deepen your knowledge of industrial fasteners, manufacturing engineering, 
              metallurgical processes, and standard installation practices.
            </p>
          </div>

          {/* Categories Filter (Minimalist Pills) */}
          {categories.length > 2 && (
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
              {categories.map((cat) => {
                const isSelected = activeCategory === cat || (cat === "All" && !activeCategory);
                const queryParam = cat === "All" ? {} : { category: cat };
                
                return (
                  <Link
                    key={cat}
                    href={{
                      pathname: "/blogs",
                      query: queryParam,
                    }}
                    className={`btn rounded-pill px-4 py-2 transition-all ${
                      isSelected
                        ? "btn-primary shadow-sm"
                        : "btn-outline-secondary"
                    }`}
                    style={{ fontSize: "14px", fontWeight: "500" }}
                  >
                    {cat}
                  </Link>
                );
              })}
            </div>
          )}

          {/* Blogs Grid */}
          <div className="row g-4">
            {filteredBlogs.length > 0 ? (
              filteredBlogs.map((blog) => (
                <div key={blog.id} className="col-lg-4 col-md-6">
                  <article className="card h-100 border-0 shadow-sm overflow-hidden blog-card-custom">
                    {/* Blog Cover Image */}
                    <div className="position-relative overflow-hidden bg-light" style={{ height: "220px" }}>
                      {blog.coverImage ? (
                        <BlogImage
                          src={blog.coverImage}
                          alt={blog.title}
                          className="w-100 h-100 object-fit-cover transition-all"
                          style={{ transition: "transform 0.5s ease" }}
                        />
                      ) : (
                        <div className="w-100 h-100 d-flex flex-column align-items-center justify-content-center text-secondary bg-light-subtle" style={{ minHeight: "220px" }}>
                          <i className="bi bi-journal-text text-muted display-4 mb-2"></i>
                          <span className="text-muted small">Kovai Fasteners</span>
                        </div>
                      )}
                      <div 
                        className="position-absolute top-0 start-0 m-3 px-3 py-1 bg-white text-dark rounded-pill fw-bold text-uppercase shadow-sm"
                        style={{ fontSize: "11px", letterSpacing: "0.05em" }}
                      >
                        {blog.category}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="card-body p-4 d-flex flex-column">
                      <div className="text-muted small mb-2 d-flex align-items-center">
                        <i className="bi bi-calendar3 me-2"></i>
                        {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                      
                      <h3 className="h5 text-dark fw-bold mb-3 line-clamp-2" style={{ lineHeight: "1.4" }}>
                        <Link href={`/blogs/${blog.slug}`} className="text-dark text-decoration-none hover-red-text">
                          {blog.title}
                        </Link>
                      </h3>
                      
                      <p className="card-text text-muted small line-clamp-3 mb-4 flex-grow-1">
                        {blog.excerpt || blog.content.replace(/<[^>]*>/g, "").substring(0, 120) + "..."}
                      </p>

                      <div className="mt-auto border-top pt-3 d-flex justify-content-between align-items-center">
                        <span className="text-muted small">
                          By {blog.author}
                        </span>
                        <Link
                          href={`/blogs/${blog.slug}`}
                          className="text-primary fw-bold text-decoration-none small d-inline-flex align-items-center"
                        >
                          Read More <i className="bi bi-arrow-right ms-2"></i>
                        </Link>
                      </div>
                    </div>
                  </article>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <i className="bi bi-journal-x text-muted display-1"></i>
                <h3 className="mt-3">No articles found</h3>
                <p className="text-muted">No blog posts match your selected filter criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
