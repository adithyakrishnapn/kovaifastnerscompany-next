"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  orderBy,
} from "firebase/firestore";
import Link from "next/link";

interface GalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
  createdAt: string;
}

export default function AdminGallery() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [items, setItems] = useState<GalleryItem[]>([]);
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const fetchGallery = async () => {
    try {
      const q = query(collection(db, "gallery"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const galleryData: GalleryItem[] = [];
      querySnapshot.forEach((doc) => {
        galleryData.push({
          id: doc.id,
          ...doc.data(),
        } as GalleryItem);
      });
      setItems(galleryData);
    } catch (error) {
      console.error("Error fetching gallery:", error);
    }
  };

  useEffect(() => {
    if (!loading && !user) {
      router.push("/admin/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      fetchGallery();
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl || !caption) {
      alert("Please provide both image URL and caption.");
      return;
    }
    setIsLoading(true);

    try {
      await addDoc(collection(db, "gallery"), {
        imageUrl,
        caption,
        createdAt: new Date().toISOString(),
      });
      setImageUrl("");
      setCaption("");
      fetchGallery();
    } catch (error) {
      console.error("Error adding gallery item:", error);
      alert("Failed to add image. Please check credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this gallery image?")) {
      try {
        await deleteDoc(doc(db, "gallery", id));
        fetchGallery();
      } catch (error) {
        console.error("Error deleting item:", error);
      }
    }
  };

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
      <nav className="navbar navbar-expand-lg bg-dark navbar-dark py-3 px-4 shadow-sm mb-4">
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

      <div className="container mt-5">
        <div className="row">
          <div className="col-md-12">
            <Link href="/admin" className="btn btn-secondary mb-3 btn-sm">
              ← Back to Dashboard
            </Link>
            <h1 className="mb-4">Manage Gallery</h1>

            <div className="row g-4">
              {/* Form Section */}
              <div className="col-md-5">
                <div className="card shadow-sm border-0">
                  <div className="card-body p-4">
                    <h5 className="card-title fw-bold mb-4">Add New Gallery Image</h5>
                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label htmlFor="imageUrl" className="form-label fw-bold">
                          Image URL
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="imageUrl"
                          placeholder="e.g. /img/gallery/pic1.jpg or external url"
                          value={imageUrl}
                          onChange={(e) => setImageUrl(e.target.value)}
                          required
                          disabled={isLoading}
                        />
                        <small className="form-text text-muted">
                          Ensure the image is in the public folder or use a hosted URL.
                        </small>
                      </div>

                      <div className="mb-3">
                        <label htmlFor="caption" className="form-label fw-bold">
                          Caption
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="caption"
                          placeholder="e.g. cold header machine"
                          value={caption}
                          onChange={(e) => setCaption(e.target.value)}
                          required
                          disabled={isLoading}
                        />
                      </div>

                      <button
                        type="submit"
                        className="btn btn-primary w-100 py-2"
                        disabled={isLoading}
                      >
                        {isLoading ? "Saving..." : "Add to Gallery"}
                      </button>
                    </form>
                  </div>
                </div>
              </div>

              {/* List Section */}
              <div className="col-md-7">
                <div className="card shadow-sm border-0">
                  <div className="card-body p-4">
                    <h5 className="card-title fw-bold mb-4">Gallery Images</h5>
                    <div className="table-responsive">
                      <table className="table align-middle">
                        <thead>
                          <tr>
                            <th>Preview</th>
                            <th>Caption</th>
                            <th className="text-end">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {items.map((item) => (
                            <tr key={item.id}>
                              <td>
                                <img
                                  src={item.imageUrl}
                                  alt={item.caption}
                                  className="rounded"
                                  style={{
                                    width: "70px",
                                    height: "50px",
                                    objectFit: "cover",
                                    border: "1px solid #e2e8f0"
                                  }}
                                />
                              </td>
                              <td className="fw-semibold text-dark">
                                {item.caption}
                              </td>
                              <td className="text-end">
                                <button
                                  className="btn btn-sm btn-outline-danger"
                                  onClick={() => handleDelete(item.id)}
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {items.length === 0 && (
                        <p className="text-muted text-center py-4">
                          No images uploaded yet. The public page is using the default static fallbacks.
                        </p>
                      )}
                    </div>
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
