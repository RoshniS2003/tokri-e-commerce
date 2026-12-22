
function Cart({
  cart,
  onClose,
  onUpdateQuantity,
  onRemove,
  onCheckout,
}) {
  const subtotal = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const delivery =
    subtotal === 0 || subtotal >= 499 ? 0 : 49;

  const total = subtotal + delivery;
  const remaining = Math.max(0, 499 - subtotal);

  return (
    <div
      className="cart-overlay"
      onClick={onClose}
    >
      <div
        className="cart-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cart Header */}
        <div className="cart-header">
          <h2>My Cart ({cart.reduce(
            (sum, item) => sum + item.quantity,
            0
          )})</h2>

          <button onClick={onClose}>✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h3>Your cart is empty!</h3>
            <p>Add some products to start shopping.</p>

            <button
              className="continue-shopping-btn"
              onClick={onClose}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Free Delivery Message */}
            <div className="delivery-message">
              {remaining > 0
                ? `Add ₹${remaining} more for FREE delivery!`
                : "🎉 Congratulations! You get FREE delivery."}
            </div>

            {/* Cart Items */}
            <div className="cart-items">
              {cart.map((item) => (
                <div
                  className="cart-item"
                  key={item.id}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="cart-item-info">
                    <h4>{item.name}</h4>

                    <p>₹{item.price}</p>

                    <div className="quantity-controls">
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.id, -1)
                        }
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          onUpdateQuantity(item.id, 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="remove-btn"
                      onClick={() => onRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>

                  <strong>
                    ₹{item.price * item.quantity}
                  </strong>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="cart-summary">
              <h3>Order Summary</h3>

              <p>
                Subtotal:
                <strong>₹{subtotal}</strong>
              </p>

              <p>
                Delivery:
                <strong>
                  {delivery === 0 ? "FREE" : `₹${delivery}`}
                </strong>
              </p>

              <div className="cart-total">
                <h3>Total Amount</h3>
                <h3>₹{total}</h3>
              </div>

              <button
                className="checkout-btn"
                onClick={onCheckout}
              >
                Proceed to Checkout →
              </button>

              <button
                className="continue-shopping-btn"
                onClick={onClose}
              >
                Continue Shopping
              </button>

              <p className="demo-payment-note">
                🔒 Demo store. No real payment is taken.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
