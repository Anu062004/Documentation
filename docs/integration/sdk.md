# SDK Integration

Official SDKs for integrating Hawkeye into your applications.

## Available SDKs

- **JavaScript/TypeScript**: `@hawkeye/sdk`
- **Python**: `hawkeye-sdk`
- **Go**: `github.com/hawkeye/go-sdk` (Coming soon)

## JavaScript/TypeScript SDK

### Installation

```bash
npm install @hawkeye/sdk
# or
yarn add @hawkeye/sdk
```

### Basic Usage

```typescript
import { HawkeyeClient } from '@hawkeye/sdk';

const client = new HawkeyeClient({
  apiKey: process.env.HAWKEYE_API_KEY,
  baseUrl: 'https://api.hawkeye.com', // Optional
});

// Make a prediction
const prediction = await client.predict({
  incident_type: 'security',
  severity: 'high',
  description: 'Security breach detected',
});

console.log(`Prediction: ${prediction.prediction}`);
console.log(`Confidence: ${prediction.confidence}`);
```

### Batch Predictions

```typescript
const predictions = await client.predictBatch([
  { incident_type: 'security', severity: 'high' },
  { incident_type: 'system', severity: 'medium' },
]);
```

### Error Handling

```typescript
try {
  const prediction = await client.predict(data);
} catch (error) {
  if (error instanceof HawkeyeAPIError) {
    console.error(`API Error: ${error.message}`);
    console.error(`Status: ${error.statusCode}`);
  }
}
```

## Python SDK

### Installation

```bash
pip install hawkeye-sdk
```

### Basic Usage

```python
from hawkeye import HawkeyeClient

client = HawkeyeClient(
    api_key=os.getenv('HAWKEYE_API_KEY'),
    base_url='https://api.hawkeye.com'  # Optional
)

# Make a prediction
prediction = client.predict({
    'incident_type': 'security',
    'severity': 'high',
    'description': 'Security breach detected',
})

print(f"Prediction: {prediction['prediction']}")
print(f"Confidence: {prediction['confidence']}")
```

### Batch Predictions

```python
predictions = client.predict_batch([
    {'incident_type': 'security', 'severity': 'high'},
    {'incident_type': 'system', 'severity': 'medium'},
])
```

## Advanced Features

### Retry Logic

```typescript
const client = new HawkeyeClient({
  apiKey: process.env.HAWKEYE_API_KEY,
  retry: {
    maxRetries: 3,
    retryDelay: 1000,
  },
});
```

### Request Timeout

```typescript
const client = new HawkeyeClient({
  apiKey: process.env.HAWKEYE_API_KEY,
  timeout: 5000, // 5 seconds
});
```

### Custom Headers

```typescript
const client = new HawkeyeClient({
  apiKey: process.env.HAWKEYE_API_KEY,
  headers: {
    'X-Custom-Header': 'value',
  },
});
```

## Next Steps

- [Webhooks](/docs/integration/webhooks) - Event-driven integration
- [API Reference](/docs/api/overview) - Complete API docs

