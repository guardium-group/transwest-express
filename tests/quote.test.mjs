import assert from 'node:assert/strict';
import { test } from 'node:test';
import { handleQuote } from '../src/lib/quote.ts';

const origin = 'https://transwestexpress.ca';
const config = {
  resendKey: 'test-key',
  sender: 'Transwest <dispatch@example.com>',
  turnstileSecret: 'test-secret',
  hostname: 'transwestexpress.ca',
};
const quote = {
  name: 'Avery Smith', email: 'avery@example.com', service: 'warehousing',
  details: 'Space for 12 pallets.', token: 'turnstile-token',
  requestId: '722de227-36aa-4a69-af02-ca6f7b54650f',
};

function request(overrides = {}, requestOrigin = origin) {
  return new Request(`${origin}/api/quote`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Origin: requestOrigin },
    body: JSON.stringify({ ...quote, ...overrides }),
  });
}

function providers({ validChallenge = true, emailStatus = 200 } = {}) {
  const calls = [];
  const fetcher = async (url, options) => {
    calls.push({ url, options });
    if (url.includes('siteverify')) {
      return Response.json({ success: validChallenge, hostname: config.hostname, action: 'quote' });
    }
    return Response.json(emailStatus === 200 ? { id: 'message-id' } : {}, { status: emailStatus });
  };
  return { calls, fetcher };
}

test('valid quote goes to dispatch with customer Reply-To and a stable retry key', async () => {
  const { calls, fetcher } = providers();
  assert.equal((await handleQuote(request(), config, fetcher)).status, 200);
  assert.equal((await handleQuote(request({ token: 'fresh-token' }), config, fetcher)).status, 200);
  assert.equal(calls.length, 4);
  const sent = JSON.parse(calls[1].options.body);
  assert.equal(sent.to, 'dispatch@transwestexpress.ca');
  assert.equal(sent.reply_to, quote.email);
  assert.match(sent.text, /Warehousing/);
  assert.equal(calls[1].options.headers['Idempotency-Key'], `quote/${quote.requestId}`);
  assert.equal(calls[1].options.headers['Idempotency-Key'], calls[3].options.headers['Idempotency-Key']);
});

test('invalid, oversized, and cross-origin requests never reach providers', async () => {
  const { calls, fetcher } = providers();
  assert.equal((await handleQuote(request({ service: 'air' }), config, fetcher)).status, 400);
  assert.equal((await handleQuote(request({ email: 'avery@' }), config, fetcher)).status, 400);
  assert.equal((await handleQuote(request({ details: 'a'.repeat(17000) }), config, fetcher)).status, 413);
  assert.equal((await handleQuote(request({}, 'https://other.example'), config, fetcher)).status, 403);
  assert.equal(calls.length, 0);
});

test('a rejected challenge prevents mail delivery', async () => {
  const { calls, fetcher } = providers({ validChallenge: false });
  assert.equal((await handleQuote(request(), config, fetcher)).status, 400);
  assert.equal(calls.length, 1);
});

test('missing config and provider errors do not report success', async () => {
  const { calls, fetcher } = providers({ emailStatus: 503 });
  assert.equal((await handleQuote(request(), { ...config, sender: undefined }, fetcher)).status, 503);
  assert.equal(calls.length, 0);
  assert.equal((await handleQuote(request(), config, fetcher)).status, 502);
});
