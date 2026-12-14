const { once } = require('node:events');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const chatRoutes = require('./chatRoutes');

async function startTestServer(t) {
  const app = express();
  app.use(express.json());
  app.use('/api', chatRoutes);

  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  }));

  return `http://127.0.0.1:${server.address().port}`;
}

test('GET /api/suggestions returns starter prompts over HTTP', async (t) => {
  const baseUrl = await startTestServer(t);

  const response = await fetch(`${baseUrl}/api/suggestions`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.suggestions.length, 3);
});

test('POST /api/chat returns the processed chat payload over HTTP', async (t) => {
  const baseUrl = await startTestServer(t);

  const response = await fetch(`${baseUrl}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: 'Tell me about the Bay Bridge',
      userName: 'Ada',
      imperialFavour: 50,
      nortonDollars: 0
    })
  });
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.match(body.reply, /suspension bridge to Oakland/i);
  assert.equal(body.imperialFavour, 60);
  assert.equal(body.banished, false);
  assert.equal(body.suggestions.length, 3);
});
