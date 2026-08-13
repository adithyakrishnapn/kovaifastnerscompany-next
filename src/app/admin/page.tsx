"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [stats, setStats] = useState({
    websiteViews: 0,
    blogReads: 0,
    enquiriesCount: 0,
  });
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/admin/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;
      try {
        const token = await user.getIdToken();
        const res = await fetch("/api/admin/stats", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        } else {
          try {
            const errData = await res.json();
            console.error("Failed to load admin stats. Server response:", errData);
          } catch (_) {
            console.error("Failed to load admin stats. Status:", res.status);
          }
        }
      } catch (err) {
        console.error("Failed to load admin stats:", err);
      } finally {
        setStatsLoading(false);
      }
    };

    if (user) {
      fetchStats();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="container-fluid bg-white p-0">
        <div className="container mt-5">
          <div className="text-center">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="container-fluid bg-white p-0 min-vh-100 pb-5">
      <nav className="navbar navbar-expand-lg bg-dark navbar-dark py-3 px-4 shadow-sm mb-5">
        <Link href="/admin" className="navbar-brand fw-bold">
          Admin Panel
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="navbar-nav ms-auto">
            <span className="nav-text text-white me-3 align-self-center">{user.email}</span>
            <Link href="/admin/logout" className="nav-link text-white">
              Logout
            </Link>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h1 className="mb-5 fw-bold text-dark">Admin Dashboard</h1>

            {/* Marketing Stats Section */}
            <div className="row g-4 mb-5">
              <div className="col-md-4">
                <div className="card shadow-sm border-0 bg-primary text-white p-4 h-100">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <p className="mb-1 text-white-50 text-uppercase fw-semibold" style={{ fontSize: "11px", letterSpacing: "0.05em" }}>Website Views</p>
                      <h2 className="mb-0 fw-bold display-6">{statsLoading ? "..." : stats.websiteViews}</h2>
                    </div>
                    <i className="bi bi-eye text-white-50" style={{ fontSize: "2rem" }}></i>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow-sm border-0 bg-success text-white p-4 h-100">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <p className="mb-1 text-white-50 text-uppercase fw-semibold" style={{ fontSize: "11px", letterSpacing: "0.05em" }}>Blog Reads</p>
                      <h2 className="mb-0 fw-bold display-6">{statsLoading ? "..." : stats.blogReads}</h2>
                    </div>
                    <i className="bi bi-book-half text-white-50" style={{ fontSize: "2rem" }}></i>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow-sm border-0 bg-warning text-dark p-4 h-100">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <p className="mb-1 text-dark-50 text-uppercase fw-semibold" style={{ fontSize: "11px", letterSpacing: "0.05em", opacity: 0.8 }}>Customer Enquiries</p>
                      <h2 className="mb-0 fw-bold display-6">{statsLoading ? "..." : stats.enquiriesCount}</h2>
                    </div>
                    <i className="bi bi-envelope-open text-dark-50" style={{ fontSize: "2rem", opacity: 0.6 }}></i>
                  </div>
                </div>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-md-3">
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body p-4 d-flex flex-column justify-content-between">
                    <div>
                      <h5 className="card-title fw-bold text-dark mb-3">
                        <i className="bi bi-box-seam me-2 text-primary"></i>Products
                      </h5>
                      <p className="card-text text-muted small mb-4">Manage your product listings</p>
                    </div>
                    <Link
                      href="/admin/products"
                      className="btn btn-primary w-100"
                    >
                      Manage Products
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body p-4 d-flex flex-column justify-content-between">
                    <div>
                      <h5 className="card-title fw-bold text-dark mb-3">
                        <i className="bi bi-envelope-open me-2 text-primary"></i>Enquiries
                      </h5>
                      <p className="card-text text-muted small mb-4">View customer enquiries</p>
                    </div>
                    <Link
                      href="/admin/enquiries"
                      className="btn btn-primary w-100"
                    >
                      View Enquiries
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body p-4 d-flex flex-column justify-content-between">
                    <div>
                      <h5 className="card-title fw-bold text-dark mb-3">
                        <i className="bi bi-image me-2 text-primary"></i>Gallery
                      </h5>
                      <p className="card-text text-muted small mb-4">Manage gallery images</p>
                    </div>
                    <Link
                      href="/admin/gallery"
                      className="btn btn-primary w-100"
                    >
                      Manage Gallery
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body p-4 d-flex flex-column justify-content-between">
                    <div>
                      <h5 className="card-title fw-bold text-dark mb-3">
                        <i className="bi bi-journal-text me-2 text-primary"></i>Blogs
                      </h5>
                      <p className="card-text text-muted small mb-4">Manage your blog articles</p>
                    </div>
                    <Link
                      href="/admin/blogs"
                      className="btn btn-primary w-100"
                    >
                      Manage Blogs
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Seeding & Utility Actions */}
            <div className="row mt-5">
              <div className="col-12">
                <div className="card border-0 shadow-sm bg-light-subtle" style={{ border: "1px dashed #cbd5e1" }}>
                  <div className="card-body p-4 d-flex justify-content-between align-items-center flex-wrap gap-3">
                    <div>
                      <h5 className="mb-1 fw-bold text-dark">Database Seeding</h5>
                      <p className="text-muted small mb-0">
                        Populate your Firestore database with the default products, gallery photos, and sample blogs if they are empty.
                      </p>
                    </div>
                    <button
                      onClick={async () => {
                        try {
                          // Get user session ID token
                          const token = await user.getIdToken();
                          
                          // Check if data already exists in the database
                          const checkRes = await fetch("/api/seed", {
                            headers: {
                              "Authorization": `Bearer ${token}`
                            }
                          });
                          const checkData = await checkRes.json();
                          
                          let shouldSeed = false;
                          let force = false;
                          
                          if (checkData.exists) {
                            if (confirm("It looks like products, gallery items, or blogs already exist in your database. Seeding again will delete current documents and recreate them to prevent duplicate entries.\n\nAre you sure you want to seed it again?")) {
                              shouldSeed = true;
                              force = true;
                            }
                          } else {
                            if (confirm("Seed Firestore database with default products, gallery images, and blogs?")) {
                              shouldSeed = true;
                              force = false;
                            }
                          }
                          
                          if (shouldSeed) {
                            const res = await fetch("/api/seed", {
                              method: "POST",
                              headers: {
                                "Content-Type": "application/json",
                                "Authorization": `Bearer ${token}`
                              },
                              body: JSON.stringify({ force }),
                            });
                            const data = await res.json();
                            if (res.ok) {
                              alert(`Seeding completed successfully!\nAdded:\n- ${data.seededProductsCount} Products\n- ${data.seededGalleryCount} Gallery images\n- ${data.seededBlogsCount} Blog posts`);
                            } else {
                              alert(`Error seeding database: ${data.error}`);
                            }
                          }
                        } catch (err) {
                          alert("Failed to connect to seed API.");
                        }
                      }}
                      className="btn btn-outline-primary"
                    >
                      <i className="bi bi-database-fill-gear me-2"></i>Seed Default Data
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
