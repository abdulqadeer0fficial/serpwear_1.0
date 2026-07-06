import { Link } from "react-router-dom";
import {
  FaShoppingBag,
  FaInstagram,
  FaWhatsapp,
  FaTiktok,
  FaTwitter,
} from "react-icons/fa";
import { IoLocationSharp, IoCall, IoMail } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="bg-light pt-5">

      <div className="w-100" style={{ paddingLeft: "10%", paddingRight: "10%" }}>
        <div className="row gy-4 pb-4">

          {/* BRAND */}
          <div className="col-12 col-lg-3">
            <Link
              to="/"
              className="d-flex align-items-center gap-2 text-black text-decoration-none mb-3"
            >
              <FaShoppingBag size={32} style={{ color: "#7c3aed" }} />
              <h2 className="fs-3 fw-semibold mb-0 font-serif">E-store</h2>
            </Link>

            <p className="text-secondary">
              E-store is your trusted destination for quality and convenience.
              From fashion to essentials, we bring everything you need right
              to your doorstep. Shop smart, live better — only at E-store.
            </p>
          </div>

          {/* CATEGORIES */}
          <div className="col-6 col-lg-2">
            <h6 className="fw-bold mb-3 text-uppercase">Categories</h6>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><Link to="/tshirt" className="footer-link text-secondary text-decoration-none">T-shirt</Link></li>
              <li><Link to="/hoodies" className="footer-link text-secondary text-decoration-none">Hoodies</Link></li>
              <li><Link to="/oversized" className="footer-link text-secondary text-decoration-none">Oversized</Link></li>
              <li><Link to="/full-sleeves" className="footer-link text-secondary text-decoration-none">Full Sleeves</Link></li>
              <li><Link to="/polo" className="footer-link text-secondary text-decoration-none">Polo</Link></li>
            </ul>
          </div>

          {/* USEFUL LINKS */}
          <div className="col-6 col-lg-2">
            <h6 className="fw-bold mb-3 text-uppercase">Useful Links</h6>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><Link to="/" className="footer-link text-secondary text-decoration-none">Home</Link></li>
              <li><Link to="/shop" className="footer-link text-secondary text-decoration-none">Shop</Link></li>
              <li><Link to="/about" className="footer-link text-secondary text-decoration-none">About</Link></li>
              <li><Link to="/register" className="footer-link text-secondary text-decoration-none">Register</Link></li>
              <li><Link to="/login" className="footer-link text-secondary text-decoration-none">Login</Link></li>
            </ul>
          </div>

          {/* HELP CENTER */}
          <div className="col-6 col-lg-2">
            <h6 className="fw-bold mb-3 text-uppercase">Help Center</h6>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><Link to="/register" className="footer-link text-secondary text-decoration-none">Register</Link></li>
              <li><Link to="/login" className="footer-link text-secondary text-decoration-none">Login</Link></li>
              <li><Link to="/admin" className="footer-link text-secondary text-decoration-none">My Admin</Link></li>
              <li><span className="text-secondary">Privacy Policy</span></li>
              <li><span className="text-secondary">Terms & Conditions</span></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-6 col-lg-3">
            <h6 className="fw-bold mb-3 text-uppercase">Contact Us</h6>

            <ul className="list-unstyled d-flex flex-column gap-3">

              <li className="d-flex align-items-start gap-2">
                <IoLocationSharp size={20} style={{ color: "#7c3aed", marginTop: "2px" }} />
                <span className="text-secondary">
                  E-store market Abbottabad, Pakistan 32300
                </span>
              </li>

              <li className="d-flex align-items-center gap-2">
                <IoCall size={18} style={{ color: "#7c3aed" }} />
                <span className="text-secondary">+92-3284340607</span>
              </li>

              <li className="d-flex align-items-center gap-2">
                <IoMail size={18} style={{ color: "#7c3aed" }} />
                <span className="text-secondary">abdulqadeer1764@.com</span>
              </li>
            </ul>

            {/* SOCIAL ICONS (FIXED) */}
            <div className="d-flex gap-2 mt-3">

              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon rounded-circle d-flex align-items-center justify-content-center"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="https://www.whatsapp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon rounded-circle d-flex align-items-center justify-content-center"
              >
                <FaWhatsapp size={18} />
              </a>

              <a
                href="https://www.tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon rounded-circle d-flex align-items-center justify-content-center"
              >
                <FaTiktok size={18} />
              </a>

              <a
                href="https://www.twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon rounded-circle d-flex align-items-center justify-content-center"
              >
                <FaTwitter size={18} />
              </a>

            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-top">
        <div className="text-center py-3">
          <p className="mb-0 text-secondary">
            © 2026{" "}
            <span className="fw-bold" style={{ color: "#7c3aed" }}>
              E-store
            </span>{" "}
            All Rights Reserved.
          </p>
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        .footer-link {
          transition: color 0.2s ease;
        }

        .footer-link:hover {
          color: #7c3aed !important;
        }

        .social-icon {
          width: 38px;
          height: 38px;
          background: #fff;
          border: 1px solid #e0e0e0;
          color: #1a1a1a;
          transition: all 0.2s ease;
        }

        .social-icon:hover {
          background: #7c3aed;
          color: #fff;
          border-color: #7c3aed;
        }
      `}</style>

    </footer>
  );
};

export default Footer;