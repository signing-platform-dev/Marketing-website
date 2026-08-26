# EC2 deployment at `/marketing`

This application is intentionally configured with Next.js `basePath: "/marketing"` so it can coexist with the existing Signy surfaces on `signplatform.duckdns.org` without claiming the domain root.

## Intended routing

- `/` — existing Admin Portal
- `/marketing` — this marketing website
- `/mock-erp` — existing Mock ERP
- `/platform-control` — existing Platform Control

The marketing app listens only on `127.0.0.1:3010`; Nginx is the public entry point.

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

Create `/etc/signy/marketing.env` with restrictive permissions. For the current DuckDNS host while HTTP is still in use:

```ini
NEXT_PUBLIC_SITE_URL=http://signplatform.duckdns.org
NEXT_PUBLIC_SITE_INDEXABLE=false
CONTACT_DELIVERY_URL=
CONTACT_DELIVERY_TOKEN=
```

The deployment script sources this file before `next build`, because `NEXT_PUBLIC_*` values used in generated metadata must be present at build time as well as runtime.

When HTTPS is enabled, change the canonical origin to `https://signplatform.duckdns.org` and rebuild before any indexing is enabled.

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

Back up the active server configuration first. Then add the two location blocks from `deploy/ec2/nginx-marketing.conf` inside the existing `server {}` for `signplatform.duckdns.org`.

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
curl -I http://signplatform.duckdns.org/
curl -I http://signplatform.duckdns.org/marketing
curl -I http://signplatform.duckdns.org/marketing/how-it-works
curl -I http://signplatform.duckdns.org/marketing/request-demo
curl -I http://signplatform.duckdns.org/mock-erp
curl -I http://signplatform.duckdns.org/platform-control
```

The first, Mock ERP and Platform Control routes must continue to behave as they did before the change.

## Rollback

If any existing route regresses:

1. restore the Nginx backup or remove only the two `/marketing` location blocks;
2. run `sudo nginx -t`;
3. reload Nginx;
4. stop `signy-marketing` if necessary;
5. keep using the accepted Vercel deployment while the issue is corrected.

Do not delete the Vercel project until EC2 routing, browser acceptance, runtime logs and HTTPS behavior have all been verified.
