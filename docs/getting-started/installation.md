# Installation

This guide will walk you through installing and setting up Hawkeye.

## Clone the Repository

```bash
git clone https://github.com/SCARPxVeNOM/hawkeye.git
cd hawkeye
```

## Install Dependencies

### Frontend Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Python ML Dependencies

If you need to run ML model inference locally:

```bash
pip install xgboost scikit-learn joblib pandas numpy optuna
```

## Environment Setup

Create a `.env.local` file in the root directory:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_ML_MODEL_PATH=./xgb_advanced/xgboost_advanced_model.joblib

# Optional: External API keys
API_KEY=your_api_key_here
```

## Verify Installation

Start the development server:

```bash
npm run dev
```

Visit `http://localhost:3000` to see the application running.

## Model Files

Ensure the ML model files are in the `xgb_advanced/` directory:

- `xgboost_advanced_model.joblib` - Main XGBoost model
- `scaler.joblib` - Feature scaler
- `target_encoder.joblib` - Target encoder
- `feature_info.joblib` - Feature metadata

## Next Steps

- [Quickstart Guide](/docs/getting-started/quickstart) - Run your first prediction
- [ML Model Overview](/docs/ml-model/overview) - Understand the ML architecture

