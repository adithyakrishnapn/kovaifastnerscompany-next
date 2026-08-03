import type { Metadata } from "next";
import { Heebo, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Spinner from "@/components/Spinner";
import { Providers } from "./providers";
import {
  SITE_ADDRESS,
  SITE_DESCRIPTION,
  SITE_LOGO_URL,
  SITE_NAME,
  SITE_OG_IMAGE_URL,
  SITE_PHONE,
  SITE_URL,
} from "@/lib/site";

const heebo = Heebo({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-heebo",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Kovai Fastners Company | Leading Industrial Fasteners Manufacturer",
  description: SITE_DESCRIPTION,
  keywords:
    "Kovai Fasteners, industrial fasteners, stainless steel rivets, metal screws, Coimbatore fasteners, Tamil Nadu, fastening solutions, high-quality fasteners, bolts and nuts, rivets manufacturer India",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/img/fav.png?v=2", type: "image/png", sizes: "32x32" },
    ],
    apple: "/img/fav.png?v=2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${heebo.variable} ${inter.variable}`}>
      <head>
        <link rel="canonical" href={SITE_URL} />
        <meta
          property="og:title"
          content="Kovai Fastners Company | Leading Industrial Fasteners Manufacturer"
        />
        <meta property="og:description" content={SITE_DESCRIPTION} />
        <meta property="og:image" content={SITE_OG_IMAGE_URL} />
        <meta property="og:type" content="website" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: SITE_NAME,
              url: SITE_URL,
              logo: SITE_LOGO_URL,
              telephone: SITE_PHONE,
              address: {
                "@type": "PostalAddress",
                ...SITE_ADDRESS,
              },
            }),
          }}
        />
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.10.0/css/all.min.css"
          rel="stylesheet"
        />
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.4.1/font/bootstrap-icons.css"
          rel="stylesheet"
        />
        <link href="/lib/animate/animate.min.css" rel="stylesheet" />
        <link href="/lib/owlcarousel/assets/owl.carousel.min.css" rel="stylesheet" />
        <link href="/css/bootstrap.min.css" rel="stylesheet" />
        <link href="/css/stylehome.css" rel="stylesheet" />
      </head>
      <body>
        <Providers>
          <div className="container-fluid bg-white p-0">
            <Spinner />
            <Navbar />
            {children}
            <Footer />

            {/* Back to Top */}
            <a href="#" className="btn btn-lg btn-primary btn-lg-square back-to-top">
              <i className="bi bi-arrow-up"></i>
            </a>
          </div>
        </Providers>

        <Script 
          src="https://code.jquery.com/jquery-3.4.1.min.js" 
          strategy="beforeInteractive" 
        />
        <Script 
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.0/dist/js/bootstrap.bundle.min.js" 
          strategy="beforeInteractive" 
        />
        <Script src="/lib/wow/wow.min.js" strategy="afterInteractive" />
        <Script src="/lib/easing/easing.min.js" strategy="afterInteractive" />
        <Script src="/lib/waypoints/waypoints.min.js" strategy="afterInteractive" />
        <Script src="/lib/owlcarousel/owl.carousel.min.js" strategy="afterInteractive" />
        <Script src="/js/main.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
