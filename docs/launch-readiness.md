# Track M launch-readiness checklist

The marketing website remains intentionally non-indexable until the items below are resolved.

## Already enforced in code

- `robots.txt` blocks crawling unless `NEXT_PUBLIC_SITE_INDEXABLE=true` and a non-placeholder site URL is configured.
- sitemap generation uses the configured canonical site origin.
- demo/contact payloads are server-validated with Zod.
- the enquiry form uses a honeypot field and a small request-size ceiling.
- the browser never receives the delivery endpoint or optional delivery token.
- the delivery adapter accepts HTTPS destinations only.
- form delivery remains disabled when no destination is configured.
- no analytics or advertising trackers are installed.
- common clickjacking, MIME-sniffing, referrer and browser-permission headers are configured.

## Required before a public production launch

1. Choose and verify the final public domain.
2. Configure `NEXT_PUBLIC_SITE_URL` with that canonical HTTPS origin.
3. Connect a reviewed enquiry-delivery destination and set `CONTACT_DELIVERY_URL` plus an optional `CONTACT_DELIVERY_TOKEN`.
4. Confirm retention, access and deletion handling at the delivery destination.
5. Complete legal review of the privacy and legal drafts, including controller/company identity and jurisdiction-specific wording.
6. Review the Public Claims Register and remove or revise any public copy that has moved out of evidence.
7. Add managed anti-abuse/rate limiting at the hosting or edge layer before broad promotion.
8. Run accessibility, mobile/responsive, performance and browser acceptance checks against the deployed preview.
9. Add analytics only after the approved privacy/consent approach is known.
10. Set `NEXT_PUBLIC_SITE_INDEXABLE=true` only as part of the approved production launch.

## Vercel preview intent

Next.js requires no custom Vercel build command for this repository. Preview deployments should keep indexing disabled and should not receive production-only credentials unless explicitly required. Production environment variables should be separated from preview values.
