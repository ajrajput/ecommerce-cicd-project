
import { Link, useLocation, Navigate } from "react-router-dom";
import { CheckCircle, Package, ShoppingBag, ArrowRight } from "lucide-react";

function OrderSuccess() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="order-success-page">
      <div className="order-success-container">
        <div className="success-icon">
          <CheckCircle size={65} />
        </div>

        <h1>Order Placed Successfully!</h1>
        <p className="success-message">
          Thank you for shopping with ShopSphere.
          Your order has been received.
        </p>

        <div className="order-id-box">
          <span>Order Number</span>
          <strong>{order.id}</strong>
          <span className="order-status">{order.status}</span>
        </div>

        <div className="order-details-card">
          <h2>
            <Package size={20} />
            Order Details
          </h2>

          <div className="success-customer">
            <strong>Customer Information</strong>
            <p>{order.customer.fullName}</p>
            <p>{order.customer.email}</p>
            <p>{order.customer.phone}</p>
          </div>

          <div className="success-customer">
            <strong>Shipping Address</strong>
            <p>{order.shippingAddress.address}</p>
            <p>
              {order.shippingAddress.city},{" "}
              {order.shippingAddress.postalCode}
            </p>
            <p>{order.shippingAddress.country}</p>
          </div>

          <div className="success-products">
            <strong>Purchased Products</strong>

            {order.items.map((item) => (
              <div className="success-product" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <strong>{item.name}</strong>
                  <p>Quantity: {item.quantity}</p>
                </div>

                <strong>
                  ${(item.price * item.quantity).toFixed(2)}
                </strong>
              </div>
            ))}
          </div>

          <div className="success-total">
            <span>Payment Method</span>
            <strong>
              {order.paymentMethod === "cod"
                ? "Cash on Delivery"
                : "Online Payment"}
            </strong>
          </div>

          <div className="success-total">
            <span>Order Total</span>
            <strong>${order.total.toFixed(2)}</strong>
          </div>
        </div>

        <div className="success-actions">
          <Link to="/products" className="success-shop-btn">
            <ShoppingBag size={18} />
            Continue Shopping
          </Link>

          <Link to="/" className="success-home-btn">
            Back to Home
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;
