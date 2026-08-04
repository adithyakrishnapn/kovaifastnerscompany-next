"use client";

import { useState } from "react";
import Link from "next/link";
import { DbProduct } from "@/lib/products";

interface ProductsClientProps {
  initialProducts: DbProduct[];
}

export default function ProductsClient({ initialProducts }: ProductsClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const displayedProducts = selectedCategory
    ? initialProducts.filter((product) => product.category === selectedCategory)
    : initialProducts;

  const titleText = selectedCategory ? selectedCategory : "All Fasteners";

  return (
    <>
      <div className="container-fluid py-5" style={{ backgroundColor: "white" }}>
        <div className="container">
          {/* Category Filtering Navigation */}
          <div className="row p-4 justify-content-center">
            <div className="col-auto mb-2">
              <button
                className={`btn px-4 ${selectedCategory === null ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => setSelectedCategory(null)}
              >
                All Fasteners
              </button>
            </div>
            <div className="col-auto mb-2">
              <button
                className={`btn px-4 ${selectedCategory === "Special Fasteners" ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => setSelectedCategory("Special Fasteners")}
              >
                Special Fasteners
              </button>
            </div>
            <div className="col-auto mb-2">
              <button
                className={`btn px-4 ${selectedCategory === "Common Fasteners" ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => setSelectedCategory("Common Fasteners")}
              >
                Common Fasteners
              </button>
            </div>
          </div>
          
          <p style={{ textAlign: "center" }} className="mb-5">
            <Link style={{ color: "blue", fontWeight: "bold" }} href="/catalog">
              Click here
            </Link>{" "}
            to view catalog
          </p>

          <div className="tab-content">
            <div id="tab-1" className="tab-pane fade show p-0 active">
              <div className="row g-4">
                <div className="col-12 text-center mb-4">
                  <h2 className="text-dark fw-bold">{titleText}</h2>
                </div>
                
                {displayedProducts.map((product) => (
                  <div key={product.id} className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                    <div className="property-item rounded overflow-hidden shadow-sm" style={{ border: "1px solid #f1f5f9" }}>
                      {/* Product Image */}
                      <div className="position-relative overflow-hidden bg-light" style={{ height: "260px" }}>
                        <Link href={`/contact?name=${encodeURIComponent(product.name)}`}>
                          <img 
                            className="w-100 h-100 object-fit-cover transition-transform" 
                            src={product.imageUrl || "/img/final/1.png"} 
                            alt={product.name} 
                            style={{ transition: "transform 0.4s ease" }}
                          />
                        </Link>
                        <div className="bg-primary rounded text-white position-absolute start-0 top-0 m-4 py-1 px-3" style={{ fontSize: "12px", fontWeight: "600" }}>
                          {product.category}
                        </div>
                      </div>
                      
                      {/* Product Details */}
                      <div className="p-4 pb-0">
                        <h4 className="text-primary mb-3 fw-bold" style={{ fontSize: "1.2rem" }}>{product.name}</h4>
                        <p className="text-muted small mb-3" style={{ minHeight: "40px" }}>{product.description}</p>
                        
                        {/* Specifications Card */}
                        {(product.size || product.length || product.price) && (
                          <div className="p-3 bg-light rounded mb-3" style={{ fontSize: "13px" }}>
                            {product.size && <p className="mb-1 text-dark"><strong>Size:</strong> {product.size}</p>}
                            {product.length && <p className="mb-1 text-dark"><strong>Length:</strong> {product.length}</p>}
                            {product.price && <p className="mb-0 text-dark"><strong>Price:</strong> ₹{product.price}</p>}
                          </div>
                        )}
                        
                        <Link
                          href={`/contact?name=${encodeURIComponent(product.name)}`}
                          className="btn btn-primary mt-2 mb-4 w-100 py-2"
                        >
                          Enquire Now
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
                
                {displayedProducts.length === 0 && (
                  <div className="col-12 text-center py-5">
                    <i className="bi bi-box-seam text-muted display-1"></i>
                    <h3 className="mt-3">No fasteners found</h3>
                    <p className="text-muted">No products have been added under this category yet.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .property-item:hover img {
          transform: scale(1.05);
        }
      `}</style>
    </>
  );
}
