# .github Directory

This directory contains GitHub-specific configuration for CI/CD pipelines, security policies, and repository management.

## Directory Structure

```
.github/
├── workflows/           # GitHub Actions workflows
│   ├── ci.yml          # Main CI pipeline
│   ├── preview.yml     # Preview deployments
│   ├── production.yml  # Production deployments
│   ├── security.yml    # Security scanning
│   ├── rollback.yml    # Emergency rollback
│   └── cache-config.yml # Cache configuration reference
├── BRANCH_PROTECTION.md # Branch protection setup guide
├── CICD_GUIDE.md       # Complete CI/CD documentation
├── CODEOWNERS          # Code ownership rules
├── SECRETS_SETUP.md    # Secrets configuration guide
├── SECURITY.md         # Security policy
└── README.md           # This file
```

## Quick Start

### First-Time Setup

1. **Configure Secrets** (Required)
   ```bash
   gh secret set VERCEL_TOKEN
   gh secret set VERCEL_ORG_ID
   gh secret set VERCEL_PROJECT_ID
   ```
   See [SECRETS_SETUP.md](SECRETS_SETUP.md) for details.

2. **Enable Branch Protection** (Recommended)
   - Follow steps in [BRANCH_PROTECTION.md](BRANCH_PROTECTION.md)
   - Minimum: Require PR reviews and status checks

3. **Create Production Environment** (Optional but recommended)
   - Settings > Environments > New environment
   - Name: `production`
   - Add protection rules and secrets

### Daily Usage

**Creating a Pull Request:**
```bash
git checkout -b feature/my-feature
# Make changes
git commit -m "feat: add new feature"
git push -u origin feature/my-feature
gh pr create
```

**Workflows will automatically:**
- Run CI tests
- Perform security scans
- Deploy preview environment
- Comment on PR with preview URL

**Merging to Production:**
```bash
# After PR approval and checks pass
gh pr merge --squash
# Production workflow deploys automatically
```

## Workflows

### CI Workflow
**File**: `workflows/ci.yml`
**Runs on**: Push to main/develop, Pull requests
**Purpose**: Quality checks (lint, type check, build, test)
**Duration**: ~5-10 minutes

### Preview Deployment
**File**: `workflows/preview.yml`
**Runs on**: Pull requests
**Purpose**: Deploy preview environment with Lighthouse CI
**Duration**: ~8-12 minutes

### Production Deployment
**File**: `workflows/production.yml`
**Runs on**: Push to main, Manual dispatch
**Purpose**: Deploy to production with validation
**Duration**: ~15-20 minutes

### Security Scanning
**File**: `workflows/security.yml`
**Runs on**: Push, PR, Daily schedule (2 AM UTC)
**Purpose**: CodeQL, dependency scan, secret scan, SBOM
**Duration**: ~10-15 minutes

### Rollback Workflow
**File**: `workflows/rollback.yml`
**Runs on**: Manual dispatch only
**Purpose**: Emergency rollback to previous version
**Duration**: ~10-15 minutes

## Caching Strategy

All workflows use multi-layer caching for optimal performance:

- **pnpm store**: Speeds up dependency installation
- **Next.js build**: Incremental builds
- **TypeScript**: Incremental type checking
- **ESLint**: Cached lint results

Expected speedup: 50-70% reduction in workflow time

## Security Features

1. **CodeQL Analysis**: Automated security scanning
2. **Dependency Scanning**: Daily vulnerability checks
3. **Secret Scanning**: Prevents credential leaks
4. **SBOM Generation**: Software Bill of Materials
5. **Branch Protection**: Enforces review and checks
6. **Environment Protection**: Approval gates for production

## Common Tasks

### View Workflow Runs
```bash
gh run list
gh run view <run-id> --log
```

### Re-run Failed Workflow
```bash
gh run rerun <run-id>
```

### Trigger Manual Deployment
```bash
gh workflow run production.yml
```

### Emergency Rollback
```bash
gh workflow run rollback.yml
# Follow prompts for commit SHA and reason
```

### Check Secrets
```bash
gh secret list
```

### Clear Workflow Cache
```bash
gh cache list
gh cache delete <cache-key>
```

## Troubleshooting

### CI Failing
1. Check workflow logs: `gh run view --log`
2. Run tests locally: `pnpm lint && pnpm test:run && pnpm build`
3. Clear cache if needed
4. Review error messages in GitHub Actions UI

### Preview Not Deploying
1. Verify secrets are set: `gh secret list`
2. Check PR is from same repo (not fork)
3. Review Vercel dashboard for errors
4. Ensure Vercel project is properly linked

### Production Deployment Blocked
1. Verify all status checks passed
2. Check environment protection rules
3. Ensure required reviews are complete
4. Review branch protection settings

## Documentation

- [CICD_GUIDE.md](CICD_GUIDE.md) - Complete CI/CD documentation
- [BRANCH_PROTECTION.md](BRANCH_PROTECTION.md) - Branch protection setup
- [SECRETS_SETUP.md](SECRETS_SETUP.md) - Secrets configuration
- [SECURITY.md](SECURITY.md) - Security policy and best practices

## Monitoring

### Key Metrics
- Build success rate: Target > 95%
- Build duration: Target < 10 minutes
- Deployment frequency: Daily
- Change failure rate: Target < 15%

### Alerts
- GitHub Actions notifications enabled
- Security alerts (Dependabot, CodeQL)
- Deployment status notifications

## Best Practices

1. Always create PRs for changes
2. Wait for CI checks before merging
3. Review preview deployments
4. Monitor production after deployment
5. Keep dependencies updated
6. Rotate secrets every 90 days
7. Review security alerts promptly

## Support

For issues with CI/CD:
1. Check this documentation
2. Review workflow logs
3. Search existing issues
4. Create new issue with details

## Related Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

---

Last updated: 2025-10-07
