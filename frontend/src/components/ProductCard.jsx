
import { Link } from "react-router-dom";
import { ShoppingCart, Star, Eye } from "lucide-react";

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <Link to={`/products/${product.id}`}>
          <img src={product.image} alt={product.name} />
        </Link>

        <span className="product-category">
          {product.category}
        </span>
      </div>

      <div className="product-info">
        <Link
          to={`/products/${product.id}`}
          className="product-title-link"
        >
          <h3>{product.name}</h3>
        </Link>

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

        <Link
          to={`/products/${product.id}`}
          className="view-details-link"
        >
          <Eye size={16} />
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
