# Architecture Overview

High-level overview of the Hawkeye system architecture.

## System Components

Hawkeye consists of several key components:

### Frontend Application

- **Framework**: Next.js with TypeScript
- **UI Components**: React components
- **State Management**: React hooks and context
- **Styling**: CSS modules and Tailwind CSS

### API Layer

- **Framework**: Next.js API routes
- **Authentication**: API key-based auth
- **Rate Limiting**: Request throttling
- **Error Handling**: Standardized error responses

### ML Inference Engine

- **Model**: XGBoost classifier
- **Preprocessing**: Feature scaling and encoding
- **Inference**: Fast prediction serving
- **Caching**: Model and prediction caching

### Data Storage

- **Predictions**: Database for prediction history
- **Model Files**: File system for model artifacts
- **Configuration**: Environment variables and config files

## Architecture Diagram

```
┌─────────────┐
│   Client    │
│  (Browser)  │
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│  Next.js App    │
│  (Frontend)     │
└──────┬──────────┘
       │
       ▼
┌─────────────────┐
│  API Routes     │
│  (Backend)      │
└──────┬──────────┘
       │
       ▼
┌─────────────────┐
│  ML Inference   │
│  Engine         │
└──────┬──────────┘
       │
       ▼
┌─────────────────┐
│  XGBoost Model  │
│  + Preprocessing│
└─────────────────┘
```

## Technology Stack

### Frontend
- Next.js 14+
- TypeScript
- React 18+
- Tailwind CSS

### Backend
- Next.js API Routes
- Node.js runtime
- Python (for ML inference)

### Machine Learning
- XGBoost
- Scikit-learn
- Joblib
- Optuna

### Deployment
- Vercel (recommended)
- Docker support
- Serverless functions

## Next Steps

- [System Design](/docs/architecture/system-design) - Detailed design
- [Data Flow](/docs/architecture/data-flow) - Data processing flow

