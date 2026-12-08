import { useState, useEffect } from "react";
import Sidebar from "./Sidebar/Sidebar";
import Nav from "./Navigation/Nav";
import Banner from "./components/Banner";
import TopSales from "./components/TopSales";
import Recommended from "./Recommended/Recommended";
import Products from "./Products/Products";
import Card from "./components/Card";
import CartDrawer from "./components/CartDrawer";
import WishlistDrawer from "./components/WishlistDrawer";
import BuyNowModal from "./components/BuyNowModal";
import ProductModal from "./components/ProductModal";
import ProfileModal from "./components/ProfileModal";
import OrdersModal from "./components/OrdersModal";
import products from "./db/data.jsx";

const isProductOutOfStock = (product) =>
  product?.inStock === false || product?.stock === 0;

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
};

const getInitialProfile = () => {
  try {
    const saved = localStorage.getItem("userProfile");
    return saved
      ? JSON.parse(saved)
      : { name: "", email: "", phone: "", address: "" };
  } catch {
    return { name: "", email: "", phone: "", address: "" };
  }
};

const getInitialFavorites = () => {
  try {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const getInitialOrders = () => {
  try {
    const saved = localStorage.getItem("orders");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const App = () => {
  const [theme, setTheme] = useState(getInitialTheme);
  const [query, setQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [favorites, setFavorites] = useState(getInitialFavorites);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [orders, setOrders] = useState(getInitialOrders);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [checkoutState, setCheckoutState] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profile, setProfile] = useState(getInitialProfile);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleInputChange = (event) => {
    setQuery(event.target.value);
  };

  const handleClick = (event) => {
    setSelectedBrand(event.target.value);
  };

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  const handlePriceChange = (event) => {
    setSelectedPrice(event.target.value);
  };

  const handleColorChange = (event) => {
    setSelectedColor(event.target.value);
  };

  const handleAddToCart = (product) => {
    if (isProductOutOfStock(product)) return;
    setCart((prevCart) => [...prevCart, product]);
  };

  const handleRemoveOneFromCart = (product) => {
    setCart((prevCart) => {
      const targetKey = product.id ?? product.title;
      const idx = prevCart.findIndex(
        (item) => (item.id ?? item.title) === targetKey
      );
      if (idx === -1) return prevCart;
      return prevCart.filter((_, i) => i !== idx);
    });
  };

  const handleRemoveProductFromCart = (product) => {
    const targetKey = product.id ?? product.title;
    setCart((prevCart) =>
      prevCart.filter((item) => (item.id ?? item.title) !== targetKey)
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleCheckoutCart = (groupedItems) => {
    if (!groupedItems.length) return;
    setCheckoutState({
      key: `cart-${Date.now()}`,
      items: groupedItems,
      isCartCheckout: true,
    });
  };

  const handleToggleFavorite = (product) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      const updated = exists
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product];
      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  };

  const handleAddToWishlist = (product) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) return prev;
      const updated = [...prev, product];
      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
    setIsWishlistOpen(true);
  };

  const handleClearFavorites = () => {
    setFavorites([]);
    localStorage.setItem("favorites", JSON.stringify([]));
  };

  const handlePlaceOrder = (orderDetails) => {
    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toLocaleString(),
      statusStep: 0,
      ...orderDetails,
    };

    setOrders((prev) => {
      const updated = [newOrder, ...prev];
      localStorage.setItem("orders", JSON.stringify(updated));
      return updated;
    });

    return newOrder;
  };

  const handleAdvanceOrderStatus = (orderId) => {
    setOrders((prev) => {
      const updated = prev.map((order) =>
        order.id === orderId
          ? { ...order, statusStep: Math.min(4, order.statusStep + 1) }
          : order
      );
      localStorage.setItem("orders", JSON.stringify(updated));
      return updated;
    });
  };

  const handleBuyNow = (product) => {
    if (isProductOutOfStock(product)) return;
    setCheckoutState({
      key: `buy-${product.id ?? product.title}`,
      items: [{ ...product, quantity: 1 }],
      isCartCheckout: false,
    });
  };

  const handleSaveProfile = (updatedProfile) => {
    setProfile(updatedProfile);
    localStorage.setItem("userProfile", JSON.stringify(updatedProfile));
  };

  const hasActiveFilters = Boolean(
    query ||
      selectedBrand ||
      selectedCategory ||
      selectedPrice ||
      selectedColor
  );

  const handleClearFilters = () => {
    setQuery("");
    setSelectedBrand("");
    setSelectedCategory("");
    setSelectedPrice("");
    setSelectedColor("");
  };

  const filteredItems = products.filter((product) => {
    const matchesQuery = product.title
      .toLowerCase()
      .includes(query.toLowerCase());
    const matchesBrand =
      !selectedBrand ||
      product.company.toLowerCase() === selectedBrand.toLowerCase();
    const matchesCategory =
      !selectedCategory ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesColor =
      !selectedColor ||
      product.color.toLowerCase() === selectedColor.toLowerCase();

    const price = Number(product.newPrice);
    let matchesPrice = true;
    if (selectedPrice === "50") matchesPrice = price <= 50;
    else if (selectedPrice === "100") matchesPrice = price > 50 && price <= 100;
    else if (selectedPrice === "150") matchesPrice = price > 100 && price <= 150;
    else if (selectedPrice === "200") matchesPrice = price > 150;

    return (
      matchesQuery &&
      matchesBrand &&
      matchesCategory &&
      matchesPrice &&
      matchesColor
    );
  });

  const result = filteredItems.map((product, index) => (
    <Card
      key={product.id ?? `${product.title}-${index}`}
      img={product.img}
      title={product.title}
      star={product.star}
      reviews={product.reviews}
      prevPrice={product.prevPrice}
      newPrice={product.newPrice}
      inStock={!isProductOutOfStock(product)}
      isFavorite={favorites.some((item) => item.id === product.id)}
      onToggleFavorite={() => handleToggleFavorite(product)}
      onAddToWishlist={() => handleAddToWishlist(product)}
      onAddToCart={() => handleAddToCart(product)}
      onBuyNow={() => handleBuyNow(product)}
      onViewProduct={() => setSelectedProduct(product)}
    />
  ));

  return (
    <>
      <Sidebar
        handleCategoryChange={handleCategoryChange}
        handlePriceChange={handlePriceChange}
        handleColorChange={handleColorChange}
        selectedCategory={selectedCategory}
        selectedPrice={selectedPrice}
        selectedColor={selectedColor}
      />
      <Nav
        query={query}
        handleInputChange={handleInputChange}
        cartCount={cart.length}
        wishlistCount={favorites.length}
        ordersCount={orders.length}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onCartClick={() => setIsCartOpen(true)}
        onWishlistClick={() => setIsWishlistOpen(true)}
        onOrdersClick={() => {
          setSelectedOrderId(null);
          setIsOrdersOpen(true);
        }}
        onProfileClick={() => setIsProfileOpen(true)}
      />
      <Banner onShopNow={() => setSelectedCategory("sneakers")} />
      <TopSales
        products={products}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
        onAddToWishlist={handleAddToWishlist}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onViewProduct={setSelectedProduct}
      />
      <Recommended
        handleClick={handleClick}
        selectedBrand={selectedBrand}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleClearFilters}
      />
      <Products result={result} />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onAddOne={handleAddToCart}
        onRemoveOne={handleRemoveOneFromCart}
        onRemoveProduct={handleRemoveProductFromCart}
        onClearCart={handleClearCart}
        onCheckoutCart={handleCheckoutCart}
      />
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        favorites={favorites}
        onRemoveFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
        onClearFavorites={handleClearFavorites}
      />
      <OrdersModal
        isOpen={isOrdersOpen}
        onClose={() => setIsOrdersOpen(false)}
        orders={orders}
        selectedOrderId={selectedOrderId}
        onSelectOrder={setSelectedOrderId}
        onAdvanceStatus={handleAdvanceOrderStatus}
      />
      {checkoutState && (
        <BuyNowModal
          key={checkoutState.key}
          items={checkoutState.items}
          isCartCheckout={checkoutState.isCartCheckout}
          profile={profile}
          onClose={() => setCheckoutState(null)}
          onPlaceOrder={handlePlaceOrder}
          onClearCart={handleClearCart}
          onViewOrders={() => {
            setSelectedOrderId(null);
            setIsOrdersOpen(true);
          }}
          onTrackOrder={(orderId) => {
            setSelectedOrderId(orderId);
            setIsOrdersOpen(true);
          }}
        />
      )}
      <ProductModal
        product={selectedProduct}
        isFavorite={
          selectedProduct
            ? favorites.some((item) => item.id === selectedProduct.id)
            : false
        }
        onToggleFavorite={handleToggleFavorite}
        onAddToWishlist={handleAddToWishlist}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />
      {isProfileOpen && (
        <ProfileModal
          isOpen={isProfileOpen}
          onClose={() => setIsProfileOpen(false)}
          profile={profile}
          onSaveProfile={handleSaveProfile}
        />
      )}
    </>
  );
};

export default App;