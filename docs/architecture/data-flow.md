# Data Flow

Detailed data flow through the Hawkeye system.

## Prediction Request Flow

### 1. Client Request

```typescript
// Client sends request
POST /api/predict
{
  "incident_type": "security",
  "severity": "high",
  "description": "Security breach"
}
```

### 2. API Route Processing

```typescript
// app/api/predict/route.ts
export async function POST(request: NextRequest) {
  // 1. Parse request
  const data = await request.json();
  
  // 2. Authenticate
  const apiKey = request.headers.get('Authorization');
  if (!validateApiKey(apiKey)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  // 3. Validate input
  if (!validateInput(data)) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
  }
  
  // 4. Make prediction
  const prediction = await predictIncident(data);
  
  // 5. Return response
  return NextResponse.json({ success: true, data: prediction });
}
```

### 3. Feature Extraction

```python
# Extract features from input
def extract_features(incident_data):
    features = {
        'incident_type': incident_data['incident_type'],
        'severity': incident_data['severity'],
        'hour': extract_hour(incident_data.get('timestamp')),
        'day_of_week': extract_day_of_week(incident_data.get('timestamp')),
        'affected_users': incident_data.get('affected_users', 0),
        'system_impact_score': calculate_impact_score(incident_data),
    }
    return features
```

### 4. Preprocessing

```python
# Preprocess features
def preprocess_features(features):
    # Load preprocessing components
    scaler = load('xgb_advanced/scaler.joblib')
    encoder = load('xgb_advanced/target_encoder.joblib')
    
    # Separate numerical and categorical
    numerical = extract_numerical(features)
    categorical = extract_categorical(features)
    
    # Scale and encode
    scaled = scaler.transform([numerical])
    encoded = encoder.transform([categorical])
    
    # Combine
    processed = np.hstack([scaled, encoded])
    return processed
```

### 5. Model Inference

```python
# Run prediction
def predict(processed_features):
    model = load('xgb_advanced/xgboost_advanced_model.joblib')
    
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

### 6. Response Formatting

```typescript
// Format response
const response = {
  success: true,
  data: {
    prediction: prediction.prediction,
    confidence: prediction.confidence,
    probabilities: prediction.probabilities,
    model_version: 'advanced',
    prediction_id: generateId(),
  }
};
```

## Batch Processing Flow

### Batch Request

```typescript
POST /api/predict/batch
{
  "incidents": [
    { "incident_type": "security", "severity": "high" },
    { "incident_type": "system", "severity": "medium" }
  ]
}
```

### Parallel Processing

```python
# Process batch in parallel
from concurrent.futures import ThreadPoolExecutor

def process_batch(incidents):
    with ThreadPoolExecutor(max_workers=4) as executor:
        predictions = list(executor.map(predict_incident, incidents))
    return predictions
```

## Error Flow

### Error Handling

```typescript
try {
  const prediction = await predictIncident(data);
  return NextResponse.json({ success: true, data: prediction });
} catch (error) {
  if (error instanceof ValidationError) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
  
  // Log error
  console.error('Prediction error:', error);
  
  return NextResponse.json(
    { success: false, error: 'Internal server error' },
    { status: 500 }
  );
}
```

## Data Storage Flow

### Prediction History

```typescript
// Store prediction (optional)
async function storePrediction(prediction) {
  await db.predictions.create({
    prediction_id: prediction.prediction_id,
    prediction: prediction.prediction,
    confidence: prediction.confidence,
    input_data: prediction.input_data,
    created_at: new Date(),
  });
}
```

## Next Steps

- [Deployment](/docs/deployment) - Deploy your system
- [Troubleshooting](/docs/troubleshooting) - Common issues

