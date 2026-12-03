
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

import ProductCard from "../components/ProductCard";
import products from "../data/products";
import { useCart } from "../context/CartContext";

const categories = [
  "Electronics",
  "Fashion",
  "Footwear",
  "Accessories",
  "Bags"
];

function Home() {
  const { addToCart, cartCount } = useCart();

  const featuredProducts = products.filter(
    (product) => product.featured
  );

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            NEW COLLECTION 2026
          </span>

          <h1>
            Discover Your
            <br />
            Perfect Style
          </h1>

          <p>
            Explore premium products, discover new trends
            and enjoy an amazing shopping experience.
          </p>

          <Link to="/products" className="hero-btn">
            Shop Now <ArrowRight size={18} />
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
            alt="Modern shopping store"
          />
        </div>
      </section>

      <section className="categories-section">
        <div className="section-heading">
          <div>
            <span className="section-subtitle">
              EXPLORE
            </span>
            <h2>Shop By Category</h2>
          </div>
        </div>

        <div className="category-list">
          {categories.map((category) => (
            <Link
              to={`/products?category=${encodeURIComponent(category)}`}
              className="category-item"
              key={category}
            >
              <ShoppingBag size={24} />
              <span>{category}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="featured-section" id="featured">
        <div className="section-heading">
          <div>
            <span className="section-subtitle">
              OUR COLLECTION
            </span>
            <h2>Featured Products</h2>
          </div>

          <span className="product-count">
            {featuredProducts.length} Products
          </span>
        </div>

        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>

        <div className="home-shop-more">
          <Link to="/products" className="hero-btn">
            View All Products <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <div className="cart-status">
        Cart Items: {cartCount}
      </div>
    </main>
  );
}

export default Home;
