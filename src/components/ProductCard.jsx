import { useState } from "react";
import "./ProductCard.css";

function ProductCard({ product, onQuantityChange, onAddToCart, onViewDetail }) {
  const [cartQty, setCartQty] = useState(0);
  const subtotal = product.price * product.quantity;
  const isOutOfStock = product.quantity === 0;
  const isLowStock = product.quantity > 0 && product.quantity < 5;

  const increaseCartQty = () => setCartQty((q) => Math.min(q + 1, product.quantity));
  const decreaseCartQty = () => setCartQty((q) => Math.max(q - 1, 0));

  const handleAddToCart = () => {
    if (cartQty === 0) return;
    onAddToCart(product, cartQty);
    setCartQty(0);
  };

  return (
    <div
      className={`product-card ${isLowStock ? "low-stock" : ""} ${isOutOfStock ? "out-of-stock" : ""}`}
    >
      {isOutOfStock && <span className="stock-badge out-of-stock-badge">Out of Stock</span>}
      {isLowStock && <span className="stock-badge low-stock-badge">Low Stock</span>}

      <div className="product-image-wrap" onClick={() => onViewDetail(product.id)}>
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name" onClick={() => onViewDetail(product.id)}>
          {product.name}
        </h3>
        <p className="product-price">₱{product.price.toFixed(2)}</p>

        <div className="product-quantity-row">
          <span>Stock:</span>
          <div className="quantity-controls">
            <button
              onClick={() => onQuantityChange(product.id, -1)}
              disabled={product.quantity === 0}
            >
              −
            </button>
            <span>{product.quantity}</span>
            <button onClick={() => onQuantityChange(product.id, 1)}>+</button>
          </div>
        </div>

        <p className="product-subtotal">
          Subtotal: <strong>₱{subtotal.toFixed(2)}</strong>
        </p>

        <div className="product-quantity-row">
          <span>Qty to add:</span>
          <div className="quantity-controls">
            <button onClick={decreaseCartQty} disabled={cartQty === 0}>
              −
            </button>
            <span>{cartQty}</span>
            <button onClick={increaseCartQty} disabled={cartQty >= product.quantity}>
              +
            </button>
          </div>
        </div>

        <div className="product-actions">
          <button className="view-detail-btn" onClick={() => onViewDetail(product.id)}>
            View Details
          </button>
          <button
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={isOutOfStock || cartQty === 0}
          >
            {isOutOfStock ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;