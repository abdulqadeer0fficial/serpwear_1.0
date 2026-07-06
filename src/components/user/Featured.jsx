import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaChevronRight, FaShoppingCart } from "react-icons/fa";
import axios from "axios";
import { useCart } from "../../context/CartContext";
import { API } from "../../api/config";

const PLACEHOLDER  = "https://via.placeholder.com/300x300?text=No+Image";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(API.getProductsFrontend);
        if (response.data.success) {
          // Show only first 8 products for featured section
          setProducts(response.data.data.slice(0, 8));
        }
      } catch (error) {
        console.error("Failed to load featured products.", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    addToCart({
      id:    product.id,
      name:  product.name,
      price: product.new_price,
      img:   product.image || PLACEHOLDER,
      size:  "M",
      color: "Default",
    });
  };

  return (
    <div className="w-100 my-5" style={{ paddingLeft: "10%", paddingRight: "10%" }}>

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Featured Products</h2>
        <Link
          to="/shop"
          className="d-flex align-items-center gap-1 text-dark text-decoration-underline fw-medium"
        >
          View All <FaChevronRight size={12} className="mt-1" />
        </Link>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-5 text-secondary">
          Loading featured products...
        </div>
      )}

      {/* Empty */}
      {!loading && products.length === 0 && (
        <div className="text-center py-5 text-secondary">
          No products available yet.
        </div>
      )}

      {/* Product Grid */}
      {!loading && products.length > 0 && (
        <div className="row g-4">
          {products.map((product) => (
            <div className="col-12 col-sm-6 col-md-3" key={product.id}>
              <div className="featured-card border rounded-3 overflow-hidden h-100 d-flex flex-column">

                {/* Image */}
                <div className="featured-img-wrapper">
                  <img
                    src={product.image || PLACEHOLDER}
                    alt={product.name}
                    className="w-100 h-100"
                    style={{ objectFit: "cover", display: "block" }}
                    onError={(e) => { e.target.src = PLACEHOLDER; }}
                  />
                </div>

                {/* Info */}
                <div className="p-3 d-flex flex-column flex-grow-1">
                  <h6 className="mb-1 fw-semibold">{product.name}</h6>
                  <p className="text-secondary mb-2" style={{ fontSize: "0.8rem" }}>
                    {product.category || ""}
                  </p>
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span className="text-muted text-decoration-line-through">
                      Rs {product.old_price}
                    </span>
                    <span className="fw-bold" style={{ color: "#7c3aed" }}>
                      Rs {product.new_price}
                    </span>
                  </div>

                  {/* Add to Cart */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="btn w-100 text-white mt-auto d-flex align-items-center justify-content-center gap-2"
                    style={{ backgroundColor: "#7c3aed" }}
                  >
                    <FaShoppingCart size={14} /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Styles */}
      <style>{`
        .featured-card {
          transition: box-shadow 0.3s ease;
        }
        .featured-card:hover {
          box-shadow: 0 4px 16px rgba(0,0,0,0.08);
        }
        .featured-img-wrapper {
          height: 320px;
          background-color: #f8f9fa;
        }
        @media (max-width: 768px) {
          .featured-img-wrapper {
            height: 250px;
          }
        }
      `}</style>
    </div>
  );
};

export default FeaturedProducts;