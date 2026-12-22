
function ProductCard({
  product,
  onAddToCart,
  quantity,
  onUpdateQuantity,
  onViewCart,
  onRemove,
}) {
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

        <p>{product.description}</p>

        <div className="product-price">
          <strong>₹{product.price}</strong>
          <del>₹{product.oldPrice}</del>
        </div>

        {quantity === 0 ? (
          <button
            className="add-cart-btn"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
        ) : (
          <>
            {/* Quantity Controls */}
            <div className="quantity-controls">
              <button
                onClick={() => onUpdateQuantity(product.id, -1)}
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                onClick={() => onUpdateQuantity(product.id, 1)}
              >
                +
              </button>
            </div>

            {/* View Cart and Remove Buttons */}
            <div className="product-card-actions">
              <button
                className="view-cart-btn"
                onClick={onViewCart}
              >
                View Cart
              </button>

              <button
                className="remove-btn"
                onClick={() => onRemove(product.id)}
              >
                Remove
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
