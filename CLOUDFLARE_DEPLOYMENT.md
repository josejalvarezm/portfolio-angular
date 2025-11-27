# Cloudflare Pages Deployment Guide

## Overview

This document provides instructions for deploying the MyCV Angular application to Cloudflare Pages.

## Build Configuration

### Build Settings in Cloudflare Pages Dashboard

When setting up your project in Cloudflare Pages, use the following settings:

**Framework preset:** Angular  
**Build command:** `npm run build`  
**Build output directory:** `dist/my-cv/browser`

### Environment Variables (if needed)

None required for basic deployment.

## Local Files Configuration

### 1. `wrangler.toml`

This file configures the Cloudflare Pages deployment:

```toml
name = "my-cv"
compatibility_date = "2025-01-15"
pages_build_output_dir = "dist/my-cv/browser"

[site]
bucket = "dist/my-cv/browser"
```

### 2. `public/_headers`

Cloudflare Pages uses this file to set custom HTTP headers:

- Cache control for static assets (JS/CSS)
- Security headers
- Asset-specific caching strategies

### 3. `public/_redirects`

This file handles client-side routing for Angular:

```
/*    /index.html   200
```

This ensures all routes are handled by Angular's router.

## Angular Build Configuration

The `angular.json` file is configured to copy Cloudflare-specific files to the build output:

```json
"assets": [
  "src/favicon.ico",
  "src/favicon.svg",
  "src/assets",
  {
    "glob": "_headers",
    "input": "public",
    "output": "/"
  },
  {
    "glob": "_redirects",
    "input": "public",
    "output": "/"
  }
]
```

## Deployment Steps

### Option 1: Git Integration (Recommended)

1. Push your code to GitHub
2. Go to [Cloudflare Pages Dashboard](https://dash.cloudflare.com/?to=/:account/pages)
3. Click "Create a project"
4. Connect your GitHub repository
5. Configure build settings (see above)
6. Click "Save and Deploy"

Every push to your main branch will trigger an automatic deployment.

### Option 2: Direct Upload via Wrangler CLI

```bash
# Install Wrangler if not already installed
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Build the project
npm run build

# Deploy to Cloudflare Pages
wrangler pages deploy dist/my-cv/browser --project-name=my-cv
```

### Option 3: Deploy from Local Build

1. Build the project: `npm run build`
2. Go to Cloudflare Pages Dashboard
3. Click "Upload assets"
4. Drag and drop the `dist/my-cv/browser` folder

## Custom Domain Setup

1. Go to your Cloudflare Pages project
2. Navigate to "Custom domains"
3. Add your domain (e.g., `{YOUR_DOMAIN}`)
4. Follow DNS configuration instructions
5. Wait for SSL certificate provisioning (automatic)

## Troubleshooting

### "Output directory not found" Error

- **Cause:** Cloudflare is looking in the wrong directory
- **Solution:** Ensure "Build output directory" is set to `dist/my-cv/browser` (not `static-web-app/my-cv/browser`)

### "Page not found" on Routes

- **Cause:** Missing or incorrect `_redirects` file
- **Solution:** Verify `public/_redirects` exists and is being copied to the build output

### Build Failures

1. Check Node.js version compatibility (v18+ recommended)
2. Verify all dependencies are in `package.json`
3. Check build logs for specific errors
4. Ensure `npm install` runs successfully

### Cache Issues

- Clear Cloudflare cache: Dashboard > Caching > Purge Everything
- Force rebuild: Dashboard > Deployments > Retry deployment

## Differences from Azure Static Web Apps

| Feature | Azure Static Web Apps | Cloudflare Pages |
|---------|----------------------|------------------|
| Config File | `staticwebapp.config.json` | `_headers` + `_redirects` |
| Build Output | `dist/my-cv/browser` | `dist/my-cv/browser` |
| Routing | Automatic | Via `_redirects` |
| Headers | JSON config | Text file format |
| CLI Tool | Azure CLI | Wrangler |

## Performance Optimization

The `_headers` file is configured for optimal caching:

- **JavaScript/CSS:** 1 year cache (immutable)
- **Images:** 30 days cache
- **JSON data:** 1 hour cache
- **HTML:** No cache (always fresh)

## Security Headers

The following security headers are automatically applied:

- `X-Frame-Options: SAMEORIGIN`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: geolocation=(), microphone=(), camera=()`

## Monitoring

- View deployment history: Cloudflare Pages Dashboard > Deployments
- View analytics: Dashboard > Analytics
- View logs: Dashboard > Deployments > [specific deployment] > Logs

## Rollback

To rollback to a previous deployment:

1. Go to Cloudflare Pages Dashboard > Deployments
2. Find the working deployment
3. Click "..." > "Rollback to this deployment"

## Support

- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [Angular Deployment Guide](https://angular.dev/tools/cli/deployment)
- [Wrangler CLI Documentation](https://developers.cloudflare.com/workers/wrangler/)
