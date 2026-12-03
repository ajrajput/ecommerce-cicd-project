
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  CheckCircle
} from "lucide-react";

import products from "../data/products";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <main className="product-not-found">
        <h1>Product Not Found</h1>
        <p>The product you're looking for does not exist.</p>
        <Link to="/products" className="hero-btn">
          <ArrowLeft size={18} />
          Back to Shop
        </Link>
      </main>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    setAdded(true);
  };

  return (
    <main className="product-details-page">
      <div className="product-details-container">
        <Link to="/products" className="back-to-shop">
          <ArrowLeft size={18} />
          Back to Shop
        </Link>

        <div className="product-details-grid">
          <div className="product-details-image">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="product-details-info">
            <span className="details-category">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            <div className="details-rating">
              <Star size={18} fill="#f59e0b" color="#f59e0b" />
              <span>{product.rating}</span>
              <span className="rating-label">Customer Rating</span>
            </div>

            <h2 className="details-price">
              ${product.price.toFixed(2)}
            </h2>

            <p className="details-description">
              {product.description}
            </p>

            <div className="details-stock">
              <CheckCircle size={18} />
              {product.stock > 0
                ? `${product.stock} units available`
                : "Out of Stock"}
            </div>

            {product.stock > 0 && (
              <>
                <div className="quantity-selector">
                  <span>Quantity</span>

                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        setQuantity((q) => Math.max(1, q - 1))
                      }
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={16} />
                    </button>

                    <strong>{quantity}</strong>

                    <button
                      onClick={() =>
                        setQuantity((q) =>
                          Math.min(product.stock, q + 1)
                        )
                      }
                      disabled={quantity >= product.stock}
                      aria-label="Increase quantity"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <button
                  className="details-add-cart"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart size={19} />
                  Add to Cart
                </button>

                {added && (
                  <p className="added-message">
                    Product added to your cart successfully!
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
