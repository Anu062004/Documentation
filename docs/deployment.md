# Deployment

Guide to deploying Hawkeye to production.

## Deployment Options

### Vercel (Recommended)

Vercel is the recommended deployment platform for Next.js applications.

#### Setup

1. **Install Vercel CLI**

```bash
npm i -g vercel
```

2. **Deploy**

```bash
vercel
```

3. **Configure Environment Variables**

In Vercel dashboard:
- `HAWKEYE_API_KEY`: Your API key
- `NEXT_PUBLIC_API_URL`: Your API URL
- `ML_MODEL_PATH`: Path to model files

#### Model Files

Upload model files to Vercel:

```bash
# Option 1: Include in repository (for small models)
# Option 2: Use Vercel Blob Storage
# Option 3: Use external storage (S3, etc.)
```

### Docker Deployment

#### Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci

# Copy application
COPY . .

# Build
RUN npm run build

# Expose port
EXPOSE 3000

# Start
CMD ["npm", "start"]
```

#### Build and Run

```bash
docker build -t hawkeye .
docker run -p 3000:3000 \
  -e HAWKEYE_API_KEY=your_key \
  hawkeye
```

### Self-Hosted

#### Requirements

- Node.js 18+
- Python 3.8+ (for ML inference)
- 2GB+ RAM
- Model files in `xgb_advanced/` directory

#### Setup

```bash
# Install dependencies
npm install

# Build
npm run build

# Start production server
npm start
```

## Environment Configuration

### Production Environment Variables

```env
# API Configuration
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
HAWKEYE_API_KEY=your_production_api_key

# ML Model
ML_MODEL_PATH=./xgb_advanced
NODE_ENV=production

# Optional: Database
DATABASE_URL=your_database_url

# Optional: Monitoring
SENTRY_DSN=your_sentry_dsn
```

## Model Deployment

### Option 1: Include in Repository

For smaller models (< 100MB):

```bash
# Add to repository
git add xgb_advanced/
git commit -m "Add ML model files"
```

### Option 2: External Storage

For larger models:

1. Upload to cloud storage (S3, GCS, etc.)
2. Download on application startup
3. Cache locally

```typescript
// Download model on startup
async function downloadModel() {
  const modelUrl = process.env.MODEL_STORAGE_URL;
  // Download and cache model
}
```

## Performance Optimization

### Caching

```typescript
// Cache model in memory
let cachedModel = null;

async function getModel() {
  if (!cachedModel) {
    cachedModel = await loadModel();
  }
  return cachedModel;
}
```

### CDN Configuration

- Serve static assets via CDN
- Cache API responses where appropriate
- Use edge functions for global distribution

## Monitoring

### Health Checks

```typescript
// app/api/health/route.ts
export async function GET() {
  const health = {
    status: 'healthy',
    model_loaded: await checkModelLoaded(),
    uptime: process.uptime(),
  };
  
  return NextResponse.json(health);
}
```

### Logging

```typescript
// Structured logging
import { logger } from '@/lib/logger';

logger.info('Prediction completed', {
  prediction_id: prediction.id,
  confidence: prediction.confidence,
});
```

## Security Checklist

- [ ] API keys stored in environment variables
- [ ] HTTPS enabled
- [ ] Rate limiting configured
- [ ] Input validation enabled
- [ ] Error messages don't leak sensitive data
- [ ] Model files secured
- [ ] CORS configured properly

## Next Steps

- [Troubleshooting](/docs/troubleshooting) - Common deployment issues
- [Architecture](/docs/architecture/overview) - System architecture

