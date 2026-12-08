import { BsFillBagFill } from "react-icons/bs";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import "./Card.css";

const Card = ({
  img,
  title,
  star,
  reviews,
  prevPrice,
  newPrice,
  inStock = true,
  isFavorite = false,
  onToggleFavorite,
  onAddToWishlist,
  onAddToCart,
  onBuyNow,
  onViewProduct,
}) => {
  const isOutOfStock = inStock === false;

  return (
    <section className={`card ${isOutOfStock ? "card-out-of-stock" : ""}`}>
      {isOutOfStock && <span className="stock-badge">Out of Stock</span>}

      <button
        type="button"
        className={`card-fav-btn ${isFavorite ? "active" : ""}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite?.();
        }}
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        title={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        {isFavorite ? <AiFillHeart /> : <AiOutlineHeart />}
      </button>

      <img
        src={img}
        alt={title}
        className="card-img"
        onClick={onViewProduct}
        style={{ cursor: "pointer" }}
      />
      <div className="card-details">
        <h3
          className="card-title"
          onClick={onViewProduct}
          style={{ cursor: "pointer" }}
        >
          {title}
        </h3>

        <section className="card-reviews">
          {star} {star} {star} {star}
          <span className="total-reviews">{reviews}</span>
        </section>

        <section className="card-price">
          <div className="price">
            <del>{prevPrice}</del> ${newPrice}
          </div>
          <button
            type="button"
            className="bag"
            onClick={onAddToCart}
            disabled={isOutOfStock}
            title={isOutOfStock ? "Out of stock" : "Add to cart"}
            aria-label={isOutOfStock ? "Out of stock" : "Add to cart"}
          >
            <BsFillBagFill className="bag-icon" />
          </button>
        </section>

        <div className="card-actions">
          {isOutOfStock ? (
            <button
              type="button"
              className="btn-wishlist-save"
              onClick={onAddToWishlist}
            >
              {isFavorite ? "Saved in Wishlist" : "Add to Wishlist"}
            </button>
          ) : (
            <>
              <button
                type="button"
                className="btn-add-cart"
                onClick={onAddToCart}
              >
                Add to Cart
              </button>
              <button
                type="button"
                className="btn-buy-now"
                onClick={onBuyNow}
              >
                Buy Now
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Card;
