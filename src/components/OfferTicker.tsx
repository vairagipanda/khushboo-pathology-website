import { Link } from "react-router-dom";
import { OFFERS } from "../data/offers";

/**
 * Continuously scrolling offers bar. The list is rendered twice for a
 * seamless loop; the duplicate is hidden from assistive technology.
 * Animation pauses on hover/focus and respects prefers-reduced-motion.
 */
export const OfferTicker = () => {
  if (OFFERS.length === 0) return null;

  const items = (hidden: boolean) => (
    <div className="ticker__group" aria-hidden={hidden || undefined}>
      {OFFERS.map((offer, i) => (
        <Link to="/book-appointment" className="ticker__item" key={i} tabIndex={hidden ? -1 : 0}>
          {offer}
        </Link>
      ))}
    </div>
  );

  return (
    <div className="ticker" role="region" aria-label="Current offers and discounts">
      <div className="ticker__track">
        {items(false)}
        {items(true)}
      </div>
    </div>
  );
};
