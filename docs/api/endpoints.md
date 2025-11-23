# API Endpoints

Complete reference for all Hawkeye API endpoints.

## Predict Incident

Predict incident classification and severity.

### Endpoint

```
POST /api/predict
```

### Request Body

```json
{
  "incident_type": "security",
  "severity": "high",
  "description": "Unauthorized access attempt detected",
  "affected_users": 150,
  "system_impact_score": 75.5,
  "timestamp": "2024-01-15T14:30:00Z"
}
```

### Response

```json
{
  "success": true,
  "data": {
    "prediction": "critical",
    "confidence": 0.95,
    "probabilities": {
      "low": 0.02,
      "medium": 0.03,
      "high": 0.15,
      "critical": 0.80
    },
    "model_version": "advanced",
    "prediction_id": "pred_123456"
  }
}
```

### Example

```bash
curl -X POST https://api.hawkeye.com/predict \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "incident_type": "security",
    "severity": "high",
    "description": "Security breach detected"
  }'
```

## Batch Predict

Predict multiple incidents at once.

### Endpoint

```
POST /api/predict/batch
```

### Request Body

```json
{
  "incidents": [
    {
      "incident_type": "security",
      "severity": "high",
      "description": "Incident 1"
    },
    {
      "incident_type": "system",
      "severity": "medium",
      "description": "Incident 2"
    }
  ]
}
```

### Response

```json
{
  "success": true,
  "data": {
    "predictions": [
      {
        "prediction": "critical",
        "confidence": 0.95,
        "prediction_id": "pred_001"
      },
      {
        "prediction": "medium",
        "confidence": 0.78,
        "prediction_id": "pred_002"
      }
    ],
    "total": 2,
    "processed": 2
  }
}
```

## Get Prediction

Retrieve a previous prediction by ID.

### Endpoint

```
GET /api/predict/{prediction_id}
```

### Response

```json
{
  "success": true,
  "data": {
    "prediction_id": "pred_123456",
    "prediction": "critical",
    "confidence": 0.95,
    "created_at": "2024-01-15T14:30:00Z",
    "input_data": { ... }
  }
}
```

## Health Check

Check API health and model status.

### Endpoint

```
GET /api/health
```

### Response

```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "model_loaded": true,
    "model_version": "advanced",
    "uptime": 3600
  }
}
```

## Model Info

Get information about the loaded ML model.

### Endpoint

```
GET /api/model/info
```

### Response

```json
{
  "success": true,
  "data": {
    "version": "advanced",
    "type": "XGBoost",
    "feature_count": 25,
    "classes": ["low", "medium", "high", "critical"],
    "training_date": "2024-01-01T00:00:00Z"
  }
}
```

## Next Steps

- [Authentication](/docs/api/authentication) - Set up API keys
- [Examples](/docs/api/examples) - Code examples

