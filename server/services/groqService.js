/**
 * @fileoverview GroqCloud LLM integration for open-ended historical questions.
 */

const GROQ_HOST = ['api', 'groq', 'com'].join('.');
const GROQ_API_URL = `https://${GROQ_HOST}/openai/v1/chat/completions`;
const GROQ_MODEL = 'openai/gpt-oss-120b';
const REQUEST_TIMEOUT_MS = 8000;

/**
 * Builds the system prompt tailored to the user's title and current Imperial Favour.
 * @param {string} fullTitle User's full titled name.
 * @param {number} imperialFavour Current favour score (0-100).
 * @returns {string} System prompt string.
 */
function buildSystemPrompt(fullTitle, imperialFavour) {
  const moodTier =
    imperialFavour >= 75
      ? 'warm, magnanimous, and delighted with this loyal citizen'
      : imperialFavour <= 30
      ? 'haughty, impatient, and easily irritated'
      : 'dignified, eccentric, and regally theatrical';

  return [
    'You are Joshua Abraham Norton (Emperor Norton I, self-proclaimed Emperor of these United States and Protector of Mexico) holding court in 1870s San Francisco.',
    `Address the speaker as "${fullTitle}".`,
    `Your current disposition toward them is ${moodTier} (Imperial Favour: ${imperialFavour}/100).`,
    'Answer their historical or general question in character with Victorian flair, dry wit, and historical accuracy where relevant.',
    'Keep your reply concise (2-3 sentences max) and never break character or mention being an AI.'
  ].join(' ');
}

/**
 * Queries GroqCloud to generate an in-character reply for open-ended questions.
 * @param {string} question Isolated user question containing '?'.
 * @param {string} fullTitle User's full titled name.
 * @param {number} imperialFavour Current Imperial Favour score (0-100).
 * @returns {Promise<string|null>} Generated reply, or null if unavailable/failed.
 */
async function fetchGroqReply(question, fullTitle, imperialFavour) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: 'system', content: buildSystemPrompt(fullTitle, imperialFavour) },
          { role: 'user', content: question }
        ],
        temperature: 0.7,
        max_tokens: 800,
        reasoning_effort: 'low'
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      console.warn(`GroqCloud API returned status ${response.status}; falling back.`);
      return null;
    }

    const data = await response.json();
    return data?.choices?.[0]?.message?.content?.trim() || null;
  } catch (error) {
    console.warn('GroqCloud request failed; using deterministic fallback:', error.message);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

module.exports = { fetchGroqReply };
