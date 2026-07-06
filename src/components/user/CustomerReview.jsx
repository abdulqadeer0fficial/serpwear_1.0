import { useState, useEffect } from "react";
import { BsChatQuoteFill } from "react-icons/bs";
import { FaStar } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    text: "A highly professional service. Their team communicated clearly at every step. Absolutely worth the investment.",
    name: "Charlotte Wilson",
    rating: 5,
  },
  {
    id: 2,
    text: "Good overall performance. The pricing felt fair for what was offered. I'm pleased with the final outcome.",
    name: "Benjamin Taylor",
    rating: 4,
  },
  {
    id: 3,
    text: "This service exceeded my expectations. The team delivered everything on time. I highly recommend trying it out.",
    name: "Sophia Martinez",
    rating: 5,
  },
  {
    id: 4,
    text: "Friendly staff and quick turnaround. The quality was better than I expected for the price point.",
    name: "James Anderson",
    rating: 5,
  },
  {
    id: 5,
    text: "Decent experience overall. A few minor delays but the final result made up for it.",
    name: "Olivia Brown",
    rating: 4,
  },
  {
    id: 6,
    text: "Excellent communication from start to finish. They really listened to what I needed and delivered.",
    name: "Liam Johnson",
    rating: 5,
  },
  {
    id: 7,
    text: "Solid quality and fair pricing. Would definitely consider using this service again in the future.",
    name: "Emma Davis",
    rating: 4,
  },
  {
    id: 8,
    text: "The whole process was smooth and stress-free. Customer support was responsive whenever I had questions.",
    name: "Noah Wilson",
    rating: 5,
  },
  {
    id: 9,
    text: "Great value for money. The end product matched exactly what was promised during the consultation.",
    name: "Ava Thomas",
    rating: 5,
  },
  {
    id: 10,
    text: "A pleasant experience from booking to delivery. Everything was handled professionally and on schedule.",
    name: "Ethan Moore",
    rating: 4,
  },
];

const CustomerReview = () => {
  const [current, setCurrent] = useState(0);
  const totalSlides = reviews.length;

  // Auto-slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % totalSlides);
    }, 4000);
    return () => clearInterval(interval);
  }, [totalSlides]);

  // Get 3 visible reviews starting at "current" (wrapping around)
  const getVisibleReviews = () => {
    return [0, 1, 2].map((offset) => reviews[(current + offset) % totalSlides]);
  };

  return (
    <div className="w-100 my-5" style={{ paddingLeft: "10%", paddingRight: "10%" }}>

      {/* Heading */}
      <h2 className="text-center fw-bold mb-5">Customer Review</h2>

      {/* Review Cards */}
      <div className="row g-4">
        {getVisibleReviews().map((review) => (
          <div className="col-12 col-md-4" key={review.id}>
            <div className="review-card border rounded-3 p-4 h-100 fade-in">
              <BsChatQuoteFill size={28} className="mb-3 text-dark" />
              <p className="text-secondary mb-4">{review.text}</p>
              <h6 className="fw-bold mb-2">{review.name}</h6>
              <div>
                {Array.from({ length: 5 }).map((_, index) => (
                  <FaStar
                    key={index}
                    size={16}
                    color={index < review.rating ? "#ffc107" : "#e4e5e9"}
                    className="me-1"
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dot Indicators */}
      <div className="d-flex justify-content-center align-items-center gap-2 mt-4">
        {reviews.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrent(index)}
            role="button"
            className="rounded-circle"
            style={{
              width: index === current ? "10px" : "8px",
              height: index === current ? "10px" : "8px",
              backgroundColor: index === current ? "#333" : "#ccc",
              display: "inline-block",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          ></span>
        ))}
      </div>

      {/* Styles */}
      <style>{`
        .review-card {
          transition: box-shadow 0.3s ease;
        }
        .review-card:hover {
          box-shadow: 0 4px 16px rgba(0,0,0,0.06);
        }
        .fade-in {
          animation: fadeIn 0.6s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default CustomerReview;