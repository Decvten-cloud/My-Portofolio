"use client";

import { useState } from "react";

type ProjectGalleryCarouselProps = {
  title: string;
  images: readonly string[];
  slug: string;
  variant?: "default" | "mobile";
};

export default function ProjectGalleryCarousel({ title, images, slug, variant = "default" }: ProjectGalleryCarouselProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const galleryImages = images.length > 0 ? images : ["/logo/cart.jpeg"];
  const isMobileVariant = variant === "mobile";

  const goToPreviousImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const goToNextImage = () => {
    setActiveImageIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="rounded-3xl border border-white/10 bg-[#262627] p-6 shadow-2xl shadow-sky-950/20">
      <div className={`project-gallery-shell ${isMobileVariant ? "is-mobile" : ""}`}>
        <button
          type="button"
          aria-label="Previous image"
          className="project-gallery-arrow project-gallery-arrow-left"
          onClick={goToPreviousImage}
        >
          ‹
        </button>

        <div className={`project-gallery-device ${isMobileVariant ? "is-mobile" : ""}`}>
          <div className={`project-gallery-notch ${isMobileVariant ? "is-mobile" : ""}`} />
          <div className={`project-gallery-main ${isMobileVariant ? "is-mobile" : ""}`}>
            <img
              src={galleryImages[activeImageIndex]}
              alt={`${title} screenshot ${activeImageIndex + 1}`}
              className={`project-gallery-image ${isMobileVariant ? "is-mobile" : ""}`}
            />
          </div>
        </div>

        <button
          type="button"
          aria-label="Next image"
          className="project-gallery-arrow project-gallery-arrow-right"
          onClick={goToNextImage}
        >
          ›
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {galleryImages.map((image, index) => (
          <button
            key={`${slug}-${index}`}
            type="button"
            aria-label={`View screenshot ${index + 1}`}
            onClick={() => setActiveImageIndex(index)}
            className={`project-gallery-dot ${index === activeImageIndex ? "is-active" : ""}`}
          />
        ))}
      </div>
    </section>
  );
}
