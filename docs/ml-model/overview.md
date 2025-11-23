# ML Model Overview

Hawkeye uses an advanced XGBoost model for incident classification and prediction.

## 🧠 Model Architecture

### XGBoost Gradient Boosting

Hawkeye leverages **XGBoost** (Extreme Gradient Boosting), a powerful machine learning algorithm that:

- Builds an ensemble of decision trees
- Optimizes for both accuracy and speed
- Handles complex feature interactions
- Provides feature importance insights

### Model Components

The Hawkeye ML pipeline consists of:

1. **Preprocessing Pipeline**
   - Feature scaling with `scaler.joblib`
   - Target encoding with `target_encoder.joblib`
   - Feature engineering and transformation

2. **XGBoost Model**
   - Trained model: `xgboost_advanced_model.joblib`
   - Optimized hyperparameters via Optuna
   - Feature importance analysis

3. **Post-processing**
   - Probability calibration
   - Confidence scoring
   - Prediction interpretation

## 📊 Model Performance

The model has been trained and optimized using:

- **Hyperparameter Tuning**: Optuna study for optimal parameters
- **Feature Engineering**: Advanced feature extraction
- **Validation**: Cross-validation for robust performance
- **Feature Importance**: Analysis available in `feature_importance_advanced.png`

## 🔧 Model Files

Located in the `xgb_advanced/` directory:

| File | Description | Size |
|------|-------------|------|
| `xgboost_advanced_model.joblib` | Main trained XGBoost model | ~169 MB |
| `scaler.joblib` | Feature scaler for normalization | ~1.7 KB |
| `target_encoder.joblib` | Target encoder for categorical features | ~186 KB |
| `feature_info.joblib` | Feature metadata and schema | ~609 B |
| `optuna_study_advanced.pkl` | Hyperparameter optimization study | ~108 KB |
| `feature_importance_advanced.png` | Feature importance visualization | ~100 KB |

## 📈 Model Capabilities

### Classification Tasks

- **Incident Severity Prediction**: Classify incidents as low, medium, high, or critical
- **Category Classification**: Automatically categorize incident types
- **Priority Scoring**: Assign priority scores based on historical patterns

### Prediction Features

- **Confidence Scores**: Probability estimates for each class
- **Feature Contributions**: Understand which features drive predictions
- **Batch Processing**: Efficient handling of multiple predictions

## 🔄 Model Workflow

```
Input Features
    ↓
Feature Scaling (scaler.joblib)
    ↓
Target Encoding (target_encoder.joblib)
    ↓
XGBoost Prediction (xgboost_advanced_model.joblib)
    ↓
Post-processing & Confidence Scoring
    ↓
Final Prediction
```

## Next Steps

- [Model Architecture](/docs/ml-model/architecture) - Deep dive into the technical details
- [Features](/docs/ml-model/features) - Understand input features
- [Training](/docs/ml-model/training) - Learn how to retrain the model
- [Inference](/docs/ml-model/inference) - Production inference best practices

