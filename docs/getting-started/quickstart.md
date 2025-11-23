# Quickstart

Get up and running with Hawkeye in 5 minutes!

## Step 1: Start the Application

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Step 2: Make Your First API Call

### Using cURL

```bash
curl -X POST http://localhost:3000/api/predict \
  -H "Content-Type: application/json" \
  -d '{
    "incident_type": "security",
    "severity": "high",
    "description": "Unauthorized access attempt detected"
  }'
```

### Using JavaScript/TypeScript

```typescript
const response = await fetch('http://localhost:3000/api/predict', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    incident_type: 'security',
    severity: 'high',
    description: 'Unauthorized access attempt detected',
  }),
});

const prediction = await response.json();
console.log('Prediction:', prediction);
```

### Using Python

```python
import requests

response = requests.post(
    'http://localhost:3000/api/predict',
    json={
        'incident_type': 'security',
        'severity': 'high',
        'description': 'Unauthorized access attempt detected'
    }
)

prediction = response.json()
print(f"Prediction: {prediction}")
```

## Step 3: Understand the Response

The API returns a prediction object:

```json
{
  "prediction": "critical",
  "confidence": 0.95,
  "probabilities": {
    "low": 0.02,
    "medium": 0.03,
    "high": 0.95
  },
  "model_version": "advanced"
}
```

## What's Next?

- [ML Model Overview](/docs/ml-model/overview) - Learn about the ML architecture
- [API Reference](/docs/api/overview) - Explore all available endpoints
- [Integration Guide](/docs/integration/overview) - Integrate with your systems

---

Congratulations! You've made your first prediction with Hawkeye! 🎉

