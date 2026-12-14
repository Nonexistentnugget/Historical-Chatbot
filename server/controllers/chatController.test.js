const { test } = require('node:test');
const assert = require('node:assert/strict');
const { getSuggestions, handleChat } = require('./chatController');

function createResponse() {
  return {
    statusCode: 200,
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    }
  };
}

test('returns starter suggestions in the API response shape', () => {
  const response = createResponse();

  getSuggestions({}, response);

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.suggestions.length, 3);
});

test('returns a processed chat result as JSON', async () => {
  const response = createResponse();

  await handleChat({ body: { message: 'bridge', userName: 'Ada' } }, response);

  assert.equal(response.statusCode, 200);
  assert.match(response.body.reply, /bridge to Oakland/i);
  assert.equal(response.body.banished, false);
  assert.ok(Array.isArray(response.body.suggestions));
});

test('reports an unexpected chat-processing error as a 500 response', async (t) => {
  t.mock.method(console, 'error', () => {});
  const response = createResponse();

  await handleChat({ body: null }, response);

  assert.equal(response.statusCode, 500);
  assert.deepEqual(response.body, {
    error: 'The Royal Court encountered an unexpected error.'
  });
});
