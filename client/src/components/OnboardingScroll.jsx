import React, { useEffect, useRef } from "react";
import "./OnboardingScroll.css";

/**
 * Dismissible Imperial Proclamation scroll modal explaining the basics on first visit.
 */
export default function OnboardingScroll({ isOpen, onClose }) {
  const closeBtnRef = useRef(null);
  const enterBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    enterBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab") {
        const first = closeBtnRef.current;
        const last = enterBtnRef.current;
        if (!first || !last) return;

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="scroll-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-scroll-title"
      onClick={onClose}
    >
      <div className="imperial-scroll" onClick={(e) => e.stopPropagation()}>
        <div className="scroll-roller scroll-roller-top" aria-hidden="true" />

        <div className="scroll-body">
          <button
            ref={closeBtnRef}
            type="button"
            className="scroll-close-btn"
            onClick={onClose}
            aria-label="Close welcome scroll"
          >
            ✕
          </button>

          <span className="scroll-kicker">✦ Imperial Proclamation ✦</span>
          <h2 id="onboarding-scroll-title">Welcome to the Court of Norton I</h2>
          <p className="scroll-intro">
            You are granted an audience with Joshua Abraham Norton, Emperor of
            these United States &amp; Protector of Mexico.
          </p>

          <ul className="scroll-rules">
            <li>
              <strong>1. State Your Name:</strong> Enter your name in the top
              bar so His Majesty knows whom he addresses.
            </li>
            <li>
              <strong>2. Mind Your Manners:</strong> Ask about the Bay Bridge,
              Congress, or Bummer &amp; Lazarus—but never utter{" "}
              <em>&ldquo;Frisco,&rdquo;</em> lest your Imperial Favour drop to
              zero and you face banishment!
            </li>
            <li>
              <strong>3. Earn Norton Dollars:</strong> Each message earns{" "}
              <strong>$10</strong> to spend in the <strong>Treasury</strong> on
              noble titles, treats, or a Royal Pardon.
            </li>
          </ul>

          <div className="scroll-actions">
            <button
              ref={enterBtnRef}
              type="button"
              className="scroll-cta-btn"
              onClick={onClose}
            >
              Enter the Court
            </button>
          </div>
        </div>

        <div className="scroll-roller scroll-roller-bottom" aria-hidden="true" />
      </div>
    </div>
  );
}

