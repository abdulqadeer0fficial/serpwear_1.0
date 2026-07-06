import { useState, useEffect } from "react";
import { FaChevronUp, FaChevronDown } from "react-icons/fa";
import axios from "axios";
import { API } from "../../../api/config";

const colors = ["Black", "Blue", "Green", "Red"];
const sizes  = ["2XL", "L", "M", "S", "XL"];

const ShopFilters = () => {
  const [activeCategories, setActiveCategories] = useState([]);

  const [openSections, setOpenSections] = useState({
    category: true,
    color: true,
    size: true,
    price: true,
  });

  const [checkedItems, setCheckedItems] = useState({});
  const [price, setPrice] = useState(3000);

  // Fetch active categories from DB
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(API.getCategories);
        if (response.data.success) {
          setActiveCategories(
            response.data.data.filter((cat) => cat.status === "Active")
          );
        }
      } catch (error) {
        console.error("Failed to load categories.", error);
      }
    };

    fetchCategories();
  }, []);

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleCheck = (key) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="filter-sidebar">

      {/* Category */}
      <div className="border-bottom pb-3 mb-3">
        <div
          className="d-flex justify-content-between align-items-center mb-2"
          role="button"
          onClick={() => toggleSection("category")}
        >
          <h6 className="fw-bold mb-0">Category</h6>
          {openSections.category ? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
        </div>
        {openSections.category && (
          <div className="d-flex flex-column gap-2">
            {activeCategories.length === 0 ? (
              <p className="text-secondary mb-0" style={{ fontSize: "0.9rem" }}>
                No categories available.
              </p>
            ) : (
              activeCategories.map((cat) => (
                <label
                  key={cat.id}
                  className="d-flex align-items-center gap-2"
                  style={{ cursor: "pointer" }}
                >
                  <input
                    type="checkbox"
                    checked={!!checkedItems[`cat-${cat.id}`]}
                    onChange={() => toggleCheck(`cat-${cat.id}`)}
                  />
                  <span className="text-secondary">{cat.name}</span>
                </label>
              ))
            )}
          </div>
        )}
      </div>

      {/* Color */}
      <div className="border-bottom pb-3 mb-3">
        <div
          className="d-flex justify-content-between align-items-center mb-2"
          role="button"
          onClick={() => toggleSection("color")}
        >
          <h6 className="fw-bold mb-0">Color</h6>
          {openSections.color ? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
        </div>
        {openSections.color && (
          <div className="d-flex flex-column gap-2">
            {colors.map((color) => (
              <label
                key={color}
                className="d-flex align-items-center gap-2"
                style={{ cursor: "pointer" }}
              >
                <input
                  type="checkbox"
                  checked={!!checkedItems[`color-${color}`]}
                  onChange={() => toggleCheck(`color-${color}`)}
                />
                <span className="text-secondary">{color}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Size */}
      <div className="border-bottom pb-3 mb-3">
        <div
          className="d-flex justify-content-between align-items-center mb-2"
          role="button"
          onClick={() => toggleSection("size")}
        >
          <h6 className="fw-bold mb-0">Size</h6>
          {openSections.size ? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
        </div>
        {openSections.size && (
          <div className="d-flex flex-column gap-2">
            {sizes.map((size) => (
              <label
                key={size}
                className="d-flex align-items-center gap-2"
                style={{ cursor: "pointer" }}
              >
                <input
                  type="checkbox"
                  checked={!!checkedItems[`size-${size}`]}
                  onChange={() => toggleCheck(`size-${size}`)}
                />
                <span className="text-secondary">{size}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price */}
      <div className="pb-3">
        <div
          className="d-flex justify-content-between align-items-center mb-2"
          role="button"
          onClick={() => toggleSection("price")}
        >
          <h6 className="fw-bold mb-0">Price</h6>
          {openSections.price ? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
        </div>
        {openSections.price && (
          <>
            <input
              type="range"
              min="0"
              max="3000"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="form-range mb-2"
              style={{ accentColor: "#7c3aed" }}
            />
            <div className="d-flex justify-content-between text-secondary mb-3">
              <span>0</span>
              <span>{price}</span>
            </div>
            <button
              className="btn w-100 text-white"
              style={{ backgroundColor: "#7c3aed" }}
            >
              Filter Price
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ShopFilters;