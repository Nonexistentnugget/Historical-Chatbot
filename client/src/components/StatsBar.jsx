import React from "react";
import "./StatsBar.css";

/**
 * Displays the user's Norton Dollar balance, Treasury toggle, Court Scroll trigger, and Imperial Favour bar.
 */
export default function StatsBar({
  nortonDollars,
  imperialFavour,
  isBanished,
  isShopOpen,
  onToggleShop,
  onOpenScroll
}) {
  const getEmperorMood = () => {
    if (isBanished || imperialFavour <= 0) return "Banished";
    if (imperialFavour >= 80) return "Delighted";
    if (imperialFavour >= 50) return "Pleased";
    if (imperialFavour >= 25) return "Indifferent";
    return "Displeased";
  };
  const favourHue = Math.max(0, Math.min(100, imperialFavour)) * 1.2;

  return (
    <div className="stats-bar">
      <div className="dollars-display">
        <strong>Norton Dollars:</strong> ${nortonDollars}{" "}
        <button
          type="button"
          className="treasury-toggle-btn"
          onClick={onToggleShop}
        >
          {isShopOpen ? "Hide Treasury" : "Treasury"}
        </button>
        <button
          type="button"
          className="treasury-toggle-btn"
          onClick={onOpenScroll}
        >
          Court Scroll
        </button>
      </div>

      <div className="favour-display">
        <span>
          <strong>Imperial Favour:</strong> {getEmperorMood()} ({imperialFavour}%)
        </span>
        <div className="favour-bar-track">
          <div
            className="favour-bar-fill"
            style={{
              width: `${imperialFavour}%`,
              backgroundColor: `hsl(${favourHue} 75% 45%)`
            }}
          />
        </div>
      </div>
    </div>
  );
}

