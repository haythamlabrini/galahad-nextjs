# Branch Protection Rules

This document outlines the recommended branch protection rules for the repository. These rules should be configured in GitHub repository settings.

## Main Branch Protection

### Required Status Checks
Enable "Require status checks to pass before merging" with the following checks:

- `CI Status` (from ci.yml workflow)
- `CodeQL Security Analysis` (from security.yml workflow)
- `Dependency Vulnerability Scan` (from security.yml workflow)
- `Secret Scanning` (from security.yml workflow)

### Branch Protection Settings

```yaml
Branch: main

Settings:
  - ✅ Require a pull request before merging
    - ✅ Require approvals (minimum: 1)
    - ✅ Dismiss stale pull request approvals when new commits are pushed
    - ✅ Require review from Code Owners (if CODEOWNERS file exists)

  - ✅ Require status checks to pass before merging
    - ✅ Require branches to be up to date before merging
    - Required checks:
      - CI Status
      - CodeQL Security Analysis
      - Dependency Vulnerability Scan
      - Secret Scanning

  - ✅ Require conversation resolution before merging

  - ✅ Require signed commits (recommended)

  - ✅ Require linear history (optional, for cleaner git history)

  - ✅ Include administrators (apply rules to admins)

  - ✅ Restrict who can push to matching branches
    - Allow: Maintainers and specific users/teams

  - ✅ Allow force pushes: Disabled

  - ✅ Allow deletions: Disabled
```

## Develop Branch Protection (if using Git Flow)

```yaml
Branch: develop

Settings:
  - ✅ Require a pull request before merging
    - ✅ Require approvals (minimum: 1)

  - ✅ Require status checks to pass before merging
    - Required checks:
      - CI Status
      - Lint & Type Check
      - Build Application

  - ✅ Require conversation resolution before merging

  - ✅ Allow force pushes: Disabled

  - ✅ Allow deletions: Disabled
```

## Setting Up Branch Protection via GitHub UI

1. Navigate to: **Settings** > **Branches** > **Branch protection rules**
2. Click **Add rule**
3. Enter branch name pattern: `main`
4. Configure settings as listed above
5. Click **Create** or **Save changes**

## Setting Up Branch Protection via GitHub CLI

```bash
# Install GitHub CLI if not already installed
# brew install gh (macOS)
# See: https://cli.github.com/

# Authenticate
gh auth login

# Create branch protection rule for main
gh api repos/:owner/:repo/branches/main/protection \
  --method PUT \
  -H "Accept: application/vnd.github.v3+json" \
  -f required_status_checks[strict]=true \
  -f required_status_checks[contexts][]=CI Status \
  -f required_status_checks[contexts][]=CodeQL Security Analysis \
  -f required_pull_request_reviews[required_approving_review_count]=1 \
  -f required_pull_request_reviews[dismiss_stale_reviews]=true \
  -f enforce_admins=true \
  -f required_linear_history=true \
  -f allow_force_pushes=false \
  -f allow_deletions=false \
  -f required_conversation_resolution=true
```

## Rulesets (New GitHub Feature)

As an alternative to traditional branch protection, consider using GitHub Rulesets:

```yaml
Ruleset Name: Production Protection
Target: main branch

Rules:
  - Require pull request
  - Require status checks
  - Require code review
  - Block force pushes
  - Block deletions
  - Require signed commits
```

## Environment Protection Rules

For production deployments, configure environment protection in GitHub:

```yaml
Environment: production

Settings:
  - ✅ Required reviewers (1-6 reviewers)
  - ✅ Wait timer: 5 minutes (optional cooling-off period)
  - ✅ Deployment branches: Selected branches only
    - Allowed branches: main
  - ✅ Environment secrets:
    - VERCEL_TOKEN
    - VERCEL_ORG_ID
    - VERCEL_PROJECT_ID
```

## CODEOWNERS File

Create a `.github/CODEOWNERS` file to automatically request reviews:

```
# Default owners for everything in the repo
* @your-username @team-name

# Specific ownership for workflows
/.github/ @devops-team

# App code ownership
/app/ @frontend-team
/components/ @frontend-team
/lib/ @backend-team

# Content ownership
/posts/ @content-team

# Infrastructure
/.github/workflows/ @devops-team
```

## Verification Steps

After setting up branch protection:

1. **Test PR Creation**: Create a test PR and verify all checks run
2. **Test Review Requirement**: Verify you cannot merge without approval
3. **Test Force Push**: Verify force pushes are blocked
4. **Test Direct Commit**: Verify direct commits to main are blocked
5. **Test Admin Bypass**: If "Include administrators" is enabled, verify admins cannot bypass

## Troubleshooting

### Status Checks Not Showing
- Ensure workflows have run at least once on the branch
- Check workflow names match exactly in branch protection settings
- Verify workflows are not disabled

### Cannot Merge Despite Checks Passing
- Check "Require branches to be up to date" setting
- Rebase/merge main into your branch
- Re-run failed checks

### Admin Override Needed
- Temporarily disable "Include administrators"
- Make necessary changes
- Re-enable protection immediately after

## Best Practices

1. **Always require PR reviews** - Catch issues before they reach production
2. **Keep required checks minimal** - Too many checks slow down development
3. **Use environment protection** - Extra safeguard for production deployments
4. **Enable signed commits** - Verify commit authenticity
5. **Monitor security alerts** - Set up notifications for Dependabot and CodeQL
6. **Regular audits** - Review and update protection rules quarterly
7. **Document exceptions** - If bypassing protection, document why and when

## Automation Scripts

### Check Protection Status
```bash
#!/bin/bash
# check-protection.sh

gh api repos/:owner/:repo/branches/main/protection | jq
```

### Update Required Checks
```bash
#!/bin/bash
# update-checks.sh

CHECKS=("CI Status" "CodeQL Security Analysis" "Dependency Vulnerability Scan")

gh api repos/:owner/:repo/branches/main/protection/required_status_checks \
  --method PATCH \
  -f contexts="$(printf '%s\n' "${CHECKS[@]}" | jq -R . | jq -s .)"
```

## Related Documentation

- [GitHub Branch Protection Rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [GitHub Rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
- [Environment Protection Rules](https://docs.github.com/en/actions/deployment/targeting-different-environments/using-environments-for-deployment)
- [CODEOWNERS](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)
