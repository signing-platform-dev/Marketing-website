# Signy Marketing Website

Public marketing and product experience for the Signy signing platform.

The application is implemented with Next.js, React, TypeScript and Tailwind CSS. It is designed to be hosted under the `/marketing` base path when deployed to the shared Signy EC2 host, while the existing Admin Portal remains at `/`.

## Local development

```bash
npm ci
npm run dev
```

With the configured base path, the local application is available at:

```text
http://localhost:3000/marketing
```

## Quality gates

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

GitHub Actions runs the same core quality gates plus Chromium browser and accessibility acceptance.

## Production hosting

The current accepted public preview remains available through Vercel while EC2 migration is completed.

The intended EC2 route is:

```text
https://signplatform.duckdns.org/marketing
```

The marketing service is isolated behind Nginx and binds only to loopback port `3010`.

See `docs/ec2-deployment.md` for the verified EC2 topology, deployment steps, smoke checks and rollback procedure.

## Launch controls

Search indexing remains disabled until the public launch gates are explicitly approved. Demo/contact submission also remains disabled until the secure delivery endpoint is intentionally configured.
