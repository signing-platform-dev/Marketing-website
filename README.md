# Signy Marketing Website

Public marketing and product experience for the Signy signing platform.

## Track M role

This repository is the public commercial/product-story surface for Signy. It is separate from the Admin Portal and from the formal Stage 0–10 remediation sequence.

The website may explain product value, signing workflows and industry use cases while the formal audit continues, but material product claims remain evidence-gated through the Public Claims Register.

## Current foundation

- Next.js 16 / React 19 / TypeScript
- Tailwind CSS 4 visual system
- Motion-powered product storytelling
- responsive homepage
- interactive industry explorer
- `/solutions` index
- static industry pages for Banking, Healthcare, Government, Insurance, Education and Professional Services
- Public Claims Register with automated publishability tests
- accessibility and reduced-motion baseline
- SEO metadata with indexing disabled before launch
- GitHub Actions quality gate: lint, type-check, unit tests, production build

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

## Public-claims rule

A marketing statement must not be presented as verified merely because the capability is planned, implemented in code, shown in a mock-up, or appears in internal documentation.

Public product, hardware, integration, security, evidence, privacy, compliance, certification, performance, availability, scale, customer-outcome and production-readiness claims must follow the version-controlled claims register and the applicable audit/legal/test evidence.

## Pre-launch state

The site is intentionally not production-hosted or publicly indexed yet. Demo/contact submission, analytics, final domain metadata, privacy/legal content, deployment controls and production launch gates will be added in later Track M work.

The workflow copy and industry pages in this foundation are product-story examples. They do not by themselves authorize new public claims about hardware availability, certifications, compliance, SLAs, security guarantees, scale, or production readiness.
