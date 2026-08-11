"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Hide public navbar on admin pages
  if (pathname.startsWith("/admin")) {
    return null;
  }

  const isActive = (path: string) => pathname === path ? "activenow" : "";

  return (
    <div className="container-fluid nav-bar bg-transparent">
      <nav className="navbar navbar-expand-lg navbar-light py-0 px-4">
        <Link href="/" className="navbar-brand d-flex align-items-center text-center">
          <div className="p-2 me-2">
            <img
              className="img-fluid"
              src="/img/logo.jpg"
              alt="Kovai Fastners Company Logo"
              style={{ height: "45px" }}
            />
          </div>
          <h1 className="m-0 text-primary fw-bold" style={{ fontSize: "1.3rem", letterSpacing: "-0.02em" }}>
            Kovai Fastners Company
          </h1>
        </Link>
        <button
          type="button"
          className="navbar-toggler"
          onClick={() => setIsOpen(!isOpen)}
          aria-controls="navbarCollapse"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <i className={`bi ${isOpen ? "bi-x-lg" : "bi-list"}`} style={{ fontSize: "1.5rem" }}></i>
        </button>
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`} id="navbarCollapse">
          <div className="navbar-nav ms-auto">
            <Link href="/" className={`nav-item nav-link ${isActive("/")}`}>
              Home
            </Link>
            <Link href="/about" className={`nav-item nav-link ${isActive("/about")}`}>
              About
            </Link>
            <Link href="/products" className={`nav-item nav-link ${isActive("/products")}`}>
              Products
            </Link>
            <Link href="/gallery" className={`nav-item nav-link ${isActive("/gallery")}`}>
              Gallery
            </Link>
            <Link href="/blogs" className={`nav-item nav-link ${isActive("/blogs")}`}>
              Blogs
            </Link>
            <Link href="/contact" className={`nav-item nav-link ${isActive("/contact")}`}>
              Contact
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
}
