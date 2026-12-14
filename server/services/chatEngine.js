/**
 * @fileoverview Core conversation engine combining deterministic rules and LLM fallback.
 */

const {
  predefinedResponses,
  defaultSuggestions,
  contextualSuggestions
} = require('../data/responses');
const { fetchGroqReply } = require('./groqService');

/**
 * Matches a keyword as a whole word, ignoring case and escaping regex characters.
 * @param {string} text Message text to search.
 * @param {string} keyword Keyword or phrase to find.
 * @returns {boolean} Whether the text contains the keyword.
 */
function matchesKeyword(text, keyword) {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`\\b${escaped}\\b`, 'i').test(text);
}

/**
 * Selects up to three follow-up suggestions for the message's topic, or the defaults.
 * @param {string} message Message used to determine the topic.
 * @returns {string[]} Suggested follow-up prompts.
 */
function getSuggestions(message) {
  const topic = contextualSuggestions.find((suggestionSet) =>
    suggestionSet.keywords.some((keyword) => matchesKeyword(message, keyword))
  );
  return (topic?.prompts || defaultSuggestions).slice(0, 3);
}

/**
 * Returns the initial starter suggestions.
 * @returns {string[]} Up to three starter prompts.
 */
function getStarterSuggestions() {
  return defaultSuggestions.slice(0, 3);
}

/**
 * Builds a mood-appropriate fallback reply when no rule or LLM response applies.
 * @param {string} message Sanitized user message.
 * @param {string} fullTitle User's full titled name.
 * @param {number} favour Current Imperial Favour.
 * @returns {string} Fallback reply string.
 */
function buildFallbackReply(message, fullTitle, favour) {
  if (favour >= 75) {
    return `An intriguing thought, dear ${fullTitle}, though the Royal Archives hold no decree on "${message}". Ask me of the Bay Bridge, Congress, or my noble hounds!`;
  }
  if (favour <= 30) {
    return `The Emperor grows weary of riddles like "${message}", ${fullTitle}. Speak plainly or risk banishment.`;
  }
  return `The Emperor is... UNSURE of what to say in response to "${message}", ${fullTitle}. Try asking about the Bay Bridge, Congress, or Queen Victoria!`;
}

/**
 * Processes an incoming chat turn and returns the resulting state and reply payload.
 * @param {object} payload Incoming chat parameters.
 * @returns {Promise<object>} Chat response payload.
 */
async function processChatMessage({
  message: rawMessage = '',
  userName = 'Citizen',
  courtTitle = '',
  imperialFavour = 50,
  nortonDollars = 0
}) {
  const message = String(rawMessage).slice(0, 300);
  const fullTitle = courtTitle ? `${courtTitle} ${userName}` : userName;

  if (imperialFavour <= 0) {
    return {
      reply: `Silence! You are BANISHED from the Empire, ${fullTitle}. Pay $30 Norton Dollars for a Royal Pardon or reset your audience.`,
      imperialFavour: 0,
      nortonDollars,
      banished: true,
      suggestions: []
    };
  }

  const match = predefinedResponses.find((entry) =>
    entry.keywords.some((word) => matchesKeyword(message, word))
  );

  if (match) {
    const updatedFavour = Math.max(0, Math.min(100, imperialFavour + (match.favourChange || 0)));
    const updatedDollars = Math.max(0, nortonDollars + (match.dollarChange || 0));

    if (updatedFavour === 0) {
      const banishedReply = `${match.reply} ENOUGH! Your Imperial Favour has fallen to zero. You are hereby BANISHED from San Francisco!`.replaceAll('{name}', fullTitle);
      return {
        reply: banishedReply,
        imperialFavour: 0,
        nortonDollars: updatedDollars,
        banished: true,
        suggestions: []
      };
    }

    let chosenReply = match.reply;
    if (updatedFavour >= 75 && match.highFavourReply) {
      chosenReply = match.highFavourReply;
    } else if (updatedFavour <= 30 && match.lowFavourReply) {
      chosenReply = match.lowFavourReply;
    }

    return {
      reply: chosenReply.replaceAll('{name}', fullTitle),
      imperialFavour: updatedFavour,
      nortonDollars: updatedDollars,
      banished: false,
      suggestions: getSuggestions(message),
      videoId: match.videoId || null,
      image: match.image || null
    };
  }

  if (message.includes('?')) {
    const groqReply = await fetchGroqReply(message.trim(), fullTitle, imperialFavour);
    if (groqReply) {
      return {
        reply: groqReply,
        imperialFavour,
        nortonDollars,
        banished: false,
        suggestions: getSuggestions(message)
      };
    }
  }

  return {
    reply: buildFallbackReply(message, fullTitle, imperialFavour),
    imperialFavour,
    nortonDollars,
    banished: false,
    suggestions: getSuggestions(message)
  };
}

module.exports = { processChatMessage, getStarterSuggestions };
