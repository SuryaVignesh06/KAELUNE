# Careers email delivery

The public site runs on GitHub Pages. This separate Cloudflare Worker accepts a PDF up to 2 MB and sends it to kaeluneprivatelimited@gmail.com using Resend. The browser uses an email draft until a Worker URL is configured. Email drafts require manual attachment.

1. Verify a sending domain in Resend. Create a sending API key. Use a sender address on the verified domain for MAIL_FROM.
2. Review SITE_ORIGINS in wrangler.toml. Use exact origins without a trailing slash or path. The Worker checks the origin, limits submissions and validates the upload. Origin checks are not authentication. Treat attachments as untrusted.
3. In this folder run `npx wrangler deploy`, then `npx wrangler secret put RESEND_API_KEY` and `npx wrangler secret put MAIL_FROM`. Enter values at the prompts. Keep both out of the browser build.
4. Set the GitHub Actions repository variable `VITE_CAREERS_ENDPOINT` to the deployed HTTPS Worker URL and rerun the Pages workflow. For local testing use .env.local and explicitly allow the local origin in the test Worker.
5. Use a synthetic PDF and test account for a delivery check. Confirm receipt in the inbox before collecting real applications. A successful API response means the provider has accepted the email.

Run `node --test careers-worker/worker.test.mjs` from the repository root with Node 22 or newer for offline checks. The tests mock the mail provider.

[Cloudflare rate limiting](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/) · [Resend email API](https://resend.com/docs/api-reference/emails/send-email)
