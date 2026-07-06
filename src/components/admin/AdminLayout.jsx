import { Outlet } from "react-router-dom";
import { FaSearch, FaMoon } from "react-icons/fa";
import AdminSidebar from "./AdminSidebar";

const AdminLayout = () => {
  return (
    <div className="d-flex" style={{ backgroundColor: "#0d0d0d", minHeight: "100vh" }}>

      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex-grow-1 text-light">

        {/* Topbar */}
        <div
          className="d-flex align-items-center justify-content-between px-4 py-3 border-bottom"
          style={{ borderColor: "#222" }}
        >
          <div className="position-relative" style={{ width: "350px" }}>
            <input
              type="text"
              placeholder="Search..."
              className="form-control bg-dark text-light border-secondary"
              style={{ paddingRight: "40px" }}
            />
            <FaSearch
              size={14}
              className="position-absolute text-secondary"
              style={{ top: "50%", right: "14px", transform: "translateY(-50%)" }}
            />
          </div>

          <div className="d-flex align-items-center gap-3">
            <FaMoon size={18} className="text-light" role="button" />
            <div
              className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
              style={{ width: "40px", height: "40px", backgroundColor: "#7c3aed", color: "#fff" }}
            >
              VA
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;