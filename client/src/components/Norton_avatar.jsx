/**
 * @fileoverview Reusable circular avatar component for Emperor Norton's portrait,
 * including automatic fallback rendering if the image fails to load.
 */

import { useState } from "react";
import "./Norton_avatar.css";

/**
 * @typedef {object} AvatarProps
 * @property {string} [src=""] Image URL or imported asset path for the portrait.
 * @property {string} [alt="Emperor Norton"] Accessible alternative text for the portrait.
 * @property {number} [size=150] Diameter of the avatar container in pixels.
 */

/**
 * Renders Emperor Norton's portrait image at a given pixel dimension, falling back
 * to a monogram badge if no source is provided or the image fails to load.
 * @param {AvatarProps} props Component properties.
 * @returns {JSX.Element} Styled avatar wrapper element.
 */
export default function Avatar({ src = "", alt = "Emperor Norton", size = 150 }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <div className="avatar" style={{ "--avatar-size": `${size}px` }}>
      {showImage ? (
        <img
          className="avatar_img"
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="avatar_fallback" aria-hidden="true">N</span>
      )}
    </div>
  );
}
