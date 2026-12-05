import { useCallback, useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes, FaSearchPlus } from "react-icons/fa";
import PageBanner from "./PageBanner";
import "./Gallery.css";

/*
  Photos public/images/gallery/ folder me rakho aur yahan naam likho.
  Photo add karni ho to bas ek line aur jod do.
*/
const PHOTOS = [
  { src: "/images/gallery/gallery-1.jpg", alt: "Certificate distribution" },
  { src: "/images/gallery/gallery-2.jpg", alt: "Audit at client site" },
  { src: "/images/gallery/gallery-3.jpg", alt: "Team meeting" },
  { src: "/images/gallery/gallery-4.jpg", alt: "ISO training session" },
  { src: "/images/gallery/gallery-5.jpg", alt: "Award ceremony" },
  { src: "/images/gallery/gallery-6.jpg", alt: "Client visit" },
  { src: "/images/gallery/gallery-7.jpg", alt: "Office" },
  { src: "/images/gallery/gallery-8.jpg", alt: "Event" },
];

export default function Gallery() {
  const [open, setOpen] = useState(null); // kholi gayi photo ka index

  const close = useCallback(() => setOpen(null), []);
  const prev = useCallback(
    () => setOpen((i) => (i === null ? i : (i - 1 + PHOTOS.length) % PHOTOS.length)),
    []
  );
  const next = useCallback(
    () => setOpen((i) => (i === null ? i : (i + 1) % PHOTOS.length)),
    []
  );

  // Keyboard: Esc band, left/right arrow se photo badlo
  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, prev, next]);

  return (
    <div className="gl-page">
      <PageBanner title="Gallery" />

      <section className="gl-content container">
        <div className="gl-heading">
          <span>OUR MOMENTS</span>
          <h2>Photo Gallery</h2>
          <div className="gl-line"></div>
        </div>

        <div className="row g-4">
          {PHOTOS.map((photo, i) => (
            <div className="col-sm-6 col-lg-4 col-xl-3" key={photo.src}>
              <button
                type="button"
                className="gl-thumb"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${photo.alt}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
                <span className="gl-thumb__overlay">
                  <FaSearchPlus />
                </span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {open !== null && (
        <div
          className="gl-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={close}
        >
          <button type="button" className="gl-btn gl-btn--close" onClick={close} aria-label="Close">
            <FaTimes />
          </button>
          <button
            type="button"
            className="gl-btn gl-btn--prev"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous photo"
          >
            <FaChevronLeft />
          </button>

          <figure className="gl-figure" onClick={(e) => e.stopPropagation()}>
            <img src={PHOTOS[open].src} alt={PHOTOS[open].alt} />
            <figcaption>
              {PHOTOS[open].alt} &nbsp;·&nbsp; {open + 1} / {PHOTOS.length}
            </figcaption>
          </figure>

          <button
            type="button"
            className="gl-btn gl-btn--next"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next photo"
          >
            <FaChevronRight />
          </button>
        </div>
      )}
    </div>
  );
}