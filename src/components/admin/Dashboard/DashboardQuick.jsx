import { Link } from "react-router-dom";
import { MdCategory, MdLocalOffer, MdPermMedia } from "react-icons/md";
import { FaTshirt } from "react-icons/fa";

const quickActions = [
  {
    title: "Add Category",
    icon: <MdCategory size={22} color="#fff" />,
    link: "/admin/category/add",
    gradient: "linear-gradient(135deg, #11998e, #38ef7d)",
  },
  {
    title: "Add Product",
    icon: <FaTshirt size={20} color="#fff" />,
    link: "/admin/products/add",
    gradient: "linear-gradient(135deg, #2193b0, #6dd5ed)",
  },
  {
    title: "Add Coupon",
    icon: <MdLocalOffer size={22} color="#fff" />,
    link: "/admin/coupons/add",
    gradient: "linear-gradient(135deg, #f7971e, #ffd200)",
  },
  {
    title: "Upload Media",
    icon: <MdPermMedia size={22} color="#fff" />,
    link: "/admin/media",
    gradient: "linear-gradient(135deg, #00c6ff, #0072ff)",
  },
];

const DashboardQuick = () => {
  return (
    <div className="row g-4 mb-4">
      {quickActions.map((action, index) => (
        <div className="col-12 col-sm-6 col-lg-3" key={index}>
          <Link
            to={action.link}
            className="d-flex align-items-center justify-content-between rounded-3 p-4 text-decoration-none quick-card"
            style={{ background: action.gradient }}
          >
            <h5 className="fw-bold text-white mb-0">{action.title}</h5>

            <div
              className="rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: "44px", height: "44px", backgroundColor: "rgba(255,255,255,0.25)" }}
            >
              {action.icon}
            </div>
          </Link>
        </div>
      ))}

      {/* Styles */}
      <style>{`
        .quick-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .quick-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 16px rgba(0,0,0,0.25);
        }
      `}</style>
    </div>
  );
};

export default DashboardQuick;