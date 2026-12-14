const { afterEach, test } = require('node:test');
const assert = require('node:assert/strict');
const { fetchGroqReply } = require('./groqService');

const originalApiKey = process.env.GROQ_API_KEY;

afterEach(() => {
  if (originalApiKey === undefined) {
    delete process.env.GROQ_API_KEY;
  } else {
    process.env.GROQ_API_KEY = originalApiKey;
  }
});

test('does not make a request when no API key is configured', async (t) => {
  delete process.env.GROQ_API_KEY;
  const fetchMock = t.mock.method(globalThis, 'fetch', async () => null);

  assert.equal(await fetchGroqReply('A question?', 'Citizen', 50), null);
  assert.equal(fetchMock.mock.callCount(), 0);
});

test('returns trimmed content and sends the configured request', async (t) => {
  process.env.GROQ_API_KEY = 'test-key';
  const fetchMock = t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.match(url, /api\.groq\.com\/openai\/v1\/chat\/completions$/);
    assert.equal(options.method, 'POST');
    assert.equal(options.headers.Authorization, 'Bearer test-key');
    assert.ok(options.signal instanceof AbortSignal);
    return {
      ok: true,
      json: async () => ({
        choices: [{ message: { content: '  His Majesty answers.  ' } }]
      })
    };
  });

  const reply = await fetchGroqReply('A question?', 'Duke Ada', 90);

  assert.equal(reply, 'His Majesty answers.');
  const request = JSON.parse(fetchMock.mock.calls[0].arguments[1].body);
  assert.match(request.messages[0].content, /Duke Ada/);
  assert.match(request.messages[0].content, /90\/100/);
  assert.equal(request.messages[1].content, 'A question?');
});

test('returns null for an unsuccessful API response', async (t) => {
  process.env.GROQ_API_KEY = 'test-key';
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async () => ({ ok: false, status: 503 }));

  assert.equal(await fetchGroqReply('A question?', 'Citizen', 50), null);
});

test('returns null when the response has no generated message', async (t) => {
  process.env.GROQ_API_KEY = 'test-key';
  t.mock.method(globalThis, 'fetch', async () => ({
    ok: true,
    json: async () => ({ choices: [] })
  }));

  assert.equal(await fetchGroqReply('A question?', 'Citizen', 50), null);
});

test('returns null when the request is aborted or otherwise fails', async (t) => {
  process.env.GROQ_API_KEY = 'test-key';
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async (_url, { signal }) => {
    assert.ok(signal instanceof AbortSignal);
    const error = new Error('simulated aborted request');
    error.name = 'AbortError';
    throw error;
  });

  assert.equal(await fetchGroqReply('A question?', 'Citizen', 50), null);
});
