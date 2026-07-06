import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  MdDashboard,
  MdCategory,
  MdInventory2,
  MdLocalOffer,
  MdShoppingBag,
  MdPeople,
  MdStarRate,
  MdPermMedia,
  MdKeyboardArrowDown,
  MdKeyboardArrowRight,
} from "react-icons/md";
import { FaShoppingBag } from "react-icons/fa";

const AdminSidebar = () => {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div
      className="d-flex flex-column text-light p-3"
      style={{
        width: "280px",
        minHeight: "100vh",
        backgroundColor: "#121212",
        position: "sticky",
        top: 0,
      }}
    >
      {/* Logo */}
      <Link
        to="/admin"
        className="d-flex align-items-center gap-2 text-decoration-none text-light mb-4 px-2"
      >
        <FaShoppingBag size={28} style={{ color: "#7c3aed" }} />
        <h2 className="fs-3 fw-semibold mb-0 font-serif">E-store</h2>
      </Link>

      {/* Nav Links */}
      <ul className="list-unstyled d-flex flex-column gap-1">

        {/* Dashboard */}
        <li>
          <Link
            to="/admin"
            className={`sidebar-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 text-decoration-none ${
              isActive("/admin") ? "active-link" : "text-light"
            }`}
          >
            <MdDashboard size={20} />
            <span className="fw-semibold">Dashboard</span>
          </Link>
        </li>

        {/* Category */}
        <li>
          <div
            role="button"
            onClick={() => toggleMenu("category")}
            className="sidebar-link d-flex align-items-center justify-content-between px-3 py-2 rounded-3 text-light"
          >
            <span className="d-flex align-items-center gap-3 fw-semibold">
              <MdCategory size={20} />
              Category
            </span>
            {openMenu === "category" ? (
              <MdKeyboardArrowDown size={18} />
            ) : (
              <MdKeyboardArrowRight size={18} />
            )}
          </div>
          {openMenu === "category" && (
            <ul className="list-unstyled ps-5 mt-1 d-flex flex-column gap-1">
              <li>
                <Link to="/admin/category" className="sidebar-sublink text-decoration-none d-block py-1">
                  All Categories
                </Link>
              </li>
              <li>
                <Link to="/admin/category/add" className="sidebar-sublink text-decoration-none d-block py-1">
                  Add Category
                </Link>
              </li>
            </ul>
          )}
        </li>

        {/* Products */}
        <li>
          <div
            role="button"
            onClick={() => toggleMenu("products")}
            className="sidebar-link d-flex align-items-center justify-content-between px-3 py-2 rounded-3 text-light"
          >
            <span className="d-flex align-items-center gap-3 fw-semibold">
              <MdInventory2 size={20} />
              Products
            </span>
            {openMenu === "products" ? (
              <MdKeyboardArrowDown size={18} />
            ) : (
              <MdKeyboardArrowRight size={18} />
            )}
          </div>
          {openMenu === "products" && (
            <ul className="list-unstyled ps-5 mt-1 d-flex flex-column gap-1">
              <li>
                <Link to="/admin/products" className="sidebar-sublink text-decoration-none d-block py-1">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/admin/products/add" className="sidebar-sublink text-decoration-none d-block py-1">
                  Add Product
                </Link>
              </li>
            </ul>
          )}
        </li>

        {/* Coupons */}
        <li>
          <div
            role="button"
            onClick={() => toggleMenu("coupons")}
            className="sidebar-link d-flex align-items-center justify-content-between px-3 py-2 rounded-3 text-light"
          >
            <span className="d-flex align-items-center gap-3 fw-semibold">
              <MdLocalOffer size={20} />
              Coupons
            </span>
            {openMenu === "coupons" ? (
              <MdKeyboardArrowDown size={18} />
            ) : (
              <MdKeyboardArrowRight size={18} />
            )}
          </div>
          {openMenu === "coupons" && (
            <ul className="list-unstyled ps-5 mt-1 d-flex flex-column gap-1">
              <li>
                <Link to="/admin/coupons" className="sidebar-sublink text-decoration-none d-block py-1">
                  All Coupons
                </Link>
              </li>
              <li>
                <Link to="/admin/coupons/add" className="sidebar-sublink text-decoration-none d-block py-1">
                  Add Coupon
                </Link>
              </li>
            </ul>
          )}
        </li>

        {/* Orders */}
        <li>
          <Link
            to="/admin/orders"
            className={`sidebar-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 text-decoration-none ${
              isActive("/admin/orders") ? "active-link" : "text-light"
            }`}
          >
            <MdShoppingBag size={20} />
            <span className="fw-semibold">Orders</span>
          </Link>
        </li>

        {/* Customers */}
        <li>
          <Link
            to="/admin/customers"
            className={`sidebar-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 text-decoration-none ${
              isActive("/admin/customers") ? "active-link" : "text-light"
            }`}
          >
            <MdPeople size={20} />
            <span className="fw-semibold">Customers</span>
          </Link>
        </li>

        {/* Rating & Review */}
        <li>
          <Link
            to="/admin/reviews"
            className={`sidebar-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 text-decoration-none ${
              isActive("/admin/reviews") ? "active-link" : "text-light"
            }`}
          >
            <MdStarRate size={20} />
            <span className="fw-semibold">Rating & Review</span>
          </Link>
        </li>

        {/* Media */}
        <li>
          <Link
            to="/admin/media"
            className={`sidebar-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 text-decoration-none ${
              isActive("/admin/media") ? "active-link" : "text-light"
            }`}
          >
            <MdPermMedia size={20} />
            <span className="fw-semibold">Media</span>
          </Link>
        </li>
      </ul>

      {/* Styles */}
      <style>{`
        .sidebar-link {
          transition: background-color 0.2s ease;
          cursor: pointer;
        }
        .sidebar-link:hover {
          background-color: #1f1f1f;
          color: #fff;
        }
        .active-link {
          background-color: #7c3aed;
          color: #fff !important;
        }
        .sidebar-sublink {
          color: #aaa;
          font-size: 0.9rem;
          transition: color 0.2s ease;
        }
        .sidebar-sublink:hover {
          color: #fff;
        }
      `}</style>
    </div>
  );
};

export default AdminSidebar;