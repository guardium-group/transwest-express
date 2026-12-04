import { handleQuote } from '@/lib/quote';

export async function POST(request: Request) {
  return handleQuote(request, {
    resendKey: process.env.RESEND_API_KEY,
    sender: process.env.LEAD_FROM,
    turnstileSecret: process.env.TURNSTILE_SECRET_KEY,
    hostname: new URL(request.url).hostname,
  });
}
