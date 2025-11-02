# Deployment Guide

## Prerequisites

- Vercel account
- GitHub repository (optional, for continuous deployment)

## Deploy to Vercel

### Option 1: Vercel CLI (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Visit [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Vercel will auto-detect Next.js
5. Click "Deploy"

### Option 3: Direct Deploy

Visit: https://vercel.com/new/clone?repository-url=YOUR_REPO_URL

## Environment Variables

No environment variables required! The app works out of the box.

## Build Configuration

The app uses Next.js 16 with the following configuration:

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs"
}
```

## Performance Optimizations

### Caching

- **Static Generation**: Pages are pre-rendered at build time
- **ISR**: Pages revalidate every 7 days (604800 seconds)
- **Edge Caching**: Served from Vercel's edge network globally

### Image Optimization

- Images automatically upgraded from `thumb_jpg` → `large_jpg`
- Lazy loading implemented for gallery images
- Next.js Image component for optimization (where applicable)

## Post-Deployment Testing

### Test URLs

After deployment, test these routes:

1. **Homepage**: `https://your-domain.vercel.app/`
2. **Example Project**: `https://your-domain.vercel.app/project/1034365`
3. **404 Page**: `https://your-domain.vercel.app/project/invalid`

### OpenGraph Testing

Test social sharing with:
- [Facebook Debugger](https://developers.facebook.com/tools/debug/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)

### Performance Testing

Check performance with:
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)

## Monitoring

### Vercel Analytics

Enable analytics in your Vercel dashboard:
1. Go to your project settings
2. Navigate to "Analytics"
3. Enable Web Analytics

### Error Tracking

Errors are automatically logged in Vercel's dashboard under "Deployments" → "Functions" → "Logs"

## Custom Domain

1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed

## Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
npm run build

# Check for TypeScript errors
npm run lint
```

### Slow First Load

This is expected for new project IDs due to on-demand generation. Subsequent loads will be fast due to caching.

### Images Not Loading

Check CORS and ensure ArchDaily's CDN is accessible. Images are loaded directly from ArchDaily's servers.

## Production Checklist

- [ ] Test homepage loads correctly
- [ ] Test project pages render
- [ ] Verify OpenGraph metadata
- [ ] Check mobile responsiveness
- [ ] Test social sharing
- [ ] Verify 404 pages work
- [ ] Check loading states
- [ ] Test with multiple projects
- [ ] Verify caching works (check response headers)
- [ ] Test error handling

## Scaling

The app is designed to scale automatically on Vercel:

- **Serverless Functions**: Auto-scale based on traffic
- **Edge Network**: Content delivered globally
- **ISR**: Reduces origin requests significantly

No additional configuration needed for high traffic!
