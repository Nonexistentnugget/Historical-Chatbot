import React, { useEffect, useRef } from "react";
import Avatar from "./Norton_avatar.jsx";
import { YouTubeEmbed } from "./YouTubeEmbed.jsx";
import profilePic from "../assets/Norton_profile_pic.jpg";
import parchmentBg from "../assets/parchment.svg";
import "./MessageList.css";

const formatTimestamp = (timestamp) =>
  new Date(timestamp).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit"
  });

/**
 * Renders the scrollable parchment chat feed, media attachments, prompt chips, and typing indicator.
 */
export default function MessageList({
  messages,
  isTyping,
  isServerOnline,
  isBanished,
  darkMode,
  titledSpeaker,
  onSelectSuggestion
}) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const statusText = !isServerOnline ? "Offline" : isBanished ? "Banished" : "In Court";
  const statusClass = !isServerOnline
    ? "status-offline"
    : isBanished
    ? "status-banished"
    : "status-online";

  return (
    <div
      className="chat-window"
      style={
        !darkMode
          ? {
              backgroundImage: `url(${parchmentBg})`,
              backgroundRepeat: "repeat",
              backgroundSize: "300px 300px"
            }
          : undefined
      }
    >
      <div className="court-banner">
        <span className="court-banner-ornament">
          ✦ Imperial Court of San Francisco • Est. 1859 ✦
        </span>
        <p>
          Petition His Majesty on the Bay Bridge, Congress, or the realm—mind your
          manners, and never utter the word <em>&ldquo;Frisco.&rdquo;</em>
        </p>
      </div>

      {messages.map((msg, index) => (
        <div key={msg.id} className={`message-row ${msg.sender}`}>
          {msg.sender === "bot" && (
            <div className="msg-avatar">
              <Avatar src={profilePic} size={106} />
              <span className={`court-status ${statusClass}`}>
                <span className="status-dot" /> {statusText}
              </span>
            </div>
          )}
          <div className="message-group">
            <span className="sender-tag">
              {msg.sender === "bot" ? "Emperor Norton I" : titledSpeaker}
            </span>
            <div className="message-bubble">{msg.text}</div>
            {msg.sender === "bot" && msg.image?.id === "norton-uniform" && (
              <figure className="message-image">
                <img src={msg.image.url} alt={msg.image.alt} loading="lazy" />
                <figcaption>{msg.image.caption}</figcaption>
              </figure>
            )}
            {msg.sender === "bot" && msg.videoId && (
              <YouTubeEmbed videoId={msg.videoId} />
            )}
            {msg.timestamp && (
              <time className="message-time" dateTime={msg.timestamp}>
                {formatTimestamp(msg.timestamp)}
              </time>
            )}
            {msg.sender === "bot" &&
              index === messages.length - 1 &&
              !isTyping &&
              msg.suggestions?.length > 0 && (
                <div
                  className="suggested-prompts"
                  role="group"
                  aria-label="Suggested replies"
                >
                  {msg.suggestions.slice(0, 3).map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      className="suggested-prompt"
                      onClick={() => onSelectSuggestion(prompt)}
                      disabled={isBanished}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
          </div>
        </div>
      ))}

      {isTyping && (
        <div className="message-row bot">
          <div className="msg-avatar">
            <Avatar src={profilePic} size={106} />
            <span className={`court-status ${statusClass}`}>
              <span className="status-dot" /> {statusText}
            </span>
          </div>
          <div className="message-group">
            <span className="sender-tag">Emperor Norton I</span>
            <div className="message-bubble typing-bubble">
              <span>.</span>
              <span>.</span>
              <span>.</span>
            </div>
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
}

