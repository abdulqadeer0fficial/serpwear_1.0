

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { z } from "zod";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { API } from "../../api/config";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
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

    const result = loginSchema.safeParse(formData);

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
      const response = await axios.post(API.login, {
        email: result.data.email,
        password: result.data.password,
      });

      if (response.data.success) {
        // Pass real user from DB into AuthContext
        login(response.data.user);

        if (response.data.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/shop");
        }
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

        <h2 className="fw-bold text-center mb-1">Welcome Back</h2>
        <p className="text-secondary text-center mb-4">Login to your E-store account</p>

        {serverError && (
          <div className="alert alert-danger text-center py-2 mb-3">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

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

          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="remember" />
              <label className="form-check-label text-secondary" htmlFor="remember">
                Remember me
              </label>
            </div>
            <span style={{ color: "#7c3aed", cursor: "pointer" }}>Forgot Password?</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn w-100 text-white fw-semibold mb-3"
            style={{ backgroundColor: "#7c3aed", padding: "10px" }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-center text-secondary mb-0">
            Don't have an account?{" "}
            <Link to="/register" className="fw-semibold text-decoration-none" style={{ color: "#7c3aed" }}>
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;