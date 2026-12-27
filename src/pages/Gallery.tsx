import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PageHeading } from "../components/PageHeading";
import { galleryImages } from "../data/gallery";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedImage !== null) lightboxRef.current?.focus();
  }, [selectedImage]);

  function showPrevious() {
    setSelectedImage((current) =>
      current === null
        ? null
        : (current - 1 + galleryImages.length) % galleryImages.length,
    );
  }

  function showNext() {
    setSelectedImage((current) =>
      current === null ? null : (current + 1) % galleryImages.length,
    );
  }

  return (
    <>
      <div className="page-top">
        <div className="container">
          <PageHeading
            eyebrow="Gallery"
            title="AC and service photos."
            description="Browse all our AC services with their related photos, plus product and cleaning references."
          />
        </div>
      </div>
      <section className="section">
        <div className="container">
          <p className="gallery-note">
            These supplied product and service photos are references; they are
            not presented as verified completed MYJISTE ENTERPRISE projects.
          </p>
          <div className="gallery-grid">
            {galleryImages.map((item, index) => (
              <div className="gallery-card" key={item.title}>
                <button
                  className="gallery-item"
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  aria-label={`View ${item.imageLabel.toLowerCase()}: ${item.title}`}
                >
                  <img src={item.image} alt={item.alt} loading="lazy" />
                  <span className="gallery-caption">
                    <span><small>{item.category}</small><strong>{item.title}</strong></span>
                    <span aria-hidden="true">View</span>
                  </span>
                  <span className="image-tag">{item.imageLabel}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      {selectedImage !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image"
          ref={lightboxRef}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedImage(null);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") setSelectedImage(null);
            if (event.key === "ArrowLeft") showPrevious();
            if (event.key === "ArrowRight") showNext();
          }}
          tabIndex={-1}
        >
          <button
            className="lightbox-close"
            type="button"
            aria-label="Close image"
            onClick={() => setSelectedImage(null)}
          >
            <X />
          </button>
          <button
            className="lightbox-arrow previous"
            type="button"
            aria-label="Previous image"
            onClick={showPrevious}
          >
            <ChevronLeft />
          </button>
          <figure>
            <img
              src={galleryImages[selectedImage].image}
              alt={galleryImages[selectedImage].alt}
            />
            <figcaption>
              {galleryImages[selectedImage].title} · {galleryImages[selectedImage].imageLabel}
            </figcaption>
          </figure>
          <button
            className="lightbox-arrow next"
            type="button"
            aria-label="Next image"
            onClick={showNext}
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  );
}
