"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  orderBy,
} from "firebase/firestore";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  imageUrl?: string;
  price?: number;
  createdAt: string;
}

export default function AdminProducts() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    imageUrl: "",
    price: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const productsData: Product[] = [];
      querySnapshot.forEach((doc) => {
        productsData.push({
          id: doc.id,
          ...doc.data(),
        } as Product);
      });
      setProducts(productsData);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    if (!loading && !user) {
      router.push("/admin/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchProducts();
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let imageUrl = formData.imageUrl.trim();

      if (selectedImageFile) {
        const uploadResponse = await fetch(
          `/api/products/upload?filename=${encodeURIComponent(selectedImageFile.name)}`,
          {
            method: "POST",
            body: selectedImageFile,
          }
        );

        if (!uploadResponse.ok) {
          throw new Error("Failed to upload product image");
        }

        const uploadedBlob = await uploadResponse.json();
        imageUrl = uploadedBlob.url;
      }

      if (editingId) {
        await updateDoc(doc(db, "products", editingId), {
          name: formData.name,
          description: formData.description,
          category: formData.category,
          imageUrl,
          price: formData.price ? parseFloat(formData.price) : null,
        });
        setEditingId(null);
      } else {
        await addDoc(collection(db, "products"), {
          name: formData.name,
          description: formData.description,
          category: formData.category,
          imageUrl,
          price: formData.price ? parseFloat(formData.price) : null,
          createdAt: new Date().toISOString(),
        });
      }
      setFormData({ name: "", description: "", category: "", imageUrl: "", price: "" });
      setSelectedImageFile(null);
      fetchProducts();
    } catch (error) {
      console.error("Error saving product:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      description: product.description,
      category: product.category,
      imageUrl: product.imageUrl || "",
      price: product.price?.toString() || "",
    });
    setEditingId(product.id);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteDoc(doc(db, "products", id));
        fetchProducts();
      } catch (error) {
        console.error("Error deleting product:", error);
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
            <Link href="/admin" className="btn btn-secondary mb-3">
              ← Back to Dashboard
            </Link>
            <h1 className="mb-4">Manage Products</h1>

            <div className="row g-4">
              <div className="col-md-5">
                <div className="card">
                  <div className="card-body">
                    <h5 className="card-title">
                      {editingId ? "Edit Product" : "Add New Product"}
                    </h5>
                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label htmlFor="name" className="form-label">
                          Product Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          required
                          disabled={isLoading}
                        />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="category" className="form-label">
                          Category
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="category"
                          value={formData.category}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              category: e.target.value,
                            })
                          }
                          required
                          disabled={isLoading}
                        />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="price" className="form-label">
                          Price (Optional)
                        </label>
                        <input
                          type="number"
                          className="form-control"
                          id="price"
                          step="0.01"
                          value={formData.price}
                          onChange={(e) =>
                            setFormData({ ...formData, price: e.target.value })
                          }
                          disabled={isLoading}
                        />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="productImage" className="form-label">
                          Product Image File
                        </label>
                        <input
                          type="file"
                          className="form-control"
                          id="productImage"
                          accept="image/jpeg, image/png, image/webp, image/gif"
                          onChange={(e) => setSelectedImageFile(e.target.files?.[0] || null)}
                          disabled={isLoading}
                        />
                        <small className="form-text text-muted">
                          Upload an image here to store it in Vercel Blob, or use the image URL field below.
                        </small>
                        {selectedImageFile && (
                          <div className="mt-2 small text-success">
                            Selected: {selectedImageFile.name}
                          </div>
                        )}
                      </div>

                      <div className="mb-3">
                        <label htmlFor="imageUrl" className="form-label">
                          Image URL
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="imageUrl"
                          placeholder="e.g. /img/final/1.png or a Vercel Blob URL"
                          value={formData.imageUrl}
                          onChange={(e) =>
                            setFormData({ ...formData, imageUrl: e.target.value })
                          }
                          disabled={isLoading}
                        />
                        <small className="form-text text-muted">
                          Leave this blank for now if you plan to add image storage later.
                        </small>
                      </div>

                      <div className="mb-3">
                        <label htmlFor="description" className="form-label">
                          Description
                        </label>
                        <textarea
                          className="form-control"
                          id="description"
                          rows={4}
                          value={formData.description}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              description: e.target.value,
                            })
                          }
                          required
                          disabled={isLoading}
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={isLoading}
                      >
                        {isLoading
                          ? "Saving..."
                          : editingId
                            ? "Update Product"
                            : "Add Product"}
                      </button>

                      {editingId && (
                        <button
                          type="button"
                          className="btn btn-secondary w-100 mt-2"
                          onClick={() => {
                            setEditingId(null);
                            setFormData({
                              name: "",
                              description: "",
                              category: "",
                              imageUrl: "",
                              price: "",
                            });
                            setSelectedImageFile(null);
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </form>
                  </div>
                </div>
              </div>

              <div className="col-md-7">
                <div className="card">
                  <div className="card-body">
                    <h5 className="card-title">Product List</h5>
                    <div className="table-responsive">
                      <table className="table table-hover">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {products.map((product) => (
                            <tr key={product.id}>
                              <td>{product.name}</td>
                              <td>{product.category}</td>
                              <td>
                                <button
                                  className="btn btn-sm btn-primary me-2"
                                  onClick={() => handleEdit(product)}
                                >
                                  Edit
                                </button>
                                <button
                                  className="btn btn-sm btn-danger"
                                  onClick={() => handleDelete(product.id)}
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {products.length === 0 && (
                        <p className="text-muted text-center mt-3">
                          No products yet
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
