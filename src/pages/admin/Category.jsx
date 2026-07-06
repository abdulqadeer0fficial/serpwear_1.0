import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaEdit, FaTrashAlt, FaTimes } from "react-icons/fa";
import axios from "axios";
import { API } from "../../api/config";

const Category = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Edit modal state
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({
    id: "",
    name: "",
    slug: "",
    description: "",
    status: "Active",
  });
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState("");
  const [editSuccess, setEditSuccess] = useState("");

  // Fetch all categories on mount
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API.getCategories);
      if (response.data.success) {
        setCategories(response.data.data);
      } else {
        setError("Failed to load categories.");
      }
    } catch (error) {
      setError("Server error. Make sure XAMPP is running.",error);
    } finally {
      setLoading(false);
    }
  };

  // Delete category
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    try {
      const response = await axios.post(API.deleteCategory, { id });
      if (response.data.success) {
        setCategories((prev) => prev.filter((cat) => cat.id !== id));
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      alert("Delete failed. Try again.", error);
    }
  };

  // Open edit modal with selected category data
  const handleEditClick = (cat) => {
    setEditData({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description || "",
      status: cat.status,
    });
    setEditError("");
    setEditSuccess("");
    setShowEditModal(true);
  };

  // Handle edit form input changes
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit edit
  const handleEditSubmit = async (e) => {
    e.preventDefault();

    if (!editData.name.trim()) {
      setEditError("Category name is required.");
      return;
    }

    setEditLoading(true);
    setEditError("");
    setEditSuccess("");

    try {
      const response = await axios.post(API.updateCategory, editData);

      if (response.data.success) {
        setEditSuccess("Category updated successfully!");

        // Update the row in the table without refetching
        setCategories((prev) =>
          prev.map((cat) =>
            cat.id === editData.id ? { ...cat, ...editData } : cat
          )
        );

        // Close modal after 1.2 seconds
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
        <h2 className="fw-bold mb-0">Category</h2>
        <Link
          to="/admin/category/add"
          className="btn d-flex align-items-center gap-2 text-white"
          style={{ backgroundColor: "#7c3aed" }}
        >
          <FaPlus size={14} /> Add Category
        </Link>
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-danger py-2 mb-3">{error}</div>
      )}

      {/* Categories Table */}
      <div className="rounded-3 p-3" style={{ backgroundColor: "#1a1a1a" }}>
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle mb-0">
            <thead>
              <tr style={{ borderColor: "#333" }}>
                <th>#</th>
                <th>Category Name</th>
                <th>Slug</th>
                <th>Description</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center text-secondary py-4">
                    Loading categories...
                  </td>
                </tr>
              ) : categories.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-secondary py-4">
                    No categories found.
                  </td>
                </tr>
              ) : (
                categories.map((cat, index) => (
                  <tr key={cat.id} style={{ borderColor: "#333" }}>
                    <td>{index + 1}</td>
                    <td className="fw-semibold">{cat.name}</td>
                    <td className="text-secondary">{cat.slug}</td>
                    <td className="text-secondary">
                      {cat.description ? cat.description.substring(0, 40) + (cat.description.length > 40 ? "..." : "") : "—"}
                    </td>
                    <td>
                      <span
                        className="badge rounded-pill"
                        style={{
                          backgroundColor: cat.status === "Active" ? "#1e7e34" : "#555",
                          color: "#fff",
                          fontSize: "0.75rem",
                        }}
                      >
                        {cat.status}
                      </span>
                    </td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-light me-2"
                        onClick={() => handleEditClick(cat)}
                      >
                        <FaEdit size={14} />
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(cat.id)}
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
            style={{ backgroundColor: "#1a1a1a", width: "100%", maxWidth: "460px" }}
          >
            {/* Modal Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold mb-0">Edit Category</h5>
              <FaTimes
                size={18}
                role="button"
                style={{ cursor: "pointer" }}
                onClick={() => setShowEditModal(false)}
              />
            </div>

            {editError && (
              <div className="alert alert-danger py-2 mb-3">{editError}</div>
            )}
            {editSuccess && (
              <div className="alert alert-success py-2 mb-3">{editSuccess}</div>
            )}

            <form onSubmit={handleEditSubmit} noValidate>

              {/* Name */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Category Name</label>
                <input
                  type="text"
                  name="name"
                  value={editData.name}
                  onChange={handleEditChange}
                  placeholder="e.g. Jackets"
                  className="form-control bg-dark text-light border-secondary"
                  required
                />
              </div>

              {/* Slug */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Slug</label>
                <input
                  type="text"
                  name="slug"
                  value={editData.slug}
                  onChange={handleEditChange}
                  placeholder="e.g. jackets"
                  className="form-control bg-dark text-light border-secondary"
                />
              </div>

              {/* Description */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Description</label>
                <textarea
                  name="description"
                  value={editData.description}
                  onChange={handleEditChange}
                  placeholder="Short description..."
                  rows="3"
                  className="form-control bg-dark text-light border-secondary"
                ></textarea>
              </div>

              {/* Status */}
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

export default Category;