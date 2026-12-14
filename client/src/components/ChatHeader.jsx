import React from "react";
import nortonCrest from "../assets/norton-avatar.svg";
import "./ChatHeader.css";

/**
 * Displays the Imperial Crest and title banner.
 */
export default function ChatHeader() {
  return (
    <header className="chat-header">
      <div className="header-title-group">
        <img
          src={nortonCrest}
          alt="Imperial Crest of Emperor Norton"
          className="header-crest"
        />
        <h1>Speak to Emperor Norton</h1>
        <p className="header-subtitle">
          Emperor of these United States &amp; Protector of Mexico
        </p>
      </div>
    </header>
  );
}
