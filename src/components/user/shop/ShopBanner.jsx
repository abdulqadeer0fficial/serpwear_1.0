import { Link } from "react-router-dom";

const ShopBanner = () => {
  return (
    <div className="w-100 text-center py-5" style={{ backgroundColor: "#f0ead6" }}>
      <h1 className="fw-bold mb-2 text-capitalize">shop</h1>
      <p className="mb-0">
        <Link to="/" className="text-dark text-decoration-none">Home</Link>
        <span className="text-secondary"> / shop</span>
      </p>
    </div>
  );
};

export default ShopBanner;