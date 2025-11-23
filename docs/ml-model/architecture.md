# ML Model Architecture

Deep dive into the technical architecture of Hawkeye's machine learning system.

## System Overview

The Hawkeye ML pipeline is designed for production-grade performance with:

- **Fast Inference**: Optimized for real-time predictions
- **Scalability**: Handles high-volume prediction requests
- **Maintainability**: Modular, well-documented components
- **Extensibility**: Easy to retrain and update

## Pipeline Components

### 1. Feature Preprocessing

#### Feature Scaling

```python
from joblib import load

scaler = load('xgb_advanced/scaler.joblib')
scaled_features = scaler.transform(raw_features)
```

The scaler normalizes numerical features to ensure:
- Consistent feature ranges
- Optimal gradient descent performance
- Better model convergence

#### Target Encoding

```python
target_encoder = load('xgb_advanced/target_encoder.joblib')
encoded_features = target_encoder.transform(categorical_features)
```

Handles categorical variables efficiently:
- Reduces dimensionality
- Preserves categorical relationships
- Improves model performance

### 2. XGBoost Model

#### Model Loading

```python
import xgboost as xgb
from joblib import load

model = load('xgb_advanced/xgboost_advanced_model.joblib')
```

#### Model Parameters

The model uses optimized hyperparameters from Optuna:

- **Learning Rate**: Tuned for optimal convergence
- **Max Depth**: Balanced complexity and overfitting
- **Min Child Weight**: Regularization parameter
- **Subsample**: Row sampling for robustness
- **Colsample by Tree**: Feature sampling

### 3. Prediction Pipeline

```python
def predict_incident(features):
    # 1. Load preprocessing components
    scaler = load('xgb_advanced/scaler.joblib')
    encoder = load('xgb_advanced/target_encoder.joblib')
    model = load('xgb_advanced/xgboost_advanced_model.joblib')
    
    # 2. Preprocess features
    scaled = scaler.transform(features)
    encoded = encoder.transform(features)
    processed = combine_features(scaled, encoded)
    
    # 3. Make prediction
    prediction = model.predict(processed)
    probabilities = model.predict_proba(processed)
    
    # 4. Post-process
    confidence = max(probabilities[0])
    result = {
        'prediction': prediction[0],
        'confidence': confidence,
        'probabilities': probabilities[0].tolist()
    }
    
    return result
```

## Feature Engineering

### Input Features

The model expects features extracted from incident data:

- **Temporal Features**: Timestamps, day of week, hour
- **Categorical Features**: Incident type, source, category
- **Numerical Features**: Count metrics, severity scores
- **Text Features**: Description embeddings (if applicable)

### Feature Importance

Feature importance analysis is available in `feature_importance_advanced.png`, showing:

- Which features most impact predictions
- Feature interaction patterns
- Model interpretability insights

## Model Optimization

### Optuna Hyperparameter Tuning

The model was optimized using Optuna:

```python
import optuna

study = optuna.load_study(
    study_name='hawkeye_advanced',
    storage='sqlite:///optuna_study_advanced.db'
)

best_params = study.best_params
```

Key optimization objectives:
- **Accuracy**: Maximize classification accuracy
- **F1 Score**: Balance precision and recall
- **Inference Speed**: Minimize prediction latency

## Performance Characteristics

### Inference Speed

- **Single Prediction**: < 10ms
- **Batch Prediction (100)**: < 100ms
- **Throughput**: 1000+ predictions/second

### Accuracy Metrics

- **Overall Accuracy**: High performance on test set
- **Per-Class F1**: Balanced performance across classes
- **Confidence Calibration**: Well-calibrated probabilities

## Model Versioning

The current model version is stored in `feature_info.joblib`:

```python
feature_info = load('xgb_advanced/feature_info.joblib')
print(f"Model Version: {feature_info['version']}")
print(f"Feature Count: {feature_info['feature_count']}")
```

## Next Steps

- [Features](/docs/ml-model/features) - Detailed feature documentation
- [Training](/docs/ml-model/training) - Retrain the model
- [Inference](/docs/ml-model/inference) - Production deployment

