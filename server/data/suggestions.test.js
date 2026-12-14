const { test } = require('node:test');
const assert = require('node:assert/strict');
const { getStarterSuggestions, processChatMessage } = require('../services/chatEngine');
const { defaultSuggestions, contextualSuggestions } = require('./suggestions');

test('returns up to three valid starter prompts without exposing the source array', () => {
  const starterPrompts = getStarterSuggestions();

  assert.deepEqual(starterPrompts, defaultSuggestions.slice(0, 3));
  assert.ok(starterPrompts.length <= 3);
  assert.ok(starterPrompts.every((prompt) => typeof prompt === 'string' && prompt.trim()));

  starterPrompts.push('A temporary prompt');
  assert.equal(defaultSuggestions.includes('A temporary prompt'), false);
});

test('defines valid keywords and no more than three prompts for each topic', () => {
  assert.ok(contextualSuggestions.length > 0);

  for (const topic of contextualSuggestions) {
    assert.ok(topic.keywords.length > 0);
    assert.ok(topic.keywords.every((keyword) => typeof keyword === 'string' && keyword.trim()));
    assert.ok(topic.prompts.length > 0 && topic.prompts.length <= 3);
    assert.ok(topic.prompts.every((prompt) => typeof prompt === 'string' && prompt.trim()));
  }
});

test('returns the default prompts when no contextual topic matches', async () => {
  const result = await processChatMessage({
    message: 'unmatchedzzzz',
    imperialFavour: 50,
    nortonDollars: 0
  });

  assert.deepEqual(result.suggestions, getStarterSuggestions());
});

for (const [index, topic] of contextualSuggestions.entries()) {
  test(`selects the contextual prompts for topic ${index + 1}`, async () => {
    let selectedPrompts;

    for (const keyword of topic.keywords) {
      const result = await processChatMessage({
        message: keyword,
        imperialFavour: 50,
        nortonDollars: 0
      });

      if (JSON.stringify(result.suggestions) === JSON.stringify(topic.prompts)) {
        selectedPrompts = result.suggestions;
        break;
      }
    }

    assert.deepEqual(selectedPrompts, topic.prompts);
  });
}
