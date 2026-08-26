# EC2 deployment at `/marketing`

This application is intentionally configured with Next.js `basePath: "/marketing"` so it can coexist with the existing Signy surfaces on `signplatform.duckdns.org` without claiming the domain root.

## Intended routing

- `/` — existing Admin Portal
- `/marketing` — this marketing website
- `/mock-erp/` — existing Mock ERP
- `/platform-admin/` — existing protected Platform Control surface

The marketing app listens only on `127.0.0.1:3010`; Nginx is the public entry point.

## Verified live topology — 2026-08-26

The EC2 host was inspected read-only before cutover:

- Ubuntu 24.04.4 LTS
- Nginx configuration valid
- HTTPS already active on port 443 with Let's Encrypt
- HTTP port 80 redirects to HTTPS
- `/` serves `/home/ubuntu/admin-portal/dist`
- `/platform-admin/` serves the protected Platform Control static surface
- `/mock-erp/` serves the Mock ERP static surface
- `/api/` and `/health` proxy to the signing API on port 5054
- port 3010 is free and reserved for the marketing service
- Node/npm are not currently installed on the host

## Pre-cutover rules

1. Do not remove or replace the existing root Nginx location.
2. Keep the Vercel deployment available until EC2 acceptance is complete.
3. Keep `NEXT_PUBLIC_SITE_INDEXABLE=false` during migration.
4. Keep enquiry submission disabled until `CONTACT_DELIVERY_URL` is intentionally configured.
5. Back up the live Nginx configuration before editing it.

## Suggested filesystem layout

- application: `/opt/signy/marketing-website`
- environment file: `/etc/signy/marketing.env`
- systemd unit: `/etc/systemd/system/signy-marketing.service`
- Nginx source snippet in repo: `deploy/ec2/nginx-marketing.conf`

## Environment

Create `/etc/signy/marketing.env` with restrictive permissions. The current EC2 host already has HTTPS enabled, so use:

```ini
NEXT_PUBLIC_SITE_URL=https://signplatform.duckdns.org
NEXT_PUBLIC_SITE_INDEXABLE=false
CONTACT_DELIVERY_URL=
CONTACT_DELIVERY_TOKEN=
```

The deployment script sources this file before `next build`, because `NEXT_PUBLIC_*` values used in generated metadata must be present at build time as well as runtime.

Keep indexing disabled until the public launch gates are explicitly approved.

## Service installation

Create a dedicated service account if one does not already exist:

```bash
sudo useradd --system --home /opt/signy/marketing-website --shell /usr/sbin/nologin signy-marketing
```

Use the server's existing approved private-repository access method to place the checkout at `/opt/signy/marketing-website`; do not copy personal GitHub credentials or tokens into the service unit.

Make the checked-out application readable by that account, then install the unit:

```bash
sudo cp deploy/ec2/signy-marketing.service /etc/systemd/system/signy-marketing.service
sudo systemctl daemon-reload
sudo systemctl enable signy-marketing
```

Before starting the unit, verify the actual npm path on the server:

```bash
command -v node
command -v npm
```

If npm is not `/usr/bin/npm`, edit `ExecStart` in the installed unit to use the returned absolute path, then run `sudo systemctl daemon-reload` again.

## Build and local service acceptance

The preferred path is the guarded deployment script:

```bash
EXPECTED_SHA=<accepted-main-sha> ./scripts/ec2-deploy.sh
```

For a manual build, load the same environment before building:

```bash
set -a
source /etc/signy/marketing.env
set +a
npm ci
npm run lint
npm run typecheck
npm test
npm run build
sudo systemctl restart signy-marketing
curl -I http://127.0.0.1:3010/marketing
```

The service must not be publicly exposed on port 3010.

## Nginx cutover

Back up the active server configuration first. Then add the two location blocks from `deploy/ec2/nginx-marketing.conf` inside the existing HTTPS `server {}` for `signplatform.duckdns.org`.

Validate before reloading:

```bash
sudo nginx -t
```

Only if the test passes:

```bash
sudo systemctl reload nginx
```

## Public smoke checks

After reload:

```bash
curl -I https://signplatform.duckdns.org/
curl -I https://signplatform.duckdns.org/marketing
curl -I https://signplatform.duckdns.org/marketing/how-it-works
curl -I https://signplatform.duckdns.org/marketing/request-demo
curl -I https://signplatform.duckdns.org/mock-erp/
curl -I https://signplatform.duckdns.org/platform-admin/
```

The Admin Portal, Mock ERP and protected Platform Control routes must continue to behave as they did before the change.

## Rollback

If any existing route regresses:

1. restore the Nginx backup or remove only the two `/marketing` location blocks;
2. run `sudo nginx -t`;
3. reload Nginx;
4. stop `signy-marketing` if necessary;
5. keep using the accepted Vercel deployment while the issue is corrected.

Do not delete the Vercel project until EC2 routing, browser acceptance, runtime logs and HTTPS behavior have all been verified.
