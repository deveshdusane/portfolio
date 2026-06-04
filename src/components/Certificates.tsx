import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MdClose } from "react-icons/md";
import "./styles/Certificates.css";

interface Certificate {
  title: string;
  issuer: string;
  image?: string;
}

const certificates: Certificate[] = [
  {
    title: "Unity Certified Associate: Programmer",
    issuer: "Unity Technologies",
    image: "/images/cert-unity-associate.png",
  },
  {
    title: "Google Play x Unity Game Developer Training (Top Scorer)",
    issuer: "Google Play & Unity — AI Impact Summit India",
    image: "/images/cert-google-unity.png",
  },
];

const Certificates = () => {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const closeLightbox = useCallback(() => setActiveImage(null), []);

  useEffect(() => {
    if (!activeImage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeImage, closeLightbox]);

  return (
    <div className="certificates-section section-container" id="certificates">
      <div className="certificates-container">
        <h2>
          My <span>Certificates</span>
        </h2>

        <div className="cert-grid">
          {certificates.map((cert, index) => (
            <div
              className={`cert-card ${cert.image ? "cert-card-clickable" : ""}`}
              key={index}
              onClick={() => cert.image && setActiveImage(cert.image)}
              data-cursor={cert.image ? "disable" : undefined}
            >
              {cert.image && (
                <div className="cert-thumb">
                  <img src={cert.image} alt={cert.title} loading="lazy" />
                  <span className="cert-thumb-overlay">View</span>
                </div>
              )}
              <div className="cert-info">
                <h4>{cert.title}</h4>
                <p className="cert-issuer">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeImage &&
        createPortal(
          <div className="cert-lightbox" onClick={closeLightbox}>
            <button
              className="cert-lightbox-close"
              onClick={closeLightbox}
              aria-label="Close"
              data-cursor="disable"
            >
              <MdClose />
            </button>
            <img
              src={activeImage}
              alt="Certificate"
              className="cert-lightbox-img"
              onClick={(e) => e.stopPropagation()}
            />
          </div>,
          document.body
        )}
    </div>
  );
};

export default Certificates;
