# API Examples

Code examples for integrating with the Hawkeye API.

## JavaScript/TypeScript

### Basic Prediction

```typescript
async function predictIncident(incidentData: any) {
  const response = await fetch('https://api.hawkeye.com/predict', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.HAWKEYE_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(incidentData),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  const result = await response.json();
  return result.data;
}

// Usage
const prediction = await predictIncident({
  incident_type: 'security',
  severity: 'high',
  description: 'Security breach detected',
});
```

### Batch Prediction

```typescript
async function predictBatch(incidents: any[]) {
  const response = await fetch('https://api.hawkeye.com/predict/batch', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.HAWKEYE_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ incidents }),
  });

  return (await response.json()).data;
}
```

## Python

### Basic Prediction

```python
import requests
import os

API_KEY = os.getenv('HAWKEYE_API_KEY')
API_URL = 'https://api.hawkeye.com/predict'

def predict_incident(incident_data):
    headers = {
        'Authorization': f'Bearer {API_KEY}',
        'Content-Type': 'application/json',
    }
    
    response = requests.post(API_URL, json=incident_data, headers=headers)
    response.raise_for_status()
    
    return response.json()['data']

# Usage
prediction = predict_incident({
    'incident_type': 'security',
    'severity': 'high',
    'description': 'Security breach detected',
})
print(f"Prediction: {prediction['prediction']}")
print(f"Confidence: {prediction['confidence']:.2%}")
```

### Batch Prediction

```python
def predict_batch(incidents):
    headers = {
        'Authorization': f'Bearer {API_KEY}',
        'Content-Type': 'application/json',
    }
    
    response = requests.post(
        f'{API_URL}/batch',
        json={'incidents': incidents},
        headers=headers
    )
    response.raise_for_status()
    
    return response.json()['data']
```

## React Hook

```typescript
import { useState } from 'react';

function useHawkeye() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const predict = async (incidentData: any) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(incidentData),
      });

      const result = await response.json();
      return result.data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { predict, loading, error };
}

// Usage in component
function IncidentForm() {
  const { predict, loading, error } = useHawkeye();

  const handleSubmit = async (data) => {
    const prediction = await predict(data);
    console.log('Prediction:', prediction);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  );
}
```

## Next.js API Route

```typescript
// app/api/predict/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    // Forward to Hawkeye API
    const response = await fetch('https://api.hawkeye.com/predict', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.HAWKEYE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Prediction failed' },
      { status: 500 }
    );
  }
}
```

## Error Handling

```typescript
async function predictWithRetry(incidentData: any, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await predictIncident(incidentData);
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
}
```

## Next Steps

- [Integration Guide](/docs/integration/overview) - Full integration guide
- [SDK](/docs/integration/sdk) - Official SDK documentation

