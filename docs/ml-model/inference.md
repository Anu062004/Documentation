# Model Inference

Production inference guide for the Hawkeye ML model.

## Inference Overview

Hawkeye provides fast, scalable inference for real-time incident predictions.

## Loading the Model

### Python Inference

```python
from joblib import load
import numpy as np

# Load model components
model = load('xgb_advanced/xgboost_advanced_model.joblib')
scaler = load('xgb_advanced/scaler.joblib')
encoder = load('xgb_advanced/target_encoder.joblib')
```

## Making Predictions

### Single Prediction

```python
def predict_incident(incident_data):
    # Extract features
    features = extract_features(incident_data)
    
    # Preprocess
    numerical_features = features[numerical_cols]
    categorical_features = features[categorical_cols]
    
    # Scale and encode
    scaled = scaler.transform([numerical_features])
    encoded = encoder.transform([categorical_features])
    
    # Combine
    processed_features = np.hstack([scaled, encoded])
    
    # Predict
    prediction = model.predict(processed_features)[0]
    probabilities = model.predict_proba(processed_features)[0]
    confidence = probabilities.max()
    
    return {
        'prediction': prediction,
        'confidence': float(confidence),
        'probabilities': probabilities.tolist()
    }
```

### Batch Predictions

```python
def predict_batch(incident_list):
    # Extract features for all incidents
    features_list = [extract_features(inc) for inc in incident_list]
    
    # Preprocess batch
    numerical_features = np.array([f[numerical_cols] for f in features_list])
    categorical_features = pd.DataFrame([f[categorical_cols] for f in features_list])
    
    # Scale and encode
    scaled = scaler.transform(numerical_features)
    encoded = encoder.transform(categorical_features)
    
    # Combine
    processed_features = np.hstack([scaled, encoded])
    
    # Predict
    predictions = model.predict(processed_features)
    probabilities = model.predict_proba(processed_features)
    confidences = probabilities.max(axis=1)
    
    return [
        {
            'prediction': pred,
            'confidence': float(conf),
            'probabilities': prob.tolist()
        }
        for pred, conf, prob in zip(predictions, confidences, probabilities)
    ]
```

## API Integration

### Next.js API Route

```typescript
// app/api/predict/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { loadModel, predict } from '@/lib/ml-inference';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    // Load model (cache in production)
    const model = await loadModel();
    
    // Make prediction
    const result = await predict(model, data);
    
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: 'Prediction failed' },
      { status: 500 }
    );
  }
}
```

## Performance Optimization

### Model Caching

```python
from functools import lru_cache

@lru_cache(maxsize=1)
def get_model():
    return load('xgb_advanced/xgboost_advanced_model.joblib')

@lru_cache(maxsize=1)
def get_scaler():
    return load('xgb_advanced/scaler.joblib')
```

### Async Inference

```python
import asyncio
from concurrent.futures import ThreadPoolExecutor

executor = ThreadPoolExecutor(max_workers=4)

async def async_predict(incident_data):
    loop = asyncio.get_event_loop()
    result = await loop.run_in_executor(
        executor,
        predict_incident,
        incident_data
    )
    return result
```

## Error Handling

```python
def safe_predict(incident_data):
    try:
        # Validate input
        if not validate_features(incident_data):
            raise ValueError("Invalid feature format")
        
        # Make prediction
        result = predict_incident(incident_data)
        
        # Validate output
        if result['confidence'] < 0.5:
            result['warning'] = 'Low confidence prediction'
        
        return result
    except Exception as e:
        return {
            'error': str(e),
            'prediction': None
        }
```

## Monitoring

### Logging Predictions

```python
import logging

logger = logging.getLogger('hawkeye.inference')

def predict_with_logging(incident_data):
    result = predict_incident(incident_data)
    
    logger.info(f"Prediction: {result['prediction']}, "
                f"Confidence: {result['confidence']:.2f}")
    
    return result
```

## Next Steps

- [API Reference](/docs/api/overview) - API endpoint documentation
- [Integration](/docs/integration/overview) - Integration guides

