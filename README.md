# Transwest Express

Edmonton warehousing and freight website. Next.js builds the site and OpenNext adapts it for the `transwest-express` Cloudflare Worker. Services are defined in `src/config/services.ts` and company news is defined in `src/config/site.ts`.

## Local development

Use Node.js 22.16 or newer and run `npm ci`, then `npm run dev`. Open `http://localhost:3000`.

Run `npm test`, `npm run typecheck`, and `npm run build:worker` before shipping. `npm run preview` serves the generated bundle in the Workers runtime at `http://localhost:8787`. Use `localhost` for local quote submissions to match the local adapter’s request origin. Copy `.env.example` to `.env.local` if you need mail credentials for Next.js development. OpenNext bundles build-time dotenv values, so start Worker builds from a clean checkout and provide only the public site key at build time. Use `.dev.vars` for local Worker runtime secrets.

The website works locally without mail credentials. The form shows the direct dispatch email until a Turnstile site key is configured. Server tests simulate Turnstile and mail provider responses without sending email.

## Cloudflare deployment

1. Connect the `guardium-group/transwest-express` repository to the `transwest-express` Worker in Workers Builds. Use `main` for production. Set build command `npm run build:worker` and deploy command `npm run deploy`.
2. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` in the build variables for each environment. Use real Turnstile widgets configured for the preview and production hostnames. Set `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`, and `LEAD_FROM` as runtime secrets separately for preview and production. Use Guardium’s verified Resend sender. The dispatch destination is `dispatch@transwestexpress.ca` and the submitter is the Reply-To address.
3. Review the Worker preview on desktop and mobile. Submit a clearly labelled test quote and verify its arrival in dispatch and the Reply-To address.
4. In Domains & Routes, attach `transwestexpress.ca` as the Worker Custom Domain. Apply a Cloudflare redirect from `www.transwestexpress.ca` to `https://transwestexpress.ca`, preserving path and query string. Review existing web records before replacing a conflicting record and preserve mail records.
5. Verify HTTPS, the redirect, site pages, and a quote submission on the live domain. Use the Cloudflare deployment history to roll back the Worker version if a release fails.

Website photography is illustrative. `assets/logo.jpg` is the supplied logo and `public/images/logo.webp` is its cropped web version.
