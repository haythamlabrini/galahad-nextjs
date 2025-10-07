# GitHub Secrets Setup Guide

This guide explains how to set up GitHub Secrets and Environment Variables for CI/CD workflows.

## Required Secrets

### Vercel Deployment Secrets

These secrets are required for automated deployments to Vercel:

1. **VERCEL_TOKEN**
   - Description: Authentication token for Vercel CLI
   - How to obtain:
     - Go to [Vercel Account Settings](https://vercel.com/account/tokens)
     - Click "Create Token"
     - Name it: "GitHub Actions CI/CD"
     - Copy the token (you won't see it again)

2. **VERCEL_ORG_ID**
   - Description: Your Vercel organization/team ID
   - How to obtain:
     ```bash
     # Install Vercel CLI
     npm i -g vercel

     # Login to Vercel
     vercel login

     # Link your project (run in project directory)
     vercel link

     # View your org ID in .vercel/project.json
     cat .vercel/project.json
     ```
   - Look for the `orgId` field

3. **VERCEL_PROJECT_ID**
   - Description: Your Vercel project ID
   - How to obtain:
     - Same as above, look for `projectId` in `.vercel/project.json`
     - Or find it in Vercel Dashboard > Project Settings > General

### GitHub Token (Automatic)

- **GITHUB_TOKEN**: Automatically provided by GitHub Actions
- No setup required - available in all workflows
- Permissions are configured per workflow

## Setting Up Secrets in GitHub

### Via GitHub Web UI

1. **Navigate to Repository Settings**
   - Go to your repository on GitHub
   - Click **Settings** tab
   - Click **Secrets and variables** > **Actions**

2. **Add Repository Secrets**
   - Click **New repository secret**
   - Name: `VERCEL_TOKEN`
   - Value: [paste your Vercel token]
   - Click **Add secret**
   - Repeat for `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`

3. **Verify Secrets**
   - You should see all three secrets listed
   - Names are visible, values are hidden

### Via GitHub CLI

```bash
# Authenticate with GitHub CLI
gh auth login

# Set secrets (you'll be prompted for values)
gh secret set VERCEL_TOKEN
gh secret set VERCEL_ORG_ID
gh secret set VERCEL_PROJECT_ID

# Or set directly (less secure - visible in shell history)
gh secret set VERCEL_TOKEN -b "your-token-here"
gh secret set VERCEL_ORG_ID -b "your-org-id"
gh secret set VERCEL_PROJECT_ID -b "your-project-id"

# List all secrets
gh secret list

# Delete a secret
gh secret delete SECRET_NAME
```

## Environment-Specific Secrets

For production deployments, use GitHub Environments for additional security:

### Setting Up Production Environment

1. **Create Environment**
   - Go to **Settings** > **Environments**
   - Click **New environment**
   - Name: `production`

2. **Configure Protection Rules**
   - ✅ Required reviewers: Add 1-6 reviewers
   - ✅ Wait timer: 5 minutes (optional)
   - ✅ Deployment branches: Selected branches > `main`

3. **Add Environment Secrets**
   - In the production environment, click **Add secret**
   - Add the same Vercel secrets here
   - Environment secrets override repository secrets

### Environment Variable Priority

```
Environment Secrets (highest priority)
    ↓
Repository Secrets
    ↓
Organization Secrets (if applicable)
    ↓
Default workflow values (lowest priority)
```

## Local Development Setup

For local development, create a `.env.local` file (already in `.gitignore`):

```bash
# .env.local (DO NOT COMMIT)

# Vercel (only needed for local Vercel CLI)
VERCEL_TOKEN=your_token_here
VERCEL_ORG_ID=your_org_id
VERCEL_PROJECT_ID=your_project_id

# Next.js
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## Rotating Secrets

Regular secret rotation is a security best practice:

### Rotation Schedule

- **Vercel Tokens**: Every 90 days
- **Personal Access Tokens**: Every 60 days
- **After Team Changes**: Immediately when team members leave

### Rotation Process

1. **Generate new token** in Vercel
2. **Update GitHub secret** with new value
3. **Test deployments** to ensure they work
4. **Revoke old token** in Vercel
5. **Document rotation** in security log

```bash
# Quick rotation using GitHub CLI
gh secret set VERCEL_TOKEN -b "new-token-value"
```

## Verifying Secrets in Workflows

Secrets are masked in logs. To verify they're set correctly without exposing values:

```yaml
# Add this temporarily to a workflow
- name: Verify secrets are set
  run: |
    if [ -z "${{ secrets.VERCEL_TOKEN }}" ]; then
      echo "❌ VERCEL_TOKEN is not set"
      exit 1
    fi
    echo "✅ VERCEL_TOKEN is set (length: ${#VERCEL_TOKEN})"
```

**Important**: Remove verification steps after confirming setup.

## Troubleshooting

### Issue: "VERCEL_TOKEN is not set"

**Solutions:**
- Verify secret name matches exactly (case-sensitive)
- Check secret is set at repository level
- Ensure you're not in a forked repository (secrets don't transfer to forks)

### Issue: "VERCEL_ORG_ID is invalid"

**Solutions:**
- Verify you copied the correct `orgId` from `.vercel/project.json`
- Ensure no extra whitespace or quotes
- Try re-linking the project with `vercel link`

### Issue: Workflow can't access secrets

**Solutions:**
- Check workflow permissions in repo settings
- Verify branch protection isn't blocking workflow runs
- For PRs from forks, secrets are not available (by design for security)

### Issue: Deployment fails with authentication error

**Solutions:**
- Token may have expired - generate a new one
- Verify token has correct scope/permissions
- Check Vercel team membership and permissions

## Security Best Practices

### DO ✅

- Store all sensitive data as secrets
- Use environment-specific secrets for production
- Rotate secrets regularly
- Use minimal scope tokens
- Enable secret scanning in repository
- Document all required secrets
- Use pull request reviews for production

### DON'T ❌

- Commit secrets to git
- Echo/print secret values in logs
- Share secrets via email/Slack
- Use the same token across multiple projects
- Grant overly broad permissions
- Store secrets in code comments
- Disable secret scanning

## Secret Scanning Setup

Enable GitHub's secret scanning to catch accidentally committed secrets:

1. **Go to Settings** > **Code security and analysis**
2. **Enable**: Secret scanning
3. **Enable**: Push protection (prevents pushing secrets)
4. **Review alerts** regularly in Security tab

## Advanced: Using External Secret Managers

For enterprise setups, consider external secret managers:

### HashiCorp Vault

```yaml
- name: Import Secrets from Vault
  uses: hashicorp/vault-action@v2
  with:
    url: https://vault.mycompany.com
    method: approle
    roleId: ${{ secrets.VAULT_ROLE_ID }}
    secretId: ${{ secrets.VAULT_SECRET_ID }}
    secrets: |
      secret/data/vercel token | VERCEL_TOKEN
```

### AWS Secrets Manager

```yaml
- name: Configure AWS Credentials
  uses: aws-actions/configure-aws-credentials@v4
  with:
    aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
    aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
    aws-region: us-east-1

- name: Get secrets from AWS
  run: |
    VERCEL_TOKEN=$(aws secretsmanager get-secret-value --secret-id vercel-token --query SecretString --output text)
```

## Verification Checklist

Before running workflows:

- [ ] VERCEL_TOKEN is set in GitHub Secrets
- [ ] VERCEL_ORG_ID is set in GitHub Secrets
- [ ] VERCEL_PROJECT_ID is set in GitHub Secrets
- [ ] Production environment is configured (if using)
- [ ] Environment protection rules are enabled
- [ ] Secret scanning is enabled
- [ ] All secrets follow naming conventions
- [ ] Documentation is updated

## Testing Secret Configuration

Create a test workflow to verify setup:

```yaml
name: Test Secrets
on: workflow_dispatch

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Check secrets
        run: |
          echo "Testing secret configuration..."
          [ -n "${{ secrets.VERCEL_TOKEN }}" ] && echo "✅ VERCEL_TOKEN set" || echo "❌ VERCEL_TOKEN missing"
          [ -n "${{ secrets.VERCEL_ORG_ID }}" ] && echo "✅ VERCEL_ORG_ID set" || echo "❌ VERCEL_ORG_ID missing"
          [ -n "${{ secrets.VERCEL_PROJECT_ID }}" ] && echo "✅ VERCEL_PROJECT_ID set" || echo "❌ VERCEL_PROJECT_ID missing"
```

## Support & Resources

- [GitHub Encrypted Secrets Documentation](https://docs.github.com/en/actions/security-guides/encrypted-secrets)
- [Vercel CLI Documentation](https://vercel.com/docs/cli)
- [GitHub Environments Documentation](https://docs.github.com/en/actions/deployment/targeting-different-environments/using-environments-for-deployment)

## Quick Reference

```bash
# List all secrets
gh secret list

# Add a secret
gh secret set SECRET_NAME

# Delete a secret
gh secret delete SECRET_NAME

# View environment variables in workflow
env

# Verify Vercel project linkage
vercel ls

# Check Vercel token validity
vercel whoami
```

Last updated: 2025-10-07
