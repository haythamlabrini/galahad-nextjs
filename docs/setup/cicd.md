# CI/CD Pipeline Setup - Next.js 15 Blog

## Overview

Complete CI/CD pipeline for Next.js 15 blog with automated testing, deployments, and quality checks. Optimized for Vercel deployment with GitHub Actions orchestration.

**Total Setup Time:** ~5 hours
**CI Run Time:** ~4-6 minutes (with caching)
**Cost:** ~$0 (GitHub Free tier: 2000 minutes/month)

---

## 1. GitHub Actions Workflows

### File Structure

```
.github/
├── workflows/
│   ├── ci.yml                    # Main CI pipeline (all PRs/pushes)
│   ├── deploy-preview.yml        # Preview deployments (PRs)
│   ├── deploy-production.yml     # Production deployments (main)
│   └── security-audit.yml        # Weekly security scans
├── CODEOWNERS                    # Code review assignments
└── dependabot.yml                # Dependency updates
```

### Workflow Triggers Summary

| Workflow                | Trigger                   | Purpose                      |
| ----------------------- | ------------------------- | ---------------------------- |
| `ci.yml`                | PR, push to any branch    | Quality checks, tests, build |
| `deploy-preview.yml`    | PR (opened, synchronized) | Vercel preview deployment    |
| `deploy-production.yml` | Push to main, manual      | Vercel production deployment |
| `security-audit.yml`    | Weekly schedule           | Security vulnerability scan  |

---

## 2. Main CI Workflow (ci.yml)

### Complete Workflow File

````yaml
name: CI Pipeline

on:
  push:
    branches: ["**"]
  pull_request:
    branches: ["**"]
    types: [opened, synchronize, reopened]

# Cancel in-progress runs on same branch
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

env:
  NODE_VERSION: "20"
  PNPM_VERSION: "9"

jobs:
  # Job 1: Setup and install dependencies
  setup:
    name: Setup & Install
    runs-on: ubuntu-latest
    timeout-minutes: 5
    outputs:
      cache-key: ${{ steps.cache-keys.outputs.pnpm }}
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
        with:
          fetch-depth: 0 # Full history for better analysis

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
        with:
          version: ${{ env.PNPM_VERSION }}

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: "pnpm"

      - name: Generate cache keys
        id: cache-keys
        run: |
          echo "pnpm=pnpm-${{ runner.os }}-${{ hashFiles('**/pnpm-lock.yaml') }}" >> $GITHUB_OUTPUT

      - name: Cache pnpm store
        uses: actions/cache@v4
        with:
          path: ~/.pnpm-store
          key: ${{ steps.cache-keys.outputs.pnpm }}
          restore-keys: |
            pnpm-${{ runner.os }}-

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Cache node_modules
        uses: actions/cache@v4
        with:
          path: node_modules
          key: ${{ steps.cache-keys.outputs.pnpm }}

  # Job 2: TypeScript type checking
  typecheck:
    name: TypeScript Check
    runs-on: ubuntu-latest
    needs: setup
    timeout-minutes: 3
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
        with:
          version: ${{ env.PNPM_VERSION }}

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: "pnpm"

      - name: Restore node_modules
        uses: actions/cache@v4
        with:
          path: node_modules
          key: ${{ needs.setup.outputs.cache-key }}

      - name: Run TypeScript compiler
        run: pnpm type-check

      - name: Upload TypeScript errors
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: typescript-errors
          path: |
            tsconfig.json
            **/*.ts
            **/*.tsx
          retention-days: 7

  # Job 3: ESLint + Prettier
  lint:
    name: Lint & Format Check
    runs-on: ubuntu-latest
    needs: setup
    timeout-minutes: 3
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
        with:
          version: ${{ env.PNPM_VERSION }}

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: "pnpm"

      - name: Restore node_modules
        uses: actions/cache@v4
        with:
          path: node_modules
          key: ${{ needs.setup.outputs.cache-key }}

      - name: Run ESLint
        run: pnpm lint

      - name: Run Prettier check
        run: pnpm format:check

      - name: Upload lint results
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: lint-results
          path: eslint-report.json
          retention-days: 7

  # Job 4: Unit Tests with Vitest
  test-unit:
    name: Unit Tests
    runs-on: ubuntu-latest
    needs: setup
    timeout-minutes: 5
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
        with:
          version: ${{ env.PNPM_VERSION }}

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: "pnpm"

      - name: Restore node_modules
        uses: actions/cache@v4
        with:
          path: node_modules
          key: ${{ needs.setup.outputs.cache-key }}

      - name: Run Vitest
        run: pnpm test:coverage

      - name: Upload coverage to Codecov
        uses: codecov/codecov-action@v4
        with:
          token: ${{ secrets.CODECOV_TOKEN }}
          files: ./coverage/coverage-final.json
          flags: unittests
          name: unit-tests
          fail_ci_if_error: false

      - name: Upload coverage artifacts
        uses: actions/upload-artifact@v4
        with:
          name: coverage-report
          path: coverage/
          retention-days: 30

      - name: Comment coverage on PR
        if: github.event_name == 'pull_request'
        uses: romeovs/lcov-reporter-action@v0.3.1
        with:
          lcov-file: ./coverage/lcov.info
          github-token: ${{ secrets.GITHUB_TOKEN }}

  # Job 5: E2E Tests with Playwright
  test-e2e:
    name: E2E Tests (${{ matrix.browser }})
    runs-on: ubuntu-latest
    needs: setup
    timeout-minutes: 10
    strategy:
      fail-fast: false
      matrix:
        browser: [chromium, firefox, webkit]
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
        with:
          version: ${{ env.PNPM_VERSION }}

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: "pnpm"

      - name: Restore node_modules
        uses: actions/cache@v4
        with:
          path: node_modules
          key: ${{ needs.setup.outputs.cache-key }}

      - name: Cache Playwright browsers
        id: playwright-cache
        uses: actions/cache@v4
        with:
          path: ~/.cache/ms-playwright
          key: playwright-${{ runner.os }}-${{ hashFiles('**/pnpm-lock.yaml') }}
          restore-keys: |
            playwright-${{ runner.os }}-

      - name: Install Playwright browsers
        if: steps.playwright-cache.outputs.cache-hit != 'true'
        run: pnpm exec playwright install --with-deps ${{ matrix.browser }}

      - name: Run Playwright tests
        run: pnpm test:e2e --project=${{ matrix.browser }}
        env:
          CI: true

      - name: Upload Playwright report
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report-${{ matrix.browser }}
          path: playwright-report/
          retention-days: 30

      - name: Upload test results
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: test-results-${{ matrix.browser }}
          path: test-results/
          retention-days: 7

  # Job 6: Production Build
  build:
    name: Build Production
    runs-on: ubuntu-latest
    needs: [setup, typecheck, lint]
    timeout-minutes: 8
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
        with:
          version: ${{ env.PNPM_VERSION }}

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: "pnpm"

      - name: Restore node_modules
        uses: actions/cache@v4
        with:
          path: node_modules
          key: ${{ needs.setup.outputs.cache-key }}

      - name: Cache Next.js build
        uses: actions/cache@v4
        with:
          path: |
            .next/cache
            .next/standalone
          key: next-build-${{ runner.os }}-${{ github.sha }}
          restore-keys: |
            next-build-${{ runner.os }}-

      - name: Build application
        run: pnpm build
        env:
          NODE_ENV: production

      - name: Analyze bundle size
        run: |
          echo "## Bundle Analysis" >> $GITHUB_STEP_SUMMARY
          echo '```' >> $GITHUB_STEP_SUMMARY
          du -sh .next >> $GITHUB_STEP_SUMMARY
          echo '```' >> $GITHUB_STEP_SUMMARY

      - name: Upload build artifacts
        uses: actions/upload-artifact@v4
        with:
          name: build-output
          path: |
            .next/
            !.next/cache
          retention-days: 7

  # Job 7: Security Audit
  security:
    name: Security Audit
    runs-on: ubuntu-latest
    needs: setup
    timeout-minutes: 3
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
        with:
          version: ${{ env.PNPM_VERSION }}

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: "pnpm"

      - name: Run npm audit
        run: pnpm audit --audit-level=high
        continue-on-error: true

      - name: Run Snyk security scan
        uses: snyk/actions/node@master
        continue-on-error: true
        env:
          SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}
        with:
          args: --severity-threshold=high

  # Job 8: Summary Report
  report:
    name: CI Summary
    runs-on: ubuntu-latest
    needs: [typecheck, lint, test-unit, test-e2e, build, security]
    if: always()
    timeout-minutes: 2
    steps:
      - name: Generate summary
        run: |
          echo "# CI Pipeline Results" >> $GITHUB_STEP_SUMMARY
          echo "" >> $GITHUB_STEP_SUMMARY
          echo "| Job | Status |" >> $GITHUB_STEP_SUMMARY
          echo "|-----|--------|" >> $GITHUB_STEP_SUMMARY
          echo "| TypeScript | ${{ needs.typecheck.result }} |" >> $GITHUB_STEP_SUMMARY
          echo "| Lint | ${{ needs.lint.result }} |" >> $GITHUB_STEP_SUMMARY
          echo "| Unit Tests | ${{ needs.test-unit.result }} |" >> $GITHUB_STEP_SUMMARY
          echo "| E2E Tests | ${{ needs.test-e2e.result }} |" >> $GITHUB_STEP_SUMMARY
          echo "| Build | ${{ needs.build.result }} |" >> $GITHUB_STEP_SUMMARY
          echo "| Security | ${{ needs.security.result }} |" >> $GITHUB_STEP_SUMMARY
          echo "" >> $GITHUB_STEP_SUMMARY
          echo "**Workflow:** ${{ github.workflow }}" >> $GITHUB_STEP_SUMMARY
          echo "**Commit:** ${{ github.sha }}" >> $GITHUB_STEP_SUMMARY
          echo "**Author:** ${{ github.actor }}" >> $GITHUB_STEP_SUMMARY
````

### Job Dependencies Diagram

```
setup
  ├── typecheck ──┐
  ├── lint ───────┤
  ├── test-unit   ├──> build ──┐
  ├── test-e2e    │             ├──> report
  └── security ───┘             │
                                │
(All jobs run in parallel except build waits for typecheck+lint)
```

---

## 3. Preview Deployments (deploy-preview.yml)

### Complete Workflow File

```yaml
name: Deploy Preview

on:
  pull_request:
    types: [opened, synchronize, reopened]
    branches: [main]

concurrency:
  group: preview-${{ github.ref }}
  cancel-in-progress: true

env:
  VERCEL_ORG_ID: ${{ secrets.VERCEL_ORG_ID }}
  VERCEL_PROJECT_ID: ${{ secrets.VERCEL_PROJECT_ID }}

jobs:
  deploy-preview:
    name: Deploy to Vercel Preview
    runs-on: ubuntu-latest
    timeout-minutes: 10
    environment:
      name: Preview
      url: ${{ steps.deploy.outputs.preview-url }}
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
        with:
          version: 9

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: "pnpm"

      - name: Install Vercel CLI
        run: pnpm add -g vercel@latest

      - name: Pull Vercel environment
        run: vercel pull --yes --environment=preview --token=${{ secrets.VERCEL_TOKEN }}

      - name: Build project artifacts
        run: vercel build --token=${{ secrets.VERCEL_TOKEN }}

      - name: Deploy to Vercel
        id: deploy
        run: |
          url=$(vercel deploy --prebuilt --token=${{ secrets.VERCEL_TOKEN }})
          echo "preview-url=$url" >> $GITHUB_OUTPUT
          echo "Deployed to: $url"

      - name: Comment PR with preview URL
        uses: actions/github-script@v7
        with:
          script: |
            const url = '${{ steps.deploy.outputs.preview-url }}';
            const comment = `## Preview Deployment

            :rocket: Preview deployed successfully!

            **URL:** ${url}

            **Environment:** Preview
            **Commit:** ${context.sha.substring(0, 7)}
            **Branch:** ${context.ref.replace('refs/heads/', '')}

            ---
            *Deployed via [Vercel](https://vercel.com)*`;

            github.rest.issues.createComment({
              issue_number: context.issue.number,
              owner: context.repo.owner,
              repo: context.repo.repo,
              body: comment
            });

      - name: Run Lighthouse CI
        uses: treosh/lighthouse-ci-action@v11
        with:
          urls: |
            ${{ steps.deploy.outputs.preview-url }}
            ${{ steps.deploy.outputs.preview-url }}/blog
          uploadArtifacts: true
          temporaryPublicStorage: true

  # Cleanup old preview deployments
  cleanup:
    name: Cleanup Old Previews
    runs-on: ubuntu-latest
    if: github.event.action == 'closed'
    steps:
      - name: Delete Vercel preview
        run: |
          vercel remove --yes --token=${{ secrets.VERCEL_TOKEN }} --scope=${{ secrets.VERCEL_ORG_ID }}
```

### Preview Environment Variables

Configure in Vercel Dashboard → Settings → Environment Variables:

| Variable               | Value                       | Scope   |
| ---------------------- | --------------------------- | ------- |
| `NEXT_PUBLIC_BASE_URL` | `preview-domain.vercel.app` | Preview |
| `NODE_ENV`             | `production`                | Preview |
| `ENABLE_ANALYTICS`     | `false`                     | Preview |

---

## 4. Production Deployments (deploy-production.yml)

### Complete Workflow File

```yaml
name: Deploy Production

on:
  push:
    branches: [main]
  workflow_dispatch:
    inputs:
      skip-tests:
        description: "Skip tests (emergency deploy)"
        required: false
        type: boolean
        default: false

concurrency:
  group: production-${{ github.ref }}
  cancel-in-progress: false # Don't cancel production deploys

env:
  VERCEL_ORG_ID: ${{ secrets.VERCEL_ORG_ID }}
  VERCEL_PROJECT_ID: ${{ secrets.VERCEL_PROJECT_ID }}

jobs:
  # Run tests unless explicitly skipped
  verify:
    name: Verify Build
    runs-on: ubuntu-latest
    if: ${{ !inputs.skip-tests }}
    timeout-minutes: 10
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
        with:
          version: 9

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: "pnpm"

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Run type check
        run: pnpm type-check

      - name: Run tests
        run: pnpm test

      - name: Build verification
        run: pnpm build
        env:
          NODE_ENV: production

  deploy-production:
    name: Deploy to Vercel Production
    runs-on: ubuntu-latest
    needs: [verify]
    if: always() && (needs.verify.result == 'success' || needs.verify.result == 'skipped')
    timeout-minutes: 15
    environment:
      name: Production
      url: https://yourdomain.com
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
        with:
          version: 9

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: "pnpm"

      - name: Install Vercel CLI
        run: pnpm add -g vercel@latest

      - name: Pull Vercel environment
        run: vercel pull --yes --environment=production --token=${{ secrets.VERCEL_TOKEN }}

      - name: Build project artifacts
        run: vercel build --prod --token=${{ secrets.VERCEL_TOKEN }}

      - name: Deploy to Vercel Production
        id: deploy
        run: |
          url=$(vercel deploy --prebuilt --prod --token=${{ secrets.VERCEL_TOKEN }})
          echo "production-url=$url" >> $GITHUB_OUTPUT
          echo "Deployed to: $url"

      - name: Create deployment summary
        run: |
          echo "# Production Deployment" >> $GITHUB_STEP_SUMMARY
          echo "" >> $GITHUB_STEP_SUMMARY
          echo ":rocket: Successfully deployed to production!" >> $GITHUB_STEP_SUMMARY
          echo "" >> $GITHUB_STEP_SUMMARY
          echo "**URL:** ${{ steps.deploy.outputs.production-url }}" >> $GITHUB_STEP_SUMMARY
          echo "**Commit:** ${{ github.sha }}" >> $GITHUB_STEP_SUMMARY
          echo "**Author:** ${{ github.actor }}" >> $GITHUB_STEP_SUMMARY
          echo "**Timestamp:** $(date -u +'%Y-%m-%d %H:%M:%S UTC')" >> $GITHUB_STEP_SUMMARY

      - name: Run production smoke tests
        run: |
          curl --fail ${{ steps.deploy.outputs.production-url }} || exit 1
          curl --fail ${{ steps.deploy.outputs.production-url }}/blog || exit 1
          curl --fail ${{ steps.deploy.outputs.production-url }}/feed.xml || exit 1

      - name: Notify Slack on success
        if: success()
        uses: slackapi/slack-github-action@v1.25.0
        with:
          webhook-url: ${{ secrets.SLACK_WEBHOOK_URL }}
          webhook-type: incoming-webhook
          payload: |
            {
              "text": ":rocket: Production deployment successful!",
              "blocks": [
                {
                  "type": "section",
                  "text": {
                    "type": "mrkdwn",
                    "text": "*Production Deployment*\n:white_check_mark: Successfully deployed to <${{ steps.deploy.outputs.production-url }}|production>"
                  }
                },
                {
                  "type": "section",
                  "fields": [
                    {
                      "type": "mrkdwn",
                      "text": "*Commit:*\n${{ github.sha }}"
                    },
                    {
                      "type": "mrkdwn",
                      "text": "*Author:*\n${{ github.actor }}"
                    }
                  ]
                }
              ]
            }

      - name: Notify Slack on failure
        if: failure()
        uses: slackapi/slack-github-action@v1.25.0
        with:
          webhook-url: ${{ secrets.SLACK_WEBHOOK_URL }}
          webhook-type: incoming-webhook
          payload: |
            {
              "text": ":x: Production deployment failed!",
              "blocks": [
                {
                  "type": "section",
                  "text": {
                    "type": "mrkdwn",
                    "text": "*Production Deployment Failed*\n:x: Deployment to production failed. Please check the logs."
                  }
                },
                {
                  "type": "section",
                  "fields": [
                    {
                      "type": "mrkdwn",
                      "text": "*Workflow:*\n<${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}|View Logs>"
                    }
                  ]
                }
              ]
            }

  # Post-deployment verification
  verify-production:
    name: Verify Production
    runs-on: ubuntu-latest
    needs: [deploy-production]
    timeout-minutes: 5
    steps:
      - name: Run production health checks
        run: |
          echo "Running health checks..."
          curl --fail https://yourdomain.com || exit 1
          curl --fail https://yourdomain.com/blog || exit 1
          curl --fail https://yourdomain.com/api/health || exit 1

      - name: Check Core Web Vitals
        uses: treosh/lighthouse-ci-action@v11
        with:
          urls: |
            https://yourdomain.com
            https://yourdomain.com/blog
          uploadArtifacts: true
          temporaryPublicStorage: true
```

### Production Environment Variables

Configure in Vercel Dashboard → Settings → Environment Variables:

| Variable               | Value                    | Scope      |
| ---------------------- | ------------------------ | ---------- |
| `NEXT_PUBLIC_BASE_URL` | `https://yourdomain.com` | Production |
| `NODE_ENV`             | `production`             | Production |
| `ENABLE_ANALYTICS`     | `true`                   | Production |
| `GA_TRACKING_ID`       | `G-XXXXXXXXXX`           | Production |

---

## 5. Caching Strategy

### Cache Hierarchy

```
Level 1: pnpm store (~/.pnpm-store)
  └─> Saves: 30-60s on dependency install
  └─> Key: pnpm-{os}-{lockfile-hash}

Level 2: node_modules (./node_modules)
  └─> Saves: 60-90s on dependency install
  └─> Key: Same as Level 1

Level 3: Next.js build cache (.next/cache)
  └─> Saves: 30-120s on incremental builds
  └─> Key: next-build-{os}-{git-sha}

Level 4: Playwright browsers (~/.cache/ms-playwright)
  └─> Saves: 60-180s on browser install
  └─> Key: playwright-{os}-{lockfile-hash}

Level 5: TypeScript build info (.tsbuildinfo)
  └─> Saves: 5-15s on type checking
  └─> Key: ts-buildinfo-{os}-{git-sha}
```

### Cache Configuration Template

```yaml
# Add to any job that needs caching
- name: Cache pnpm store
  uses: actions/cache@v4
  with:
    path: ~/.pnpm-store
    key: pnpm-${{ runner.os }}-${{ hashFiles('**/pnpm-lock.yaml') }}
    restore-keys: |
      pnpm-${{ runner.os }}-

- name: Cache Next.js build
  uses: actions/cache@v4
  with:
    path: |
      .next/cache
      .next/standalone
    key: next-build-${{ runner.os }}-${{ github.sha }}
    restore-keys: |
      next-build-${{ runner.os }}-

- name: Cache Playwright browsers
  uses: actions/cache@v4
  with:
    path: ~/.cache/ms-playwright
    key: playwright-${{ runner.os }}-${{ hashFiles('**/pnpm-lock.yaml') }}
    restore-keys: |
      playwright-${{ runner.os }}-
```

### Cache Performance Impact

| Job       | Without Cache | With Cache  | Savings |
| --------- | ------------- | ----------- | ------- |
| Setup     | 90s           | 15s         | 83%     |
| Build     | 180s          | 60s         | 67%     |
| E2E Tests | 240s          | 120s        | 50%     |
| **Total** | **6-8 min**   | **3-4 min** | **50%** |

---

## 6. Performance Optimization

### Parallel Execution Strategy

```yaml
# Example: Run independent jobs in parallel
jobs:
  typecheck:
    needs: [setup]
    # Runs in parallel with lint, test-unit, test-e2e

  lint:
    needs: [setup]
    # Runs in parallel with typecheck, test-unit, test-e2e

  test-unit:
    needs: [setup]
    # Runs in parallel with typecheck, lint, test-e2e

  test-e2e:
    needs: [setup]
    strategy:
      matrix:
        browser: [chromium, firefox, webkit]
      # All browsers run in parallel

  build:
    needs: [typecheck, lint]
    # Only waits for critical checks, not tests
```

### Conditional Job Execution

```yaml
# Only run on specific conditions to save CI minutes
jobs:
  e2e-full:
    # Only run full E2E suite on main branch
    if: github.ref == 'refs/heads/main'

  e2e-smoke:
    # Run quick smoke tests on PRs
    if: github.event_name == 'pull_request'

  deploy:
    # Skip deploy if commit message contains [skip ci]
    if: ${{ !contains(github.event.head_commit.message, '[skip ci]') }}
```

### Resource Allocation

```yaml
jobs:
  build:
    runs-on: ubuntu-latest-4-cores # Use larger runner for builds
    timeout-minutes: 8 # Fail fast if stuck

  test-unit:
    runs-on: ubuntu-latest # Standard runner for tests
    timeout-minutes: 5
```

### Artifact Retention Policy

```yaml
- name: Upload artifacts
  uses: actions/upload-artifact@v4
  with:
    name: build-output
    path: .next/
    retention-days: 7 # Keep for 1 week (default: 90 days)

- name: Upload coverage
  uses: actions/upload-artifact@v4
  with:
    name: coverage
    retention-days: 30 # Keep coverage longer
```

### Workflow Optimization Checklist

- [ ] Use `concurrency` to cancel outdated runs
- [ ] Cache dependencies and build outputs
- [ ] Run jobs in parallel when possible
- [ ] Set appropriate timeouts
- [ ] Use matrix builds for browser testing
- [ ] Minimize artifact retention periods
- [ ] Use `restore-keys` for cache fallbacks
- [ ] Install only needed Playwright browsers
- [ ] Skip expensive jobs on draft PRs

---

## 7. Security & Secrets

### Required GitHub Secrets

Navigate to: **Settings → Secrets and variables → Actions**

| Secret Name         | Description                  | How to Obtain                              |
| ------------------- | ---------------------------- | ------------------------------------------ |
| `VERCEL_TOKEN`      | Vercel authentication token  | Vercel Dashboard → Settings → Tokens       |
| `VERCEL_ORG_ID`     | Vercel organization ID       | `.vercel/project.json` after `vercel link` |
| `VERCEL_PROJECT_ID` | Vercel project ID            | `.vercel/project.json` after `vercel link` |
| `CODECOV_TOKEN`     | Codecov upload token         | Codecov.io → Repository Settings           |
| `SNYK_TOKEN`        | Snyk security scanning token | Snyk.io → Settings → API Token             |
| `SLACK_WEBHOOK_URL` | Slack notifications webhook  | Slack → Apps → Incoming Webhooks           |

### Getting Vercel IDs

```bash
# 1. Install Vercel CLI
pnpm add -g vercel

# 2. Login to Vercel
vercel login

# 3. Link project (run in project root)
vercel link

# 4. Get IDs from .vercel/project.json
cat .vercel/project.json
# {
#   "orgId": "team_xxxxxxxxxxxx",
#   "projectId": "prj_xxxxxxxxxxxx"
# }
```

### Environment Variables Management

**Development:**

```bash
# .env.local (not committed)
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

**Preview:**

```bash
# Vercel Dashboard → Project → Settings → Environment Variables
NEXT_PUBLIC_BASE_URL=https://preview-blog.vercel.app
ENABLE_ANALYTICS=false
```

**Production:**

```bash
# Vercel Dashboard → Project → Settings → Environment Variables
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
ENABLE_ANALYTICS=true
GA_TRACKING_ID=G-XXXXXXXXXX
```

### Secret Rotation Procedures

1. **Generate new token** in service (Vercel, Codecov, etc.)
2. **Update GitHub secret** immediately
3. **Test workflow** with new secret
4. **Revoke old token** after verification
5. **Document change** in team changelog

### Branch Protection Rules

Navigate to: **Settings → Branches → Add rule**

**Rule: `main`**

```yaml
Require a pull request before merging:
  ✓ Require approvals: 1
  ✓ Dismiss stale pull request approvals when new commits are pushed
  ✓ Require review from Code Owners

Require status checks to pass before merging:
  ✓ Require branches to be up to date before merging
  ✓ Status checks:
    - typecheck
    - lint
    - test-unit
    - test-e2e (chromium)
    - build

Require conversation resolution before merging: ✓
Require signed commits: ✓ (optional, recommended)
Require linear history: ✓
Do not allow bypassing the above settings: ✓

Rules applied to administrators: ✓
```

### Required Status Checks Configuration

```yaml
# .github/workflows/required-checks.yml
name: Required Checks

on:
  pull_request:
    branches: [main]

jobs:
  required-checks:
    name: All Required Checks
    runs-on: ubuntu-latest
    needs: [typecheck, lint, test-unit, build]
    if: always()
    steps:
      - name: Check all required jobs
        run: |
          if [[ "${{ needs.typecheck.result }}" != "success" ]]; then
            echo "TypeScript check failed"
            exit 1
          fi
          if [[ "${{ needs.lint.result }}" != "success" ]]; then
            echo "Lint check failed"
            exit 1
          fi
          if [[ "${{ needs.test-unit.result }}" != "success" ]]; then
            echo "Unit tests failed"
            exit 1
          fi
          if [[ "${{ needs.build.result }}" != "success" ]]; then
            echo "Build failed"
            exit 1
          fi
```

---

## 8. Vercel Integration

### Initial Vercel Setup

1. **Import Project**

   ```bash
   # CLI method (recommended)
   vercel login
   vercel link
   vercel env pull .env.local  # Pull environment variables
   ```

2. **Configure Build Settings**
   - Navigate to: **Vercel Dashboard → Project → Settings → General**
   - Framework Preset: `Next.js`
   - Build Command: `pnpm build`
   - Output Directory: `.next`
   - Install Command: `pnpm install --frozen-lockfile`
   - Development Command: `pnpm dev`

3. **Root Directory**
   - Leave empty (project root)

### Custom Build Configuration

Create `vercel.json`:

```json
{
  "buildCommand": "pnpm build",
  "devCommand": "pnpm dev",
  "installCommand": "pnpm install --frozen-lockfile",
  "framework": "nextjs",
  "outputDirectory": ".next",
  "regions": ["iad1"],
  "cleanUrls": true,
  "trailingSlash": false,
  "headers": [
    {
      "source": "/blog/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=3600, must-revalidate"
        }
      ]
    },
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ],
  "redirects": [
    {
      "source": "/posts/:path*",
      "destination": "/blog/:path*",
      "permanent": true
    }
  ]
}
```

### Environment Variables Per Environment

**All Environments:**
| Variable | Value |
|----------|-------|
| `NODE_VERSION` | `20` |
| `PNPM_VERSION` | `9` |

**Preview Only:**
| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_BASE_URL` | `$VERCEL_URL` (automatic) |
| `VERCEL_ENV` | `preview` (automatic) |
| `ENABLE_ANALYTICS` | `false` |

**Production Only:**
| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_BASE_URL` | `https://yourdomain.com` |
| `VERCEL_ENV` | `production` (automatic) |
| `ENABLE_ANALYTICS` | `true` |
| `GA_TRACKING_ID` | `G-XXXXXXXXXX` |

### Domain Configuration

1. **Add Custom Domain**
   - Vercel Dashboard → Project → Settings → Domains
   - Add `yourdomain.com` and `www.yourdomain.com`
   - Vercel auto-generates SSL certificates

2. **DNS Configuration**

   ```
   # A Record
   Type: A
   Name: @
   Value: 76.76.21.21

   # CNAME Record
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

3. **Verify Domain**
   - Wait for DNS propagation (5-30 minutes)
   - Vercel will automatically issue SSL certificate

### Vercel CLI Commands

```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod

# List deployments
vercel ls

# View logs
vercel logs <deployment-url>

# Rollback to previous deployment
vercel rollback <deployment-url>

# Remove deployment
vercel remove <deployment-url>

# Pull environment variables
vercel env pull .env.local

# Add environment variable
vercel env add VARIABLE_NAME

# List environment variables
vercel env ls
```

---

## 9. Notifications & Reporting

### GitHub Status Checks

Automatically reported for each job:

- ✅ TypeScript Check
- ✅ Lint & Format Check
- ✅ Unit Tests
- ✅ E2E Tests (Chromium)
- ✅ E2E Tests (Firefox)
- ✅ E2E Tests (WebKit)
- ✅ Build Production
- ✅ Security Audit

### Slack Notifications

Create webhook: **Slack → Apps → Incoming Webhooks**

```yaml
# Add to any workflow
- name: Notify Slack
  if: always()
  uses: slackapi/slack-github-action@v1.25.0
  with:
    webhook-url: ${{ secrets.SLACK_WEBHOOK_URL }}
    webhook-type: incoming-webhook
    payload: |
      {
        "text": "${{ job.status == 'success' && ':white_check_mark:' || ':x:' }} CI Pipeline ${{ job.status }}",
        "blocks": [
          {
            "type": "section",
            "text": {
              "type": "mrkdwn",
              "text": "*CI Pipeline ${{ job.status }}*\n<${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}|View Logs>"
            }
          }
        ]
      }
```

### Discord Notifications

Create webhook: **Server Settings → Integrations → Webhooks**

```yaml
- name: Notify Discord
  if: always()
  uses: sarisia/actions-status-discord@v1
  with:
    webhook: ${{ secrets.DISCORD_WEBHOOK }}
    status: ${{ job.status }}
    title: "CI Pipeline"
    description: "Build and test completed"
    color: 0x00ff00
    username: GitHub Actions
```

### Email Alerts

GitHub sends emails automatically for:

- Workflow failures (to commit author)
- Required check failures (to PR author)
- Deployment failures (to repository admins)

Configure: **Settings → Notifications → Actions**

### Codecov Coverage Reports

```yaml
- name: Upload coverage to Codecov
  uses: codecov/codecov-action@v4
  with:
    token: ${{ secrets.CODECOV_TOKEN }}
    files: ./coverage/coverage-final.json
    flags: unittests
    name: unit-tests
    fail_ci_if_error: false
```

**Codecov Dashboard Features:**

- Coverage trends over time
- File-level coverage reports
- PR comments with coverage diff
- Branch coverage comparison
- Sunburst visualization

### Test Result Summaries

```yaml
- name: Publish test results
  uses: dorny/test-reporter@v1
  if: always()
  with:
    name: Test Results
    path: test-results/junit.xml
    reporter: jest-junit
    fail-on-error: false
```

### Lighthouse CI Reports

```yaml
- name: Run Lighthouse CI
  uses: treosh/lighthouse-ci-action@v11
  with:
    urls: |
      https://yourdomain.com
      https://yourdomain.com/blog
    uploadArtifacts: true
    temporaryPublicStorage: true
    budgetPath: .github/lighthouse/budget.json
```

**Lighthouse Budget** (`.github/lighthouse/budget.json`):

```json
[
  {
    "path": "/*",
    "timings": [
      {
        "metric": "first-contentful-paint",
        "budget": 2000
      },
      {
        "metric": "largest-contentful-paint",
        "budget": 2500
      },
      {
        "metric": "cumulative-layout-shift",
        "budget": 0.1
      },
      {
        "metric": "total-blocking-time",
        "budget": 300
      }
    ],
    "resourceSizes": [
      {
        "resourceType": "script",
        "budget": 300
      },
      {
        "resourceType": "stylesheet",
        "budget": 50
      },
      {
        "resourceType": "document",
        "budget": 50
      }
    ]
  }
]
```

---

## 10. Branch Protection

### Configuration Steps

1. **Navigate to Branch Settings**
   - GitHub → Repository → Settings → Branches
   - Click "Add rule"
   - Branch name pattern: `main`

2. **Protection Rules**

**Require Pull Request Reviews:**

```
☑ Require a pull request before merging
  ☑ Require approvals: 1
  ☑ Dismiss stale pull request approvals when new commits are pushed
  ☑ Require review from Code Owners
  ☐ Restrict who can dismiss pull request reviews
```

**Require Status Checks:**

```
☑ Require status checks to pass before merging
  ☑ Require branches to be up to date before merging

  Status checks found in the last week:
  ☑ typecheck
  ☑ lint
  ☑ test-unit
  ☑ test-e2e (chromium)
  ☑ build
  ☑ deploy-preview
```

**Additional Rules:**

```
☑ Require conversation resolution before merging
☑ Require signed commits (recommended)
☑ Require linear history
☑ Include administrators (enforce rules for admins)
☐ Allow force pushes (keep disabled)
☐ Allow deletions (keep disabled)
```

3. **Save Changes**

### CODEOWNERS File

Create `.github/CODEOWNERS`:

```
# Global owners
*                    @your-username

# Component owners
/components/*        @frontend-team
/app/*              @frontend-team
/lib/*              @backend-team

# Configuration owners
*.config.js         @devops-team
*.yml               @devops-team
.github/*           @devops-team

# Documentation owners
*.md                @docs-team
/docs/*             @docs-team

# Test owners
**/__tests__/*      @qa-team
**/*.test.ts        @qa-team
**/*.spec.ts        @qa-team
```

### Merge Settings

Navigate to: **Settings → General → Pull Requests**

```
Merge button options:
☑ Allow merge commits
☑ Allow squash merging (recommended)
☐ Allow rebase merging

Default merge method:
● Squash and merge

After pull request is merged:
☑ Automatically delete head branches
```

### Status Check Configuration

```yaml
# .github/workflows/status-checks.yml
name: Status Checks

on:
  pull_request:
    types: [opened, synchronize, reopened]

jobs:
  all-checks:
    name: All Status Checks
    runs-on: ubuntu-latest
    needs: [typecheck, lint, test-unit, test-e2e, build]
    if: always()
    steps:
      - name: Check results
        run: |
          echo "TypeCheck: ${{ needs.typecheck.result }}"
          echo "Lint: ${{ needs.lint.result }}"
          echo "Tests: ${{ needs.test-unit.result }}"
          echo "E2E: ${{ needs.test-e2e.result }}"
          echo "Build: ${{ needs.build.result }}"

          # Fail if any critical check failed
          if [[ "${{ needs.typecheck.result }}" == "failure" ]] || \
             [[ "${{ needs.lint.result }}" == "failure" ]] || \
             [[ "${{ needs.test-unit.result }}" == "failure" ]] || \
             [[ "${{ needs.build.result }}" == "failure" ]]; then
            exit 1
          fi
```

---

## 11. Monitoring & Observability

### GitHub Actions Insights

Navigate to: **Actions → Management → Usage**

**Metrics to Monitor:**

- Total workflow runs per day
- Success rate percentage
- Average run duration
- Minutes consumed (billing)
- Most used workflows
- Slowest jobs

### Workflow Analytics Dashboard

```yaml
# .github/workflows/analytics.yml
name: Workflow Analytics

on:
  schedule:
    - cron: "0 0 * * 0" # Weekly on Sunday
  workflow_dispatch:

jobs:
  analyze:
    runs-on: ubuntu-latest
    steps:
      - name: Get workflow runs
        uses: actions/github-script@v7
        with:
          script: |
            const { data: runs } = await github.rest.actions.listWorkflowRunsForRepo({
              owner: context.repo.owner,
              repo: context.repo.repo,
              per_page: 100
            });

            const stats = {
              total: runs.workflow_runs.length,
              success: runs.workflow_runs.filter(r => r.conclusion === 'success').length,
              failure: runs.workflow_runs.filter(r => r.conclusion === 'failure').length,
              avgDuration: runs.workflow_runs.reduce((sum, r) => {
                const duration = new Date(r.updated_at) - new Date(r.created_at);
                return sum + duration;
              }, 0) / runs.workflow_runs.length / 1000 / 60
            };

            console.log('Workflow Statistics:');
            console.log(`Total Runs: ${stats.total}`);
            console.log(`Success Rate: ${(stats.success / stats.total * 100).toFixed(2)}%`);
            console.log(`Average Duration: ${stats.avgDuration.toFixed(2)} minutes`);
```

### Job Duration Tracking

```yaml
jobs:
  track-duration:
    runs-on: ubuntu-latest
    steps:
      - name: Track job duration
        run: |
          START_TIME=$(date +%s)

          # Your job steps here

          END_TIME=$(date +%s)
          DURATION=$((END_TIME - START_TIME))

          echo "Job Duration: ${DURATION}s" >> $GITHUB_STEP_SUMMARY
          echo "::notice::Job completed in ${DURATION}s"
```

### Cost Monitoring

**GitHub Free Tier:**

- 2,000 minutes/month (Linux)
- 3X multiplier for macOS (667 minutes effective)
- 2X multiplier for Windows (1,000 minutes effective)

**Current Usage Estimate:**
| Workflow | Runs/Month | Duration | Cost |
|----------|------------|----------|------|
| CI Pipeline | 200 | 4 min | 800 min |
| Preview Deploy | 50 | 3 min | 150 min |
| Production Deploy | 20 | 5 min | 100 min |
| **Total** | **270** | - | **1,050 min** |

**Recommendation:** Free tier sufficient (~50% usage)

### Failure Rate Monitoring

```yaml
# .github/workflows/failure-report.yml
name: Weekly Failure Report

on:
  schedule:
    - cron: "0 9 * * 1" # Monday 9 AM

jobs:
  report:
    runs-on: ubuntu-latest
    steps:
      - name: Generate failure report
        uses: actions/github-script@v7
        with:
          script: |
            const since = new Date();
            since.setDate(since.getDate() - 7);

            const { data: runs } = await github.rest.actions.listWorkflowRunsForRepo({
              owner: context.repo.owner,
              repo: context.repo.repo,
              created: `>=${since.toISOString()}`,
              status: 'completed'
            });

            const failures = runs.workflow_runs.filter(r => r.conclusion === 'failure');
            const failureRate = (failures.length / runs.workflow_runs.length * 100).toFixed(2);

            console.log(`## Weekly CI/CD Report`);
            console.log(`Total Runs: ${runs.workflow_runs.length}`);
            console.log(`Failures: ${failures.length}`);
            console.log(`Failure Rate: ${failureRate}%`);

            if (failureRate > 10) {
              core.setFailed(`High failure rate detected: ${failureRate}%`);
            }
```

### Action Logs Retention

Configure: **Settings → Actions → General → Artifacts and logs**

```
Artifact and log retention:
○ 90 days (default)
● 30 days (recommended)
○ 7 days (aggressive)
○ 1 day (minimal)
```

**Recommendation:** 30 days balances debugging needs with storage costs

### Vercel Analytics Integration

Add to `vercel.json`:

```json
{
  "analytics": {
    "enable": true
  },
  "speed": {
    "enable": true
  }
}
```

**Metrics Tracked:**

- Real User Monitoring (RUM)
- Core Web Vitals
- Page load times
- Error rates
- Geographic performance

---

## 12. Rollback Procedures

### Vercel Instant Rollback

**Method 1: Vercel Dashboard**

1. Navigate to: **Deployments** tab
2. Find previous stable deployment
3. Click "..." menu → "Promote to Production"
4. Confirm promotion

**Method 2: Vercel CLI**

```bash
# List recent deployments
vercel ls

# Rollback to specific deployment
vercel rollback <deployment-url>

# Example
vercel rollback https://blog-abc123.vercel.app
```

**Method 3: GitHub Actions Manual Workflow**

Create `.github/workflows/rollback.yml`:

```yaml
name: Rollback Production

on:
  workflow_dispatch:
    inputs:
      deployment-url:
        description: "Deployment URL to rollback to"
        required: true
        type: string
      reason:
        description: "Reason for rollback"
        required: true
        type: string

jobs:
  rollback:
    name: Rollback to Previous Version
    runs-on: ubuntu-latest
    environment:
      name: Production Rollback
      url: https://yourdomain.com
    steps:
      - name: Validate deployment URL
        run: |
          if [[ ! "${{ inputs.deployment-url }}" =~ ^https://.*\.vercel\.app$ ]]; then
            echo "Invalid deployment URL"
            exit 1
          fi

      - name: Install Vercel CLI
        run: npm i -g vercel

      - name: Rollback deployment
        run: |
          vercel rollback ${{ inputs.deployment-url }} \
            --token=${{ secrets.VERCEL_TOKEN }} \
            --scope=${{ secrets.VERCEL_ORG_ID }}

      - name: Verify rollback
        run: |
          sleep 10
          curl --fail https://yourdomain.com || exit 1

      - name: Notify team
        uses: slackapi/slack-github-action@v1.25.0
        with:
          webhook-url: ${{ secrets.SLACK_WEBHOOK_URL }}
          webhook-type: incoming-webhook
          payload: |
            {
              "text": ":warning: Production Rollback",
              "blocks": [
                {
                  "type": "section",
                  "text": {
                    "type": "mrkdwn",
                    "text": "*Production Rollback Completed*\n:warning: Rolled back to ${{ inputs.deployment-url }}"
                  }
                },
                {
                  "type": "section",
                  "fields": [
                    {
                      "type": "mrkdwn",
                      "text": "*Reason:*\n${{ inputs.reason }}"
                    },
                    {
                      "type": "mrkdwn",
                      "text": "*Initiated by:*\n${{ github.actor }}"
                    }
                  ]
                }
              ]
            }
```

### Git Revert Workflow

**Method 1: Revert Last Commit**

```bash
# Revert last commit on main
git revert HEAD
git push origin main

# This triggers automatic deployment of reverted state
```

**Method 2: Revert to Specific Commit**

```bash
# Find commit to revert to
git log --oneline

# Revert to specific commit
git revert <commit-hash>
git push origin main
```

**Method 3: Emergency Revert Workflow**

Create `.github/workflows/emergency-revert.yml`:

```yaml
name: Emergency Revert

on:
  workflow_dispatch:
    inputs:
      commit-hash:
        description: "Commit hash to revert to"
        required: true
        type: string
      skip-tests:
        description: "Skip tests for emergency"
        required: false
        type: boolean
        default: false

jobs:
  revert:
    name: Emergency Revert
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Configure git
        run: |
          git config user.name "GitHub Actions"
          git config user.email "actions@github.com"

      - name: Revert to commit
        run: |
          git revert --no-commit ${{ inputs.commit-hash }}..HEAD
          git commit -m "Emergency revert to ${{ inputs.commit-hash }}"
          git push origin main

      - name: Trigger deployment
        run: |
          echo "Deployment will trigger automatically"
```

### Hotfix Procedures

**Standard Hotfix Process:**

```bash
# 1. Create hotfix branch from main
git checkout main
git pull origin main
git checkout -b hotfix/critical-bug-fix

# 2. Make fix
# ... edit files ...

# 3. Commit and push
git add .
git commit -m "hotfix: Fix critical production bug"
git push origin hotfix/critical-bug-fix

# 4. Create PR with [HOTFIX] label
gh pr create --title "[HOTFIX] Fix critical bug" --body "Critical fix for production"

# 5. Fast-track review and merge
# 6. Automatic production deployment
```

**Emergency Hotfix (Bypass CI):**

Only use in critical outages:

```yaml
# Add to deploy-production.yml
on:
  workflow_dispatch:
    inputs:
      emergency:
        description: "Emergency deploy (skip tests)"
        required: false
        type: boolean
        default: false

jobs:
  verify:
    if: ${{ !inputs.emergency }} # Skip if emergency
    # ... normal verification ...

  deploy:
    if: always() # Always run, even if verify skipped
    # ... deployment steps ...
```

**Hotfix Deployment:**

```bash
# Trigger emergency deployment
gh workflow run deploy-production.yml -f emergency=true
```

### Rollback Checklist

**Pre-Rollback:**

- [ ] Identify root cause of issue
- [ ] Determine last known good deployment
- [ ] Notify team in Slack/Discord
- [ ] Create incident report document
- [ ] Screenshot/log current errors

**During Rollback:**

- [ ] Execute rollback (Vercel/Git)
- [ ] Verify rollback completion
- [ ] Test critical user flows
- [ ] Monitor error rates
- [ ] Check Core Web Vitals

**Post-Rollback:**

- [ ] Update incident report
- [ ] Notify stakeholders
- [ ] Create bug ticket for fix
- [ ] Schedule postmortem meeting
- [ ] Update runbook with learnings

### Rollback Time Targets

| Method           | Target Time | Actual Time |
| ---------------- | ----------- | ----------- |
| Vercel Dashboard | 1 min       | 30-60s      |
| Vercel CLI       | 1 min       | 30-60s      |
| Git Revert       | 5 min       | 3-5 min     |
| Emergency Hotfix | 10 min      | 8-12 min    |

---

## 13. Implementation Plan

### Phase 1: Basic CI Workflow (2 hours)

**Tasks:**

1. Create `.github/workflows/ci.yml` (30 min)
   - Setup job with caching
   - TypeScript check job
   - Lint job
   - Unit test job
   - Build job

2. Configure GitHub secrets (15 min)
   - Add repository secrets
   - Test secret access

3. Test CI pipeline (30 min)
   - Create test PR
   - Verify all jobs pass
   - Check caching effectiveness

4. Configure branch protection (15 min)
   - Add main branch rule
   - Require status checks
   - Enable required reviews

5. Documentation (30 min)
   - Update README with CI badges
   - Document CI process in CONTRIBUTING.md

**Deliverables:**

- ✅ Working CI pipeline
- ✅ Branch protection enabled
- ✅ Team documentation

**Success Criteria:**

- CI runs on all PRs
- All checks pass
- Build cache working
- Status checks blocking merges

---

### Phase 2: Preview Deployments (1 hour)

**Tasks:**

1. Setup Vercel project (15 min)
   - Import project to Vercel
   - Link GitHub repository
   - Configure build settings

2. Create preview workflow (20 min)
   - Create `.github/workflows/deploy-preview.yml`
   - Configure Vercel CLI
   - Add PR comment step

3. Add GitHub secrets (10 min)
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`

4. Test preview deployment (15 min)
   - Create test PR
   - Verify preview URL
   - Check PR comment

**Deliverables:**

- ✅ Automatic preview deployments
- ✅ PR comments with preview URLs
- ✅ Vercel integration active

**Success Criteria:**

- Preview deploys on PR open
- Comment appears on PR
- Preview URL accessible
- Preview reflects PR changes

---

### Phase 3: Production Deployment (1 hour)

**Tasks:**

1. Create production workflow (20 min)
   - Create `.github/workflows/deploy-production.yml`
   - Add verification job
   - Add deployment job
   - Add smoke tests

2. Configure production environment (15 min)
   - Set production env vars in Vercel
   - Configure custom domain
   - Setup DNS records

3. Add notifications (15 min)
   - Slack webhook integration
   - Discord webhook (optional)
   - Email alerts

4. Test production deployment (10 min)
   - Merge to main
   - Verify deployment
   - Check notifications

**Deliverables:**

- ✅ Automatic production deployments
- ✅ Custom domain configured
- ✅ Team notifications working

**Success Criteria:**

- Deploys on main branch push
- Production URL accessible
- Notifications sent
- Smoke tests pass

---

### Phase 4: Optimization & Monitoring (1 hour)

**Tasks:**

1. Add E2E tests to CI (20 min)
   - Add Playwright workflow job
   - Configure browser matrix
   - Cache Playwright browsers

2. Setup coverage reporting (15 min)
   - Integrate Codecov
   - Add coverage badges
   - Configure PR comments

3. Add security scanning (15 min)
   - Setup npm audit job
   - Add Snyk integration (optional)
   - Schedule weekly scans

4. Create rollback workflow (10 min)
   - Create manual rollback workflow
   - Document rollback procedures
   - Test rollback process

**Deliverables:**

- ✅ E2E tests in CI
- ✅ Coverage reporting
- ✅ Security scanning
- ✅ Rollback procedures

**Success Criteria:**

- E2E tests run on all PRs
- Coverage reports on PRs
- No high-severity vulnerabilities
- Rollback workflow tested

---

### Post-Implementation Checklist

**Week 1:**

- [ ] Monitor CI run times daily
- [ ] Track failure rates
- [ ] Optimize slow jobs
- [ ] Gather team feedback

**Week 2:**

- [ ] Review caching effectiveness
- [ ] Analyze cost/usage metrics
- [ ] Fine-tune branch protection
- [ ] Update documentation

**Month 1:**

- [ ] Review incident reports
- [ ] Optimize workflow triggers
- [ ] Add custom status checks
- [ ] Schedule team retro

**Ongoing:**

- [ ] Monthly usage review
- [ ] Quarterly security audit
- [ ] Update dependencies
- [ ] Improve CI performance

---

## Troubleshooting Common Issues

### Issue 1: CI Jobs Failing Randomly

**Symptoms:**

- Intermittent test failures
- "ECONNRESET" errors
- Timeout errors

**Solutions:**

```yaml
# Add retry logic
- name: Run tests with retry
  uses: nick-fields/retry@v2
  with:
    timeout_minutes: 10
    max_attempts: 3
    command: pnpm test

# Increase timeout
timeout-minutes: 10  # Default is 6 hours, reduce for faster feedback
```

### Issue 2: Cache Not Restoring

**Symptoms:**

- Dependencies always installing
- Slow CI runs
- Cache miss logs

**Solutions:**

```yaml
# Verify cache key includes all dependencies
- name: Cache dependencies
  uses: actions/cache@v4
  with:
    path: ~/.pnpm-store
    key: pnpm-${{ runner.os }}-${{ hashFiles('**/pnpm-lock.yaml') }}
    restore-keys: |
      pnpm-${{ runner.os }}-  # Fallback to any cache

# Clear cache if corrupted
# GitHub → Actions → Caches → Delete cache
```

### Issue 3: Deployment Failing

**Symptoms:**

- Vercel CLI errors
- "Invalid token" errors
- Build timeout

**Solutions:**

```bash
# Verify Vercel token
vercel whoami --token=$VERCEL_TOKEN

# Check token permissions
# Vercel Dashboard → Settings → Tokens → Ensure "Deploy" scope

# Increase deployment timeout
timeout-minutes: 15  # For large builds
```

### Issue 4: Status Checks Not Appearing

**Symptoms:**

- Branch protection shows "Expected" checks
- Checks not listed in PR

**Solutions:**

```yaml
# Ensure job names match exactly
jobs:
  typecheck: # This name appears in status checks
    name: TypeScript Check # Display name, not used for matching

# Verify workflow triggers
on:
  pull_request:
    branches: [main] # Must match PR target branch
```

### Issue 5: Secrets Not Working

**Symptoms:**

- "Secret not found" errors
- Authentication failures
- Empty secret values

**Solutions:**

```bash
# Verify secret name exactly matches
${{ secrets.VERCEL_TOKEN }}  # Correct
${{ secrets.vercel_token }}  # Wrong (case-sensitive)

# Check secret scope
# Secrets are repository-level, not organization-level
# Settings → Secrets and variables → Actions

# Re-add secret if corrupted
# Delete and recreate secret
```

### Issue 6: Workflow Not Triggering

**Symptoms:**

- PR opened but no CI run
- Push to main but no deployment

**Solutions:**

```yaml
# Check workflow triggers
on:
  push:
    branches: ["**"] # All branches
  pull_request:
    branches: ["**"] # All PRs

# Verify workflow syntax
# Invalid YAML prevents workflow from running
# Use GitHub's workflow editor for validation

# Check workflow permissions
# Settings → Actions → General → Workflow permissions
# Ensure "Read and write permissions" enabled
```

### Issue 7: High CI Costs

**Symptoms:**

- Exceeding free tier minutes
- Unexpected charges
- Slow CI runs

**Solutions:**

```yaml
# Use concurrency to cancel outdated runs
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

# Optimize caching
- uses: actions/cache@v4
  # Cache all expensive operations

# Run expensive jobs conditionally
if: github.event_name == 'push' && github.ref == 'refs/heads/main'

# Use self-hosted runners (advanced)
runs-on: self-hosted
```

---

## Cost Estimates

### GitHub Actions Minutes

**Free Tier:**

- 2,000 minutes/month (Linux runners)
- Unlimited for public repositories

**Current Usage Calculation:**

| Event                   | Frequency/Month | Duration | Total Minutes |
| ----------------------- | --------------- | -------- | ------------- |
| PR opened/updated       | 50              | 5 min    | 250 min       |
| Push to feature branch  | 100             | 4 min    | 400 min       |
| Push to main            | 20              | 6 min    | 120 min       |
| Scheduled security scan | 4               | 3 min    | 12 min        |
| **Total**               | **174 runs**    | -        | **782 min**   |

**Projected Usage:** ~39% of free tier

**Cost:** $0/month (within free tier)

**Optimization Opportunities:**

- Cancel in-progress runs: Save ~100 min/month
- Better caching: Save ~150 min/month
- Conditional E2E: Save ~50 min/month

**Total Savings Potential:** ~300 min/month (38% reduction)

---

### Vercel Deployment Costs

**Hobby Plan (Free):**

- Unlimited preview deployments
- Unlimited bandwidth
- 100 GB-hours compute/month
- Automatic SSL

**Current Usage:**

- Preview deploys: ~50/month
- Production deploys: ~20/month
- Bandwidth: ~10 GB/month (estimated)

**Cost:** $0/month (within free tier)

**Upgrade to Pro ($20/month) if:**

- Team collaboration needed
- Advanced analytics required
- Custom deployment protections
- Priority support needed

---

### Third-Party Service Costs

| Service       | Free Tier               | Cost |
| ------------- | ----------------------- | ---- |
| Codecov       | Unlimited (open source) | $0   |
| Snyk          | 200 tests/month         | $0   |
| Slack/Discord | Unlimited webhooks      | $0   |
| Lighthouse CI | Unlimited               | $0   |

**Total Monthly Cost:** $0

---

### Time Savings

**Before CI/CD:**

- Manual testing: 30 min/PR
- Manual deployment: 15 min/deploy
- Bug detection: Hours to days
- Rollback: 30+ minutes

**After CI/CD:**

- Automated testing: 0 min (runs automatically)
- Automated deployment: 0 min (runs automatically)
- Bug detection: Minutes
- Rollback: 1-2 minutes

**Time Savings per Month:**

- Testing: 50 PRs × 30 min = 25 hours
- Deployment: 20 deploys × 15 min = 5 hours
- **Total: ~30 hours/month saved**

---

## Before/After Comparison

### Before CI/CD

**Manual Process:**

1. Developer pushes code
2. Manually run `pnpm lint`
3. Manually run `pnpm test`
4. Manually run `pnpm build`
5. If all pass, manually deploy to Vercel
6. Manually test production
7. If issues, manually rollback

**Problems:**

- ❌ Inconsistent testing
- ❌ Human error prone
- ❌ Slow feedback loop
- ❌ No code quality gates
- ❌ Manual deployment risk
- ❌ Long rollback time

**Metrics:**

- Time to deploy: 45-60 minutes
- Deployment frequency: 1-2 per week
- Failure rate: ~15%
- Rollback time: 30+ minutes

---

### After CI/CD

**Automated Process:**

1. Developer pushes code
2. CI automatically runs all checks
3. Preview deployment created
4. Team reviews with preview URL
5. Merge triggers production deploy
6. Automatic smoke tests run
7. Rollback available in 1 minute

**Benefits:**

- ✅ Consistent testing
- ✅ Automated quality gates
- ✅ Fast feedback (4-6 min)
- ✅ Safe deployments
- ✅ Easy rollbacks
- ✅ Deployment confidence

**Metrics:**

- Time to deploy: 4-6 minutes
- Deployment frequency: 5-10 per week
- Failure rate: ~2%
- Rollback time: 1-2 minutes

---

### CI Run Time Comparison

**Without Optimization:**

```
Setup:          90s
TypeCheck:      45s
Lint:           30s
Unit Tests:     60s
E2E Tests:      180s (3 browsers × 60s)
Build:          120s
Security:       20s
---
Total:          545s (~9 minutes)
```

**With Optimization:**

```
Setup:          15s (cached)
TypeCheck:      20s (parallel)
Lint:           15s (parallel)
Unit Tests:     30s (parallel, cached)
E2E Tests:      90s (parallel, cached browsers)
Build:          45s (cached Next.js)
Security:       15s (parallel)
---
Total:          230s (~4 minutes)
```

**Improvement:** 58% faster (315s saved)

---

## Additional Resources

### Documentation

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Vercel CLI Documentation](https://vercel.com/docs/cli)
- [next-themes Documentation](https://github.com/pacocoursey/next-themes)
- [Playwright CI Documentation](https://playwright.dev/docs/ci)

### Tools

- [GitHub Actions Workflow Syntax](https://docs.github.com/en/actions/reference/workflow-syntax-for-github-actions)
- [Vercel Integration Guide](https://vercel.com/docs/git)
- [Codecov Documentation](https://docs.codecov.com/docs)
- [Lighthouse CI Guide](https://github.com/GoogleChrome/lighthouse-ci)

### Community

- [GitHub Actions Community](https://github.community/c/code-to-cloud/github-actions)
- [Vercel Community](https://github.com/vercel/vercel/discussions)
- [Next.js Discord](https://nextjs.org/discord)

---

## Summary

This CI/CD pipeline provides:

✅ **Automated Testing** - TypeScript, lint, unit, E2E on every PR
✅ **Preview Deployments** - Automatic Vercel previews with URL comments
✅ **Production Deployments** - Safe, automated deployments to production
✅ **Quality Gates** - Branch protection with required status checks
✅ **Fast Feedback** - 4-6 minute CI runs with aggressive caching
✅ **Security Scanning** - Automated vulnerability detection
✅ **Easy Rollbacks** - 1-minute rollback procedures
✅ **Team Notifications** - Slack/Discord/email alerts
✅ **Cost Efficient** - $0/month within free tiers
✅ **Well Documented** - Complete setup and troubleshooting guides

**Total Implementation Time:** 5 hours
**Monthly Time Savings:** ~30 hours
**CI Run Time:** 4-6 minutes
**Monthly Cost:** $0 (free tier)

Your blog is now equipped with enterprise-grade CI/CD! 🚀
