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

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  coverImage: string;
  status: "draft" | "published";
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

export default function AdminBlogs() {
  const { user, loading } = useAuth();
  const router = useRouter();
  
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSlugManual, setIsSlugManual] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "General",
    author: "Kovai Fastners Team",
    coverImage: "",
    status: "draft" as "draft" | "published",
  });

  const fetchBlogs = async () => {
    try {
      const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const blogsData: BlogPost[] = [];
      querySnapshot.forEach((doc) => {
        blogsData.push({
          id: doc.id,
          ...doc.data(),
        } as BlogPost);
      });
      setBlogs(blogsData);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  };

  useEffect(() => {
    if (!loading && !user) {
      router.push("/admin/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      fetchBlogs();
    }
  }, [user]);

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData((prev) => {
      const updated = { ...prev, title };
      if (!isSlugManual) {
        updated.slug = generateSlug(title);
      }
      return updated;
    });
  };

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const slug = generateSlug(e.target.value);
    setIsSlugManual(true);
    setFormData((prev) => ({ ...prev, slug }));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      category: "General",
      author: "Kovai Fastners Team",
      coverImage: "",
      status: "draft",
    });
    setEditingId(null);
    setShowForm(false);
    setIsSlugManual(false);
  };

  const handleEdit = (blog: BlogPost) => {
    setFormData({
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt,
      content: blog.content,
      category: blog.category,
      author: blog.author,
      coverImage: blog.coverImage || "",
      status: blog.status,
    });
    setEditingId(blog.id);
    setIsSlugManual(true);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.slug || !formData.content) {
      alert("Title, slug, and content are required.");
      return;
    }
    setIsLoading(true);

    const now = new Date().toISOString();

    try {
      if (editingId) {
        // Find existing post to preserve publishedAt if it was already published
        const existing = blogs.find((b) => b.id === editingId);
        const publishedAt =
          formData.status === "published"
            ? existing?.publishedAt || now
            : undefined;

        await updateDoc(doc(db, "blogs", editingId), {
          title: formData.title,
          slug: formData.slug,
          excerpt: formData.excerpt,
          content: formData.content,
          category: formData.category,
          author: formData.author,
          coverImage: formData.coverImage,
          status: formData.status,
          updatedAt: now,
          ...(publishedAt ? { publishedAt } : {}),
        });
      } else {
        await addDoc(collection(db, "blogs"), {
          title: formData.title,
          slug: formData.slug,
          excerpt: formData.excerpt,
          content: formData.content,
          category: formData.category,
          author: formData.author,
          coverImage: formData.coverImage,
          status: formData.status,
          views: 0,
          createdAt: now,
          updatedAt: now,
          ...(formData.status === "published" ? { publishedAt: now } : {}),
        });
      }
      resetForm();
      fetchBlogs();
    } catch (error) {
      console.error("Error saving blog post:", error);
      alert("Failed to save the blog post. Check console for details.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this blog post?")) {
      try {
        await deleteDoc(doc(db, "blogs", id));
        fetchBlogs();
      } catch (error) {
        console.error("Error deleting blog post:", error);
      }
    }
  };

  if (loading) {
    return (
      <div className="container-fluid bg-white p-0">
        <div className="container mt-5">
          <div className="text-center">
            <div className="spinner-border text-primary" role="status">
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
      {/* Navigation bar */}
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
            <span className="nav-text text-white me-3 align-self-center">
              {user.email}
            </span>
            <Link href="/admin/logout" className="nav-link text-white">
              Logout
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mt-4 pb-5">
        <div className="row">
          <div className="col-12">
            <Link href="/admin" className="btn btn-secondary btn-sm mb-4">
              ← Back to Dashboard
            </Link>

            {/* Header section */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h1 className="h2 m-0">
                {showForm
                  ? editingId
                    ? "Edit Blog Post"
                    : "Create New Blog Post"
                  : "Manage Blogs"}
              </h1>
              {!showForm && (
                <button
                  onClick={() => setShowForm(true)}
                  className="btn btn-primary"
                >
                  <i className="bi bi-plus-lg me-2"></i>New Post
                </button>
              )}
            </div>

            {/* CRUD Form */}
            {showForm ? (
              <div className="card shadow-sm">
                <div className="card-body p-4">
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      {/* Left side columns for metadata */}
                      <div className="col-lg-8">
                        <div className="mb-3">
                          <label htmlFor="title" className="form-label fw-bold">
                            Title
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            id="title"
                            value={formData.title}
                            onChange={handleTitleChange}
                            required
                            disabled={isLoading}
                            placeholder="Enter blog post title"
                          />
                        </div>

                        <div className="mb-3">
                          <label htmlFor="slug" className="form-label fw-bold">
                            Slug (SEO-friendly URL path)
                          </label>
                          <div className="input-group">
                            <span className="input-group-text bg-light text-muted">
                              /blogs/
                            </span>
                            <input
                              type="text"
                              className="form-control"
                              id="slug"
                              value={formData.slug}
                              onChange={handleSlugChange}
                              required
                              disabled={isLoading}
                              placeholder="url-friendly-slug"
                            />
                          </div>
                          <small className="form-text text-muted">
                            Auto-generated from title. Edit to customize.
                          </small>
                        </div>

                        <div className="mb-3">
                          <label htmlFor="excerpt" className="form-label fw-bold">
                            Excerpt
                          </label>
                          <textarea
                            className="form-control"
                            id="excerpt"
                            rows={2}
                            value={formData.excerpt}
                            onChange={(e) =>
                              setFormData({ ...formData, excerpt: e.target.value })
                            }
                            placeholder="Short summary for listing cards (approx. 100-150 characters)"
                            disabled={isLoading}
                          />
                        </div>
                      </div>

                      {/* Right side columns for tags and config */}
                      <div className="col-lg-4">
                        <div className="mb-3">
                          <label htmlFor="category" className="form-label fw-bold">
                            Category
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            id="category"
                            value={formData.category}
                            onChange={(e) =>
                              setFormData({ ...formData, category: e.target.value })
                            }
                            required
                            disabled={isLoading}
                            placeholder="e.g., Fasteners, Industry News"
                          />
                        </div>

                        <div className="mb-3">
                          <label htmlFor="author" className="form-label fw-bold">
                            Author
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            id="author"
                            value={formData.author}
                            onChange={(e) =>
                              setFormData({ ...formData, author: e.target.value })
                            }
                            required
                            disabled={isLoading}
                          />
                        </div>

                        <div className="mb-3">
                          <label htmlFor="coverImage" className="form-label fw-bold">
                            Cover Image URL
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            id="coverImage"
                            value={formData.coverImage}
                            onChange={(e) =>
                              setFormData({ ...formData, coverImage: e.target.value })
                            }
                            placeholder="e.g., /img/blog1.jpg"
                            disabled={isLoading}
                          />
                          <small className="form-text text-muted">
                            Path to image or full URL.
                          </small>
                        </div>

                        <div className="mb-3">
                          <label htmlFor="status" className="form-label fw-bold">
                            Status
                          </label>
                          <select
                            className="form-select"
                            id="status"
                            value={formData.status}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                status: e.target.value as "draft" | "published",
                              })
                            }
                            disabled={isLoading}
                          >
                            <option value="draft">Draft</option>
                            <option value="published">Published</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <hr className="my-4" />

                    {/* Blog Content full width */}
                    <div className="mb-4">
                      <label htmlFor="content" className="form-label fw-bold">
                        Article Content
                      </label>
                      <textarea
                        className="form-control font-monospace"
                        id="content"
                        rows={16}
                        value={formData.content}
                        onChange={(e) =>
                          setFormData({ ...formData, content: e.target.value })
                        }
                        placeholder="Write blog content here. You can use standard HTML formatting tags like <p>, <h3>, <strong>, etc."
                        required
                        disabled={isLoading}
                        style={{ fontSize: "14px", lineHeight: "1.6" }}
                      />
                    </div>

                    <div className="d-flex gap-3">
                      <button
                        type="submit"
                        className="btn btn-primary px-4"
                        disabled={isLoading}
                      >
                        {isLoading
                          ? "Saving..."
                          : editingId
                            ? "Update Post"
                            : "Publish/Save Post"}
                      </button>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="btn btn-outline-secondary px-4"
                        disabled={isLoading}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            ) : (
              /* Blogs List View */
              <div className="card shadow-sm">
                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                      <thead className="table-light">
                        <tr>
                          <th className="ps-4">Title</th>
                          <th>Category</th>
                          <th>Slug</th>
                          <th>Status</th>
                          <th>Created At</th>
                          <th className="text-end pe-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {blogs.map((blog) => (
                          <tr key={blog.id}>
                            <td className="ps-4 fw-bold text-dark">
                              {blog.title}
                            </td>
                            <td>
                              <span className="badge bg-secondary">
                                {blog.category}
                              </span>
                            </td>
                            <td className="text-muted">
                              <code>/blogs/{blog.slug}</code>
                            </td>
                            <td>
                              {blog.status === "published" ? (
                                <span className="badge bg-success">Published</span>
                              ) : (
                                <span className="badge bg-warning text-dark">
                                  Draft
                                </span>
                              )}
                            </td>
                            <td className="text-muted">
                              {new Date(blog.createdAt).toLocaleDateString()}
                            </td>
                            <td className="text-end pe-4">
                              <button
                                onClick={() => handleEdit(blog)}
                                className="btn btn-sm btn-outline-primary me-2"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(blog.id)}
                                className="btn btn-sm btn-outline-danger"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {blogs.length === 0 && (
                      <div className="text-center py-5">
                        <i className="bi bi-journal-x text-muted display-4"></i>
                        <p className="text-muted mt-3">No blog posts found.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
