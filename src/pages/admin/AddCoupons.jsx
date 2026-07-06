import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { z } from "zod";
import axios from "axios";
import { API } from "../../api/config";

// Validation Schema
const couponSchema = z.object({
  code: z
    .string()
    .min(1, "Coupon code is required")
    .min(3, "Coupon code must be at least 3 characters"),
  type: z.string(),
  value: z
    .string()
    .min(1, "Value is required")
    .refine((val) => Number(val) > 0, { message: "Value must be greater than 0" }),
  expiry: z
    .string()
    .min(1, "Expiry date is required")
    .refine((val) => new Date(val) > new Date(), {
      message: "Expiry date must be in the future",
    }),
  status: z.string(),
}).refine(
  (data) => data.type !== "Percentage" || Number(data.value) <= 100,
  {
    message: "Percentage value cannot exceed 100",
    path: ["value"],
  }
);

const AddCoupon = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    code: "",
    type: "Percentage",
    value: "",
    expiry: "",
    status: "Active",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Auto uppercase coupon code as user types
    setFormData((prev) => ({
      ...prev,
      [name]: name === "code" ? value.toUpperCase() : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = couponSchema.safeParse(formData);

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
      const response = await axios.post(API.addCoupon, {
        code:   result.data.code.toUpperCase(),
        type:   result.data.type,
        value:  Number(result.data.value),
        expiry: result.data.expiry,
        status: result.data.status,
      });

      if (response.data.success) {
        setSuccessMessage(response.data.message);
        setFormData({
          code: "",
          type: "Percentage",
          value: "",
          expiry: "",
          status: "Active",
        });

        // Redirect after 1.5 seconds
        setTimeout(() => {
          navigate("/admin/coupons");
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
        <h2 className="fw-bold mb-0">Add Coupon</h2>
        <Link
          to="/admin/coupons"
          className="d-flex align-items-center gap-2 text-decoration-none text-light"
        >
          <FaArrowLeft size={14} /> Back to Coupons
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

          {/* Coupon Code */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Coupon Code</label>
            <input
              type="text"
              name="code"
              value={formData.code}
              onChange={handleChange}
              placeholder="e.g. SAVE20"
              className={`form-control bg-dark text-light border-secondary ${errors.code ? "is-invalid" : ""}`}
            />
            {errors.code && <div className="invalid-feedback">{errors.code}</div>}
          </div>

          {/* Type + Value */}
          <div className="row mb-3">
            <div className="col-6">
              <label className="form-label fw-semibold">Discount Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="form-select bg-dark text-light border-secondary"
              >
                <option value="Percentage">Percentage (%)</option>
                <option value="Fixed">Fixed (Rs)</option>
              </select>
            </div>
            <div className="col-6">
              <label className="form-label fw-semibold">Value</label>
              <input
                type="number"
                name="value"
                value={formData.value}
                onChange={handleChange}
                placeholder={formData.type === "Percentage" ? "e.g. 20" : "e.g. 100"}
                className={`form-control bg-dark text-light border-secondary ${errors.value ? "is-invalid" : ""}`}
              />
              {errors.value && <div className="invalid-feedback">{errors.value}</div>}
            </div>
          </div>

          {/* Expiry Date */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Expiry Date</label>
            <input
              type="date"
              name="expiry"
              value={formData.expiry}
              onChange={handleChange}
              className={`form-control bg-dark text-light border-secondary ${errors.expiry ? "is-invalid" : ""}`}
            />
            {errors.expiry && (
              <div className="invalid-feedback d-block">{errors.expiry}</div>
            )}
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
              {loading ? "Adding..." : "Add Coupon"}
            </button>
            <Link to="/admin/coupons" className="btn btn-outline-light">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCoupon;