# ML Model Features

Documentation of all features used by the Hawkeye ML model.

## Feature Categories

### Temporal Features

Time-based features extracted from incident timestamps:

- `hour`: Hour of day (0-23)
- `day_of_week`: Day of week (0-6)
- `day_of_month`: Day of month (1-31)
- `month`: Month (1-12)
- `is_weekend`: Boolean weekend indicator
- `is_business_hours`: Boolean business hours indicator

### Categorical Features

Categorical incident attributes:

- `incident_type`: Type of incident (security, system, network, etc.)
- `severity`: Initial severity assessment (low, medium, high, critical)
- `source`: Incident source (api, manual, automated, etc.)
- `category`: Incident category
- `region`: Geographic region (if applicable)

### Numerical Features

Quantitative incident metrics:

- `response_time`: Time to initial response (minutes)
- `affected_users`: Number of affected users
- `system_impact_score`: Calculated system impact (0-100)
- `historical_frequency`: Frequency of similar incidents
- `related_incidents_count`: Count of related incidents

### Derived Features

Engineered features from base attributes:

- `severity_numeric`: Encoded severity (0-3)
- `type_encoded`: Encoded incident type
- `time_since_last_incident`: Time delta from last similar incident
- `escalation_probability`: Historical escalation rate for type

## Feature Preprocessing

### Scaling

Numerical features are scaled using StandardScaler:

```python
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
scaled_features = scaler.fit_transform(numerical_features)
```

### Encoding

Categorical features use target encoding:

```python
from category_encoders import TargetEncoder

encoder = TargetEncoder()
encoded_features = encoder.fit_transform(categorical_features, target)
```

## Feature Importance

The model's feature importance can be visualized:

```python
import matplotlib.pyplot as plt
import xgboost as xgb

model = load('xgb_advanced/xgboost_advanced_model.joblib')

# Get feature importance
importance = model.feature_importances_
feature_names = model.feature_names_in_

# Plot
plt.figure(figsize=(10, 8))
plt.barh(feature_names, importance)
plt.xlabel('Importance')
plt.title('Feature Importance')
plt.tight_layout()
plt.savefig('feature_importance.png')
```

See `feature_importance_advanced.png` for the current importance visualization.

## Feature Schema

The expected feature schema is stored in `feature_info.joblib`:

```python
from joblib import load

feature_info = load('xgb_advanced/feature_info.joblib')
schema = feature_info['schema']
```

## Input Format

When making predictions, provide features in this format:

```json
{
  "incident_type": "security",
  "severity": "high",
  "hour": 14,
  "day_of_week": 2,
  "affected_users": 150,
  "system_impact_score": 75.5,
  "description": "Security incident description"
}
```

## Next Steps

- [Model Architecture](/docs/ml-model/architecture) - Technical deep dive
- [Training](/docs/ml-model/training) - Feature engineering in training
- [Inference](/docs/ml-model/inference) - Feature extraction in production

