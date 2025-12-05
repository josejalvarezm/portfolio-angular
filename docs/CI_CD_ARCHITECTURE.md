# Portfolio CV - CI/CD & Testing Architecture

**Project:** portfolio-cv-private (Angular Portfolio)  
**Framework:** Angular (latest)  
**Deployment Target:** Cloudflare Pages  
**Last Updated:** December 4, 2025

## Architecture Overview

This document outlines the continuous integration, testing, and deployment strategy for the portfolio website.

## Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Framework** | Angular | Latest |
| **Language** | TypeScript | 5.7+ |
| **Test Runner** | Karma | Latest |
| **CI/CD** | GitHub Actions | — |
| **Deployment** | Cloudflare Pages | — |

## Testing Strategy

### Unit Tests
- **Framework:** Karma with Jasmine
- **Count:** 14 tests
- **Browser:** ChromeHeadless (configured for CI/CD)
- **Execution:** `npm test -- --no-watch --browsers=ChromeHeadless`

### CI/CD Configuration

```typescript
// karma.conf.js
browsers: ['ChromeHeadless'],
singleRun: true,
autoWatch: false
```

### Why Headless Chrome?
- Runs in CI/CD environment without display server
- Faster execution than full Chrome
- Reliable on Linux runners

## CI/CD Pipeline

### Workflow: `ci-cd.yml`

```
Trigger: Push to main branch
│
├─ Job: Lint (ESLint)
│  └─ Runs: npm run lint
│
├─ Job: Test
│  ├─ Runs: npm test -- --no-watch
│  └─ Captures: Coverage reports
│
└─ Job: Deploy to Cloudflare Pages
   ├─ Runs: npm run build
   └─ Secrets: CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID
```

### Pipeline Decisions

| Decision | Rationale |
|----------|-----------|
| **Lint blocks deploy** | Portfolio is public-facing; code quality matters |
| **Tests required** | Smoke tests ensure routing, services, components work |
| **No E2E tests** | Component tests sufficient; portfolio is content-driven |
| **Headless Chrome** | Reliable in GitHub Actions Linux environment |

## Build & Deployment

### Build Process
```bash
npm run build
# Output: dist/portfolio-cv/
```

### Cloudflare Pages Configuration
- **Project:** `portfolio-cv-private`
- **Branch:** main
- **Build command:** `npm run build`
- **Output directory:** `dist/portfolio-cv/`

### Deployment Security
- **API Token:** `CLOUDFLARE_API_TOKEN` (scoped to Pages:Edit)
- **Account ID:** `CLOUDFLARE_ACCOUNT_ID`
- **Custom Domain:** `{YOUR_DOMAIN}` (CNAME record)

## Performance Considerations

- **Target:** <3s initial load
- **Bundle size:** Monitored via npm run analyze
- **Lighthouse:** Target 90+ scores

## Troubleshooting

### Karma Tests Timeout in CI

**Cause:** Chrome process hangs waiting for I/O  
**Fix:** Add `--no-sandbox` flag in GitHub Actions

```yaml
- name: Run tests
  run: npm test -- --no-watch --browsers=ChromeHeadlessNoSandbox
```

### Deployment Shows Blank Page

**Cause:** Incorrect build output directory in Cloudflare  
**Fix:** Verify `dist/portfolio-cv/` contains index.html

### CSS Not Loading After Deploy

**Cause:** Asset paths broken during build  
**Fix:** Check `angular.json` baseHref matches deployment URL

## Related Documentation

- [Portfolio README](../README.md)
- [Cloudflare deployment config](../CLOUDFLARE_DEPLOYMENT.md)
