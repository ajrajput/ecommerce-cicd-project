
import { ShoppingCart, Star } from "lucide-react";

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />

        <span className="product-category">
          {product.category}
        </span>
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>

        <div className="product-rating">
          <Star size={16} fill="#f59e0b" color="#f59e0b" />
          <span>{product.rating}</span>
        </div>

        <div className="product-bottom">
          <strong>${product.price.toFixed(2)}</strong>

          <button
            className="add-cart-btn"
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={18} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
