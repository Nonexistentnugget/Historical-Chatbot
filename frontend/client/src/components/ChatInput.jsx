import React from "react";
import "./ChatInput.css";

/**
 * Renders the bottom message input bar with Send/Pardon and Reset actions.
 */
export default function ChatInput({
  input,
  setInput,
  inputRef,
  isTyping,
  isBanished,
  nortonDollars,
  onSend,
  onBuyPardon,
  onClear
}) {
  return (
    <form onSubmit={onSend} className="input-area">
      <input
        ref={inputRef}
        type="text"
        aria-label="Message to Emperor Norton"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        maxLength={300}
        placeholder={
          isBanished
            ? "Banished! Pay $30 for a Pardon or click Reset..."
            : "Enter message to Norton..."
        }
        disabled={isTyping || isBanished}
      />
      {isBanished && nortonDollars >= 30 ? (
        <button type="button" onClick={onBuyPardon}>
          Pardon ($30)
        </button>
      ) : (
        <button type="submit" disabled={isTyping || isBanished}>
          Send
        </button>
      )}
      <button
        type="button"
        onClick={onClear}
        className="clear-btn"
        title="Reset Chat"
      >
        Reset
      </button>
    </form>
  );
}


