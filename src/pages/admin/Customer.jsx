import { useState, useEffect } from "react";
import { FaSearch, FaEye, FaTrashAlt, FaTimes } from "react-icons/fa";
import axios from "axios";
import { API } from "../../api/config";

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // View modal state
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // Fetch customers on mount
  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API.getCustomers);
      if (response.data.success) {
        setCustomers(response.data.data);
      } else {
        setError("Failed to load customers.");
      }
    } catch (err) {
      setError("Server error. Make sure XAMPP is running.");
    } finally {
      setLoading(false);
    }
  };

  // Search filter
  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  // Delete customer
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this customer?")) return;

    try {
      const response = await axios.post(API.deleteCustomer, { id });
      if (response.data.success) {
        setCustomers((prev) => prev.filter((c) => c.id !== id));
      } else {
        alert(response.data.message);
      }
    } catch (err) {
      alert("Delete failed. Try again.");
    }
  };

  // Open view modal
  const handleView = (customer) => {
    setSelectedCustomer(customer);
    setShowViewModal(true);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Customers</h2>
        <span className="text-secondary">
          Total: {filteredCustomers.length} customer{filteredCustomers.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-danger py-2 mb-3">{error}</div>
      )}

      {/* Search */}
      <div className="position-relative mb-4" style={{ maxWidth: "350px" }}>
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="form-control bg-dark text-light border-secondary"
          style={{ paddingRight: "40px" }}
        />
        <FaSearch
          size={14}
          className="position-absolute text-secondary"
          style={{ top: "50%", right: "14px", transform: "translateY(-50%)" }}
        />
      </div>

      {/* Customers Table */}
      <div className="rounded-3 p-3" style={{ backgroundColor: "#1a1a1a" }}>
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle mb-0">
            <thead>
              <tr style={{ borderColor: "#333" }}>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Joined</th>
                <th>Role</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center text-secondary py-4">
                    Loading customers...
                  </td>
                </tr>
              ) : filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-secondary py-4">
                    No customers found.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((customer, index) => (
                  <tr key={customer.id} style={{ borderColor: "#333" }}>
                    <td>{index + 1}</td>
                    <td className="fw-semibold">{customer.name}</td>
                    <td className="text-secondary">{customer.email}</td>
                    <td className="text-secondary">
                      {customer.created_at
                        ? new Date(customer.created_at).toLocaleDateString()
                        : "—"}
                    </td>
                    <td>
                      <span
                        className="badge rounded-pill"
                        style={{
                          backgroundColor: customer.role === "admin" ? "#7c3aed" : "#1e7e34",
                          color: "#fff",
                          fontSize: "0.75rem",
                        }}
                      >
                        {customer.role === "admin" ? "Admin" : "User"}
                      </span>
                    </td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-light me-2"
                        onClick={() => handleView(customer)}
                        title="View"
                      >
                        <FaEye size={14} />
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(customer.id)}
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

      {/* View Customer Modal */}
      {showViewModal && selectedCustomer && (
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
              <h5 className="fw-bold mb-0">Customer Details</h5>
              <FaTimes
                size={18}
                role="button"
                style={{ cursor: "pointer" }}
                onClick={() => setShowViewModal(false)}
              />
            </div>

            {/* Avatar */}
            <div className="text-center mb-4">
              <div
                className="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold"
                style={{
                  width: "70px",
                  height: "70px",
                  backgroundColor: "#7c3aed",
                  color: "#fff",
                  fontSize: "1.8rem",
                }}
              >
                {selectedCustomer.name?.charAt(0).toUpperCase()}
              </div>
              <h5 className="fw-bold mt-2 mb-0">{selectedCustomer.name}</h5>
              <span
                className="badge rounded-pill mt-1"
                style={{
                  backgroundColor: selectedCustomer.role === "admin" ? "#7c3aed" : "#1e7e34",
                  color: "#fff",
                  fontSize: "0.75rem",
                }}
              >
                {selectedCustomer.role === "admin" ? "Admin" : "User"}
              </span>
            </div>

            {/* Details */}
            <div className="d-flex flex-column gap-3">
              <div className="d-flex justify-content-between border-bottom pb-2" style={{ borderColor: "#333" }}>
                <span className="text-secondary">ID</span>
                <span className="fw-semibold">#{selectedCustomer.id}</span>
              </div>
              <div className="d-flex justify-content-between border-bottom pb-2" style={{ borderColor: "#333" }}>
                <span className="text-secondary">Email</span>
                <span>{selectedCustomer.email}</span>
              </div>
              <div className="d-flex justify-content-between border-bottom pb-2" style={{ borderColor: "#333" }}>
                <span className="text-secondary">Role</span>
                <span className="text-capitalize">{selectedCustomer.role}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-secondary">Joined</span>
                <span>
                  {selectedCustomer.created_at
                    ? new Date(selectedCustomer.created_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "—"}
                </span>
              </div>
            </div>

            <button
              className="btn w-100 mt-4 text-white"
              style={{ backgroundColor: "#7c3aed" }}
              onClick={() => setShowViewModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Customers;