
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ShoppingBag,
  Search,
  Menu,
  User,
  X
} from "lucide-react";

import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          Shop<span>Sphere</span>
        </Link>

        <nav className={`nav-links ${menuOpen ? "menu-open" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/products" onClick={closeMenu}>Shop</NavLink>
          <NavLink to="/login" onClick={closeMenu}>Login</NavLink>
        </nav>

        <div className="nav-actions">
          <Link to="/products" aria-label="Search products">
            <Search size={20} />
          </Link>

          <Link to="/login" aria-label="Account">
            <User size={20} />
          </Link>

          <Link to="/cart" className="cart-icon" aria-label="Shopping cart">
            <ShoppingBag size={20} />
            <span>{cartCount}</span>
          </Link>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
