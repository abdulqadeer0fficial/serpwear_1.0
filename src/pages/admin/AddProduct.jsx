import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaArrowLeft, FaImage } from "react-icons/fa";
import { z } from "zod";
import axios from "axios";
import { API } from "../../api/config";

const productSchema = z.object({
  name: z
    .string()
    .min(1, "Product name is required")
    .min(3, "Product name must be at least 3 characters"),
  category_id: z.string().min(1, "Category is required"),
  old_price: z
    .string()
    .min(1, "Old price is required")
    .refine((val) => Number(val) > 0, { message: "Old price must be greater than 0" }),
  new_price: z
    .string()
    .min(1, "New price is required")
    .refine((val) => Number(val) > 0, { message: "New price must be greater than 0" }),
  stock: z
    .string()
    .optional()
    .refine((val) => !val || Number(val) >= 0, { message: "Stock cannot be negative" }),
  description: z.string().optional(),
  status: z.string(),
});

const AddProduct = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category_id: "",
    old_price: "",
    new_price: "",
    stock: "",
    description: "",
    status: "Active",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(API.getCategories);
        if (response.data.success) {
          setCategories(response.data.data);
          const active = response.data.data.find((c) => c.status === "Active");
          if (active) {
            setFormData((prev) => ({ ...prev, category_id: String(active.id) }));
          }
        }
      } catch (error) {
        console.error("Failed to load categories.", error);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = productSchema.safeParse(formData);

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
      // Use FormData to send both text fields and image file
      const data = new FormData();
      data.append("name",        result.data.name);
      data.append("category_id", Number(result.data.category_id));
      data.append("old_price",   Number(result.data.old_price));
      data.append("new_price",   Number(result.data.new_price));
      data.append("stock",       Number(result.data.stock) || 0);
      data.append("description", result.data.description || "");
      data.append("status",      result.data.status);
      if (imageFile) {
        data.append("image", imageFile);
      }

      const response = await axios.post(API.addProduct, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.data.success) {
        setSuccessMessage(response.data.message);
        setFormData({
          name: "",
          category_id: categories[0]?.id ? String(categories[0].id) : "",
          old_price: "",
          new_price: "",
          stock: "",
          description: "",
          status: "Active",
        });
        setImageFile(null);
        setImagePreview(null);

        setTimeout(() => {
          navigate("/admin/products");
        }, 1500);
      } else {
        setServerError(response.data.message);
      }
    } catch (error) {
      setServerError("Server error. Make sure XAMPP is running.", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Add Product</h2>
        <Link
          to="/admin/products"
          className="d-flex align-items-center gap-2 text-decoration-none text-light"
        >
          <FaArrowLeft size={14} /> Back to Products
        </Link>
      </div>

      <div className="rounded-3 p-4" style={{ backgroundColor: "#1a1a1a", maxWidth: "600px" }}>

        {successMessage && (
          <div className="alert alert-success py-2 mb-3">
            ✅ {successMessage} Redirecting...
          </div>
        )}
        {serverError && (
          <div className="alert alert-danger py-2 mb-3">{serverError}</div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          {/* Product Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Product Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Premium Hoodie"
              className={`form-control bg-dark text-light border-secondary ${errors.name ? "is-invalid" : ""}`}
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          {/* Category */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Category</label>
            <select
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
              className={`form-select bg-dark text-light border-secondary ${errors.category_id ? "is-invalid" : ""}`}
            >
              <option value="">Select a category</option>
              {categories
                .filter((cat) => cat.status === "Active")
                .map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
            </select>
            {errors.category_id && (
              <div className="invalid-feedback d-block">{errors.category_id}</div>
            )}
          </div>

          {/* Old Price + New Price */}
          <div className="row mb-3">
            <div className="col-6">
              <label className="form-label fw-semibold">Old Price (Rs)</label>
              <input
                type="number"
                name="old_price"
                value={formData.old_price}
                onChange={handleChange}
                placeholder="e.g. 1200"
                className={`form-control bg-dark text-light border-secondary ${errors.old_price ? "is-invalid" : ""}`}
              />
              {errors.old_price && <div className="invalid-feedback">{errors.old_price}</div>}
            </div>
            <div className="col-6">
              <label className="form-label fw-semibold">New Price (Rs)</label>
              <input
                type="number"
                name="new_price"
                value={formData.new_price}
                onChange={handleChange}
                placeholder="e.g. 999"
                className={`form-control bg-dark text-light border-secondary ${errors.new_price ? "is-invalid" : ""}`}
              />
              {errors.new_price && <div className="invalid-feedback">{errors.new_price}</div>}
            </div>
          </div>

          {/* Stock */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Stock</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="e.g. 25"
              className={`form-control bg-dark text-light border-secondary ${errors.stock ? "is-invalid" : ""}`}
            />
            {errors.stock && <div className="invalid-feedback">{errors.stock}</div>}
          </div>

          {/* Product Image */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Product Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="form-control bg-dark text-light border-secondary"
            />
            {imagePreview && (
              <div className="mt-2">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="rounded-3"
                  style={{ width: "120px", height: "120px", objectFit: "cover" }}
                />
              </div>
            )}
            {!imagePreview && (
              <p className="text-secondary mt-1 mb-0" style={{ fontSize: "0.8rem" }}>
                <FaImage size={12} className="me-1" />
                No image selected — product will show placeholder
              </p>
            )}
          </div>

          {/* Description */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Description (optional)</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Short description about this product..."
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

          <div className="d-flex gap-2">
            <button
              type="submit"
              disabled={loading}
              className="btn flex-grow-1 text-white"
              style={{ backgroundColor: "#7c3aed" }}
            >
              {loading ? "Adding..." : "Add Product"}
            </button>
            <Link to="/admin/products" className="btn btn-outline-light">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;