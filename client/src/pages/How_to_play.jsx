import { useState } from "react";
import { Link } from "react-router-dom";
import "./How_to_play.css";

/**
 * @typedef {object} GuideFeature
 * @property {string} id Stable identifier used to select the feature.
 * @property {string} label Text shown in the feature list.
 * @property {string} title Heading displayed in the detail panel.
 * @property {string} description Summary of the feature.
 * @property {string[]} steps Instructions for using the feature.
 * @property {string} [tip] Optional practical court tip for the selected mechanic.
 */

/** @type {GuideFeature[]} */
const guideFeatures = [
  {
    id: "court-scroll",
    label: "Court Scroll",
    title: "Reopen the welcome scroll",
    description:
      "The Court Scroll repeats the introductory proclamation and its essential rules.",
    steps: [
      "Select Court Scroll above the conversation to open it again.",
      "Select Enter the Court or the close button when you are ready to return."
    ],
    tip: "Pressing Escape or clicking outside the scroll also dismisses it immediately."
  },
  {
    id: "audience",
    label: "Begin an audience",
    title: "Begin your audience",
    description:
      "Enter a name before speaking to the Emperor. Your name appears beside your messages, and you can change it at any time.",
    steps: [
      "Type your name in the field above the chat and select Set Name.",
      "Use the Change button if you want to edit the name later."
    ],
    tip: "Any title you equip in Imperial Settings automatically prefixes your citizen name."
  },
  {
    id: "conversation",
    label: "Chat and prompts",
    title: "Continue the conversation",
    description:
      "Write a message and send it to Emperor Norton. If you need an idea, use one of the suggested prompts beneath his latest reply.",
    steps: [
      "Select a prompt to send it as your next message, or type your own.",
      "The prompt suggestions may change with the topic of the conversation."
    ],
    tip: "Try asking about the Bay Bridge, Congress, taxes, or Bummer & Lazarus."
  },
  {
    id: "favour",
    label: "Imperial Favour",
    title: "Mind the Emperor's favour",
    description:
      "Imperial Favour reflects the Emperor's opinion of your conduct. Your messages can raise or lower it, and the meter shows your current standing.",
    steps: [
      "Keep an eye on the mood label and favour bar.",
      "If favour reaches zero, you are banished from the Empire.",
      "Never say “Frisco”: it costs 35 Favour and $25 Norton Dollars, and can cause banishment when your Favour is 35 or lower."
    ],
    tip: "Respectful addresses and historical curiosity raise your standing toward Delighted."
  },
  {
    id: "dollars",
    label: "Norton Dollars",
    title: "Earn and spend Norton Dollars",
    description:
      "You receive $10 Norton Dollars when you send a message. Certain interactions may adjust your balance.",
    steps: [
      "Your balance is displayed above the conversation.",
      "If banished, you can pay $30 for a pardon when your balance allows."
    ],
    tip: "Emperor Norton famously issued his own Imperial scrip in 19th-century San Francisco."
  },
  {
    id: "treasury",
    label: "Royal Treasury",
    title: "Shop at the Royal Treasury",
    description:
      "Spend Norton Dollars on Imperial Favour boosts, noble titles, and the Imperial Gold Regalia theme.",
    steps: [
      "Select Treasury beside your balance to see the available items and prices.",
      "Choose Buy when you have enough Norton Dollars. Permanent items you already own are marked Owned.",
      "Favour boosts take effect immediately, while purchased titles and the Gold Regalia theme are saved to your court."
    ],
    tip: "Once unlocked, equip your noble titles or Gold Regalia theme in Imperial Settings."
  },
  {
    id: "banishment",
    label: "Banishment and pardon",
    title: "Return from banishment",
    description:
      "At zero Imperial Favour, the Emperor banishes you and disables the chat input. You may reset the conversation or purchase a Royal Pardon.",
    steps: [
      "Choose Reset to begin the audience again, or",
      "Select Pardon ($30) if you have enough Norton Dollars. The pardon restores favour to 35."
    ],
    tip: "Keep at least $30 in reserve if you plan to test His Majesty's patience."
  },
  {
    id: "settings",
    label: "Personalise settings",
    title: "Personalise your court",
    description:
      "Open Settings to adjust the appearance and accessibility of the chat.",
    steps: [
      "Switch dark mode on or off and change the text size.",
      "Enable voice narration and adjust its volume.",
      "Choose an Imperial title for the name shown with your messages."
    ],
    tip: "Your display preferences and unlocked Treasury items remain saved across reloads."
  },
  {
    id: "transcript",
    label: "Transcript and reset",
    title: "Save or reset the conversation",
    description:
      "The Settings page has tools for saving a copy of the chat or starting over.",
    steps: [
      "Select Save Transcript (.txt) to download the conversation.",
      "Select Reset Imperial Favour to clear the chat and restore the starting values."
    ],
    tip: "Resetting clears your dialogue and Favour while preserving your citizen name."
  }
];

/** Renders the interactive feature guide. */
export default function HowToPlay() {
  const [selectedId, setSelectedId] = useState(guideFeatures[0].id);
  const selectedIndex = guideFeatures.findIndex((feature) => feature.id === selectedId);
  const selectedFeature = guideFeatures[selectedIndex] || guideFeatures[0];

  return (
    <main className="how-to-play-page">
      <header className="how-to-play-header">
        <p className="how-to-play-eyebrow">✦ A Citizen&apos;s Guide to the Realm ✦</p>
        <h1>How to Play</h1>
        <p className="how-to-play-subtitle">
          Learn the ways of the Imperial Court and make the most of your audience.
        </p>
      </header>

      <div className="how-to-play-container">
        <div className="how-to-play-layout">
          <nav className="how-to-play-navigation" aria-label="Guide features">
            <h2>Court Mechanics</h2>
            <ul>
              {guideFeatures.map((feature, idx) => (
                <li key={feature.id}>
                  <button
                    type="button"
                    className={`how-to-play-link${selectedId === feature.id ? " active" : ""}`}
                    aria-pressed={selectedId === feature.id}
                    aria-controls="how-to-play-detail"
                    onClick={() => setSelectedId(feature.id)}
                  >
                    <span className="guide-nav-num">0{idx + 1}</span>
                    <span>{feature.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <article className="how-to-play-detail" id="how-to-play-detail" aria-live="polite">
            <div className="guide-detail-top">
              <p className="guide-detail-kicker">
                Imperial Guide • Section {selectedIndex + 1} of {guideFeatures.length}
              </p>
              <h2>{selectedFeature.title}</h2>
              <p className="guide-detail-desc">{selectedFeature.description}</p>
            </div>

            <ol className="guide-steps-list">
              {selectedFeature.steps.map((step, idx) => (
                <li key={step} className="guide-step-card">
                  <span className="guide-step-badge">{idx + 1}</span>
                  <span className="guide-step-text">{step}</span>
                </li>
              ))}
            </ol>

            {selectedFeature.tip && (
              <div className="guide-tip-box">
                <strong>Imperial Note:</strong> {selectedFeature.tip}
              </div>
            )}

            <div className="guide-detail-footer">
              <Link to="/" className="guide-return-btn">
                Return to the Court →
              </Link>
            </div>
          </article>
        </div>

        <section className="guide-quick-strip" aria-label="At a glance summary">
          <div className="quick-stat-card">
            <strong>+$10 Per Message</strong>
            <span>Earned automatically for addressing the Throne</span>
          </div>
          <div className="quick-stat-card">
            <strong>-$35 Favour / -$25</strong>
            <span>Penalty for uttering the forbidden word &ldquo;Frisco&rdquo;</span>
          </div>
          <div className="quick-stat-card">
            <strong>$30 Royal Pardon</strong>
            <span>Lifts banishment and restores Favour to 35%</span>
          </div>
        </section>
      </div>
    </main>
  );
}

