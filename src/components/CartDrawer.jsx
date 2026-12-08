import "./CartDrawer.css";

const CartDrawer = ({
  isOpen,
  onClose,
  cart,
  onAddOne,
  onRemoveOne,
  onRemoveProduct,
  onClearCart,
  onCheckoutCart,
}) => {
  if (!isOpen) return null;

  const groupedItems = Object.values(
    cart.reduce((acc, item) => {
      const key = item.id ?? item.title;
      if (!acc[key]) {
        acc[key] = { ...item, quantity: 0 };
      }
      acc[key].quantity += 1;
      return acc;
    }, {})
  );

  const totalPrice = groupedItems.reduce(
    (sum, item) => sum + Number(item.newPrice || 0) * item.quantity,
    0
  );

  const handleCheckoutAll = () => {
    if (groupedItems.length === 0) return;
    onClose();
    onCheckoutCart(groupedItems);
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Cart ({cart.length})</h2>
          <button type="button" className="cart-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="cart-body">
          {groupedItems.length === 0 ? (
            <p className="cart-empty">Your cart is empty.</p>
          ) : (
            groupedItems.map((item, index) => (
              <div
                className="cart-item"
                key={item.id ?? `${item.title}-${index}`}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="cart-item-img"
                />
                <div className="cart-item-info">
                  <h4>{item.title}</h4>
                  <p>
                    ${item.newPrice} × {item.quantity} ={" "}
                    <strong>${Number(item.newPrice) * item.quantity}</strong>
                  </p>
                  <div className="cart-qty-controls">
                    <button
                      type="button"
                      className="cart-qty-btn"
                      onClick={() => onRemoveOne(item)}
                      aria-label={`Decrease quantity of ${item.title}`}
                    >
                      −
                    </button>
                    <span className="cart-qty-value">{item.quantity}</span>
                    <button
                      type="button"
                      className="cart-qty-btn"
                      onClick={() => onAddOne(item)}
                      aria-label={`Increase quantity of ${item.title}`}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="cart-remove"
                  onClick={() => onRemoveProduct(item)}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {groupedItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total ({cart.length} items):</span>
              <strong>${totalPrice}</strong>
            </div>
            <div className="cart-footer-actions">
              <button
                type="button"
                className="cart-clear-btn"
                onClick={onClearCart}
              >
                Clear Cart
              </button>
              <button
                type="button"
                className="cart-checkout"
                onClick={handleCheckoutAll}
              >
                Buy All (${totalPrice})
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;