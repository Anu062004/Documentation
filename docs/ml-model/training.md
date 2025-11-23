# Model Training

Guide to retraining and updating the Hawkeye ML model.

## Training Overview

The Hawkeye model is trained using:

- **XGBoost**: Gradient boosting framework
- **Optuna**: Hyperparameter optimization
- **Scikit-learn**: Preprocessing and evaluation
- **Joblib**: Model serialization

## Training Data

### Data Requirements

- **Format**: CSV or pandas DataFrame
- **Size**: Minimum 10,000 samples recommended
- **Balance**: Reasonably balanced classes
- **Features**: Must match feature schema

### Data Preparation

```python
import pandas as pd
from sklearn.model_selection import train_test_split

# Load data
data = pd.read_csv('incident_data.csv')

# Split features and target
X = data.drop('target', axis=1)
y = data['target']

# Train/test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)
```

## Feature Engineering

### Preprocessing Pipeline

```python
from sklearn.preprocessing import StandardScaler
from category_encoders import TargetEncoder
from joblib import dump

# Scale numerical features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train[numerical_cols])
dump(scaler, 'scaler.joblib')

# Encode categorical features
encoder = TargetEncoder()
X_train_encoded = encoder.fit_transform(
    X_train[categorical_cols], 
    y_train
)
dump(encoder, 'target_encoder.joblib')

# Combine features
X_train_processed = combine_features(X_train_scaled, X_train_encoded)
```

## Hyperparameter Optimization

### Optuna Study

```python
import optuna
import xgboost as xgb
from sklearn.metrics import f1_score

def objective(trial):
    params = {
        'objective': 'multi:softprob',
        'num_class': 4,
        'max_depth': trial.suggest_int('max_depth', 3, 10),
        'learning_rate': trial.suggest_float('learning_rate', 0.01, 0.3),
        'min_child_weight': trial.suggest_int('min_child_weight', 1, 10),
        'subsample': trial.suggest_float('subsample', 0.5, 1.0),
        'colsample_bytree': trial.suggest_float('colsample_bytree', 0.5, 1.0),
        'n_estimators': trial.suggest_int('n_estimators', 100, 1000),
    }
    
    model = xgb.XGBClassifier(**params)
    model.fit(X_train, y_train)
    
    y_pred = model.predict(X_test)
    score = f1_score(y_test, y_pred, average='weighted')
    
    return score

# Create study
study = optuna.create_study(
    direction='maximize',
    study_name='hawkeye_advanced'
)

# Optimize
study.optimize(objective, n_trials=100)

# Save study
import pickle
with open('optuna_study_advanced.pkl', 'wb') as f:
    pickle.dump(study, f)
```

## Model Training

### Final Model Training

```python
import xgboost as xgb
from joblib import dump

# Get best parameters
best_params = study.best_params
best_params.update({
    'objective': 'multi:softprob',
    'num_class': 4,
})

# Train final model
model = xgb.XGBClassifier(**best_params)
model.fit(X_train_processed, y_train)

# Save model
dump(model, 'xgboost_advanced_model.joblib')
```

## Model Evaluation

### Performance Metrics

```python
from sklearn.metrics import (
    accuracy_score, 
    classification_report, 
    confusion_matrix
)

# Predictions
y_pred = model.predict(X_test_processed)
y_proba = model.predict_proba(X_test_processed)

# Metrics
accuracy = accuracy_score(y_test, y_pred)
print(f"Accuracy: {accuracy:.4f}")

print("\nClassification Report:")
print(classification_report(y_test, y_pred))

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, y_pred))
```

### Feature Importance

```python
import matplotlib.pyplot as plt

importance = model.feature_importances_
feature_names = model.feature_names_in_

plt.figure(figsize=(10, 8))
plt.barh(range(len(importance)), importance)
plt.yticks(range(len(importance)), feature_names)
plt.xlabel('Importance')
plt.title('Feature Importance')
plt.tight_layout()
plt.savefig('feature_importance_advanced.png')
```

## Model Versioning

### Save Feature Info

```python
feature_info = {
    'version': '1.0.0',
    'feature_count': len(feature_names),
    'feature_names': feature_names.tolist(),
    'model_type': 'XGBoost',
    'training_date': pd.Timestamp.now().isoformat(),
    'accuracy': accuracy,
}

dump(feature_info, 'feature_info.joblib')
```

## Next Steps

- [Inference](/docs/ml-model/inference) - Deploy the trained model
- [Model Architecture](/docs/ml-model/architecture) - Understand the pipeline

