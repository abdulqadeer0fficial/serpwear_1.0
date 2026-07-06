import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Replace these with your actual images
import slide1 from "../../assets/slider-1.png";
import slide2 from "../../assets/slider-2.png";
import slide3 from "../../assets/slider-3.png";

const images = [slide1, slide2, slide3];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  // Auto slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const goToPrev = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="position-relative w-100" style={{ height: "70vh", overflow: "hidden" }}>
      {/* Slides */}
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Slide ${index + 1}`}
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            objectFit: "cover",
            opacity: current === index ? 1 : 0,
            transition: "opacity 0.8s ease-in-out",
          }}
        />
      ))}

      {/* Left Arrow */}
      <button
        onClick={goToPrev}
        className="btn btn-light rounded-circle position-absolute top-50 start-0 translate-middle-y ms-3 d-flex align-items-center justify-content-center"
        style={{ width: "45px", height: "45px", zIndex: 2, opacity: 0.8 }}
      >
        <FaChevronLeft size={18} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={goToNext}
        className="btn btn-light rounded-circle position-absolute top-50 end-0 translate-middle-y me-3 d-flex align-items-center justify-content-center"
        style={{ width: "45px", height: "45px", zIndex: 2, opacity: 0.8 }}
      >
        <FaChevronRight size={18} />
      </button>

      {/* Indicators */}
      <div className="position-absolute bottom-0 start-50 translate-middle-x mb-3 d-flex gap-2" style={{ zIndex: 2 }}>
        {images.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrent(index)}
            role="button"
            className="rounded-circle"
            style={{
              width: "10px",
              height: "10px",
              backgroundColor: current === index ? "#fff" : "rgba(255,255,255,0.5)",
              cursor: "pointer",
              transition: "background-color 0.3s ease",
            }}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;