
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingBag, CreditCard, MapPin } from "lucide-react";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "Pakistan",
    paymentMethod: "cod",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.postalCode.trim()) {
      newErrors.postalCode = "Postal code is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const order = {
      id: `ORD-${Date.now()}`,
      customer: {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
      },
      shippingAddress: {
        address: formData.address,
        city: formData.city,
        postalCode: formData.postalCode,
        country: formData.country,
      },
      items: cart,
      total: cartTotal,
      paymentMethod: formData.paymentMethod,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    const existingOrders = JSON.parse(
      localStorage.getItem("shopsphere-orders") || "[]"
    );

    localStorage.setItem(
      "shopsphere-orders",
      JSON.stringify([...existingOrders, order])
    );

    clearCart();

    navigate("/order-success", {
      state: { order },
    });
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <div className="checkout-empty">
          <ShoppingBag size={55} />
          <h2>Your cart is empty</h2>
          <p>Add products before proceeding to checkout.</p>
          <Link to="/products">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <Link to="/cart" className="checkout-back">
          <ArrowLeft size={17} />
          Back to Cart
        </Link>

        <h1>Checkout</h1>
        <p className="checkout-subtitle">
          Complete your information to place your order.
        </p>

        <form onSubmit={handleSubmit} className="checkout-layout">
          <div className="checkout-form">
            <section className="checkout-section">
              <h2>
                <MapPin size={20} />
                Customer Information
              </h2>

              <label>Full Name</label>
              <input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
              {errors.fullName && <small>{errors.fullName}</small>}

              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@email.com"
              />
              {errors.email && <small>{errors.email}</small>}

              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="03XXXXXXXXX"
              />
              {errors.phone && <small>{errors.phone}</small>}
            </section>

            <section className="checkout-section">
              <h2>
                <MapPin size={20} />
                Shipping Address
              </h2>

              <label>Street Address</label>
              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="House number, street name"
              />
              {errors.address && <small>{errors.address}</small>}

              <label>City</label>
              <input
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter city"
              />
              {errors.city && <small>{errors.city}</small>}

              <label>Postal Code</label>
              <input
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                placeholder="Enter postal code"
              />
              {errors.postalCode && <small>{errors.postalCode}</small>}

              <label>Country</label>
              <input
                name="country"
                value={formData.country}
                onChange={handleChange}
              />
            </section>

            <section className="checkout-section">
              <h2>
                <CreditCard size={20} />
                Payment Method
              </h2>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={formData.paymentMethod === "cod"}
                  onChange={handleChange}
                />
                Cash on Delivery
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="online"
                  checked={formData.paymentMethod === "online"}
                  onChange={handleChange}
                />
                Online Payment (Coming Soon)
              </label>
            </section>

            <button type="submit" className="place-order-btn">
              Place Order
            </button>
          </div>

          <aside className="checkout-summary">
            <h2>Order Summary</h2>

            {cart.map((item) => (
              <div className="checkout-product" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div>
                  <strong>{item.name}</strong>
                  <p>Qty: {item.quantity}</p>
                </div>
                <strong>
                  ${(item.price * item.quantity).toFixed(2)}
                </strong>
              </div>
            ))}

            <div className="checkout-total">
              <span>Subtotal</span>
              <strong>${cartTotal.toFixed(2)}</strong>
            </div>

            <div className="checkout-total">
              <span>Shipping</span>
              <strong>Free</strong>
            </div>

            <div className="checkout-grand-total">
              <span>Total</span>
              <strong>${cartTotal.toFixed(2)}</strong>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
