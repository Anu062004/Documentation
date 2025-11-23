# Webhooks

Set up webhooks to receive real-time notifications from Hawkeye.

## What are Webhooks?

Webhooks allow Hawkeye to send HTTP POST requests to your server when events occur, enabling real-time, event-driven integrations.

## Supported Events

- `prediction.completed`: When a prediction is completed
- `prediction.failed`: When a prediction fails
- `model.updated`: When the model is updated
- `system.health`: Periodic health check events

## Setting Up Webhooks

### 1. Create Webhook Endpoint

Create an endpoint in your application to receive webhook events:

```typescript
// Next.js API Route
export async function POST(request: Request) {
  const payload = await request.json();
  const signature = request.headers.get('x-hawkeye-signature');

  // Verify signature
  if (!verifySignature(payload, signature)) {
    return new Response('Invalid signature', { status: 401 });
  }

  // Process event
  switch (payload.event) {
    case 'prediction.completed':
      await handlePredictionCompleted(payload.data);
      break;
    case 'prediction.failed':
      await handlePredictionFailed(payload.data);
      break;
  }

  return new Response('OK', { status: 200 });
}
```

### 2. Configure Webhook URL

In your Hawkeye dashboard:

1. Go to Settings > Webhooks
2. Add webhook URL
3. Select events to subscribe to
4. Save configuration

## Webhook Payload

### Prediction Completed

```json
{
  "event": "prediction.completed",
  "timestamp": "2024-01-15T14:30:00Z",
  "data": {
    "prediction_id": "pred_123456",
    "prediction": "critical",
    "confidence": 0.95,
    "input_data": { ... }
  }
}
```

### Prediction Failed

```json
{
  "event": "prediction.failed",
  "timestamp": "2024-01-15T14:30:00Z",
  "data": {
    "prediction_id": "pred_123456",
    "error": "Invalid input data",
    "input_data": { ... }
  }
}
```

## Signature Verification

Verify webhook signatures to ensure authenticity:

```typescript
import crypto from 'crypto';

function verifySignature(payload: any, signature: string): boolean {
  const secret = process.env.HAWKEYE_WEBHOOK_SECRET;
  const hmac = crypto.createHmac('sha256', secret);
  const expectedSignature = hmac.update(JSON.stringify(payload)).digest('hex');
  
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}
```

## Retry Logic

Hawkeye will retry failed webhook deliveries:

- **Initial**: Immediate
- **Retry 1**: After 1 minute
- **Retry 2**: After 5 minutes
- **Retry 3**: After 15 minutes
- **Max Retries**: 3

Always return `200 OK` to acknowledge receipt, even if processing fails.

## Best Practices

1. **Verify Signatures**: Always verify webhook signatures
2. **Idempotency**: Handle duplicate events gracefully
3. **Async Processing**: Process events asynchronously
4. **Error Handling**: Log errors but return 200 OK
5. **Timeout**: Respond within 5 seconds

## Testing Webhooks

Use tools like [ngrok](https://ngrok.com/) to test webhooks locally:

```bash
ngrok http 3000
```

Then use the ngrok URL as your webhook endpoint.

## Next Steps

- [SDK Integration](/docs/integration/sdk) - Official SDKs
- [API Reference](/docs/api/overview) - Complete API docs

