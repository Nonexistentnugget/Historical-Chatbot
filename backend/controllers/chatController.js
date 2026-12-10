/**
 * @fileoverview HTTP request handlers for the Emperor Norton chat endpoints.
 */

const { processChatMessage, getStarterSuggestions } = require('../services/chatEngine');

/**
 * Returns the starter prompts shown before the first chat reply.
 * @route GET /api/suggestions
 */
function getSuggestions(req, res) {
  res.json({ suggestions: getStarterSuggestions() });
}

/**
 * Processes an incoming chat message and returns the updated state and reply.
 * @route POST /api/chat
 */
async function handleChat(req, res) {
  if (req.body && typeof req.body === 'object' && typeof req.body.message !== 'string') {
    return res.status(400).json({ error: 'Petition message must be a text string.' });
  }

  try {
    const result = await processChatMessage(req.body);
    res.json(result);
  } catch (error) {
    console.error('Chat controller error:', error);
    res.status(500).json({ error: 'The Royal Court encountered an unexpected error.' });
  }
}

module.exports = { getSuggestions, handleChat };

