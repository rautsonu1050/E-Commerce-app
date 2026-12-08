import "./Banner.css";

const Banner = ({ onShopNow }) => {
  return (
    <section className="banner-container">
      <div className="banner-content">
        <span className="banner-tag">New Season Sale • Up to 30% Off</span>
        <h1>Step Into Comfort & Style</h1>
        <p>
          Explore trending sneakers, flats, sandals, and heels from Nike,
          Adidas, Puma, and Vans.
        </p>
        <button className="banner-btn" onClick={onShopNow}>
          Shop Sneakers
        </button>
      </div>

      <img
        src="https://m.media-amazon.com/images/I/519MRhRKGFL._AC_UX575_.jpg"
        alt="Featured Sneaker"
        className="banner-img"
      />
    </section>
  );
};

export default Banner;