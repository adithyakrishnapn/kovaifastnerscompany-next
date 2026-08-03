"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import {
  collection,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";
import Link from "next/link";

interface Enquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

export default function AdminEnquiries() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchEnquiries = async () => {
    try {
      const q = query(collection(db, "enquiries"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const enquiriesData: Enquiry[] = [];
      querySnapshot.forEach((doc) => {
        enquiriesData.push({
          id: doc.id,
          ...doc.data(),
        } as Enquiry);
      });
      setEnquiries(enquiriesData);
    } catch (error) {
      console.error("Error fetching enquiries:", error);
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
      fetchEnquiries();
    }
  }, [user]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    setIsLoading(true);
    try {
      await updateDoc(doc(db, "enquiries", id), {
        status: newStatus,
      });
      fetchEnquiries();
    } catch (error) {
      console.error("Error updating status:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this enquiry?")) {
      try {
        await deleteDoc(doc(db, "enquiries", id));
        fetchEnquiries();
      } catch (error) {
        console.error("Error deleting enquiry:", error);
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
            <h1 className="mb-4">Customer Enquiries</h1>

            <div className="card">
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Subject</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {enquiries.map((enquiry) => (
                        <tr key={enquiry.id}>
                          <td>{enquiry.name}</td>
                          <td>
                            <a href={`mailto:${enquiry.email}`}>
                              {enquiry.email}
                            </a>
                          </td>
                          <td>{enquiry.subject}</td>
                          <td>
                            <select
                              className={`form-select form-select-sm ${enquiry.status === "new" ? "border-danger" : enquiry.status === "replied" ? "border-success" : ""}`}
                              value={enquiry.status}
                              onChange={(e) =>
                                handleStatusChange(enquiry.id, e.target.value)
                              }
                              disabled={isLoading}
                            >
                              <option value="new">New</option>
                              <option value="replied">Replied</option>
                              <option value="closed">Closed</option>
                            </select>
                          </td>
                          <td>
                            {new Date(enquiry.createdAt).toLocaleDateString()}
                          </td>
                          <td>
                            <button
                              className="btn btn-sm btn-info me-2"
                              data-bs-toggle="modal"
                              data-bs-target={`#modal${enquiry.id}`}
                            >
                              View
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => handleDelete(enquiry.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {enquiries.length === 0 && (
                    <p className="text-muted text-center mt-3">
                      No enquiries yet
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Modals for viewing full message */}
            {enquiries.map((enquiry) => (
              <div
                key={enquiry.id}
                className="modal fade"
                id={`modal${enquiry.id}`}
                tabIndex={-1}
              >
                <div className="modal-dialog">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h5 className="modal-title">{enquiry.subject}</h5>
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                      ></button>
                    </div>
                    <div className="modal-body">
                      <p>
                        <strong>From:</strong> {enquiry.name} ({enquiry.email})
                      </p>
                      <p>
                        <strong>Subject:</strong> {enquiry.subject}
                      </p>
                      <hr />
                      <p>{enquiry.message}</p>
                    </div>
                    <div className="modal-footer">
                      <a
                        href={`mailto:${enquiry.email}?subject=Re: ${enquiry.subject}`}
                        className="btn btn-primary"
                      >
                        Reply
                      </a>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        data-bs-dismiss="modal"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
