import { useState, useEffect } from "react";
import { FaStar, FaTrashAlt, FaCheck, FaTimes } from "react-icons/fa";
import axios from "axios";
import { API } from "../../api/config";

const statusColors = {
  Approved: "#1e7e34",
  Pending:  "#ffc107",
  Rejected: "#dc3545",
};

const Rating = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all reviews on mount
  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API.getReviews);
      if (response.data.success) {
        setReviews(response.data.data);
      } else {
        setError("Failed to load reviews.");
      }
    } catch (err) {
      setError("Server error. Make sure XAMPP is running.");
    } finally {
      setLoading(false);
    }
  };

  // Update status (Approved or Rejected)
  const handleStatusUpdate = async (id, status) => {
    try {
      const response = await axios.post(API.updateReview, { id, status });
      if (response.data.success) {
        setReviews((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status } : r))
        );
      } else {
        alert(response.data.message);
      }
    } catch (err) {
      alert("Status update failed. Try again.");
    }
  };

  // Delete review
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;

    try {
      const response = await axios.post(API.deleteReview, { id });
      if (response.data.success) {
        setReviews((prev) => prev.filter((r) => r.id !== id));
      } else {
        alert(response.data.message);
      }
    } catch (err) {
      alert("Delete failed. Try again.");
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Rating & Review</h2>
        <span className="text-secondary">
          Total: {reviews.length} review{reviews.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-danger py-2 mb-3">{error}</div>
      )}

      {/* Reviews Table */}
      <div className="rounded-3 p-3" style={{ backgroundColor: "#1a1a1a" }}>
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle mb-0">
            <thead>
              <tr style={{ borderColor: "#333" }}>
                <th>#</th>
                <th>Product</th>
                <th>Customer</th>
                <th>Rating</th>
                <th>Comment</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center text-secondary py-4">
                    Loading reviews...
                  </td>
                </tr>
              ) : reviews.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center text-secondary py-4">
                    No reviews found.
                  </td>
                </tr>
              ) : (
                reviews.map((review, index) => (
                  <tr key={review.id} style={{ borderColor: "#333" }}>
                    <td>{index + 1}</td>
                    <td className="fw-semibold">
                      {review.product_name || "—"}
                    </td>
                    <td className="text-secondary">{review.customer_name}</td>
                    <td>
                      <div className="d-flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <FaStar
                            key={i}
                            size={14}
                            color={i < review.rating ? "#ffc107" : "#444"}
                            className="me-1"
                          />
                        ))}
                      </div>
                    </td>
                    <td
                      className="text-secondary"
                      style={{ maxWidth: "280px" }}
                    >
                      {review.comment
                        ? review.comment.length > 80
                          ? review.comment.substring(0, 80) + "..."
                          : review.comment
                        : "—"}
                    </td>
                    <td>
                      <span
                        className="badge rounded-pill"
                        style={{
                          backgroundColor: statusColors[review.status],
                          color: "#fff",
                          fontSize: "0.75rem",
                        }}
                      >
                        {review.status}
                      </span>
                    </td>
                    <td className="text-end">
                      {review.status !== "Approved" && (
                        <button
                          className="btn btn-sm btn-outline-success me-2"
                          onClick={() => handleStatusUpdate(review.id, "Approved")}
                          title="Approve"
                        >
                          <FaCheck size={14} />
                        </button>
                      )}
                      {review.status !== "Rejected" && (
                        <button
                          className="btn btn-sm btn-outline-warning me-2"
                          onClick={() => handleStatusUpdate(review.id, "Rejected")}
                          title="Reject"
                        >
                          <FaTimes size={14} />
                        </button>
                      )}
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(review.id)}
                        title="Delete"
                      >
                        <FaTrashAlt size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Rating;