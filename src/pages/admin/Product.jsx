import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaEdit, FaTrashAlt, FaTimes } from "react-icons/fa";
import axios from "axios";
import { API, IMAGE_BASE_URL } from "../../api/config";

const PLACEHOLDER = "https://via.placeholder.com/60x60?text=No+Img";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({
    id: "",
    name: "",
    category_id: "",
    old_price: "",
    new_price: "",
    stock: "",
    description: "",
    status: "Active",
    image: "",
  });
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState("");
  const [editSuccess, setEditSuccess] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API.getProducts);
      if (response.data.success) {
        setProducts(response.data.data);
      } else {
        setError("Failed to load products.");
      }
    } catch (error) {
      setError("Server error. Make sure XAMPP is running.", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(API.getCategories);
      if (response.data.success) {
        setCategories(response.data.data);
      }
    } catch (error) {
      console.error("Failed to load categories.", error);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const response = await axios.post(API.deleteProduct, { id });
      if (response.data.success) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      alert("Delete failed. Try again.",error);
    }
  };

  const handleEditClick = (product) => {
    setEditData({
      id:          product.id,
      name:        product.name,
      category_id: product.category_id || "",
      old_price:   product.old_price,
      new_price:   product.new_price,
      stock:       product.stock,
      description: product.description || "",
      status:      product.status,
      image:       product.image || "",
    });
    setEditError("");
    setEditSuccess("");
    setShowEditModal(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();

    if (!editData.name.trim() || !editData.new_price) {
      setEditError("Product name and price are required.");
      return;
    }

    setEditLoading(true);
    setEditError("");
    setEditSuccess("");

    try {
      const response = await axios.post(API.updateProduct, {
        ...editData,
        old_price:   Number(editData.old_price),
        new_price:   Number(editData.new_price),
        stock:       Number(editData.stock),
        category_id: Number(editData.category_id),
      });

      if (response.data.success) {
        setEditSuccess("Product updated successfully!");

        const updatedCategory = categories.find(
          (c) => c.id === Number(editData.category_id)
        );

        setProducts((prev) =>
          prev.map((p) =>
            p.id === editData.id
              ? { ...p, ...editData, category_name: updatedCategory?.name || p.category_name }
              : p
          )
        );

        setTimeout(() => {
          setShowEditModal(false);
          setEditSuccess("");
        }, 1200);
      } else {
        setEditError(response.data.message);
      }
    } catch (error) {
      setEditError("Update failed. Try again.",error);
    } finally {
      setEditLoading(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Products</h2>
        <Link
          to="/admin/products/add"
          className="btn d-flex align-items-center gap-2 text-white"
          style={{ backgroundColor: "#7c3aed" }}
        >
          <FaPlus size={14} /> Add Product
        </Link>
      </div>

      {error && <div className="alert alert-danger py-2 mb-3">{error}</div>}

      {/* Products Table */}
      <div className="rounded-3 p-3" style={{ backgroundColor: "#1a1a1a" }}>
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle mb-0">
            <thead>
              <tr style={{ borderColor: "#333" }}>
                <th>#</th>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Old Price</th>
                <th>New Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="9" className="text-center text-secondary py-4">
                    Loading products...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center text-secondary py-4">
                    No products found.
                  </td>
                </tr>
              ) : (
                products.map((product, index) => (
                  <tr key={product.id} style={{ borderColor: "#333" }}>
                    <td>{index + 1}</td>

                    {/* ✅ Image in table row */}
                    <td>
                      <img
                        src={
                          product.image
                            ? `${IMAGE_BASE_URL}${product.image}`
                            : PLACEHOLDER
                        }
                        alt={product.name}
                        style={{
                          width: "55px",
                          height: "55px",
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                        onError={(e) => { e.target.src = PLACEHOLDER; }}
                      />
                    </td>

                    <td className="fw-semibold">{product.name}</td>
                    <td className="text-secondary">{product.category_name || "—"}</td>
                    <td>
                      <span className="text-decoration-line-through text-secondary">
                        Rs {product.old_price}
                      </span>
                    </td>
                    <td style={{ color: "#7c3aed" }}>Rs {product.new_price}</td>
                    <td>{product.stock}</td>
                    <td>
                      <span
                        className="badge rounded-pill"
                        style={{
                          backgroundColor: product.status === "Active" ? "#1e7e34" : "#555",
                          color: "#fff",
                          fontSize: "0.75rem",
                        }}
                      >
                        {product.status}
                      </span>
                    </td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-light me-2"
                        onClick={() => handleEditClick(product)}
                      >
                        <FaEdit size={14} />
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(product.id)}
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

      {/* Edit Modal */}
      {showEditModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ backgroundColor: "rgba(0,0,0,0.7)", zIndex: 1050 }}
        >
          <div
            className="rounded-4 p-4"
            style={{
              backgroundColor: "#1a1a1a",
              width: "100%",
              maxWidth: "520px",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold mb-0">Edit Product</h5>
              <FaTimes
                size={18}
                role="button"
                style={{ cursor: "pointer" }}
                onClick={() => setShowEditModal(false)}
              />
            </div>

            {editError   && <div className="alert alert-danger  py-2 mb-3">{editError}</div>}
            {editSuccess && <div className="alert alert-success py-2 mb-3">{editSuccess}</div>}

            {/* ✅ Current image preview in edit modal */}
            {editData.image && (
              <div className="mb-3 text-center">
                <p className="text-secondary mb-2" style={{ fontSize: "0.85rem" }}>
                  Current Image
                </p>
                <img
                  src={`${IMAGE_BASE_URL}${editData.image}`}
                  alt="Current product"
                  style={{
                    width: "100px",
                    height: "100px",
                    objectFit: "cover",
                    borderRadius: "10px",
                  }}
                  onError={(e) => { e.target.src = PLACEHOLDER; }}
                />
              </div>
            )}

            <form onSubmit={handleEditSubmit} noValidate>

              <div className="mb-3">
                <label className="form-label fw-semibold">Product Name</label>
                <input
                  type="text"
                  name="name"
                  value={editData.name}
                  onChange={handleEditChange}
                  placeholder="e.g. Premium Hoodie"
                  className="form-control bg-dark text-light border-secondary"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Category</label>
                <select
                  name="category_id"
                  value={editData.category_id}
                  onChange={handleEditChange}
                  className="form-select bg-dark text-light border-secondary"
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="row mb-3">
                <div className="col-6">
                  <label className="form-label fw-semibold">Old Price (Rs)</label>
                  <input
                    type="number"
                    name="old_price"
                    value={editData.old_price}
                    onChange={handleEditChange}
                    className="form-control bg-dark text-light border-secondary"
                  />
                </div>
                <div className="col-6">
                  <label className="form-label fw-semibold">New Price (Rs)</label>
                  <input
                    type="number"
                    name="new_price"
                    value={editData.new_price}
                    onChange={handleEditChange}
                    className="form-control bg-dark text-light border-secondary"
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Stock</label>
                <input
                  type="number"
                  name="stock"
                  value={editData.stock}
                  onChange={handleEditChange}
                  className="form-control bg-dark text-light border-secondary"
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Description (optional)</label>
                <textarea
                  name="description"
                  value={editData.description}
                  onChange={handleEditChange}
                  rows="3"
                  className="form-control bg-dark text-light border-secondary"
                ></textarea>
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Status</label>
                <select
                  name="status"
                  value={editData.status}
                  onChange={handleEditChange}
                  className="form-select bg-dark text-light border-secondary"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="d-flex gap-2">
                <button
                  type="submit"
                  disabled={editLoading}
                  className="btn flex-grow-1 text-white"
                  style={{ backgroundColor: "#7c3aed" }}
                >
                  {editLoading ? "Saving..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  className="btn btn-outline-light"
                  onClick={() => setShowEditModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;