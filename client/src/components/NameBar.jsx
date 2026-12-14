import React from "react";
import "./NameBar.css";

/**
 * Allows the user to declare or edit their speaker name.
 */
export default function NameBar({
  userName,
  setUserName,
  isNameSet,
  setIsNameSet,
  titledSpeaker,
  onSubmit
}) {
  if (!isNameSet) {
    return (
      <form onSubmit={onSubmit} className="name-bar">
        <label htmlFor="citizen-name-input" className="name-bar-label">
          Your Name:
        </label>
        <input
          id="citizen-name-input"
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Enter your name..."
          maxLength={24}
        />
        <button type="submit">Set Name</button>
      </form>
    );
  }

  return (
    <div className="name-status">
      <span>
        Speaking as: <strong>{titledSpeaker}</strong>
      </span>
      <button onClick={() => setIsNameSet(false)} className="edit-name-btn">
        Change
      </button>
    </div>
  );
}
