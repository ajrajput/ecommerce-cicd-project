
import { Link } from "react-router-dom";
import {
  Globe,
  Camera,
  MessageCircle,
  Mail,
  ShoppingBag
} from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Shop<span>Sphere</span>
          </Link>

          <p>
            Discover quality products and enjoy
            a seamless online shopping experience.
          </p>

          <div className="social-links">
            <a href="https://facebook.com" aria-label="Facebook">
              <Globe size={19} />
            </a>

            <a href="https://instagram.com" aria-label="Instagram">
              <Camera size={19} />
            </a>

            <a href="https://twitter.com" aria-label="Twitter">
              <MessageCircle size={19} />
            </a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/cart">Shopping Cart</Link>
        </div>

        <div className="footer-links">
          <h3>Customer Service</h3>
          <a href="mailto:support@shopsphere.example">
            Contact Us
          </a>
          <a href="mailto:support@shopsphere.example">
            Support
          </a>
          <Link to="/login">My Account</Link>
        </div>

        <div className="footer-newsletter">
          <h3>Stay Connected</h3>
          <p>Subscribe for updates and new arrivals.</p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing!");
            }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              required
            />

            <button type="submit" aria-label="Subscribe">
              <Mail size={18} />
            </button>
          </form>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} ShopSphere.
          All rights reserved.
        </p>

        <span>
          <ShoppingBag size={15} />
          Shop with confidence
        </span>
      </div>
    </footer>
  );
}

export default Footer;
