import { quoteOptions } from '../config/services.ts';

type QuoteConfig = {
  resendKey?: string;
  sender?: string;
  turnstileSecret?: string;
  hostname: string;
};

const maxRequestBytes = 16_384;
const dispatch = 'dispatch@transwestexpress.ca';
const unavailable = 'Online quote requests are temporarily unavailable. Please email dispatch@transwestexpress.ca or try again.';

function reply(status: number, message?: string) {
  return Response.json(message ? { message } : { ok: true }, {
    status, headers: { 'Cache-Control': 'no-store' },
  });
}

async function readBody(request: Request): Promise<string | null> {
  const reader = request.body?.getReader();
  if (!reader) return '';

  const decoder = new TextDecoder();
  let size = 0;
  let body = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return body + decoder.decode();
      size += value.byteLength;
      if (size > maxRequestBytes) {
        await reader.cancel();
        return null;
      }
      body += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

export async function handleQuote(request: Request, config: QuoteConfig, send: typeof fetch = fetch) {
  if (request.headers.get('origin') !== new URL(request.url).origin) {
    return reply(403, 'Please submit your request from the Transwest Express website.');
  }
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return reply(415, 'The quote request format was invalid.');
  }

  let fields: Record<string, unknown>;
  try {
    const body = await readBody(request);
    if (body === null) return reply(413, 'The request is too long. Please shorten your details.');
    const parsed: unknown = JSON.parse(body);
    if (typeof parsed !== 'object' || !parsed || Array.isArray(parsed)) throw new Error('Invalid body');
    fields = parsed as Record<string, unknown>;
  } catch {
    return reply(400, 'The quote request format was invalid.');
  }

  function field(name: string) {
    const value = fields[name];
    return typeof value === 'string' ? value.trim() : '';
  }
  const name = field('name');
  const email = field('email');
  const company = field('company');
  const phone = field('phone');
  const details = field('details');
  const token = field('token');
  const requestId = field('requestId');
  const service = quoteOptions.find(({ slug }) => slug === field('service'));

  if (!name || name.length > 100 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email) ||
      email.length > 254 || company.length > 150 || phone.length > 40 ||
      !details || details.length > 3000 || !service ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(requestId)) {
    return reply(400, 'Check your name, email, service and request details.');
  }
  if (!config.resendKey || !config.sender || !config.turnstileSecret) return reply(503, unavailable);
  if (!token || token.length > 2048) return reply(400, 'Complete the verification and try again.');

  try {
    const challenge = await send('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: config.turnstileSecret, response: token }),
      signal: AbortSignal.timeout(5000),
    });
    if (!challenge.ok) return reply(502, unavailable);
    const result = await challenge.json() as { success?: boolean; hostname?: string; action?: string };
    if (result.success !== true || result.hostname !== config.hostname || result.action !== 'quote') {
      return reply(400, 'Verification expired or could not be completed. Please try again.');
    }

    const message = await send('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.resendKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `quote/${requestId}`,
      },
      body: JSON.stringify({
        from: config.sender, to: dispatch, reply_to: email,
        subject: `Transwest Express quote request — ${service.title}`,
        text: [
          `Service: ${service.title}`, `Name: ${name}`, `Email: ${email}`,
          company && `Company: ${company}`, phone && `Phone: ${phone}`,
        ].filter(Boolean).join('\n') + `\n\nRequest details\n${details}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!message.ok) {
      console.error('Quote email provider returned HTTP', message.status);
      return reply(502, unavailable);
    }
    const accepted = await message.json() as { id?: string };
    return accepted.id ? reply(200) : reply(502, unavailable);
  } catch {
    console.error('Quote request could not reach a provider.');
    return reply(502, unavailable);
  }
}
