'use client';

import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { findService, quoteOptions } from '@/config/services';
import { site } from '@/config/site';

export function QuoteForm({ initialService, instance }: { initialService?: string; instance: string }) {
  const [service, setService] = useState(initialService ?? '');
  const [token, setToken] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [challengeError, setChallengeError] = useState(false);
  const widget = useRef<TurnstileInstance>(null);
  const inFlight = useRef(false);
  const request = useRef<{ payload: string; id: string } | null>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const sending = status === 'sending';

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    if (!token) {
      setMessage('Complete the verification before submitting.');
      setStatus('error');
      return;
    }

    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const payload = JSON.stringify(fields);
    if (request.current?.payload !== payload) request.current = { payload, id: crypto.randomUUID() };
    inFlight.current = true;
    setStatus('sending');
    setMessage('');
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, token, requestId: request.current.id }),
        signal: AbortSignal.timeout(18_000),
      });
      const result = await response.json() as { ok?: boolean; message?: string };
      if (!response.ok || !result.ok) throw new Error(result.message || 'Please try submitting again.');
      setStatus('sent');
    } catch (error) {
      const detail = error instanceof Error && error.name === 'Error' ? error.message : '';
      setMessage(detail || 'We couldn’t submit your request. Please try again or email dispatch.');
      setStatus('error');
      setToken('');
      widget.current?.reset();
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <div className="quote-card">
      <div className="quote-card-heading"><p className="eyebrow">Request a Quote</p><h2>What can we help you move or store?</h2><p>Share a few details with our Edmonton dispatch team.</p></div>
      {status === 'sent' ? (
        <div className="quote-success" role="status"><CheckCircle2 size={30} aria-hidden="true" /><div><h3>Quote request submitted</h3><p>Thank you. Our dispatch team will review your request and follow up by email.</p></div></div>
      ) : (
        <form method="post" onSubmit={submit} aria-busy={sending}>
          <fieldset className="form-fields" disabled={sending}>
            <legend className="sr-only">Quote request details</legend>
            <div className="form-grid">
              <label>Full name<input name="name" autoComplete="name" placeholder="Jane Smith" maxLength={100} required /></label>
              <label>Work email<input name="email" type="email" autoComplete="email" placeholder="jane@company.ca" maxLength={254} required /></label>
              <label>Company <span className="optional">(optional)</span><input name="company" autoComplete="organization" placeholder="Company name" maxLength={150} /></label>
              <label>Phone <span className="optional">(optional)</span><input name="phone" type="tel" autoComplete="tel" placeholder="Phone number" maxLength={40} /></label>
            </div>
            <fieldset className="service-select">
              <legend>Service</legend>
              <div className="pills">
                {quoteOptions.map(({ slug, title }) => (
                  <label className="pill" key={slug}>
                    <input type="radio" name="service" value={slug} checked={service === slug} onChange={() => setService(slug)} required />
                    <span>{title}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="details-label">Request details<textarea name="details" rows={4} maxLength={3000} required aria-describedby={`${instance}-details`} /><span className="form-hint" id={`${instance}-details`}>{findService(service)?.prompt ?? 'Tell us what you’re moving or storing, where, and when.'}</span></label>
          </fieldset>
          {siteKey ? (
            <div className="challenge"><Turnstile ref={widget} siteKey={siteKey} options={{ action: 'quote', theme: 'light', size: 'compact', appearance: 'interaction-only', responseField: false }} onSuccess={(value) => { setToken(value); setChallengeError(false); }} onExpire={() => setToken('')} onError={() => { setToken(''); setChallengeError(true); }} scriptOptions={{ onError: () => setChallengeError(true) }} />
              {challengeError && <p className="form-message" role="status">Verification is unavailable. You can <a href={`mailto:${site.email}`}>email dispatch</a> directly.</p>}
              <noscript><p className="form-message">Please <a href={`mailto:${site.email}`}>email dispatch</a> to request a quote.</p></noscript>
            </div>
          ) : <p className="form-message">Online quotes are unavailable. Please <a href={`mailto:${site.email}`}>email dispatch</a> with your request.</p>}
          {message && <p className="form-message" role="alert">{message}</p>}
          <button type="submit" disabled={!token || sending} className="button button-primary submit-quote">
            {sending ? 'Sending request…' : 'Send Quote Request'} <ArrowRight size={19} aria-hidden="true" />
          </button>
        </form>
      )}
    </div>
  );
}
