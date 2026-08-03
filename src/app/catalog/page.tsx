import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Catalog | Kovai Fastners Company",
  description:
    "View and download the product catalog of Kovai Fastners Company. Explore our complete range of high-quality industrial fasteners.",
  keywords:
    "catalog, Kovai Fastners catalog, download fasteners catalog, industrial fasteners PDF",
};

export default function Catalog() {
  return (
    <>
      <div className="catalog-container" style={{ padding: "50px 0", textAlign: "center" }}>
        <div className="catalog-embed" style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
          <iframe
            loading="lazy"
            style={{ width: "80%", height: "600px", border: "none" }}
            src="https://www.canva.com/design/DAGoW5-KL6c/YtA7RoMUo9OP2nerLKXaAA/view?embed"
            allowFullScreen
          ></iframe>
        </div>

        {/* Local Download Button */}
        <a
          className="download-btn btn btn-primary py-3 px-5"
          href="/files/catalog.pdf"
          download="My-Catalog.pdf"
        >
          📥 Download Catalog
        </a>
      </div>
    </>
  );
}
