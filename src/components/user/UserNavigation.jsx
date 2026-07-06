import { Link, useNavigate } from "react-router-dom";
import {
  FaShoppingBag,
  FaSearch,
  FaShoppingCart,
  FaUserCircle,
  FaTimes,
} from "react-icons/fa";
import { useState } from "react";
import { useCart } from "../../context/CartContext";

const UserNavigation = () => {
    const { cartCount } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    navigate(`/search?q=${searchTerm}`);
    setSearchTerm("");
    setShowSearch(false);
  };

  const toggleSearch = () => {
    setShowSearch((prev) => !prev);
    if (showSearch) setSearchTerm("");
  };

  return (
    <header className="bg-white border-bottom shadow-sm sticky-top">
      <div className="container-fluid px-4">
        <div className="d-flex align-items-center justify-content-between" style={{ height: "80px" }}>

          {/* Logo */}
          <Link
            to="/"
            className="d-flex align-items-center gap-2 text-black text-decoration-none flex-shrink-0"
          >
            <FaShoppingBag size={36} className="text-primary" />
            <h1 className="fs-2 fw-semibold mb-0 font-serif">E-store</h1>
          </Link>

          {/* Navigation Links */}
          <nav className="d-none d-lg-block">
            <ul className="d-flex align-items-center gap-4 list-unstyled mb-0">
              <li>
                <Link to="/" className="nav-link text-dark">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="nav-link text-dark">
                  About
                </Link>
              </li>
              <li>
                <Link to="/shop" className="nav-link text-dark">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/tshirt" className="nav-link text-dark">
                  T-shirt
                </Link>
              </li>
              <li>
                <Link to="/hoodies" className="nav-link text-dark">
                  Hoodies
                </Link>
              </li>
              <li>
                <Link to="/oversized" className="nav-link text-dark">
                  Oversized
                </Link>
              </li>
            </ul>
          </nav>

          {/* Right Side */}
          <div className="d-flex align-items-center gap-3 flex-shrink-0">

            {/* Search */}
            <form onSubmit={handleSearch} className="d-flex align-items-center">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-control search-input"
                style={{
                  width: showSearch ? "200px" : "0px",
                  opacity: showSearch ? 1 : 0,
                  padding: showSearch ? "0.375rem 0.75rem" : "0.375rem 0",
                  border: showSearch ? "1px solid #ced4da" : "none",
                  marginRight: showSearch ? "0.5rem" : "0",
                  transition: "all 0.3s ease-in-out",
                  overflow: "hidden",
                }}
              />
              <button
                type="button"
                onClick={toggleSearch}
                className="btn btn-link text-dark p-0"
              >
                {showSearch ? <FaTimes size={20} /> : <FaSearch size={20} />}
              </button>
            </form>

            {/* Cart */}
            <Link to="/cart" className="position-relative text-dark">
              <FaShoppingCart size={24} />
             <span className="absolute -top-3 -right-3 bg-red-500 ...">
  {cartCount}
</span>
            </Link>

            {/* Profile/Login */}
            <Link to="/login" className="text-dark">
              <FaUserCircle size={28} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default UserNavigation;