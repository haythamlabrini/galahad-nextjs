# CI/CD Pipeline Documentation

Complete guide to the Continuous Integration and Continuous Deployment pipeline for the Next.js Blog project.

## Table of Contents

- [Overview](#overview)
- [Workflows](#workflows)
- [Setup Instructions](#setup-instructions)
- [Workflow Triggers](#workflow-triggers)
- [Caching Strategy](#caching-strategy)
- [Security](#security)
- [Troubleshooting](#troubleshooting)
- [Best Practices](#best-practices)

## Overview

The CI/CD pipeline consists of multiple GitHub Actions workflows that automate testing, security scanning, and deployment:

```
┌─────────────────┐
│   Developer     │
│   Pushes Code   │
└────────┬────────┘
         │
         ├─────────────────┬──────────────────┬──────────────────┐
         │                 │                  │                  │
         ▼                 ▼                  ▼                  ▼
    ┌────────┐      ┌──────────┐       ┌──────────┐      ┌──────────┐
    │   CI   │      │ Security │       │ Preview  │      │Production│
    │ Tests  │      │ Scanning │       │  Deploy  │      │  Deploy  │
    └────────┘      └──────────┘       └──────────┘      └──────────┘
         │                 │                  │                  │
         └─────────────────┴──────────────────┴──────────────────┘
                                    │
                              ✅ All Checks
                                  Passed
```

## Workflows

### 1. CI Workflow (`.github/workflows/ci.yml`)

**Purpose**: Run quality checks on every push and pull request

**Jobs**:
- **Lint & Type Check**: ESLint, TypeScript validation
- **Build**: Build Next.js app on Node 20 and 22
- **Test**: Run unit tests with Vitest
- **Security**: Dependency audit
- **CI Status**: Aggregate status check

**Triggers**:
- Push to `main` or `develop`
- Pull requests to `main` or `develop`

**Duration**: ~5-10 minutes

**Key Features**:
- Parallel job execution
- Matrix builds (Node 20 & 22)
- Comprehensive caching
- Build artifact uploads

### 2. Preview Deployment (`.github/workflows/preview.yml`)

**Purpose**: Deploy preview environments for pull requests

**Jobs**:
- **Deploy Preview**: Deploy to Vercel preview
- **Lighthouse CI**: Performance and accessibility testing

**Triggers**:
- PR opened, synchronized, or reopened
- Only for same-repo PRs (not forks)

**Duration**: ~8-12 minutes

**Key Features**:
- Automatic PR comments with preview URL
- Lighthouse performance scoring
- Preview URL sharing
- Deployment status updates

### 3. Production Deployment (`.github/workflows/production.yml`)

**Purpose**: Deploy to production with validation and verification

**Jobs**:
- **Validate**: Pre-deployment checks
- **Deploy**: Deploy to Vercel production
- **Verify**: Post-deployment health checks
- **Rollback Point**: Create recovery point
- **Notifications**: Success/failure alerts

**Triggers**:
- Push to `main` branch
- Manual workflow dispatch

**Duration**: ~15-20 minutes

**Key Features**:
- Environment protection rules
- Approval gates (optional)
- Health checks
- Rollback capability
- Deployment summaries

### 4. Security Scanning (`.github/workflows/security.yml`)

**Purpose**: Comprehensive security analysis

**Jobs**:
- **CodeQL**: Static analysis for vulnerabilities
- **Dependency Scan**: Check for vulnerable packages
- **Secret Scan**: Detect exposed secrets
- **SBOM**: Generate Software Bill of Materials
- **License Check**: Verify license compliance

**Triggers**:
- Push to `main` or `develop`
- Pull requests
- Daily scheduled scan (2 AM UTC)
- Manual dispatch

**Duration**: ~10-15 minutes

**Key Features**:
- Multi-language scanning
- Automated alerts
- Artifact uploads
- Security summary

### 5. Rollback Workflow (`.github/workflows/rollback.yml`)

**Purpose**: Emergency rollback to previous version

**Triggers**:
- Manual workflow dispatch only

**Duration**: ~10-15 minutes

**Required Inputs**:
- Commit SHA to rollback to
- Reason for rollback

**Key Features**:
- Creates GitHub issue
- Deployment summary
- Audit trail

## Setup Instructions

### 1. Initial Setup

```bash
# Clone the repository
git clone <repository-url>
cd blog

# Install dependencies
pnpm install

# Verify workflows are valid
gh workflow list
```

### 2. Configure GitHub Secrets

Required secrets (see [SECRETS_SETUP.md](SECRETS_SETUP.md) for details):

```bash
# Set up Vercel secrets
gh secret set VERCEL_TOKEN
gh secret set VERCEL_ORG_ID
gh secret set VERCEL_PROJECT_ID
```

### 3. Enable Branch Protection

See [BRANCH_PROTECTION.md](BRANCH_PROTECTION.md) for complete instructions.

Minimum required settings:
- Require pull request reviews
- Require status checks: `CI Status`
- Require branches to be up to date
- No force pushes

### 4. Configure Environments

Create a `production` environment:

1. Go to **Settings** > **Environments**
2. Create `production` environment
3. Add protection rules (reviewers, wait time)
4. Add environment-specific secrets

### 5. Verify Setup

```bash
# Trigger CI workflow
git commit --allow-empty -m "test: trigger CI"
git push

# Check workflow status
gh run list

# View workflow logs
gh run view
```

## Workflow Triggers

### Automatic Triggers

| Workflow | Push main | Push develop | PR | Schedule | Manual |
|----------|-----------|--------------|----|----|--------|
| CI | ✅ | ✅ | ✅ | ❌ | ❌ |
| Preview | ❌ | ❌ | ✅ | ❌ | ❌ |
| Production | ✅ | ❌ | ❌ | ❌ | ✅ |
| Security | ✅ | ✅ | ✅ | ✅ (daily) | ✅ |
| Rollback | ❌ | ❌ | ❌ | ❌ | ✅ |

### Manual Workflow Dispatch

```bash
# Trigger production deployment
gh workflow run production.yml

# Trigger security scan
gh workflow run security.yml

# Trigger rollback (interactive)
gh workflow run rollback.yml
```

## Caching Strategy

### Cache Layers

1. **pnpm Store Cache**
   - Path: `~/.pnpm-store`
   - Key: `${{ runner.os }}-pnpm-store-${{ hashFiles('**/pnpm-lock.yaml') }}`
   - Speeds up: Dependency installation

2. **Next.js Build Cache**
   - Path: `.next/cache`
   - Key: Includes source file hashes
   - Speeds up: Incremental builds

3. **TypeScript Cache**
   - Path: `**/*.tsbuildinfo`
   - Key: Based on TS config and source files
   - Speeds up: Type checking

4. **ESLint Cache**
   - Path: `.eslintcache`
   - Key: Based on source files
   - Speeds up: Linting

### Cache Performance

Expected improvement with warm cache:
- Dependency installation: 2-3 minutes → 30 seconds
- Build time: 3-4 minutes → 1-2 minutes
- Lint/type check: 1-2 minutes → 30 seconds

### Cache Invalidation

Caches are automatically invalidated when:
- Lock file changes (`pnpm-lock.yaml`)
- Source files change
- Configuration files change

Manual cache clearing:
```bash
# Via GitHub CLI (requires admin access)
gh cache delete <cache-key>

# Or clear all caches
gh cache list | awk '{print $1}' | xargs -I {} gh cache delete {}
```

## Security

### Security Scanning Details

#### CodeQL Analysis
- Languages: JavaScript, TypeScript
- Queries: Security-extended, security-and-quality
- Results: GitHub Security tab
- Severity: Critical, High, Medium, Low

#### Dependency Scanning
- Tool: pnpm audit
- Levels: Critical, High, Moderate
- Failures block: Critical vulnerabilities
- Reports: Uploaded as artifacts

#### Secret Scanning
- Tool: TruffleHog
- Scope: All commits in PR
- Detection: API keys, tokens, credentials
- Verified only: Yes

#### SBOM Generation
- Format: CycloneDX
- Includes: All dependencies
- Retention: 90 days
- Use case: Compliance, vulnerability tracking

### Security Best Practices

1. **Never commit secrets**
   ```bash
   # Check for secrets before committing
   git diff --cached | grep -iE '(api_key|token|secret|password)'
   ```

2. **Use environment-specific secrets**
   - Development: `.env.local` (gitignored)
   - CI/CD: GitHub Secrets
   - Production: Environment secrets

3. **Rotate secrets regularly**
   - Every 90 days for tokens
   - After team member changes
   - After suspected compromise

4. **Monitor security alerts**
   - Enable Dependabot
   - Review CodeQL findings
   - Check secret scanning alerts

## Troubleshooting

### Common Issues

#### 1. CI Workflow Fails

**Symptom**: CI Status check fails

**Solutions**:
```bash
# Check workflow logs
gh run view --log

# Common fixes:
# - Update dependencies: pnpm update
# - Clear cache: See cache invalidation section
# - Fix linting: pnpm lint:fix
# - Fix type errors: Check TypeScript errors
```

#### 2. Preview Deployment Fails

**Symptom**: Preview not deployed, no URL in PR comment

**Solutions**:
- Verify Vercel secrets are set correctly
- Check PR is from same repo (not fork)
- Review Vercel dashboard for errors
- Ensure Vercel project is linked

```bash
# Test Vercel token locally
vercel whoami --token YOUR_TOKEN
```

#### 3. Production Deployment Blocked

**Symptom**: Cannot deploy to production

**Solutions**:
- Check required status checks are passing
- Verify environment protection rules
- Ensure reviewers have approved
- Check branch protection settings

#### 4. Secrets Not Working

**Symptom**: Authentication errors in workflows

**Solutions**:
```bash
# Verify secrets are set
gh secret list

# Check secret names match exactly
# Update secret if needed
gh secret set VERCEL_TOKEN
```

#### 5. Cache Not Working

**Symptom**: Slow build times despite caching

**Solutions**:
- Verify cache keys in workflow
- Check cache size limits (10GB per repo)
- Look for cache hit/miss in logs
- Clear old caches if needed

### Debugging Workflows

#### Enable Debug Logging

```bash
# Set repository secrets for debug mode
gh secret set ACTIONS_STEP_DEBUG -b "true"
gh secret set ACTIONS_RUNNER_DEBUG -b "true"
```

#### View Detailed Logs

```bash
# List recent runs
gh run list --limit 5

# View specific run
gh run view <run-id> --log

# Watch live run
gh run watch
```

#### Test Workflows Locally

Using [act](https://github.com/nektos/act):

```bash
# Install act
brew install act  # macOS
# Or download from GitHub releases

# Run workflow locally
act -j lint  # Run specific job
act pull_request  # Simulate PR
```

## Best Practices

### Development Workflow

1. **Create feature branch**
   ```bash
   git checkout -b feature/my-feature
   ```

2. **Make changes and test locally**
   ```bash
   pnpm lint
   pnpm test:run
   pnpm build
   ```

3. **Push and create PR**
   ```bash
   git push -u origin feature/my-feature
   gh pr create
   ```

4. **Wait for CI checks**
   - All status checks must pass
   - Review preview deployment
   - Request code review

5. **Merge when approved**
   ```bash
   gh pr merge --squash
   ```

### Deployment Best Practices

1. **Always deploy to preview first**
   - Test in preview environment
   - Share with team for review
   - Verify functionality

2. **Schedule production deployments**
   - Deploy during low-traffic hours
   - Have team available
   - Monitor for issues

3. **Monitor after deployment**
   - Check error rates
   - Verify core functionality
   - Review performance metrics

4. **Keep rollback ready**
   - Know the last good commit
   - Have rollback plan
   - Document issues

### Monitoring and Alerts

#### Set Up Notifications

GitHub Actions notifications:
- Settings > Notifications
- Enable "Actions" notifications
- Configure email/mobile

Slack integration:
```yaml
# Add to workflow for Slack notifications
- name: Notify Slack
  uses: 8398a7/action-slack@v3
  with:
    status: ${{ job.status }}
    webhook_url: ${{ secrets.SLACK_WEBHOOK }}
```

#### Key Metrics to Monitor

- **Build Success Rate**: Target > 95%
- **Build Duration**: Target < 10 minutes
- **Deployment Frequency**: Daily for active projects
- **Change Failure Rate**: Target < 15%
- **Mean Time to Recovery**: Target < 1 hour

### Performance Optimization

1. **Optimize caching**
   - Use appropriate cache keys
   - Layer caches effectively
   - Clear stale caches

2. **Parallelize jobs**
   - Use matrix builds
   - Run independent jobs in parallel
   - Use job dependencies wisely

3. **Minimize dependencies**
   - Only install what's needed
   - Use `--frozen-lockfile`
   - Regular dependency audits

4. **Efficient testing**
   - Run unit tests in CI
   - Run E2E tests in preview
   - Skip unnecessary tests

## Workflow Diagram

```mermaid
graph TD
    A[Developer Pushes Code] --> B{Target Branch?}
    B -->|main| C[CI Workflow]
    B -->|develop| C
    B -->|feature/*| D[PR Created]

    C --> E[Lint & Type Check]
    C --> F[Build App]
    C --> G[Run Tests]
    C --> H[Security Scan]

    E --> I{All Checks Pass?}
    F --> I
    G --> I
    H --> I

    I -->|No| J[❌ Block Merge]
    I -->|Yes| K[✅ Allow Merge]

    D --> L[CI + Preview Workflow]
    L --> M[Deploy Preview]
    M --> N[Lighthouse CI]
    N --> O[Comment on PR]

    K --> P{Merged to main?}
    P -->|Yes| Q[Production Workflow]
    Q --> R[Validate]
    R --> S[Deploy to Production]
    S --> T[Verify Deployment]
    T --> U[Create Rollback Point]
```

## Related Documentation

- [Branch Protection Rules](BRANCH_PROTECTION.md)
- [Security Policy](SECURITY.md)
- [Secrets Setup Guide](SECRETS_SETUP.md)
- [Project README](../README.md)

## Support

For CI/CD issues:
- Check workflow logs first
- Review this documentation
- Search existing issues
- Create new issue with:
  - Workflow run URL
  - Error messages
  - Steps to reproduce

## Changelog

### 2025-10-07
- Initial CI/CD pipeline setup
- Added all core workflows
- Comprehensive documentation
- Security scanning integration

---

Last updated: 2025-10-07
Maintained by: DevOps Team
