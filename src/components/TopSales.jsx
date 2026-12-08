import { useEffect, useRef } from "react";
import Card from "./Card";
import "./TopSales.css";

const CARD_STEP_PX = 244;

const parseReviewCount = (reviews = "") => {
  const digits = String(reviews).replace(/\D/g, "");
  return digits ? Number(digits) : 0;
};

const TopSales = ({
  products = [],
  favorites = [],
  onToggleFavorite,
  onAddToWishlist,
  onAddToCart,
  onBuyNow,
  onViewProduct,
}) => {
  const marqueeRef = useRef(null);
  const trackRef = useRef(null);
  const isPausedRef = useRef(false);
  const isHoveringRef = useRef(false);
  const resumeTimerRef = useRef(null);

  const topProducts = [...products]
    .sort((a, b) => parseReviewCount(b.reviews) - parseReviewCount(a.reviews))
    .slice(0, 8);

  const scrollingProducts = [...topProducts, ...topProducts];

  useEffect(() => {
    const marquee = marqueeRef.current;
    const track = trackRef.current;
    if (!marquee || !track || topProducts.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let animationId;
    let lastTime = performance.now();
    let virtualScrollLeft = marquee.scrollLeft;
    const speedPxPerSec = 50;

    const step = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;

      if (!isPausedRef.current && !isHoveringRef.current && halfWidth > 0) {
        if (Math.abs(virtualScrollLeft - marquee.scrollLeft) > 2) {
          virtualScrollLeft = marquee.scrollLeft;
        }

        virtualScrollLeft += speedPxPerSec * dt;
        if (virtualScrollLeft >= halfWidth) {
          virtualScrollLeft -= halfWidth;
        }
        marquee.scrollLeft = virtualScrollLeft;
      }

      animationId = requestAnimationFrame(step);
    };

    animationId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animationId);
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
    };
  }, [topProducts.length]);

  if (!products.length) return null;

  const pauseTemporarily = (delay = 1500) => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
    isPausedRef.current = true;
    resumeTimerRef.current = setTimeout(() => {
      isPausedRef.current = false;
    }, delay);
  };

  const handleManualScroll = () => {
    const marquee = marqueeRef.current;
    const track = trackRef.current;
    if (!marquee || !track) return;

    const halfWidth = track.scrollWidth / 2;
    if (halfWidth > 0 && marquee.scrollLeft >= halfWidth) {
      marquee.scrollLeft -= halfWidth;
    }
  };

  const handlePrev = () => {
    const marquee = marqueeRef.current;
    const track = trackRef.current;
    if (!marquee || !track) return;

    pauseTemporarily(1500);

    const halfWidth = track.scrollWidth / 2;
    if (halfWidth > 0 && marquee.scrollLeft < CARD_STEP_PX) {
      marquee.scrollLeft += halfWidth;
    }

    marquee.scrollTo({
      left: marquee.scrollLeft - CARD_STEP_PX,
      behavior: "smooth",
    });
  };

  const handleNext = () => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    pauseTemporarily(1500);

    marquee.scrollBy({
      left: CARD_STEP_PX,
      behavior: "smooth",
    });
  };

  return (
    <section className="top-sales-section">
      <h2 className="top-sales-title">Top Sales</h2>

      <div className="top-sales-carousel">
        <button
          type="button"
          className="top-sales-nav-btn top-sales-nav-btn--prev"
          onClick={handlePrev}
          aria-label="Previous top sales"
        >
          &#8249;
        </button>

        <div
          ref={marqueeRef}
          className="top-sales-marquee"
          onMouseEnter={() => {
            isHoveringRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveringRef.current = false;
          }}
          onTouchStart={() => pauseTemporarily(2000)}
          onWheel={() => pauseTemporarily(1200)}
          onScroll={handleManualScroll}
        >
          <div ref={trackRef} className="top-sales-track">
            {scrollingProducts.map((product, index) => (
              <Card
                key={`${product.id ?? product.title}-${index}`}
                img={product.img}
                title={product.title}
                star={product.star}
                reviews={product.reviews}
                prevPrice={product.prevPrice}
                newPrice={product.newPrice}
                inStock={product.inStock !== false && product.stock !== 0}
                isFavorite={favorites.some((item) => item.id === product.id)}
                onToggleFavorite={() => onToggleFavorite?.(product)}
                onAddToWishlist={() => onAddToWishlist?.(product)}
                onAddToCart={() => onAddToCart(product)}
                onBuyNow={() => onBuyNow(product)}
                onViewProduct={() => onViewProduct(product)}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          className="top-sales-nav-btn top-sales-nav-btn--next"
          onClick={handleNext}
          aria-label="Next top sales"
        >
          &#8250;
        </button>
      </div>
    </section>
  );
};

export default TopSales;
