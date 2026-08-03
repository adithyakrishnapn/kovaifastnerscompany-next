import { Metadata } from "next";
import ProductsClient from "./ProductsClient";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Our Products | Kovai Fastners Company - High-Quality Industrial Fasteners",
  description:
    "Explore a wide range of high-quality industrial fasteners from Kovai Fastners Company, including stainless steel rivets, metal screws, bolts, and more. Trusted supplier in Coimbatore, Tamil Nadu.",
  keywords:
    "industrial fasteners, Kovai Fastners products, stainless steel rivets, metal screws, nuts and bolts, fasteners supplier, Coimbatore, Tamil Nadu, fastening solutions, threaded rods, washers",
};

export default async function Products() {
  const products = await getProducts();
  return (
    <>
      <div className="container-fluid page-header header">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center">
              <h1 className="display-3 text-white animated slideInDown">Products</h1>
            </div>
          </div>
        </div>
      </div>

      <ProductsClient initialProducts={products} />
    </>
  );
}
