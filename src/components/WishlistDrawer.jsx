import "./WishlistDrawer.css";

const WishlistDrawer = ({
  isOpen,
  onClose,
  favorites,
  onRemoveFavorite,
  onAddToCart,
  onClearFavorites,
}) => {
  if (!isOpen) return null;

  return (
    <div className="wishlist-overlay" onClick={onClose}>
      <aside className="wishlist-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="wishlist-header">
          <h2>Your Wishlist ({favorites.length})</h2>
          <button type="button" className="wishlist-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="wishlist-body">
          {favorites.length === 0 ? (
            <p className="wishlist-empty">
              No favourite products yet. Click the heart or &ldquo;Add to
              Wishlist&rdquo; on any item to save it!
            </p>
          ) : (
            favorites.map((item, index) => {
              const isOutOfStock = item.inStock === false || item.stock === 0;

              return (
                <div
                  className="wishlist-item"
                  key={item.id ?? `${item.title}-${index}`}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="wishlist-item-img"
                  />
                  <div className="wishlist-item-info">
                    <div className="wishlist-item-title-row">
                      <h4>{item.title}</h4>
                      {isOutOfStock && (
                        <span className="wishlist-stock-tag">Out of Stock</span>
                      )}
                    </div>
                    <p>${item.newPrice}</p>
                    <div className="wishlist-item-actions">
                      <button
                        type="button"
                        className="wishlist-add-cart"
                        disabled={isOutOfStock}
                        onClick={() => onAddToCart(item)}
                      >
                        {isOutOfStock ? "Out of Stock" : "Add to Cart"}
                      </button>
                      <button
                        type="button"
                        className="wishlist-remove"
                        onClick={() => onRemoveFavorite(item)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {favorites.length > 0 && (
          <div className="wishlist-footer">
            <button
              type="button"
              className="wishlist-clear"
              onClick={onClearFavorites}
            >
              Clear Wishlist
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

export default WishlistDrawer;
