import { Metadata } from "next";
import { getGalleryItems } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery | Kovai Fastners Company - Our Products & Manufacturing",
  description:
    "View the Kovai Fastners Company gallery showcasing our high-quality industrial fasteners, manufacturing processes, and infrastructure. Explore images of stainless steel rivets, metal screws, bolts, and more.",
  keywords:
    "Kovai Fasteners gallery, industrial fasteners images, manufacturing facility, stainless steel rivets, metal screws, nuts and bolts, Coimbatore, Tamil Nadu, factory tour, fasteners production",
};

export default async function Gallery() {
  const galleryItems = await getGalleryItems();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "name": "Kovai Fastners Company Gallery",
    "description": "Photos of our manufacturing facility, machinery, and finished industrial fasteners.",
    "url": `${process.env.NEXT_PUBLIC_APP_URL || "https://kovaifastners.com"}/gallery`,
    "image": galleryItems.map((item) => item.imageUrl),
  };

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Page Header */}
      <div className="container-fluid page-header header mb-5">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center">
              <h1 className="display-3 text-white animated slideInDown">Photo Gallery</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="container-xxl py-5 bg-white">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: "600px" }}>
            <h2 className="text-dark fw-bold mb-3">Our Operations & Infrastructure</h2>
            <p className="text-muted">
              Get an inside look at our cold headers, thread rollers, quality testing division, 
              and premium finished industrial fasteners.
            </p>
          </div>

          <div className="row g-4">
            {galleryItems.map((item, index) => (
              <div key={item.id} className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay={`${0.1 * (index % 3)}s`}>
                <div className="card border-0 shadow-sm rounded-3 overflow-hidden h-100 group" style={{ border: "1px solid #f1f5f9" }}>
                  {/* Photo Container */}
                  <div className="position-relative overflow-hidden bg-light" style={{ height: "280px" }}>
                    <img 
                      src={item.imageUrl} 
                      alt={item.caption} 
                      className="w-100 h-100 object-fit-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  {/* Caption */}
                  <div className="card-body p-3 bg-white text-center">
                    <p className="mb-0 fw-bold text-dark small" style={{ letterSpacing: "-0.01em" }}>
                      {item.caption}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {galleryItems.length === 0 && (
            <div className="text-center py-5">
              <i className="bi bi-images text-muted display-1"></i>
              <h3 className="mt-3">No images uploaded</h3>
              <p className="text-muted">You can upload images through the Admin Panel to show them here.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
