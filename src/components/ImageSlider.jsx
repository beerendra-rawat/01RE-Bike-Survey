import { useEffect, useState } from "react";
import "../styles/ImageSlider.css";

export default function ImageSlider() {
  const [images, setImages] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🔑 Put your Pexels API key here
  const PEXELS_API_KEY = "Hsy3lRi3gN0UAtkIEFXj0DvyCAHHXwkq3e1VSETbDLtTbfgUetSCVERt";

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch(
          "https://api.pexels.com/v1/search?query=royal%20enfield%20motorcycle&per_page=8",
          {
            headers: {
              Authorization: PEXELS_API_KEY,
            },
          }
        );

        if (!res.ok) {
          throw new Error("Failed to fetch images");
        }

        const data = await res.json();
        // take high quality landscape images
        const photos = data.photos.map((photo) => photo.src.landscape);
        setImages(photos);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Unable to load Royal Enfield images.");
        setLoading(false);
      }
    };

    fetchImages();
  }, [PEXELS_API_KEY]);

  // Auto-slide every 3 seconds
  useEffect(() => {
    if (images.length === 0) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [images]);

  const handlePrev = () => {
    if (images.length === 0) return;
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    if (images.length === 0) return;
    setIndex((prev) => (prev + 1) % images.length);
  };

  if (loading) {
    return <p className="re-slider-loading">Loading Royal Enfield bikes...</p>;
  }

  if (error) {
    return <p className="re-slider-error">{error}</p>;
  }

  if (images.length === 0) {
    return <p className="re-slider-error">No images found.</p>;
  }

  return (
    <div className="re-slider-wrapper">
      <h2 className="re-slider-title">Royal Enfield Bike Gallery</h2>

      <div className="re-slider-container">
        <img
          src={images[index]}
          alt={`Royal Enfield Bike ${index + 1}`}
          className="re-slider-img"
        />

        {/* Controls */}
        <button className="re-slider-btn prev" onClick={handlePrev}>
          ❮
        </button>
        <button className="re-slider-btn next" onClick={handleNext}>
          ❯
        </button>
      </div>

      {/* Dots */}
      <div className="re-slider-dots">
        {images.map((_, i) => (
          <span
            key={i}
            className={`re-slider-dot ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
          ></span>
        ))}
      </div>
    </div>
  );
}
