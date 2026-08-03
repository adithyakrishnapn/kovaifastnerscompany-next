import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Kovai Fastners Company - Leading Fasteners Manufacturer",
  description:
    "Learn about Kovai Fastners Company, a trusted manufacturer and supplier of industrial fasteners in Coimbatore, Tamil Nadu. Established in 2007, we offer top-quality stainless steel rivets, metal screws, and more.",
  keywords:
    "About Kovai Fasteners, industrial fasteners manufacturer, fasteners supplier Coimbatore, stainless steel rivets, metal screws, best fasteners company, Tamil Nadu fasteners industry",
};

export default function About() {
  return (
    <>
      {/* Page Header */}
      <div className="container-fluid page-header header">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center">
              <h1 className="display-3 text-white animated slideInDown">About Us</h1>
            </div>
          </div>
        </div>
      </div>

      {/* About Section 1 */}
      <div className="container-xxl py-5" style={{ backgroundColor: "white", paddingTop: "50px" }}>
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-12 wow fadeIn" data-wow-delay="0.5s">
              <div className="mb-4">
                <h3>About Kovai Fastners Company</h3>
                <p>
                  Kovai Fastners Company got established in the year 2007 as a Sole
                  Proprietorship and is based in Chinnavedampatti, Coimbatore, Tamil Nadu.
                  Our business activities include manufacturing, supplying and trading of
                  Industrial Fasteners like Stainless Steel Rivets, Metal Screws and many
                  more. The products offered by us have received excellent appreciation for
                  strong construction and high performance. The entire range is known for
                  its dimensional accuracy, compact construction, fine finish and many
                  other qualities which ensure complete comfort to the end user. Modern
                  technology has facilitated manufacturing of such a range which is easy to
                  install and high on performance. Every effort is made to manufacture the
                  products with the use of premium components and raw material ensuring
                  world class final products.
                </p>
                <br />

                <h3>Leadership & Business Excellence</h3>
                <p>
                  The organization is performing excellently in business owing to great
                  support and guidance of our Manager Mr. Ganesan. He is well aware of
                  complete business procedures owing to the massive business experience that
                  he possesses in the domain. All the units receive equal attention from
                  him which ensures no laxity in executing various procedures. Mr. Ganesan
                  is also a great assistance in formulating excellent business policies
                  which benefit the business in innumerable ways.
                </p>
                <br />

                <h3>State-of-the-Art Infrastructure</h3>
                <p>
                  Firm is doing excellent business and is reaping huge profits in market
                  owing to the well constructed state-of-the-art infrastructure. Varied
                  units work in excellent coordination ensuring all around success to the
                  firm. The different departments which provide assistance in accomplishing
                  the work include production plant, administrative department,
                  warehousing, research and development and many more. Professionals
                  working in these varied departments are very qualified and well abreast
                  with modern business technologies helping to achieve the business goals
                  with zeal and enthusiasm. We also make sincere efforts in ensuring our
                  professionals get their due and are rewarded well for the hard work they
                  put in various procedures.
                </p>
                <br />

                <h3>Commitment to Customer Satisfaction</h3>
                <p>
                  Our firm has earned a distinction in winning hearts of huge number of
                  clients in market. This is a result of honest approach and hard work of
                  our organization of which we are enjoying the benefits by winning the
                  confidence of huge clientele in market. We have taken several measures
                  which help the clients in innumerable ways and also serve as a means to
                  great confidence building measure. Our clients have a huge advantage of
                  paying through various easy payment modes and we ensure the delivery of
                  entire range within specified time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="container-xxl py-5" style={{ backgroundColor: "white" }}>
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
                At Kovai Fastners Company, we are committed to delivering top-quality
                industrial fasteners that meet all industry standards. Our products are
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
                to provide the <strong>best fasteners with unmatched service</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Start */}
      <div className="container-xxl py-5" style={{ backgroundColor: "white" }}>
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
                      to Kovai Fastners Company for high-quality industrial fasteners
                      and expert guidance.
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
