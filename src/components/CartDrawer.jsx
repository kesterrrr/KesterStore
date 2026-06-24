function CartDrawer({ cartItems, onRemove, onClose, totalPrice }) {
  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button onClick={onClose}>✕</button>
        </div>

        {cartItems.length === 0 ? (
          <p className="cart-empty">No items yet.</p>
        ) : (
          <>
            <div className="cart-table-wrapper">
              <table className="cart-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Subtotal</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map(item => (
                    <tr key={item.name}>
                      <td>{item.name}</td>
                      <td>{item.quantity}</td>
                      <td>₱{item.price.toFixed(2)}</td>
                      <td>₱{(item.price * item.quantity).toFixed(2)}</td>
                      <td>
                        <button
                          className="cart-delete-btn"
                          onClick={() => onRemove(item.name)}
                        >
                          🗑
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="cart-total">
              <strong>Total</strong>
              <strong>₱{totalPrice.toFixed(2)}</strong>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartDrawer;