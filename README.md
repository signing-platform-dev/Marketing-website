# Signy Marketing Website

Public marketing and product experience for the Signy signing platform.

## Track M purpose

This repository is the public product-marketing surface described by **Track M — Public Marketing Website and Product Story** in the Signing Platform Remediation and Maturity Implementation Plan. It is intentionally separate from the Admin Portal and production signing services.

The website should help a first-time visitor understand:

1. what Signy does;
2. how a signing journey works;
3. how Signy may fit their industry or workflow;
4. which trust claims are actually supported by evidence; and
5. how to request a demonstration or contact the team.

## Foundation stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Motion for React
- Zod
- Vitest
- GitHub Actions

Advanced motion libraries, CMS infrastructure, analytics, and external services are added only when a demonstrated requirement justifies them.

## Public claims rule

Material product, device, integration, security, evidence, privacy, compliance, certification, performance, availability, scale, customer-outcome, and production-readiness claims must be represented in `content/claims/public-claims.ts` and may be published only when their status and evidence permit it.

## Local development

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Current status

Foundation work is in progress. Search-engine indexing is deliberately disabled until the domain, launch readiness, public claims, privacy/legal content, and production deployment are approved.
