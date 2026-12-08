import { FiHeart, FiPackage, FiSun, FiMoon } from "react-icons/fi";
import { AiOutlineShoppingCart, AiOutlineUserAdd } from "react-icons/ai";
import "./Nav.css";

const Nav = ({
  handleInputChange,
  query,
  cartCount = 0,
  wishlistCount = 0,
  ordersCount = 0,
  theme = "light",
  onToggleTheme,
  onCartClick,
  onWishlistClick,
  onOrdersClick,
  onProfileClick,
}) => {
  const isDark = theme === "dark";

  return (
    <nav>
      <div className="nav-container">
        <input
          className="search-input"
          type="text"
          onChange={handleInputChange}
          value={query}
          placeholder="Search sneakers, brands, or styles..."
        />
      </div>

      <div className="profile-container">
        <button
          type="button"
          className="theme-toggle-btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
          title={`Switch to ${isDark ? "light" : "dark"} mode`}
        >
          {isDark ? <FiSun /> : <FiMoon />}
          <span>{isDark ? "Light" : "Dark"}</span>
        </button>

        <a
          href="#orders"
          aria-label="My Orders"
          className="nav-icon-link"
          onClick={(e) => {
            e.preventDefault();
            onOrdersClick?.();
          }}
        >
          <FiPackage className="nav-icons" />
          {ordersCount > 0 && (
            <span className="nav-badge">{ordersCount}</span>
          )}
        </a>

        <a
          href="#wishlist"
          aria-label="Wishlist"
          className="nav-icon-link"
          onClick={(e) => {
            e.preventDefault();
            onWishlistClick?.();
          }}
        >
          <FiHeart className="nav-icons" />
          {wishlistCount > 0 && (
            <span className="nav-badge">{wishlistCount}</span>
          )}
        </a>

        <a
          href="#cart"
          aria-label="Cart"
          className="cart-link nav-icon-link"
          onClick={(e) => {
            e.preventDefault();
            onCartClick?.();
          }}
        >
          <AiOutlineShoppingCart className="nav-icons" />
          {cartCount > 0 && (
            <span className="cart-badge nav-badge">{cartCount}</span>
          )}
        </a>

        <a
          href="#profile"
          aria-label="Profile"
          onClick={(e) => {
            e.preventDefault();
            onProfileClick();
          }}
        >
          <AiOutlineUserAdd className="nav-icons" />
        </a>
      </div>
    </nav>
  );
};

export default Nav;