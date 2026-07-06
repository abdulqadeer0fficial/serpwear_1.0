import { useState, useEffect } from "react";
import { FaEye, FaTrashAlt, FaTimes } from "react-icons/fa";
import axios from "axios";
import { API } from "../../api/config";

const statusTabs = ["All", "Pending", "Processing", "Shipped", "Delivered", "Cancelled", "Unverified"];

const statusColors = {
  Pending:    "#0d6efd",
  Processing: "#ffc107",
  Shipped:    "#0dcaf0",
  Delivered:  "#1e7e34",
  Cancelled:  "#dc3545",
  Unverified: "#fd7e14",
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("All");

  // View modal state
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Status update state
  const [updatingId, setUpdatingId] = useState(null);

  // Fetch all orders on mount
  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API.getOrders);
      if (response.data.success) {
        setOrders(response.data.data);
      } else {
        setError("Failed to load orders.");
      }
    } catch (err) {
      setError("Server error. Make sure XAMPP is running.");
    } finally {
      setLoading(false);
    }
  };

  // Filter orders by active tab
  const filteredOrders =
    activeTab === "All"
      ? orders
      : orders.filter((order) => order.status === activeTab);

  // Update order status
  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      const response = await axios.post(API.updateOrderStatus, {
        id,
        status: newStatus,
      });

      if (response.data.success) {
        setOrders((prev) =>
          prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
        );
      } else {
        alert(response.data.message);
      }
    } catch (err) {
      alert("Status update failed. Try again.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete order
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;

    try {
      const response = await axios.post(API.deleteOrder, { id });
      if (response.data.success) {
        setOrders((prev) => prev.filter((o) => o.id !== id));
      } else {
        alert(response.data.message);
      }
    } catch (err) {
      alert("Delete failed. Try again.");
    }
  };

  // Open view modal
  const handleView = (order) => {
    setSelectedOrder(order);
    setShowViewModal(true);
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Orders</h2>
        <span className="text-secondary">
          Total: {filteredOrders.length} order{filteredOrders.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-danger py-2 mb-3">{error}</div>
      )}

      {/* Status Tabs */}
      <div className="d-flex flex-wrap gap-2 mb-4">
        {statusTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="btn btn-sm"
            style={{
              backgroundColor: activeTab === tab ? "#7c3aed" : "#1a1a1a",
              color: "#fff",
              border: "1px solid #333",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="rounded-3 p-3" style={{ backgroundColor: "#1a1a1a" }}>
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle mb-0">
            <thead>
              <tr style={{ borderColor: "#333" }}>
                <th>Order Id</th>
                <th>Payment Id</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Status</th>
                <th>Amount</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center text-secondary py-4">
                    Loading orders...
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center text-secondary py-4">
                    No orders found{activeTab !== "All" ? ` for "${activeTab}"` : ""}.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} style={{ borderColor: "#333" }}>
                    <td className="fw-semibold" style={{ fontSize: "0.85rem" }}>
                      {order.order_id}
                    </td>
                    <td className="text-secondary" style={{ fontSize: "0.85rem" }}>
                      {order.payment_id || "—"}
                    </td>
                    <td>{order.customer_name || "—"}</td>
                    <td>{order.items}</td>
                    <td>
                      {/* Inline status dropdown */}
                      <select
                        value={order.status}
                        disabled={updatingId === order.id}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className="form-select form-select-sm bg-dark text-white border-0"
                        style={{
                          backgroundColor: statusColors[order.status],
                          color: "#fff",
                          fontSize: "0.75rem",
                          width: "130px",
                          borderRadius: "20px",
                          padding: "3px 8px",
                          cursor: "pointer",
                        }}
                      >
                        {statusTabs
                          .filter((s) => s !== "All")
                          .map((s) => (
                            <option key={s} value={s} style={{ backgroundColor: "#1a1a1a" }}>
                              {updatingId === order.id ? "Updating..." : s}
                            </option>
                          ))}
                      </select>
                    </td>
                    <td>Rs {order.amount}</td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-light me-2"
                        onClick={() => handleView(order)}
                        title="View"
                      >
                        <FaEye size={14} />
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(order.id)}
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

      {/* View Order Modal */}
      {showViewModal && selectedOrder && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ backgroundColor: "rgba(0,0,0,0.7)", zIndex: 1050 }}
        >
          <div
            className="rounded-4 p-4"
            style={{ backgroundColor: "#1a1a1a", width: "100%", maxWidth: "500px" }}
          >
            {/* Modal Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold mb-0">Order Details</h5>
              <FaTimes
                size={18}
                role="button"
                style={{ cursor: "pointer" }}
                onClick={() => setShowViewModal(false)}
              />
            </div>

            {/* Order Info */}
            <div className="d-flex flex-column gap-3">
              <div className="d-flex justify-content-between border-bottom pb-2" style={{ borderColor: "#333" }}>
                <span className="text-secondary">Order ID</span>
                <span className="fw-semibold" style={{ fontSize: "0.85rem" }}>
                  {selectedOrder.order_id}
                </span>
              </div>
              <div className="d-flex justify-content-between border-bottom pb-2" style={{ borderColor: "#333" }}>
                <span className="text-secondary">Payment ID</span>
                <span style={{ fontSize: "0.85rem" }}>
                  {selectedOrder.payment_id || "—"}
                </span>
              </div>
              <div className="d-flex justify-content-between border-bottom pb-2" style={{ borderColor: "#333" }}>
                <span className="text-secondary">Customer</span>
                <span>{selectedOrder.customer_name || "—"}</span>
              </div>
              <div className="d-flex justify-content-between border-bottom pb-2" style={{ borderColor: "#333" }}>
                <span className="text-secondary">Email</span>
                <span>{selectedOrder.customer_email || "—"}</span>
              </div>
              <div className="d-flex justify-content-between border-bottom pb-2" style={{ borderColor: "#333" }}>
                <span className="text-secondary">Items</span>
                <span>{selectedOrder.items}</span>
              </div>
              <div className="d-flex justify-content-between border-bottom pb-2" style={{ borderColor: "#333" }}>
                <span className="text-secondary">Amount</span>
                <span className="fw-bold" style={{ color: "#7c3aed" }}>
                  Rs {selectedOrder.amount}
                </span>
              </div>
              <div className="d-flex justify-content-between border-bottom pb-2" style={{ borderColor: "#333" }}>
                <span className="text-secondary">Status</span>
                <span
                  className="badge rounded-pill"
                  style={{
                    backgroundColor: statusColors[selectedOrder.status],
                    color: "#fff",
                    fontSize: "0.75rem",
                  }}
                >
                  {selectedOrder.status}
                </span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-secondary">Date</span>
                <span>{new Date(selectedOrder.created_at).toLocaleDateString()}</span>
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

export default Orders;