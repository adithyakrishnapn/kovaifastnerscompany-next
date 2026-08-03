"use client";

import { useEffect } from "react";

interface JQueryInstance {
  length: number;
  owlCarousel: (options: Record<string, unknown>) => JQueryInstance;
}

declare const jQuery: (selector: string) => JQueryInstance;

export default function HeaderCarousel() {
  useEffect(() => {
    // Initialize owl carousel after jQuery and owl.carousel are loaded
    const initCarousel = () => {
      if (typeof jQuery !== "undefined" && jQuery(".header-carousel").length > 0) {
        jQuery(".header-carousel").owlCarousel({
          autoplay: true,
          smartSpeed: 1500,
          items: 1,
          dots: true,
          loop: true,
          nav: true,
          navText: [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>',
          ],
        });
      }
    };

    // Try to initialize immediately, then every 100ms until it works
    const timer = setInterval(() => {
      try {
        initCarousel();
        clearInterval(timer);
      } catch {
        // Keep trying
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <div 
      className="owl-carousel header-carousel"
    >
      <div className="owl-carousel-item">
        <img
          src="/img/carousel-1.jpg"
          alt="Fasteners Product 1"
          loading="eager"
        />
      </div>
      <div className="owl-carousel-item">
        <img
          src="/img/carousel-2.jpg"
          alt="Fasteners Product 2"
          loading="eager"
        />
      </div>
    </div>
  );
}
