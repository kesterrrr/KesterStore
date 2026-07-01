import { useState } from "react";
import "./ProductDetail.css";

function ProductDetail({ product, onBack, onQuantityChange, onAddToCart }) {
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
    <div className="product-detail">
      <button className="back-btn" onClick={onBack}>
        ← Back to Products
      </button>

      <div className="detail-content">
        <div className="detail-image-wrap">
          <img src={product.image} alt={product.name} />
          {isOutOfStock && <span className="stock-badge out-of-stock-badge">Out of Stock</span>}
          {isLowStock && <span className="stock-badge low-stock-badge">Low Stock</span>}
        </div>

        <div className="detail-info">
          <span className="product-category">{product.category}</span>
          <h2>{product.name}</h2>
          <p className="detail-rating">⭐ {product.rating} / 5</p>
          <p className="detail-price">₱{product.price.toFixed(2)}</p>

          <h4>Description</h4>
          <p>{product.description}</p>

          <h4>Specification</h4>
          <p>{product.specification}</p>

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

export default ProductDetail;