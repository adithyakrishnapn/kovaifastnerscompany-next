"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }
  return (
    <div
      className="container-fluid bg-dark text-white-50 footer pt-5 wow fadeIn"
      data-wow-delay="0.1s"
    >
      <div className="container py-5">
        <div className="row g-5">
          <div className="col-lg-4 col-md-6">
            <h5 className="text-white mb-4">Get In Touch</h5>
            <p className="mb-2">
              <i className="fa fa-map-marker-alt me-3"></i> 137/2, Om sakthi Nagar,
              Chinnavedampatti, Coimbatore -641049,
            </p>
            <p className="mb-2">
              <i className="fa fa-phone-alt me-3"></i>+91 9842256664, +91 9842296662
            </p>
            <p className="mb-2">
              <i className="fa fa-envelope me-3"></i>kovaifastners@yahoo.com
            </p>
            <div className="d-flex pt-2">
              <a
                className="btn btn-outline-light btn-social"
                href="https://www.linkedin.com/in/kovai-fastners-company"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <h5 className="text-white mb-4">Quick Links</h5>
            <Link className="btn btn-link text-white-50" href="/about">
              About Us
            </Link>
            <Link className="btn btn-link text-white-50" href="/contact">
              Contact Us
            </Link>
            <Link className="btn btn-link text-white-50" href="/products">
              Our Products
            </Link>
            <Link className="btn btn-link text-white-50" href="/gallery">
              Gallery
            </Link>
            <Link className="btn btn-link text-white-50" href="/blogs">
              Blogs
            </Link>
          </div>
          <div className="col-lg-4 col-md-6">
            <h5 className="text-white mb-4">Photo Gallery</h5>
            <div className="row g-2 pt-2">
              <div className="col-4">
                <Link href="/gallery">
                  <img
                    className="img-fluid rounded bg-light p-1"
                    src="/img/3.jpg"
                    alt="Kovai Fastners product gallery image 1"
                  />
                </Link>
              </div>
              <div className="col-4">
                <Link href="/gallery">
                  <img
                    className="img-fluid rounded bg-light p-1"
                    src="/img/4.jpg"
                    alt="Kovai Fastners product gallery image 2"
                  />
                </Link>
              </div>
              <div className="col-4">
                <Link href="/gallery">
                  <img
                    className="img-fluid rounded bg-light p-1"
                    src="/img/6.jpg"
                    alt="Kovai Fastners product gallery image 3"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="copyright">
          <div className="row">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              &copy;{" "}
              <Link className="border-bottom" href="/">
                kovaiFastnersCompany
              </Link>
              , All Right Reserved.
            </div>
            <div className="col-md-6 text-center text-md-end">
              <div className="footer-menu">
                <Link href="/">Home</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
