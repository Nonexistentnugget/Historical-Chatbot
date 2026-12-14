const { afterEach, test } = require('node:test');
const assert = require('node:assert/strict');
const { processChatMessage, getStarterSuggestions } = require('./chatEngine');

const originalApiKey = process.env.GROQ_API_KEY;

test.beforeEach(() => {
  delete process.env.GROQ_API_KEY;
});

afterEach(() => {
  if (originalApiKey === undefined) {
    delete process.env.GROQ_API_KEY;
  } else {
    process.env.GROQ_API_KEY = originalApiKey;
  }
});

test('returns a predefined historical reply and contextual suggestions', async () => {
  const result = await processChatMessage({
    message: 'Tell me about the Bay Bridge',
    userName: 'Ada',
    imperialFavour: 50,
    nortonDollars: 0
  });

  assert.match(result.reply, /suspension bridge to Oakland/i);
  assert.equal(result.imperialFavour, 60);
  assert.equal(result.nortonDollars, 0);
  assert.equal(result.banished, false);
  assert.equal(result.suggestions.length, 3);
  assert.match(result.suggestions[0], /currency|bonds/i);
});

test('substitutes the declared name in a matching response', async () => {
  const result = await processChatMessage({
    message: 'I am a citizen',
    userName: 'Ada'
  });

  assert.match(result.reply, /Ada/);
  assert.doesNotMatch(result.reply, /\{name\}/);
});

test('selects favour-specific replies and clamps favour at one hundred', async () => {
  const highFavour = await processChatMessage({
    message: 'How are you?',
    userName: 'Ada',
    imperialFavour: 75
  });
  const lowFavour = await processChatMessage({
    message: 'How are you?',
    userName: 'Ada',
    imperialFavour: 25
  });
  const maximumFavour = await processChatMessage({
    message: 'How are you?',
    userName: 'Ada',
    imperialFavour: 99
  });

  assert.match(highFavour.reply, /Never better, Ada/);
  assert.equal(highFavour.imperialFavour, 80);
  assert.match(lowFavour.reply, /endured better days/);
  assert.equal(lowFavour.imperialFavour, 30);
  assert.equal(maximumFavour.imperialFavour, 100);
});

test('applies the Frisco penalties and clamps Norton Dollars at zero', async () => {
  const withBalance = await processChatMessage({
    message: 'I said Frisco.',
    imperialFavour: 50,
    nortonDollars: 100
  });
  const withoutEnoughBalance = await processChatMessage({
    message: 'FRISCO',
    imperialFavour: 50,
    nortonDollars: 10
  });

  assert.equal(withBalance.imperialFavour, 15);
  assert.equal(withBalance.nortonDollars, 75);
  assert.match(withBalance.reply, /TWENTY-FIVE DOLLARS/i);
  assert.equal(withoutEnoughBalance.nortonDollars, 0);
});

test('returns banishment when a matching response reduces favour to zero', async () => {
  const result = await processChatMessage({
    message: 'You are a phony',
    imperialFavour: 15,
    nortonDollars: 5
  });

  assert.equal(result.imperialFavour, 0);
  assert.equal(result.nortonDollars, 0);
  assert.equal(result.banished, true);
  assert.deepEqual(result.suggestions, []);
  assert.match(result.reply, /BANISHED/i);
});

test('returns a deterministic fallback without an API key', async (t) => {
  const fetchMock = t.mock.method(globalThis, 'fetch', async () => {
    throw new Error('Fetch should not run when no Groq API key is configured');
  });

  const result = await processChatMessage({
    message: 'What lies beyond the stars?',
    userName: 'Ada',
    imperialFavour: 50
  });

  assert.match(result.reply, /UNSURE/);
  assert.match(result.reply, /Ada/);
  assert.equal(fetchMock.mock.callCount(), 0);
});

test('uses a generated reply for an unmatched question when Groq succeeds', async (t) => {
  process.env.GROQ_API_KEY = 'test-key';
  const fetchMock = t.mock.method(globalThis, 'fetch', async (_url, options) => {
    assert.equal(options.headers.Authorization, 'Bearer test-key');
    return {
      ok: true,
      json: async () => ({
        choices: [{ message: { content: '  A reply from the Royal Court.  ' } }]
      })
    };
  });

  const result = await processChatMessage({
    message: 'What lies beyond the stars?',
    userName: 'Ada',
    courtTitle: 'Protector',
    imperialFavour: 80,
    nortonDollars: 12
  });

  assert.equal(result.reply, 'A reply from the Royal Court.');
  assert.equal(result.imperialFavour, 80);
  assert.equal(result.nortonDollars, 12);
  const request = JSON.parse(fetchMock.mock.calls[0].arguments[1].body);
  assert.equal(request.messages[0].role, 'system');
  assert.match(request.messages[0].content, /Protector Ada/);
  assert.equal(request.messages[1].content, 'What lies beyond the stars?');
});

test('uses a predefined reply before considering Groq for a matching question', async (t) => {
  process.env.GROQ_API_KEY = 'test-key';
  const fetchMock = t.mock.method(globalThis, 'fetch', async () => {
    throw new Error('Predefined replies should not call Groq');
  });

  const result = await processChatMessage({
    message: 'What of the Bay Bridge?',
    userName: 'Ada'
  });

  assert.match(result.reply, /suspension bridge to Oakland/i);
  assert.equal(fetchMock.mock.callCount(), 0);
});

test('falls back deterministically when the Groq request fails', async (t) => {
  process.env.GROQ_API_KEY = 'test-key';
  t.mock.method(console, 'warn', () => {});
  t.mock.method(globalThis, 'fetch', async () => {
    throw new Error('simulated network failure');
  });

  const result = await processChatMessage({
    message: 'What lies beyond the stars?',
    imperialFavour: 50
  });

  assert.match(result.reply, /UNSURE/);
  assert.equal(result.banished, false);
});

test('caps the message length before building the fallback', async () => {
  const result = await processChatMessage({
    message: `${'x'.repeat(300)}z`,
    imperialFavour: 50
  });

  assert.ok(result.reply.includes('x'.repeat(300)));
  assert.equal(result.reply.includes('x'.repeat(300) + 'z'), false);
});

test('limits starter suggestions to three', () => {
  assert.equal(getStarterSuggestions().length, 3);
});
