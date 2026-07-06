import { useState } from "react";
import { FaTrashAlt, FaMinus, FaPlus, FaArrowLeft, FaTag } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { useCart } from "../../context/CartContext";

// Validation schema for coupon code
const couponSchema = z.object({
  coupon: z
    .string()
    .min(1, "Please enter a coupon code")
    .min(3, "Coupon code must be at least 3 characters"),
});

const Cart = () => {
  const { cartItems, increaseQty, decreaseQty, removeFromCart, clearCart, subtotal } = useCart();
  const navigate = useNavigate();

  const [coupon, setCoupon] = useState("");
  const [couponError, setCouponError] = useState("");
  const [discount, setDiscount] = useState(0);

  const shipping = cartItems.length > 0 ? 150 : 0;
  const total = subtotal + shipping - discount;

  const handleApplyCoupon = (e) => {
    e.preventDefault();

    const result = couponSchema.safeParse({ coupon });

    if (!result.success) {
      setCouponError(result.error.issues[0].message);
      setDiscount(0);
      return;
    }

    setCouponError("");

    // Static coupon check — no backend yet
    if (coupon.trim().toUpperCase() === "WELCOME10") {
      setDiscount(Math.round(subtotal * 0.1));
    } else if (coupon.trim().toUpperCase() === "FREESHIP") {
      setDiscount(150);
    } else {
      setCouponError("Invalid or expired coupon code");
      setDiscount(0);
    }
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    // Static checkout — no backend yet
    alert("Order placed successfully!");
    clearCart();
    navigate("/");
  };

  return (
    <div className="w-100 my-5" style={{ paddingLeft: "10%", paddingRight: "10%" }}>

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-5">
        <h2 className="fw-bold mb-0">Your Cart</h2>
        <Link to="/shop" className="d-flex align-items-center gap-2 text-decoration-none text-dark">
          <FaArrowLeft size={14} /> Continue Shopping
        </Link>
      </div>

      {cartItems.length === 0 ? (
        // Empty Cart
        <div className="text-center py-5">
          <h5 className="fw-bold mb-2">Your cart is empty</h5>
          <p className="text-secondary mb-4">Looks like you haven't added anything yet.</p>
          <Link to="/shop" className="btn text-white" style={{ backgroundColor: "#7c3aed" }}>
            Go to Shop
          </Link>
        </div>
      ) : (
        <div className="row g-4">

          {/* Cart Items */}
          <div className="col-12 col-lg-8">
            <div className="d-flex flex-column gap-3">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="d-flex flex-wrap align-items-center border rounded-3 p-3 gap-3"
                >
                  {/* Image */}
                  <img
                    src={item.img}
                    alt={item.name}
                    className="rounded-3"
                    style={{ width: "90px", height: "90px", objectFit: "cover" }}
                  />

                  {/* Info */}
                  <div className="flex-grow-1">
                    <h6 className="fw-semibold mb-1">{item.name}</h6>
                    <p className="text-secondary mb-1" style={{ fontSize: "0.9rem" }}>
                      Size: {item.size} &nbsp;|&nbsp; Color: {item.color}
                    </p>
                    <p className="fw-bold mb-0" style={{ color: "#7c3aed" }}>
                      Rs {item.price}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="d-flex align-items-center gap-2 border rounded-pill px-2 py-1">
                    <button
                      className="btn btn-sm border-0"
                      onClick={() => decreaseQty(item.id)}
                    >
                      <FaMinus size={12} />
                    </button>
                    <span className="px-2">{item.quantity}</span>
                    <button
                      className="btn btn-sm border-0"
                      onClick={() => increaseQty(item.id)}
                    >
                      <FaPlus size={12} />
                    </button>
                  </div>

                  {/* Item Total */}
                  <div className="text-end" style={{ minWidth: "80px" }}>
                    <p className="fw-bold mb-0">Rs {item.price * item.quantity}</p>
                  </div>

                  {/* Remove */}
                  <button
                    className="btn btn-sm text-danger border-0"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <FaTrashAlt size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-12 col-lg-4">
            <div className="border rounded-3 p-4">
              <h5 className="fw-bold mb-4">Order Summary</h5>

              {/* Coupon Code */}
              <form onSubmit={handleApplyCoupon} noValidate className="mb-4">
                <label className="form-label fw-semibold">Coupon Code</label>
                <div className="d-flex gap-2">
                  <input
                    type="text"
                    value={coupon}
                    onChange={(e) => {
                      setCoupon(e.target.value);
                      if (couponError) setCouponError("");
                    }}
                    placeholder="e.g. WELCOME10"
                    className={`form-control ${couponError ? "is-invalid" : ""}`}
                  />
                  <button
                    type="submit"
                    className="btn d-flex align-items-center gap-1 text-white"
                    style={{ backgroundColor: "#7c3aed" }}
                  >
                    <FaTag size={12} /> Apply
                  </button>
                </div>
                {couponError && <div className="invalid-feedback d-block">{couponError}</div>}
                {discount > 0 && !couponError && (
                  <p className="text-success mt-2 mb-0" style={{ fontSize: "0.9rem" }}>
                    Coupon applied! You saved Rs {discount}.
                  </p>
                )}
              </form>

              <div className="d-flex justify-content-between mb-2">
                <span className="text-secondary">Subtotal</span>
                <span className="fw-semibold">Rs {subtotal}</span>
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span className="text-secondary">Shipping</span>
                <span className="fw-semibold">Rs {shipping}</span>
              </div>

              {discount > 0 && (
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-secondary">Discount</span>
                  <span className="fw-semibold text-success">- Rs {discount}</span>
                </div>
              )}

              <hr />

              <div className="d-flex justify-content-between mb-4">
                <span className="fw-bold">Total</span>
                <span className="fw-bold" style={{ color: "#7c3aed" }}>
                  Rs {total}
                </span>
              </div>

              <button
                onClick={handleCheckout}
                className="btn w-100 text-white mb-2"
                style={{ backgroundColor: "#7c3aed" }}
              >
                Proceed to Checkout
              </button>

              <Link
                to="/shop"
                className="btn w-100 btn-outline-secondary"
              >
                Continue Shopping
              </Link>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;