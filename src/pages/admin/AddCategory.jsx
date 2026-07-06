import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { z } from "zod";
import axios from "axios";
import { API } from "../../api/config";

// Validation Schema
const categorySchema = z.object({
  name: z
    .string()
    .min(1, "Category name is required")
    .min(3, "Category name must be at least 3 characters"),
  slug: z.string().optional(),
  description: z.string().optional(),
  status: z.string(),
});

const AddCategory = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    status: "Active",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = categorySchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors = {};
      result.error.issues.forEach((issue) => {
        fieldErrors[issue.path[0]] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setServerError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const response = await axios.post(API.addCategory, {
        name: result.data.name,
        slug: result.data.slug || result.data.name.toLowerCase().replace(/\s+/g, "-"),
        description: result.data.description || "",
        status: result.data.status,
      });

      if (response.data.success) {
        setSuccessMessage(response.data.message);
        setFormData({ name: "", slug: "", description: "", status: "Active" });

        // Redirect after 1.5 seconds
        setTimeout(() => {
          navigate("/admin/category");
        }, 1500);
      } else {
        setServerError(response.data.message);
      }
    } catch (err) {
      setServerError("Server error. Make sure XAMPP is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Add Category</h2>
        <Link
          to="/admin/category"
          className="d-flex align-items-center gap-2 text-decoration-none text-light"
        >
          <FaArrowLeft size={14} /> Back to Categories
        </Link>
      </div>

      {/* Form Card */}
      <div className="rounded-3 p-4" style={{ backgroundColor: "#1a1a1a", maxWidth: "600px" }}>

        {/* Success Message */}
        {successMessage && (
          <div className="alert alert-success py-2 mb-3">
            ✅ {successMessage} Redirecting...
          </div>
        )}

        {/* Server Error */}
        {serverError && (
          <div className="alert alert-danger py-2 mb-3">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          {/* Category Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Category Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Jackets"
              className={`form-control bg-dark text-light border-secondary ${errors.name ? "is-invalid" : ""}`}
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          {/* Slug */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Slug (optional)</label>
            <input
              type="text"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              placeholder="e.g. jackets (auto-generated if empty)"
              className="form-control bg-dark text-light border-secondary"
            />
          </div>

          {/* Description */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Description (optional)</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Short description about this category..."
              rows="4"
              className="form-control bg-dark text-light border-secondary"
            ></textarea>
          </div>

          {/* Status */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="form-select bg-dark text-light border-secondary"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {/* Submit */}
          <div className="d-flex gap-2">
            <button
              type="submit"
              disabled={loading}
              className="btn flex-grow-1 text-white"
              style={{ backgroundColor: "#7c3aed" }}
            >
              {loading ? "Adding..." : "Add Category"}
            </button>
            <Link to="/admin/category" className="btn btn-outline-light">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCategory;