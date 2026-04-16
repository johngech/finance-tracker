---
name: deploy
description: Deploy the project by running all tests, building the production bundle, and pushing to staging
---

# Deploy Skill

This skill handles the deployment workflow for the expense tracker project.

## Prerequisites

- Ensure all changes are committed before deploying
- Verify you have push access to the staging remote

## Workflow

### 1. Run Tests

```bash
npm test
```

If no test framework is configured (as noted in AGENTS.md), skip directly to build.

### 2. Lint and Typecheck

```bash
npm run lint
```

Verify no ESLint errors before proceeding.

### 3. Build Production Bundle

```bash
npm run build
```

This creates optimized production files in the `dist/` directory. The build must complete successfully before proceeding.

### 4. Push to Staging

Stage and commit the dist files, then push:

```bash
git add dist/ && git commit -m "Deploy to staging $(date -u +%Y-%m-%dT%H:%M:%SZ)" && git push
```

## Error Handling

- If tests fail: Fix failing tests before proceeding
- If lint fails: Resolve linting errors before proceeding
- If build fails: Fix build errors before deploying
- If push fails: Check remote configuration and credentials

## Post-Deployment

After successful push, verify the staging deployment is accessible and functioning correctly.
