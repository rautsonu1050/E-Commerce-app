import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import "./ProductModal.css";

const ProductModal = ({
  product,
  isFavorite = false,
  onToggleFavorite,
  onAddToWishlist,
  onClose,
  onAddToCart,
  onBuyNow,
}) => {
  if (!product) return null;

  const isOutOfStock = product.inStock === false || product.stock === 0;

  return (
    <div className="pm-overlay" onClick={onClose}>
      <div className="pm-box" onClick={(e) => e.stopPropagation()}>
        <button className="pm-close" onClick={onClose}>
          ✕
        </button>

        <img src={product.img} alt={product.title} className="pm-img" />

        <div className="pm-details">
          <div className="pm-badge-row">
            <span className="pm-badge">
              {product.company} • {product.category}
            </span>
            {isOutOfStock && (
              <span className="pm-out-of-stock">Out of Stock</span>
            )}
          </div>
          <h2>{product.title}</h2>

          <div className="pm-reviews">
            {product.star} {product.star} {product.star} {product.star}
            <span>{product.reviews}</span>
          </div>

          <p className="pm-color">
            Color:{" "}
            <strong style={{ textTransform: "capitalize" }}>
              {product.color}
            </strong>
          </p>

          <div className="pm-price">
            <del>{product.prevPrice}</del>
            <strong>${product.newPrice}</strong>
          </div>

          <div className="pm-actions">
            <button
              type="button"
              className={`pm-fav-btn ${isFavorite ? "active" : ""}`}
              onClick={() => onToggleFavorite?.(product)}
              aria-label={
                isFavorite ? "Remove from favorites" : "Add to favorites"
              }
              title={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              {isFavorite ? <AiFillHeart /> : <AiOutlineHeart />}
            </button>

            {isOutOfStock ? (
              <button
                type="button"
                className="btn-wishlist-save"
                onClick={() => {
                  onAddToWishlist?.(product);
                  onClose();
                }}
              >
                {isFavorite ? "View in Wishlist" : "Add to Wishlist"}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="btn-add-cart"
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  className="btn-buy-now"
                  onClick={() => {
                    onClose();
                    onBuyNow(product);
                  }}
                >
                  Buy Now
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
