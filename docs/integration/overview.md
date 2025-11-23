# Integration Overview

Learn how to integrate Hawkeye into your existing systems and workflows.

## Integration Options

Hawkeye offers multiple integration methods:

1. **REST API**: Direct HTTP API calls
2. **SDK**: Official SDKs for popular languages
3. **Webhooks**: Real-time event notifications
4. **Embedded Widget**: JavaScript widget for web apps

## Quick Integration

### 1. REST API

The simplest integration method - make HTTP requests:

```bash
curl -X POST https://api.hawkeye.com/predict \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"incident_type": "security", "severity": "high"}'
```

### 2. SDK

Use our official SDKs for easier integration:

```typescript
import { HawkeyeClient } from '@hawkeye/sdk';

const client = new HawkeyeClient({
  apiKey: process.env.HAWKEYE_API_KEY,
});

const prediction = await client.predict({
  incident_type: 'security',
  severity: 'high',
});
```

## Integration Patterns

### Real-time Integration

For real-time incident processing:

1. Receive incident from your system
2. Send to Hawkeye API
3. Process prediction response
4. Update your system with results

### Batch Processing

For processing multiple incidents:

1. Collect incidents in batches
2. Use batch prediction endpoint
3. Process all predictions
4. Update your system

### Webhook Integration

For event-driven workflows:

1. Configure webhook endpoint
2. Receive prediction events
3. Process asynchronously
4. Update your system

## Next Steps

- [SDK Integration](/docs/integration/sdk) - Official SDK guide
- [Webhooks](/docs/integration/webhooks) - Webhook setup

