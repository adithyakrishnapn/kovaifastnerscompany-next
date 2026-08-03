import Link from "next/link";
import HeaderCarousel from "@/components/HeaderCarousel";
import { adminDb } from "@/lib/firebaseAdminApp";
import { FieldValue } from "firebase-admin/firestore";

export default async function Home() {
  // Increment website view count in the background
  if (adminDb) {
    try {
      await adminDb.collection("analytics").doc("counters").set({
        views: FieldValue.increment(1)
      }, { merge: true });
    } catch (err) {
      console.error("Failed to increment views counter:", err);
    }
  }

  return (
    <>
      {/* Header Start */}
      <div className="container-fluid header bg-white p-0" style={{ minHeight: "100vh" }}>
        <div className="row g-0 align-items-center flex-column-reverse flex-md-row" style={{ minHeight: "100vh" }}>
          <div className="col-md-6 p-5 d-flex align-items-center" style={{ minHeight: "100vh" }}>
            <div className="corrected">
              <h1 className="display-5 animated fadeIn mb-4" style={{ fontSize: "35px" }}>
                Fasteners built to last,
                <span style={{ color: "rgb(255, 84, 84)" }}>Quality </span>
                you can trust.
              </h1>
              <p className="animated fadeIn mb-4 pb-2">
                From stainless steel rivets to specialized bolts, we deliver unmatched
                durability and precision. Explore our range of high-performanceFasteners
                designed for strength and reliability.
              </p>
              <Link href="/contact" className="btn btn-primary py-3 px-5 me-3 animated fadeIn">
                Get Connected
              </Link>
            </div>
          </div>
          <div className="col-md-6 animated fadeIn" style={{ minHeight: "100vh", padding: 0 }}>
            <HeaderCarousel />
          </div>
        </div>
      </div>
      {/* Header End */}

      {/* Category Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div
            className="text-center mx-auto mb-5 wow fadeInUp"
            data-wow-delay="0.1s"
            style={{ maxWidth: "600px" }}
          >
            <h1 className="mb-3">Our Expertise</h1>
            <p>
              Kovai Fastners Company specializes in high-quality industrial fasteners,
              precision manufacturing, and custom solutions for various industries.
            </p>
          </div>
          <div className="row g-4">
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.1s">
              <div className="cat-item d-block bg-light text-center rounded p-3">
                <div className="rounded p-4">
                  <h6>Manufacturing</h6>
                  <span>High-quality industrial fasteners</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.3s">
              <div className="cat-item d-block bg-light text-center rounded p-3">
                <div className="rounded p-4">
                  <h6>Cold Forging</h6>
                  <span>Precision cold forging technology</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.5s">
              <div className="cat-item d-block bg-light text-center rounded p-3">
                <div className="rounded p-4">
                  <h6>Thread Rolling</h6>
                  <span>Accurate and durable fastener threads</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.7s">
              <div className="cat-item d-block bg-light text-center rounded p-3">
                <div className="rounded p-4">
                  <h6>Metal Fabrication</h6>
                  <span>Custom machining for industries</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.1s">
              <div className="cat-item d-block bg-light text-center rounded p-3">
                <div className="rounded p-4">
                  <h6>Quality Assurance</h6>
                  <span>Strict testing for high performance</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.3s">
              <div className="cat-item d-block bg-light text-center rounded p-3">
                <div className="rounded p-4">
                  <h6>Custom Solutions</h6>
                  <span>Tailored fasteners for industries</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.5s">
              <div className="cat-item d-block bg-light text-center rounded p-3">
                <div className="rounded p-4">
                  <h6>Electroplating</h6>
                  <span>Corrosion-resistant coating</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.7s">
              <div className="cat-item d-block bg-light text-center rounded p-3">
                <div className="rounded p-4">
                  <h6>Industrial Supply</h6>
                  <span>Serving various industries</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Category End */}

      {/* About Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <h1 className="mb-4" style={{ textAlign: "center" }}>
            Why Choose Us
          </h1>
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 wow fadeIn" data-wow-delay="0.1s">
              <div className="about-img position-relative overflow-hidden p-5 pe-0">
                <img
                  className="img-fluid w-100"
                  src="/img/about.jpg"
                  alt="Industrial fastener manufacturing facility"
                />
              </div>
            </div>
            <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
              <p className="mb-4">
                At KovaiFasteners Company, we are committed to delivering top-quality
                industrialFasteners that meet all industry standards. Our products are
                widely appreciated for their exceptional quality, durability, and
                performance. We uphold transparent business policies and have a strong
                logistics network, ensuring timely delivery across even the most remote
                areas.
              </p>
              <p>
                <i className="fa fa-check text-primary me-3"></i>
                <span style={{ color: "rgb(255, 84, 84)", fontWeight: "bold" }}>
                  Premium Quality Products –
                </span>
                Engineered for strength and reliability
              </p>
              <p>
                <i className="fa fa-check text-primary me-3"></i>
                <span style={{ color: "rgb(255, 84, 84)", fontWeight: "bold" }}>
                  Fine Packaging –
                </span>
                Ensuring safe and secure delivery
              </p>
              <p>
                <i className="fa fa-check text-primary me-3"></i>
                <span style={{ color: "rgb(255, 84, 84)", fontWeight: "bold" }}>
                  Timely Delivery –
                </span>
                Efficient logistics for quick dispatch
              </p>
              <p>
                <i className="fa fa-check text-primary me-3"></i>
                <span style={{ color: "rgb(255, 84, 84)", fontWeight: "bold" }}>
                  Advanced Infrastructure –
                </span>
                State-of-the-art manufacturing facilities
              </p>
              <p>
                <i className="fa fa-check text-primary me-3"></i>
                <span style={{ color: "rgb(255, 84, 84)", fontWeight: "bold" }}>
                  Dedicated Team –
                </span>
                Skilled professionals ensuring excellence
              </p>
              <p>
                <i className="fa fa-check text-primary me-3"></i>
                <span style={{ color: "rgb(255, 84, 84)", fontWeight: "bold" }}>
                  Easy Payment Options –
                </span>
                Hassle-free transactions for customer convenience
              </p>
              <p>
                We take pride in our <strong>customer-first approach</strong> and strive
                to provide the <strong>bestFasteners with unmatched service</strong>.
              </p>
            </div>
          </div>
          <div className="abtus">
            <Link className="btn btn-primary py-3 px-5 mt-3" href="/about">
              About Us
            </Link>
          </div>
        </div>
      </div>
      {/* About End */}

      {/* Property List Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-0 gx-5 align-items-end">
            <div className="col-lg-6">
              <div
                className="text-start mx-auto mb-5 wow slideInLeft"
                data-wow-delay="0.1s"
              >
                <h1 className="mb-3">Products</h1>
                <p>
                  Engineered for durability, precision, and strength—our fasteners, bolts,
                  and rivets are crafted to meet the highest industry standards. Explore
                  our range of premium-quality products designed to support your toughest
                  projects with reliability and performance.
                </p>
                <p>
                  <Link style={{ color: "blue" }} href="/catalog">
                    Click here
                  </Link>{" "}
                  to view the catalog
                </p>
              </div>
            </div>
          </div>
          <div className="tab-content">
            <div id="tab-1" className="tab-pane fade show p-0 active">
              <div className="row g-4">
                <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                  <div className="property-item rounded overflow-hidden">
                    <div className="position-relative overflow-hidden">
                      <Link href="/products">
                        <img
                          className="img-fluid"
                          src="/img/final/1.png"
                          alt="Radius Head Screw fastener"
                        />
                      </Link>
                      <div className="bg-primary rounded text-white position-absolute start-0 top-0 m-4 py-1 px-3">
                        Product
                      </div>
                    </div>
                    <div className="p-4 pb-0">
                      <h5 className="text-primary mb-3">Radius Head Screw</h5>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
                  <div className="property-item rounded overflow-hidden">
                    <div className="position-relative overflow-hidden">
                      <Link href="/products">
                        <img
                          className="img-fluid"
                          src="/img/final/2.png"
                          alt="Square Head Screw fastener"
                        />
                      </Link>
                      <div className="bg-primary rounded text-white position-absolute start-0 top-0 m-4 py-1 px-3">
                        Product
                      </div>
                    </div>
                    <div className="p-4 pb-0">
                      <h5 className="text-primary mb-3">Square Head Screw</h5>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
                  <div className="property-item rounded overflow-hidden">
                    <div className="position-relative overflow-hidden">
                      <Link href="/products">
                        <img
                          className="img-fluid"
                          src="/img/final/3.png"
                          alt="Round Head Ball Screw fastener"
                        />
                      </Link>
                      <div className="bg-primary rounded text-white position-absolute start-0 top-0 m-4 py-1 px-3">
                        Product
                      </div>
                    </div>
                    <div className="p-4 pb-0">
                      <h5 className="text-primary mb-3">Round Head Ball Screw</h5>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                  <div className="property-item rounded overflow-hidden">
                    <div className="position-relative overflow-hidden">
                      <Link href="/products">
                        <img
                          className="img-fluid"
                          src="/img/final/4.png"
                          alt="Industrial square head screw fastener"
                        />
                      </Link>
                      <div className="bg-primary rounded text-white position-absolute start-0 top-0 m-4 py-1 px-3">
                        Product
                      </div>
                    </div>
                    <div className="p-4 pb-0">
                      <h5 className="text-primary mb-3">Square Head Screw</h5>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
                  <div className="property-item rounded overflow-hidden">
                    <div className="position-relative overflow-hidden">
                      <Link href="/products">
                        <img
                          className="img-fluid"
                          src="/img/final/5.png"
                          alt="Square Head Ball Screw fastener"
                        />
                      </Link>
                      <div className="bg-primary rounded text-white position-absolute start-0 top-0 m-4 py-1 px-3">
                        Product
                      </div>
                    </div>
                    <div className="p-4 pb-0">
                      <h5 className="text-primary mb-3">Square Head Ball Screw</h5>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
                  <div className="property-item rounded overflow-hidden">
                    <div className="position-relative overflow-hidden">
                      <Link href="/products">
                        <img
                          className="img-fluid"
                          src="/img/final/6.png"
                          alt="Round Head Ball Screw fastener"
                        />
                      </Link>
                      <div className="bg-primary rounded text-white position-absolute start-0 top-0 m-4 py-1 px-3">
                        Product
                      </div>
                    </div>
                    <div className="p-4 pb-0">
                      <h5 className="text-primary mb-3">Round Head Ball Screw</h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 text-center mt-4">
              <Link className="btn btn-primary py-3 px-5" href="/products">
                Browse More Products
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Property List End */}

      {/* Call to Action Start */}
      <div className="container-fluid py-5" style={{ backgroundColor: "white" }}>
        <div className="container">
          <div className="rounded p-3">
            <div
              className="bg-white rounded p-4"
              style={{ border: "1px dashed rgba(0, 185, 142, 0.3)" }}
            >
              <div className="row g-5 align-items-center">
                <div className="col-lg-6 wow fadeIn" data-wow-delay="0.1s">
                  <img
                    className="img-fluid rounded w-100"
                    src="/img/call-to-action.jpg"
                    alt="Industrial fastener consultation and enquiry support"
                  />
                </div>
                <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
                  <div className="mb-4">
                    <h1 className="mb-3">Contact Us</h1>
                    <p>
                      Have questions or need assistance? We’re here to help! Reach out
                      to KovaiFasteners Company for high-quality industrialFasteners and
                      expert guidance.
                      <br />
                      <span style={{ fontWeight: 800 }}>Let’s Connect!</span>
                      <br />
                      Whether you need product details, bulk orders, or any other
                      information, feel free to contact us. We look forward to serving
                      you!
                    </p>
                  </div>
                  <Link href="/contact" className="btn btn-primary py-3 px-4 me-2">
                    Contact
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Call to Action End */}
    </>
  );
}
