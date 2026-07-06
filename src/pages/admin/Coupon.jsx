import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaEdit, FaTrashAlt, FaTimes } from "react-icons/fa";
import axios from "axios";
import { API } from "../../api/config";

const Coupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Edit modal state
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({
    id: "",
    code: "",
    type: "Percentage",
    value: "",
    expiry: "",
    status: "Active",
  });
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState("");
  const [editSuccess, setEditSuccess] = useState("");

  // Fetch all coupons on mount
  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API.getCoupons);
      if (response.data.success) {
        setCoupons(response.data.data);
      } else {
        setError("Failed to load coupons.");
      }
    } catch (error) {
      setError("Server error. Make sure XAMPP is running.", error);
    } finally {
      setLoading(false);
    }
  };

  // Delete coupon
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this coupon?")) return;

    try {
      const response = await axios.post(API.deleteCoupon, { id });
      if (response.data.success) {
        setCoupons((prev) => prev.filter((c) => c.id !== id));
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      alert("Delete failed. Try again.", error);
    }
  };

  // Open edit modal with selected coupon data
  const handleEditClick = (coupon) => {
    setEditData({
      id: coupon.id,
      code: coupon.code,
      type: coupon.type,
      value: coupon.value,
      expiry: coupon.expiry,
      status: coupon.status,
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

    if (!editData.code.trim() || !editData.value || !editData.expiry) {
      setEditError("Code, value and expiry date are required.");
      return;
    }

    if (editData.type === "Percentage" && Number(editData.value) > 100) {
      setEditError("Percentage value cannot exceed 100.");
      return;
    }

    setEditLoading(true);
    setEditError("");
    setEditSuccess("");

    try {
      const response = await axios.post(API.updateCoupon || `${API.getCoupons.replace("get.php", "update.php")}`, {
        ...editData,
        value: Number(editData.value),
      });

      if (response.data.success) {
        setEditSuccess("Coupon updated successfully!");

        // Update the row in table without refetching
        setCoupons((prev) =>
          prev.map((c) =>
            c.id === editData.id ? { ...c, ...editData } : c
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
        <h2 className="fw-bold mb-0">Coupons</h2>
        <Link
          to="/admin/coupons/add"
          className="btn d-flex align-items-center gap-2 text-white"
          style={{ backgroundColor: "#7c3aed" }}
        >
          <FaPlus size={14} /> Add Coupon
        </Link>
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-danger py-2 mb-3">{error}</div>
      )}

      {/* Coupons Table */}
      <div className="rounded-3 p-3" style={{ backgroundColor: "#1a1a1a" }}>
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle mb-0">
            <thead>
              <tr style={{ borderColor: "#333" }}>
                <th>#</th>
                <th>Code</th>
                <th>Type</th>
                <th>Value</th>
                <th>Expiry Date</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center text-secondary py-4">
                    Loading coupons...
                  </td>
                </tr>
              ) : coupons.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center text-secondary py-4">
                    No coupons found.
                  </td>
                </tr>
              ) : (
                coupons.map((coupon, index) => (
                  <tr key={coupon.id} style={{ borderColor: "#333" }}>
                    <td>{index + 1}</td>
                    <td className="fw-semibold">{coupon.code}</td>
                    <td className="text-secondary">{coupon.type}</td>
                    <td>
                      {coupon.type === "Percentage"
                        ? `${coupon.value}%`
                        : `Rs ${coupon.value}`}
                    </td>
                    <td>{coupon.expiry}</td>
                    <td>
                      <span
                        className="badge rounded-pill"
                        style={{
                          backgroundColor: coupon.status === "Active" ? "#1e7e34" : "#555",
                          color: "#fff",
                          fontSize: "0.75rem",
                        }}
                      >
                        {coupon.status}
                      </span>
                    </td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-light me-2"
                        onClick={() => handleEditClick(coupon)}
                      >
                        <FaEdit size={14} />
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(coupon.id)}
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
              <h5 className="fw-bold mb-0">Edit Coupon</h5>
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

              {/* Coupon Code */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Coupon Code</label>
                <input
                  type="text"
                  name="code"
                  value={editData.code}
                  onChange={handleEditChange}
                  placeholder="e.g. SAVE20"
                  className="form-control bg-dark text-light border-secondary"
                  required
                />
              </div>

              {/* Type + Value */}
              <div className="row mb-3">
                <div className="col-6">
                  <label className="form-label fw-semibold">Discount Type</label>
                  <select
                    name="type"
                    value={editData.type}
                    onChange={handleEditChange}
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
                    value={editData.value}
                    onChange={handleEditChange}
                    placeholder={editData.type === "Percentage" ? "e.g. 20" : "e.g. 100"}
                    className="form-control bg-dark text-light border-secondary"
                    required
                  />
                </div>
              </div>

              {/* Expiry Date */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Expiry Date</label>
                <input
                  type="date"
                  name="expiry"
                  value={editData.expiry}
                  onChange={handleEditChange}
                  className="form-control bg-dark text-light border-secondary"
                  required
                />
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

export default Coupons;