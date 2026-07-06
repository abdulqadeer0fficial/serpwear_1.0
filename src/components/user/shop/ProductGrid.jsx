import { useState, useEffect } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../../../context/CartContext";
import axios from "axios";
import { API, IMAGE_BASE_URL } from "../../../api/config";

const PLACEHOLDER = "https://via.placeholder.com/300x300?text=No+Image";

const ProductGrid = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCount, setShowCount] = useState(9);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // ✅ Use API.getProductsFrontend instead of hardcoded PRODUCTS_API
        const response = await axios.get(API.getProductsFrontend);
        if (response.data.success) {
          setProducts(response.data.data);
        }
      } catch (error) {
        console.error("Failed to load products.", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const visibleProducts = products.slice(0, showCount);

  const handleAddToCart = (product) => {
    addToCart({
      id:    product.id,
      name:  product.name,
      price: product.new_price,
      // ✅ Build full image URL using IMAGE_BASE_URL
      img:   product.image ? `${IMAGE_BASE_URL}${product.image}` : PLACEHOLDER,
      size:  "M",
      color: "Default",
    });
  };

  return (
    <div className="w-100">

      {/* Top Bar */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div className="d-flex align-items-center gap-3">
          <span className="fw-semibold">Show</span>
          {[9, 12, 18, 24].map((count) => (
            <span
              key={count}
              role="button"
              onClick={() => setShowCount(count)}
              className="d-flex align-items-center justify-content-center rounded-circle"
              style={{
                width: "32px",
                height: "32px",
                backgroundColor: showCount === count ? "#7c3aed" : "transparent",
                color: showCount === count ? "#fff" : "#333",
                fontWeight: showCount === count ? "bold" : "normal",
                cursor: "pointer",
              }}
            >
              {count}
            </span>
          ))}
        </div>

        <select className="form-select" style={{ width: "180px" }}>
          <option>Default Sorting</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Newest First</option>
        </select>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-5 text-secondary">
          Loading products...
        </div>
      )}

      {/* Empty */}
      {!loading && products.length === 0 && (
        <div className="text-center py-5 text-secondary">
          No products available.
        </div>
      )}

      {/* Product Cards */}
      {!loading && (
        <div className="row g-4">
          {visibleProducts.map((product) => (
            <div className="col-12 col-sm-6 col-md-4" key={product.id}>
              <div className="product-card border rounded-3 overflow-hidden h-100 d-flex flex-column">

                {/* ✅ Image fixed — added w-100 h-100 and objectFit style */}
                <div className="product-img-wrapper">
                  <img
                    src={
                      product.image
                        ? `${IMAGE_BASE_URL}${product.image}`
                        : PLACEHOLDER
                    }
                    alt={product.name}
                    className="w-100 h-100"
                    style={{ objectFit: "cover", display: "block" }}
                    onError={(e) => { e.target.src = PLACEHOLDER; }}
                  />
                </div>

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

      {/* No More Data */}
      {!loading && showCount >= products.length && products.length > 0 && (
        <p className="text-center text-secondary mt-4">No more data to load.</p>
      )}

      <style>{`
        .product-card {
          transition: box-shadow 0.3s ease;
        }
        .product-card:hover {
          box-shadow: 0 4px 16px rgba(0,0,0,0.08);
        }
        .product-img-wrapper {
          height: 280px;
          background-color: #f8f9fa;
        }
        @media (max-width: 768px) {
          .product-img-wrapper { height: 220px; }
        }
      `}</style>
    </div>
  );
};

export default ProductGrid;