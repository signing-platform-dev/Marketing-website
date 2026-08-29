# Marketing staging deployment

The manual Deploy Marketing Staging workflow deploys the exact accepted main commit to an isolated service on the shared staging EC2 host.

## Isolation

- GitHub environment: staging
- service: signy-marketing-staging
- application link: /opt/signy/marketing-website-staging/current
- immutable releases: /opt/signy/staging-releases/marketing-commit-sha
- local listener: 127.0.0.1:3011
- smoke route: http://127.0.0.1:3011/marketing
- search indexing: always disabled

The workflow does not modify the production service, production release directory, or production port 3010.

## Required GitHub environment configuration

The repository staging environment must provide:

- secret AWS_DEPLOY_ROLE_ARN
- secret STAGING_EC2_HOST
- secret STAGING_EC2_SSH_KEY
- variable AWS_REGION
- variable STAGING_SECURITY_GROUP_ID

Variable MARKETING_STAGING_SITE_URL is optional. When omitted, the build uses https://example.com for non-indexable staging metadata.

## Run

Open Actions, select Deploy Marketing Staging, choose Run workflow, select main, enter DEPLOY, and run it.

The workflow requires a successful CI run for the exact main commit, builds a standalone release, deploys it to the isolated staging service, and rolls back automatically if the service or smoke test fails.
