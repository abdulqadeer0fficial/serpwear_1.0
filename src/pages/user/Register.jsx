import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { z } from "zod";
import axios from "axios";
import { API } from "../../api/config";

const registerSchema = z
  .object({
    name: z
      .string()
      .min(1, "Full name is required")
      .min(3, "Name must be at least 3 characters"),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Enter a valid email address"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [serverError, setServerError] = useState("");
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

    const result = registerSchema.safeParse(formData);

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
    setLoading(true);

    try {
      const response = await axios.post(API.register, {
        name: result.data.name,
        email: result.data.email,
        password: result.data.password,
      });

      if (response.data.success) {
        setSuccessMessage(response.data.message);
        setFormData({ name: "", email: "", password: "", confirmPassword: "" });

        // Redirect to shop after 2 seconds
        setTimeout(() => {
          navigate("/shop");
        }, 2000);
      } else {
        setServerError(response.data.message);
      }
    } catch (error) {
      setServerError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
      <div className="bg-white border rounded-4 p-4 p-md-5 shadow-sm" style={{ width: "100%", maxWidth: "450px" }}>

        <h2 className="fw-bold text-center mb-1">Create Account</h2>
        <p className="text-secondary text-center mb-4">Register to start shopping at E-store</p>

        {/* Success Message */}
        {successMessage && (
          <div className="alert alert-success text-center py-2 mb-3">
            ✅ {successMessage} Redirecting...
          </div>
        )}

        {/* Server Error */}
        {serverError && (
          <div className="alert alert-danger text-center py-2 mb-3">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          {/* Full Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <div className="position-relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                style={{ paddingRight: "40px" }}
              />
              <span
                onClick={() => setShowPassword((prev) => !prev)}
                role="button"
                className="position-absolute"
                style={{ top: "50%", right: "12px", transform: "translateY(-50%)", color: "#888" }}
              >
                {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
              </span>
            </div>
            {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
          </div>

          {/* Confirm Password */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Confirm Password</label>
            <div className="position-relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                className={`form-control ${errors.confirmPassword ? "is-invalid" : ""}`}
                style={{ paddingRight: "40px" }}
              />
              <span
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                role="button"
                className="position-absolute"
                style={{ top: "50%", right: "12px", transform: "translateY(-50%)", color: "#888" }}
              >
                {showConfirmPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
              </span>
            </div>
            {errors.confirmPassword && <div className="invalid-feedback d-block">{errors.confirmPassword}</div>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn w-100 text-white fw-semibold mb-3"
            style={{ backgroundColor: "#7c3aed", padding: "10px" }}
          >
            {loading ? "Registering..." : "Register"}
          </button>

          <p className="text-center text-secondary mb-0">
            Already have an account?{" "}
            <Link to="/login" className="fw-semibold text-decoration-none" style={{ color: "#7c3aed" }}>
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;